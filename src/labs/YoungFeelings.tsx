import {useEffect, useRef, useState, type ReactNode} from 'react'
import {ArrowLeftRight, ArrowRight, CircleHelp, Eye, EyeOff, MessageCircle, Shuffle, Undo2, Volume2} from 'lucide-react'
import './youngFeelings.css'

type Mood = 'quiet' | 'happy' | 'down' | 'cross' | 'unsure'
type Pose = 'rest' | 'up' | 'clap' | 'lap' | 'ear' | 'hold'
type Friend = 'bear' | 'bunny'
type Sound = 'clap' | 'tap'
type Sky = 'sun' | 'moon'
const ink = '#513b41'
const poseNames = {rest:'手放好', up:'举手', clap:'拍手', lap:'拍膝盖', ear:'摸耳朵', hold:'抱球'}
const soundNames = {clap:'拍手', tap:'敲桌'}
const faceNames = {quiet:'还没说', happy:'开心', down:'难过', cross:'生气', unsure:'说不清'}
const friendNames = {bear:'小熊', bunny:'小兔'}

function Game({title, action, children, message}:{
  title: string, action?: ReactNode, children: ReactNode, message: string
}){
  return <div className="yfeel">
    <div className="yf-head"><strong>{title}</strong>{action}</div>
    {children}
    <div className="yf-voice" role="status" aria-atomic="true">
      <MessageCircle aria-hidden="true" size={19}/><span>{message}</span>
    </div>
  </div>
}

function Mini({children, big=false}:{children:ReactNode, big?:boolean}){
  return <svg aria-hidden="true" viewBox="-32 -32 64 64" className={big?'yf-big':'yf-mini'} fill="none"
    strokeLinecap="round" strokeLinejoin="round">{children}</svg>
}

function Meadow({label,children,dusk=false}:{label:string,children:ReactNode,dusk?:boolean}){
  return <div className={'yf-meadow'+(dusk?' yf-dusk':'')}>
    <svg role="img" aria-label={label} viewBox="0 0 312 153" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M0 32q9-2 13-11c8-19 31-13 34 2 11-4 20 2 23 9ZM232 27q6-9 14-6c5-17 29-20 35-1q15-4 21 7Z" fill="#fff" opacity=".89"/>
      {dusk&&<path d="M99 10v10m-5-5h10m92 9v9m-4.5-4.5h9m74 23v11m-5.5-5.5h11" stroke="#ffe887" strokeWidth="3"/>}
      <path d="M0 105Q39 81 98 104T200 102Q258 80 312 102V153H0Z" fill={dusk?'#88b8bd':'#b5e8d2'}/>
      <path d="M0 119Q80 103 175 115T312 116V153H0Z" fill={dusk?'#b6d7d5':'#daefd2'}/>
      <ellipse cx="156" cy="127" rx="136" ry="18" fill={dusk?'#e4e5db':'#fff0c9'}/>
      <path d="M10 132l-3-6m7 8 3-5m278-16 2-6m4 4 3-3" stroke="#72af87" strokeWidth="2.6"/>
      <g transform="translate(19 105)"><Bloom/></g>
      <g transform="translate(292 139) scale(.7)"><Bloom/></g>
      {children}
    </svg>
  </div>
}
function Bloom(){
  return <>
    <path d="M0-2v9Q-9 7-8 2q5-1 8 5" fill="#64b284" stroke="#43966e" strokeWidth="1.4"/>
    <g fill="#fffcf1"><circle cx="-4" cy="-4" r="4"/><circle cy="-8" r="4"/><circle cx="4" cy="-4" r="4"/><circle r="4"/></g>
    <circle cy="-4" r="3.5" fill="#f1a638"/>
  </>
}
function Ball(){
  return <g stroke="#a7443d" strokeWidth="1.7">
    <circle r="14" fill="#ff8062"/>
    <path d="M-13 5Q-2 1-7-12M13-5Q2-1 7 12" stroke="#fff5c5" strokeWidth="4"/>
  </g>
}

// The same hands move between a waiting pose, the listening game and the gesture cards.
function Pal({kind='bear', pose='rest', mood='quiet', nod=false, headOnly=false}:{
  kind?:Friend, pose?:Pose, mood?:Mood, nod?:boolean, headOnly?:boolean
}){
  const bunny = kind==='bunny'
  const fur=bunny?'#fff9ef':'#f3b46c'
  const edge=bunny?'#966c73':'#9f5935'
  const jumper=bunny?'#fa9c91':'#69abef'
  const seam=bunny?'#ae5557':'#3668a3'
  return <g strokeWidth="1.8" stroke={edge} fill={fur} strokeLinecap="round" strokeLinejoin="round">
    {!headOnly&&<>
      <ellipse cy="57" rx="33" ry="6" fill="#745333" opacity=".12" stroke="none"/>
      <rect x="-21" y="11" width="42" height="41" rx="16" fill={jumper} stroke={seam}/>
      <path d="M-10 19Q0 33 10 19" stroke="#fff9ec" strokeWidth="3" fill="none"/>
      <path d="M-8 33H8V39Q0 46-8 39Z" fill="#fffcdf" stroke={seam} strokeWidth="1.4"/>
      {[-1,1].map(s=><g key={s} transform={'scale('+s+' 1)'}>
        <ellipse cx="16" cy="48" rx="11" ry="10"/>
        <ellipse cx="17" cy="50" rx="5.5" ry="4" fill="#ffdec0" stroke="none"/>
      </g>)}
    </>}
    <g transform={nod?'translate(0 6) rotate(-8)':undefined}>
      {[-1,1].map(s=><g key={s} transform={'scale('+s+' 1)'}>
        <ellipse cx={bunny?12:19} cy={bunny?-25:-15} rx={bunny?7:10} ry={bunny?18:10}
          transform={bunny?'rotate(9 12 -25)':undefined}/>
        <ellipse cx={bunny?12:19} cy={bunny?-29:-15} rx={bunny?3:5} ry={bunny?9:5} fill={bunny?'#f6b2a4':'#df8857'} stroke="none"/>
      </g>)}
      <path d="M-26 2C-26-14-15-21 0-21S26-14 26 2C26 16 14 22 0 22S-26 16-26 2Z"/>
      {!bunny&&<path d="M-5-17q4-10 9-8l-1 6 6-3-1 6" fill={fur}/>}
      <ellipse cy="9" rx="13" ry="9.5" fill={bunny?'#fff2ef':'#fff1d0'} stroke="none"/>
      <g stroke={ink} strokeWidth="2.4" fill="none">
        {nod?<path d="M-15 4q4 3 8 0M7 4q4 3 8 0"/>:mood==='happy'?
          <path d="M-15 2q4-7 8 0M7 2q4-7 8 0"/>:
          <path d="M-11 0v2M11 0v2" strokeWidth="3.7"/>}
        {mood==='cross'&&<path d="m-16-8 9 4m14 0 9-4"/>}
        {mood==='down'&&<path d="M-15-5q4 0 7-4M8-9q3 4 7 4"/>}
        {mood==='unsure'&&<path d="M-14-6h6M8-8l6 2"/>}
        <ellipse cy="6" rx="3" ry="2.2" fill={bunny?'#e78078':ink} stroke="none"/>
        <path d={mood==='happy'?'M-5 10q5 11 10 0Z':mood==='down'||mood==='cross'?'M-4 13q4-5 8 0':mood==='unsure'?'M-3 12l6-1':'M-4 11q4 3 8 0'}
          fill={mood==='happy'?'#dc685b':'none'} strokeWidth="1.6"/>
        <path d="M-20 7h5M15 7h5" stroke="#e98779" strokeWidth="4.2"/>
      </g>
    </g>
    {!headOnly&&<>
      {pose==='hold'&&<g transform="translate(0 36)"><Ball/></g>}
      {[-1,1].map(s=>{
        const high=(pose==='up'||pose==='ear')&&s===1
        const [px,py]=high?(pose==='ear'?[23,-12]:[36,-5]):pose==='clap'?[6,30]:pose==='hold'?[14,36]:pose==='lap'?[22,46]:[24,37]
        const arm='M19 27Q'+(high?'33 26':pose==='clap'?'19 35':'24 32')+' '+px+' '+py
        return <g key={s} transform={'scale('+s+' 1)'}>
          <path d={arm} fill="none" strokeWidth="13"/>
          <path d={arm} fill="none" stroke={fur} strokeWidth="9.5"/>
          <circle cx={px} cy={py} r="6.5"/>
          <path d={'M'+(px-2)+' '+(py-1)+'v2m3-2v2'} strokeWidth="1.1"/>
          {pose==='lap'&&<path d="M31 43l6-4m-4 11h7" stroke="#b5641c" strokeWidth="2.8"/>}
        </g>
      })}
      {pose==='clap'&&<path d="M-7 22l-2-5M0 20v-6m7 8 2-5" fill="none" stroke="#b85817" strokeWidth="2.4"/>}
      {pose==='up'&&<path d="M31-18l-2-5m9 5 3-5m5 10 5-3" fill="none" stroke="#275eb1" strokeWidth="2.7"/>}
    </>}
  </g>
}

function Puppet({pose,kind='bear',mood,headOnly=false}:{pose?:Pose,kind?:Friend,mood?:Mood,headOnly?:boolean}){
  return <Mini big><g transform={headOnly?'scale(1.05)':'translate(0 -10) scale(.65)'}>
    <Pal pose={pose} kind={kind} mood={mood} headOnly={headOnly}/>
  </g></Mini>
}
function SunMoon({sky}:{sky:Sky}){
  return sky==='sun'?<g stroke="#bd701c" strokeWidth="2.3">
    {Array.from({length:8},(_,i)=><path key={i} d="M0-22v-6" transform={'rotate('+(i*45)+')'} strokeWidth="3.8"/>)}
    <circle r="17" fill="#ffcd4d"/><path d="M-6-3v3M6-3v3M-4 6q4 4 8 0" stroke="#663a26"/>
  </g>:<g strokeWidth="2.3">
    <path d="M4-23a24 24 0 1 0 20 34A21 21 0 0 1 4-23Z" fill="#ffe794" stroke="#927036"/>
    <path d="M-16-1q2 4 6 3m0 6q2 3 5 2" stroke="#553b43"/>
    <path d="m17-24 3 7 7 3-7 2-3 7-3-7-7-2 7-3Z" fill="#f7eaff" stroke="#8159bb"/>
  </g>
}


function SoundMark({sound}:{sound:Sound}){
  return <g stroke="#9e5536" strokeWidth="2.4">
    {sound==='clap'?<>
      {[-1,1].map(s=><g key={s} transform={'scale('+s+' 1)'}>
        <path d="M-24 17q-3-5 1-11l8-12q3-5 5 0l-2 6 4-12q2-6 6-1L-3 7q0 8-10 15Z" fill="#ffd098"/>
        <path d="m-25 14-3 6 12 8 5-6Z" fill="#74b4f4" stroke="#487fc0"/>
      </g>)}
      <path d="M0-20v-8m-10 11-6-7m26 7 6-7" stroke="#c2701e" strokeWidth="3.6"/>
    </>:<>
      <path d="M-21 13v14m42 0V13" strokeWidth="6"/>
      <rect x="-28" y="5" width="56" height="10" rx="3" fill="#f3ad63"/>
      <path d="M5-27h13v11q5 9 0 14H-2q-6 0-6-7v-7q4-4 13-3Z" fill="#ffd098"/>
      <path d="m-16-5-5-6m8-2-2-6m5 16-7 1" stroke="#bd701c" strokeWidth="3.6"/>
    </>}
  </g>
}

// Short non-musical cues are drawn locally. They run only on a press, and never use an input device.
function playCue(context:AudioContext, sound:Sound){
  const rate=context.sampleRate
  const wave=context.createBuffer(1,Math.ceil(rate*.2),rate)
  const samples=wave.getChannelData(0)
  let softNoise=0
  for(let i=0;i<samples.length;i++){
    const t=i/rate
    const noise=Math.random()*2-1
    softNoise=.77*softNoise+.23*noise
    if(sound==='clap'){
      const amplitude=Math.exp(-36*t)+(t>.012 ? .82*Math.exp(-40*(t-.012)) : 0)+(t>.026 ? .6*Math.exp(-45*(t-.026)) : 0)
      samples[i]=.21*(noise-softNoise)*amplitude
    }else{
      samples[i]=.24*Math.exp(-30*t)*(Math.sin(2*Math.PI*178*t)+.5*Math.sin(2*Math.PI*406*t))+.17*noise*Math.exp(-180*t)
    }
  }
  const hit=context.createBufferSource()
  hit.buffer=wave
  hit.connect(context.destination)
  hit.start()
}

const soundRounds:Sound[][]=[
  ['tap','clap','tap'],['clap','tap','clap'],['tap','tap','clap'],['clap','clap','tap'],
]
function Listen(){
  const soundBox=useRef<AudioContext|null>(null)
  const [round,changeRound]=useState(0)
  const [target,changeTarget]=useState<Sound>('clap')
  const [heard,remember]=useState<number[]>([])
  const [up,lift]=useState<number[]>([])
  const [pictures,show]=useState(false)
  const [quiet,setQuiet]=useState(false)
  const [last,focus]=useState(-1)
  const sounds=soundRounds[round]
  const matched=(i:number)=>up.includes(i)===(sounds[i]===target)
  const done=heard.length===sounds.length&&sounds.every((_,i)=>matched(i))
  useEffect(()=>()=>{void soundBox.current?.close().catch(()=>{})},[])
  function silent(){setQuiet(true);show(true)}
  function play(sound:Sound){
    if(quiet)return
    try{
      const ctx=soundBox.current??=new AudioContext()
      if(ctx.state==='running')playCue(ctx,sound)
      else void ctx.resume().then(()=>{if(ctx.state==='running')playCue(ctx,sound);else silent()}).catch(silent)
    }catch{silent()}
  }
  function start(){
    remember([]);lift([]);focus(-1)
  }
  const message=done?'小熊只在'+soundNames[target]+'时举手了！换你来发声音，请大人跟。':
    last<0?'约好听到'+soundNames[target]+'就举手。'+(pictures?'请大人照小图做一声，点小熊帮它举手。':'点喇叭听，再点下面的小熊举手或放下。'):
    !heard.includes(last)?'先点这只小熊上面的喇叭，听一听。':
    !matched(last)?'第'+(last+1)+'声，听着像'+soundNames[target]+'吗？点这只小熊能换动作。':
    heard.length<3?'第'+(last+1)+'声听过了。再听另一声，手可以举起来，也可以歇着。':
    '都听过了。还有小熊想再听一回，点喇叭比一比。'
  return <Game title="听到什么才举手？" message={message}
    action={<button type="button" disabled={quiet} aria-pressed={pictures} onClick={()=>show(!pictures)}>
      {pictures?<EyeOff size={17}/>:<Eye size={17}/>}{quiet?'看图玩':pictures?'藏起图':'看图'}</button>}>
    <div className="yf-row yf-rule" role="group" aria-label="先选要找的声音，再听一遍样音">
      {(['clap','tap'] as const).map(s=><button type="button" key={s} aria-pressed={s===target} onClick={()=>{
        if(s!==target){changeTarget(s);start()}
        play(s)
      }}><Mini><SoundMark sound={s}/></Mini>{soundNames[s]}</button>)}
    </div>
    <div className="yf-songboard">
      {sounds.map((s,i)=><div key={i} className={last===i?'yf-last':''}>
        <button type="button" className="yf-listen" onClick={()=>{
          play(s);focus(i);if(!heard.includes(i))remember([...heard,i])
        }} aria-label={'听第'+(i+1)+'声'+(pictures?'，'+soundNames[s]:'')+(heard.includes(i)?'，可再听':'')}>
          {pictures?<Mini><SoundMark sound={s}/></Mini>:<Volume2 aria-hidden="true" size={23}/>}
          <span>{i+1}</span>
        </button>
        <button type="button" aria-pressed={up.includes(i)} className="yf-actor" aria-label={'第'+(i+1)+'只小熊举手'} onClick={()=>{
          focus(i)
          lift(up.includes(i)?up.filter(j=>j!==i):[...up,i])
        }}>
          <Puppet pose={up.includes(i)?'up':'rest'}/>{up.includes(i)?'举着':'歇着'}
        </button>
      </div>)}
    </div>
    <div className="yf-row"><button type="button" onClick={()=>{start();changeRound((round+1)%soundRounds.length)}}><Shuffle size={17}/>换三声</button></div>
  </Game>
}

function Stop(){
  const [go,switchSign]=useState(true)
  const [pose,act]=useState<Pose>('rest')
  const [beat,setBeat]=useState(0)
  const [stage,advance]=useState(0)
  const [note,say]=useState('大人说“开”，你点一下拍膝盖。请大人随时翻牌说“关”。')
  function flip(){
    switchSign(!go)
    if(go&&stage===3)advance(1)
    say(go?'关。让小熊把手放好，等下一声“开”。':'开。现在可以轻拍一下膝盖啦。')
  }
  function tap(){
    if(!go){
      say('听到“关”了。把小手放好，我们一起等。')
      return
    }
    act('lap');setBeat(beat+1)
    if(stage>=2){
      advance(3)
      say('停过一会儿，又等到“开”才拍。换你来翻牌，大人跟着做。')
    }else{
      advance(1)
      say('啪嗒！还开着，可以再轻拍。让大人翻牌，你听口令。')
    }
  }
  function rest(){
    act('rest')
    if(go)say('手放好了。现在是“开”，想拍时可以轻拍一下。')
    else{
      if(stage===1)advance(2)
      say('双手歇一歇。等大人把牌翻回“开”，再轻轻拍。')
    }
  }
  return <Game title="跟小熊拍一拍，停一停" message={note}>
    <div className="yf-stage">
      <Meadow label={'口令是'+(go?'开':'关')+'，小熊'+poseNames[pose]}>
        <g transform="translate(102 55) scale(1.24)">
          <g key={beat} className={pose==='lap'?'yf-tock':''}><Pal pose={pose}/></g>
        </g>
        <path d="M224 0v81" stroke="#7995b0" strokeWidth="3"/>
        <ellipse cx="224" cy="124" rx="37" ry="4" fill="#936032" opacity=".16"/>
      </Meadow>
      <button type="button" className={'yf-cue'+(go?'':' yf-halt')} onClick={flip}
        aria-label={'现在是'+(go?'开，翻到关':'关，翻到开')}>
        <b>{go?'开':'关'}</b><span><ArrowLeftRight aria-hidden="true" size={15}/>翻牌</span>
      </button>
    </div>
    <div className="yf-row">
      <button type="button" onClick={tap}><Puppet pose="lap"/>轻拍膝盖</button>
      <button type="button" onClick={rest}><Puppet pose="rest"/>手放好</button>
    </div>
  </Game>
}

function SwitchRules(){
  const [flip,reverse]=useState(false)
  const [sky,setSky]=useState<Sky>('sun')
  const [pose,move]=useState<Pose>('rest')
  const [tried,attempt]=useState(false)
  const [previous,setPrevious]=useState(false)
  const expected=(symbol:Sky):Pose=>(symbol==='sun')!==flip?'up':'rest'
  const name=sky==='sun'?'太阳':'月亮'
  const match=tried&&pose===expected(sky)
  const message=!tried?
    (previous?'规矩换了，同一张'+name+'卡，这次小熊的手要去哪儿？':'先指指'+name+'旁边的小熊，再让草地上的小熊跟着做。'):
    match?'这回'+name+'配“'+poseNames[pose]+'”。可以换一张图，或把规矩倒过来试。':
    '看看现在的'+name+'卡。旁边的小熊把手放在哪里？慢慢换个动作。'
  return <Game title="太阳月亮换规矩" message={message}
    action={<button type="button" onClick={()=>{reverse(!flip);attempt(false);setPrevious(true)}}><ArrowLeftRight size={16}/>换规矩</button>}>
    <div className="yf-row yf-pairs" role="group" aria-label="看看现在的规矩，点一张图当口令">
      {(['sun','moon'] as const).map(s=><button key={s} type="button" aria-pressed={s===sky}
        aria-label={(s==='sun'?'太阳':'月亮')+'配'+poseNames[expected(s)]+'，点这张做口令'}
        onClick={()=>{setSky(s);attempt(false);setPrevious(false)}}>
        <Mini><SunMoon sky={s}/></Mini><ArrowRight size={15}/><Puppet pose={expected(s)}/>
      </button>)}
    </div>
    <Meadow dusk={sky==='moon'} label={'现在看到'+name+'，小熊'+poseNames[pose]}>
      <g transform="translate(86 56) scale(1.33)"><SunMoon sky={sky}/></g>
      <g transform="translate(206 56) scale(1.26)"><Pal pose={pose} mood={match?'happy':'quiet'}/></g>
    </Meadow>
    <div className="yf-row">{(['up','rest'] as const).map(p=>
      <button key={p} type="button" onClick={()=>{move(p);attempt(true)}}><Puppet pose={p}/>{poseNames[p]}</button>
    )}</div>
  </Game>
}


const errands:Pose[][]=[['ear'],['ear','clap'],['up','ear'],['clap','up'],['ear','up']]
function Hold(){
  const [round,choose]=useState(0)
  const [show,peek]=useState(true)
  const [placed,put]=useState<Pose[]>([])
  const goal=errands[round]
  const words=goal.length===1?'先试一个动作，'+poseNames[goal[0]]+'。':'先'+poseNames[goal[0]]+'，再'+poseNames[goal[1]]+'。'
  const full=placed.length===goal.length
  const same=full&&placed.every((p,i)=>p===goal[i])
  const message=same?
    '小熊照着做完了。你也可以边说边比划，换你给大人下口令。':
    full?(placed[0]===goal[0]?'第一步一样了。看看第二步，可以退一步再来。':'看看第一张动作卡。可以退一步，也可以请大人再念一次。'):
    show?'请大人念口令。听完可以先用手比一比，再把口令藏起来。':
    placed.length?'第一张放好了，接下来做什么？忘了可以再看口令。':'点动作卡，让小熊照顺序做。想再听一次，就请大人再念。'
  return <Game title={goal.length===1?'听完再做':'记住两个小动作'} message={message}
    action={<button type="button" onClick={()=>{choose((round+1)%errands.length);peek(true);put([])}}>
      <Shuffle size={16}/>{goal.length===1?'试两步':'换口令'}</button>}>
    <div className="yf-order">
      <div className="yf-sentence">{show||full?words:'口令藏好了'}</div>
      <div className="yf-line">
        <span>口令</span>
        {goal.map((p,i)=><div key={i} className="yf-square" aria-label={show||full?poseNames[p]:'口令已藏好'}>
          {show||full?<Puppet pose={p}/>:<CircleHelp size={26}/>}
        </div>)}
      </div>
      <div className="yf-line">
        <span>我排的</span>
        {goal.map((_,i)=><div key={i} className={'yf-square'+(placed[i]?' yf-placed':'')} aria-label={placed[i]?poseNames[placed[i]]:'第'+(i+1)+'步待放'}>
          {placed[i]?<Puppet pose={placed[i]}/>:i+1}
        </div>)}
      </div>
      <div className="yf-row">
        <button type="button" onClick={()=>peek(!show)} disabled={full}>
          {show||full?<EyeOff size={16}/>:<Eye size={16}/>}{show||full?'藏口令':'看口令'}
        </button>
        <button type="button" disabled={!placed.length} onClick={()=>{put(placed.slice(0,-1));peek(false)}}><Undo2 size={16}/>退一步</button>
      </div>
    </div>
    <div className="yf-row yf-choose">
      {(['ear','clap','up'] as const).map(p=><button key={p} type="button" disabled={full} onClick={()=>{
        if(!full){put([...placed,p]);peek(false)}
      }}><Puppet pose={p}/>{poseNames[p]}</button>)}
    </div>
  </Game>
}

function BlockBridge({fallen}:{fallen:boolean}){
  return <g strokeWidth="1.8">
    <ellipse cy="22" rx="41" ry="6" fill="#936333" stroke="none" opacity=".13"/>
    <rect x="-27" y="-6" width="17" height="27" rx="3" fill="#7ac5ed" stroke="#3d75b3"
      transform={fallen?'translate(-3 0) rotate(-77 -19 11)':undefined}/>
    <rect x="10" y="-6" width="17" height="27" rx="3" fill="#fbbf53" stroke="#bd722a"
      transform={fallen?'translate(6 1) rotate(60 19 10)':undefined}/>
    <rect x="-33" y="-17" width="66" height="12" rx="3" fill="#ff8970" stroke="#ad493f"
      transform={fallen?'translate(2 8) rotate(18 0 -10)':undefined}/>
    {!fallen&&<path d="M-15-18 0-35 15-18Z" fill="#68c9ad" stroke="#348673"/>}
    {fallen&&<>
      <path d="m-5 22 10-18 10 18Z" fill="#68c9ad" stroke="#348673"/>
      <path d="m-30-19-3-6m14 3 2-7M24-13l5-8" stroke="#b36118" strokeWidth="3"/>
    </>}
  </g>
}
function Kite({flying}:{flying:boolean}){
  return <g strokeWidth="1.8">
    <path d={flying?'M0-10Q24 14-4 34T-8 64':'M-4 10Q22 10 27 22'} stroke="#66556b"/>
    <g transform={flying?'translate(0 -17) rotate(14)':'translate(-6 12) rotate(56) scale(.85)'}>
      <path d="M0-21 20-5 0 22-20-5Z" fill="#ffce62" stroke="#ac602b"/>
      <path d="M0-21 20-5H0ZM0 22-20-5H0Z" fill="#ef7866" stroke="#bc5141"/>
      <path d="M-20-5h40M0-21v43" stroke="#a5592c"/>
    </g>
    {flying&&<path d="M-12 22l16 9v-11l-16 13Z" fill="#67b5ef" stroke="#396fa7"/>}
  </g>
}

function Feeling(){
  const [kite,story]=useState(false)
  const [event,happen]=useState(false)
  const [speaker,pick]=useState<Friend>('bear')
  const [feelings,express]=useState<Record<Friend,Mood>>({bear:'quiet',bunny:'quiet'})
  const both=feelings.bear!=='quiet'&&feelings.bunny!=='quiet'
  const words=kite?'风筝飞起来了':'积木桥倒了'
  const message=!event?'点中间的'+(kite?'风筝，放它飞起来。':'桥，看看倒下时会怎样。'):
    both?(feelings.bear===feelings.bunny?'这次两个朋友说得一样。':'同一件事，两个人可以有不同感受。')+'想说说原因吗？也可以先不说。':
    feelings[speaker]==='quiet'?words+'。请替'+friendNames[speaker]+'挑个感觉词，哪一种都可以。':
    friendNames[speaker]+'说“'+(feelings[speaker]==='unsure'?'我还说不清。':'我有点'+faceNames[feelings[speaker]]+'。')+'”再点另一位，听听它。'
  function prepare(newStory:boolean){
    story(newStory);happen(false);pick('bear');express({bear:'quiet',bunny:'quiet'})
  }
  return <Game title="两位朋友的心情" message={message}
    action={<button type="button" onClick={()=>prepare(!kite)}><Shuffle size={16}/>{kite?'玩积木':'玩风筝'}</button>}>
    <div className="yf-story">
      {(['bear','bunny'] as const).map(f=><button key={f} type="button"
        className="yf-person" aria-pressed={speaker===f} onClick={()=>pick(f)}>
        <span>{friendNames[f]}</span>
        <svg aria-hidden="true" viewBox="-41 -45 82 108"><Pal kind={f} mood={feelings[f]}/></svg>
        <b>{feelings[f]==='quiet'?'…':faceNames[feelings[f]]}</b>
      </button>)}
      <button type="button" className="yf-toy" onClick={()=>{if(event)prepare(kite);else happen(true)}}>
        <svg viewBox="-44 -46 88 112" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {kite?<Kite flying={event}/>:<g transform="translate(0 32)"><BlockBridge fallen={event}/></g>}
        </svg>
        <span>{kite?(event?'收回来':'放风筝'):(event?'再搭桥':'桥倒啦')}</span>
      </button>
    </div>
    <div className="yf-row yf-feels" role="group" aria-label={'替'+friendNames[speaker]+'选感受'}>
      {(['happy','down','cross','unsure'] as const).map(m=>
        <button type="button" key={m} disabled={!event} aria-pressed={feelings[speaker]===m}
          onClick={()=>express({...feelings,[speaker]:m})}>
          {m==='unsure'?<Mini big><CircleHelp x={-24} y={-24} width={48} height={48} strokeWidth={1.7} color="#654d98"/></Mini>:
            <Puppet mood={m} headOnly/>}
          {faceNames[m]}
        </button>)}
    </div>
  </Game>
}

const answers=[
  {reply:'我想先看看你玩。', response:'solo', note:'小兔自己滚了一会儿，小熊在旁边看。'},
  {reply:'我们一起滚球吧！', response:'pair', note:'你滚给我，我滚给你。还想玩，就再点一次。'},
  {reply:'我还不想说，想自己坐会儿。', response:'wait', note:'小兔留出一点空间。小熊想说时，再听它说。'},
] as const
type ReplyMove = typeof answers[number]['response']

function Ask(){
  const [round,story]=useState(0)
  const [asked,ask]=useState(false)
  const [waited,wait]=useState(false)
  const [turns,move]=useState(0)
  const [retry,remind]=useState(false)
  const {reply,response,note}=answers[round]
  const rest=turns>0&&response==='wait'
  const ballX=response==='pair'?(turns%2?92:215):(turns%2?168:252)
  const ballOut=asked&&response!=='wait'
  const message=!asked?(waited?'小兔安静坐着。看见小熊低头，我们还不知道它在想什么。':'先说说小熊在做什么。小兔可以轻声问，也可以先等等。'):
    retry?'先停一下，听听小熊刚才怎么说。它想玩、想看，还是想自己坐会儿？':
    turns?note:'小熊说“'+reply+'”你想让小兔怎么陪它？'
  function respond(action:ReplyMove){
    if(action===response){move(turns+1);remind(false)}
    else remind(true)
  }
  return <Game title="小熊抱着球，低下了头" message={message}
    action={<button type="button" onClick={()=>{
      story((round+1)%answers.length);ask(false);wait(false);move(0);remind(false)
    }}><Shuffle size={16}/>换个故事</button>}>
    <div className="yf-dialog">{asked?'小熊说“'+reply+'”':waited?'小兔在旁边等一等。':'小兔想知道小熊的想法。'}</div>
    <Meadow label={ballOut?'小熊放下球，小兔在另一边。'+(turns?note:reply):
      rest?'小兔退远些，让抱着球的小熊自己坐一会儿。':'小熊抱着球坐着，小兔在旁边。'}>
      <g transform="translate(77 67)"><Pal pose={ballOut?'rest':'hold'} nod={!asked||rest}/></g>
      <g style={{transform:'translate('+(rest?264:waited&&!asked?197:234)+'px,67px)'}} className="yf-glide">
        <Pal kind="bunny" mood={ballOut&&turns?'happy':'quiet'}/>
      </g>
      {ballOut&&<g className="yf-glide" style={{transform:'translate('+ballX+'px,123px)'}}>
        <ellipse cy="13" rx="16" ry="4" fill="#ad7f43" opacity=".18"/>
        <Ball/>
      </g>}
    </Meadow>
    {!asked?<div className="yf-row">
      <button type="button" onClick={()=>ask(true)}><MessageCircle size={18}/>想说说吗？</button>
      <button type="button" onClick={()=>wait(true)} aria-pressed={waited}>等一等</button>
    </div>:<div className="yf-row yf-choose">
      <button type="button" onClick={()=>respond('pair')}>
        <Mini><g transform="translate(-14 6)"><Ball/></g><path d="M4 6h22m-8-9 9 9-9 9" stroke="#3157b2" strokeWidth="4"/></Mini>一起滚
      </button>
      <button type="button" onClick={()=>respond('solo')}>
        <Mini><g transform="translate(-7 0) scale(.54)"><Pal kind="bunny"/></g><g transform="translate(17 18) scale(.8)"><Ball/></g></Mini>自己玩
      </button>
      <button type="button" onClick={()=>respond('wait')}>
        <Mini><path d="M-12 2h-16l7-7m-7 7 7 7M12 2h16l-7-7m7 7-7 7" stroke="#3157b2" strokeWidth="3.5"/></Mini>留空间
      </button>
    </div>}
  </Game>
}

type Picture = '鱼' | '船' | '花' | '树'
const facePairs:Picture[][]=[['鱼','船'],['花','树']]
function PictureMark({picture}:{picture:Picture}){
  switch(picture){
    case '鱼':return <g stroke="#35659f" strokeWidth="2.4">
      <path d="M-25-13-9-4Q5-23 26 0 5 23-9 4L-25 13Z" fill="#76c8f4"/>
      <path d="M6-11Q0 0 6 11"/><circle cx="14" cy="-2" r="2.5" fill="#294878" stroke="none"/>
    </g>
    case '船':return <g strokeWidth="2.4">
      <path d="M-25 8H25L15 22H-14Z" fill="#f6a351" stroke="#aa5625"/>
      <path d="M-2 4V-24L20 4Z" fill="#ff877a" stroke="#a4474a"/>
      <path d="M-8-13-21 4H-8Z" fill="#b2dcff" stroke="#3673b7"/>
    </g>
    case '花':return <g>
      <path d="M0-6v28Q-17 21-17 11q10-1 17 11" stroke="#267654" strokeWidth="2.3" fill="#67c493"/>
      <g fill="#ed6b82">
        <circle cx="-11" cy="-7" r="9"/><circle cx="0" cy="-16" r="9"/><circle cx="11" cy="-7" r="9"/><circle cy="1" r="9"/>
      </g>
      <circle cy="-7" r="7" fill="#ffda65" stroke="#b56833" strokeWidth="1.7"/>
    </g>
    case '树':return <g strokeWidth="2.4">
      <path d="M-5 0H5V24H-5Z" fill="#dda571" stroke="#985f36"/>
      <path d="M-15 11Q-31 3-18-11Q-17-26 0-26T18-11Q31 3 15 11Z" fill="#6abf95" stroke="#267654"/>
    </g>
  }
}
function View(){
  const [round,change]=useState(0)
  const [swap,switchSeats]=useState(false)
  const [peek,look]=useState<Friend>('bunny')
  const pair=facePairs[round]
  const me=swap?1:0
  const place=peek==='bunny'?me:1-me
  const seen=pair[place]
  const message=(peek==='bunny'?'你是小兔，你看见了':'小熊这边看见了')+seen+'。'+
    (swap?'座位换了，卡片没转。和刚才看到的一样吗？':'先猜猜对面能看到什么，再点另一位朋友看。')
  return <Game title="你是小兔，坐在卡片前" message={message}
    action={<button type="button" onClick={()=>{change(1-round);switchSeats(false);look('bunny')}}><Shuffle size={16}/>换卡片</button>}>
    <Meadow label={(swap?'左边小熊、右边小兔':'左边小兔、右边小熊')+'，中间卡片立着。'+friendNames[peek]+'看到'+seen}>
      <ellipse cx="156" cy="132" rx="27" ry="4" fill="#ad7648" opacity=".15"/>
      <rect x="150" y="27" width="12" height="100" rx="4" fill="#ffebbd" stroke="#9b724e" strokeWidth="2"/>
      <path d="M149 33v86" stroke="#4774c3" strokeWidth="4"/>
      <path d="M163 33v86" stroke="#d66142" strokeWidth="4"/>
      <rect x="136" y="121" width="40" height="11" rx="4" fill="#e7ab68" stroke="#955e37" strokeWidth="2"/>
      {(['bunny','bear'] as const).map(f=>{
        const idx=f==='bunny'?me:1-me
        const x=idx?246:66
        return <g key={f} className="yf-glide" style={{transform:'translate('+x+'px,86px)'}}>
          <g transform="scale(.78)"><Pal kind={f}/></g>
        </g>
      })}
      {[0,1].map(i=><g key={i} transform={'translate('+(i?204:108)+' 33)'}>
        <path d={i?'M19 51H-33':'M-19 51H33'} stroke={place===i?'#3159b5':'#889caa'} strokeWidth="2.4" strokeDasharray="3 5"/>
        <path d={i?'M3 21 20 34 17 13':'M-3 21-20 34-17 13'} fill="white" stroke={place===i?'#4673bc':'#a0b5c7'} strokeWidth="1.7"/>
        <circle r="25" stroke={place===i?'#4673bc':'#a0b5c7'} strokeWidth="1.7" fill="white"/>
        {place===i?<g transform="scale(.79)"><PictureMark picture={seen}/></g>:
          <path d="M-7-5c1-12 18-11 14 0Q5 0 0 3v2M0 12v1" stroke="#6d8caf" strokeWidth="3.7"/>}
      </g>)}
    </Meadow>
    <div className="yf-row yf-seats">
      {([0,'swap',1] as const).map(i=>{
        if(i==='swap')return <button key={i} type="button" className="yf-swap" onClick={()=>switchSeats(!swap)}><ArrowLeftRight size={18}/>换座位</button>
        const who=i===me?'bunny':'bear'
        return <button key={who} type="button" aria-pressed={peek===who} onClick={()=>look(who)}>
          <Puppet kind={who}/>{who==='bunny'?'我看':'小熊看'}
        </button>
      })}
    </div>
  </Game>
}

export const activities={
  'psychology-listen':Listen,
  'psychology-stop':Stop,
  'psychology-switch':SwitchRules,
  'psychology-hold':Hold,
  'psychology-feeling':Feeling,
  'psychology-ask':Ask,
  'psychology-view':View,
}
