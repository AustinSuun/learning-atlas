import {useEffect, useRef, useState, type ComponentType} from 'react'
import {RotateCcw, SlidersHorizontal} from 'lucide-react'
import {labIndex} from './labIndex'
import './labs/labs.css'

type Module = {activities:Record<string,ComponentType>}
const groups = import.meta.glob<Module>('./labs/[A-Z]*.tsx')

function Activity({id,jump,heading='动手试一试'}:{id:string,jump:boolean,heading?:string}){
  const [version,set]=useState(0)
  const [Experiment,load]=useState<ComponentType|null>()
  const panel=useRef<HTMLElement>(null)
  const {group,title}=labIndex.get(id)!
  useEffect(()=>{
    let active=true
    const get=groups['./labs/'+group+'.tsx']
    if(!get){load(null);return}
    get().then(({activities})=>{
      if(active)load(()=>activities[id]??null)
    }).catch(()=>{if(active)load(null)})
    return ()=>{active=false}
  },[id,group])
  useEffect(()=>{
    if(!jump||!Experiment)return
    const frame=requestAnimationFrame(()=>{
      panel.current?.scrollIntoView({block:'start'})
      panel.current?.focus({preventScroll:true})
    })
    return ()=>cancelAnimationFrame(frame)
  },[jump,Experiment])
  return <section className="lab" ref={panel} aria-label="动手试一试" tabIndex={-1} data-lab={id}>
    <div className="flex">
      <h2><SlidersHorizontal size={17}/>{heading}</h2>
      {Experiment&&<button className="plain-link" onClick={()=>set(v=>v+1)}><RotateCcw size={13}/>重置</button>}
    </div>
    {Experiment?<Experiment key={version}/>:Experiment===null?
      <p role="alert">互动练习暂时没有加载成功。可以继续阅读和自测，或<button className="plain-link" onClick={()=>location.reload()}>刷新重试</button>。</p>:
      <p role="status">正在准备「{title}」…</p>}
  </section>
}

export function Lab({id,jump=false,heading}:{id:string,jump?:boolean,heading?:string}){
  return labIndex.has(id)?<Activity id={id} jump={jump} heading={heading} key={id}/>:null
}
