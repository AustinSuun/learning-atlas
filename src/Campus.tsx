import {lazy,Suspense} from 'react'
import {ArrowRight, ChevronRight, Network, School, Sprout, BookOpen, GraduationCap, NotebookText, ListFilter} from 'lucide-react'
import {ages,ageHint,ageLabel,years} from './ages'
import {stages,type Stage} from './model'
import {introduction,schoolRows,stageIds} from './curriculum'
import {link,mapLink,planLink,type Route} from './route'
import {areas} from './subjects'
import {Mark,tint} from './ui'
import './campus.css'

const University=lazy(()=>import('./University'))
const badges=[Sprout,BookOpen,NotebookText,School,GraduationCap]

function SchoolYears({stage,route}:{stage:Exclude<Stage,'大学'>,route:Route}){
  const year=Number(route.params.get('grade'))
  const allowed=stage==='小学'?[1,2,3,4,5,6]:stage==='初中'?[7,8,9]:[]
  const grade=allowed.includes(year)?year:0
  const every=schoolRows(stage,grade)
  const focus=every.find(row=>row.name===route.params.get('group'))
  const groups=focus?[focus]:every
  const courses=groups.flatMap(g=>g.courses)
  const linkFor=(n:number,group=focus?.name??'')=>link('campus',stageIds[stages.indexOf(stage)],{grade:n?String(n):'',group})
  return <>
    <div className="school-summary">
      <h2>{grade?years[grade]:stage}{stage==='幼儿园'?'活动':'课程'} <small>{courses.reduce((n,t)=>n+t.list.length,0)} 个知识点</small></h2>
      {allowed.length>0&&<div className="year-select" title={ageHint}><ListFilter size={16}/>
        <select aria-label="按年级查看课程" value={grade} onChange={e=>location.hash=linkFor(Number(e.target.value))}>
          <option value="0">全部年级</option>
          {allowed.map(n=><option key={n} value={n}>{years[n]} · {ageLabel(n)}</option>)}
        </select>
      </div>}
    </div>
    {focus&&<a className="plain-link" href={linkFor(grade,'')}>查看{grade?years[grade]:stage}所有学科 <ArrowRight size={14}/></a>}
    {groups.map(g=><section key={g.name} className="course-section">
      <h3>{g.name}</h3>
      <div className="cards">
        {g.courses.map(({id,title,list,sample})=>{
          const tree=mapLink(id,'graph',stage,grade)
          const first=sample??list[0]
          return <article className="surface campus-course" key={id} style={tint(areas[id].color)}>
            <a className="campus-subject" href={tree}><Mark id={id} size={21}/><b>{title}</b><small>{list.length} 个知识点</small><ChevronRight size={16}/></a>
            <a className="try-first" href={planLink(first.id)}>
              <span>{sample?'试一条路径':'学一个知识点'}</span>
              <strong>{first.title}<ArrowRight size={15}/></strong>
            </a>
            <div className="course-foot">
              <a href={tree}><Network size={15}/>展开科技树</a>
              <a href={mapLink(id,'list',stage,grade)}>按单元查看<ChevronRight size={15}/></a>
            </div>
          </article>
        })}
      </div>
    </section>)}
    <p className="campus-note">课程按学习主题归类，含可选拓展。{stage!=='高中'&&ageHint}</p>
  </>
}
export default function Campus({route}:{route:Route}){
  const stage=stages[stageIds.indexOf(route.id)]??'小学'
  return <main className="wrap page campus">
    <div className="heading">
      <h1>学科目录</h1>
      <p>{introduction[stage]}</p>
    </div>
    <nav className="stage-tabs" aria-label="选择学段">{stages.map((s,i)=>{
      const Icon=badges[i]
      return <a key={s} href={link('campus',stageIds[i])} aria-current={stage===s?'page':undefined}>
        <Icon size={22}/><span>{s}<small>{ages[s]||(s==='高中'?'普通高中':'本科专业')}</small></span>
      </a>
    })}</nav>
    {stage==='大学'?<Suspense fallback={<p className="loading">正在打开本科专业目录…</p>}><University route={route}/></Suspense>:<SchoolYears route={route} stage={stage}/>}
  </main>
}
