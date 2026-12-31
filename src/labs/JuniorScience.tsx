import {useState, type ReactNode} from 'react'
import {
  ArrowLeft, ArrowRight, Check, Circle, CircleHelp, Droplet, Eye, FlipHorizontal2,
  FoldHorizontal, Lightbulb, Minus, RefreshCw, RotateCw, Shuffle, UnfoldHorizontal,
} from 'lucide-react'
import './juniorScience.css'

function LabPanel({title,side,done,message,children}:{
  title:string,side?:ReactNode,done:boolean,message:string,children:ReactNode,
}){
  return <div className="jsci">
    <div className="jsci-top"><strong>{title}</strong>{side}</div>
    {children}
    <p className={'jsci-note'+(done?' jsci-done':'')} role="status" aria-atomic="true">
      {done?<Check size={19} aria-hidden/>:<Lightbulb size={18} aria-hidden/>}
      <span>{message}</span>
    </p>
  </div>
}

function Cart({x,northRight}:{x:number,northRight:boolean}){
  return <g className="jsci-cart" style={{transform:'translateX('+x+'px)'}}>
    <rect y="64" width="116" height="55" rx="8" fill="#31567d"/>
    {[0,1].map(i=>{
      const north=Boolean(i)===northRight
      return <g key={i} transform={'translate('+i*58+' 0)'}>
        <rect x={i?0:1.5} y="65.5" width="56.5" height="47" rx="6" fill={north?'#c63f40':'#1767b6'}/>
        <path d="M7 71H50" stroke="#fff" strokeOpacity=".38" strokeWidth="3" strokeLinecap="round"/>
        <text x="29" y="101" fontSize="27" fontWeight="750" textAnchor="middle" fill="white">{north?'N':'S'}</text>
        <circle cx="29" cy="122" r="10" fill="#354e69"/>
        <circle cx="29" cy="122" r="4.5" fill="#dae6f7"/>
      </g>
    })}
    <rect x="3" y="113" width="110" height="6" rx="3" fill="#ebbb5c" stroke="#a46c27"/>
  </g>
}

function MagnetRail(){
  const [leftN,flipLeft]=useState(true)
  const [rightN,flipRight]=useState(false)
  const [guess,release]=useState<boolean|null>(null)
  const [observed,record]=useState(['',''])
  const loose=guess!==null
  const attracts=leftN!==rightN
  const left=leftN?'N':'S',right=rightN?'N':'S'
  const offset=loose?(attracts?76:10):58
  const ready=observed.every(Boolean)
  function tryIt(predict:boolean){
    release(predict)
    const row=attracts?0:1
    record(old=>old.map((text,i)=>i===row?left+' 对 '+right:text))
  }
  function turn(isLeft:boolean){
    release(null)
    if(isLeft)flipLeft(!leftN)
    else flipRight(!rightN)
  }
  const outcome=attracts?'字母不同，小车被吸到一起。':'字母相同，两车互相推开。'
  const feedback=loose?
    (guess===attracts?'和你猜的一样！':'看中间的两头。')+left+' 对 '+right+'，'+outcome+
    (ready?'两种结果都记录到了。':'只翻一根，再松手看看。'):
    left+' 和 '+right+' 面对面。先猜一猜，点下面的箭头松手。'
  return <LabPanel title="磁铁小车会往哪边跑？" message={feedback} done={ready&&loose&&guess===attracts}>
    <svg className="jsci-figure" viewBox="0 0 384 164" role="img"
      aria-label={'轨道中间是 '+left+' 和 '+right+'，'+(loose?(attracts?'两车靠拢':'两车分开'):'两车停住')}>
      <rect width="384" height="164" fill="#dfedff"/>
      <path d="M0 117Q75 83 173 115T384 102V164H0Z" fill="#c4e8cf"/>
      <path d="M13 46Q8 32 24 31Q33 6 49 27Q68 26 63 46ZM293 31Q292 20 306 19Q323-4 340 20Q355 16 361 31Z" fill="#fff"/>
      {Array.from({length:13},(_,i)=><rect key={i} x={9+29*i} y="132" width="18" height="16" rx="4" fill="#bd875b"/>)}
      <rect x="3" y="131" width="378" height="7" rx="3.5" fill="#627896"/>
      <path d="M9 132H375" stroke="#a8b8c8" strokeWidth="2"/>
      <Cart x={offset} northRight={leftN}/><Cart x={268-offset} northRight={!rightN}/>
      {loose?[0,1].map(i=>{
        const sign=(i?-1:1)*(attracts?1:-1)
        return <g key={i} transform={'translate('+(i?260:124)+' 39) scale('+sign+' 1)'}>
          <path d="M-28 0H27M13-13L27 0L13 13" fill="none" stroke="#2857ad" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
      }):<path d="M139 55v-14h106v14M178 82v17M206 82v17" fill="none" stroke="#4168a6" strokeWidth="3" strokeLinecap="round"/>}
    </svg>
    <div className="jsci-stack">
      <div className="jsci-pair">
        <button type="button" onClick={()=>turn(true)}><FlipHorizontal2 size={17} aria-hidden/>翻左边</button>
        <button type="button" onClick={()=>turn(false)}><FlipHorizontal2 size={17} aria-hidden/>翻右边</button>
      </div>
      <div className="jsci-pair">
        {[true,false].map((t,i)=><button type="button" key={i} disabled={loose} className="jsci-action" onClick={()=>tryIt(t)}>
          {t?<FoldHorizontal size={20} aria-hidden/>:<UnfoldHorizontal size={20} aria-hidden/>}
          {loose?(guess===t?'刚猜':''):'猜'}{t?'靠拢':'推开'}
        </button>)}
      </div>
    </div>
    <div className="jsci-pair" aria-label="小车记录">
      {observed.map((pair,i)=><div className="jsci-tally" data-recorded={!!pair} key={i}>
        <b>{pair&&<Check size={16} aria-hidden/>}{i?'推开':'靠拢'}</b><em>{pair||'待记录'}</em>
      </div>)}
    </div>
  </LabPanel>
}

function WaterBead({x,y,r=6}:{x:number,y:number,r?:number}){
  return <g transform={'translate('+x+' '+y+') scale('+r/8+')'}>
    <path d="M0-12Q9-2 8 3A8 8 0 0 1-8 3Q-9-2 0-12Z" fill="#44b7fa" stroke="#1c67ad" strokeWidth="1.6"/>
    <path d="M-3-2Q-6 3-3 5" stroke="#d9f9ff" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
  </g>
}

function Fabric({absorb,alternate}:{absorb:boolean,alternate:boolean}){
  const color=absorb?(alternate?'#f28269':'#ffc65c'):(alternate?'#9880e4':'#5ccbb4')
  return <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M5 13L45 4L59 39L18 50Z" fill={color} stroke={absorb?'#9c5524':'#2d617b'} strokeWidth="2"/>
    {absorb?<g stroke="#fff6d6" strokeWidth="2" fill="none">
      {[0,1,2,3].map(i=><path key={i} transform={'translate('+3*i+' '+7*i+')'} d="M10 17L47 9"/>)}
      {[0,1,2,3,4].map(i=><path key={i} transform={'translate('+7*i+' '+(-1.55*i)+')'} d="M10 13L23 46"/>)}
    </g>:<>
      <path d="M10 14L43 7L54 33L23 22Z" fill="#fff" opacity=".3"/>
      <path d="M15 16L35 11M24 18L42 14" stroke="white" strokeWidth="2.6"/>
      <path d="M18 46L53 37" stroke="#24548d" opacity=".58" strokeDasharray="3 3" strokeWidth="2"/>
    </>}
  </g>
}

function DryTarget({hand,absorb,alternate}:{hand:boolean,absorb:boolean|null,alternate:boolean}){
  const tested=absorb!==null
  const dry=hand?absorb===true:absorb===false
  return <svg viewBox="0 0 164 134" aria-hidden="true">
    <rect width="164" height="134" fill={hand?'#fff1dc':'#dfedff'}/>
    <ellipse cx="81" cy="120" rx="58" ry="7" fill="#3b658d" opacity=".12"/>
    {hand?<g stroke="#a96440" strokeWidth="2.4">
      <path d="M61 124L57 106Q39 92 23 72Q17 63 23 59Q31 54 47 73L38 36C36 25 49 23 52 34L60 61L58 22C58 11 72 9 73 21L76 58L80 16C81 6 95 7 95 19L92 58L103 30C108 19 119 23 117 35L112 64Q120 85 103 106L105 124Z" fill="#ffc79b"/>
      <path d="M50 74Q64 78 64 95M77 71Q90 68 100 73" fill="none" stroke="#df9364" strokeLinecap="round"/>
      <rect x="53" y="109" width="60" height="18" rx="5" fill="#68afdd" stroke="#39769c"/>
      <path d="M57 117H108" stroke="#a3e4fd"/>
    </g>:<>
      {[0,1,2,3,4,5,6].map(i=><path key={i} d={'M'+(16+i*22)+' '+(i%2?11:4)+'l-6 12'} stroke="#439de1" strokeWidth="3.6" strokeLinecap="round"/>)}
      <g stroke="#795135" strokeWidth="2.5">
        <path d="M55 55Q17 47 34 110H41L59 77M111 52Q151 48 131 110H121L109 72" fill="#c28049"/>
        <path d="M65 49V36Q84 23 100 36V49" fill="none" strokeWidth="5"/>
        <rect x="42" y="40" width="82" height="81" rx="19" fill="#ffba56"/>
        <rect x="52" y="77" width="62" height="35" rx="9" fill="#f38d50"/>
        <path d="M54 88H112M101 89V97" stroke="#7b493c"/>
        <path d="M75 56L84 50L93 56V68H75Z" fill="#fff3c1"/>
      </g>
    </>}
    {tested&&<g transform={hand?'translate(92 23) rotate(8) scale(1.04)':'translate(32 21) scale(1.56 .84)'}>
      <Fabric absorb={absorb} alternate={alternate}/>
      {absorb&&<path d="M18 21Q26 8 42 17Q59 27 38 38Q12 45 18 21Z" fill="#5f628b" opacity=".51"/>}
    </g>}
    {!dry&&(hand?[[57,55],[86,82],[73,29]]:tested?[[62,72],[105,86],[81,99]]:[[38,27],[137,31]]).map(([x,y],i)=><WaterBead x={x} y={y} key={i} r={i===0?8:6}/>)}
    {!hand&&dry&&<><WaterBead x={24} y={66}/><WaterBead x={142} y={72}/><WaterBead x={75} y={28}/></>}
    {dry&&<path d="M19 27H37M28 18V36M126 91H140M133 84V98" stroke="#168266" strokeLinecap="round" strokeWidth="4"/>}
  </svg>
}

function Materials(){
  const [alternate,switchSet]=useState(false)
  const [selected,choose]=useState<boolean|null>(null)
  const [tests,apply]=useState<(boolean|null)[]>([null,null])
  const [last,setLast]=useState('')
  const done=tests[0]===true&&tests[1]===false
  function name(absorb:boolean){
    return absorb?(alternate?'毛巾布':'棉布'):(alternate?'雨衣布':'防水片')
  }
  function change(){
    switchSet(!alternate)
    choose(null)
    apply([null,null])
    setLast('')
  }
  function tryFabric(i:number){
    if(selected===null){
      setLast('先点上面的一块材料，再点下面的图试一试。')
      return
    }
    apply(tests.map((a,k)=>k===i?selected:a))
    const message=i?(selected?'吸饱了雨水，书包也湿了。试试能让雨水滚走的材料。':'让雨水滚到两边，书包没湿。'):
      (selected?'把手上的水吸走了。':'让水珠留在表面。换一块能把水吸进去的吧。')
    setLast('这块'+name(selected)+message)
  }
  return <LabPanel title="让手和书包都干爽" side={<button type="button" onClick={change}><Shuffle size={16} aria-hidden/>换材料</button>}
    done={done} message={done?'手擦干了，书包也没湿！擦手要吸走水，挡雨要让水不容易透过去。':last||'先挑一块材料，再点小手或书包。看水去了哪里。'}>
    <div className="jsci-pair" role="group" aria-label="材料盒">
      {[alternate,!alternate].map(a=><button type="button" className="jsci-swatch" key={String(a)} aria-pressed={a===selected} onClick={()=>{
        choose(a)
        setLast('拿好了'+name(a)+'。点小手擦一擦，或点书包试着挡雨。')
      }}>
        <svg viewBox="0 0 64 54" aria-hidden="true"><Fabric absorb={a} alternate={alternate}/></svg>{name(a)}
      </button>)}
    </div>
    <div className="jsci-pair">
      {tests.map((a,i)=>{
        const good=a===null?undefined:a===(i===0)
        const result=i?(good?'书包没湿':'书包湿了'):(good?'手擦干了':'还有水珠')
        return <button className="jsci-tile" key={i} type="button" data-good={good} onClick={()=>tryFabric(i)}>
          <small>{a===null?(i?'雨来了':'手上有水'):name(a)}</small>
          <DryTarget hand={!i} absorb={a} alternate={alternate}/>
          <b>{i?'挡挡雨':'擦擦手'}</b><small>{good&&<Check size={15} aria-hidden/>}{a===null?'还没试':result}</small>
        </button>
      })}
    </div>
  </LabPanel>
}


// The water in the cup stays level. Tilting vents the triangular wedge at the
// raised lip. Straightening keeps the water already admitted to the cup.
function CupScene({narrow,angle,furthest,bubbles}:{narrow:boolean,angle:number,furthest:number,bubbles:boolean}){
  const a=angle*17*Math.PI/180,high=furthest*17*Math.PI/180
  const w=narrow?43:61,h=58,c=Math.cos(a),s=Math.sin(a)
  const level=(h-2-w*Math.tan(high))*c
  const rimX=(a>0?-w:w)*c-h*s, rimY=h*c-w*Math.abs(s)
  const xL=(-w-level*s)/c,xR=(w-level*s)/c
  const top=(x:number)=>[x*c+h*s,x*s-h*c].join(',')
  const outside=84,original=178
  const lip='M-'+w+' '+h+'V-'+h+'H'+w+'V'+h
  return <svg className="jsci-figure" viewBox="0 0 336 228" role="img"
    aria-label={(angle===0?'杯口朝下':angle<0?'杯口向左歪':'杯口向右歪')+
      (bubbles?'，杯口冒出气泡':'')+(furthest?'，杯内水面高过原来的虚线':'，杯里水面低于杯外')}>
    <rect width="336" height="228" fill="#e6f3ff"/>
    <path d="M14 45V201Q14 216 29 216H307Q322 216 322 201V45" fill="#f5fbff" stroke="#789ec0" strokeWidth="4" strokeLinecap="round"/>
    <path d="M17 84H319V201Q319 213 307 213H29Q17 213 17 201Z" fill="#92dafa"/>
    <path d="M17 84H319" stroke="#3088c7" strokeWidth="3.5"/>
    <path d="M26 96H58M252 99H302M34 191H62M264 159H298" stroke="#d5f6ff" strokeWidth="3" strokeLinecap="round"/>
    <text x="43" y={outside-10} fontSize="17" fontWeight="650" fill="#225579">杯外</text>
    <g transform="translate(168 122)">
      <polygon points={top(-w)+' '+top(w)+' '+xR+','+level+' '+xL+','+level} fill="#fff3c6"/>
      <g transform={'rotate('+(angle*17)+')'}>
        <path d={lip} fill="none" stroke="#335f87" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round"/>
        <path d={lip} fill="none" stroke="white" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/>
        <path d={'M'+(w-10)+' -44v30'} stroke="white" strokeWidth="5" strokeLinecap="round"/>
      </g>
      <text x="0" y="-9" fill="#73532b" textAnchor="middle" fontSize="21" fontWeight="670">空气</text>
      <path d={'M'+(xL+1)+' '+level+'H'+(xR-1)} stroke="#1256b7" strokeWidth="5" strokeLinecap="round"/>
      {bubbles&&<g key={angle} className="jsci-bubbles">
        {[0,1,2,3].map(i=><g key={i} transform={'translate('+(rimX+Math.sign(rimX)*(9+6*(i%2)))+' '+(rimY-3-i*(rimY+22)/3)+')'}>
          <circle r={i%2?6:4.5} fill="#e4faff" stroke="#237bb8" strokeWidth="1.8"/>
          <circle cx="-1.5" cy="-1.5" r="1.5" fill="white"/>
        </g>)}
      </g>}
    </g>
    <path d={'M37 '+original+'H'+(furthest?299:164-w)+(furthest?'':'M'+(172+w)+' '+original+'H299')}
      fill="none" stroke="#946332" strokeDasharray="6 5" strokeWidth="2.8"/>
    <path d={'M'+(168+xR+9)+' '+(122+level)+'l12-6v12Z'} fill="#1256b7"/>
  </svg>
}

function AirSpace(){
  const [narrow,shape]=useState(false)
  const [angle,tilt]=useState(0)
  const [furthest,mark]=useState(0)
  const [bubbles,bubble]=useState(false)
  const [tried,tryMove]=useState(false)
  function move(next:number){
    tilt(next)
    bubble(Math.abs(next)>furthest)
    mark(Math.max(furthest,Math.abs(next)))
    tryMove(true)
  }
  const done=angle===0&&furthest>0
  let message='杯口朝下，空气占着地方。蓝线在杯外水面下面。点左歪或右歪。'
  if(!furthest&&tried)message='杯子已经直着了。先让一边杯口抬高，看看哪边冒泡。'
  if(angle&&bubbles)message='气泡从抬高的杯口跑出，水进来了。点“扶正”，比比蓝线和虚线。'
  if(angle&&!bubbles)message=furthest===1?'这次歪得还不够，空气没有再跑出来。朝同一边再歪一点。':'杯子刚才已经歪到这里。剩下的空气还在杯里，扶正再看。'
  if(done)message='蓝线比原先的虚线高了！空气跑掉一部分，水占了它原来的地方。'+(furthest===1?'再往同一边连歪两次。':'换个杯子试试。')
  return <LabPanel title="歪歪杯，找空气" done={done} message={message} side={
    <button type="button" onClick={()=>{shape(!narrow);tilt(0);mark(0);bubble(false);tryMove(false)}}><RefreshCw size={16} aria-hidden/>{narrow?'换宽杯':'换窄杯'}</button>}>
    <CupScene narrow={narrow} angle={angle} furthest={furthest} bubbles={bubbles}/>
    <div className="jsci-key"><span><i/>原来水线</span><span><i/>杯里水面</span></div>
    <div className="jsci-row">
      <button type="button" disabled={angle===-2} onClick={()=>move(angle>0?-1:angle-1)}><ArrowLeft size={16} aria-hidden/>左歪</button>
      <button type="button" onClick={()=>move(0)}>扶正</button>
      <button type="button" disabled={angle===2} onClick={()=>move(angle<0?1:angle+1)}>右歪<ArrowRight size={16} aria-hidden/></button>
    </div>
  </LabPanel>
}

type Weather='rain'|'dry'|'missed'
const weekName=['周一','周二','周三','周四','周五','周六','周日']
const weatherWeeks:Weather[][]=[
  ['rain','dry','missed','rain','dry','rain','dry'],
  ['dry','missed','rain','dry','rain','dry','missed'],
  ['missed','rain','rain','dry','rain','dry','rain'],
]
const weatherNames:Record<Weather,string>={rain:'雨滴',dry:'圆圈',missed:'问号'}
const weatherMarks:Weather[]=['rain','dry','missed']

function Stamp({kind,size=22}:{kind:Weather,size?:number}){
  if(kind==='rain')return <Droplet size={size} color="#165fb1" fill="#69bcff" aria-hidden/>
  if(kind==='dry')return <Circle size={size} color="#9a530d" strokeWidth={2.5} aria-hidden/>
  return <CircleHelp size={size} color="#7050ab" aria-hidden/>
}

function WindowView({weather,cloudy}:{weather:Weather,cloudy:boolean}){
  const wet=weather==='rain'
  return <svg className="jsci-window" viewBox="0 0 250 143" role="img"
    aria-label={wet?'窗外正在下雨':weather==='missed'?'窗帘合起来，早上没有看':'窗外没有下雨'}>
    <rect width="250" height="143" fill={wet?'#c8def4':cloudy?'#cbe4f4':'#abe0ff'}/>
    {!wet&&!cloudy&&<g transform="translate(179 39)">
      {Array.from({length:8},(_,i)=><path key={i} transform={'rotate('+i*45+')'} d="M0 24V30" stroke="#e99523" strokeWidth="4.5" strokeLinecap="round"/>)}
      <circle r="19" fill="#ffd558" stroke="#d78c23" strokeWidth="2"/>
    </g>}
    <path d="M2 106Q86 63 149 99Q202 72 250 88V142H2Z" fill="#81bd96"/>
    <path d="M0 111Q61 94 149 116Q210 136 250 110V139H0Z" fill="#add575"/>
    <path d="M48 77H102V115H48Z" fill="#fff5d8" stroke="#b28056" strokeWidth="2"/>
    <path d="M38 80L73 52L113 80Z" fill="#e57f5d" stroke="#b65c46" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M57 87H69V99H57ZM80 88H93V114H80Z" fill="#66a7c1" stroke="#487797" strokeWidth="2"/>
    <path d="M183 113V81" stroke="#9c6638" strokeWidth="7"/>
    <path d="M161 94Q148 82 165 72Q163 57 178 57Q199 48 201 71Q222 85 203 96Q183 105 161 94" fill="#478c73"/>
    <g fill={wet?'#7399bd':cloudy?'#f6fafc':'#fff'}>
      <path d="M8 43Q6 28 22 28Q28 2 53 15Q73 1 83 24Q111 23 111 43Z"/>
      {(wet||cloudy)&&<path d="M123 49Q111 27 140 24Q153 1 175 18Q201-4 217 26Q244 23 248 49Z"/>}
    </g>
    {wet&&<g className="jsci-drizzle" stroke="#185f9b" strokeWidth="2.7" strokeLinecap="round">
      {Array.from({length:40},(_,i)=><path key={i} d={'M'+(23+(i%8)*30-4*Math.floor(i/8))+' '+(27+(i%2)*8+23*Math.floor(i/8))+'l-2 11'}/>)}
    </g>}
    {weather==='missed'?<>
      <rect width="250" height="143" fill="#f7d1a7"/>
      {[0,1,2,3,4,5].map(i=><path key={i} d={'M'+(14+i*41)+' 0v138'} stroke="#efb07f" strokeWidth="15"/>)}
      <path d="M125 0V136" stroke="#9b654c" strokeWidth="3"/>
      <rect x="58" y="48" width="134" height="44" rx="13" fill="#fff9ef"/>
      <text x="125" y="77" textAnchor="middle" fill="#74411f" fontSize="21" fontWeight="680">早上没看</text>
    </>:<path d="M125 0V132" stroke="#fffaf0" strokeWidth="6"/>}
    <rect x="4" y="4" width="242" height="135" rx="10" fill="none" stroke="#c38c5d" strokeWidth="8"/>
    <rect x="2" y="130" width="246" height="11" rx="5" fill="#f3be7b" stroke="#ad713e" strokeWidth="2"/>
  </svg>
}

function WeatherCalendar(){
  const [week,switchWeek]=useState(0)
  const [day,select]=useState(0)
  const [afternoon,toggle]=useState(false)
  const [entries,setEntries]=useState<(Weather|null)[]>(()=>weekName.map(()=>null))
  const [warn,notify]=useState('')
  const data=weatherWeeks[week]
  const expected=data[day]
  const seen=afternoon?(expected==='rain'?'dry':'rain'):expected
  const checked=entries.filter((e,i)=>e===data[i]).length
  const done=checked===7
  const counts=weatherMarks.map(kind=>entries.filter((e,i)=>e===kind&&e===data[i]).length)
  function openDate(i:number){
    select(i)
    toggle(false)
    notify('')
  }
  function stamp(mark:Weather){
    if(afternoon){
      notify('这是下午的窗景。先回到早上，才能给早上的日历盖章。')
      return
    }
    const revised=entries.map((old,i)=>i===day?mark:old)
    setEntries(revised)
    if(mark!==expected){
      notify(expected==='missed'?'窗帘拉着，早上没看。下午的天不能补早上的记录，换个记号。':
        mark==='missed'?'这天早上看过窗外。找找云下面有没有一条条落下的雨。':
          expected==='rain'?'看屋顶前一条条落下的雨。给下雨的早上盖什么章？':'天空里没有落下的雨线。天上有云也不一定在下雨。')
      return
    }
    const next=revised.findIndex((s,i)=>s!==data[i])
    if(next<0)notify('')
    else{
      notify(weekName[day]+'记好了。再看'+weekName[next]+'早上，给它盖个章。')
      select(next)
    }
  }
  const message=warn||(afternoon?'下午和早上可能不同。日历只记早上，不能用下午的天气替早上作证。':
    done?'一周记好了！早上看到下雨 '+counts[0]+' 次，没下雨 '+counts[1]+' 次，还有 '+counts[2]+' 次没看。问号要单独数。':
      '点日历选早上。看到雨盖雨滴，没下雨盖圆圈，没看就盖问号。')
  return <LabPanel title={'早上八点的天气 · '+checked+'/7'} done={done&&!afternoon} message={message} side={
    <button type="button" onClick={()=>{switchWeek((week+1)%weatherWeeks.length);setEntries(weekName.map(()=>null));openDate(0)}}><Shuffle size={16} aria-hidden/>换一周</button>}>
    <div className="jsci-diary">
      <WindowView weather={seen} cloudy={(week+day)%2===1}/>
      <div><strong>{weekName[day]}{afternoon?'下午':'早上'}</strong>
        <button type="button" onClick={()=>{toggle(!afternoon);notify('')}}><Eye size={17} aria-hidden/>{afternoon?'回到早上':'看看下午'}</button>
      </div>
    </div>
    <div className="jsci-week" role="group" aria-label="一周天气格">
      {weekName.map((name,i)=>{
        const current=entries[i]
        const error=current!==null&&current!==data[i]
        return <button type="button" key={name} className="jsci-date" aria-current={day===i?'date':undefined}
          data-error={error} aria-label={name+(current?'，'+weatherNames[current]+(error?'，再看看':'，已记'):'，空格')} onClick={()=>openDate(i)}>
          {name}{error?'!':''}<span>{current?<Stamp kind={current} size={21}/>:<Minus color="#8a9bbb" size={16} aria-hidden/>}</span>
        </button>
      })}
    </div>
    <div className="jsci-stamp" role="group" aria-label="给早上盖章">
      {weatherMarks.map(mark=><button type="button" key={mark} onClick={()=>stamp(mark)}>
        <Stamp kind={mark}/>{weatherNames[mark]}
      </button>)}
    </div>
    <div className="jsci-counts" aria-label="已经核对的记号">
      {weatherMarks.map((mark,i)=><b key={mark}><Stamp kind={mark} size={17}/>{['下雨','没雨','没看'][i]} {counts[i]}</b>)}
    </div>
  </LabPanel>
}


// The two samples share one drop size and observation time. The larger
// sample spreads farther on the lid while its underside stays dry.
function Sample({paper,large,wet,tick,back}:{
  paper:boolean,large:boolean,wet:boolean,tick:number,back:boolean,
}){
  const spread=tick/10
  const size=large?1.17:.86
  const radius=size*(15+20*spread)
  const showPatch=wet&&paper&&(!back||tick===10)
  return <svg viewBox="0 0 176 148" aria-hidden="true">
    <rect width="176" height="148" fill={back?'#e8e3fb':'#e0f0ff'}/>
    <ellipse cx="88" cy="128" rx="72" ry="10" fill="#99b5d8" opacity=".29"/>
    {paper?<g transform="rotate(-6 88 80)">
      <rect x="25" y="32" width="126" height="103" rx="5" fill="#c4d6de" stroke="#7496a8" strokeWidth="2"/>
      <rect x="25" y="27" width="126" height="103" rx="5" fill={back?'#f8f5ed':'#fffefa'} stroke="#839eab" strokeWidth="2"/>
      <rect x="31" y="33" width="114" height="91" rx="3" fill="none" stroke="#a3bbc8" strokeDasharray="3 3" strokeWidth="2"/>
      {Array.from({length:24},(_,i)=><path d={'M'+(40+18*(i%6))+' '+(46+21*Math.floor(i/6))+'l4-3 4 3-4 3Z'} fill="none" stroke="#d4e2ea" strokeWidth="1.5" key={i}/>)}
      {showPatch&&<g transform={'translate(88 79) scale('+(radius*(back ? .021 : .026))+')'}>
        <path d="M-31-17C-39-35-12-38-3-34Q19-44 25-24Q45-17 33 2Q44 21 19 25Q9 42-7 32Q-25 39-28 19Q-48 9-31-17Z"
          fill="#82cbf0" stroke="#3b95ca" strokeWidth="2" opacity=".82"/>
        <path d="M-16-14Q-6-26 8-18Q26-10 17 9Q9 22-10 17Q-25 5-16-14" fill="#50afe1" opacity=".68"/>
      </g>}
    </g>:<g>
      <ellipse cx="88" cy="85" rx="70" ry="51" fill="#6cb7a7" stroke="#2c7c77" strokeWidth="2.5"/>
      <ellipse cx="88" cy="78" rx="70" ry="51" fill={back?'#b5e1cf':'#d1f7e9'} stroke="#33867b" strokeWidth="2.5"/>
      <ellipse cx="88" cy="78" rx="59" ry="41" fill={back?'#cef6e8':'#97dfca'} stroke="#60ac99" strokeWidth="2.3"/>
      <path d="M36 47Q60 26 102 33M128 112L139 104" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round"/>
      {back&&<path d="M61 72H114M61 84H114" stroke="#a2d2ba" strokeWidth="4" strokeLinecap="round"/>}
      {wet&&!back&&<g className="jsci-droplet">
        <ellipse cx="88" cy="80" rx={size*(17+spread*(large?17:6))} ry={size*(13+spread*3)}
          fill="#6dc8fc" stroke="#1d7db9" strokeWidth="2.5"/>
        <ellipse cx="80" cy="75" rx={size*(6+spread*3)} ry="3.5" fill="white"/>
        <path d="M91 88L98 84" stroke="#c5eeff" strokeLinecap="round" strokeWidth="3"/>
      </g>}
    </g>}
    {!wet&&<g>
      <path d="M118-4L94 17Q75 10 70 24Q73 38 91 34Q105 31 105 23L135-3" stroke="#6384aa" strokeWidth="2" fill="#bdd5ea"/>
      <ellipse cx="87" cy="25" rx="12" ry="5" fill="#63bef8" stroke="#307cb6" strokeWidth="1.8"/>
      <WaterBead x={86} y={53} r={10*size}/>
    </g>}
    {paper&&wet&&!back&&tick<5&&<g className="jsci-droplet">
      <ellipse cx="87" cy="80" rx={size*(15-tick*2)} ry={size*(10-tick)} fill="#63bef8" stroke="#2379b3" strokeWidth="2"/>
      <ellipse cx="83" cy="76" rx="4" ry="2.2" fill="white"/>
    </g>}
  </svg>
}

function Droplets(){
  const [large,changeSize]=useState(false)
  const [wet,drip]=useState([false,false])
  const [tick,count]=useState(0)
  const [back,turn]=useState([false,false])
  const [seen,check]=useState([false,false])
  const [hint,tell]=useState('')
  const ready=wet.every(Boolean)
  const done=seen.every(Boolean)
  function change(){
    changeSize(!large)
    drip([false,false])
    count(0)
    turn([false,false])
    check([false,false])
    tell('')
  }
  function setTime(t:number){
    count(t)
    if(t!==10){turn([false,false]);check([false,false])}
    tell('')
  }
  function press(i:number){
    if(!wet[i]){
      drip(wet.map((w,k)=>w||k===i))
      tell(wet[1-i]?'两边各一滴。推动滑块或点“数 5 下”，一起数到十。':
        '这边有一滴了。用同一把小勺给另一边也滴一滴。')
    }else if(tick<10){
      tell(ready?'先一起数到十，再翻面。只看水摊得多宽，能知道水透过去了吗？':'这边已经有一滴了。要公平比较，给另一边滴同样多。')
    }else{
      turn(back.map((b,k)=>i===k?!b:b))
      check(seen.map((s,k)=>s||k===i))
      tell(back[i]?'这一面是正面。再翻开另一块，看看它的背面。':
        i?'塑料片背面是干的。再翻开纸巾看看。':'纸巾背面也有湿痕。再翻开塑料片看看。')
    }
  }
  const message=done?'纸巾两面都湿了，水进入了纸里。塑料片正面有水，背面仍干。水摊开和透过去是两件事。':
    hint||(tick===10?'数到十了。点两张图翻到背面，看看哪里也有湿痕。':
      ready?'看正面的水珠和湿痕怎样变。一起数到十，再翻面看。':'这是图上实验。点两把小勺，各滴一滴一样大的清水。')
  return <LabPanel title={large?'大水滴比一比':'小水滴比一比'} message={message} done={done} side={
    <button type="button" onClick={change}><Droplet size={16} aria-hidden/>{large?'换小水滴':'换大水滴'}</button>}>
    <div className="jsci-pair">
      {['纸巾','塑料片'].map((name,i)=>{
        const action=!wet[i]?'滴一滴':tick<10?'已滴一滴':back[i]?'翻回正面':'翻看背面'
        const description=!wet[i]?'正面':back[i]?(i?'背面干':'背面湿'):i?'正面有水':tick<5?'正面有水':'正面湿痕'
        return <button type="button" className="jsci-tile" key={name} data-good={seen[i]||undefined} onClick={()=>press(i)}>
          <b>{name}</b>
          <Sample paper={i===0} large={large} wet={wet[i]} tick={tick} back={back[i]}/>
          <small>{seen[i]&&<Check size={15} aria-hidden/>}{description}</small>
          <b>{tick===10?<RotateCw size={15} aria-hidden/>:!wet[i]?<Droplet size={15} aria-hidden/>:null}{action}</b>
        </button>
      })}
    </div>
    <div className="jsci-clock">
      <div className="jsci-beads" aria-hidden="true">{Array.from({length:10},(_,i)=><i key={i} data-on={i<tick}/>)}</div>
      <div className="jsci-progress">
        <b>数到 {tick}</b>
        <input type="range" min={0} max={10} step={1} value={tick} disabled={!ready} aria-label="一起数到十"
          aria-valuetext={'数到 '+tick} onChange={e=>setTime(Number(e.currentTarget.value))}/>
        <button type="button" disabled={!ready||tick===10} onClick={()=>setTime(Math.min(10,tick+5))}>{tick===10?'数完了':'数 '+Math.min(5,10-tick)+' 下'}</button>
      </div>
    </div>
  </LabPanel>
}

export const activities={
  'physics-pole':MagnetRail,
  'chemistry-material':Materials,
  'chemistry-air-space':AirSpace,
  'earth-diary':WeatherCalendar,
  'chemistry-drop':Droplets,
}
