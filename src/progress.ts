import { createContext, useContext, useState, useEffect } from 'react'
import { endpoints,type End } from './graph'
import { school } from './core'

const key = 'chaosheng.progress.v1'
export const draftLength=2000
export const memoryLength=200
export type Evidence = 'self' | 'quiz'
export const rounds = ['base','transfer'] as const
export type Round = typeof rounds[number]
const outcomes = ['retry','right','revised','hint','solution'] as const
export type Outcome = typeof outcomes[number]
export type Attempt = {at:number,result:Outcome}
export type Practice = Partial<Record<Round,Attempt>>
export interface RecordState {
  version:1
  learnt:Record<string,{how:Evidence,at:number}>
  review:string[]
  saved:string[]
  recent:{id:string,lesson:string,at:number}[]
  completed:string[]
  drafts:Record<string,{text:string,at:number}>
  exemptions:Record<string,string[]>
  /** 每课每种练习仅保留最近结果。不保存选了哪项或草算内容。 */
  practice:Record<string,Practice>
  memories:Record<string,{text:string,at:number}>
}
export const blank = ():RecordState=>({version:1,learnt:{},review:[],saved:[],recent:[],completed:[],drafts:{},exemptions:{},practice:{},memories:{}})
export function parseProgress(str:string):RecordState {
  const raw = JSON.parse(str)
  if(!raw || raw.version!==1 || !raw.learnt || typeof raw.learnt!=='object' || Array.isArray(raw.learnt)
    || ![raw.review,raw.saved,raw.recent,raw.completed].every(Array.isArray)) throw Error('文件格式不正确')
  const p=blank()
  const validDate = (x:unknown)=>typeof x==='number' && x>=0 && x<=8.64e15
  for (const [id,r] of Object.entries(raw.learnt as RecordState['learnt'])) {
    if(school.points.has(id) && r && ['self','quiz'].includes(r.how) && validDate(r.at)) p.learnt[id]={how:r.how,at:r.at}
  }
  const keep=(li:string[],has:(arg:string)=>boolean)=>Array.from(new Set(li.filter(id=>typeof id==='string'&&has(id))))
  p.review=keep(raw.review,id=>school.points.has(id))
  for(const [id,row] of Object.entries((raw.practice??{}) as RecordState['practice'])){
    if(!school.points.has(id)||!row)continue
    for(const round of rounds){
      const attempt=row[round]
      if(!attempt||!outcomes.includes(attempt.result)||!validDate(attempt.at))continue
      const entry:Practice=p.practice[id]??={}
      entry[round]={at:attempt.at,result:attempt.result}
    }
  }
  p.saved=keep(raw.saved,id=>school.ends.has(id))
  p.completed=keep(raw.completed,id=>school.ends.has(id)&&!school.points.has(id))
  for(const [id,values] of Object.entries(raw.exemptions??{})){
    const target=school.ends.get(id)
    if(!target||!Array.isArray(values))continue
    const valid=new Set(school.plan(target).all.map(l=>l.id))
    p.exemptions[id]=keep(values,n=>valid.has(n)&&!endpoints(target).includes(n))
  }
  for(const [id,draft] of Object.entries((raw.drafts??{}) as RecordState['drafts'])){
    const target=school.ends.get(id)
    if(!target||!('targets' in target)||!draft||typeof draft.text!=='string'||!validDate(draft.at))continue
    if(draft.text.trim()&&draft.text.length<=draftLength)p.drafts[id]={text:draft.text,at:draft.at}
  }
  for(const [id,note] of Object.entries((raw.memories??{}) as RecordState['memories'])){
    if(!school.points.has(id)||!note||typeof note.text!=='string'||!validDate(note.at))continue
    if(note.text.trim()&&note.text.length<=memoryLength)p.memories[id]={text:note.text,at:note.at}
  }
  const visited=new Set<string>()
  for (const row of raw.recent) {
    if(!row || visited.has(row.id) || !school.ends.has(row.id) || !school.points.has(row.lesson) || !validDate(row.at)) continue
    if(!school.plan(school.ends.get(row.id)!).usage.has(row.lesson))continue
    p.recent.push({id:row.id,lesson:row.lesson,at:row.at})
    visited.add(row.id)
    if(p.recent.length===20)break
  }
  return p
}
function load(){
  try {const data=localStorage.getItem(key);return data ? parseProgress(data) : blank()} catch {return blank()}
}
const toggle = (arr:string[],id:string,yes=!arr.includes(id))=>yes?[id,...arr.filter(x=>x!==id)]:arr.filter(x=>x!==id)

function reinstate(list:Record<string,string[]>,id:string){
  return Object.fromEntries(Object.entries(list).map(([k,ids])=>[k,ids.filter(v=>v!==id)]))
}

export function recordAttempt(p:RecordState,id:string,round:Round,result:Outcome,at:number):RecordState {
  const previous=p.practice[id]
  if(result==='right'&&previous?.[round]?.result==='retry')result='revised'
  const row={...previous,[round]:{at,result}}
  const practice={...p.practice,[id]:row}
  // 保留旧版 review 里自测的语义。换题不影响基础自测或路径上的已会标记。
  if(round==='transfer')return {...p,practice}
  const review=toggle(p.review,id,result==='retry')
  const learnt={...p.learnt}
  if(result==='retry')delete learnt[id]
  else learnt[id]={how:'quiz',at}
  return {...p,practice,review,learnt,exemptions:reinstate(p.exemptions,id)}
}

export function reviewQueue(p:RecordState){
  const extra=Object.keys(p.practice).filter(id=>p.practice[id].transfer?.result==='retry')
  return [...new Set([...p.review,...extra])]
}

export function useProgress() {
  const [data,set]=useState(load)
  const [failed,setFailed]=useState(false)
  useEffect(()=>{
    try { localStorage.setItem(key,JSON.stringify(data)); setFailed(false) } catch { setFailed(true) }
  },[data])
  useEffect(()=>{
    function sync(e:StorageEvent) {
      if(e.key===key) set(prev=>JSON.stringify(prev)===e.newValue?prev:load())
    }
    addEventListener('storage',sync)
    return ()=>removeEventListener('storage',sync)
  },[])
  const known = new Set(Object.keys(data.learnt))
  function updateExemptions(id:string,items:string[]){
    set(p=>({...p,exemptions:{...p.exemptions,[id]:items}}))
  }
  function mark(id:string, how?:Evidence) {
    set(p=>{
      const learnt={...p.learnt}
      if(how) learnt[id]={how,at:Date.now()}
      else delete learnt[id]
      return {...p,learnt,exemptions:reinstate(p.exemptions,id),review:how==='quiz'?toggle(p.review,id,false):p.review}
    })
  }
  function attempt(id:string,round:Round,result:Outcome){
    const at=Date.now()
    set(p=>recordAttempt(p,id,round,result,at))
  }
  function save(id:string){set(p=>({...p,saved:toggle(p.saved,id)}))}
  function saveDraft(id:string,text:string){
    set(p=>{
      const drafts={...p.drafts}
      if(text.trim())drafts[id]={text:text.slice(0,draftLength),at:Date.now()}
      else delete drafts[id]
      return {...p,drafts}
    })
  }
  function complete(id:string){set(p=>({...p,completed:toggle(p.completed,id)}))}
  function keepMemory(id:string,text:string){
    const at=Date.now()
    set(p=>{
      const memories={...p.memories}
      if(text.trim())memories[id]={text:text.trim().slice(0,memoryLength),at}
      else delete memories[id]
      return {...p,memories}
    })
  }
  function visit(id:string,lesson:string){
    set(p=>({...p,recent:[{id,lesson,at:Date.now()},...p.recent.filter(r=>r.id!==id)].slice(0,20)}))
  }
  function plan(item:End){return school.plan(item,known,data.exemptions[item.id])}
  return {data,set,known,failed,mark,attempt,save,saveDraft,keepMemory,complete,visit,plan,updateExemptions}
}
export const Study = createContext<ReturnType<typeof useProgress>|null>(null)
export const useStudy = ()=>useContext(Study)!
