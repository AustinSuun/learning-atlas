import {cardTitle} from './labels'
import {useEffect, useMemo, useRef, useState} from 'react'
import { ArrowRight, BookOpen, Check, ChevronRight, ChevronDown, History, List, Maximize2, Minimize2, Network, Search, X } from 'lucide-react'
import { useStudy } from './progress'
import type { Route } from './route'
import {link, mapLink, planLink} from './route'
import { activeSubjects, forSubject, school } from './core'
import { areas } from './subjects'
import { gradeLabel, ageHint, grades, includesGrade, ageLabel, years } from './ages'
import { makeLanes } from './mapData'
import type {Lane} from './mapData'
import type { Subject, Point as Lesson } from './model'
import { Empty, Mark, stageColors } from './ui'

import { SubjectTree } from './PathTree'

function Catalog({lanes,stage,choose,initial}:{lanes:Lane[],stage:string,choose:(s:string,grade?:number)=>void,initial:number}){
  const {known}=useStudy()
  const [q,filter]=useState('')
  const grade=initial
  const chosen=lanes.filter(l=>!stage||l.stage===stage)
  const units=new Map<string,Lesson[]>()
  for(const lane of chosen)for(const lesson of lane.all){
    if(grade&&!includesGrade(lesson,grade))continue
    if(q.trim()&&![lesson.title,cardTitle(lesson),lesson.unit,lesson.hook,...(lesson.aliases??[])].join('').toLowerCase().includes(q.toLowerCase().trim()))continue
    const key=lesson.stage+' / '+lesson.unit
    if(!units.has(key))units.set(key,[])
    units.get(key)!.push(lesson)
  }
  return <div className="catalog">
    <div className="catalog-controls">
      <div className="pills"><button aria-pressed={!stage} onClick={()=>choose('')}>全部</button>
        {lanes.map(l=><button key={l.stage} aria-pressed={stage===l.stage} onClick={()=>choose(l.stage)}>{l.stage}</button>)}</div>
      {(!stage||stage==='小学'||stage==='初中')&&<select aria-label="选择年级" title={ageHint} className="grade-filter" value={grade} onChange={e=>choose(stage,Number(e.target.value))}><option value="0">所有年级</option>{years.map((name,i)=>i>0&&chosen.some(l=>l.all.some(v=>includesGrade(v,i)))&&<option key={i} value={i}>{name} · {ageLabel(i)}</option>)}</select>}<label className="mini-search"><Search size={15}/><input placeholder="筛选知识点" aria-label="筛选知识点" value={q} onChange={e=>filter(e.target.value)}/>{q&&<button aria-label="清空筛选" onClick={()=>filter('')}><X size={15}/></button>}</label>
    </div>
    {Array.from(units).map(([unit,list])=><section key={unit} className="unit">
      <h4>{unit}<small>{list.length}</small></h4>
      <div className="unit-list">{list.map(l=><a key={l.id} href={planLink(l.id)} className="concept">
        {known.has(l.id)?<Check className="ok" size={16}/>:<i style={{background:stageColors[l.stage]}}/>}
        <span>{l.title}{grades(l)&&<small className="age-in-list" title={ageHint}>{gradeLabel(l)}</small>}</span><small>{l.minutes} 分</small><ChevronRight size={15}/></a>)}</div>
    </section>)}
    {!units.size&&<Empty title="没有匹配的知识点" text="换个说法，或者切换学段看看。"/>}
  </div>
}

function Chronology({subject}:{subject:Subject}){
  const {timeline}=forSubject(subject)
  return <div className="timeline">
    <p>{areas[subject].intro}</p>
    {timeline.map((event,i)=><article key={i}>
      <b>{event.time}</b>
      <div>
        <h3>{event.title}</h3>
        <p>{event.body}</p>
        <a href={planLink(event.lesson)} className="plain-link"><BookOpen size={15}/>{school.points.get(event.lesson)?.title}<ArrowRight size={14}/></a>
      </div>
    </article>)}
  </div>
}

const tabs=[['graph','科技树',Network],['list','列表',List],['history','学科脉络',History]] as const
function SubjectMenu({subject,tab,stage}:{subject:Subject,tab:string,stage:string}){
  const [open,show]=useState(false)
  const menu=useRef<HTMLElement>(null)
  const trigger=useRef<HTMLButtonElement>(null)
  useEffect(()=>{
    if(!open)return
    const dismiss=(e:Event)=>{if(!menu.current?.contains(e.target as Node))show(false)}
    const escape=(e:KeyboardEvent)=>{
      if(e.key==='Escape'){
        e.preventDefault()
        show(false)
        trigger.current?.focus()
      }
    }
    menu.current?.querySelector('.current')?.scrollIntoView({block:'nearest'})
    document.addEventListener('pointerdown',dismiss)
    document.addEventListener('focusin',dismiss)
    document.addEventListener('keydown',escape)
    return ()=>{
      document.removeEventListener('pointerdown',dismiss)
      document.removeEventListener('focusin',dismiss)
      document.removeEventListener('keydown',escape)
    }
  },[open])
  return <aside className="subject-nav" ref={menu}>
    <h1><button className="subject-choose" ref={trigger} onClick={()=>show(!open)} aria-expanded={open}
      aria-label={'切换学科，当前为'+areas[subject].name} aria-controls="subject-menu" title="切换学科">
      <Mark id={subject} size={20}/>{areas[subject].name}<ChevronDown size={16}/>
    </button></h1>
    <div className="subject-menu" id="subject-menu" hidden={!open}>
      <div className="flex">
        <b>切换学科</b><span>{activeSubjects.length} 门学科 · {school.lessons.length} 个知识点</span>
        <a className="plain-link" href={link('goals',subject)}>{areas[subject].name}目标路径<ChevronRight size={15}/></a>
      </div>
      <nav aria-label="按学科浏览">
        {activeSubjects.map(id=><a href={mapLink(id,tab,stage)} key={id} onClick={()=>show(false)}
          className={subject===id?'current':''} aria-current={id===subject?'page':undefined}><Mark id={id}/><span>{areas[id].name}</span><small>{forSubject(id).lessons.length}</small></a>)}
      </nav>
    </div>
  </aside>
}

export function Atlas({route}:{route:Route}){
  const subject=route.subject
  const [large,enlarge]=useState(false)
  const {goals,lessons}=forSubject(subject)
  const lanes=useMemo(()=>makeLanes(subject),[subject])
  const stageValue=route.params.get('stage')??''
  const stage=lanes.some(l=>l.stage===stageValue)?stageValue:''
  const tab=tabs.find(t=>t[0]===route.params.get('tab'))?.[0]??'graph'
  const year=Number(route.params.get('grade'))
  const grade=year>0&&lessons.some(l=>(!stage||l.stage===stage)&&includesGrade(l,year))?year:0
  const setTab=(t:string,s='',g=0)=>{location.hash=mapLink(subject,t,s,g)}
  useEffect(()=>{
    if(!large)return
    const escape=(e:KeyboardEvent)=>{
      if(e.key==='Escape'&&!e.defaultPrevented&&!document.querySelector('dialog[open]'))enlarge(false)
    }
    window.addEventListener('keydown',escape)
    return ()=>window.removeEventListener('keydown',escape)
  },[large])
  const navigation=<div className="map-navigation">
    <SubjectMenu subject={subject} tab={tab} stage={stageValue}/>
    <div className="map-summary">
      <span>{lessons.length} 个知识点</span>
      <a href={link('goals',subject)} className="plain-link">{goals.length} 条目标路径<ChevronRight size={15}/></a>
    </div>
    <div className="segments" aria-label="知识地图视图">
      {tabs.map(([key,text,Icon])=><button key={key} aria-pressed={tab===key} onClick={()=>setTab(key,stageValue,grade)}>
        <Icon size={16}/>{text}</button>)}
    </div>
  </div>
  return <main className="home">
    <section className={'map-section'+(large?' fullscreen':'')} id="subjects" aria-label="知识地图">
      {tab==='graph'?<SubjectTree key={subject} subject={subject} requested={stageValue} grade={grade}
        change={(s,g)=>setTab('graph',s,g)} isFull={large} onFull={()=>enlarge(!large)} navigation={navigation}/>:<>
        <div className="map-bar">
          {navigation}
          <button className="icon" aria-label={large?'退出全屏':'全屏查看'} title={large?'退出全屏':'全屏查看'} onClick={()=>enlarge(!large)}>{large?<Minimize2 size={17}/>:<Maximize2 size={17}/>}</button>
        </div>
        {tab==='list'?<Catalog key={subject} lanes={lanes} stage={stage} initial={grade} choose={(s,g)=>setTab('list',s,g)}/>:<Chronology key={subject} subject={subject}/>}
      </>}
    </section>
  </main>
}
