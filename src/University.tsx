import {useEffect,useRef,useState} from 'react'
import {ArrowRight, Check, ChevronRight, ExternalLink, GraduationCap, Search, X} from 'lucide-react'
import catalog from '../content/catalog/majors.json'
import {bridges} from '../content/majors'
import {type Route,link,planLink} from './route'
import {school,degreeGoals} from './core'
import {areas} from './subjects'
import {Mark} from './ui'
import {gradeLabel} from './ages'
import {useStudy} from './progress'
import {studyTime} from './graph'

const majors=catalog.items
type Major=typeof majors[number]
const codeOf=(m:Major)=>m.groupCode||m.categoryCode
const byCategory=[...new Map(majors.map(m=>[m.categoryCode,m.category]))]
const groups=[...new Set(majors.map(codeOf))].map(id=>{
  const items=majors.filter(m=>codeOf(m)===id)
  return {id,name:items[0].group||items[0].category,category:items[0].categoryCode,items}
})
const jump=(code:string)=>link('campus','university',{major:code})
const normalize=(s:string)=>s.normalize('NFKC').replace(/\s+/g,'').toLowerCase()

function MajorSearch({route}:{route:Route}){
  const [query,write]=useState('')
  const [index,select]=useState(0)
  const wrapper=useRef<HTMLDivElement>(null)
  const list=useRef<HTMLDivElement>(null)
  const q=normalize(query)
  const matches=q?majors.filter(m=>normalize(m.name+m.code+m.category+m.group).includes(q))
    .sort((a,b)=>Number(normalize(b.name)===q)-Number(normalize(a.name)===q)||Number(b.name.startsWith(q))-Number(a.name.startsWith(q))):[]
  const clear=()=>{write('');select(0)}
  useEffect(()=>clear(),[route.hash])
  useEffect(()=>{
    function outside(e:PointerEvent){if(!wrapper.current?.contains(e.target as Node))clear()}
    document.addEventListener('pointerdown',outside)
    return ()=>document.removeEventListener('pointerdown',outside)
  },[])
  return <div className="major-search" ref={wrapper}>
    <label className="mini-search">
      <Search size={17}/>
      <input aria-label="搜索本科专业" placeholder="输入专业名称或代码，如人工智能" autoComplete="off" value={query}
        onChange={e=>{write(e.target.value);select(0);list.current?.scrollTo(0,0)}}
        onKeyDown={e=>{
          if(e.nativeEvent.isComposing)return
          if(e.key==='Escape')clear()
          if(e.key==='Enter'&&matches[index]){location.hash=jump(matches[index].code);clear()}
          if(['ArrowUp','ArrowDown'].includes(e.key)&&matches.length){
            e.preventDefault()
            const i=Math.max(0,Math.min(matches.length-1,index+(e.key==='ArrowUp'?-1:1)))
            select(i)
            list.current?.querySelectorAll('a')[i]?.scrollIntoView({block:'nearest'})
          }
        }}/>
      {q&&<button aria-label="清空专业搜索" onClick={clear}><X size={16}/></button>}
    </label>
    {q&&<div className="major-matches" ref={list}>
      <p className="tiny" aria-live="polite">{matches.length?'找到 '+matches.length+' 个专业':'没有匹配的专业，试试更短的关键词。'}</p>
      {matches.map((m,i)=><a key={m.code} className={index===i?'pointed':''} href={jump(m.code)} onMouseMove={()=>select(i)} onClick={clear}>
        <span>{m.name}<small>{m.category}{m.group?' · '+m.group:''}</small></span><small>{m.code}</small>
      </a>)}
    </div>}
  </div>
}

function Entry({group,selected}:{group:typeof groups[number],selected?:Major}){
  const entry=bridges[group.id]
  const {plan}=useStudy()
  const course=selected&&degreeGoals.get(selected.code)
  const path=course&&plan(course)
  const tags=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    const parent=tags.current
    if(!parent)return
    const current=parent.querySelector<HTMLElement>('[aria-current]')
    if(!current)parent.scrollTop=0
    else if(current.offsetTop<parent.scrollTop||current.offsetTop+current.clientHeight>parent.scrollTop+parent.clientHeight)parent.scrollTop=current.offsetTop-7
  },[selected])
  return <section className="major-reading">
    <p className="major-bread"><GraduationCap size={18}/>{group.items[0].category}{group.items[0].group&&<><ChevronRight size={14}/>{group.name}</>}</p>
    <div className="major-heading"><h2>{selected?.name??group.name}</h2>{selected?<small>{selected.code} · 学位门类为{selected.degree}</small>:<small>含 {group.items.length} 个专业</small>}</div>
    {course&&path?<div className="degree-task">
      <p className="tiny">专业入门任务</p>
      <h3>{course.title}</h3>
      <p>{course.description}</p>
      <div className="flex">
        <a className="btn primary" href={planLink(course.id)}>查看学习路径<ArrowRight size={15}/></a>
        <small>{path.pending.length?'还需 '+path.pending.length+' 步 · 约 '+studyTime(path.minutes):'已学完，可复习或挑战'}</small>
      </div>
    </div>:<p className="focus">{entry.focus}</p>}
    <p className="tag-heading">{selected?'切换本方向的专业':'选择专业，查看专属入门任务'}</p>
    <div className="major-tags" aria-label="选择专业" ref={tags}>
      {group.items.map(m=><a key={m.code} href={jump(m.code)} aria-current={m===selected?'true':undefined}>
        {m===selected&&<Check size={14}/>}{m.name}
      </a>)}
    </div>
    <div className="major-question">
      <p>{group.name} · 共同入门问题</p>
      <h3>{entry.question}</h3>
    </div>
    <div className="entry-steps">{entry.picks.map(([id,reason])=>{
      const point=school.ends.get(id)!
      return <a href={planLink(id)} key={id}>
        <Mark id={point.subject}/>
        <span><strong>{point.title}</strong><small>{areas[point.subject].name} · {'targets' in point?'学习目标':gradeLabel(point)}</small>
          <p>{reason}</p></span><ArrowRight size={17}/>
      </a>
    })}</div>
    <p className="campus-note">专业任务帮助你体验一项具体技能。同一方向还可探索上面的共同问题。各高校的完整课程以该校培养方案为准。</p>
  </section>
}

export default function University({route}:{route:Route}){
  const code=route.params.get('major')
  const selected=majors.find(m=>m.code===code)
  const key=selected?codeOf(selected):code
  const group=groups.find(g=>g.id===key)??groups.find(g=>g.category===key)??groups.find(g=>g.id==='0809')!
  const filtered=groups.filter(g=>g.category===group.category)
  const wrapper=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    const el=wrapper.current
    if(!el)return
    for(const current of el.querySelectorAll<HTMLElement>('nav a[aria-current]')){
      const col=current.parentElement!
      if(current.offsetTop<col.scrollTop||current.offsetTop+current.offsetHeight>col.scrollTop+col.clientHeight)col.scrollTop=current.offsetTop-16
    }
    if(el.getBoundingClientRect().top<0)el.scrollIntoView({block:'start'})
  },[code])
  return <section className="university">
    <div className="school-summary">
      <h2>本科专业 <small>{byCategory.length} 个门类 · {groups.filter(g=>g.id.length===4).length} 个专业类 · {majors.length} 个专业</small></h2>
      <MajorSearch route={route}/>
    </div>
    <div className="surface major-board" ref={wrapper}>
      <div className="major-facets">
        <div><h3>学科门类</h3>
          <nav aria-label="学科门类">{byCategory.map(([id,name])=><a key={id} href={jump(id)} aria-current={id===group.category?'true':undefined}>
            {name}<small>{majors.filter(m=>m.categoryCode===id).length}</small>
          </a>)}</nav>
          <select aria-label="选择学科门类" value={group.category} onChange={e=>location.hash=jump(e.target.value)}>{byCategory.map(([id,name])=><option key={id} value={id}>{name}</option>)}</select>
        </div>
        <div><h3>专业方向</h3>
          <nav aria-label="专业方向">{filtered.map(g=><a key={g.id} href={jump(g.id)} aria-current={g===group?'true':undefined}>
            {g.name}<ChevronRight size={15}/>
          </a>)}</nav>
          <select aria-label="选择专业方向" value={group.id} onChange={e=>location.hash=jump(e.target.value)}>{filtered.map(g=><option key={g.id} value={g.id}>{g.name}</option>)}</select>
        </div>
      </div>
      <Entry key={group.id} group={group} selected={selected}/>
    </div>
    <div className="major-source">专业名称和代码来自<a href={catalog.url} target="_blank" rel="noreferrer">教育部《{catalog.title}》<ExternalLink size={13}/></a>。交叉学科未再划分专业类。</div>
  </section>
}
