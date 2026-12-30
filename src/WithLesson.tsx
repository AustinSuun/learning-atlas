import {useEffect,useState,type ReactNode} from 'react'
import type {Point,Reading} from './model'
import {readLesson} from './reader'

export function WithLesson({point,children}:{point:Point,children:(lesson:Reading)=>ReactNode}){
  const [value,set]=useState<Reading|null>()
  const [attempt,retry]=useState(0)
  useEffect(()=>{
    let current=true
    readLesson(point).then(l=>{if(current)set(l)}).catch(()=>{if(current)set(null)})
    return ()=>{current=false}
  },[point.id,attempt])
  if(value===null)return <div className="empty" role="alert">
    <h3>暂时没能打开这节课</h3>
    <p>检查网络后重试。若课程刚更新，可以刷新页面，学习记录会保留。</p>
    <button className="btn primary" onClick={()=>{set(undefined);retry(n=>n+1)}}>重新加载</button>
  </div>
  if(value?.id!==point.id)return <p className="wrap loading" role="status">正在打开「{point.title}」…</p>
  return children(value)
}
