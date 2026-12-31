import {useEffect, useRef, useState, type ComponentType, type ReactNode} from 'react'
import {ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Check, CircleHelp, Hand, MessageCircle, Minus, Pause, Play, Plus, Shuffle, Square, Volume2, VolumeX} from 'lucide-react'
import './juniorMusic.css'

const indices=(count:number)=>Array.from({length:count},(_,i)=>i)
const beat=760
const leads=['左','右']
const ink='#263e5c'
const amber='#f9ad48'
const ocean='#4284db'

// Isolated, quiet sound demonstrations. All offsets are in milliseconds.
// A single short buffer keeps the spacing independent of browser timer jitter.
type Sound='tap'|'step'|'rustle'|'wind'|'glide'
type Mark={
  kind:Sound, at:number, length:number, level:number,
  side?:number, from?:number, to?:number, finish?:number
}
function sample(ctx:AudioContext,total:number,marks:Mark[]){
  const rate=ctx.sampleRate
  const stereo=marks.some(m=>m.side!==undefined)
  const clip=ctx.createBuffer(stereo?2:1,Math.ceil(total*rate/1000),rate)
  const left=clip.getChannelData(0),right=stereo?clip.getChannelData(1):null
  for(const m of marks){
    const start=Math.round(m.at*rate/1000)
    const n=Math.min(left.length-start,Math.round(m.length*rate/1000))
    let phase=0, seed=47823, air=0
    for(let i=0;i<n;i++){
      const t=i/rate,u=i/n
      const fade=Math.min(1,i/(rate*.007),(n-1-i)/(rate*.017))
      let value=0
      if(m.kind==='wind'||m.kind==='rustle'){
        seed=(seed*16807)%2147483647
        const noise=seed/1073741824-1
        air+=.15*(noise-air)
        value=m.kind==='wind'?air:.55*(noise-air)*(.65+.35*Math.cos(38*t))
      }else if(m.kind==='glide'){
        const begin=m.from??300
        phase+=2*Math.PI/rate*(begin+((m.to??begin)-begin)*u)
        value=Math.sin(phase)
      }else{
        const foot=m.kind==='step'
        const hz=foot?178:682
        value=(Math.sin(2*Math.PI*hz*t)+.25*Math.sin(3.2*Math.PI*hz*t))*Math.exp(-(foot?19:32)*t)
      }
      const y=value*fade*(m.level+((m.finish??m.level)-m.level)*u)
      left[start+i]+=y*(m.side===1 ? .2:1)
      if(right)right[start+i]+=y*(m.side===0 ? .2:1)
    }
  }
  return clip
}

function usePreview(){
  const [audible,setAudible]=useState(false)
  const [failed,setFailed]=useState(false)
  const [playback,setPlayback]=useState({id:'',time:0})
  const context=useRef<AudioContext|null>(null)
  const source=useRef<AudioBufferSourceNode|null>(null)
  const frame=useRef(0)
  const turn=useRef(0)
  function cut(){
    turn.current++
    cancelAnimationFrame(frame.current)
    if(source.current){
      source.current.stop()
      source.current.disconnect()
      source.current=null
    }
  }
  function stop(){
    cut()
    setPlayback({id:'',time:0})
  }
  function silent(){
    setAudible(false)
    setFailed(true)
  }
  function toggle(){
    stop()
    if(audible){setAudible(false);return}
    const ticket=turn.current
    try {
      const ctx=context.current??(context.current=new AudioContext())
      setAudible(true)
      setFailed(false)
      if(ctx.state!=='running')void ctx.resume().catch(()=>{if(ticket===turn.current)silent()})
    }catch{silent()}
  }
  function run(id:string,total:number,marks:Mark[]){
    cut()
    const ticket=turn.current
    if(audible&&context.current){
      const ctx=context.current
      try{
        if(ctx.state!=='running')void ctx.resume().catch(()=>{if(ticket===turn.current)silent()})
        const device=ctx.createBufferSource()
        device.buffer=sample(ctx,total,marks)
        device.connect(ctx.destination)
        device.start()
        source.current=device
      }catch{silent()}
    }
    setPlayback({id,time:0})
    const start=performance.now()
    let last=0
    function tick(){
      if(ticket!==turn.current)return
      const time=performance.now()-start
      if(time>=total){stop();return}
      if(time-last>=32){
        setPlayback({id,time})
        last=time
      }
      frame.current=requestAnimationFrame(tick)
    }
    frame.current=requestAnimationFrame(tick)
  }
  useEffect(()=>{
    const hide=()=>{if(document.hidden)stop()}
    document.addEventListener('visibilitychange',hide)
    return ()=>{
      document.removeEventListener('visibilitychange',hide)
      cut()
      if(context.current)void context.current.close().catch(()=>{})
      context.current=null
    }
  },[])
  return {audible,failed,toggle,stop,run,...playback}
}
type Preview=ReturnType<typeof usePreview>
type Props={index:number,player:Preview}
function Workshop({title,count,Task,quiet=false}:{
  title:string,count:number,Task:ComponentType<Props>,quiet?:boolean
}){
  const [index,change]=useState(0)
  const player=usePreview()
  return <div className="jmu">
    <div className="jm-head">
      <strong>{title}</strong>
      <div className="jm-controls">
        {!quiet&&<button type="button" aria-pressed={player.audible} onClick={player.toggle}>
          {player.audible?<Volume2 size={17} aria-hidden/>:<VolumeX size={17} aria-hidden/>}
          {player.audible?'关声音':'开声音'}
        </button>}
        <button type="button" onClick={()=>{player.stop();change((index+1)%count)}}>
          <Shuffle aria-hidden size={15}/>换一组 {index+1}/{count}
        </button>
      </div>
    </div>
    {player.failed&&<div className="jm-silent" role="note">声音暂时不可用，照着图也能玩。</div>}
    <Task index={index} key={index} player={player}/>
  </div>
}
function Note({done=false,children}:{done?:boolean,children:ReactNode}){
  return <div role="status" aria-atomic="true" className="jm-note" data-done={done}>
    {done?<Check size={19} aria-hidden/>:<CircleHelp size={18} aria-hidden/>}
    <div>{children}</div>
  </div>
}
function PreviewButton({player,id,total,marks,label,picture}:{
  player:Preview,id:string,total:number,marks:Mark[],label:string,picture?:ReactNode
}){
  const playing=player.id===id
  return <button type="button" className="jm-play" data-playing={playing}
    aria-label={playing?'停止'+label:label}
    onClick={()=>playing?player.stop():player.run(id,total,marks)}>
    {picture}<span>{playing?<Square size={14} fill="currentColor" aria-hidden/>:<Play size={15} fill="currentColor" aria-hidden/>} {label}</span>
  </button>
}
function tap(at:number,level=.04,kind:'step'|'tap'='tap'):Mark{
  return {kind,at,length:kind==='step'?175:106,level}
}

function Drum({dark=false}:{dark?:boolean}){
  return <svg viewBox="0 0 66 54" aria-hidden className="jm-drum" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx="33" cy="49" rx="23" ry="4" fill="#d3e3f4"/>
    <path d="M10 21V41C10 52 56 52 56 41V21Z" fill={dark?'#439ebb':'#eb7555'} stroke={ink} strokeWidth="2"/>
    <path d="M11 24l7 18 7-14 8 18 8-18 7 14 7-18" stroke="#fff0b3" fill="none" strokeWidth="3.3"/>
    <ellipse cx="33" cy="21" rx="24" ry="8" fill="#ffe3ac" stroke={ink} strokeWidth="2"/>
    <ellipse cx="33" cy="20" rx="20" ry="5" fill="#fff7dc"/>
    <path d="M7 4l18 14M58 4 41 17" stroke="#8b542b" strokeWidth="4"/>
    <g fill={dark?'#5fc1df':'#fd9360'} stroke={ink} strokeWidth="1.7">
      <circle cx="25" cy="18" r="4.5"/><circle cx="41" cy="17" r="4.5"/>
    </g>
  </svg>
}

type Hits={twice:boolean,big:boolean}
const drumCases:[
  string,Hits,Hits
][]=[
  ['只把小鼓敲快些',{twice:false,big:true},{twice:true,big:true}],
  ['速度不变，敲轻些',{twice:true,big:true},{twice:true,big:false}],
  ['敲慢些，轻重不变',{twice:true,big:false},{twice:false,big:false}],
  ['速度不变，稍响些',{twice:false,big:false},{twice:false,big:true}],
  ['比原来快，还要轻',{twice:false,big:true},{twice:true,big:false}],
]
function DrumLane({player,hits,own}:{player:Preview,hits:Hits,own:boolean}){
  const name=own?'我的鼓':'原来的'
  const {twice,big}=hits
  const num=twice?2:1
  const notes=indices(4*num).map(i=>tap(i*beat/num,big ? .067:.021))
  const at=player.id===name?Math.floor(player.time/(beat/num)):-1
  return <div className="jm-lane">
    <PreviewButton player={player} id={name} total={4*beat} marks={notes} label={name} picture={<Drum dark={own}/>}/>
    <div>
      <div className="jm-four" role="img" aria-label={'四格，每格'+num+'下，'+(big?'稍响':'轻')}>
        {indices(4).map(i=><span key={i} className="jm-slot" data-big={big} data-hit={Math.floor(at/num)===i}>
          {indices(num).map(j=><i key={j} data-hit={at===i*num+j}/>)}
        </span>)}
      </div>
      <div className="jm-caption">共 {4*num} 下 · {big?'稍响':'轻'}</div>
    </div>
  </div>
}
function SpeedTask({index,player}:Props){
  const [goal,initial,target]=drumCases[index]
  const [hits,set]=useState(initial)
  const sameSpeed=hits.twice===target.twice
  const sameLevel=hits.big===target.big
  const solved=sameSpeed&&sameLevel
  function flip(k:keyof Hits){
    player.stop()
    set({...hits,[k]:!hits[k]})
  }
  return <>
    <div className="jm-board">
      <div className="jm-ribbon">{goal}</div>
      <DrumLane player={player} hits={initial} own={false}/>
      <DrumLane player={player} hits={hits} own/>
    </div>
    <div className="jm-pair">
      <button type="button" onClick={()=>flip('twice')}>{hits.twice?<Minus size={18} aria-hidden/>:<Plus size={18} aria-hidden/>}{hits.twice?'敲慢些':'敲快些'}</button>
      <button type="button" onClick={()=>flip('big')}><Hand size={18} aria-hidden/>{hits.big?'敲轻些':'稍响些'}</button>
    </div>
    <Note done={solved}>{solved?
      (hits.twice===initial.twice?'两排一样多，间隔也一样。圆点变'+(hits.big?'大，鼓声稍响。':'小，鼓声变轻。'):
        '四格一样久，敲了 '+(hits.twice?'8 下，比 4 下快。':'4 下，比 8 下慢。')+(initial.big===hits.big?'圆点一样大，轻重没变。':'小圆点还表示敲得更轻。')):
      hits.twice===initial.twice&&hits.big===initial.big?'点鼓看一遍，再调下面这排。点越密，敲得越快。圆点越大，鼓声越响。':
      !sameLevel&&target.big===initial.big?'你把圆点大小改了，轻重也变了。把大小调回去，再数一数。':
      !sameSpeed&&target.twice===initial.twice?'圆点的个数变了，速度也变了。想想每格要敲几下。':
      !sameSpeed?'圆点的大小合适了。两排一样久，哪排要多敲几下？':'速度合适了。再看看大小，手上还要轻一点还是重一点？'}</Note>
  </>
}
function Speed(){return <Workshop title="调一调两面小鼓" count={drumCases.length} Task={SpeedTask}/>}

function Shoe({flip}:{flip:boolean}){
  return <svg viewBox="0 0 48 52" aria-hidden strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <g transform={flip?'translate(48 0) scale(-1 1)':undefined}>
      <path d="M12 28Q4 13 17 5Q29-2 36 11C40 19 34 25 31 30L29 40Q27 51 16 47Q10 44 13 36Z" fill="#81c7cb" stroke="#286778"/>
      <path d="M12 29Q20 26 31 31M14 38l15 1" stroke="#286778" fill="none"/>
      <path d="M16 14l14 4m-14 3 11 3" stroke="#effffc" strokeWidth="3"/>
      <path d="M16 42h10" stroke="#effffc"/>
    </g>
  </svg>
}

const fingerGoals=[6,8,5,7]
function RhythmTask({index,player}:Props){
  const goal=fingerGoals[index]
  const [hands,update]=useState([1,1,1,1])
  const count=hands.reduce((a,b)=>a+b,0)
  const done=count===goal
  const marks=hands.flatMap((n,i)=>[tap(i*beat,.05,'step'),...indices(n).map(k=>tap(i*beat+k*beat/n))])
  const t=player.id==='walk'?player.time:-1
  const step=Math.floor(t/beat)
  return <>
    <div className="jm-board">
      <div className="jm-ribbon">脚走 4 步，手点 {goal} 下</div>
      <div className="jm-four" role="img" aria-label="脚印的间隔始终相同">
        {hands.map((_,i)=><div className="jm-key" data-hit={step===i} key={i}>
          <Shoe flip={i%2===1}/><b>第{i+1}步</b>
        </div>)}
      </div>
      <div className="jm-four" role="group" aria-label="给每一步配手指声">
        {hands.map((n,i)=><button type="button" key={i} className={'jm-handkey'+(step===i?' jm-now':'')}
          aria-label={'第 '+(i+1)+' 步，手指点 '+n+' 下，改成 '+(3-n)+' 下'}
          onClick={()=>{player.stop();update(hands.map((v,k)=>i===k?3-v:v))}}>
          <span className="jm-knock">{indices(n).map(j=><i key={j} data-hit={step===i&&Math.floor(t%beat/(beat/n))===j}/>)}</span>
          {n} 下
        </button>)}
      </div>
      <div className="jm-ribbon">手指 <b data-ok={done}>{hands.join('＋')}＝{count} 下</b></div>
    </div>
    <div className="jm-row"><PreviewButton player={player} id="walk" total={4*beat} marks={marks} label="手脚一起走"/></div>
    <Note done={done}>{done?'手指点了 '+count+' 下，脚还是匀匀地走了 4 步。两个小点把一拍分成了相等的两半。':
      count>goal?'多了 '+(count-goal)+' 下。点一格双点，让它只响一下。脚印不用改。':
      count===4?'点脚印下面的格子，一下就变两下。再点一次可以换回来。':
      '手指还差 '+(goal-count)+' 下。找找哪只脚印下面还有地方加一个点。'}</Note>
  </>
}
function Rhythm(){return <Workshop title="给脚步配手指声" count={fingerGoals.length} Task={RhythmTask}/>}

const meterCases=[{per:3,total:6,start:2},{per:2,total:6,start:4},{per:4,total:8,start:3},{per:2,total:8,start:1}]
function Flag({x,y}:{x:number,y:number}){
  return <g transform={'translate('+x+' '+y+')'} stroke="#a54135" strokeWidth="2.2" strokeLinejoin="round">
    <path d="M0 1V-22" strokeLinecap="round"/>
    <path d="M0-22 17-16 0-10Z" fill="#ff7663"/>
  </g>
}
function MeterTask({index,player}:Props){
  const {per,total,start}=meterCases[index]
  const [group,setGroup]=useState(start)
  const spacing=304/total
  const marks=indices(total).map(i=>tap(i*590,i%per===0 ? .068:.019))
  const head=indices(total).filter(i=>i%per===0)
  const done=per===group
  function adjust(n:number){player.stop();setGroup(group+n)}
  return <>
    <div className="jm-board">
      <div className="jm-ribbon">小旗和大圆点，一一对齐</div>
      <svg className="jm-meter" role="img" viewBox="0 0 320 135"
        aria-label={'明显的拍子在第 '+head.map(i=>i+1).join('、')+' 拍。小旗在第 '+indices(total).filter(i=>i%group===0).map(i=>i+1).join('、')+' 拍。'}>
        {indices(total).map(i=>{
          const isHead=i%per===0,x=8+(i+.5)*spacing
          const on=player.id==='meter'&&Math.floor(player.time/590)===i
          return <g key={i}>
            <rect x={x-spacing/2+1.6} y="4" height="91" width={spacing-3.2} rx="10" fill={on?'#ffe4a0':'#fff'} stroke={on?'#d28821':'#cfdfef'} strokeWidth="1.6"/>
            {i%group===0&&<Flag x={x-3} y={28}/>}
            <circle cx={x} cy="49" r={isHead?14:7.4} fill={isHead?amber:ocean} stroke={isHead?'#ae5c0e':'#275caa'} strokeWidth="2"/>
            {isHead&&<circle cx={x} cy="49" r="6" fill="#fff0bc"/>}
            <text x={x} y="86" textAnchor="middle" fill={ink} fontSize="18" fontWeight="600">{i+1}</text>
          </g>
        })}
        {indices(Math.ceil(total/group)).map(i=>{
          const length=Math.min(group,total-group*i),x=8+i*group*spacing,w=length*spacing
          return <g key={i} stroke={done?'#1e7b62':'#4669aa'}>
            <path d={'M'+(x+5)+' 99v7h'+(w-10)+'v-7'} fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <text x={x+w/2} y="128" stroke="none" textAnchor="middle" fontSize="18" fontWeight="650" fill={done?'#196050':'#365585'}>{length}拍</text>
          </g>
        })}
      </svg>
      <div className="jm-row">
        <button type="button" className="jm-nudge" disabled={group===1} onClick={()=>adjust(-1)}><Minus size={16} aria-hidden/>少一拍</button>
        <span className="jm-metric">{group} 拍一组</span>
        <button type="button" className="jm-nudge" disabled={group===5} onClick={()=>adjust(1)}><Plus size={16} aria-hidden/>多一拍</button>
      </div>
    </div>
    <div className="jm-row"><PreviewButton player={player} id="meter" total={total*590} marks={marks} label="走一遍拍子"/></div>
    <Note done={done}>{done?'每组 '+group+' 拍，大圆点正好在组头。下一面旗是新一组的开始。真实音乐的组头也可以很轻。':
      group===start?'先从一个大圆点数到下一个大圆点前。点“少一拍”或“多一拍”，改变组的长度。':
      group<per?'第二面旗插早了。从第一拍数到下一个大圆点之前，要把几拍圈在一起？':
      '下一个大圆点已经到了，第二面旗还在后面。试着缩短每组的长度。'}</Note>
  </>
}
function Meter(){return <Workshop title="给每组开头插面旗" count={meterCases.length} Task={MeterTask}/>}

type Pose='rest'|'tap'|'wave'
function Helper({adult=false,pose='rest',phones=false,cheer=false,pointer}:{
  adult?:boolean,pose?:Pose,phones?:boolean,cheer?:boolean,pointer?:number
}){
  const clothes=adult?'#56b5a2':'#6599ea'
  const skin=adult?'#eeb083':'#ffd5a4'
  const hair=adult?'#593e40':'#7f4931'
  const border=adult?'#346e69':'#3866ae'
  return <g strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
    <ellipse cy="35" rx="23" ry="4.5" fill="#385444" opacity=".15"/>
    <path d="M-10 17v15M10 17v15" stroke="#435578" strokeWidth="9"/>
    <path d="M-10 32h-5M10 32h5" stroke={hair} strokeWidth="8"/>
    <path d="M-16 23V4Q-16-6 0-6T16 4V23Q0 26-16 23Z" fill={clothes} stroke={border}/>
    <path d="M-6 8Q0 17 6 8" stroke="#fff2c0" fill="none" strokeWidth="3"/>
    {[-1,1].map(s=>{
      if(s<0&&pointer!==undefined){
        const x=-14-Math.sqrt(47*47-(pointer-5)**2)
        const arm='M-14 5L'+x+' '+pointer
        return <g key={s}>
          <path d={arm} fill="none" stroke={border} strokeWidth="12"/>
          <path d={arm} fill="none" stroke={clothes} strokeWidth="8"/>
          <g transform={'translate('+x+' '+pointer+') scale(.36)'}><CueHand open/></g>
        </g>
      }
      const waving=pose==='wave'&&s===1
      const x=waving?28:pose==='tap'?11:20,y=waving?-10:pose==='tap'?22:13
      return <g transform={'scale('+s+' 1)'} key={s}>
        <path d={'M14 5Q'+(waving?'24 10':'24 13')+' '+x+' '+y} stroke={border} fill="none" strokeWidth="10"/>
        <path d={'M14 5Q'+(waving?'24 10':'24 13')+' '+x+' '+y} stroke={clothes} fill="none" strokeWidth="7"/>
        <circle cx={x} cy={y} r="5.7" fill={skin} stroke="#9b613f"/>
        {pose==='tap'&&<path d="M17 21l5-2m-5 8 5 2" stroke="#9f6113" strokeWidth="2.4"/>}
      </g>
    })}
    <circle cy="-17" r="21.5" fill={hair} stroke="#533931"/>
    {adult&&<circle cx="-12" cy="-36" r="8" fill={hair}/>}
    <g fill={skin} stroke="#9b613f">
      <circle cx="-19" cy="-12" r="5"/><circle cx="19" cy="-12" r="5"/>
      <path d="M-18-20Q-8-20-5-29Q3-20 18-18V-12Q18 3 0 3T-18-12Z"/>
    </g>
    <g stroke={ink} fill="none">
      {cheer?<path d="M-10-13q2-4 5 0m10 0q3-4 5 0"/>:<path d="M-7-14v2M7-14v2" strokeWidth="3.8"/>}
      <path d="M-4-7q4 4 8 0"/>
      {adult&&<path d="M-13-17h10v4a5 5 0 0 1-10 0ZM3-17h10v4a5 5 0 0 1-10 0ZM-3-14h6" strokeWidth="1.45"/>}
    </g>
    <path d="M-14-8h3M11-8h3" stroke="#ed8b75" strokeWidth="3.2"/>
    {phones&&<g stroke="#38477f" fill="#8d89d9">
      <path d="M-24-16C-24-49 24-49 24-16" fill="none" strokeWidth="4"/>
      {[-1,1].map(s=><rect key={s} x={s*22-5} y="-20" width="10" height="17" rx="5" strokeWidth="2.5"/>)}
    </g>}
  </g>
}
function Speaker(){
  return <g stroke="#384969" strokeLinejoin="round" strokeWidth="2">
    <rect x="-20" y="-33" width="40" height="67" rx="7" fill="#516280"/>
    <circle cy="-16" r="8" fill="#adcaed"/><circle cy="-16" r="2.6" fill="#485267"/>
    <circle cy="11" r="14" fill="#b3d3ec"/><circle cy="11" r="6" fill="#4a5c79"/>
    <path d="M26-16q13 14 0 28m8-36q20 23 0 45" fill="none" stroke="#d46c26" strokeWidth="4" strokeLinecap="round"/>
  </g>
}
function ParkTree(){
  return <g strokeWidth="2.1" strokeLinecap="round">
    <path d="M-6 39V0H6V39" stroke="#a46a40" fill="#c88d5b"/>
    <path d="M-29-4Q-37-23-17-27Q-4-56 15-36Q35-38 29-16Q42-5 27 9Q13 19-3 12Q-33 22-29-4Z" fill="#77c99b" stroke="#3f946f"/>
    <path d="M-18-17q3-5 8-4M13-26q5 2 6 7M1 2q-2-7-8-8" fill="none" stroke="#d7f4ba" strokeWidth="3.8"/>
  </g>
}
function SafeTask({index}:Props){
  const toward=index===0?1:-1
  const [paused,hold]=useState(false)
  const [told,call]=useState(false)
  const [step,move]=useState(0)
  const [message,explain]=useState('')
  const done=step===2
  const x=170+toward*(-63+step*65)
  function walk(direction:number){
    if(!paused){explain('耳机里的声音还没停。先按暂停，不用把它调得更响。');return}
    if(!told){explain('请大人陪你走。先告诉大人，这里太吵了。');return}
    if(direction!==toward){explain('这边是音箱，先别靠近。看看树荫在哪一边。');return}
    move(step+1)
    explain('')
  }
  function ask(){
    call(true)
    explain(paused?'':'大人来陪你了。也帮图里的孩子暂停耳机，先让耳朵休息。')
  }
  return <>
    <div className="jm-stage">
      <svg viewBox="0 0 340 163" className="jm-scene" role="img"
        aria-label={leads[index]+'边有音箱，'+leads[1-index]+'边是安静的树荫。'+(paused?'耳机已暂停。':'孩子戴着耳机。')+(told?'大人在身旁。':'')+(done?'已到树下。':'')}>
        <path d="M0 103Q45 78 121 97T242 92Q294 73 340 99V123H0Z" fill="#c9ead0"/>
        <path d="M84 40q3-10 15-9q9-18 27-8q12-2 19 17Z" fill="white"/>
        <path d="M19 134Q158 126 321 134" stroke="#f9efcb" strokeWidth="31" strokeLinecap="round" fill="none"/>
        <g transform={'translate(170 0) scale('+toward+' 1)'}>
          <g transform="translate(-140 93)"><Speaker/></g>
          <g transform="translate(131 84)"><ParkTree/></g>
          <path d="M-63 141H67" stroke="#c39b62" strokeDasharray="4 7" strokeWidth="2.5" strokeLinecap="round"/>
          {[0,1,2].map(i=><circle cx={-63+i*65} cy="141" r="6" key={i} stroke="#9d6c2d" strokeWidth="1.7" fill={step>=i?'#feb450':'white'}/>)}
        </g>
        <g textAnchor="middle" fontSize="18" fontWeight="650">
          <text x={170-131*toward} y="29" fill="#924012">太吵</text>
          <text x={170+131*toward} y="29" fill="#256b58">安静</text>
        </g>
        <g className="jm-change" style={{transform:'translate('+x+'px, 99px)'}}>
          {told&&<g transform={'translate('+(toward*51)+' -6) scale(1.19)'}><Helper adult cheer={done}/></g>}
          <Helper phones={!paused} pose={paused&&!told?'wave':'rest'} cheer={done}/>
          {paused&&<g transform="translate(0 -56)" fill="#2c6e5c" stroke="#2c6e5c">
            <circle r="10" fill="#fffffa" strokeWidth="1.5"/>
            <path d="M-3-4V4M3-4V4" strokeWidth="3" strokeLinecap="round"/>
          </g>}
        </g>
      </svg>
    </div>
    <div className="jm-walk">
      <button type="button" disabled={paused} onClick={()=>{hold(true);explain('')}}>
        {paused?<Check size={17} aria-hidden/>:<Pause size={17} aria-hidden/>}{paused?'已暂停':'暂停耳机'}
      </button>
      <button type="button" disabled={told} onClick={ask}><MessageCircle size={17} aria-hidden/>{told?'大人来了':'告诉大人'}</button>
      <button type="button" disabled={done} onClick={()=>walk(-1)}><ArrowLeft size={18} aria-hidden/>往左走</button>
      <button type="button" disabled={done} onClick={()=>walk(1)}>往右走<ArrowRight size={18} aria-hidden/></button>
    </div>
    <Note done={done}>{done?'到了安静的树荫下，先让耳朵歇一歇。声音太吵时，别调大耳机去盖过它。':
      message||(!paused?'只玩无声小剧场。音箱盖住了耳机声，先帮孩子暂停耳机。':
        !told?'耳机停了。跟大人说“这里太吵了，请陪我去安静的地方”。':
        step?'离音箱远了些，再跟大人往树荫走一步。':'大人来陪你了。一起走向安静的树荫，离音箱远些。')}</Note>
  </>
}
function Safe(){return <Workshop title="陪孩子去安静的树下" count={2} quiet Task={SafeTask}/>}

const words=['沙沙','笃']
const objects=['纸团','木块']
function Prop({kind}:{kind:number}){
  return <g strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
    {kind===0?<g stroke="#5378a2">
      <path d="M-20-6-14-17-6-14 3-20 17-14 21-2 16 7 18 14 3 18-10 14-18 16-22 4Z" fill="#fdfffd"/>
      <path d="M-20-6-11-4-6-14-1-4 14-10 7 1 16 7 5 8 3 18-2 7-10 14-9 2-20-6" fill="#d2e8ff"/>
      <path d="M-11-4-4 1 0-3M7 1 2 3" fill="none"/>
    </g>:<g stroke="#99591f">
      <path d="M-22-1 6-7 22-1V12L-7 19-22 12Z" fill="#dea158"/>
      <path d="M-22-1 6-8 22-1-7 6Z" fill="#ffe1a3"/>
      <path d="M-7 6V18M-18 6l7 3M-1 10 15 6" fill="none"/>
      <path d="M1-10 18-19" strokeWidth="4.7"/>
      <circle cx="-1" cy="-9" r="6.8" fill="#f68d53"/>
    </g>}
  </g>
}
function Pocket({kind,active,open,pulse}:{kind:number,active:boolean,open:boolean,pulse:boolean}){
  return <svg viewBox="0 0 106 132" aria-hidden strokeLinejoin="round" strokeLinecap="round">
    {active&&<g className={pulse?'jm-flash':''}>
      <path d="M27 4H79Q93 4 93 18V30Q93 43 81 43H60L49 54V43H27Q13 43 13 30V18Q13 4 27 4Z"
        fill={pulse?'#ffdb87':'#fff1c5'} stroke="#bf7527" strokeWidth="2"/>
      <text x="53" y="32" textAnchor="middle" fill="#743e12" fontSize="23" fontWeight="650">{words[kind]}</text>
      <path d="M27 49l-5-3M75 49l6-3" stroke="#b9641c" strokeWidth="3"/>
    </g>}
    <g transform="translate(53 90)" strokeWidth="2">
      <ellipse cy="31" rx="43" ry="6" fill="#344d7620"/>
      <path d="M-36-5H36L31 29H-31Z" fill="#6c9eda" stroke="#3d619a"/>
      <path d="M-12 1H12V9Q12 14 7 14H-7Q-12 14-12 9Z" fill="#e6f2ff" stroke="#3d619a"/>
      {open?<g transform="translate(0 -18) scale(1.3)"><Prop kind={kind}/></g>:
        <g stroke="#3d619a">
          <rect x="-40" y="-16" width="80" height="15" rx="5" fill="#a6d6f8"/>
          <rect x="-12" y="-26" width="24" height="10" rx="4" fill="#badffa"/>
        </g>}
    </g>
  </svg>
}
type Scene={kind:number,side:number}
const soundPairs:Scene[][]=[
  [{kind:0,side:1},{kind:0,side:0}],
  [{kind:1,side:0},{kind:0,side:0}],
  [{kind:1,side:1},{kind:1,side:0}],
  [{kind:0,side:0},{kind:1,side:1}],
]
function LocateTask({index,player}:Props){
  const pair=soundPairs[index]
  const [found,count]=useState(0)
  const [held,pick]=useState(-1)
  const [error,warn]=useState('')
  const done=found===2
  const {kind,side}=pair[done?1:found]
  const first=done&&player.id==='source'&&player.time<950
  const shown=first?pair[0]:pair[done?1:found]
  const id='source'
  const clip=({kind,side}:Scene):Mark=>kind===0?
    {kind:'rustle',at:0,length:590,level:.059,side}:
    {...tap(0,.064),side}
  function put(i:number){
    if(held<0){warn('先在下面拿一件能发出这种声音的小物件。');return}
    if(kind!==held&&i!==side){warn('声音和位置都没对上。找找“'+words[kind]+'”写在哪边，再对照小物件。');return}
    if(kind!==held){warn('位置对了。你拿的'+objects[held]+'会发出“'+words[held]+'”，框里是哪种声？');return}
    if(i!==side){warn('声音对了，方向再找找。看看小朋友的哪一边冒出了声音框。');return}
    player.stop()
    count(found+1)
    pick(-1)
    warn('')
  }
  const same=pair[0].kind===pair[1].kind
  return <>
    <div className="jm-board jm-cards">
      <div className="jm-ribbon">纸团沙沙，木块笃。哪边在响？</div>
      <div className="jm-theatre">
        {[0,1,2].map(i=>i===1?
          <svg key={i} viewBox="0 0 88 130" aria-hidden>
            <g transform="translate(44 75) scale(1.38)"><Helper cheer={done}/></g>
          </svg>:
          <button type="button" key={i} disabled={done} className={done&&shown.side===i/2?'jm-found':''}
            aria-label={leads[i/2]+'边的盒子，'+(shown.side===i/2?words[shown.kind]:'安静')}
            onClick={()=>put(i/2)}>
            <Pocket kind={shown.kind} active={shown.side===i/2} open={done&&shown.side===i/2} pulse={player.id===id}/>
            {leads[i/2]}边
          </button>)}
      </div>
      <div className="jm-memory" aria-label="两声记录">
        {pair.map((v,i)=><span key={i} data-ready={found>i}>{i+1} · {found>i?leads[v.side]+'边'+objects[v.kind]:'待记录'}</span>)}
      </div>
    </div>
    <div className="jm-pair">
      {objects.map((name,i)=><button type="button" key={name} disabled={done} aria-pressed={held===i}
        className="jm-object" onClick={()=>{pick(i);warn('')}}>
        <svg viewBox="-30 -22 60 44" aria-hidden><Prop kind={i}/></svg>{name} · {words[i]}
      </button>)}
    </div>
    <div className="jm-row">
      <PreviewButton player={player} id={id} total={done?1800:740}
        marks={done?[clip(pair[0]),{...clip(pair[1]),at:950}]:[clip(shown)]} label={done?'再放两声':'演示这声'}/>
    </div>
    <Note done={done}>{done?
      same?'两声都是“'+words[kind]+'”，从'+leads[pair[0].side]+'边换到'+leads[side]+'边。声音没换，位置换了。':
        pair[0].side===side?'两声都在'+leads[side]+'边，声音从“'+words[pair[0].kind]+'”变成了“'+words[kind]+'”。位置没换。':
        '小物件和位置都换了。把两声记录分开读，先说什么在响，再说在哪边。':
      error||(held>=0?'拿好了'+objects[held]+'。点左边或右边的盒子，把它放进去。':
        found?'记好第一声了。第二声呢？先看声音框里的字，再找它在哪边。':
        '按画面分左右。先点小物件，再点声音传来的盒子。只看图也能玩。')}</Note>
  </>
}
function Locate(){return <Workshop title="把声音放回小盒子" count={soundPairs.length} Task={LocateTask}/>}

function CueHand({open}:{open:boolean}){
  return <g stroke="#944c21" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="#ffd090">
    <path d="M-10 13V33H10V13" fill="#f9bb7e"/>
    <path d="M-15 25H15V42H-15Z" fill="#7f86d2" stroke="#484e92"/>
    {open?<g>
      <path d="M-17 11-28-2Q-34-11-26-12Q-23-12-16-5L-20-24Q-21-31-14-31Q-10-31-8-17L-8-33Q-8-39-3-39Q2-39 2-33V-17L5-31Q6-36 11-35Q16-34 15-28L12-13 17-21Q20-25 24-22Q27-20 25-14L20 4Q15 23 0 23Q-10 23-17 11Z"/>
      <path d="M-13-1Q-2 1-1 10M-3-5 10-6" fill="none" stroke="#c87739"/>
    </g>:<g>
      <path d="M-23-8Q-24-21-14-23H14Q24-23 24-9V2Q20 22 2 22Q-15 23-23 7Z"/>
      {[-15,-4,7,18].map((x,i)=><rect key={x} x={x-5.5} y={i===1?-24:-21} width="11" height={i===1?24:21} rx="5.5"/>)}
      <path d="M-22 6Q-30-5-21-9L-4-9Q5-8 1-2Q0 1-10 1L-5 7" fill="#ffda9b"/>
    </g>}
  </g>
}
function ScreenBook(){
  return <g stroke="#39669b" strokeWidth="2" strokeLinejoin="round">
    <path d="M-60-16L0-8 60-16V32L0 44-60 32Z" fill="#72a3e5"/>
    {[-1,1].map(s=><g key={s} transform={'scale('+s+' 1)'}>
      <path d="M0-11Q23-26 55-21V27Q29 24 0 39Z" fill="#fff9e2"/>
      <path d="M10 4Q27-4 44-4M10 14Q27 6 44 6M10 24Q27 16 44 16" stroke="#92add0" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
    </g>)}
  </g>
}
const cues=[[1,1,0],[1,0,1,0],[1,1,1,0],[1,0,1,1,0]]
function FreezeTask({index,player}:Props){
  const pattern=cues[index]
  const [visible,show]=useState(false)
  const [n,move]=useState(0)
  const [wrong,correct]=useState(false)
  const done=n===pattern.length
  const open=!!pattern[n]
  const tapping=player.id==='knees'&&player.time<300
  function follow(hit:number){
    if(!visible||hit!==pattern[n]){correct(true);return}
    if(hit)player.run('knees',360,[tap(0,.045,'step')])
    else player.stop()
    correct(false)
    move(n+1)
  }
  return <>
    <div className="jm-ribbon">张手，轻点一下。合手，停住。</div>
    <div className="jm-stage jm-bookplay">
      <svg className="jm-scene" role="img" viewBox="0 0 340 154"
        aria-label={!visible?'书挡住了指挥的手':done?'两位伙伴都停住了':open?'指挥张开手':'指挥合起手'}>
        <g transform="translate(170 49)">
          {visible&&<ellipse rx="56" ry="45" fill="#fffbef" stroke="#eccf88" strokeWidth="2" strokeDasharray="5 6"/>}
          {visible&&<g className="jm-flash" key={n}><CueHand open={open}/></g>}
        </g>
        {[0,1].map(i=><g key={i} transform={'translate('+(i===0?53:287)+' 86) scale(1.48)'}>
          <Helper adult={i===1} pose={tapping?'tap':'rest'} cheer={done}/>
        </g>)}
        {!visible&&<g transform="translate(170 73)"><CueHand open={false}/></g>}
        <g className="jm-change" style={{transform:'translate(170px,'+(visible?110:67)+'px)'}}><ScreenBook/></g>
        {!visible&&<text x="170" y="134" fontSize="19" fontWeight="700" textAnchor="middle" fill="#7b420d">看不见</text>}
      </svg>
    </div>
    <div className="jm-progress" role="group" aria-label="两人一起完成的手势记录">
      {pattern.map((v,i)=><span key={i} data-logged={n>i} aria-current={n===i?'step':undefined}>{n>i?v?'点':'停':i+1}</span>)}
    </div>
    <div className="jm-walk">
      {!visible&&<button type="button" className="jm-full jm-action" onClick={()=>{show(true);correct(false)}}><Hand size={18} aria-hidden/>把手举过书</button>}
      <button type="button" disabled={done} onClick={()=>follow(1)}><Hand size={18} aria-hidden/>点一下</button>
      <button type="button" disabled={done} onClick={()=>follow(0)}><Pause size={17} aria-hidden/>停住手</button>
    </div>
    <Note done={done}>{done?'两个人都看见合手的信号，一起停住了。换你当指挥，先让伙伴看清手势。':
      !visible?wrong?'手势藏在书后，伙伴没法知道该点还是停。先让大家都能看见。':'书挡住了指挥的手。想个办法，让两位伙伴都看得见。':
      wrong?open?'手指都张开了。还没有看到合手，试着让伙伴一起轻点一次。':'手指合起来了。这时候再点一下，就多出了一声。':
      n?'上一步记好了。再看中间的手，张开还是合拢？':'现在都看得见了。每看一个手势，就帮两位伙伴一起做一次动作。'}</Note>
  </>
}
function Freeze(){return <Workshop title="看指挥，一起停" count={cues.length} Task={FreezeTask}/>}

function Cloud({on}:{on:boolean}){
  return <svg viewBox="0 0 70 51" aria-hidden strokeLinecap="round" strokeLinejoin="round">
    <path d="M13 34Q1 32 5 21Q7 16 12 16Q16 1 34 9Q47 4 52 17Q67 21 60 31Q57 35 49 35Z"
      fill={on?'#cdeafb':'#f3f6fc'} stroke={on?'#3479a7':'#8197b4'} strokeWidth="2"/>
    <path d={on?'M16 21v2m12-2v2':'M15 22q3 3 6 0m5 0q3 3 6 0'} stroke={ink} strokeWidth="2.8" fill="none"/>
    {on?<g>
      <ellipse cx="23" cy="29" rx="3" ry="2.5" fill="#265b89"/>
      <path d="M30 29H54q13 0 10-10q-3-5-7 0M29 36H45q12 0 8 9q-3 4-6 0M19 43h20" fill="none" stroke="#207e9c" strokeWidth="2.8"/>
    </g>:<path d="M21 29h4M43 22h7l-7 6h7M55 13h8l-8 7h8" fill="none" stroke="#577194" strokeWidth="2"/>}
  </svg>
}
const winds=[[1,1,0,0],[0,1,1,1],[1,0,1,1],[0,1,0,1]]
const square=680
function breezes(cells:number[]){
  const sounds:Mark[]=[]
  cells.forEach((v,i)=>{
    if(!v||cells[i-1])return
    let end=i+1
    while(cells[end])end++
    sounds.push({kind:'wind',level:.088,at:i*square,length:(end-i)*square})
  })
  return sounds
}
function DrawTask({index,player}:Props){
  const [cells,paint]=useState([0,0,0,0])
  const target=winds[index]
  const first=cells.findIndex((v,i)=>v!==target[i])
  const done=first===-1
  const extra=cells.findIndex((v,i)=>v&&!target[i])
  const on=Math.floor(player.time/square)
  const count=cells.filter(Boolean).length
  function flip(i:number){
    player.stop()
    paint(cells.map((v,k)=>k===i?1-v:v))
  }
  return <>
    <div className="jm-board">
      <div className="jm-ribbon">每格一样久，安静时留空</div>
      <div className="jm-four jm-time" role="img" aria-label={'风声记录。'+target.map(v=>v?'有风':'安静').join('、')}>
        {target.map((v,i)=><div className="jm-key" data-hit={player.id==='clouds'&&on===i} key={i}>
          <Cloud on={Boolean(v)}/><b>{v?'有风':'安静'}</b>
        </div>)}
      </div>
      <div className="jm-four jm-time" role="group" aria-label="画风声线">
        {cells.map((v,i)=><button type="button" key={i} aria-pressed={!!v} data-start={!cells[i-1]} data-end={!cells[i+1]}
          aria-label={'第 '+(i+1)+' 格，'+(v?'擦去线':'画上线')}
          className={player.id==='paper'&&on===i?'jm-now':''} onClick={()=>flip(i)}>
          <span aria-hidden/>{i+1}
        </button>)}
      </div>
      <div className="jm-ribbon">画了 {count} 格 · 留空 {4-count} 格</div>
    </div>
    <div className="jm-pair">
      <PreviewButton player={player} id="clouds" total={4*square} marks={breezes(target)} label="放风声"/>
      <PreviewButton player={player} id="paper" total={4*square} marks={breezes(cells)} label="放我的线"/>
    </div>
    <Note done={done}>{done?
      '两排对上了。'+(breezes(cells).length===1?'风声连着响了 '+count+' 格，所以画成一条长线。':'安静把风声隔开，所以要分成两段线。')+'空格也占时间。':
      extra>=0?'第 '+(extra+1)+' 格云朵在休息。再点一下这格，把不该响的线擦掉。':
      count===0?'点下排的格子画线，两格挨着就能连起来。放风声，看看哪几格有风。':
      '到第 '+(first+1)+' 格时，风还在吹。试试给它补上一小段线。'}</Note>
  </>
}
function DrawTime(){return <Workshop title="给风声画条线" count={winds.length} Task={DrawTask}/>}

const slides=[
  {a:1,b:4,big:false,end:false},
  {a:3,b:3,big:true,end:false},
  {a:4,b:0,big:false,end:false},
  {a:1,b:1,big:false,end:true},
  {a:3,b:1,big:false,end:true},
]
const glideLength=1450
const frequency=(v:number)=>220+v*54
const altitude=(v:number)=>128-24*v
function DirectionTask({index,player}:Props){
  const {a,b,big,end}=slides[index]
  const [height,raise]=useState(a)
  const [checked,test]=useState(false)
  const changed=a!==height
  const done=checked&&height===b
  const active=player.id==='glide'
  const progress=active?player.time/glideLength:0
  const time=active&&window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?Math.round(progress):progress
  const radius=big?14:7,last=end?14:7
  const yTop=altitude(a),yEnd=altitude(b),yHand=altitude(height)
  const glide:Mark={kind:'glide',at:0,length:glideLength,level:big ? .042:.013,finish:end ? .042:.013,from:frequency(a),to:frequency(b)}
  const weight=big===end?'轻重不变':end?'声音稍响':'声音变轻'
  const where=b===a?'一样高':b>a?'滑高了':'滑低了'
  function adjust(by:number){raise(height+by);test(false)}
  return <>
    <div className="jm-board">
      <div className="jm-ribbon">让小手停在声音结束的高度</div>
      <div className="jm-pitch">
        <svg className="jm-scene" viewBox="0 0 340 169" role="img"
          aria-label={'声音从第 '+(a+1)+' 层滑到第 '+(b+1)+' 层，'+weight+'。图里的手在第 '+(height+1)+' 层。'}>
          {indices(5).map(i=><g key={i}>
            <path d={'M26 '+altitude(i)+'H262'} stroke="#acc4df" strokeWidth="1.7" strokeDasharray="5 5"/>
            <text x="12" y={altitude(i)+5.5} fill="#425e83" textAnchor="middle" fontSize="16">{i+1}</text>
          </g>)}
          <path d={'M44 '+yTop+'L166 '+yEnd} stroke="#367bcf" strokeWidth="5" fill="none"/>
          <circle cx="44" cy={yTop} r={radius} fill="#a1cff4" stroke="#1f609e" strokeWidth="2"/>
          <circle cx="166" cy={yEnd} r={last} fill={amber} stroke="#a85617" strokeWidth="2"/>
          {active&&<circle cx={44+122*time} cy={yTop+(yEnd-yTop)*time} r={radius+(last-radius)*time} fill="#1c5ba1" stroke="#fff" strokeWidth="2.5"/>}
          <path d={'M182 '+yHand+'H222'} stroke={done?'#238366':'#86603b'} strokeWidth="3" strokeDasharray="4 5" strokeLinecap="round"/>
          <g transform="translate(291 73.5) scale(1.3)"><Helper pointer={(yHand-73.5)/1.3} cheer={done}/></g>
          <g textAnchor="middle" fontSize="18" fontWeight="620">
            <text x="44" y="159" fill="#265a93">开始</text>
            <text x="166" y="159" fill="#904412">结束</text>
            <text x="275" y="159" fill="#334d7a">手在 {height+1} 层</text>
          </g>
        </svg>
        <div className="jm-wave-label">圈的大小表示轻重 · {weight}</div>
      </div>
      <div className="jm-pair">
        <button type="button" disabled={height===4} onClick={()=>adjust(1)}><ArrowUp size={18} aria-hidden/>抬高一层</button>
        <button type="button" disabled={height===0} onClick={()=>adjust(-1)}><ArrowDown size={18} aria-hidden/>放低一层</button>
      </div>
    </div>
    <div className="jm-row">
      <PreviewButton player={player} id="glide" total={glideLength} marks={[glide]} label="演示声音"/>
      <button type="button" className="jm-action" onClick={()=>test(true)}>对一对</button>
    </div>
    <Note done={done}>{done?
      a===b?'起点和终点一样高。虽然'+weight+'，手也要留在同一层。':
        '声音'+where+'，小手也从第 '+(a+1)+' 层移到第 '+(b+1)+' 层。圈的大小只管轻重。':
      checked?(a===b?'圆圈大小变了。再看两个圆心，它们在同一条虚线上吗？':
        '小手比结尾的圆心'+(height>b?'高':'低')+'了。沿着虚线比一比，把小手移到它那一层。'):
      changed?'看小手和橙色圆心，是不是在同一层？点“对一对”来检查。':
      '蓝线的上下表示音高。帮小手跟着走。要是高度没变，直接点“对一对”。'}</Note>
  </>
}
function Direction(){return <Workshop title="小手跟着音高走" count={slides.length} Task={DirectionTask}/>}

export const activities={
  'music-speed':Speed,
  'music-rhythm':Rhythm,
  'music-meter':Meter,
  'music-safe':Safe,
  'music-locate':Locate,
  'music-freeze':Freeze,
  'music-drawtime':DrawTime,
  'music-direction':Direction,
}
