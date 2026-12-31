import {useEffect, useRef, useState, type ReactNode} from 'react'
import {ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Check, Eye, Hand, HelpCircle, Minus, Plus, Shuffle, Undo2, Volume2, VolumeX} from 'lucide-react'
import './youngArts.css'

type PlayProps = { title:string; children:ReactNode; status:string; done:boolean; next:()=>void; change?:string }
function Play({title,children,status,done,next,change='换一组'}:PlayProps){
  return <div className="ya">
    <div className="ya-top"><strong>{title}</strong>
      <button type="button" onClick={next}><Shuffle size={16} aria-hidden/>{change}</button>
    </div>
    {children}
    <p role="status" className={done?'ya-good':''}>{done&&<Check size={20} aria-hidden/>}{status}</p>
  </div>
}

function Cat({look=0,smile=true}:{look?:number,smile?:boolean}){
  return <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.9" stroke="#884e2a" fill="#ffc46c">
    <path d="M-25-6 -23-23 -9-15Q0-18 10-15L23-23 25-5C34 23-34 23-25-6Z"/>
    <path d="m-21-11 1-6 6 4m35 2-1-6-6 4" fill="#f08166" stroke="none"/>
    <path d="M-5-14 -4-10M1-15V-9M7-14 6-10" stroke="#d78737" strokeWidth="3"/>
    {[-1,1].map(i=><g key={i}>
      <ellipse cx={i*16} cy="6" rx="4" ry="2.5" fill="#fb8d73" stroke="none"/>
      <ellipse cx={i*10} cy="0" rx="4.8" ry="5.4" fill="#fffaf0" stroke="none"/>
      <ellipse cx={i*10} cy={2*look} rx="2.65" ry="3.2" fill="#443745" stroke="none"/>
      <path d={`M${i*21} 4l${i*8}-1M${i*21} 8l${i*7} 2`} strokeWidth="1.6"/>
    </g>)}
    <path d="M-2 4H2L0 6Z" fill="#884e2a"/>
    <path d={smile?'M-5 7Q-3 11 0 7Q3 11 5 7':'M-3 9Q0 7 3 9'} fill="none" strokeWidth="1.5"/>
  </g>
}

function Sparkle({x,y}:{x:number,y:number}){
  return <path transform={`translate(${x} ${y})`} d="M0-9Q1-1 8 0 1 1 0 9-1 1-8 0-1-1 0-9Z" fill="#ffb839" stroke="#cd791f" strokeWidth="1"/>
}

const rocks = [[1,0,1],[2,1,0],[0,1,2],[1,2,1]]
const laneY=(row:number)=>41+row*56
const laneX=(col:number)=>35+col*68
function segment(col:number, row:number, next:number){
  const x=laneX(col), y=laneY(row), end=laneY(next)
  return next===row?`L${x+68} ${end}`:`C${x+34} ${y} ${x+34} ${end} ${x+68} ${end}`
}
function River(){
  const [round,setRound]=useState(0)
  const [path,setPath]=useState([1])
  const [bump,setBump]=useState<'shore'|'rock'|'dock'|null>(null)
  const row=path[path.length-1], col=path.length-1, stones=rocks[round], done=col===4
  const steer=(delta:number)=>{
    if(done)return
    const target=row+delta
    if(target<0||target>2)return setBump('shore')
    if(target===stones[col])return setBump('rock')
    if(col===3&&target!==1)return setBump('dock')
    setPath([...path,target]);setBump(null)
  }
  const status=done?'船靠岸了！沿蓝线走一遍，小船在哪儿拐了弯？':
    bump==='rock'?'前面是石头，船留在原地。找找旁边的白圈。':
    bump==='shore'?'再往那边会碰到岸。看一看水里的白圈。':
    bump==='dock'||col===3?'最后一段，朝小红旗下的码头走。':
    col?'蓝线留下了船走过的路。往哪个白圈走，才能避开石头？':'点下面的箭头，一次走到下一排白圈。小船要绕开石头。'
  return <Play title="绕石头找红旗" status={status} done={done} change="换条河" next={()=>{setRound((round+1)%rocks.length);setPath([1]);setBump(null)}}>
    <div className="ya-scenery ya-river">
      <svg viewBox="0 0 342 194" role="img" aria-label={`船已走${col}段，在${['上','中','下'][row]}排。${done?'已到码头':col===3?'终点在中排':'下一块石头在'+['上','中','下'][stones[col]]+'排'}`}>
        <path d="M0 0H342V11Q312 19 274 10T197 11T120 10T44 11Q21 15 0 9Z" fill="#87cfac"/>
        <path d="M0 194H342V180Q315 173 278 182T193 181T105 181T34 179L0 184Z" fill="#8fce9d"/>
        <g fill="none" stroke="#8ecedb" strokeWidth="2.6" strokeLinecap="round">
          {[60,129,204,272].map((x,j)=><path key={x} d={`M${x} ${j%2?161:33}q4 5 8 0t8 0m-24 ${j%2?-106:106}q4 4 8 0t8 0`}/>)}
        </g>
        <g stroke="#9f672b" strokeWidth="2" strokeLinejoin="round">
          <path fill="#f5c174" d="M306 82H342V112H306ZM316 82V112M327 82V112M338 82V112"/>
          <path d="M317 84V42" strokeWidth="4" strokeLinecap="round"/>
          <path d="M317 42L294 50L317 58Z" fill="#f45d52" stroke="#b43f36"/>
        </g>
        {stones.map((r,j)=><g key={j}>
          {[0,1,2].map(v=><g key={v} transform={`translate(${laneX(j+1)} ${laneY(v)})`}>
            {r===v?<g className={bump==='rock'&&col===j?'ya-bump':''}>
              <ellipse cy="13" rx="23" ry="6" fill="#75c0cc"/>
              <path d="M-20 7L-14-9-4-15 10-12 21 5 15 12H-15Z" stroke="#566883" strokeWidth="2" fill="#98a8bb" strokeLinejoin="round"/>
              <path d="M-14-7 -4-13 9-10 1-4Z" fill="#dbe2ec"/>
              <path d="M2-2 10-9 18 5 12 9H-1Z" fill="#72849f"/>
            </g>:j===col&&Math.abs(row-v)<=1?<circle r="11" stroke="#34839c" fill="white" strokeWidth="2.5" strokeDasharray="5 3"/>:null}
          </g>)}
        </g>)}
        <path d={'M35 97'+path.slice(1).map((v,i)=>segment(i,path[i],v)).join('')} fill="none" stroke="#2974c9" strokeWidth="6" strokeLinecap="round"/>
        {path.slice(0,-1).map((v,i)=><circle key={i} cx={laneX(i)} cy={laneY(v)} r="4.3" fill="#fff" stroke="#2974c9" strokeWidth="2.5"/>)}
        <g transform={`translate(${laneX(col)} ${laneY(row)})`}>
          <g transform="translate(0 -6) scale(.69)"><Cat smile={!bump}/></g>
          <path d="M-27 0 27 0 16 15H-15Z" fill="#fffefa" stroke="#28558c" strokeWidth="2.4" strokeLinejoin="round"/>
          <path d="M-20 6H20L15 13H-15Z" fill="#487be9"/>
          {done&&<><Sparkle x={-26} y={-14}/><Sparkle x={17} y={-23}/></>}
        </g>
      </svg>
    </div>
    <div className="ya-keys ya-row-four">
      {['往上','直走','往下'].map((label,i)=>{
        const Icon=[ArrowUpRight,ArrowRight,ArrowDownRight][i]
        return <button type="button" key={label} disabled={done} onClick={()=>steer(i-1)}><Icon size={23} aria-hidden/>{label}</button>
      })}
      <button type="button" disabled={!col} onClick={()=>{setPath(path.slice(0,-1));setBump(null)}}><Undo2 size={21} aria-hidden/>退步</button>
    </div>
  </Play>
}

const shades = [
  {name:'红',fill:'#fa695d',edge:'#ad4032'},
  {name:'蓝',fill:'#5888ee',edge:'#304eab'},
  {name:'黄',fill:'#ffce44',edge:'#a96a0d'},
]
type Item='帽子'|'袜子'
function Garment({item,hue}:{item:Item,hue:number}){
  const {fill,edge}=shades[hue]
  return <svg aria-hidden viewBox="0 0 68 60" fill={fill} stroke={edge} strokeWidth="2" strokeLinejoin="round">
    {item==='帽子'?<>
      <path d="M11 35Q13 10 34 10T57 35Q38 43 11 35Z"/>
      <circle cx="34" cy="7" r="5" fill="white"/>
      <rect x="7" y="33" width="54" height="16" rx="6"/>
      <path d="M26 15Q21 19 21 31M32 15V30M40 15Q45 19 45 31" stroke="#fff" opacity=".55" fill="none" strokeWidth="2.5"/>
      <path d="M15 41H53" stroke="#fff" strokeWidth="4" strokeDasharray="4 4"/>
    </>:<g transform="rotate(10 34 30)">
      <path d="M15 9H39V28L53 36C68 45 54 62 43 56L18 42Q12 39 15 29Z"/>
      <rect x="12" y="6" width="30" height="11" rx="3"/>
      <path d="M15 25Q30 27 25 45L18 41Q12 39 15 25ZM52 36Q39 38 41 54L46 56Q57 59 60 47Q61 41 52 36" fill="#fff4dc"/>
      <path d="M19 11H35" stroke="white" strokeDasharray="4 3" strokeWidth="3"/>
    </g>}
  </svg>
}
function Laundry(){
  const [round,change]=useState(0)
  const [picked,pick]=useState<number|null>(null)
  const [sent,pack]=useState<number[]>([])
  const [miss,setMiss]=useState(false)
  const hues=[round,(round+1)%3]
  const things:[Item,number][]=[['帽子',0],['袜子',1],['袜子',0],['帽子',1]]
  const itemName=(i:number)=>shades[hues[things[i][1]]].name+things[i][0]
  function send(side:number){
    if(picked===null||things[picked][1]!==side){setMiss(true);return}
    pack([...sent,picked]);pick(null);setMiss(false)
  }
  const done=sent.length===4
  const status=done?'都收好了！每篮一只袜子和一顶帽子，样子不同，颜色相同。':
    picked!==null?miss?'看看篮边的颜色。'+itemName(picked)+'还能放进哪一篮？':'拿起了'+itemName(picked)+'，点下面和它同色的篮子。':
    miss?'先在绳子上点一件衣物，再选篮子。':sent.length?'这一件进篮了。绳子上还有哪一件和它同色？':'先点绳子上的衣物，再把它放进同色的篮子。'
  return <Play title="给衣物找同色篮子" status={status} done={done} change="换颜色" next={()=>{change((round+1)%3);pick(null);pack([]);setMiss(false)}}>
    <div className="ya-drying">
      <div className="ya-line">
        {things.map(([item,h],i)=><button key={i} type="button" disabled={sent.includes(i)}
          aria-label={sent.includes(i)?itemName(i)+'已放好':'拿起'+itemName(i)} aria-pressed={picked===i}
          onClick={()=>{pick(i===picked?null:i);setMiss(false)}}>
          {sent.includes(i)?<Check aria-hidden size={24}/>:<><Garment item={item} hue={hues[h]}/><span>{itemName(i)}</span></>}
        </button>)}
      </div>
      <div className="ya-baskets">
        {hues.map((h,side)=>{
          const items=sent.filter(i=>things[i][1]===side)
          const tone=shades[h]
          return <button type="button" key={h} disabled={items.length===2} aria-label={`放进${tone.name}篮，已有${items.length}件`} onClick={()=>send(side)}>
            <span className="ya-packed">{items.map(i=><Garment key={i} hue={h} item={things[i][0]}/>)}</span>
            <svg viewBox="0 0 126 48" aria-hidden><path d="M9 6H117L107 39Q106 44 98 44H28Q20 44 19 39Z" fill={tone.fill} stroke={tone.edge} strokeWidth="2"/>
              <path d="M25 12V42M44 12V43M63 12V43M82 12V43M100 12V42M16 24H110" stroke="#fff" strokeWidth="4" opacity=".42"/>
              <rect x="4" y="3" width="118" height="10" rx="4" fill={tone.fill} stroke={tone.edge} strokeWidth="2"/>
            </svg>
            <span>{tone.name}篮{items.length===2?' · 满':''}</span>
          </button>
        })}
      </div>
    </div>
  </Play>
}

const strokes=['短毛','绒圈','编纹']
function Cloth({pattern}:{pattern:number}){
  return <svg viewBox="0 0 84 62" aria-hidden>
    {Array.from({length:4},(_,r)=>Array.from({length:5},(_,c)=>{
      const x=10+c*15+(r%2)*3,y=10+r*14
      return <g key={c} transform={`translate(${x} ${y})`} stroke="#80451e" strokeLinecap="round" strokeWidth="2.5" fill="none">
        {pattern===0?<path d="M-5 5 0-4M0 5 5-4"/>:
          pattern===1?<path d="M-5 4C-12-7 5-10 4-1C3 6-6 3-2-1"/>:
          (c+r)%2?<path d="M-5-3H5M-5 2H5"/>:<path d="M-3-5V5M2-5V5"/>}
      </g>
    }))}
  </svg>
}

function Scarf(){
  const [sample,swap]=useState(1)
  const [brush,setBrush]=useState(0)
  const [patches,stitch]=useState([-1,-1,-1])
  const [latest,last]=useState<number|null>(null)
  const match=patches.filter(p=>p===sample).length
  const done=match===3
  const status=done?'围巾的三块都像小样了。手指在空中怎么画出这种纹路？':
    latest===null?'先点一种笔触，再点围巾的空格。让三块都和小样一样。':
    latest===sample?'这一块像小样。再给旁边的小格添上同样的纹路。':
    `这里画的是${strokes[latest]}，小样是${strokes[sample]}。换一种笔触，再点这格就能改。`
  return <Play title={'画出'+strokes[sample]+'围巾'} status={status} done={done} change="换小样"
    next={()=>{swap((sample+1)%3);stitch([-1,-1,-1]);last(null)}}>
    <div className="ya-weave">
      <div className="ya-sample">
        <svg viewBox="0 0 96 82" aria-hidden>
          <g transform="translate(48 40) scale(1.45)"><Cat/></g>
          <rect x="11" y="59" width="74" height="17" fill="#f59d4f" stroke="#b35d26" strokeWidth="2" rx="6"/>
          <path d="M29 61V74M52 61V74M68 61V74" stroke="#fff0b4" strokeWidth="5"/>
          {done&&<><Sparkle x={12} y={14}/><Sparkle x={84} y={13}/></>}
        </svg>
        <span>小样</span><span className="ya-swatch"><Cloth pattern={sample}/></span>
      </div>
      <div className="ya-scarf" role="group" aria-label="在围巾上画纹路">
        {patches.map((v,i)=><button key={i} type="button" aria-label={`围巾第${i+1}格，${v===-1?'空白':strokes[v]}，点一下画${strokes[brush]}`}
          onClick={()=>{stitch(patches.map((a,j)=>j===i?brush:a));last(brush)}}>
          {v===-1?<Plus size={22} aria-hidden/>:<Cloth pattern={v}/>}
          {v===sample&&<Check size={15} className="ya-mark" aria-hidden/>}
        </button>)}
      </div>
    </div>
    <div role="group" aria-label="选择笔触" className="ya-keys ya-brush">
      {strokes.map((s,i)=><button key={s} type="button" aria-pressed={i===brush}
        onClick={()=>{setBrush(i);last(null)}}><Cloth pattern={i}/>{s}</button>)}
    </div>
  </Play>
}

const scenes=[
  {goal:'摘苹果',look:-1,hands:'伸手向上',eyes:'抬眼找树上的苹果'},
  {goal:'读画册',look:1,hands:'双手摊开托书',eyes:'低头看书页'},
  {goal:'捧杯子',look:0,hands:'双手靠近嘴边',eyes:'向前看杯沿'},
]
function Props({pose}:{pose:number}){
  if(pose===0)return <g transform="translate(228 35)">
    <path d="M-27-33Q-6-9 5-16Q26-19 42-40H-30" fill="#7ac693"/>
    <path d="M0-7Q-2-14-9-17" fill="none" stroke="#80491e" strokeWidth="3"/>
    <path d="M0-9Q-23-18-17 6Q-12 22 0 17Q12 22 17 6Q23-18 0-9" fill="#ef6756" stroke="#b54139" strokeWidth="2"/>
    <path d="M0-10Q0-21 15-20Q11-8 0-10" fill="#499b68"/>
    <path d="M-11 0Q-10-5-6-5" fill="none" stroke="#ffe4db" strokeWidth="4" strokeLinecap="round"/>
  </g>
  if(pose===1)return <g strokeLinejoin="round" strokeWidth="2">
    <path d="M103 141Q133 135 160 149Q187 135 217 141V173Q190 168 160 181Q130 168 103 173Z" fill="#5587cb" stroke="#28588a"/>
    <path d="M109 134Q137 128 160 143Q182 128 211 134V165Q188 159 160 174Q133 159 109 165Z" fill="#fffbea" stroke="#35639c"/>
    <path d="M160 143V173M117 144l29 5M117 151l19 4M176 153l10-10 13 9" stroke="#94b4df" fill="none" strokeWidth="3.2" strokeLinecap="round"/>
  </g>
  return <g stroke="#307e80" strokeWidth="2.5">
    <path d="M184 109Q207 107 199 123Q194 129 181 129" fill="none" strokeWidth="6"/>
    <path d="M132 100H188L183 130Q160 137 137 130Z" fill="#78d9c8"/>
    <ellipse cx="160" cy="100" rx="28" ry="6" fill="#f8ffec"/>
    <ellipse cx="160" cy="102" rx="21" ry="3" fill="#c78352" stroke="none"/>
  </g>
}
const arms=[
  ['M139 130Q120 132 113 118','M181 130Q204 114 225 59'],
  ['M139 130Q123 142 103 152','M181 130Q197 142 217 152'],
  ['M139 133Q110 124 133 112','M181 133Q210 124 187 112'],
]
function LittlePlay(){
  const [which,change]=useState(0)
  const [pose,act]=useState(1)
  const [eyes,look]=useState(0)
  const [hide,cover]=useState(false)
  const target=scenes[which], done=pose===which&&eyes===target.look
  const eyeLabel=eyes===0?'平视':eyes<0?'向上看':'向下看'
  const status=done?(hide?'道具藏好了。请家人只看手和眼睛，猜猜小猫在做什么。':'手和眼神对上了！藏起道具，你来和小猫一起演。'):
    pose!==which?`轻点“换手势”，让小猫${target.hands}。再看看它的眼睛。`:
      `手摆好了。点“转眼睛”，让它${target.eyes}。`
  function next(){
    const n=(which+1)%3
    change(n);act((n+1)%3);look(scenes[(n+2)%3].look);cover(false)
  }
  return <Play title={'小猫演'+target.goal} status={status} done={done} next={next} change="换一幕">
    <div className="ya-scenery ya-stage">
      <svg viewBox="0 0 320 198" role="img" aria-label={`小猫${scenes[pose].hands}，眼睛${eyeLabel}。${done&&!hide?'道具出现了':'道具藏起来了'}`}>
        <path d="M0 170H320V198H0Z" fill="#f6cb8e"/>
        <path d="M0 182H320M45 171 36 198M275 171 284 198" fill="none" stroke="#e5aa64" strokeWidth="2"/>
        <ellipse cx="160" cy="178" rx="76" ry="8" fill="#d99b63"/>
        {[0,1].map(i=><g key={i} transform={i?'translate(320 0) scale(-1 1)':''}>
          <path d="M0 0H66Q64 64 27 95Q58 124 60 170Q30 182 0 170Z" fill="#87a5e7"/>
          <path d="M27 0Q25 59 12 94Q34 124 34 171M49 0Q39 61 24 82" stroke="#5e83c8" strokeWidth="5" fill="none"/>
          <path d="M0 88 33 94M0 95 33 101" stroke="#ffcb58" strokeWidth="6"/>
        </g>)}
        <rect x="120" y="99" width="80" height="78" rx="26" fill="#60b9b4" stroke="#368482" strokeWidth="2"/>
        <path d="M130 121Q160 142 190 121M123 143Q160 160 197 143" stroke="#bcf6de" strokeWidth="6" fill="none"/>
        <g transform={`translate(160 ${76+eyes*7}) scale(1.89)`}><Cat look={eyes}/></g>
        {arms[pose].map((d,i)=><g key={i} strokeLinecap="round" fill="none">
          <path d={d} stroke="#935727" strokeWidth="21"/>
          <path d={d} stroke="#ffc46c" strokeWidth="17"/>
        </g>)}
        {done&&!hide&&<><Props pose={pose}/><Sparkle x={82} y={55}/><Sparkle x={244} y={110}/></>}
      </svg>
    </div>
    <div className="ya-keys ya-role">
      <button type="button" onClick={()=>{act((pose+1)%3);cover(false)}}><Hand size={21} aria-hidden/>换手势</button>
      <button type="button" onClick={()=>{look(eyes===1?-1:eyes+1);cover(false)}}><Eye size={21} aria-hidden/>转眼睛</button>
      <button type="button" disabled={!done} onClick={()=>cover(!hide)}>{hide?<Eye size={21} aria-hidden/>:<HelpCircle size={21} aria-hidden/>}{hide?'看道具':'藏道具'}</button>
    </div>
  </Play>
}

// Every sound is a single, child-triggered event. All comparisons also work in silence.
type Measure='strength'|'length'|'pitch'
type Sound=Measure|'tone'
const duration=(kind:Sound,value:number)=>kind==='length'?.43*value:kind==='strength'?.42:.55
type Device={context:AudioContext;source?:AudioBufferSourceNode;gain?:GainNode}

function sample(kind:Sound,level:number,rate:number,time:number){
  const t=time/rate
  const hz=kind==='pitch'?[0,310,415,550][level]:kind==='strength'?168:340
  const phase=2*Math.PI*hz*t
  if(kind==='strength')return (Math.sin(phase)+.25*Math.sin(2.15*phase))*Math.exp(-7*t)*[0,.19,.43,.86][level]
  return shape(phase,kind==='tone'?level:0)
}
function shape(phase:number,kind:number){
  return kind===0?Math.sin(phase):
    (Math.sin(phase)+.68*Math.sin(3*phase)+.38*Math.sin(5*phase))/Math.sqrt(1+.68**2+.38**2)
}
function quiet(device:Device|null){
  if(!device?.gain||!device.source)return
  const now=device.context.currentTime
  device.gain.gain.setTargetAtTime(0,now,.004)
  device.source.stop(now+.024)
  device.gain=undefined;device.source=undefined
}
function useSound(){
  const audio=useRef<Device|null>(null)
  const ticket=useRef(0)
  const [silent,setSilent]=useState(false)
  function stop(){ticket.current++;quiet(audio.current)}
  useEffect(()=>()=>{ticket.current++;const device=audio.current;audio.current=null
    if(device)void device.context.close().catch(()=>{})
  },[])
  async function play(kind:Sound,level:number){
    const run=++ticket.current
    try{
      const device=audio.current??(audio.current={context:new AudioContext()})
      quiet(device)
      const ctx=device.context
      if(ctx.state!=='running')await ctx.resume()
      if(ticket.current!==run)return
      const len=duration(kind,level),rate=ctx.sampleRate
      const buffer=ctx.createBuffer(1,Math.ceil(rate*len),rate)
      const data=buffer.getChannelData(0)
      // The same soft filtered noise on both sides, with only the end time changed.
      let smoothed=0,seed=124
      for(let i=0;i<data.length;i++){
        const fade=Math.min(1,i/(rate*.014),(data.length-i-1)/(rate*.04))
        if(kind==='length'){
          seed=(seed*16807)%2147483647
          smoothed+=.1*(seed/1073741824-1-smoothed)
          data[i]=fade*smoothed
        }else data[i]=fade*sample(kind,level,rate,i)
      }
      const source=ctx.createBufferSource(), gain=ctx.createGain()
      gain.gain.value=.035
      source.buffer=buffer
      source.connect(gain).connect(ctx.destination)
      device.gain=gain;device.source=source
      source.onended=()=>{source.disconnect();gain.disconnect();if(device.source===source){device.source=undefined;device.gain=undefined}}
      source.start(ctx.currentTime+.024)
      setSilent(false)
    }catch{if(ticket.current===run)setSilent(true)}
  }
  return {play,stop,silent}
}

function Drum({level}:{level:number}){
  return <g transform="translate(80 67)" strokeLinecap="round">
    {Array.from({length:level},(_,i)=> <circle key={i} r={37+12*i} fill="#ffd07b" fillOpacity=".15" stroke="#dc8422" strokeWidth="3.4"/>)}
    <path d="M-26-7V17C-26 29 26 29 26 17V-7" fill="#fa8072" stroke="#a1463a" strokeWidth="2"/>
    <path d="M-24 0-15 21-6 4 2 23 11 3 18 21 25 0" stroke="#ffebaa" fill="none" strokeWidth="4"/>
    <ellipse cy="-8" rx="28" ry="11" fill="#fff1c9" stroke="#a1463a" strokeWidth="2.5"/>
    <path d="M-24-28-8-11M23-28 8-11" stroke="#996143" strokeWidth="5"/>
    <circle cx="-8" cy="-11" r="5" fill="#5283d3"/><circle cx="8" cy="-11" r="5" fill="#5283d3"/>
  </g>
}
function Air({level}:{level:number}){
  return <g>
    <path d="M27 65Q9 66 12 50Q14 38 27 39Q30 17 52 21Q70 5 84 28Q109 24 106 47Q116 65 95 65Z" fill="white" stroke="#509fc6" strokeWidth="2.5"/>
    <path d="M34 46Q39 40 44 46M55 46Q60 40 65 46" stroke="#394661" strokeWidth="3" strokeLinecap="round" fill="none"/>
    <ellipse cx="55" cy="54" rx="4" ry="3" fill="#6482ac"/>
    <g stroke="#5dacbc" strokeWidth="3.2" fill="none" strokeLinecap="round">
      <path d="M67 54H129C153 54 146 27 134 37M79 62H128Q141 62 140 72Q139 83 130 78"/>
    </g>
    {[0,1,2].map(i=><rect key={i} x={17+42*i} y="90" width="39" height="26" rx="6" fill={i<level?'#65bfb1':'#fff'} stroke={i<level?'#257d78':'#aac9d6'} strokeWidth="2"/>)}
    <path d={`M22 103H${8+42*level}`} stroke="#fff" strokeWidth="5" strokeLinecap="round"/>
    <circle cx={8+42*level} cy="103" r="5" fill="white"/>
  </g>
}
function Bird({level}:{level:number}){
  return <g>
    {[0,1,2].map(i=><g key={i} transform={`translate(0 ${120-i*37})`}>
      <path d="M12 0H148" stroke="#a7cce8" strokeWidth="3" strokeDasharray="6 5"/>
      <path d="M20 0H140" stroke={i===level-1?'#7c9d66':'none'} strokeWidth="5" strokeLinecap="round"/>
      <path d="M130 0Q129-12 145-12Q143 0 130 0Z" fill="#87c88b"/>
    </g>)}
    <g transform={`translate(80 ${101-(level-1)*37})`} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-8 6V18H-3M3 6V18H8" stroke="#aa692e" fill="none"/>
      <path d="M-14-5Q-18-23 1-21Q19-21 17 0Q11 21-12 10L-29-2Z" fill="#739def" stroke="#3e67ac"/>
      <path d="M-17-1Q-1-8 3 1Q-3 14-17-1Z" fill="#d2f0ff"/>
      <circle cx="8" cy="-12" r="2.8" fill="#203957"/>
      <path d="M17-11 29-7 17-3Z" fill="#ffc038" stroke="#c5822c"/>
      <path d="M33-8 39-8M31-15 36-19M31 0 36 4" fill="none" stroke="#4671bb"/>
    </g>
  </g>
}

const pairs = [[1,2],[3,1],[2,3],[1,3],[3,2],[2,1]]
const soundWords={
  strength:{title:'让鼓声圈一样大',names:['','轻','中等','稍响'],buttons:['轻一点','响一点'],differences:['大','小'],
    intro:'圈越大，声音越响。',ok:'两个鼓声圈一样大了。手张小一点，能表示哪种声音？'},
  length:{title:'调齐风声尾巴',names:['','一格长','两格长','三格长'],buttons:['短一点','长一点'],differences:['长','短'],
    intro:'风声每多留一会儿，就多一格。',ok:'尾巴一样长了！你能用两只手比画风声从开始到停下吗？'},
  pitch:{title:'把鸟声调到同高',names:['','低','中间','高'],buttons:['低一点','高一点'],differences:['高','低'],
    intro:'小鸟站得越高，表示声音越高。',ok:'小鸟一样高了。换一组，试着用手比出两种声音的高低。'},
}
const sounds={strength:Drum,length:Air,pitch:Bird}
function Compare({kind}:{kind:Measure}){
  const [round,advance]=useState(kind==='strength'?0:kind==='length'?1:4)
  const [target,start]=pairs[round]
  const [current,set]=useState(start)
  const [replay,tap]=useState({side:-1,count:0})
  const {play,silent,stop}=useSound()
  const text=soundWords[kind], Draw=sounds[kind], done=current===target
  const status=done?text.ok:text.intro+'右边比左边'+text.differences[Number(current<target)]+'，调调右边试试。'
  function next(){
    const n=(round+1)%pairs.length
    stop();advance(n);set(pairs[n][1]);tap({side:-1,count:0})
  }
  const audible=silent?'暂时听不到，照着图也能比。':'点喇叭轻声听，也能静音玩。'
  return <Play title={text.title} done={done} next={next} status={status}>
    <div className="ya-hear">
      {[target,current].map((v,i)=><button key={i} type="button" aria-label={`听${i?'右边':'左边'}，${text.names[v]}`}
        onClick={()=>{tap({side:i,count:replay.count+1});void play(kind,v)}}>
        <svg viewBox="0 0 160 136" aria-hidden><Draw level={v}/></svg>
        <span>{silent?<VolumeX size={17} aria-hidden/>:<Volume2 size={17} aria-hidden/>}{i?'听右边':'听左边'}</span>
        {replay.side===i&&<i className="ya-heard" key={replay.count} style={{animationDuration:duration(kind,v)+'s'}}/>}
      </button>)}
    </div>
    <div className="ya-keys">
      {text.buttons.map((word,i)=>{
        const Icon=kind==='pitch'?i?ArrowUp:ArrowDown:i?Plus:Minus
        return <button key={word} type="button" aria-label={'右边'+word} disabled={current===(i?3:1)}
          onClick={()=>{stop();set(current+(i?1:-1));tap({side:-1,count:0})}}>
          <Icon size={19} aria-hidden/>{word}
        </button>
      })}
    </div>
    <small className="ya-note" aria-live="polite">{audible}</small>
  </Play>
}
function Strength(){return <Compare kind="strength"/>}
function Length(){return <Compare kind="length"/>}
function Pitch(){return <Compare kind="pitch"/>}

const voices=[[0,1,0,1],[1,0,0,1],[0,0,1,1],[1,0,1,0]]
const toneNames=['圆滑的声音','带棱角的声音']
function WaveCard({voice}:{voice:number}){
  const curve=Array.from({length:201},(_,i)=>`${i?'L':'M'}${5+i*.5} ${(35-19*shape(i*5*Math.PI/200,voice)).toFixed(2)}`).join('')
  return <svg viewBox="0 0 110 70" aria-hidden>
    <path d="M4 35H106" stroke="#bdd0e7" strokeDasharray="4 4" strokeWidth="1.6"/>
    <path d={curve} fill="none" stroke={voice?'#ad581b':'#3766bf'} strokeWidth="3.9" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
}
function Timbre(){
  const [round,swap]=useState(0)
  const [shown,reveal]=useState<number[]>([])
  const [pairsFound,save]=useState<number[]>([])
  const [enabled,enable]=useState(false)
  const {play,stop,silent}=useSound()
  const deck=voices[round],done=pairsFound.length===4
  function flip(i:number){
    if(enabled)void play('tone',deck[i])
    if(pairsFound.includes(i))return
    if(shown.length===1&&shown[0]===i)return
    if(shown.length!==1){reveal([i]);return}
    if(deck[shown[0]]===deck[i]){
      save([...pairsFound,shown[0],i]);reveal([])
    }else reveal([...shown,i])
  }
  const status=done?'两对都找到了。声调一样高，声音的样子却有两种，这就是音色的不同。':
    shown.length===2?'这两张的弯不同。记住它们，点一张卡开始下一对。':
    shown.length===1?'你翻到了'+toneNames[deck[shown[0]]]+'。找一张弯得一样的卡。':
    pairsFound.length?'这对声音的样子一样。剩下两张呢？':'点开两张卡，给相同的声音找伙伴。静音时看波纹的形状。'
  return <Play title="翻卡找音色伙伴" status={status} done={done} next={()=>{stop();swap((round+1)%voices.length);reveal([]);save([])}}>
    <div className="ya-deck">
      {deck.map((v,i)=>{
        const match=pairsFound.includes(i),open=match||shown.includes(i)
        return <button key={i} type="button" aria-pressed={open} aria-label={`声音卡${i+1}，${open?toneNames[v]:'点一下翻开'}${match?'，已成对':''}`}
          className={match?'ya-matched':''} onClick={()=>flip(i)}>
          {open?<WaveCard voice={v}/>:<svg viewBox="0 0 110 70" aria-hidden>
            <g transform="translate(55 36)"><Cat/></g>
            <path d="M17 22Q10 33 17 45M93 22Q100 33 93 45M9 16Q-1 33 9 51M101 16Q111 33 101 51" fill="none" stroke="#5b85c7" strokeWidth="3" strokeLinecap="round"/>
          </svg>}
          {match&&<Check size={16} className="ya-mark" aria-hidden/>}
        </button>
      })}
    </div>
    <div className="ya-keys"><button type="button" aria-pressed={enabled&&!silent} onClick={()=>{stop();enable(!enabled)}}>
      {enabled&&!silent?<Volume2 size={18} aria-hidden/>:<VolumeX size={18} aria-hidden/>}
      {enabled&&!silent?'翻卡有声，点此静音':'翻卡静音，点此开轻声'}
    </button></div>
    {silent&&<small className="ya-note">播放不可用，可以继续看波纹。</small>}
  </Play>
}

const walks = [{index:1,shift:-2},{index:2,shift:1},{index:1,shift:2},{index:2,shift:-2}]
function Pulse(){
  const [round,change]=useState(0)
  const [offset,move]=useState(walks[0].shift)
  const [preview,see]=useState(0)
  const {index}=walks[round]
  const x=[42,128,214,300].map((v,i)=>v+(i===index?offset*17:0))
  const done=offset===0
  const status=done?'四个脚印之间都隔得一样久了。试着匀匀地点膝盖，和家人一起走四拍。':
    offset<0?'圈里的脚印挨前一个太近，等的时间短了。把它往后挪一挪。':
    '圈里的脚印离前一个太远，等的时间长了。把它往前挪一挪。'
  function slide(d:number){move(offset+d);see(0)}
  return <Play title="挪脚印，走稳四拍" status={status} done={done} next={()=>{
    const n=(round+1)%walks.length
    change(n);move(walks[n].shift);see(0)
  }}>
    <div className="ya-scenery ya-walk">
      <svg viewBox="0 0 342 136" role="img" aria-label={`从左到右四个脚印，第${index+1}个可移动。${done?'间隔一样':offset<0?'它早了':'它晚了'}`}>
        <path d="M0 115Q17 102 53 110T147 115T224 104T342 110V136H0Z" fill="#bee6c4"/>
        <path d="M20 97H322M313 91L322 97 313 103" stroke="#5882a1" strokeWidth="2" strokeLinecap="round" fill="none"/>
        {x.slice(0,3).map((v,i)=><g key={i} stroke="#5a8b91" strokeWidth="2" strokeLinecap="round" fill="none">
          <path d={`M${v+1} 28V21H${x[i+1]-1}V28`}/>
          <circle cx={(v+x[i+1])/2} cy="21" r="3" fill="#e3f4f9"/>
        </g>)}
        {preview>0&&[42,128,214,300].map(v=><path key={v} d={`M${v} 13V106`} stroke="#408483" strokeWidth="2" strokeDasharray="4 5"/>)}
        {x.map((v,i)=><g key={i} transform={`translate(${v} 61)`}>
          <circle cy="1" r={index===i?24:21} fill={index===i?'#fff2be':'#fff'} stroke={index===i?'#bc731b':'#adccde'} strokeWidth={index===i?3:1.5}/>
          <g fill={index===i?'#b06610':'#4277bd'} transform="rotate(68)">
            <ellipse cy="5" rx="11" ry="8"/>
            {[-1,0,1].map(j=><ellipse key={j} cx={j*10} cy={j?-6:-10} rx="3.7" ry="4.8"/>)}
          </g>
          <path d="M0 27V41" stroke="#5882a1" strokeWidth="2.5"/>
          {preview>0&&<circle className="ya-tap" key={preview} r="23" fill="#1a765f" style={{animationDelay:(v-42)*.009+'s'}}/>}
        </g>)}
        {done&&<><Sparkle x={16} y={34}/><Sparkle x={322} y={24}/></>}
      </svg>
    </div>
    <div className="ya-keys ya-role">
      <button type="button" disabled={offset<=-2} onClick={()=>slide(-1)}><ArrowLeft size={23} aria-hidden/>早一点</button>
      <button type="button" disabled={offset>=2} onClick={()=>slide(1)}><ArrowRight size={23} aria-hidden/>晚一点</button>
      <button type="button" onClick={()=>see(preview+1)}><Hand size={22} aria-hidden/>走一遍</button>
    </div>
    <small className="ya-note">{preview?'虚线隔得一样远，脚印都对齐了吗？':'从左往右，间隔越大，等得越久。'}</small>
  </Play>
}

export const activities={
  'arts-line':River,
  'arts-hue':Laundry,
  'arts-touch':Scarf,
  'arts-act':LittlePlay,
  'music-strength':Strength,
  'music-length':Length,
  'music-pitch':Pitch,
  'music-timbre':Timbre,
  'music-pulse':Pulse,
}
