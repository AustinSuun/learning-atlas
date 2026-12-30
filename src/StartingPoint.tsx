import {useRef,useState} from 'react'
import {Check, ChevronDown, ListChecks, SlidersHorizontal} from 'lucide-react'
import type {End,RoutePlan} from './graph'
import { endpoints,studyTime } from './graph'
import { school } from './core'
import {stages, type Point as Lesson} from './model'
import {WithLesson} from './WithLesson'
import {useStudy} from './progress'
import {Popup} from './ui'
import {Paragraphs,Quiz} from './Practice'
import './starting.css'

function Selection({item,p,close}:{item:End,p:RoutePlan,close:()=>void}){
  const {known,updateExemptions,data}=useStudy()
  const [ids,set]=useState<string[]>(data.exemptions[item.id]??[])
  const available=p.all.filter(l=>!endpoints(item).includes(l.id)&&!known.has(l.id))
  const draft=school.plan(item,known,ids)
  const listRef=useRef<HTMLDivElement>(null)
  const starts=stages.filter(stage=>available.some(l=>l.stage===stage))
  function setLevel(stage?:typeof stages[number]){
    set(available.filter(l=>!stage||stages.indexOf(l.stage)<stages.indexOf(stage)).map(l=>l.id))
    listRef.current?.scrollTo(0,0)
  }
  function change(items:Lesson[],skip:boolean){
    const chosen=new Set(ids)
    for (const l of items) {
      if (skip)chosen.add(l.id)
      else chosen.delete(l.id)
    }
    set([...chosen])
  }
  return <Popup title="选出可以跳过的基础" onClose={close} extra="starting">
    <p className="muted">只调整当前路径，不会记成已掌握。已选知识点用到的基础也会一并略过，其他分支仍需要的除外。</p>
    <div className="fast-start" aria-label="按阶段选择起点">
      {starts.slice(1).map(stage=><button key={stage} onClick={()=>setLevel(stage)}>从{stage}开始</button>)}
      <button onClick={()=>setLevel()}>只学目标</button>
    </div>
    <div className="stage-pick" ref={listRef}>
      {stages.map(stage=>{
        const list=available.filter(l=>l.stage===stage)
        if(!list.length)return null
        const count=list.filter(l=>ids.includes(l.id)).length
        return <div key={stage} className={count===list.length?'excluded-stage':''}>
          <div className="flex"><h3>{stage} <small>{count} / {list.length}</small></h3>
            <button className="plain-link" onClick={()=>change(list,count!==list.length)}>{count===list.length?'取消全选':'跳过这组'}</button>
          </div>
          <div className="exempt-options">{list.map(l=><button key={l.id} className={!draft.active.has(l.id)&&!ids.includes(l.id)?'also-skipped':''} aria-pressed={ids.includes(l.id)} onClick={()=>change([l],!ids.includes(l.id))}>
            {ids.includes(l.id)&&<Check size={13}/>}{l.title}
          </button>)}</div>
        </div>
      })}
    </div>
    <div className="flex preview"><p>还需学 <b>{draft.pending.length}</b> 个知识点，约 <b>{studyTime(draft.minutes)}</b>{draft.pending[0]&&<small>起点 · {draft.pending[0].title}</small>}</p>
      <button className="plain-link" onClick={()=>set([])}>重置</button>
    </div>
    <button className="btn primary wide" onClick={()=>{updateExemptions(item.id,ids);close()}}>应用到这条路径</button>
  </Popup>
}

// 每次挑通过后能省去最多步骤的前置。若答错，只向这个概念的上游探测。
export function probe(item:End,p:RoutePlan,known:ReadonlySet<string>,skip:string[],tried:string[],miss?:Lesson){
  const roots=endpoints(item)
  const candidates=(miss?school.plan(miss).all:p.pending)
    .filter(l=>p.active.has(l.id)&&!roots.includes(l.id)&&!tried.includes(l.id))
  return candidates.map(l=>({l,remaining:school.plan(item,known,[...skip,l.id]).minutes}))
    .sort((a,b)=>a.remaining-b.remaining)[0]?.l
}

function Placement({item,p,close}:{item:End,p:RoutePlan,close:()=>void}){
  const {data,known}=useStudy()
  const skipped=data.exemptions[item.id]??[]
  const [initial]=useState(p.minutes)
  const [node,change]=useState<Lesson|undefined>(()=>probe(item,p,known,skipped,[]))
  const [used,remember]=useState<string[]>([])
  const [solved,answer]=useState<boolean>()
  const seen=node?[...used,node.id]:used
  const following=solved===undefined?undefined:probe(item,p,known,skipped,seen,solved?undefined:node)
  return <Popup title="测一测，从哪里开始" onClose={close} extra="placement">
    {node&&<>
      <p className="muted">最多 3 题。从影响后续最多的前置知识开始。答对会标记自测通过，答错会加入待复习。</p>
      <div className="probe-node">第 {used.length+1} 题 · {node.title}</div>
      <WithLesson point={node} key={node.id}>{l=><>
      <details className="probe-context">
        <summary>需要情境？查看这节课的例子</summary>
        <Paragraphs value={l.example}/>
      </details>
      <Quiz target={item} lesson={l} onAttempt={answer}/>
      </>}</WithLesson>
      <div className="flex probe-foot">
        <span className="tiny">{initial>p.minutes?'预计节省 '+studyTime(initial-p.minutes):'当前还需 '+studyTime(p.minutes)}</span>
        {following&&seen.length<3?<button className="btn primary" onClick={()=>{remember(seen);change(following);answer(undefined)}}>下一题</button>:
          <button className="btn primary" onClick={close}>看学习路径</button>}
      </div>
    </>}
  </Popup>
}

export function StartingPoint({item,p}:{item:End,p:RoutePlan}){
  const {known,data}=useStudy()
  const [dialog,set]=useState('')
  const close=()=>set('')
  const hasOptions=p.all.some(l=>!endpoints(item).includes(l.id)&&!known.has(l.id))
  const test=p.pending.some(l=>!endpoints(item).includes(l.id))
  if(!hasOptions&&!dialog)return null
  return <div className="choose-start">
    <button className="plain-link" onClick={()=>set('skip')}><SlidersHorizontal size={15}/>{data.exemptions[item.id]?.length?'调整起点':'设定起点'}<ChevronDown size={13}/></button>
    {test&&<button className="plain-link" onClick={()=>set('test')}><ListChecks size={16}/>测测基础</button>}
    {dialog==='skip'&&<Selection item={item} p={p} close={close}/>}
    {dialog==='test'&&<Placement item={item} p={p} close={close}/>}
  </div>
}
