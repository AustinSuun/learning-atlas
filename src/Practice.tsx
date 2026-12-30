import { useState } from 'react'
import {Clipboard, Check, Share2, MessageCircleQuestion, ArrowUpRight, ChevronRight, CircleCheck, CircleX, RotateCcw} from 'lucide-react'
import katex from 'katex'
import 'katex/dist/katex.min.css'
import type {Lesson,Reading} from './model'
import type {End} from './graph'
import { school } from './core'
import { useStudy } from './progress'
import { lessonLink } from './route'
import { Popup } from './ui'

export function Text({value}:{value:string}) {
  const tokens=value.split(/(\$[^$\n]+\$|`[^`\n]+`)/g)
  return <>{tokens.map((part,i)=>{
    if(i%2===0)return part
    if(part[0]==='`')return <code key={i}>{part.slice(1,-1)}</code>
    const html=katex.renderToString(part.slice(1,-1),{displayMode:false,throwOnError:false,trust:false,strict:'ignore'})
    return <span key={i} className="formula" dangerouslySetInnerHTML={{__html:html}}/>
  })}</>
}
export function Paragraphs({value}:{value:string}){
  return <>{value.split(/\n+/g).map((line,i)=><p key={i}><Text value={line}/></p>)}</>
}

function permute() {
  const order=[1,2,3]
  for(let i=2;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[order[i],order[j]]=[order[j],order[i]]
  }
  return order
}
export function Quiz({lesson,target,onAttempt}:{lesson:Lesson,target:End,onAttempt?:(solved:boolean)=>void}){
  const [order,shuffle]=useState(permute)
  const [answer,choose]=useState(0)
  const {mark,error}=useStudy()
  const solved=answer===1
  const {quiz,id}=lesson
  function select(index:number) {
    if(answer)return
    choose(index)
    if(index===1)mark(id,'quiz')
    else error(id)
    onAttempt?.(index===1)
  }
  return <div className="quiz" id="quiz">
    <h2>换个例子试试</h2>
    <p className="question"><Text value={quiz[0]}/></p>
    <div className="choices">{order.map((i,pos)=>
      <button key={i} className={answer===i?(solved?'correct':'wrong'):''} disabled={!!answer} onClick={()=>select(i)}>
        <b>{'ABC'[pos]}</b><span><Text value={quiz[i]}/></span>
        {answer===i&&(solved?<CircleCheck size={20}/>:<CircleX size={20}/>)}
      </button>)}
    </div>
    {answer!==0&&<div role="status" className={'feedback '+(solved?'pass':'retry')}>
      <strong>{solved?'答对了，已记录本次自测':'再想一步，已加入待复习'}</strong>
      {!solved&&<p>正确答案是「<Text value={quiz[1]}/>」。</p>}
      <Paragraphs value={quiz[4]}/>
      {!solved&&<div className="retry-actions">
        <button type="button" className="plain-link" onClick={()=>{choose(0);shuffle(permute())}}><RotateCcw size={14}/>再试一次</button>
        {lesson.needs.map(pid=><a className="plain-link" key={pid} href={lessonLink(pid,target.id)}>补学{school.points.get(pid)!.title}<ChevronRight size={14}/></a>)}
      </div>}
    </div>}
  </div>
}

export function CopyButton({value,label='复制链接',share=false}:{value:string,label?:string,share?:boolean}){
  const [state,setState]=useState(0)
  async function copy(){
    try{
      await navigator.clipboard.writeText(value)
      setState(1)
      setTimeout(()=>setState(0),2200)
    }catch{setState(2)}
  }
  return <><button className={'btn '+(share?'outline':'primary')} onClick={copy}>
    {state===1?<Check size={16}/>:share?<Share2 size={16}/>:<Clipboard size={16}/>}
    {state===1?'已复制':label}
  </button>
  {state===2&&<label className="copy-fallback">当前浏览器未允许复制，请选中下方内容手动复制
    <textarea readOnly value={value} onFocus={e=>e.target.select()} rows={share?2:5}/>
  </label>}</>
}

export function Ask({lesson,target}:{lesson:Lesson,target:End}){
  const [show,setShow]=useState(false)
  const [doubt,setDoubt]=useState('')
  const need=lesson.needs.map(id=>school.points.get(id)!.title).join('、')
  const prompt='我的目标是「'+target.title+'」，正在学「'+lesson.title+'」'+(need?'，这一步会用到'+need:'')+'。\n课里的例子是：'+lesson.example+'\n'+(doubt.trim()?'我没弄明白的是：'+doubt:'我还没弄懂这里的推理。')+'\n请从这一步讲起，换一个日常例子，分步解释原因。先给我提示，再出一道能检查是否理解的新题，等我回答后再讲答案。'
  return <><button className="plain-link" onClick={()=>setShow(true)}><MessageCircleQuestion size={16}/>整理问题，去问 AI</button>
    {show&&<Popup title="把卡住的地方讲清楚" onClose={()=>setShow(false)}>
      <div className="ask prose">
        <label>你卡在哪一步？<textarea rows={3} value={doubt} placeholder="例如，为什么这里要先除以总数？" onChange={e=>setDoubt(e.target.value)}/></label>
        <h3>可以带去问 AI 的问题</h3>
        <div className="prompt">{prompt}</div>
        <p className="tiny">复制后自行粘贴到常用的 AI 工具。本站不会发送提问或学习记录。</p>
        <CopyButton label="复制问题" value={prompt}/>
      </div>
    </Popup>}
  </>
}

export function Sources({lesson}:{lesson:Reading}){
  return <details className="sources">
    <summary>核对依据与延伸阅读 <small>{lesson.refs.length}</small></summary>
    {lesson.refs.map(([id,section,url],i)=>{
      const source=lesson.sources[id]
      return <a key={i} href={url||source.url} rel="noopener noreferrer" target="_blank">
        <span><strong>{section}</strong>
          <small>{[source.title,source.author,source.edition].filter(Boolean).join(' · ')}</small>
          <small>{source.note}</small>
        </span>
        <ArrowUpRight size={16}/>
      </a>
    })}
  </details>
}
