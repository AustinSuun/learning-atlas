import {useState, type ReactNode} from 'react'
import {
  ArrowLeft, ArrowRight, BedSingle, CalendarDays, Camera, Check, Circle, CircleDashed,
  Coffee, CornerUpRight, Focus, MoonStar, MoveRight, Paintbrush, RefreshCw,
  Shapes, Sparkles, Stamp, Wind,
} from 'lucide-react'
import './youngNature.css'

function Nature({title,action,children,message,done=false}:{
  title:string,action?:ReactNode,children:ReactNode,message:string,done?:boolean,
}){
  return <div className="yn">
    <div className="yn-heading"><strong>{title}</strong>{action}</div>
    {children}
    <p role="status" className={'yn-note'+(done?' yn-good':'')}>
      {done?<Check size={18} aria-hidden/>:<Sparkles size={17} aria-hidden/>}
      <span>{message}</span>
    </p>
  </div>
}

function CloudShape({x,y,size=1,color='#fff'}:{x:number,y:number,size?:number,color?:string}){
  return <path transform={'translate('+x+' '+y+') scale('+size+')'} fill={color}
    d="M0 0C-6-17 10-23 19-21C24-45 54-45 58-20C75-25 84-10 81 0Z"/>
}

function Lawn(){
  return <>
    <rect width="360" height="180" fill="#dcf3ff"/>
    <CloudShape x={13} y={33} size={0.57}/><CloudShape x={182} y={54} size={0.75}/>
    <CloudShape x={294} y={25} size={0.5}/>
    <path d="M0 124Q55 75 183 118Q305 75 360 118V180H0Z" fill="#b8e8bf"/>
    <path d="M0 132Q98 109 210 131Q315 116 360 130V180H0Z" fill="#8ed5b2"/>
    <path d="M0 147Q97 127 183 144Q275 159 360 128V180H0Z" fill="#d4efae"/>
    {[19,47,155,200,316,346].map((x,i)=><g key={x} transform={'translate('+x+' '+(150+i%3*6)+')'}>
      <path d="M-4-3L0 2L3-6" fill="none" stroke="#65b284" strokeWidth="2.4" strokeLinecap="round"/>
      {i%2===0&&<><circle cy="-6" r="4" fill="#fffef0"/><circle cy="-6" r="2" fill="#ffa140"/></>}
    </g>)}
  </>
}

function FlagScene({direction}:{direction:number}){
  // Mirror each clue around its own support so the two photos keep the same viewpoint.
  return <>
    <Lawn/>
    <ellipse cx="88" cy="149" rx="21" ry="5" fill="#76bb85"/>
    <path d="M88 146V35" fill="none" stroke="#895936" strokeWidth="7" strokeLinecap="round"/>
    <path d="M87 142V39" fill="none" stroke="#e8ba76" strokeWidth="2.5"/>
    <circle cx="88" cy="31" r="7" fill="#ffc95d" stroke="#b77431" strokeWidth="2"/>
    <g transform={'translate(88 43) scale('+(direction||1)+' 1)'}>
      <path fill="#f47b5c" stroke="#bb472f" strokeWidth="2.3" strokeLinejoin="round"
        d={direction?'M3 0Q26-12 52-1Q68 4 81-5L68 18L80 36Q57 45 42 35Q25 27 3 36Z':'M3 0Q26 8 23 29L16 66L9 55L3 64Z'}/>
      <path fill="#ffcf81" d={direction?'M17 5Q25 2 32 3V27Q25 26 17 28Z':'M9 13Q17 18 17 34L10 38Z'}/>
      {direction!==0&&<circle cx="49" cy="17" r="7" fill="#fff4cb"/>}
    </g>
    <ellipse cx="270" cy="150" rx="29" ry="6" fill="#75b583"/>
    <g transform={'translate(270 149) scale('+(direction||1)+' 1)'}>
      <g transform={'rotate('+(direction?24:0)+')'}>
        <path d="M0 0Q-8-54 0-106" fill="none" stroke="#795532" strokeWidth="7" strokeLinecap="round"/>
        <path d="M-4-48L-40-81M-4-72L22-103M-4-37L23-50" fill="none" stroke="#826242" strokeWidth="4.5" strokeLinecap="round"/>
        {[[0,-108,22],[-39,-84,-47],[25,-101,54],[28,-51,82],[-23,-63,-52],[-11,-93,-15],[14,-78,20]].map(([x,y,a],i)=>
          <g key={i} transform={'translate('+x+' '+y+') rotate('+(a+(direction?15:0))+')'}>
            <path d="M0 15Q-25-5 0-23Q25-3 0 15Z" fill={['#229875','#459f43','#7fbc43'][i%3]} stroke="#2c8051" strokeWidth="1.6"/>
            <path d="M0 14V-10" stroke="#c2e483" strokeWidth="2" strokeLinecap="round"/>
          </g>)}
      </g>
    </g>
  </>
}

function Observe(){
  const [moment,setMoment]=useState(0)
  const [photos,setPhotos]=useState([false,false])
  const dir=[1,-1,0][moment]
  const full=photos.every(Boolean)
  const sights=dir?['旗角朝'+(dir>0?'右':'左'),'树梢向'+(dir>0?'右':'左')+'弯']:['小旗垂下来','树梢直直的']
  const message=full?(dir?'小旗和树梢都朝'+(dir>0?'右':'左')+'。我猜也许有风。哪一句是照片里看得到的？':'小旗垂下，树梢直直的。可以猜这会儿风很小。')
    :photos.some(Boolean)?'拍到了'+sights[photos[0]?0:1]+'。先别急着猜风，另一边有什么线索？'
      :'点小旗和树梢各拍一张。只说图上看得见的样子。'
  return <Nature title="谁能拍到风？" message={message} done={full} action={
    <button type="button" onClick={()=>{setMoment((moment+1)%3);setPhotos([false,false])}}>
      <RefreshCw size={16} aria-hidden/>换个时候
    </button>}>
    <div className="yn-camera">
      <svg viewBox="0 0 360 180" role="img" aria-label={sights.join('，')}><FlagScene direction={dir}/></svg>
      {['小旗','树梢'].map((name,i)=>
        <button type="button" key={name} aria-label={photos[i]?'收起'+name+'照片':'给'+name+'拍照'} aria-pressed={photos[i]}
          onClick={()=>setPhotos(photos.map((p,j)=>i===j?!p:p))}>
          <Focus size={22} aria-hidden/>
          <span>{photos[i]?<Check size={16} aria-hidden/>:<Camera size={16} aria-hidden/>}{photos[i]?'收起照片':'拍'+name}</span>
        </button>)}
    </div>
    <div className="yn-album">
      {photos.map((p,i)=><div className={p?'yn-print':''} key={i}>
        {p?<svg viewBox={(i?180:0)+' 7 180 149'} aria-hidden><FlagScene direction={dir}/></svg>:<Camera size={22} aria-hidden/>}
        <span>{p?sights[i]:i?'树梢照片':'小旗照片'}</span>
      </div>)}
    </div>
  </Nature>
}

function Bunny({shade=false}:{shade?:boolean}){
  const fur=shade?'#655e82':'#fff8ec'
  const edge=shade?fur:'#a96142'
  return <g fill={fur} stroke={edge} strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy="15" rx="18" ry="19"/>
    {[-1,1].map(s=><g key={s} transform={'scale('+s+' 1)'}>
      <ellipse cx="13" cy="-25" rx="8" ry="20" transform="rotate(16 13 -25)"/>
      {!shade&&<path d="M11-20L15-34" stroke="#ffb19f" strokeWidth="5"/>}
      <ellipse cx="12" cy="29" rx="10" ry="6"/>
    </g>)}
    <ellipse cy="-5" rx="23" ry="18"/>
    {!shade&&<>
      <ellipse cy="19" rx="10" ry="10" fill="#ffddad" stroke="none"/>
      <path d="M-15 9L0 14L15 9V18L0 14L-15 18Z" fill="#5c8be4" stroke="#335ab5"/>
      <circle cy="14" r="3.8" fill="#f8c054" stroke="#a56431"/>
      {[-1,1].map(s=><g key={s} transform={'scale('+s+' 1)'} stroke="none">
        <circle cx="8" cy="-6" r="2.8" fill="#523438"/><ellipse cx="14" cy="-1" rx="4" ry="2.8" fill="#ffb9a7"/>
      </g>)}
      <path d="M-3-3H3L0 0Z" fill="#a25043" strokeWidth="1"/>
      <path d="M-5 2Q-3 5 0 2Q3 5 5 2" strokeWidth="1.6" fill="none"/>
    </>}
  </g>
}

function Shadow(){
  const [pos,setPos]=useState(1)
  const [toy,setToy]=useState(true)
  const [explored,setExplored]=useState(0)
  const lamp=60+pos*120
  // Project the line from the lamp through the centre of the puppet onto the wall.
  const shadow=180+(180-lamp)*.75
  const message=!toy?'小兔不挡光了，墙上亮起来。放回去看看。':pos===1?'灯和兔子排成一线。先猜一猜，再把灯挪到一边。':
    '小灯在'+(pos===0?'左':'右')+'边，影子跑到'+(pos===0?'右':'左')+'边。'+(explored===3?'只有灯换了位置，小兔还在中间。':'把灯移到另一边试试。')
  return <Nature title="小兔影子剧场" action={
    <button type="button" onClick={()=>{
      if(!toy&&pos!==1)setExplored(explored|(pos===0?1:2))
      setToy(!toy)
    }}>{toy?'抱走小兔':'放回小兔'}</button>
  } message={message} done={explored===3&&toy}>
    <div className="yn-theatre">
      <svg viewBox="0 0 360 238" role="img" aria-label={'灯在'+['左边','中间','右边'][pos]+(toy?'，影子在'+['右边','中间','左边'][pos]:'，墙上没有兔影')}>
        <rect width="360" height="238" fill="#c8d9f6"/>
        <rect x="16" y="7" width="328" height="100" rx="13" fill="#f8ecd0" stroke="#a7b0cb" strokeWidth="3"/>
        <path d="M0 109H360V238H0Z" fill="#a9bee7"/>
        <path d="M0 110H360M0 171H360" stroke="#8ba4d5" strokeWidth="2"/>
        <path d={'M'+lamp+' 198L'+(shadow-86)+' 67Q'+shadow+' 1 '+(shadow+86)+' 67Z'} fill="#ffdf86" opacity=".67"/>
        <ellipse cx={shadow} cy="58" rx="81" ry="48" fill="#fff7cb"/>
        {toy&&<>
          <g transform={'translate('+shadow+' 61) scale(1.08)'}><Bunny shade/></g>
          <ellipse cx="180" cy="152" rx="35" ry="6" fill="#6a7ca8" opacity=".48"/>
          <g transform="translate(180 118) scale(.93)"><Bunny/></g>
        </>}
        <g transform={'translate('+lamp+' 198) rotate('+((1-pos)*56)+')'}>
          <rect x="-10" y="1" width="20" height="35" rx="5" fill="#395ca9" stroke="#244582" strokeWidth="2"/>
          <path d="M-18-4H18L10 10H-10Z" fill="#638edd" stroke="#244582" strokeWidth="2.4" strokeLinejoin="round"/>
          <rect x="-19" y="-7" width="38" height="7" rx="3" fill="#ffe082" stroke="#b1712a" strokeWidth="2"/>
          <circle cy="18" r="4" fill="#f5f6ff"/>
        </g>
      </svg>
    </div>
    <div className="yn-row" role="group" aria-label="挪动小灯">
      {['灯在左','灯居中','灯在右'].map((label,i)=><button key={i} type="button" aria-pressed={pos===i}
        onClick={()=>{setPos(i);if(toy&&i!==1)setExplored(explored|(i===0?1:2))}}>
        {i===0&&<ArrowLeft size={16} aria-hidden/>}{label}{i===2&&<ArrowRight size={16} aria-hidden/>}
      </button>)}
    </div>
  </Nature>
}

const blockName=['红圆块','红方块','蓝圆块','蓝方块']
function Block({index}:{index:number}){
  const red=index<2, round=index%2===0
  const dark=red?'#ae3b34':'#2653a6'
  return <svg viewBox="0 0 62 64" aria-hidden>
    <g fill={red?'#f8755f':'#5a94eb'} stroke={dark} strokeWidth="2.3">
      {round?<circle cx="31" cy="32" r="26"/>:<rect x="6" y="7" width="50" height="50" rx="5"/>}
      <path d={round?'M13 23Q19 10 34 11':'M11 22V12H31'} stroke={red?'#ffbca4':'#a9d5ff'} strokeWidth="3.5" strokeLinecap="round" fill="none"/>
    </g>
    <g fill="white">
      {red?<><circle cx="23" cy="34" r="5"/><circle cx="39" cy="34" r="5"/></>:
        <path d="M19 29H43M19 39H43" stroke="white" strokeWidth="5.5" strokeLinecap="round"/>}
    </g>
  </svg>
}
const sortRows=[[0,3,1,2],[3,2,0,1],[1,0,2,3],[2,1,3,0]]
const ruleNames=[['红色','蓝色'],['圆形','方形']]
function SortBlocks(){
  const [rule,setRule]=useState(0)
  const [round,setRound]=useState(0)
  const [moved,move]=useState<number[]>([])
  const [pick,choose]=useState(0)
  const [mistake,miss]=useState(false)
  const [completed,mark]=useState(0)
  const done=moved.length===4
  const queue=sortRows[round]
  const group=(b:number)=>rule?b%2:Math.floor(b/2)
  const first=ruleNames[rule][0]
  const second=ruleNames[rule][1]
  function sortInto(side:number){
    if(done)return
    if(group(pick)!==side){miss(true);return}
    const next=[...moved,pick]
    move(next)
    choose(queue.find(n=>!next.includes(n))??pick)
    miss(false)
    if(next.length===4)mark(completed|(1<<rule))
  }
  function arrange(r:number){
    const next=(round+1)%sortRows.length
    setRule(r);setRound(next);move([]);choose(sortRows[next][0]);miss(false)
  }
  const instruction=rule?'看边，圆圆的还是方方的？':'看颜色，红底点点还是蓝底条纹？'
  const message=done?(completed===3?'两种都装好了！红圆块的邻居换成了谁？':
    '小车装好了！再按'+(rule?'颜色':'形状')+'分一次，看看谁会换车。'):
    mistake?blockName[pick]+'还在等。'+instruction:
      moved.length?'装上了'+blockName[moved[moved.length-1]]+'。请给'+blockName[pick]+'找车。':
        '点一块积木，再点小车。'+instruction
  return <Nature title="积木坐哪辆车？" done={done} message={message}
    action={<div className="yn-toggle" role="group" aria-label="积木分组规则">
      {['按颜色','按形状'].map((name,r)=><button key={r} type="button" aria-pressed={rule===r}
        onClick={()=>{if(r!==rule)arrange(r)}}>
        {r?<Shapes size={16} aria-hidden/>:<Paintbrush size={16} aria-hidden/>}{name}
      </button>)}
    </div>}>
    <div className="yn-train">
      <div className="yn-tray" role="group" aria-label="待装车的积木">
        {done?<button type="button" onClick={()=>arrange(1-rule)}><RefreshCw size={16} aria-hidden/>改按{rule?'颜色':'形状'}分</button>:
          queue.map(b=>moved.includes(b)?<span key={b} aria-hidden><Check size={20}/></span>:
            <button type="button" key={b} className="yn-pick" aria-label={'选'+blockName[b]} aria-pressed={pick===b}
              onClick={()=>{choose(b);miss(false)}}><Block index={b}/></button>)}
      </div>
      <div className="yn-bins">
        {[first,second].map((title,i)=>{
          const occupants=moved.filter(b=>group(b)===i)
          return <button key={i} type="button" className="yn-wagon" disabled={done} onClick={()=>sortInto(i)}
            aria-label={title+'小车，已有'+(occupants.map(b=>blockName[b]).join('和')||'零块积木')}>
            <span className="yn-seat">{[0,1].map(j=><span key={j}>
              {occupants[j]!=null?<Block index={occupants[j]}/>:<span/>}
            </span>)}</span>
            <span className="yn-wagon-body">
              {rule?<span aria-hidden className={'yn-token '+(i?'yn-box':'yn-disc')}/>:
                <span aria-hidden className={'yn-token '+(i?'yn-stripe':'yn-dots')}/>}
              {title}车
            </span>
            <span className="yn-wheels" aria-hidden><i/><i/></span>
          </button>
        })}
      </div>
    </div>
  </Nature>
}

function Sprout({stage}:{stage:number}){
  return <g strokeLinecap="round">
    <path d="M0 0Q-4-48 4-89M-1-33L-26-61M2-53L22-81" fill="none" stroke="#87552f" strokeWidth="8"/>
    <path d="M1-2Q-1-34 4-82" fill="none" stroke="#ce9057" strokeWidth="2.5"/>
    <path d="M-7-20H6" stroke="#ed8660" strokeWidth="6"/>
    {stage===0?<path d="M4-83Q-15-101 7-112Q22-90 4-83Z" fill="#a4cd42" stroke="#668e2d" strokeWidth="2.2"/>:
      [[4,-87,-55],[4,-87,50],[-25,-60,-67],[-25,-60,-6],[20,-77,62],[20,-77,16],[0,-40,70]].slice(0,stage===1?2:7)
        .map(([x,y,a],i)=><g key={i} transform={'translate('+x+' '+y+') rotate('+a+')'}>
          <path d="M0 0C-19-8-13-34 0-40C14-33 19-9 0 0Z" fill={['#8ec945','#57b36c','#2f9d62'][i%3]} stroke="#297d4b" strokeWidth="1.8"/>
          <path d="M0-2V-29M0-14L7-21M0-21L-5-27" stroke="#d3ed94" strokeWidth="1.8" fill="none"/>
        </g>)}
    {stage===2&&<g transform="translate(-21 -49)">
      <path d="M0-9L-3-14" stroke="#834728" strokeWidth="3"/>
      <circle r="11" fill="#ffa334" stroke="#bd631b" strokeWidth="2"/><circle cx="-3" cy="-4" r="2.5" fill="#ffed9f"/>
    </g>}
  </g>
}

function Growing(){
  const [stage,advance]=useState(0)
  const [turns,spin]=useState(0)
  const [wind,lastWind]=useState(false)
  const labels=['初春','过了几天','几个月后']
  const findings=['枝头有一个小芽。','原来的芽张开了，长出两片叶子。','又有了新叶和果子。']
  const hint=wind?'风车转了一截，还是那四片纸。'+(stage===0?'翻翻日历，看看同一根树枝。':'小树哪里和初春不一样了？'):
    stage===0?'先看看系红绳的小树。送阵风，再翻翻日历。':findings[stage]+(turns?'风车会转，谁自己长出了新东西？':'点“送阵风”，比比两种变化。')
  return <Nature title="风车转，小树长" done={turns>0&&stage>0} message={hint}
    action={<span className="yn-time">{labels[stage]}</span>}>
    <div className="yn-land">
      <svg viewBox="0 0 360 180" role="img" aria-label={labels[stage]+'，'+findings[stage]+'纸风车仍有四片叶片。'}>
        <Lawn/>
        <ellipse cx="87" cy="153" rx="34" ry="6" fill="#8ebd75"/>
        <ellipse cx="248" cy="154" rx="39" ry="6" fill="#8ebd75"/>
        <rect x="83" y="70" width="8" height="82" rx="4" fill="#c08851" stroke="#98602f" strokeWidth="1.8"/>
        <g transform="translate(87 76)">
          <g className="yn-pinwheel" style={{transform:'rotate('+(turns*139)+'deg)'}}>
            {['#ed7357','#396bd6','#f4b730','#38a48f'].map((fill,i)=><g key={i} transform={'rotate('+i*90+')'}>
              <path d="M0 0L-25-45L21-43L19-17Z" fill={fill} stroke="#324c6f" strokeWidth="1.8" strokeLinejoin="round"/>
              <path d="M0 0L21-43L19-17Z" fill="#fff" opacity=".42"/>
            </g>)}
          </g>
          <circle r="7" fill="#fff6cd" stroke="#a76d33" strokeWidth="2"/>
        </g>
        <g transform="translate(248 151)"><Sprout stage={stage}/></g>
      </svg>
    </div>
    <div className="yn-row">
      <button type="button" onClick={()=>{spin(turns+1);lastWind(true)}}><Wind size={19} aria-hidden/>送阵风</button>
      <button type="button" onClick={()=>{advance((stage+1)%3);lastWind(false)}}>
        <CalendarDays size={18} aria-hidden/>{stage===2?'回看初春':'翻翻日历'}
      </button>
    </div>
  </Nature>
}

const dayNames=['第一天','第二天']
const timeNames=['早饭后','睡觉前']
const cloudy=[true,false,false,true]

function WindowView({slot}:{slot:number}){
  const night=slot%2===1
  return <svg viewBox="0 0 226 148" role="img" aria-label={dayNames[Math.floor(slot/2)]+timeNames[slot%2]+'，'+(night?'天色深':'天色亮')+(cloudy[slot]?'，有云':'，没有云')}>
    <rect x="5" y="5" width="216" height="138" rx="11" fill={night?'#273a72':'#9edcff'}/>
    {night&&[[31,26],[113,19],[157,49],[195,28],[80,54],[39,70],[128,63]].map(([x,y],i)=>
      <path key={i} transform={'translate('+x+' '+y+')'} d="M0-5L1-1L5 0L1 1L0 5L-1 1L-5 0L-1-1Z" fill="#ffdc80"/>)}
    {cloudy[slot]&&<>
      <CloudShape x={24} y={62} size={1.05} color={night?'#a4b3e2':'#fff'}/>
      <CloudShape x={129} y={46} size={.76} color={night?'#a4b3e2':'#fff'}/>
    </>}
    <path d="M5 103Q34 60 108 96Q162 49 221 91V141H5Z" fill={night?'#344f77':'#73c99b'}/>
    <path d="M5 108Q43 91 107 110Q176 86 221 106V142H5Z" fill={night?'#203459':'#379c83'}/>
    <g transform="translate(86 91)">
      <rect x="-24" width="72" height="48" fill={night?'#6476a2':'#ffebc9'}/>
      <path d="M-33 5L12-23L57 5Z" fill={night?'#8a5270':'#ed785c'} stroke={night?'#d495a7':'#c0543c'} strokeWidth="1.7" strokeLinejoin="round"/>
      <path d="M5 49V25Q13 17 21 25V49Z" fill="#815743"/>
      {[-12,32].map(x=><rect key={x} x={x-3} y="14" width="13" height="15" rx="2" fill={night?'#ffe497':'#71b7db'} stroke="#3b557a" strokeWidth="1.8"/>)}
    </g>
    {[39,174].map(x=><g key={x} transform={'translate('+x+' 124)'}>
      <path d="M0 13V-35" stroke="#855139" strokeWidth="6"/>
      <path d="M-18-8L0-53L18-8Z" fill={night?'#19515b':'#297959'} stroke={night?'#173c56':'#286948'} strokeWidth="2"/>
    </g>)}
    <rect x="5" y="5" width="216" height="138" rx="11" fill="none" stroke="#ab6c45" strokeWidth="9"/>
    <path d="M10 9H211M7 139H218" stroke="#f0bd7d" strokeWidth="5" strokeLinecap="round"/>
    <path d="M6 10H36Q21 57 12 74Q23 99 29 131H6ZM220 10H190Q205 57 214 74Q203 99 197 131H220Z"
      fill="#f6b267" stroke="#ae683f" strokeWidth="1.6"/>
  </svg>
}

function SkyDiary(){
  const [slot,setSlot]=useState(0)
  const [recorded,save]=useState<number[]>([])
  const [justSaved,stamp]=useState(false)
  const done=recorded.length===4
  const read=(next:number)=>{setSlot(next);stamp(false)}
  const night=slot%2===1
  const caption=dayNames[Math.floor(slot/2)]+' · '+timeNames[slot%2]
  let message='看窗外。点“盖章”把天色留在本子里，再选另一格。'
  if(done)message='两晚都比早上暗。第一晚和第二晚，哪晚有云？点格子再看。'
  else if(justSaved)message='记下了'+timeNames[slot%2]+'的天空。'+(recorded.length===2&&recorded.every(i=>i<2)?'第一天记好了，看看第二天。':'点一个空格，换个时候看同一扇窗。')
  else if(recorded.includes(slot))message='这是'+dayNames[Math.floor(slot/2)]+timeNames[slot%2]+'留下的画。看看还缺哪一格。'
  return <Nature title="我的天空小画册" done={done} message={message}>
    <div className="yn-diary">
      <div className="yn-window">
        <b>{night?<MoonStar size={17} aria-hidden/>:<Coffee size={17} aria-hidden/>}{caption}</b>
        <WindowView slot={slot}/>
        <button type="button" className="yn-ink" onClick={()=>{
          if(!recorded.includes(slot)){save([...recorded,slot]);stamp(true)}
          else read((slot+1)%4)
        }}>
          {recorded.includes(slot)?<><MoveRight size={17} aria-hidden/>再看一格</>:<><Stamp size={18} aria-hidden/>盖章</>}
        </button>
      </div>
      <div className="yn-pages">
        {dayNames.map((day,j)=><div key={day} className="yn-day">
          <b>{day}</b>
          {timeNames.map((time,i)=>{
            const id=2*j+i, kept=recorded.includes(id)
            return <button type="button" key={id} aria-label={day+time+(kept?'，已盖章':'，还没盖章')}
              aria-pressed={id===slot} onClick={()=>read(id)}>
              {kept?<WindowView slot={id}/>:<span className="yn-blank" aria-hidden>＋</span>}
              <span>{i?<BedSingle size={15} aria-hidden/>:<Coffee size={14} aria-hidden/>}{i?'晚':'早'}</span>
            </button>
          })}
        </div>)}
      </div>
    </div>
  </Nature>
}

// The stone, the outline visible to the child and the ladybird use one ordered path.
type Point=[number,number]
const stoneShapes:Point[][]=[
  [[0,-40],[60,-16],[31,41],[-57,27],[-39,-14]],
  [],[],[[0,-45],[52,35],[-63,18]],[[0,-37],[48,-37],[58,14],[31,39],[-50,24],[-54,-29]],[],
]
const stoneColors=['#7f94ad','#7f94ad','#c48553','#c48553','#769482','#769482']
const stoneNames=['灰蓝','灰蓝','棕','棕','青灰','青灰']
function buildRim(id:number):Point[]{
  const corners=stoneShapes[id]
  if(corners.length){
    return corners.flatMap(([x,y],i)=>{
      const [x2,y2]=corners[(i+1)%corners.length]
      return Array.from({length:24},(_,j):Point=>[x+(x2-x)*j/24,y+(y2-y)*j/24])
    })
  }
  return Array.from({length:120},(_,i):Point=>{
    const t=i*Math.PI/60, r=1+.07*Math.sin(t*(id===1?2:3)+id)
    return [Math.sin(t)*(id===5?46:57)*r,-Math.cos(t)*(id===1?32:39)*r]
  })
}
const rims=stoneShapes.map((_,i)=>buildRim(i))
const lineFor=(rim:Point[])=>'M'+rim.map(([x,y])=>x.toFixed(1)+' '+y.toFixed(1)).join('L')
const outlines=rims.map(s=>lineFor(s)+'Z')
function Stone({id,progress}:{id:number,progress?:number}){
  const points=rims[id], limit=progress===undefined?0:Math.round((points.length*progress)/100)
  const [x,y]=points[limit%points.length]
  return <svg viewBox="-80 -66 160 132" aria-hidden>
    <ellipse cy="40" rx="53" ry="8" fill="#436980" opacity=".2"/>
    <path d={outlines[id]} fill={stoneColors[id]} stroke="#324764" strokeWidth="2.5" strokeLinejoin="round"/>
    <path d="M-23-12Q-10-21 0-17M-33 4L-32 2" fill="none" stroke="#fff" strokeWidth="6" opacity=".53" strokeLinecap="round"/>
    <path d="M-11 19Q7 28 25 11" fill="none" stroke="#3a405b" strokeWidth="6" opacity=".21" strokeLinecap="round"/>
    {progress!==undefined&&<>
      <path d={lineFor(points.concat([points[0]]).slice(0,limit+1))} stroke="#ffce3e" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      {stoneShapes[id].map(([px,py],i)=>limit>=i*24&&progress>0&&<circle key={i} cx={px} cy={py} r="4.3" fill="#fffbea" stroke="#ca6d27" strokeWidth="2"/>)}
      <g transform={'translate('+x+' '+y+')'}>
        <path d="M-8-1L-15-4M-9 4L-15 8M9 0L15-4M9 4L15 8M-4-10L-9-16M4-10L9-16" stroke="#213247" strokeWidth="2.4" strokeLinecap="round"/>
        <circle cy="-8" r="7" fill="#263342"/>
        <ellipse cy="2" rx="10.5" ry="10" fill="#f65b46" stroke="#283343" strokeWidth="2"/>
        <path d="M0-7V11" stroke="#283343" strokeWidth="1.8"/>
        {[-1,1].map(s=><g key={s} fill="#23304a"><circle cx={s*5} cy="-1" r="2.3"/><circle cx={s*4} cy="6" r="2.1"/></g>)}
      </g>
    </>}
  </svg>
}

function Pebbles(){
  const [pile,put]=useState<number[]>([])
  const [round,next]=useState(0)
  const [progress,walk]=useState(0)
  const [wrong,miss]=useState(false)
  const [pair,compare]=useState(0)
  const done=pile.length===6
  const id=(pile.length+round)%6
  const corner=(n:number)=>stoneShapes[n].length>0
  const hint=done?'有角和圆边各三块。两块都是'+stoneNames[pair*2]+'色，为什么没分在一起？':
    wrong?(corner(id)?'慢一点，找找瓢虫要突然拐弯的地方。':'瓢虫沿着弯弯的边走，有没有突然折过去？'):
    progress===100?(corner(id)?'一圈走完了。小圆点标出了急转弯，送进哪组？':'一圈走得很顺。选一组送进去。'):
    progress?'顺着亮线看。哪里突然拐了个弯？':'拉动滑条，带瓢虫绕石头走。再点下方的格子分组。'
  function send(angular:boolean){
    if(done)return
    if(corner(id)!==angular){miss(true);walk(100);return}
    put([...pile,id]);walk(0);miss(false)
  }
  return <Nature title="跟着瓢虫找边角" message={hint} done={done}>
    <div className="yn-river">
      <div className="yn-rock" role={done?undefined:'img'} aria-label={done?undefined:'第'+(pile.length+1)+'块，'+stoneNames[id]+'色石头，'+(corner(id)?'轮廓有急转弯':'轮廓弯曲平顺')}>
        {done?<div className="yn-compare" role="img" aria-label={'两块'+stoneNames[pair*2]+'色石头，左边圆边，右边有尖角'}>
          <Stone id={[1,2,5][pair]}/><Stone id={[0,3,4][pair]}/>
        </div>:
          <><Stone id={id} progress={progress}/><b>{pile.length+1} / 6</b></>}
      </div>
      <div className="yn-trace">
        {done?<><button type="button" onClick={()=>compare((pair+1)%3)}>换一对</button>
          <button type="button" onClick={()=>{next((round+1)%6);put([]);compare(0)}}><RefreshCw size={17} aria-hidden/>换个顺序</button></>:
          <><input type="range" aria-label="带瓢虫描出石头边缘" min={0} max={100} step={1} value={progress}
            aria-valuetext={'沿边缘走了'+progress+'%'} onChange={e=>{walk(+e.target.value);miss(false)}}/>
            <button type="button" onClick={()=>{walk(progress===100?0:100);miss(false)}}>{progress===100?'回起点':'描一圈'}</button></>}
      </div>
    </div>
    <div className="yn-baskets">
      {['圆边','有角'].map((label,i)=>{
        const set=pile.filter(n=>corner(n)===Boolean(i))
        return <button type="button" key={label} disabled={done} aria-label={'送到'+label+'组，已有'+set.length+'块'} onClick={()=>send(Boolean(i))}>
          <b>{i?<CornerUpRight size={18} aria-hidden/>:<Circle size={18} aria-hidden/>}{label}</b>
          <span>{[0,1,2].map(j=>set[j]===undefined?<CircleDashed key={j} size={18} aria-hidden/>:<Stone key={j} id={set[j]}/>)}</span>
        </button>
      })}
    </div>
  </Nature>
}

export const activities={
  'physics-observe':Observe,
  'physics-shadow':Shadow,
  'chemistry-sort':SortBlocks,
  'biology-living':Growing,
  'earth-sky':SkyDiary,
  'earth-pebble':Pebbles,
}
