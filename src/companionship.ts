import {type Outcome,type Practice,type RecordState,type Round,rounds} from './progress'
import {lessonLink,link} from './route'

const observations:Record<Outcome,string>={
  retry:'留待再试',right:'答对了',revised:'再试后答对',hint:'看过提示后答对',solution:'看过解法后答对',
}
export function practiceNote(row:Practice){
  return rounds.map(k=>row[k]?(k==='base'?'基础题':'换题')+' · '+observations[row[k].result]:'').filter(Boolean)
}
export function parentMessage(row?:Practice,saved=false){
  if(saved)return '你们记下的这句话，下次还可以一起读。'
  const result=(row?.transfer?.at??-1)>(row?.base?.at??-1)?row?.transfer?.result:row?.base?.result
  switch(result){
    case 'revised':return '愿意再试一次，这份坚持值得一起高兴。'
    case 'retry':return '不必急着教会。先听听孩子已经想到了哪一步。'
    case 'solution':return '看懂一步，也值得停下来高兴一会儿。'
    case 'hint':return '会找线索也是本事。听孩子说说哪句提示帮到了自己。'
    case 'right':return '今天可以换一换，让孩子当老师，你当学生。'
    default:return '今天，听孩子讲一小步就好。'
  }
}
export function reviewLink(data:RecordState,id:string,target=id){
  return !data.review.includes(id)&&data.practice[id]?.transfer?.result==='retry'
    ?link('learn',id,{for:target,practice:'transfer'}):lessonLink(id,target)
}

export function conversation(row:Practice|undefined,how?:'self'|'quiz'){
  const current:Round=(row?.transfer?.at??-1)>(row?.base?.at??-1)?'transfer':'base'
  const result=row?.[current]?.result
  if(!result){
    if(how==='self')return ['自己标记为已会','“你觉得这里最有用的是哪一步？下回我们一起用用看。”']
    if(how==='quiz')return ['做对过这节课的自测','“要是我第一次学，你会从哪儿开始教我？”']
    return ['打开过这节课','“你想从哪个地方开始？我可以读给你听，也可以先听你说。”']
  }
  if(result==='retry')return current==='transfer'&&row?.base&&row.base.result!=='retry'
    ?['基础题答对了，换题可以再试','“基础题你已经做出来了。新题和它哪里一样，哪里变了？”']
    :['这里可以再想一想','“这道题里，你已经看懂哪一小块了？我们就从那里接着看。”']
  if(result==='revised')return ['再试一次，答对了','“你又试了一次，我很想听听，是哪一步让你改了想法？”']
  if(result==='solution')return ['看过解法，再试答对了','“我们把解法盖住吧。你记得从哪一步开始吗？说一步就好。”']
  if(result==='hint')return ['借着提示，答对了','“刚才那条提示里，哪个词最有用？我也想学学你的办法。”']
  if(row?.base&&row.transfer&&row.base.result!=='retry'&&row.transfer.result!=='retry')
    return ['两种情境都答对了','“两道题看起来不太一样，你是怎么发现它们有相同的地方的？”']
  return [current==='transfer'?'换个情境这道题答对了':'基础题答对了','“我想知道你的办法。要不要画给我看，或者讲给我听？”']
}

export function familyRows(data:RecordState) {
  const visits=new Map<string,RecordState['recent'][number]>()
  for(const visit of data.recent)if(!visits.has(visit.lesson))visits.set(visit.lesson,visit)
  const ids=new Set([...visits.keys(),...Object.keys(data.practice),...Object.keys(data.learnt),...data.review,...Object.keys(data.memories)])
  return [...ids].map(id=>{
    const row=data.practice[id],visit=visits.get(id),learnt=data.learnt[id]
    const at=Math.max(visit?.at??0,learnt?.at??0,row?.base?.at??0,row?.transfer?.at??0,data.memories[id]?.at??0)
    const legacy=data.review.includes(id)&&!row?.base
    const [fact,words]=legacy&&!row?.transfer?conversation({base:{at:0,result:'retry'}}):conversation(row,learnt?.how)
    const notes=practiceNote(row??{})
    if(legacy)notes.unshift('基础题 · 待复习')
    if(learnt?.how==='self')notes.push('自己标记为已会')
    if(learnt?.how==='quiz'&&!row?.base)notes.push('自测通过')
    const noteOnly=!visit&&!notes.length&&data.memories[id]
    return {id,at,fact:noteOnly?'留下了陪学小记':fact,words,notes,href:reviewLink(data,id,visit?.id)}
  }).sort((a,b)=>b.at-a.at)
}
