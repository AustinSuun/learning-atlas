import {useEffect, useMemo, useRef, useState} from 'react'
import type {CSSProperties, ReactNode} from 'react'
import { ArrowRight, Bookmark, Check, ChevronRight, Clock3, Compass, Route, Search, X } from 'lucide-react'
import {stages,type Subject,type Stage} from './model'
import {areas} from './subjects'
import {gradeLabel,includesGrade,years,ages,ageLabel} from './ages'
import {school, starters,forSubject} from './core'
import { link, planLink,mapLink } from './route'
import {schoolRows,stageIds} from './curriculum'
import { useStudy } from './progress'
import type {End} from './graph'
import {studyTime} from './graph'
import {courseScope,searchIndex} from './search'
import {readText} from './reader'

export function tint(color:string):CSSProperties {return {'--accent':color} as CSSProperties}
export function Mark({id,size=18}:{id:Subject,size?:number}) {
  const {icon:Icon,color}=areas[id]
  return <span className="subject-mark" style={tint(color)}><Icon size={size} strokeWidth={2}/></span>
}
export function Popup({title,children,onClose,extra=''}:{title:string,children:ReactNode,onClose:()=>void,extra?:string}) {
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{
    const d=ref.current!
    const prior=document.activeElement as HTMLElement
    d.showModal()
    d.querySelector('input')?.focus()
    return ()=>{d.close();prior?.focus?.({preventScroll:true})}
  },[])
  return <dialog aria-label={title} className={'popup '+extra} ref={ref} onCancel={onClose}
    onClick={e=>{if(e.target===e.currentTarget)onClose()}}>
    <div className="dialog-inner">
      <div className="popup-head"><h2>{title}</h2><button aria-label="关闭" className="icon" onClick={onClose}><X size={19}/></button></div>
      {children}
    </div>
  </dialog>
}
export const stageColors:Record<Stage,string>={
  幼儿园:'#e58b27',小学:'#179979',初中:'#3374dc',高中:'#8058cf',大学:'#d26455'
}
export function Save({id,small=false}:{id:string,small?:boolean}){
  const {data,save}=useStudy()
  const saved=data.saved.includes(id)
  const text=saved?'取消收藏':'收藏路径'
  return <button type="button" aria-label={text} title={text} aria-pressed={saved} onClick={()=>save(id)} className={(small?'icon':'btn outline')+(saved?' saved':'')}><Bookmark fill={saved?'currentColor':'none'} size={17}/>{!small&&(saved?'已收藏':'收藏路径')}</button>
}
export function Row({item,desc=false,href}:{item:End,desc?:boolean,href?:string}){
  const {plan:getPlan}=useStudy()
  const isGoal='targets' in item
  const plan=getPlan(item)
  const text=isGoal?item.description:item.hook
  return <a href={href??planLink(item.id)} className="result-row">
    <Mark id={item.subject}/>
    <span className="grow">
      <strong>{item.title}</strong>
      <small>{isGoal&&item.major?item.major.name:areas[item.subject].name} · {isGoal?item.major?'本科入门任务':'目标路径':gradeLabel(item)+' · '+item.unit}</small>
      {desc&&text&&<span className="desc">{text}</span>}
    </span>
    {!plan.minutes?<span className="ok"><Check size={16}/> 已会</span>:<span className="quiet">{isGoal?plan.pending.length+' 个知识点':item.minutes+' 分钟'}</span>}
    <ChevronRight size={17}/>
  </a>
}

let find: ReturnType<typeof searchIndex>
let fullText=false
const destinations=[
  {terms:['找课试做','家长试做','陪学试做','陪学选课','家长选课','家长预习'],heading:'找课试做',href:link('me','family',{choose:'1'}),description:'按年级找一节课，先看例子和亲子提问，试做不影响学习记录'},
  {terms:['家长','陪学','家长陪学','陪学小记','家长陪伴'],heading:'家长陪学',href:link('me','family'),description:'看看这一课怎么问，记下孩子的原话'},
  {terms:['亲子','亲子活动','一起动手','亲子陪学'],heading:'小学亲子活动',href:link('me','family',{try:'psychology-help'}),description:'从一起贴画开始，练习先问再帮忙。可换活动、交换角色或暂停'},
  {terms:['错题','错题本','待复习','复习错题','重做错题'],heading:'再试一试',href:link('me','practice',{mode:'review'}),description:'打开上次留下的练习，每轮最多五道'},
  {terms:['复习已会','温习已会','温习','巩固练习'],heading:'温习已会',href:link('me','practice',{mode:'learnt'}),description:'从已会的课里选出一组练习'},
  {terms:['动手课','互动课','互动实验'],heading:'动手课',href:link('labs'),description:'按年级、学科和关键词找活动'},
]
function matchMap(q:string){
  const destination=destinations.find(d=>d.terms.includes(q.trim()))
  if(destination)return {...destination,points:[],subject:undefined,age:'',major:undefined}
  const scope=courseScope(q)
  if(!scope)return
  const {subject,stage,grade}=scope
  const cluster=scope.group&&stage&&stage!=='大学'?schoolRows(stage,grade).find(g=>g.name===scope.group):undefined
  const points=(cluster?cluster.courses.flatMap(t=>t.list):subject?forSubject(subject).lessons:school.lessons)
    .filter(l=>(!stage||l.stage===stage)&&(!grade||includesGrade(l,grade)))
  if(!points.length)return
  const age=grade?ageLabel(grade):stage?ages[stage]:''
  const year=grade?years[grade]:stage
  const href=subject?mapLink(subject,'graph',stage||'all',grade):link('campus',stageIds[stages.indexOf(stage as Stage)],{grade:grade?String(grade):'',group:scope.group??''})
  const major=subject&&(!stage||stage==='大学')?school.goals.find(g=>g.major?.name===scope.name):undefined
  return {subject,href,points,major,heading:year+(scope.name??'')+' · '+(subject?'科技树':'学科目录'),age}
}
export function SearchBox({value,onClose}:{value:string,onClose:()=>void}){
  const [q,setQ]=useState(value)
  const [active,setActive]=useState(0)
  const [limit,more]=useState(30)
  const [quick,update]=useState(!fullText)
  const list=useRef<HTMLDivElement>(null)
  if(!find)find=searchIndex([...school.ends.values()])
  useEffect(()=>{
    if(fullText){update(false);return}
    let live=true
    readText().then(corpus=>{
      if(!fullText){
        find=searchIndex([...school.ends.values()],corpus)
        fullText=true
      }
      if(live)update(false)
    }).catch(()=>{})
    return ()=>{live=false}
  },[])
  const initial=!q.trim()
  const jump=useMemo(()=>matchMap(q),[q])
  const offset=jump?1:0
  const results=useMemo(()=>initial?starters:jump?jump.major?[jump.major,...jump.points]:jump.points:find(q),[q,jump,initial,quick])
  const hits=offset+results.length
  return <Popup title="查找学习目标或知识点" onClose={onClose} extra="find">
    <div className="query">
      <Search size={22}/>
      <input placeholder="搜索目标、学科或知识点" aria-label="搜索目标、学科或知识点" autoComplete="off" value={q} onChange={e=>{setQ(e.target.value);setActive(0);more(30);list.current?.scrollTo(0,0)}}
        onKeyDown={e=>{
          if(e.nativeEvent.isComposing)return
          if(e.key==='Enter'&&hits>0){
            e.preventDefault()
            const item=results[active-offset]
            const url=jump&&active===0?jump.href:item&&planLink(item.id)
            if(url){onClose();window.location.hash=url}
          }
          if(['ArrowUp','ArrowDown'].includes(e.key)&&hits){
            e.preventDefault()
            const pos=Math.min(Math.min(limit+offset,hits)-1,Math.max(0,active+(e.key==='ArrowUp'?-1:1)))
            setActive(pos);list.current?.querySelectorAll('a')[pos]?.scrollIntoView({block:'nearest'})
          }
        }}/>
      {q&&<button aria-label="清空关键词" className="icon" onClick={()=>{setQ('');setActive(0);list.current?.parentElement?.querySelector('input')?.focus()}}><X size={18}/></button>}
    </div>
      <p className="tiny" aria-live="polite">{initial?'试试这些问题':jump?'description' in jump?'直接打开':'直接进入课程，或选择一个知识点':results.length+' 个相关结果'+(quick?' · 当前匹配标题、目标与关键词':'')}</p>
    <div className="search-results" ref={list}>
      {jump&&<div className={active===0?'highlight':''} onMouseMove={()=>setActive(0)}>
        <a href={jump.href} className="result-row" onClick={onClose}>
          {jump.subject?<Mark id={jump.subject}/>:<Compass size={20}/>}
            <span className="grow"><strong>{jump.heading}</strong><small>{'description' in jump?jump.description:(jump.age?jump.age+' · ':'')+jump.points.length+' 个知识点'}</small></span>
          <ArrowRight size={18}/>
        </a>
      </div>}
      {results.slice(0,limit).map((end,i)=><div key={end.id} className={i+offset===active?'highlight':''} onClick={onClose} onMouseMove={()=>setActive(i+offset)}>
        <Row item={end}/>
      </div>)}
      {limit<results.length&&<button className="btn ghost wide" onClick={()=>more(limit+30)}>显示更多</button>}
        {hits===0&&<Empty title="还没找到合适的路径" text="试试更短的词，比如「向量」「电路」或「阅读」。"><a className="btn soft" href={link('goals')} onClick={onClose}>浏览学习目标 <ArrowRight size={16}/></a></Empty>}
    </div>
    <div className="find-hint">↑ ↓ 选择　 ↵ 打开路径　 Esc 关闭</div>
  </Popup>
}
export function GoalCard({item}:{item:End}){
  const {plan}=useStudy()
  const p=plan(item)
  return <article className="goal-card" style={tint(areas[item.subject].color)}>
    <div className="flex"><span className="subject-line"><Mark id={item.subject}/>{'major' in item&&item.major?item.major.name:areas[item.subject].name}</span><Save id={item.id} small/></div>
    <a href={planLink(item.id)}><h3>{item.title}</h3><p>{'targets' in item?item.description:item.hook}</p></a>
    <div className="flex"><span className="muted inline"><Route size={15}/>{p.pending.length} 步<span className="dot"/><Clock3 size={14}/>{studyTime(p.minutes)}</span><ArrowRight size={18}/></div>
  </article>
}
export function Empty({title,text,children}:{title:string,text:string,children?:ReactNode}) {
  return <div className="empty"><Compass size={34} color="#8798bf"/><h3>{title}</h3><p>{text}</p>{children}</div>
}
