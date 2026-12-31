import {useMemo,useState} from 'react'
import {ChevronDown,ChevronRight,MousePointerClick,Search} from 'lucide-react'
import {activeSubjects,school} from './core'
import {areas} from './subjects'
import {ageHint,ageLabel,gradeLabel,includesGrade,years} from './ages'
import {labIndex} from './labIndex'
import {familyMatches} from './familySearch'
import {Mark} from './ui'

export function FamilyFinder({preview}:{preview:(id:string)=>void}){
  const [query,search]=useState('')
  const [year,pickYear]=useState('')
  const [subject,pickSubject]=useState('')
  const [handsOn,toggle]=useState(false)
  const [limit,more]=useState(9)
  const matches=useMemo(()=>familyMatches(query),[query])
  const options=matches.filter(p=>(!year||p.stage===year||includesGrade(p,Number(year)))&&(!handsOn||labIndex.has(p.id)))
  const counts=new Map<string,number>()
  for(const p of options)counts.set(p.subject,(counts.get(p.subject)??0)+1)
  const results=subject?options.filter(p=>p.subject===subject):options
  const filtered=!!(query.trim()||year||subject||handsOn)
  function clear(){search('');pickYear('');pickSubject('');toggle(false);more(9)}
  return <section className="surface family-finder" aria-label="选课试做">
    <div className="finder-tools">
      <label className="mini-search"><Search size={18}/>
        <input aria-label="搜索陪学课程" type="search" placeholder="试试分数、拼音、初二物理" maxLength={80}
          value={query} onChange={e=>{search(e.target.value);more(9)}}/>
      </label>
      <select title={ageHint} aria-label="学段或年级" value={year} onChange={e=>{pickYear(e.target.value);more(9)}}>
        <option value="">全部学段和年级</option>
        <option value="幼儿园">幼儿园 · {ageLabel(0)}</option>
        {['小学','初中'].map((stage,i)=><optgroup label={stage} key={stage}>
          <option value={stage}>{stage}全部年级</option>
          {years.map((name,n)=>n>0&&(n>6)===!!i&&<option value={n} key={n}>{name} · {ageLabel(n)}</option>)}
        </optgroup>)}
        <option>高中</option><option>大学</option>
      </select>
      <select aria-label="陪学学科" value={subject} onChange={e=>{pickSubject(e.target.value);more(9)}}>
        <option value="">全部学科</option>
        {activeSubjects.map(id=><option key={id} value={id} disabled={!counts.has(id)&&id!==subject}>
          {areas[id].name} · {counts.get(id)??0}</option>)}
      </select>
      <label className="finder-lab"><input type="checkbox" checked={handsOn} onChange={e=>{toggle(e.target.checked);more(9)}}/>只看动手课</label>
    </div>
    <div className="flex finder-count">
      <p role="status">{filtered?'找到 '+results.length+' 节课':'可试做全部 '+school.lessons.length+' 节课'}</p>
      {filtered&&<button type="button" className="plain-link" onClick={clear}>清除筛选</button>}
    </div>
    {!results.length&&<p className="finder-empty">暂时没有匹配的课。可以少写一个词，或放宽年级和学科。</p>}
    <div className="finder-list">
      {results.slice(0,limit).map(p=><button type="button" key={p.id} aria-haspopup="dialog"
        className="finder-item" onClick={()=>preview(p.id)}>
        <div><span><Mark id={p.subject} size={16}/>{areas[p.subject].name} · {gradeLabel(p)}</span>
          <b>{p.title}</b>
          {labIndex.has(p.id)&&<small><MousePointerClick size={15}/>{labIndex.get(p.id)!.title}</small>}
        </div><ChevronRight size={16}/>
      </button>)}
    </div>
    {limit<results.length&&<button type="button" className="plain-link finder-more" onClick={()=>more(limit+12)}>再看一些<ChevronDown size={16}/></button>}
  </section>
}
