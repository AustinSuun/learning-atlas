import {useEffect, useMemo, useRef, useState, useSyncExternalStore} from 'react'
import { ArrowLeft, ArrowRight, BookMarked, Check, CheckCircle2, ChevronRight, Clock3, Download, FileUp, Flag, GitBranch, History, List, ListChecks, NotebookPen, Play, Route as RouteIcon, RotateCcw, Search, Target, Trophy } from 'lucide-react'
import type { End, RoutePlan } from './graph'
import {endpoints,studyTime} from './graph'
import type { Lesson,Reading } from './model'
import {WithLesson} from './WithLesson'
import {areas} from './subjects'
import {gradeLabel,ageHint,grades} from './ages'
import {school, activeSubjects,subjectGoals,degreeGoals} from './core'
import {type Route,lessonLink,link,mapLink,planLink} from './route'
import {parseProgress,useStudy,reviewQueue,type RecordState} from './progress'
import { Empty, GoalCard, Mark, Popup, Row, Save, tint } from './ui'
import {HeartHandshake,MessagesSquare} from 'lucide-react'
import {Conversation,Family,FamilyButton} from './Family'
import {PracticeEntry,ShortPractice} from './ShortPractice'
import {reviewLink} from './companionship'
import {Speak} from './Speak'
import { Ask, CopyButton, Paragraphs, Quiz, Sources, Text } from './Practice'
import {PathTree} from './PathTree'
import {searchIndex} from './search'
import {Lab} from './Labs'
import {labIndex} from './labIndex'
import {Finish} from './Challenge'
import {StartingPoint} from './StartingPoint'

function Goals({route}:{route:Route}){
  const {plan}=useStudy()
  const [q,input]=useState('')
  const [duration,setDuration]=useState(0)
  const [limit,setLimit]=useState(18)
  const subjects=activeSubjects.filter(s=>subjectGoals.some(g=>g.subject===s))
  const subject=subjects.find(s=>s===route.id)
  const search=useMemo(()=>searchIndex(subject?subjectGoals:school.goals),[subject])
  const matches=q.trim()?search(q):subjectGoals
  // 交替展示不同学科的任务，避免首页只展示首个学科。
  const groups=subjects.map(s=>matches.filter(m=>m.subject===s))
  const pool=q.trim()?matches:Array.from({length:Math.max(0,...groups.map(g=>g.length))},(_,i)=>groups.map(g=>g[i]).filter(x=>!!x)).flat()
  const items=pool.filter(item=>(!subject||item.subject===subject)&&(!duration||plan(item).minutes<=duration))
  const reset=()=>{input('');setDuration(0);setLimit(18);location.hash=link('goals')}
  return <main className="wrap page goals">
    <div className="heading">
      <h1>学习路径</h1>
      <p>选一件你想做到的事，从还不会的那一步开始。 <a className="plain-link" href={link('campus','university')}>探索 {degreeGoals.size} 个本科专业的入门任务 <ArrowRight size={15}/></a></p>
    </div>
    <div className="filters">
      <label className="mini-search"><Search size={17}/><input value={q} type="search" aria-label="筛选目标" placeholder="搜索学习目标" onChange={e=>{input(e.target.value);setLimit(18)}}/></label>
      <select aria-label="筛选学科" value={subject??''} onChange={e=>{location.hash=link('goals',e.target.value);setLimit(18)}}>
        <option value="">全部学科</option>{subjects.map(s=><option key={s} value={s}>{areas[s].name}</option>)}
      </select>
      <select aria-label="剩余时间" value={duration} onChange={e=>{setDuration(Number(e.target.value));setLimit(18)}}>
        <option value="0">不限时长</option>{[15,30,60,120].map(m=><option key={m} value={m}>剩余 {studyTime(m)}内</option>)}
      </select>
      <span className="muted">共 {items.length} 条路径</span>
    </div>
    <div className="cards">{items.slice(0,limit).map(g=><GoalCard item={g} key={g.id}/>)}</div>
    {!items.length&&<Empty title="没有符合条件的目标" text="减少一个限制，或用页面顶部的搜索找单个知识点。"><button className="btn outline" onClick={reset}>清除筛选</button></Empty>}
    {items.length>limit&&<div className="load-more"><button className="btn outline" onClick={()=>setLimit(limit+18)}>加载更多路径</button></div>}
  </main>
}

function Bread({item,lesson}:{item:End,lesson?:Lesson}){
  const goal='targets' in item
  const major=goal&&item.major
  return <nav className="bread" aria-label="当前位置">
    {lesson?<a href={planLink(item.id)}><ArrowLeft size={15}/>返回学习路径</a>:major?<a href={link('campus','university',{major:major.code})}><ArrowLeft size={15}/>{major.name}专业</a>:<a href={goal?link('goals',item.subject):mapLink(item.subject,'graph',item.stage)}><ArrowLeft size={15}/>{goal?'学习路径':'知识地图'}</a>}
    <ChevronRight size={14}/><a href={mapLink(lesson?.subject??item.subject,'graph',lesson?.stage??(goal?'':item.stage))}>{areas[lesson?.subject??item.subject].name}</a>
    {lesson&&<><ChevronRight size={14}/><span>{lesson.unit}</span></>}
  </nav>
}

function Status({p}:{p:RoutePlan}){
  const count=p.all.length-p.pending.length-p.skipped.length
  return <div className="route-status">
    <div className="flex"><b>学习进度</b><span>{count} / {p.all.length-p.skipped.length}</span></div>
    <div className="bar"><i style={{width:count*100/(p.all.length-p.skipped.length)+'%'}}/></div>
    <p className="muted">{p.pending.length?'还需学习 '+p.pending.length+' 个知识点':'路径上的知识点已学完'}{p.skipped.length>0?'，已省去 '+p.skipped.length+' 个前置':''}</p>
  </div>
}

function Plan({item,toTask}:{item:End,toTask:boolean}){
  const {known,mark,data,plan}=useStudy()
  const [showAll,display]=useState(false)
  const [tree,graph]=useState(true)
  const p=plan(item)
  const isGoal='targets' in item
  const begin=p.pending[0]
  const end=endpoints(item)
  const subjects=[...new Set(p.all.map(l=>l.subject))]
  const shown=showAll||!begin?p.all:p.pending
  const viewed=!!data.recent.find(r=>r.id===item.id)
  const fullTime=p.all.reduce((s,l)=>s+l.minutes,0)
  return <main className={'wrap page study-page'+(tree?' tree-page':'')}>
    <Bread item={item}/>
    <div className="columns">
      <div className="content-col">
        <div className="heading plan-title">
          <div className="topic inline"><Mark id={item.subject}/>{isGoal?item.major?item.major.name+' · 本科专业入门':'目标路径':item.unit+' · '+gradeLabel(item,true)}</div>
          <h1>{item.title}</h1>
          <p><Text value={isGoal?item.description:item.hook??'从最早需要的基础出发，逐步掌握这个知识点。'}/></p>
          <div className="meta">
            <span><RouteIcon size={16}/>{p.all.length} 个知识点</span><span><GitBranch size={16}/>{subjects.length} 门学科</span>
            <span><Clock3 size={16}/>从头学约 {studyTime(fullTime)}</span>
            {isGoal&&<button className="plain-link" onClick={()=>{
              const task=document.getElementById('task')
              task?.scrollIntoView({block:'start'})
              task?.focus({preventScroll:true})
            }}><Flag size={15}/>先看挑战</button>}
          </div>
        </div>
        <section className="surface steps">
          <div className="flex">
            <h2>{tree?'学习科技树':'学习顺序'}</h2>
            <div className="segments">
              <button aria-pressed={tree} onClick={()=>graph(true)}><GitBranch size={16}/>科技树</button>
              <button aria-pressed={!tree} onClick={()=>graph(false)}><List size={16}/>列表</button>
            </div>
          </div>
          {tree?<PathTree route={p} target={item.id} whole={showAll} display={display}/>:<>
            <div className="path-hint"><span>{begin?'已会的可以跳过，点任意一步可直接试学。':'这些知识点都已学会，可以复习或撤销标记。'}</span>
              {begin&&p.all.length!==p.pending.length&&<button className="plain-link" onClick={()=>display(!showAll)}>{showAll?'只看待学':'查看完整路径'}</button>}
            </div>
            <ol className="step-list">
              {shown.map((l,i)=>{
                const done=known.has(l.id),skipped=!done&&!p.active.has(l.id)
                const used=p.usage.get(l.id)!.filter(n=>showAll||!begin||p.active.has(n.id))
                return <li className={done?'done':skipped?'skipped':''} key={l.id}>
                  <span className="index">{done?<Check size={16}/>:skipped?'–':i+1}</span>
                  <div className="step-body">
                    <a href={lessonLink(l.id,item.id)} className="step-link">
                      <b>{l.title}<ChevronRight size={16}/></b>
                      <span style={tint(areas[l.subject].color)}><em>{areas[l.subject].name}</em> · {gradeLabel(l)} · {l.minutes} 分钟</span>
                      <small>{skipped?'当前路径已略过这一步':end.includes(l.id)?'目标知识点':used.length?'用于理解「'+used[0].title+'」'+(used.length>1?'等 '+used.length+' 步':''):l.unit}</small>
                    </a>
                    <button aria-label={(done?'撤销已会 ':'标记已会 ')+l.title} className={'btn '+(done?'soft':'ghost')} onClick={()=>mark(l.id,done?undefined:'self')}>
                      {done?<><RotateCcw size={13}/>{data.learnt[l.id].how==='quiz'?'自测通过':'已会'}</>:<><Check size={15}/>我会了</>}
                    </button>
                  </div>
                </li>
              })}
            </ol>
          </>}
        </section>
        <Finish item={item} jump={toTask}/>
      </div>
      <aside className="side-col">
        <div className="surface side-box">
          <Status p={p}/>
          <StartingPoint item={item} p={p}/>
          {begin&&<div className="next-box">
            <span className="tiny">下一步 · {begin.minutes} 分钟</span>
            <h3>{begin.title}</h3>
            {begin.hook&&<p><Text value={begin.hook}/></p>}
          </div>}
          <a className="btn primary wide" href={lessonLink(begin?.id??end[0],item.id)}><Play size={16} fill="currentColor"/>{begin?viewed||p.pending.length!==p.all.length?'继续学习':'开始学习':'回顾目标知识'}</a>
          {begin&&begin.id!==end[0]&&<a className="btn ghost wide" href={lessonLink(end[0],item.id)}>直接试学目标 <ArrowRight size={14}/></a>}
          <div className="side-actions"><Save id={item.id}/><CopyButton share value={window.location.href}/></div>
        </div>
        <div className="surface side-box compact">
          <h3>这条路径涉及</h3>
          {subjects.map(s=><a className="side-subject" key={s} href={mapLink(s)}><Mark id={s} size={16}/>{areas[s].name}<small>{p.all.filter(v=>v.subject===s).length} 个知识点</small><ChevronRight size={15}/></a>)}
          {p.minutes!==fullTime&&<p className="muted">按你已会的内容，预计节省 {studyTime(fullTime-p.minutes)}。</p>}
        </div>
      </aside>
    </div>
  </main>
}
const narrow=matchMedia('(max-width:830px)')
function onWidth(change:()=>void){
  narrow.addEventListener('change',change)
  return ()=>narrow.removeEventListener('change',change)
}
function LessonPage({target,lesson,jump,transfer}:{target:End,lesson:Reading,jump:boolean,transfer:boolean}){
  const {plan,visit,known,mark,data}=useStudy()
  const p=plan(target)
  const inside=p.all.some(n=>n.id===lesson.id)
  const index=p.all.findIndex(v=>v.id===lesson.id)
  const next=p.pending.find(l=>l.id!==lesson.id)
  const previous=p.all[index-1]
  const done=known.has(lesson.id)
  const reviewed=data.review.includes(lesson.id)
  const last=done&&!p.pending.length
  const [open,toggle]=useState(false)
  const [chat,showChat]=useState(false)
  const small=useSyncExternalStore(onWidth,()=>narrow.matches)
  const senior=lesson.stage==='大学'
  const playFirst=(grades(lesson)?.[0]??10)<=2&&labIndex.has(lesson.id)
  const active=useRef<HTMLAnchorElement>(null)
  useEffect(()=>{
    visit(target.id,lesson.id)
    const el=active.current
    if(el?.parentElement)el.parentElement.scrollTop=el.offsetTop-el.parentElement.offsetTop-42
  },[lesson.id,target.id])
  useEffect(()=>{
    if(!transfer||jump)return
    const frame=requestAnimationFrame(()=>document.getElementById('quiz')?.scrollIntoView({block:'start'}))
    return ()=>cancelAnimationFrame(frame)
  },[transfer,jump])
  return <main className="wrap page study-page classroom">
    <Bread item={target} lesson={lesson}/>
    <div className="columns">
      <div className="content-col">
        <article className={'surface lesson'+(playFirst?' early-lesson':'')}>
          <div className="flex lesson-meta">
            <div className="topic inline"><Mark id={lesson.subject}/>{areas[lesson.subject].name} · <span title={ageHint}>{gradeLabel(lesson,true)}</span><span className="lesson-time"><Clock3 size={15}/>{lesson.minutes} 分钟</span></div>
            <Save id={lesson.id} small/>
          </div>
          <div className="lesson-title">
            <h1>{lesson.title}</h1>
            <div>
              <Speak text={[lesson.hook,lesson.body,lesson.example].join(' ')} label="听讲解"/>
              {small&&<button className="plain-link family-toggle" onClick={()=>showChat(true)}>{senior?<><MessagesSquare size={16}/>同伴讨论</>:<><HeartHandshake size={16}/>家长陪学</>}</button>}
            </div>
          </div>
          {chat&&<Popup title={senior?'一起说说看':'陪孩子聊一句'} onClose={()=>showChat(false)}><Conversation lesson={lesson} compact/></Popup>}
          {lesson.hook&&<p className="hook"><Text value={lesson.hook}/></p>}
          {playFirst&&<Lab id={lesson.id} jump={jump}/>}
          <div className="lesson-text"><Paragraphs value={lesson.body}/></div>
          <div className="example"><h2>看个例子</h2><Paragraphs value={lesson.example}/></div>
          {!playFirst&&<Lab id={lesson.id} jump={jump}/>}
          <div className="between-tools">
            {lesson.needs.length>0?<button className="plain-link" onClick={()=>toggle(!open)} aria-expanded={open}><GitBranch size={16}/>{open?'收起':'补一补'}前置知识</button>:<span/>}
            <Ask lesson={lesson} target={target}/>
          </div>
          {open&&<div className="catchup">{lesson.needs.map(id=><a key={id} href={lessonLink(id,target.id)}>
            <Mark id={school.points.get(id)!.subject}/>{school.points.get(id)!.title}{known.has(id)&&<Check className="ok" size={16}/>}<ChevronRight size={15}/></a>)}</div>}
          <Quiz key={lesson.id+transfer} lesson={lesson} target={target} start={transfer?'transfer':'base'}/>
          <Sources lesson={lesson}/>
        </article>
        <div className="after-lesson">
          {done?<button className="btn ghost" onClick={()=>mark(lesson.id)}><RotateCcw size={15}/>撤销已会</button>
            :!reviewed?<button className="btn outline" onClick={()=>mark(lesson.id,'self')}><Check size={16}/>我已经会了</button>:<span className="muted">回看例题，再试一次</span>}
          {(done||reviewed)&&next?<a className="btn primary" href={lessonLink(next.id,target.id)}>{p.all.indexOf(next)<index?'回去补学':reviewed?'先看下一步':'下一步'} · {next.title}<ArrowRight size={16}/></a>:
            !done&&!reviewed?<button className="btn primary" onClick={()=>{
              const quiz=document.getElementById('quiz')
              if(quiz?.dataset.round==='transfer')quiz.querySelector<HTMLButtonElement>('.rounds button')?.click()
              else {quiz?.focus({preventScroll:true});quiz?.scrollIntoView({block:'center'})}
            }}>去自测 <ArrowRight size={16}/></button>:
            <a href={planLink(target.id)} className="btn primary">查看学习路径 <ArrowRight size={15}/></a>}
        </div>
        {last&&<div className="congrats"><Trophy size={26}/><div><h3>路径上的知识点都已学完</h3><p>试着不看例题，用自己的话讲一遍。</p></div></div>}
        {last&&<Finish item={target}/>}
        <div className="lesson-nav">
          {previous?<a className="plain-link" href={lessonLink(previous.id,target.id)}><ArrowLeft size={14}/>上一步 · {previous.title}</a>:<span/>}
          {labIndex.has(lesson.id)&&<a className="plain-link" href={link('labs',lesson.subject)}>更多动手课<ChevronRight size={14}/></a>}
          <a className="plain-link" href={link('goals',lesson.subject)}>探索更多路径<ChevronRight size={14}/></a>
        </div>
      </div>
      <aside className="side-col">
        {!small&&<Conversation lesson={lesson} compact/>}
        <div className="surface side-box outline-box">
          <span className="tiny">当前路径</span>
          <h3><a href={planLink(target.id)}>{target.title}</a></h3>
          <Status p={p}/>
          <nav aria-label="课程步骤" className="outline-nav">
            {p.all.map((l,i)=><a key={l.id} ref={l.id===lesson.id?active:null} className={l.id===lesson.id?'reading':''} href={lessonLink(l.id,target.id)} aria-current={l.id===lesson.id?'step':undefined}>
              <span>{known.has(l.id)?<Check size={14} className="ok"/>:p.active.has(l.id)?i+1:'–'}</span>{l.title}
            </a>)}
          </nav>
          {!inside&&<a href={planLink(target.id)} className="plain-link">回到目标路径</a>}
        </div>
      </aside>
    </div>
  </main>
}

function Backup(){
  const {data,set}=useStudy()
  const [pending,confirm]=useState<RecordState>()
  const [notice,notify]=useState('')
  const input=useRef<HTMLInputElement>(null)
  function output(){
    const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
    const a=document.createElement('a')
    a.href=url
    a.download='超省学习通-学习记录-'+new Date().toISOString().slice(0,10)+'.json'
    a.click()
    setTimeout(()=>URL.revokeObjectURL(url),3000)
  }
  async function read(){
    const file=input.current?.files?.[0]
    if(!file)return
    if(input.current)input.current.value=''
    notify('');confirm(undefined)
    try{
      if(file.size>16_000_000)throw Error()
      confirm(parseProgress(await file.text()))
    }catch{notify('没有导入。请选择本站导出的学习记录 JSON 文件。')}
  }
  return <div className="surface backup">
    <h3>本地学习记录</h3><p>进度、练习结果、已保存的挑战草稿和陪学小记都留在当前浏览器中。换设备前可以导出备份，请妥善保管。</p>
    <div className="buttons"><button onClick={output} className="btn outline"><Download size={15}/>导出</button>
      <button onClick={()=>input.current?.click()} className="btn outline"><FileUp size={15}/>导入</button></div>
    <input type="file" ref={input} accept=".json,application/json" hidden onChange={read}/>
    {pending&&<div className="import-check"><p>备份里有 {Object.keys(pending.learnt).length} 个已会知识点、{pending.saved.length} 项收藏、{Object.keys(pending.drafts).length} 份挑战草稿和 {Object.keys(pending.memories).length} 条陪学小记。导入会替换这里的记录。</p>
      <button className="btn primary" onClick={()=>{set(pending);confirm(undefined);notify('已恢复备份。')}}>确认替换</button>
      <button className="btn ghost" onClick={()=>confirm(undefined)}>取消</button></div>}
    <p role="status">{notice}</p>
  </div>
}
function Personal(){
  const {data,known,plan}=useStudy()
  const review=reviewQueue(data)
  const tabs=[['recent','最近学习',History],['review','待复习',ListChecks],['saved','我的收藏',BookMarked],['learnt','已会',CheckCircle2],['completed','已完成挑战',Trophy],['drafts','挑战草稿',NotebookPen]] as const
  const [tab,show]=useState<string>('recent')
  const learnt=Array.from(known).sort((a,b)=>data.learnt[b].at-data.learnt[a].at)
  const ids=tab==='learnt'?learnt:tab==='recent'?data.recent.map(v=>v.id):tab==='review'?review:tab==='saved'?data.saved:tab==='drafts'?Object.keys(data.drafts).sort((a,b)=>data.drafts[b].at-data.drafts[a].at):data.completed
  const passed=learnt.filter(k=>data.learnt[k].how==='quiz')
  const recent=data.recent[0]
  const last=recent&&school.ends.get(recent.id)!
  const next=last&&(plan(last).active.has(recent.lesson)?school.points.get(recent.lesson):plan(last).pending[0])
  return <main className="wrap page personal">
    <div className="heading"><h1>我的学习</h1><FamilyButton/></div>
    <div className="columns">
      <div className="content-col">
        {last&&<div className="resume">
          <div><div className="topic inline"><Target size={15}/>上次学到</div><h2>{last.title}</h2>
            <p>{next?.title??'这条路径已学完，可以回顾或挑战自己。'}</p></div>
          <a className="btn primary" href={next?lessonLink(next.id,last.id):planLink(last.id)}>{next?'继续学习':'回顾路径'}<ArrowRight size={15}/></a>
        </div>}
        <section className="surface records">
          <nav className="pills">{tabs.map(([id,name,Icon])=><button key={id} aria-pressed={tab===id} onClick={()=>show(id)}><Icon size={15}/>{name}</button>)}</nav>
          <PracticeEntry tab={tab}/>
          {!ids.length?<Empty title={tab==='recent'?'从第一个问题开始':'这里还没有记录'} text={tab==='drafts'?'在学习路径最后的小挑战里写下思路，保存后可以在这里继续。':tab==='review'?'答错的题会在这里等你。再做对一次，就可以移出待复习。':'选择一个感兴趣的目标，系统会为你整理需要的知识。'}>
            <a href={link('goals')} className="btn primary">浏览学习路径<ArrowRight size={16}/></a>
          </Empty>:ids.map(id=>{
            const item=school.ends.get(id)!
            return <div className="record-row" key={id}>
              <Row item={item} href={tab==='drafts'?link('plan',id,{show:'task'}):tab==='review'?reviewLink(data,id):undefined}/>
              {tab==='drafts'&&<a className="btn soft" href={link('plan',id,{show:'task'})}>继续写</a>}
              {tab==='saved'&&<Save small id={id}/>}
              {tab==='learnt'&&<small>{data.learnt[id].how==='quiz'?'自测通过':'自己标记'}</small>}
              {tab==='review'&&<a className="btn soft" href={reviewLink(data,id)}>{data.review.includes(id)?'重学':'再练换题'}</a>}
            </div>
          })}
        </section>
      </div>
      <aside className="side-col">
        <div className="surface stats">
          {[[known.size,'已会知识点'],[passed.length,'自测通过'],[review.length,'待复习'],[data.completed.length,'完成挑战']].map(([n,t])=><div key={t}><strong>{n}</strong><span>{t}</span></div>)}
        </div>
        <Backup/>
      </aside>
    </div>
  </main>
}

export default function Pages({route}:{route:Route}){
  if(route.page==='goals')return <Goals route={route}/>
  if(route.page==='me'&&route.id==='family'){
    const choosing=route.params.get('choose')==='1'
    return <Family key={String(choosing)} choosing={choosing} shared={route.params.get('try')??''}/>
  }
  if(route.page==='me')return route.id==='practice'?<ShortPractice route={route}/>:<Personal/>
  const item=school.ends.get(route.id)
  if(item&&route.page==='plan')return <Plan item={item} key={route.id} toTask={route.params.get('show')==='task'}/>
  if(item&&'needs' in item&&route.page==='learn'){
    const chosen=school.ends.get(route.params.get('for')??'')
    const target=chosen&&school.plan(chosen).all.some(l=>l.id===item.id)?chosen:item
    return <WithLesson key={item.id+'-'+target.id} point={item}>{lesson=><LessonPage lesson={lesson} target={target} jump={route.params.get('lab')==='1'} transfer={route.params.get('practice')==='transfer'}/>}</WithLesson>
  }
  return <main className="wrap page"><Empty title="找不到这个知识点" text="路径可能已经调整。试试按关键词重新搜索。"><a className="btn primary" href="#/">返回知识地图</a></Empty></main>
}
