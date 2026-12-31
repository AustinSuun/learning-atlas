import { useRef, useState } from 'react'
import {Clipboard, Check, Share2, MessageCircleQuestion, ArrowUpRight, ChevronRight, CircleCheck, CircleX, RotateCcw, Lightbulb, ListChecks, PencilLine, ChevronDown, ArrowRight} from 'lucide-react'
import katex from 'katex'
import 'katex/dist/katex.min.css'
import type {Lesson,Reading} from './model'
import type {End} from './graph'
import { school } from './core'
import { useStudy, rounds, type Outcome, type Round } from './progress'
import {numberAnswer} from './numberAnswer'
import {Picture} from './Shapes'
import {Speak} from './Speak'
import {Scratchpad} from './Scratchpad'
import {Brush} from 'lucide-react'
import './practice.css'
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
  const lines=value.split(/\n+/g)
  const blocks=[]
  for(let i=0;i<lines.length;){
    let end=i
    while(end<lines.length&&/^\x60[^\x60]+\x60$/.test(lines[end]))end++
    if(end-i<2){blocks.push(<p key={i}><Text value={lines[i]}/></p>);i++;continue}
    const code=lines.slice(i,end).map(l=>l.slice(1,-1)).join('\n')
    blocks.push(<div className="sample-code" key={i}>
      <div className="code-top"><span>代码示例</span><CopyButton label="复制代码" value={code}/></div>
      <pre tabIndex={0}><code>{code}</code></pre>
    </div>)
    i=end
  }
  return <>{blocks}</>
}

function permute() {
  const order=[1,2,3]
  for(let i=2;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[order[i],order[j]]=[order[j],order[i]]
  }
  return order
}

function startRound(){
  return {order:permute(),answer:0,showHint:false,usedHint:false,showSolution:false,
    usedSolution:false,write:false,entry:'',invalid:false,secondTry:false}
}
type Play = ReturnType<typeof startRound>

export function Quiz({lesson,target,onAttempt,start='base',onPractice,preview=false}:{
  lesson:Reading,target:End,onAttempt?:(solved:boolean)=>void,start?:Round,onPractice?:(result:Outcome)=>void,preview?:boolean
}){
  const {attempt}=useStudy()
  const [round,switchTo]=useState<Round>(start)
  const [sets,setRounds]=useState(()=>({base:startRound(),transfer:startRound()}))
  const [pads,openPad]=useState({base:false,transfer:false})
  const [visited,visit]=useState({base:false,transfer:false})
  const play=sets[round]
  const {order,answer,showHint,showSolution,write,entry,invalid}=play
  const {id,guide}=lesson
  const extra=round==='transfer'
  const quiz=extra?guide[3]:lesson.quiz
  const [hint,firstClue,secondClue]=extra?guide[6]:guide
  const young=lesson.stage==='幼儿园'
  const solved=answer===1
  const numeric=numberAnswer(quiz)
  const ref=useRef<HTMLDivElement>(null)
  const result=useRef<HTMLDivElement>(null)
  const field=useRef<HTMLInputElement>(null)
  const pictures=id==='math-classify'||(id==='math-shape'&&!extra)
  const probe=!!onAttempt
  function update(patch:Partial<Play>){
    setRounds(all=>({...all,[round]:{...all[round],...patch}}))
  }
  function insertNumber(value:string){
    update({entry:value,invalid:false})
    const input=field.current
    input?.focus({preventScroll:true})
    requestAnimationFrame(()=>{
      if(input===document.activeElement)input?.setSelectionRange(value.length,value.length)
    })
  }
  function select(index:number){
    if(answer)return
    update({answer:index,invalid:false,showHint:false})
    const status:Outcome=index!==1?'retry':play.usedSolution?'solution':play.secondTry?'revised':play.usedHint?'hint':'right'
    if(!preview){
      attempt(id,round,status)
      onAttempt?.(index===1)
      onPractice?.(status)
    }
    requestAnimationFrame(()=>{
      const node=result.current
      node?.focus({preventScroll:true})
      if(node&&node.getBoundingClientRect().bottom>innerHeight-16)node.scrollIntoView({block:'nearest'})
    })
  }
  function showQuestion(){
    requestAnimationFrame(()=>{
      ref.current?.focus({preventScroll:true})
      ref.current?.scrollIntoView({block:'nearest'})
      if(write&&numeric)field.current?.focus({preventScroll:true})
    })
  }
  function change(next:Round){
    if(next!==round){
      switchTo(next)
      requestAnimationFrame(()=>{
        ref.current?.focus({preventScroll:true})
        ref.current?.scrollIntoView({block:'start'})
      })
    }
  }
  function retry(){
    update({...startRound(),write,entry:numeric?'':entry,usedSolution:play.usedSolution,usedHint:play.usedHint,secondTry:true})
    showQuestion()
  }
  const cue=answer===2?firstClue:answer===3?secondClue:hint
  const written=write&&numeric
  const entered=written&&numeric.fraction?entry.trim().normalize('NFKC').replace(/[\s$]/g,'').replace(/−/g,'-'):''
  const equivalent=entered&&answer>0?quiz[answer].replace(/[$\s]/g,'').replace(/−/g,'-'):''
  return <div className={'quiz'+(pictures?' picture-quiz':'')} id="quiz" ref={ref} tabIndex={-1} aria-label={extra?'换个情境':'基础自测'} data-round={round}>
    {!probe&&!onPractice&&<div className="quiz-head">
      {!preview&&<h2>自己试一试</h2>}
      <div className="rounds" role="group" aria-label="练习题">
        {rounds.map((key,i)=><button key={key} type="button" aria-pressed={key===round} onClick={()=>change(key)}>
          <span>{sets[key].answer===1?<Check size={14}/>:i+1}</span>{i?'换个情境':'基础自测'}
        </button>)}
      </div>
    </div>}
    <div className="question">
      {id==='math-classify'&&<span className="ask-picture"><Picture name={extra?'蓝皮球':'黄色正方形'}/></span>}
      <p><Text value={quiz[0]}/></p>
    </div>
    {!probe&&<div className="thinking">
      {!answer&&<button className="plain-link" type="button" aria-expanded={showHint}
        onClick={()=>update({showHint:!showHint,usedHint:true})}><Lightbulb size={16}/>{showHint?'收起提示':'给点提示'}</button>}
      {!answer&&<button className="plain-link" type="button" aria-pressed={write}
        onClick={()=>update({write:!write,invalid:false})}>
        {write?<ListChecks size={16}/>:<PencilLine size={16}/>}{write?'显示选项':numeric?'自己填数':young?'先说一说':'先写思路'}
      </button>}
      <button type="button" className="plain-link draw-toggle" aria-expanded={pads[round]} onClick={()=>{
        openPad({...pads,[round]:!pads[round]})
        visit({...visited,[round]:true})
      }}><Brush size={16}/>{pads[round]?'收起画板':'画一画'}</button>
      <Speak text={[quiz[0],...(!write?order.map((i,pos)=>'选项 '+('ABC'[pos])+'，'+quiz[i]):[])].join('。')} label="读题"/>
    </div>}
    {showHint&&<div className="cue" role="status"><Paragraphs value={hint}/><Speak text={hint} label="听提示"/></div>}
    {rounds.map(key=>visited[key]&&<div key={key} hidden={round!==key||!pads[key]}><Scratchpad/></div>)}
    {written?<form className={'number-entry'+(numeric.fraction?' fraction-entry':'')} onSubmit={e=>{
      e.preventDefault()
      const index=numeric.check(entry)
      if(index===undefined){update({invalid:true});return}
      select(index)
    }}>
      {numeric.signed&&!answer&&<button className="sign-key" type="button" aria-label="切换正负号" onClick={()=>{
        const text=entry.trim()
        insertNumber(/^[-－−]/.test(text)?text.slice(1):'-'+text.replace(/^[+＋]/,''))
      }}>±</button>}
      <label><input ref={field} aria-label="填写数字" type="text" inputMode="decimal" autoComplete="off" placeholder={numeric.fraction?'填数或分数':'填入数字'} maxLength={42}
        value={entry} readOnly={!!answer} onChange={e=>update({entry:e.target.value,invalid:false})} aria-invalid={invalid}/>{numeric.suffix}</label>
      {numeric.fraction&&!answer&&<button className="sign-key" type="button" aria-label="插入分数线"
        disabled={!/^[+−-]?\d+$/.test(entry.trim().normalize('NFKC'))||entry.trim().length>40}
        onClick={()=>insertNumber(entry.trim()+'/')}>/</button>}
      {!answer&&<button className="btn primary">核对</button>}
      {numeric.fraction&&!invalid&&!answer&&<small>先写分子，点「/」，再写分母。也可以填整数或精确小数。</small>}
      {invalid&&<p role="alert">{numeric.fraction?'用整数或小数填写，或写成「分子/分母」。分母要用大于 0 的整数。':'请用数字填写，可以带负号或小数点。'}{numeric.suffix?'右边已标明单位。':''}</p>}
    </form>:<>
      {write&&young&&<p className="reasoning">先说给身边的大人听，也可以用手比一比。</p>}
      {write&&!young&&<label className="reasoning">先用自己的话说一说，也可以写下来。
        <textarea rows={3} value={entry} onChange={e=>update({entry:e.target.value})} readOnly={!!answer}
          placeholder="我是这样想的……" maxLength={1500}/>
        <small>思路留在本页，自己对照解析。系统只核对所选答案。</small>
      </label>}
      {write&&!answer?<button type="button" className="btn outline" onClick={()=>update({write:false})}>{young?'说好了，看选项':'写好了，看选项'}</button>:
        <>
          {!write&&entry&&!numeric&&<details className="draft-view"><summary>回看我的思路</summary><p>{entry}</p></details>}
          <div className="choices">{order.map((i,pos)=>
            <button key={i} type="button" className={answer===i?(solved?'correct':'wrong'):''} disabled={!!answer} onClick={()=>select(i)}>
              <b>{'ABC'[pos]}</b>
              {pictures&&<Picture name={quiz[i]}/>}
              <span><Text value={quiz[i]}/></span>
              {answer===i&&(solved?<CircleCheck size={20}/>:<CircleX size={20}/>)}
            </button>)}
          </div>
        </>}
    </>}
    {answer!==0&&<div tabIndex={-1} ref={result} role="status" className={'feedback '+(solved?'pass':'retry')}>
      <strong>{solved?<CircleCheck size={19}/>:<Lightbulb size={19}/>}
        {solved?play.secondTry?'这次答对了':extra?'这道新题答对了':'答对了':preview?'可以从这里给个提示':extra?'这道换题留在待复习':'再想一步，已加入待复习'}</strong>
      {equivalent&&entered!==equivalent&&<p className="same-number">你填的 {entered} 和 {equivalent} 一样大。</p>}
      {solved?<><Paragraphs value={quiz[4]}/><Speak text={quiz[4]} label="听解析"/></>:<>
        <Paragraphs value={cue}/>
        {!showSolution&&<Speak text={cue} label="听一听"/>}
        {showSolution&&<div className="shown-answer"><p>答案是「<Text value={quiz[1]}/>」。</p><Paragraphs value={quiz[4]}/><Speak text={quiz[4]} label="听解析"/></div>}
        <div className="retry-actions">
          <button type="button" className="btn outline" onClick={retry}><RotateCcw size={15}/>再试一次</button>
          <button type="button" className="plain-link" aria-expanded={showSolution}
            onClick={()=>update({showSolution:!showSolution,usedSolution:true})}>{showSolution?'收起解法':'看完整解法'}<ChevronDown size={15}/></button>
          {!preview&&lesson.needs.map(pid=><a className="plain-link" key={pid} href={lessonLink(pid,target.id)}>补学{school.points.get(pid)!.title}<ChevronRight size={14}/></a>)}
        </div>
      </>}
      {solved&&!probe&&!onPractice&&<div className="try-next">
        {preview&&<button type="button" className="btn outline" onClick={retry}><RotateCcw size={15}/>再试这道题</button>}
        {sets[extra?'base':'transfer'].answer===1?(!preview&&<p>两道题都答对了。试试看，能把用到的办法讲给别人听吗？</p>):
          <button type="button" className="btn outline" onClick={()=>change(extra?'base':'transfer')}>{extra?'回到基础自测':'换个情境再练'}<ArrowRight size={15}/></button>}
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
