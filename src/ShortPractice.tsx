import {useEffect,useRef,useState} from 'react'
import {ArrowLeft,ArrowRight,BookOpenCheck,Check,ChevronRight,Lightbulb,NotepadText,RotateCcw,Shuffle} from 'lucide-react'
import {practiceQueue,practiceLabels,type SetMode,batchSize} from './roundReview'
import {useStudy,type Outcome} from './progress'
import {school} from './core'
import {gradeLabel} from './ages'
import {areas} from './subjects'
import {link,lessonLink,type Route} from './route'
import {Mark} from './ui'
import {WithLesson} from './WithLesson'
import {Quiz} from './Practice'
import './shortPractice.css'

const modeTitle={review:'再试一试',learnt:'温习已会'}
const routeFor=(mode:SetMode,subject='')=>link('me','practice',{mode,subject})
const solved=(result?:Outcome)=>!!result&&result!=='retry'

export function PracticeEntry({tab}:{tab:string}){
  const {data}=useStudy()
  const pending=practiceQueue(data,'review')
  const learnt=practiceQueue(data,'learnt')
  const review=tab==='review'||(tab==='recent'&&pending.length>0)
  const mode=review?'review':'learnt'
  const amount=(review?pending:learnt).length
  if(!amount||!['recent','review','learnt'].includes(tab))return null
  return <div className="quick-start">
    <div><b>{review?'有 '+amount+' 道题可以再试':'换个情境，还会用吗？'}</b>
      <p>{review?'直接打开上次卡住的那道题。':'从已会的课中，先练没做过或较久没练的题。'}随时可以停下。</p>
    </div>
    <a className="btn outline" href={routeFor(mode)}><RotateCcw size={16}/>练 {Math.min(amount,batchSize)} 道<ArrowRight size={15}/></a>
  </div>
}

export function ShortPractice({route}:{route:Route}){
  const mode=route.params.get('mode')==='learnt'?'learnt':'review'
  const subject=route.params.get('subject')??''
  const [cycle,restart]=useState(0)
  return <main className="wrap page quick-page">
    <a className="plain-link" href={link('me')}><ArrowLeft size={16}/>我的学习</a>
    <Session key={route.hash+'-'+cycle} mode={mode} subject={subject} onNext={()=>restart(cycle+1)}/>
  </main>
}

function Session({mode,subject,onNext}:{mode:SetMode,subject:string,onNext:()=>void}){
  const {data}=useStudy()
  const [{tasks,subjects}]=useState(()=>{
    const all=practiceQueue(data,mode)
    const subjects=Array.from(new Set(all.map(item=>school.points.get(item.id)!.subject)))
    const tasks=practiceQueue(data,mode,subject).slice(0,batchSize)
    return {tasks,subjects}
  })
  const [index,go]=useState(0)
  const [outcomes,record]=useState<Partial<Record<number,Outcome>>>({})
  const head=useRef<HTMLHeadingElement>(null)
  const current=tasks[index]
  const count=Object.values(outcomes).filter(solved).length
  const result=outcomes[index]
  const left=practiceQueue(data,mode,subject).length
  const another=mode==='learnt'?'review':'learnt'
  const more=practiceQueue(data,another).length
  const point=current&&school.points.get(current.id)!
  useEffect(()=>{
    head.current?.focus({preventScroll:true})
    window.scrollTo(0,0)
  },[index])
  return <>
    <div className="quick-head">
      <h1 ref={head} tabIndex={-1}>{modeTitle[mode]}</h1>
      {current&&<span>第 {index+1} 题 / 共 {tasks.length} 题</span>}
    </div>
    {index===0&&!result&&(subject||subjects.length>1)&&<div className="quick-filter">
      <label>练习范围<select value={subjects.some(s=>s===subject)?subject:''} onChange={e=>{location.hash=routeFor(mode,e.target.value)}}>
        <option value="">全部学科</option>
        {subjects.map(s=><option key={s} value={s}>{areas[s].name}</option>)}
      </select></label>
      {subject&&<a href={routeFor(mode)} className="plain-link">看全部</a>}
    </div>}
    {current?<section className="surface quick-sheet">
      <div className="quick-steps" aria-hidden="true">
        {tasks.map((_,i)=><span key={i} className={i===index?'here':solved(outcomes[i])?'ok':i<index?'later':''}/>)}
      </div>
      <div className="quick-info"><Mark id={point.subject}/>{areas[point.subject].name} · {gradeLabel(point,true)}
        <span>{practiceLabels[current.round]}</span>
      </div>
      <h2>{point.title}</h2>
      <WithLesson point={point} key={index}>{lesson=>
        <Quiz lesson={lesson} target={point} start={current.round} onPractice={value=>record(all=>({...all,[index]:value}))}/>
      }</WithLesson>
      <div className="quick-row">
        <a className="plain-link" href={lessonLink(point.id)}><NotepadText size={17}/>回看讲解</a>
        <button type="button" className={'btn '+(solved(result)?'primary':'outline')} onClick={()=>go(index+1)}>
          {solved(result)?index+1===tasks.length?'看看这一轮':'下一题':'先放一放'}<ArrowRight size={15}/>
        </button>
      </div>
    </section>:<section className="surface quick-sheet quick-finish">
      <BookOpenCheck size={34}/>
      <h2>{!tasks.length?mode==='review'?'现在没有待复习的题':'还没有可温习的课':count===tasks.length?'这一轮的题都做对了':'这一轮先到这里'}</h2>
      {tasks.length>0?<><p>{count===tasks.length?'挑一道题，试着不看选项讲一讲自己的办法。':
        count?'已经答对 '+count+' 道。留到下次的题，有空再试就好。':'下次可以先读一个例子，想通一步就好。'}</p>
        <div className="quick-list">
          {tasks.map(({id,round},i)=>{
            const done=solved(outcomes[i])
            return <a key={i} href={link('learn',id,{practice:round==='transfer'?round:''})}>
              {done?<Check className="ok" size={18}/>:<Lightbulb size={18}/>}
              <span>{school.points.get(id)!.title}<small>{practiceLabels[round]} · {done?'答对了':outcomes[i]?'留待再试':'这次跳过'}</small></span>
              <ChevronRight size={15}/>
            </a>
          })}
        </div>
      </>:<p>做过的题会留在「我的学习」。也可以去动手课找一件感兴趣的事。</p>}
      <div className="quick-row">
        <a className="btn outline" href={link('me')}>回到我的学习</a>
        {subject&&!left?<a className="plain-link" href={routeFor(mode)}>看全部学科</a>:
        tasks.length&&left?<button className="btn primary" onClick={onNext}><RotateCcw size={16}/>再练一组</button>:
        more>0?<a className="btn primary" href={routeFor(another)}><Shuffle size={16}/>{modeTitle[another]}</a>:
        <a className="btn primary" href={link('labs')}>去动手课</a>}
      </div>
    </section>}
    {current&&<p className="quick-privacy">每轮最多 {batchSize} 道题。做过的题会更新本机学习记录，跳过不影响原来的结果。</p>}
  </>
}
