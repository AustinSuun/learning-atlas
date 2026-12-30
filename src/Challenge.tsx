import {useEffect, useRef, useState} from 'react'
import {CheckCircle2, ChevronDown, Flag, Lightbulb, NotebookPen, Trophy} from 'lucide-react'
import {type Challenge, type GoalInfo} from './model'
import type {End} from './graph'
import {readChallenge} from './reader'
import {draftLength,useStudy} from './progress'
import {Paragraphs} from './Practice'
import './challenge.css'

function Draft({id}:{id:string}){
  const {data,saveDraft,failed}=useStudy()
  const saved=data.drafts[id]?.text??''
  const [draft,edit]=useState(saved)
  const [editing,start]=useState(!!saved)
  const dirty=draft!==saved
  return <div className="challenge-draft">
    {!editing?<button className="plain-link" onClick={()=>start(true)}><NotebookPen size={16}/>写下我的思路</button>:<>
      <label>我的思路
        <textarea rows={4} value={draft} maxLength={draftLength} onChange={e=>edit(e.target.value)}
          autoFocus={!saved} placeholder="写下计算步骤、判断依据或作品要点。也可以在纸上作答。"/>
      </label>
      <div className="flex">
        <span className="tiny" role="status">{failed?'浏览器未能保存，请先复制内容。':dirty?'尚未保存 · '+draft.length+' / '+draftLength:saved?'已保存到此浏览器':'草稿只保存在此浏览器，会随学习记录一起导出。'}</span>
        <button className="plain-link" onClick={()=>saveDraft(id,draft)} disabled={!dirty||(!saved&&!draft.trim())}>
          {saved&&!draft.trim()?'删除草稿':'保存草稿'}
        </button>
      </div>
    </>}
  </div>
}

function Project({item,jump}:{item:GoalInfo,jump:boolean}){
  const {complete,data}=useStudy()
  const done=data.completed.includes(item.id)
  const [exercise,set]=useState<Challenge|null>()
  const [attempt,retry]=useState(0)
  const panel=useRef<HTMLElement>(null)
  useEffect(()=>{
    let active=true
    readChallenge(item).then(value=>{if(active)set(value)}).catch(()=>{if(active)set(null)})
    return ()=>{active=false}
  },[item,attempt])
  useEffect(()=>{
    if(!jump||!exercise)return
    const frame=requestAnimationFrame(()=>{
      panel.current?.scrollIntoView({block:'start'})
      panel.current?.focus({preventScroll:true})
    })
    return ()=>cancelAnimationFrame(frame)
  },[jump,exercise])
  return <section className="finish" id="task" ref={panel} tabIndex={-1}>
    <h3><Flag size={18}/>最后的小挑战</h3>
    {exercise?<><Paragraphs value={exercise.task}/>
      <Draft id={item.id}/>
      <details className="worked">
        <summary><Lightbulb size={17}/>核对参考解法<ChevronDown size={16}/></summary>
        <div className="answer-body"><Paragraphs value={exercise.solution}/></div>
      </details>
      <button onClick={()=>complete(item.id)} className={'btn '+(done?'soft':'outline')} aria-pressed={done}>
        {done?<CheckCircle2 size={17}/>:<Trophy size={17}/>}{done?'已完成挑战，点击撤销':'我能独立完成了'}
      </button>
    </>:exercise===null?<p role="alert">暂时没能加载挑战。<button className="plain-link" onClick={()=>{set(undefined);retry(v=>v+1)}}>重试</button></p>:<p role="status">正在打开挑战…</p>}
  </section>
}

export function Finish({item,jump=false}:{item:End,jump?:boolean}){
  return 'targets' in item?<Project key={item.id} item={item} jump={jump}/>:null
}
