import {useState, type ComponentType, type ReactNode} from 'react'
import {
  ArrowLeft, ArrowRight, ArrowRightLeft, CalendarDays, Check, ChevronLeft, ChevronRight,
  CircleAlert, Droplets, Footprints, GlassWater, HandHelping, Info, MapPin, MessageCircle, Paintbrush,
  Pencil, ScanSearch, Send, Shuffle, Sticker, Wrench,
} from 'lucide-react'
import './juniorCivics.css'

type Round={round:number}
function Lesson({title,change,Task,total=2}:{title:string;change:string;Task:ComponentType<Round>;total?:number}){
  const [round,update]=useState(0)
  return <div className="jc-lab">
    <div className="jc-head"><strong>{title}</strong>
      <button type="button" onClick={()=>update((round+1)%total)}><Shuffle aria-hidden/>{change}</button>
    </div>
    <Task key={round} round={round}/>
  </div>
}
function Note({done=false,children}:{done?:boolean;children:ReactNode}){
  const Icon=done?Check:Info
  return <div className={'jc-note'+(done?' jc-ok':'')} role="status" aria-atomic="true">
    <Icon size={18} aria-hidden/><span>{children}</span>
  </div>
}

function Scene({children,label,room=false}:{children:ReactNode;label:string;room?:boolean}){
  return <svg viewBox="0 0 360 156" strokeLinejoin="round" strokeLinecap="round" className="jc-scene" role="img" aria-label={label}>
    {room?<g>
      <rect width="360" height="156" fill="#e2f2fc"/>
      <path d="M0 90H360V156H0Z" fill="#ffeccc"/>
      <path d="M0 90H360" stroke="#fff" strokeWidth="7"/>
      <path d="M0 137H360M33 156L70 94M118 156L131 94M242 156L229 94M327 156L290 94" stroke="#f2d8b7" strokeWidth="1.5"/>
      <rect x="13" y="9" width="85" height="64" rx="5" fill="#b7e4ff" stroke="#fff" strokeWidth="6"/>
      <path d="M22 31Q22 25 31 25Q38 14 53 24Q70 20 74 31Z" fill="#fff"/>
      <path d="M55 12V70M15 42H94" stroke="#fff" strokeWidth="4"/>
    </g>:<g>
      <rect width="360" height="156" fill="#dff2ff"/>
      <circle cx="310" cy="33" r="17" fill="#ffd274"/>
      <path d="M0 28Q6 19 18 20Q32 1 47 22Q63 16 70 28ZM210 29Q212 19 223 20Q235 6 250 21Q265 17 272 29Z" fill="#fff"/>
      <path d="M0 98Q86 50 176 93Q258 54 360 85V156H0Z" fill="#b3e1c5"/>
      <path d="M0 104Q79 95 167 112Q279 125 360 97V156H0Z" fill="#ffebbb"/>
      {[12,131,213,337].map((dx,i)=><path key={dx} d="M-4 -6L0 0L6 -8" transform={'translate('+dx+' '+(91+i%2*10)+')'} fill="none" stroke="#65ad87" strokeWidth="3"/>)}
    </g>}
    {children}
  </svg>
}

// Feet share the local origin so both pupils can cross a scene without changing size.
type Person='lan'|'hai'|'adult'
function Kid({who,x,y=137,size=1,wave=false}:{who:Person;x:number;y?:number;size?:number;wave?:boolean}){
  const shirt={lan:'#6199ea',hai:'#ff9370',adult:'#41aa94'}[who]
  const hair=who==='hai'?'#6c4035':'#40394f'
  const skin=who==='lan'?'#ffddbd':'#ffd1a7'
  return <g className="jc-shift" style={{transform:'translate('+x+'px,'+y+'px)'}}>
    <g transform={'scale('+size+')'} stroke="#43415b" strokeWidth="1.6">
      <ellipse cy="1" rx="28" ry="5" fill="#524c5a" opacity=".14" stroke="none"/>
      {[-1,1].map(side=><g key={side} transform={'scale('+side+' 1)'}>
        <path d="M3 -23H14L13 -3H4Z" fill="#4b6599"/>
        <path d="M4 -7H14Q23 -6 20 0H4Z" fill="#fff9ed"/>
        <path d={wave&&side===1?'M15 -40L29 -56':'M15 -41L23 -24'} stroke={skin} strokeWidth="10"/>
        <path d={wave&&side===1?'M13 -40L22 -47':'M13 -41L18 -32'} stroke={shirt} strokeWidth="13"/>
        <circle cx={wave&&side===1?30:23} cy={wave&&side===1?-57:-23} r="5.4" fill={skin} stroke="#be815d" strokeWidth="1.3"/>
        {who==='lan'&&<circle cx="23" cy="-83" r="10" fill={hair}/>}
        <circle cx="25" cy="-64" r="6.1" fill={skin} stroke="#be815d"/>
      </g>)}
      <path d="M-14 -47Q-17 -32 -17 -17H17Q17 -32 14 -47Z" fill={shirt}/>
      <path d="M-9 -43L0 -35L9 -43" fill="#fff" stroke="white" strokeWidth="4"/>
      <path d="M-12 -9H-4M4 -9H12" stroke="#fff" strokeWidth="2"/>
      <rect x="-26" y="-90" width="52" height="47" rx="21" fill={skin} stroke="#ae704d"/>
      <path d={who==='hai'?'M-27 -65Q-35 -99 -6 -95Q18 -104 27 -81L31 -71L20 -74L15 -81Q5 -72 -9 -75L-5 -83Q-18 -69 -27 -65Z':
        'M-27 -65Q-35 -93 -8 -95Q29 -100 27 -65Q15 -77 7 -81L5 -75L-14 -76L-12 -82Q-25 -75 -27 -65Z'} fill={hair} stroke={hair}/>
      {[-1,1].map(side=><g key={side} stroke="none">
        <ellipse cx={side*10} cy="-65" rx="2.6" ry="3.4" fill="#363145"/>
        <ellipse cx={side*17} cy="-58" rx="5" ry="2.8" fill="#f49885"/>
        {who==='adult'&&<circle cx={side*11} cy="-65" r="8.4" fill="none" stroke="#3d5568" strokeWidth="1.8"/>}
      </g>)}
      {who==='adult'&&<path d="M-3 -66H3"/>}
      <path d="M-5 -57Q0 -51 5 -57" fill="none" stroke="#8a433c" strokeWidth="2"/>
    </g>
  </g>
}

function Ball(){
  return <g stroke="#b4602f" strokeWidth="2" fill="#ffbb59">
    <circle r="23"/><path d="M0 -23V23M-23 0H23M-15 -17Q-3 0 -15 17M15 -17Q3 0 15 17" fill="none"/>
  </g>
}
function Book(){
  return <g stroke="#395a89" strokeWidth="1.9">
    <rect x="-20" y="-24" width="40" height="47" rx="4" fill="#fffdf6"/>
    <rect x="-20" y="-24" width="40" height="40" rx="4" fill="#5a9ce8"/>
    <path d="M-13 -23V16" stroke="#a4d3ff" strokeWidth="3"/>
    <path d="M2 -16L5 -8L13 -7L7 -1L8 6L2 2L-5 6L-4 -1L-10 -7L-2 -8Z" fill="#ffe58a" stroke="none"/>
    <path d="M-14 20H15" stroke="#a9b3c6" strokeWidth="1.1"/>
  </g>
}

function PledgeTask({round}:Round){
  const [told,tell]=useState(false)
  const [when,pickDay]=useState<number>()
  const [who,pickPerson]=useState<number>()
  const [agreed,agree]=useState(false)
  const [returned,deliver]=useState(false)
  const [notice,say]=useState('')
  const days=round?['周三','周四']:['周一','周二']
  const item=round?'篮球':'图书'
  const helper=round?'家长这两天都没空。':'家长'+days[0]+'能帮忙。'
  const reply=round?'“周四放学前还我就行。”':'“周一下午读书会要用。”'
  const ready=when!==undefined&&who!==undefined
  function alter(day:boolean,i:number){
    if(day)pickDay(i)
    else pickPerson(i)
    agree(false);say('')
  }
  function arrange(){
    if(!told){say('先请大人转告同桌，听听他什么时候要用。');return}
    if(!ready){say('把“哪天还”和“谁来还”各填一项，再一起商量。');return}
    if(!who&&!when){say('那天你要请假，怎么把东西交到同桌手里呢？改一处安排。');return}
    if(who&&round){say('家长这两天都没空。把归还交给能到校的人吧。');return}
    if(when&&!round){say('周一下午就要读这本书。再晚一天，同桌还能带去读书会吗？');return}
    agree(true);say('')
  }
  const plan=days[when??0]+'由'+(who?'家长':'我')+'还'+item
  return <>
    <p>说好{days[0]}还{item}，可你那天要请假，{days[1]}才回校。{helper}</p>
    <Scene label={returned?'同桌收到了'+item:item+'还没交还。'+(told?'同桌说'+reply:'先说明情况。')} room>
      <Kid who="lan" x={agreed&&who?39:53} y={135} wave={told&&!agreed}/>
      <Kid who="hai" x={310} y={135} wave={told}/>
      {agreed&&who===1&&<Kid who="adult" x={105} y={136} size={1.02}/>}
      <g stroke="#6385b6" strokeWidth="1.6" transform="translate(16 0)">
        <rect x="128" y="11" width="107" height="66" rx="8" fill="#fff"/>
        <path d="M128 32V19Q128 11 136 11H227Q235 11 235 19V32Z" fill={agreed?'#48af8c':'#5997de'}/>
        <path d="M149 8V19M216 8V19" strokeWidth="5"/>
        <text x="181" y="64" fontSize="25" textAnchor="middle" fontWeight="bold" fill="#304c77" stroke="none">{days[when??0]}</text>
      </g>
      <g className="jc-shift" style={{transform:'translate('+(returned?283:agreed&&who?131:77)+'px,112px) scale(.76)'}}>{round?<Ball/>:<Book/>}</g>
      {agreed&&!returned&&<path d="M190 111H249L236 98M249 111L236 124" stroke="#378f7d" strokeWidth="5" fill="none"/>}
      {returned&&<path d="M156 111L175 127L205 96" stroke="#248c6b" strokeWidth="8" fill="none"/>}
    </Scene>
    {told?<div className="jc-phase">同桌说{reply}</div>:<button type="button" onClick={()=>{tell(true);say('')}}><MessageCircle aria-hidden/>请大人转告同桌</button>}
    <div className="jc-split">
      <div className="jc-choice" role="group" aria-label="哪天还">
        {days.map((d,i)=><button type="button" key={d} disabled={returned} aria-pressed={when===i} onClick={()=>alter(true,i)}><CalendarDays aria-hidden/>{d}</button>)}
      </div>
      <div className="jc-choice" role="group" aria-label="谁来还">
        {['我自己','请家长'].map((s,i)=><button type="button" key={s} disabled={returned} aria-pressed={who===i} onClick={()=>alter(false,i)}>{s}</button>)}
      </div>
    </div>
    <button type="button" className="jc-go" disabled={returned} onClick={()=>agreed?deliver(true):arrange()}>
      <HandHelping aria-hidden/>{returned?'已交还':agreed?'照约定交还':'一起商量'}
    </button>
    <Note done={returned}>{notice||(returned?plan+'，同桌按时收到了。条件变了，先商量，再做到。':
      agreed?'同桌和家长都同意了。现在照新约定把'+item+'交还吧。':
      ready?'你打算'+plan+'。听听同桌的需要，商量能不能办到。':
      told?'选个同桌来得及用、送的人也有空的办法。':'在这张模拟约定卡上，先说明变化，再选日期和归还的人。')}</Note>
  </>
}
function Pledge(){return <Lesson title="借来的要归还" change="换件物品" Task={PledgeTask}/>}

function Broken({bench}:{bench:boolean}){
  return bench?<g stroke="#8f5837" strokeWidth="2">
    <rect x="23" y="62" width="87" height="13" rx="4" fill="#dd9555"/>
    <path d="M31 55V122M101 55V101L97 104M93 111L85 123" fill="none" stroke="#60798e" strokeWidth="7"/>
    <rect x="17" y="86" width="100" height="12" rx="3" fill="#efa964"/>
    <rect x="23" y="64" width="87" height="13" rx="3" fill="#efa964"/>
    <path d="M91 100L87 107H99L93 116" stroke="#bb4d29" strokeWidth="3" fill="none"/>
  </g>:<g fill="none">
    <path d="M16 126L36 45H104L125 126" stroke="#5677a4" strokeWidth="7"/>
    <path d="M51 46V90M89 46V58M90 74L84 96" stroke="#6a7488" strokeWidth="3" strokeDasharray="4 3"/>
    <path d="M87 59Q81 60 85 68M93 73Q98 69 92 67" stroke="#c15939" strokeWidth="3"/>
    <path d="M44 91L90 99" stroke="#bf582d" strokeWidth="12"/>
    <path d="M44 89L90 97" stroke="#ffb24a" strokeWidth="8"/>
  </g>
}
function HazardTask({round}:Round){
  const facts=round?['北门旁','长椅','椅腿断了']:['操场东边','秋千','链子松了']
  const [away,step]=useState(false)
  const [warned,warn]=useState(false)
  const [report,mark]=useState([false,false,false])
  const [sent,send]=useState(false)
  const [error,say]=useState('')
  const labels=['在哪里','什么东西','怎么了']
  const ready=report.every(Boolean)
  function tellFriend(){
    if(!away){say('先让自己离远些，再从安全处提醒伙伴绕开。');return}
    warn(true);say('')
  }
  function flag(i:number){
    if(!away){say('不靠近、不去碰。先退远，再用看见的线索拼卡。');return}
    mark(report.map((v,j)=>i===j?!v:v));say('')
  }
  function submit(){
    if(!away){say('在模拟图里先退到安全处。遇到危险，也可以立刻呼喊大人。');return}
    if(!ready){say('老师还需要知道“'+labels[report.indexOf(false)]+'”。从上面补上这一处信息。');return}
    send(true);say('')
  }
  const complete=sent&&warned
  return <>
    <p>只在图中练习。{facts[0]}的{facts[1]}{facts[2]}。别靠近，也别去试。</p>
    <Scene label={facts.join('，')+'。'+(away?'你已退远。':'请先退远。')+(warned?'同伴已绕开。':'')+(sent?'老师已收到报修卡。':'')}>
      <Broken bench={Boolean(round)}/>
      <g transform={'translate('+(round?'109 100':'108 65')+')'}>
        <path d="M-13 10L0 -15L13 10Z" fill="#ffdb68" stroke="#b34f24" strokeWidth="2"/>
        <path d="M0 -6V1M0 5V6" stroke="#91351f" strokeWidth="3"/>
      </g>
      <path d="M217 103V153" stroke="#229079" strokeDasharray="5 5" strokeWidth="3"/>
      <rect x="216" y="8" width="89" height="28" rx="8" fill="#167c65"/>
      <text x="260" y="28" textAnchor="middle" fontWeight="bold" fontSize="18" fill="white">安全处</text>
      <Kid who="lan" x={away?249:151} y={145} size={.84} wave={warned}/>
      <Kid who="hai" x={warned?304:192} y={123} size={.72}/>
      {sent&&<g>
        <Kid who="adult" x={warned?184:141} y={133} size={.96}/>
        <path d="M136 97L150 142H122Z" fill="#f58242" stroke="#b74820" strokeWidth="2"/>
        <path d="M132 116H140M128 129H144" stroke="#fff" strokeWidth="6"/>
      </g>}
    </Scene>
    <div className="jc-row">
      <button type="button" aria-pressed={away} onClick={()=>{step(true);say('')}}><Footprints aria-hidden/>退远些</button>
      <button type="button" aria-pressed={warned} onClick={tellFriend}><CircleAlert aria-hidden/>提醒同学</button>
    </div>
    <div className="jc-slot" aria-label="报修卡">{report.map((v,i)=><span key={i} data-filled={v}>{v?facts[i]:'？'}</span>)}</div>
    <div className="jc-row jc-vertical">
      {[MapPin,Wrench,ScanSearch].map((Icon,i)=><button type="button" key={i} disabled={sent} aria-pressed={report[i]} onClick={()=>flag(i)}>
        <Icon aria-hidden/>{labels[i]}
      </button>)}
    </div>
    <button type="button" className="jc-go" onClick={submit} disabled={sent}><Send aria-hidden/>{sent?'老师已收到':'把卡交给老师'}</button>
    <Note done={complete}>{error||(complete?'老师已在现场放好警示锥。同学绕开了，检查和维修交给大人。':
      sent?'老师已收到。还可以从安全处提醒同学绕开。':
      !away?'你穿蓝衣服，同学穿橙衣服。先退到绿线右边，再提醒同学。':
      !warned?'从安全处提醒同学绕开。也可以先向老师报告。':
      ready?'照着卡片说一遍，交给老师。只讲你看见的，不用猜谁弄坏的。':'点“在哪里、什么东西、怎么了”，把三条线索拼成一张报修卡。')}</Note>
  </>
}
function Hazard(){return <Lesson title="坏了，先退远" change="换个地方" Task={HazardTask}/>}


function Hidden({round}:{round:number}){
  return <svg viewBox="-38 -38 76 76" strokeLinejoin="round" aria-hidden>
    {!round?<g fill="white" stroke="#7f9cc2" strokeWidth="2.1">
      <path d="M-19 20Q-35 19 -31 4Q-37 -10 -19 -16Q-11 -32 3 -22Q19 -29 22 -12Q37 -6 28 7Q31 19 15 21Q6 32 -8 23Q-16 28 -19 20Z"/>
      <path d="M-17 4Q-22 -6 -10 -9M7 14Q20 13 15 3" stroke="#cbdae7" fill="none" strokeWidth="3"/>
    </g>:<Ball/>}
  </svg>
}
function ChangeTask({round}:Round){
  const at=[2,-1,0][round]
  const item=round?'小球':'棉花'
  const [guess,predict]=useState<boolean>()
  const [doors,open]=useState([false,false,false])
  const [final,conclude]=useState<boolean>()
  const [error,tell]=useState('')
  const seen=at>=0&&doors[at]
  const complete=doors.every(Boolean)
  const started=doors.some(Boolean)
  const enough=seen||complete
  const settled=final!==undefined&&enough&&final===seen
  function inspect(i:number){
    if(guess===undefined){tell('先猜一猜盒里有没有东西，想好看见什么会让你改口。');return}
    if(doors[i])return
    open(doors.map((v,j)=>i===j||v));tell('');conclude(undefined)
  }
  function decide(b:boolean){
    tell('')
    if(!started){predict(b);return}
    if(!enough){tell('还剩'+doors.filter(v=>!v).length+'格没看。没打开的格子也可能藏着东西。');return}
    conclude(b)
  }
  const state=(has:boolean)=>has?'有东西':'是空的'
  const note=error||(settled?(guess===final?'这次和原来猜的一样。':'你根据证据改了主意。')+
    (seen?'只要在一格看到了'+item+'，就能说明盒里有东西。':'三格都查完了，才能说整个盒子是空的。'):
    final!==undefined?(seen?'第'+(at+1)+'格里的'+item+'能看见。现在还能说整个盒子是空的吗？':'三格都已打开，能指出哪一格里有东西吗？'):
    seen?'发现了'+item+'！对照最初的猜想，点出现在的判断。':
    complete?'三格都打开了。现在让你说一次，你会保留原来的猜想吗？':
    started?'刚看的格子是空的。还有没看到的地方，点开其他格。':
    guess===undefined?'还没开盒，先说出猜想。什么发现会让你改口？':
    guess?'如果每格都查过却没找到东西，会怎样？点格子打开看看。':'只要有一格藏着东西，就要改口。点格子查一查。')
  return <>
    <p>木盒只有三格。先猜，再点开格子。最后根据看到的情况作判断。</p>
    <div className="jc-doors">{doors.map((raised,i)=><button type="button" key={i} aria-pressed={raised}
      aria-label={'第'+(i+1)+'格，'+(raised?(at===i?'有'+item:'空的'):'打开看看')} onClick={()=>inspect(i)}>
      {raised&&(at===i?<Hidden round={round}/>:<span>空</span>)}
      <span className="jc-door" aria-hidden><b>{i+1}</b></span>
    </button>)}</div>
    <div className="jc-phase">原先猜{guess===undefined?'……':state(guess)}<ArrowRight size={17} aria-hidden/>现在{final===undefined?'……':state(final)}</div>
    <div className="jc-row">
      {[false,true].map(has=><button type="button" key={String(has)} onClick={()=>decide(has)} aria-pressed={(started?final:guess)===has}>
        {started?'判断':'猜'}{state(has)}
      </button>)}
    </div>
    <Note done={settled}>{note}</Note>
  </>
}
function ChangeMind(){return <Lesson title="木盒是空的吗" change="换个盒子" total={3} Task={ChangeTask}/>}

function StageClock({hour}:{hour:number}){
  return <svg viewBox="0 0 360 115" role="img" aria-label={'模拟在'+hour+'点告诉伙伴，原本约在下午四点'} className="jc-scene">
    <rect width="360" height="115" rx="13" fill="#e1f1ff"/>
    <circle cx="57" cy="58" r="46" fill="#fffdf9" stroke="#558ad8" strokeWidth="6"/>
    {Array.from({length:12},(_,i)=><path key={i} d="M57 18V24" stroke="#56779e" strokeWidth="2.6"
      strokeLinecap="round" transform={'rotate('+i*30+' 57 58)'}/>)}
    <path d="M57 59V29" stroke="#395379" strokeWidth="4" strokeLinecap="round"/>
    <g transform="translate(57 58)">
      <path d="M0 0V-21" style={{transform:'rotate('+hour*30+'deg)'}} className="jc-shift" stroke="#d86040" strokeWidth="5.2" strokeLinecap="round"/>
      <circle r="4.6" fill="#294f85"/>
    </g>
    <path d="M140 65H326" stroke="#9ab7db" strokeWidth="4" strokeLinecap="round"/>
    {[12,1,2,3,4].map((h,i)=><g key={i} transform={'translate('+(140+i*46)+' 0)'}>
      <circle cy="65" r={i%2?3:6} fill={i===4?'#d96a41':'#4778bd'}/>
      <text y="96" fill="#34567b" textAnchor="middle" fontWeight="600" fontSize="16">{h}点</text>
    </g>)}
    <g className="jc-shift" style={{transform:'translate('+(140+hour%12*46)+'px,28px)'}}>
      <rect x="-22" y="-16" width="44" height="30" rx="6" fill="white" stroke="#346cc7" strokeWidth="2.1"/>
      <path d="M-21 -12L0 3L21 -12M-7 -2L-20 11M7 -2L20 11" fill="none" stroke="#5a8ada" strokeWidth="2"/>
      <path d="M-7 21H7L0 30Z" fill="#2e65bd"/>
    </g>
  </svg>
}
function PlanPicture({kind,closed}:{kind:number;closed:boolean}){
  return <svg viewBox="-35 -35 70 70" aria-hidden>
    {kind===0?<g transform="translate(0 30)"><Kid who="hai" x={0} y={0} size={.62} wave/></g>:
      kind===1?<g transform="rotate(28)" stroke="#364b7c" strokeWidth="2.2">
        <path d="M-11 -9H11L6 31H-6Z" fill="#5b9eda"/>
        <circle cy="-14" r="16" fill="#fffdf6"/>
        <path d="M-15 -17H15M-12 -9H12M-6 -28V-2M6 -28V-2" stroke="#829dc3" strokeWidth="1.4" fill="none"/>
        <circle cy="8" r="3.5" fill="#ffe779"/>
      </g>:kind===2?<Book/>:<g stroke="#416090" strokeWidth="2.4" fill="#fff8e2">
        <rect x="-29" y="-23" width="58" height="47" rx="5"/>
        <path d="M-22 16L-9 -5L1 6L11 -5L24 16Z" fill="#76c39e"/>
        <circle cx="9" cy="-12" r="6" fill="#ffcb60" stroke="none"/>
      </g>}
    {closed&&<g transform="translate(19 17)" strokeLinecap="round">
      <circle r="13" fill="#b45532" stroke="#fff" strokeWidth="2"/>
      <path d="M-6 0H6" stroke="#fff" strokeWidth="4"/>
    </g>}
  </svg>
}

function PromiseTask({round}:Round){
  const [position,place]=useState(1)
  const [asked,ask]=useState(false)
  const [compared,record]=useState(false)
  const [chosen,choose]=useState<number>()
  const options=round?['借图书','改用画报']:['找小海','借话筒']
  const preference=round?1:0
  const count=2-position
  const hour=[12,2,4][position]
  function shift(i:number){
    place(position+i);record(true);ask(false);choose(undefined)
  }
  function consult(){
    ask(true)
    if(count)choose(count===2?preference:1)
  }
  const note=asked?(count?'伙伴说“我想'+options[chosen??0]+'”。越早说明，能商量的办法越多。试着换个时刻比较。':
    '伙伴已经等到了约好的时间。两种办法都来不及了，还要说明原因、道歉，另约时间。'):
    position===2?'到了约定的四点，伙伴才知道你来不了。把通知往前移，看看能挽回几种选择。':
    position===1?'一件准备工作已经来不及了。如果中午就告诉伙伴，能多留出什么机会？':
    '这时两种办法都来得及。该由谁来选呢？问问伙伴想怎么办。'
  return <>
    <p>原约下午4点{round?'带书一起分享':'一起练朗读'}。中午{round?'发现书淋坏了':'才知道要去看牙'}。用按钮挪动信封，看看伙伴还来得及做什么。</p>
    <StageClock hour={hour}/>
    <div className="jc-times">
      <button type="button" disabled={!position} onClick={()=>shift(-1)}><ChevronLeft aria-hidden/>早些说</button>
      <b>{hour===12?'中午':'下午'}{hour}点说</b>
      <button type="button" disabled={position===2} onClick={()=>shift(1)}>晚些说<ChevronRight aria-hidden/></button>
    </div>
    <div className="jc-plan">{options.map((item,i)=>{
      const closed=position>i
      return <div key={item} data-closed={closed}>
        <PlanPicture kind={round*2+i} closed={closed}/>
        <span><b>{item}</b><small>{i?3:1}点前{closed?' · 错过了':' · 还可以'}</small></span>
      </div>
    })}</div>
    <button type="button" onClick={consult}><MessageCircle aria-hidden/>问伙伴的想法 · 还可选{count}种</button>
    <Note done={compared&&asked&&position===0}>{note}</Note>
  </>
}
function PromiseLab(){return <Lesson title="什么时候说？" change="换个约定" Task={PromiseTask}/>}

function Cup({x,y,color,water}:{x:number;y:number;color:string;water:number}){
  return <g className="jc-shift" style={{transform:'translate('+x+'px,'+y+'px)'}}>
    <path d="M11 -25Q26 -26 19 -14Q15 -9 11 -11" stroke={color} strokeWidth="4" fill="none"/>
    <rect x="-11" y="-30" width="23" height="30" fill="#fff" stroke={color} strokeWidth="2.3" rx="3"/>
    <rect x="-9" y={-2-water*11} width="19" height={water*11} fill="#58b7f0" rx="1"/>
    <path d="M-14 -24H15" stroke={color} strokeWidth="1.9" strokeDasharray="4 3"/>
  </g>
}
function CommonTask({round}:Round){
  const [person,advance]=useState(0)
  const [atTap,place]=useState(false)
  const [water,fill]=useState(0)
  const [reported,report]=useState(false)
  const [extra,say]=useState('')
  const fault=round===1&&person===1
  const done=person===2||reported
  const name=person?'小海':'小岚'
  function pour(){
    if(fault){say('水龙头一直滴水。暂停使用，别用手去修，请老师处理。');return}
    if(!atTap){place(true);say('');return}
    if(water===2){say('水到虚线了，再按会溢出来。移开杯子，给后面的人留位置。');return}
    fill(water+1);say('')
  }
  function move(){
    if(fault){say('小海留在远处，不碰水龙头。发现故障还要告诉谁？');return}
    if(!atTap){say('杯子还没放到出水口下。先让排在前面的人接水。');return}
    if(water<2){say('看看杯上的虚线。这里练习接到标线，杯里还差一点。');return}
    advance(person+1);place(false);fill(0);say('')
  }
  function reportIssue(){
    if(fault){report(true);say('')}
    else say('先看出水口。现在没有故障，接水后要把杯子移开。')
  }
  const note=extra||(reported?'老师已挂上停用牌。发现漏水要暂停使用，请大人处理。':
    done?'两人都接好了！先来的人收好杯子、让出位置，下一位才能接水。':
    fault?'移开杯子后，出水口还在滴水。先别接，提醒后面的人，找老师处理。':
    !atTap?(person?'小岚接好离开了。现在小海能靠近，轮到他放杯子。':'从小岚开始，放好杯子，接到虚线就移开。'):
    water===2?'水到虚线了。收好杯子，离开出水口。':water?'水面还没到虚线，再接一小段。':'杯子在出水口下面了。按一次，看看水面升到哪儿。')
  return <>
    <p>两人排队用常温饮水台。接到杯子的虚线，别挡住下一位。</p>
    <Scene room label={done?note:fault?'饮水台滴水，暂停使用。':name+(atTap?'的杯子在出水口下，已接'+water+'格水':'排在前面，准备放杯子')}>
      <g stroke="#5287bd" strokeWidth="2">
        <rect x="125" y="14" width="90" height="127" rx="10" fill="#96cff1"/>
        <rect x="135" y="48" width="70" height="66" rx="6" fill="#effaff"/>
        <path d="M155 46V58H184V46" fill="#4081bf"/>
        <path d="M171 29Q162 38 171 40Q180 38 171 29Z" fill="#fff" stroke="none"/>
        <rect x="131" y="113" width="78" height="7" fill="#4c83b5" rx="3"/>
      </g>
      <Kid who="lan" x={person?44:94} y={141} size={.94} wave={person>0}/>
      <Kid who="hai" x={!person||done?309:fault?290:251} y={141} size={.94} wave={reported}/>
      <Cup x={person?68:atTap?170:112} y={!person&&atTap?112:133} color="#3357af" water={person?2:water}/>
      <Cup x={!person||done?283:atTap?170:fault?264:231} y={atTap&&person?112:133} color="#d45a32" water={person===2?2:person?water:0}/>
      {fault&&!reported&&[68,84,102].map(y=><path key={y} transform={'translate(170 '+y+')'} d="M0 -7Q-8 3 0 5Q8 3 0 -7Z" fill="#2298e2"/>)}
      {reported&&<g>
        <rect x="130" y="58" width="80" height="42" rx="6" fill="#be4e33" stroke="white" strokeWidth="2"/>
        <text x="170" y="86" textAnchor="middle" fontSize="22" fontWeight="bold" fill="white">停用</text>
      </g>}
    </Scene>
    <div className="jc-row jc-vertical">
      <button type="button" disabled={done} onClick={pour}>{atTap?<Droplets aria-hidden/>:<GlassWater aria-hidden/>}{atTap?'接水':'放杯子'}</button>
      <button type="button" disabled={done} onClick={move}><Footprints aria-hidden/>接好让位</button>
      <button type="button" disabled={done} onClick={reportIssue}><Wrench aria-hidden/>报故障</button>
    </div>
    <Note done={done}>{note}</Note>
  </>
}
function Common(){return <Lesson title="接好水让个位置" change="换台试试" Task={CommonTask}/>}


function ArtSheet({flower,drawn,paint,title}:{flower:boolean;drawn:boolean;paint:number;title:boolean}){
  const paper='#fffef8'
  return <g transform="translate(100 7)">
    <rect x="3" y="5" width="160" height="139" fill="#b088631f" rx="5"/>
    <rect width="160" height="139" rx="5" fill={paper} stroke="#c2ad96" strokeWidth="1.5"/>
    <path d="M-3 10L12 -3L19 5L4 18ZM141 5L148 -3L163 10L156 18Z" fill="#92d3bf"/>
    <rect x="20" y="11" width="120" height="35" rx="8" fill={title?'#ffda80':'none'} stroke="#dca04e" strokeDasharray={title?'none':'5 5'} strokeWidth="1.7"/>
    <text x="80" y="36" textAnchor="middle" fill={title?'#754019':'#997b59'} fontSize="21" fontWeight="bold">
      {title?flower?'花园开放日':'小船出发':'贴标题处'}
    </text>
    {drawn&&<g fill={paper} stroke="#405675" strokeWidth="2.3">
      {flower?<g transform="translate(80 80)">
        <path d="M0 13V48M0 46Q-1 21 -33 28Q-22 53 0 46ZM0 41Q6 17 32 25Q24 42 0 41Z" fill={paint>=2?'#62c6a0':paper}/>
        {Array.from({length:6},(_,i)=><ellipse key={i} cx="0" cy="-18" rx="10" ry="12" transform={'rotate('+(60*i)+')'} fill={paint?'#ff9178':paper}/>)}
        <circle r="12" fill={paint?'#ffcd55':paper}/>
      </g>:<>
        <path d="M80 51V100M76 54L42 94H76ZM85 63L112 94H85Z" fill={paint?'#ffb654':paper}/>
        <path d="M31 100H129L112 119H49Z" fill={paint===2?'#5ea3e4':paper}/>
        <path d="M25 126Q35 120 45 126T65 126T85 126T105 126T125 126T145 126" stroke="#539acf" fill="none"/>
      </>}
    </g>}
  </g>
}
const teammates=['小岚','小海']
function RolesTask({round}:Round){
  const [first,assign]=useState<number>()
  const [holding,pass]=useState(0)
  const [title,stick]=useState(false)
  const [paint,color]=useState(0)
  const [message,tell]=useState('')
  const [checked,check]=useState(false)
  const drawn=first!==undefined
  const part=round?['花瓣','叶片']:['船帆','船身']
  const owner=teammates[holding]
  function start(i:number){assign(i);pass(i)}
  function handover(){pass(1-holding);tell('')}
  function addColor(){
    if(first===holding){tell(owner+'负责画轮廓、贴标题。请把海报交给'+teammates[1-holding]+'来涂色。');return}
    if(paint===2){tell('两个部分都已上色。还缺标题吗？一起检查。');return}
    color(paint+1);tell('刚涂好'+part[paint]+'。'+(paint?'看一看标题贴好了吗？':'还有'+part[1]+'要上色。'))
  }
  function addTitle(){
    if(first!==holding){tell('标题由'+teammates[1-holding]+'负责。说说你做到了哪一步，再把海报交回去。');return}
    stick(true);tell(title?'标题已经贴好了。还有别的任务吗？':'标题贴正了。还有哪一部分空着？')
  }
  function review(){
    if(!title)tell('顶部的虚线框里没有题目。海报在负责贴标题的伙伴手里吗？')
    else if(paint<2)tell('看看'+part[paint]+'，那里还是白的。该谁来接着涂？')
    else{check(true);tell('')}
  }
  return <>
    <p>选一人画轮廓、贴标题，另一人涂两处颜色。做完记得交接，一起检查。</p>
    <Scene room label={'海报'+(drawn?'有了轮廓，已涂'+paint+'处，'+(title?'标题已贴好':'还没贴标题'):'等人动笔')}>
      <Kid who="lan" x={48} y={138} size={.9} wave={drawn&&!holding}/>
      <Kid who="hai" x={313} y={138} size={.9} wave={Boolean(holding)}/>
      <ArtSheet flower={Boolean(round)} drawn={drawn} paint={paint} title={title}/>
      {drawn&&!checked&&<g className="jc-shift" style={{transform:'translate('+(holding?310:49)+'px,31px)'}}>
        <rect x="-37" y="-18" width="74" height="30" rx="10" fill="#265bc4"/>
        <path d="M-6 11L0 19L6 11" fill="#265bc4"/>
        <text y="3" textAnchor="middle" fontSize="17" fontWeight="bold" fill="white">{holding===first?'贴标题':'涂颜色'}</text>
      </g>}
    </Scene>
    <div className="jc-tasks">
      {['轮廓',...part,'标题'].map((item,i)=>{
        const filled=[drawn,paint>=1,paint>=2,title][i]
        return <span key={item} data-filled={filled}>{filled?'已做':'待做'}·{item}</span>
      })}
    </div>
    {!drawn?<div className="jc-row">
      {teammates.map((n,i)=><button type="button" key={n} onClick={()=>start(i)}><Pencil aria-hidden/>{n}先画</button>)}
    </div>:<>
      <button type="button" className="jc-go" disabled={checked} onClick={handover}><ArrowRightLeft aria-hidden/>{owner}交给{teammates[1-holding]}</button>
      <div className="jc-row jc-vertical">
        <button type="button" disabled={checked} onClick={addTitle}><Sticker aria-hidden/>贴标题</button>
        <button type="button" disabled={checked} onClick={addColor}><Paintbrush aria-hidden/>涂一处</button>
        <button type="button" disabled={checked} onClick={review}><ScanSearch aria-hidden/>检查</button>
      </div>
    </>}
    <Note done={checked}>{message||(checked?'标题、轮廓和两处颜色都齐了。分好工，交接时还要告诉伙伴哪儿没做完。':
      !drawn?'谁先画'+(round?'花朵':'小船')+'的轮廓？另一人就负责涂色。':
      title&&paint===2?'看起来都做好了。对照四个地方，再点“检查”。':
      '现在海报在'+owner+'手里，'+(holding===first?(title?'可以交给伙伴涂色。':'可以贴标题，也可以先交接。'):(paint===2?'可以交回去贴标题。':'可以涂'+part[paint]+'。')))}</Note>
  </>
}
function Roles(){return <Lesson title="接力做海报" change="换个图案" Task={RolesTask}/>}

function Tree({growth}:{growth:number}){
  return <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 0V-48M0 -25L-21 -43M1 -34L20 -50" fill="none" stroke="#94613f" strokeWidth={growth?8:4}/>
    <g fill="#68c397" stroke="#2c9365" strokeWidth="1.8">
      {!growth?<path d="M0 -26Q-28 -19 -29 -49Q-2 -50 0 -26ZM0 -32Q27 -22 30 -54Q0 -56 0 -32ZM-1 -45Q-15 -63 -1 -76Q12 -60 -1 -45Z"/>:
        <path d="M-28 -32Q-50 -46 -32 -65Q-35 -86 -12 -84Q2 -99 19 -81Q40 -80 35 -63Q54 -53 34 -35Q24 -23 8 -32Q-13 -20 -28 -32Z"/>}
    </g>
    {growth>0&&[[-19,-57],[7,-72],[23,-49],[-5,-42]].map(([x,y])=><g key={x} transform={'translate('+x+' '+y+')'}>
      {growth===1?<g>
        {Array.from({length:5},(_,i)=><circle key={i} cx="0" cy="-5" r="4.8" transform={'rotate('+(72*i)+')'} fill="#fff7fb"/>)}
        <circle r="4" fill="#f9ad49"/>
      </g>:<g>
        <path d="M0 -7L3 -14" stroke="#795137" strokeWidth="2"/>
        <circle r="8.5" fill="#fe7654" stroke="#ad4b37" strokeWidth="1.4"/>
        <path d="M-4 -2L-3 -4" stroke="#ffd8ad" strokeWidth="2"/>
      </g>}
    </g>)}
  </g>
}
const years=[[2017,2020,2021],[2019,2020,2023],[2018,2020,2022]]
const events=['种树','开花','结果']
function LineTask({round}:Round){
  const [placed,stamp]=useState(0)
  const [wrong,point]=useState<number>()
  const [reading,readYear]=useState<number>()
  const dates=years[round]
  const start=dates[0]
  const done=placed===3
  const early=dates[1]-start
  const late=dates[2]-dates[1]
  function put(year:number){
    if(done){readYear(year);return}
    if(year!==dates[placed]){point(year);return}
    stamp(placed+1);point(undefined)
  }
  const note=reading!==undefined?(reading===start?'这是起点。还没往右走，经过了0年。':
    reading+'年，离种树过了'+(reading-start)+'年。'+(dates.includes(reading)?'这一格记着'+events[dates.indexOf(reading)]+'。':'这一格没有贴卡，也要算一年。')):
    done?'种树到开花隔'+early+'年，开花到结果隔'+late+'年。'+(early===late?'两段一样长。':early>late?'等开花的时间更长。':'等结果的时间更长。'):
    wrong!==undefined?wrong<dates[placed]?'你点的是'+wrong+'年。卡上的年份更晚，沿着年线向右走，一格一年。':'你点到了'+wrong+'年。卡上的年份更早，往左退，一格一年。':
    !placed?'最早那年放在左端。点和上面这张卡相同的年份。':
    placed===1?'种树那格是起点，还没走。每过一年向右跳一格。':'没记大事的年份也要占格。接着从开花走到结果，要跳几格？'
  return <>
    <p>点年线，把三张成长卡依次放回去。数一数小树等开花和等结果各用了几年。</p>
    <Scene label={events.map((name,i)=>i<placed?dates[i]+'年'+name:'待放'+name).join('，')}>
      {events.map((name,i)=><g key={name} transform={'translate('+(63+117*i)+' 0)'}>
        {placed===i&&<rect x="-51" y="7" width="102" height="142" rx="13" fill="#fff" opacity=".9" stroke="#4774c4" strokeWidth="2.5" strokeDasharray="5 5"/>}
        <g>
          <g transform="translate(0 94) scale(.82)" opacity={i<=placed?1:.72}><Tree growth={i}/></g>
          <ellipse cy="96" rx="29" ry="4" fill="#348561" opacity=".32"/>
          <text textAnchor="middle" y="119" fontSize="18" fontWeight="700" fill="#264a66">{dates[i]}年</text>
          <text textAnchor="middle" y="141" fontSize="18" fontWeight="700" fill="#264a66">{name}</text>
        </g>
      </g>)}
    </Scene>
    <div className="jc-phase">{done?'三张都放好啦':(dates[placed]+'年 · '+events[placed]+'，放在哪一格？')}</div>
    <div>
      <div className="jc-hops" aria-hidden>{[1,2,3,4].map(i=><span key={i} data-hop={placed>=2&&i<=early} data-late={done&&i>early}>
        {placed>=2&&i<=early?i+'步':done?(i-early)+'步':'一年'}
      </span>)}</div>
      <div className="jc-years">
        {[0,1,2,3,4].map(i=>{
          const year=start+i
          const index=dates.indexOf(year)
          const set=index>=0&&index<placed
          return <button type="button" key={year} aria-label={year+'年'+(set?'，'+events[index]:'')} aria-pressed={done?year===reading:undefined} data-placed={set} data-error={wrong===year} onClick={()=>put(year)}>
            {set?<svg viewBox="-50 -99 100 105" aria-hidden><Tree growth={index}/></svg>:<i>{done?'·':'+'}</i>}
            {year}
          </button>
        })}
      </div>
    </div>
    <Note done={done}>{note}</Note>
  </>
}
function Line(){return <Lesson title="小树的年线" change="换组年份" total={3} Task={LineTask}/>}

type Spot='房屋'|'空地'|'钟楼'|'商店'|'绿树'|'花园'|'路灯'
function Building({kind}:{kind:Spot}){
  return <svg aria-hidden viewBox="0 0 106 84" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M0 71H106" stroke="#fff6dd" strokeWidth="3"/>
    <path d="M15 79H36M64 79H85" stroke="#fff" strokeWidth="2.5" opacity=".85"/>
    {kind==='钟楼'?<g>
      <rect x="31" y="23" width="44" height="42" rx="2" fill="#fce2aa" stroke="#956134"/>
      <path d="M23 27L53 3L83 27Z" fill="#4686c1" stroke="#33568b"/>
      <path d="M46 65V57Q53 47 60 57V65Z" fill="#956134"/>
      <circle cx="53" cy="39" r="10" fill="#fff" stroke="#936639"/>
      <path d="M53 32V39L58 42" stroke="#405679" fill="none" strokeWidth="2.1"/>
    </g>:kind==='房屋'||kind==='商店'?<g>
      <rect x="13" y="31" width="80" height="34" rx="2" fill="#ffdbb3" stroke="#a96e42"/>
      <path d="M72 65V45H84V65M21 45H38V56H21zM45 45H62V56H45z" fill="#afe0fa" stroke="#8f6c54"/>
      {kind==='商店'?<g>
        <rect x="14" y="17" width="78" height="14" fill="#4d9f80" stroke="#277962"/>
        {[0,1,2,3,4,5,6,7].map(i=><path key={i} d="M0 0H11V9Q5 16 0 9Z" transform={'translate('+(9+11*i)+' 28)'} fill={i%2?'#fff7df':'#f6795e'}/>)}
      </g>:<path d="M7 34L26 14H79L99 34Z" fill="#f17e5d" stroke="#b65336"/>}
    </g>:kind==='绿树'?<g transform="translate(53 64) scale(.66)"><Tree growth={2}/></g>:
      kind==='路灯'?<g>
        <path d="M53 64V13M39 64H67M41 19H65" stroke="#495d78" strokeWidth="5"/>
        <path d="M39 18L44 35H62L67 18Z" fill="#fff2a8" stroke="#805d2f"/>
        <path d="M36 19L53 7L70 19Z" fill="#52668c"/>
      </g>:<g>
        <ellipse cx="53" cy="60" rx="41" ry="6" fill="#8bc99c"/>
        {kind==='花园'?[20,37,54,71,88].map((x,i)=><g key={x} transform={'translate('+x+' '+(i%2?33:42)+')'}>
          <path d="M0 0V17M-5 9L0 15L6 8" stroke="#368456" strokeWidth="2" fill="none"/>
          <circle r="8" fill={i%2?'#ef7652':'#fff2ca'}/><circle r="3.6" fill="#f7b843"/>
        </g>):<path d="M30 55L33 58L35 53M68 53L72 58L78 51" stroke="#498d58" strokeWidth="2" fill="none"/>}
      </g>}
  </svg>
}

function BlockTask({round}:Round){
  const [offset,turn]=useState(round?1:-1)
  const [marked,point]=useState<number>()
  const anchor=2
  const target=round?1:3
  const change=round?'路灯':'花园'
  const street:Spot[]=round?['商店','空地','钟楼','绿树','房屋']:['房屋','绿树','钟楼','空地','商店']
  const done=offset===0&&marked===target
  const interact=(dir:number)=>{turn(offset+dir);point(undefined)}
  const note=done?'两张照片都拍到了钟楼'+(round?'左':'右')+'边的空地。新照里有了'+change+'。能看出变化，还不能说是哪天建好的。':
    offset?(marked===undefined?'转动新镜头，让两座钟楼上下对齐。':'两张图的钟楼还没对准。镜头外的地方，暂时不能判断。')+(offset<0?'试试往右取景。':'试试往左取景。'):
    marked===undefined?'钟楼对齐了。点新照片里和旧照不一样的地方。':
    marked===anchor?'钟楼一直都在，它帮我们认位置。再对照钟楼的两侧。':'这一处两张照片里都有。哪一边原来是空地？'
  return <>
    <p>这是在同一个地点拍的模拟街景。先对齐钟楼，再点新照片里有变化的地方。</p>
    {[false,true].map(now=>{
      const start=now?1+offset:1
      return <div className="jc-picture" key={String(now)}>
        <div className="jc-caption"><b>{now?'2020 新照片':'2000 旧照片'}</b><span>{now?'可转镜头':'固定不动'}</span></div>
        <div className={'jc-photo'+(now?'':' jc-old')}>
          {[0,1,2].map(i=>{
            const id=start+i
            const kind=id===target&&now?change:street[id]
            const mark=done&&id===target
            const label=['左边','中间','右边'][i]+'的'+kind
            return now?<button type="button" key={i} aria-label={'新照'+label} onClick={()=>point(id)} data-mark={mark}><Building kind={kind}/></button>:
              <span key={i} role="img" aria-label={'旧照'+label} data-mark={mark}><Building kind={kind}/></span>
          })}
        </div>
      </div>
    })}
    <div className="jc-row">
      <button type="button" onClick={()=>interact(-1)} disabled={offset===-1}><ArrowLeft aria-hidden/>往左取景</button>
      <button type="button" onClick={()=>interact(1)} disabled={offset===1}>往右取景<ArrowRight aria-hidden/></button>
    </div>
    <Note done={done}>{note}</Note>
  </>
}
function Block(){return <Lesson title="对齐老街照片" change="换条街" Task={BlockTask}/>}

export const activities={
  'law-pledge':Pledge,
  'law-hazard':Hazard,
  'philosophy-change-mind':ChangeMind,
  'philosophy-promise':PromiseLab,
  'history-line':Line,
  'history-block':Block,
  'politics-common':Common,
  'politics-roles':Roles,
}
