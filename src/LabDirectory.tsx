import {useState} from 'react'
import {ArrowRight, Check, Clock3, GitBranch, MousePointerClick, Search} from 'lucide-react'
import {school,activeSubjects} from './core'
import {stages} from './model'
import {labIndex} from './labIndex'
import {areas} from './subjects'
import {schoolRows} from './curriculum'
import {ageHint,ageLabel,gradeLabel,includesGrade,years} from './ages'
import {link,planLink,type Route} from './route'
import {useStudy} from './progress'
import {clean,courseScope} from './search'
import {Empty,Mark,tint} from './ui'
import {LabCover} from './LabCovers'
import './directory.css'

const first=['math-carry','physics-loop','cs-pixels','language-mark-tone','technology-blocks','engineering-gears','arts-onepoint','earth-contour','economics-break-even']
const sequence=[...new Set([...first,...labIndex.keys()])]
const labs=sequence.map(id=>({point:school.points.get(id)!,title:labIndex.get(id)!.title}))
const subjects=activeSubjects.filter(id=>labs.some(x=>x.point.subject===id))

export default function LabDirectory({route}:{route:Route}){
  const {known}=useStudy()
  const [q,input]=useState('')
  const subject=subjects.find(id=>id===route.id)??''
  const param=route.params.get('grade')??''
  const requested=/^[1-9]$/.test(param)?Number(param):0
  const forGrade=(n:number)=>n>=1&&n<=6?'小学':n>=7&&n<=9?'初中':''
  const stage=stages.find(s=>s===route.params.get('stage'))??forGrade(requested)
  const grade=forGrade(requested)===stage?requested:0
  const byYear=stage==='小学'||stage==='初中'
  const yearOptions=years.map((_,i)=>i).filter(n=>n&&(!stage||forGrade(n)===stage))
  const scope=courseScope(q)
  const group=scope?.group
    ?schoolRows(scope.stage,scope.grade).find(g=>g.name===scope.group)?.courses.map(c=>c.id):undefined
  const keyword=clean(q)
  const matching=labs.filter(({point:l,title})=>{
    if(scope)return (!scope.stage||l.stage===scope.stage)&&(!scope.grade||includesGrade(l,scope.grade))
      &&(!scope.subject||l.subject===scope.subject)
      &&(!scope.group||group?.includes(l.subject))
    return !keyword||clean([areas[l.subject].name,l.title,l.unit,title,...l.aliases??[]].join(' ')).includes(keyword)
  })
  const options=matching.filter(({point:l})=>(!stage||l.stage===stage)&&(!grade||includesGrade(l,grade)))
  const visible=options.filter(({point:l})=>!subject||l.subject===subject)
  function select(s:string,t:string,n=0){location.hash=link('labs',s,{stage:t,grade:n?String(n):''})}
  const filtered=!!(subject||stage||q.trim())
  if(filtered)visible.sort(({point:a},{point:b})=>stages.indexOf(a.stage)-stages.indexOf(b.stage)
    ||activeSubjects.indexOf(a.subject)-activeSubjects.indexOf(b.subject)
    ||school.level.get(a.id)!-school.level.get(b.id)!)
  function clear(){input('');select('','')}
  return <main className="wrap page directory">
    <div className="heading">
      <h1>动手课</h1>
      <p>选一节课，动手试出自己的答案。学前活动请大人陪同，年级和年龄供选课参考。</p>
    </div>
    <div className="filters">
      <label className="mini-search"><Search size={17}/><input value={q} type="search" aria-label="搜索动手课" placeholder="试试一年级数学、拼音、电路" onChange={e=>input(e.target.value)}/></label>
      <select aria-label="筛选学段" value={stage} onChange={e=>select(subject,e.target.value)}>
        <option value="">全部学段</option>
        {stages.map(s=><option key={s} value={s}>{s} · {matching.filter(l=>l.point.stage===s&&(!subject||l.point.subject===subject)).length}</option>)}
      </select>
      <select aria-label="筛选学科" value={subject} onChange={e=>select(e.target.value,stage,grade)}>
        <option value="">全部学科</option>
        {subjects.map(s=><option key={s} value={s}>{areas[s].name} · {options.filter(l=>l.point.subject===s).length}</option>)}
      </select>
      {(!stage||byYear)&&<select className="lab-grade" title={ageHint} aria-label="筛选年级" value={grade} onChange={e=>{
        const n=Number(e.target.value)
        select(subject,forGrade(n)||stage,n)
      }}>
        <option value={0}>{byYear?'全部年级':'年级与参考年龄'}</option>
        {yearOptions.map(n=><option key={n} value={n}>{years[n]} · {ageLabel(n)}</option>)}
      </select>}
      <span className="muted count-labs" role="status">{new Set(visible.map(v=>v.point.subject)).size} 门学科 · {visible.length} 节动手课</span>
      {filtered&&visible.length>0&&<button type="button" className="plain-link" onClick={clear}>清除筛选</button>}
    </div>
    {!visible.length&&<Empty title="没有符合条件的动手课" text="换一个学段、学科或关键词试试。">
      <button className="btn outline" onClick={clear}>清除筛选</button>
    </Empty>}
    <div className="cards">
      {visible.map(({point:l,title})=><article key={l.id} className="goal-card lab-card" style={tint(areas[l.subject].color)}>
        {!filtered&&<LabCover id={l.id}/>}
        <div className="flex">
          <span className="subject-line"><Mark id={l.subject}/>{areas[l.subject].name}</span>
          <span className="lab-year">{gradeLabel(l)}</span>
        </div>
        <a className="try-activity" href={link('learn',l.id,{lab:'1'})}>
          <h3>{title}</h3><p>{l.title}</p>
        </a>
        <div className="flex">
          <a className="inline" href={planLink(l.id)} aria-label={l.title+'的学习路径'}><GitBranch size={15}/>看路径</a>
          {known.has(l.id)?<span className="ok"><Check size={14}/>已会</span>:<span className="inline muted"><Clock3 size={14}/>{l.minutes} 分钟</span>}
          <span className="inline"><MousePointerClick size={16}/>动手试试<ArrowRight size={14}/></span>
        </div>
      </article>)}
    </div>
  </main>
}
