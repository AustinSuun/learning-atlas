import {school} from './core'
import {reviewQueue, type RecordState, type Round} from './progress'

export type SetMode='review'|'learnt'
export type Item={id:string,round:Round,at:number}
export const batchSize=5
export const practiceLabels={base:'基础自测',transfer:'换个情境'}

// 同一节课的两道练习有各自的最近一次结果。优先重做较早留下的题。
// 进入一轮后在组件内固定题单，答对一题不会跳过下一题。
export function practiceQueue(data:RecordState,mode:SetMode,subject=''){
  const review=new Set(reviewQueue(data))
  const list:Item[]=[]
  function push(id:string,round:Round){
    const point=school.points.get(id)
    if(!point||(subject&&point.subject!==subject))return
    const row=data.practice[id]
    const at=mode==='learnt'?Math.max(data.learnt[id].at,row?.base?.at??0,row?.transfer?.at??0):row?.[round]?.at??0
    list.push({id,round,at})
  }
  if(mode==='review'){
    for(const id of review){
      if(data.review.includes(id))push(id,'base')
      if(data.practice[id]?.transfer?.result==='retry')push(id,'transfer')
    }
  }else{
    for(const id of Object.keys(data.learnt)){
      if(review.has(id))continue
      const row=data.practice[id]
      // 自己标注已会的知识点先试基础题，做对过基础题的先换情境。
      const base=row?.base?.at??(data.learnt[id].how==='quiz'?data.learnt[id].at:-1)
      push(id,base<=(row?.transfer?.at??-1)?'base':'transfer')
    }
  }
  return list.sort((a,b)=>a.at-b.at)
}
