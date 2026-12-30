import {cardTitle} from './labels'
import {useEffect, useMemo, useRef, useState} from 'react'
import { ArrowRight, BookOpen, Check, ChevronRight, ChevronDown, History, List, Maximize2, Minimize2, Network, Search, X } from 'lucide-react'
import { useStudy } from './progress'
import type { Route } from './route'
import {link, mapLink, planLink} from './route'
import { activeSubjects, forSubject, school, starters } from './core'
import { areas } from './subjects'
import { gradeLabel, ageHint, grades, includesGrade, ageLabel, years } from './ages'
import { makeLanes } from './mapData'
import type {Lane} from './mapData'
import type { Subject, Point as Lesson } from './model'
import { Empty, GoalCard, Mark, stageColors } from './ui'

import { SubjectTree } from './PathTree'

function Hero({open}:{open:(value:string)=>void}) {
  return <section className="hero">
    <div className="hero-text">
      <h1>今天想<span>学会</span>什么？</h1>
      <button className="home-search" onClick={()=>open('')} aria-label="搜索学习目标或知识点">
        <Search size={21}/><span>输入学习目标或知识点，找到适合你的路径</span><span className="shortcut"><kbd>Ctrl</kbd> <kbd>K</kbd></span>
        <span className="primary search-go">找路径 <ArrowRight size={17}/></span>
      </button>
      <div className="samples"><span>试试</span>{starters.slice(0,3).map(item=><a key={item.id} href={planLink(item.id)}>{item.title}</a>)}</div>
    </div>
    <img className="hero-art" alt="" width="1881" height="836" src="./study.webp" fetchPriority="high"/>
  </section>
}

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
function Panel({subject,route}:{subject:Subject,route:Route}){
  const [large,enlarge]=useState(false)
  const [showSubjects,show]=useState(false)
  const section = useRef<HTMLElement>(null)
  const {goals,lessons}=forSubject(subject)
  const lanes=useMemo(()=>makeLanes(subject),[subject])
  const tabValue=route.params.get('tab')
  const stageValue=route.params.get('stage')??''
  const stage=lanes.some(l=>l.stage===stageValue)?stageValue:''
  const tab=tabs.some(t=>t[0]===tabValue)?tabValue:'graph'
  const year=Number(route.params.get('grade'))
  const grade=year>0&&lessons.some(l=>(!stage||l.stage===stage)&&includesGrade(l,year))?year:0
  const setTab=(t:string,s='',g=0)=>{location.hash=mapLink(subject,t,s,g)}
  useEffect(()=>{
    if(!large)return
    const escape=(e:KeyboardEvent)=>{if(e.key==='Escape')enlarge(false)}
    document.body.classList.add('full-open')
    addEventListener('keydown',escape)
    return ()=>{document.body.classList.remove('full-open');removeEventListener('keydown',escape)}
  },[large])
  useEffect(()=>{
    if(!large&&route.id && section.current && (section.current.getBoundingClientRect().top<0 || location.hash.includes('stage=')))section.current.scrollIntoView({block:'start'})
  },[route.hash,large,route.id])
  return <>
    <section ref={section} className={'map-section'+(large?' fullscreen':'')} id="subjects">
      <div className="section-head">
        <div className="section-title">
          <h2>知识地图</h2><span>{activeSubjects.length} 门学科 <i>·</i> {school.lessons.length} 个知识点</span>
        </div>
        <div className="buttons">
          <div className="segments">
            {tabs.map(([key,text,Icon])=><button key={key} aria-pressed={tab===key} onClick={()=>setTab(key,stageValue,grade)}>
              <Icon size={16}/>{text}</button>)}
          </div>
          <button className="icon square" aria-label={large?'退出全屏':'全屏查看'} title={large?'退出全屏':'全屏查看'} onClick={()=>enlarge(!large)}>{large?<Minimize2 size={17}/>:<Maximize2 size={17}/>}</button>
        </div>
      </div>
      <div className="map-card">
        <aside className="subject-nav">
          <button className="phone-choose" onClick={()=>show(!showSubjects)} aria-expanded={showSubjects}><Mark id={subject}/>{areas[subject].name}<ChevronDown size={16}/></button>
          <nav className={showSubjects?'open':''} aria-label="按学科浏览">
            {activeSubjects.map(id=><a href={mapLink(id,tab??'',stageValue)} key={id} onClick={()=>show(false)}
              className={subject===id?'current':''} aria-current={id===subject?'page':undefined}><Mark id={id}/><span>{areas[id].name}</span><small>{forSubject(id).lessons.length}</small></a>)}
          </nav>
        </aside>
        <div className="map-body">
          <div className="map-title">
            <h3>{areas[subject].name}</h3><span>{lessons.length} 个知识点</span>
            <a href={link('goals',subject)} className="plain-link">{goals.length} 条目标路径<ChevronRight size={16}/></a>
          </div>
          {tab==='graph'&&<SubjectTree key={subject} subject={subject} requested={stageValue} grade={grade} change={(s,g)=>setTab('graph',s,g)} isFull={large} onFull={()=>enlarge(!large)}/>}
          {tab==='list'&&<Catalog key={subject} lanes={lanes} stage={stage} initial={grade} choose={(s,g)=>setTab('list',s,g)}/>}
          {tab==='history'&&<Chronology subject={subject}/>}
        </div>
      </div>
    </section>
    {goals.length>0&&<section className="more-goals">
      <div className="section-head"><h2>{areas[subject].name}能用来做什么？</h2><a href={link('goals',subject)} className="plain-link">全部路径 <ArrowRight size={16}/></a></div>
      <div className="cards">{goals.slice(0,3).map(g=><GoalCard key={g.id} item={g}/>)}</div>
    </section>}
  </>
}

export function Atlas({open,route}:{open:(value:string)=>void,route:Route}){
  return <main className="wrap home">
    <Hero open={open}/>
    <Panel subject={route.subject} route={route}/>
  </main>
}
