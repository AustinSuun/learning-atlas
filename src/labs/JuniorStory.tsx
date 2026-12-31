import {useState, type ComponentType, type ReactNode} from 'react'
import {ArrowLeft, ArrowRight, CheckCircle2, MessageCircle, Shuffle, Undo2} from 'lucide-react'
import './juniorStory.css'

type Round = {index:number}
function Story({count,Task,title,label}:{count:number,Task:ComponentType<Round>,title:string,label:string}){
  const [index,set]=useState(0)
  return <div className="jst-lab">
    <div className="jst-top">
      <strong>{title}</strong>
      <button type="button" className="jst-more" onClick={()=>set((index+1)%count)}><Shuffle size={16} aria-hidden="true"/>{label} {index+1}/{count}</button>
    </div>
    <Task key={index} index={index}/>
  </div>
}
function Say({ok,children}:{ok:boolean,children:ReactNode}){
  return <div className="jst-status" data-done={ok} role="status" aria-atomic="true">
    {ok&&<CheckCircle2 size={18} aria-hidden="true"/>}<span>{children}</span>
  </div>
}
function Gap({value,empty}:{value:string,empty:string}){
  return <span className="jst-gap" data-full={!!value}>{value||empty}</span>
}
function Pet({cat=false,x=0,y=0,scale=1,flip=false,wave=false}:{cat?:boolean,x?:number,y?:number,scale?:number,flip?:boolean,wave?:boolean}){
  const fur=cat?'#ffc26f':'#fffdf4'
  const shirt=cat?'#70bdac':'#859ef0'
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <g transform={flip?'translate(88 0) scale(-1 1)':undefined} stroke="#543d42" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      {cat&&<><path d="M28 95Q-1 92 9 73" fill="none" strokeWidth="13"/><path d="M28 95Q-1 92 9 73" fill="none" stroke="#ffc26f" strokeWidth="8"/></>}
      <ellipse cx="33" cy="100" rx="10" ry="6" fill={fur}/>
      <ellipse cx="58" cy="100" rx="10" ry="6" fill={fur}/>
      <path d="M25 96L29 68H60L66 96Q47 102 25 96Z" fill={shirt}/>
      <path d="M39 76V92H54V76L47 80Z" stroke="none" fill="#fff" opacity=".76"/>
      {cat?<path d="M17 40L18 16Q19 11 25 16L37 28Q47 25 57 28L70 16Q75 13 75 20L76 42C87 68 68 74 46 74S4 67 17 40Z" fill={fur}/>:
        <path d="M26 38C14 8 23 0 32 5Q41 9 42 33H51C53 5 62 1 68 5Q77 10 66 38C92 60 70 75 46 75S1 59 26 38Z" fill={fur}/>}
      {cat?<path d="M23 34L22 23L30 30M63 30L71 23V35" fill="#e68061" stroke="none"/>:
        <path d="M30 13Q34 20 35 33M62 13Q59 21 58 33" stroke="#ffc2b3" strokeWidth="5" fill="none"/>}
      {cat&&<path d="M39 31L41 38M52 31L51 38" fill="none" stroke="#db823d" strokeWidth="3"/>}
      <g fill="#44353d" stroke="none">
        <ellipse cx="35" cy="51" rx="3" ry="4"/><ellipse cx="61" cy="51" rx="3" ry="4"/>
        <ellipse cx="48" cy="56" rx="3" ry="2.4"/>
        <ellipse cx="27" cy="59" rx="5" ry="2.8" fill="#ffad9b"/><ellipse cx="68" cy="59" rx="5" ry="2.8" fill="#ffad9b"/>
      </g>
      <path d="M42 60Q45 64 48 58Q51 64 54 60" fill="none" strokeWidth="1.9"/>
      <path d="M30 76Q12 86 24 91L36 84" fill={fur}/>
      <path d={wave?'M61 78L72 68Q79 59 83 68Q82 79 64 88':'M61 76Q82 88 68 91L58 83'} fill={fur}/>
    </g>
  </g>
}
function Flower({x,y,s=1,yellow=false}:{x:number,y:number,s?:number,yellow?:boolean}){
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M0 6Q-4 25 1 43" fill="none" stroke="#367961" strokeWidth="3"/>
    <path d="M0 32Q-20 31 -17 17Q-4 17 0 32M0 37Q16 35 16 22Q4 22 0 37" fill="#6eaf75" stroke="#397b66" strokeWidth="1.6"/>
    <g fill={yellow?'#ffca60':'#ff9383'} stroke={yellow?'#b8752b':'#aa4e49'} strokeWidth="1.9">
      <path d="M-7 -7C-9 -20 9 -20 7 -7C19 -12 22 5 10 6C18 19 2 23 0 11C-6 24 -19 14 -11 6C-23 3 -19 -13 -7 -7Z"/>
    </g>
    <circle r="6" fill={yellow?'#fff7d0':'#ffe38a'} stroke="#b56b3d" strokeWidth="1.6"/>
  </g>
}

const actors=['小兔','小猫']
const deeds=['给花浇水','踢皮球']
const portraits=[[0,0],[1,1],[0,1],[1,0]]
function Scene({who,action}:{who:number,action:number}){
  return <svg viewBox="0 0 168 128" role="img" aria-label={(actors[who]??'谁')+(deeds[action]??'做什么')}>
    <ellipse cx="87" cy="113" rx="72" ry="8" fill="#536849" opacity=".12"/>
    {who<0?<g><ellipse cx="48" cy="72" rx="32" ry="40" stroke="#849ab3" strokeDasharray="4 4" strokeWidth="2" fill="#fff" opacity=".9"/>
      <text x="48" y="82" textAnchor="middle" fontSize="34" fontWeight="bold" fill="#60748c">?</text></g>:
      <Pet x={4} y={6} cat={who===1} wave={action===0}/>}
    {action===0&&<g className="jst-pop">
      <Flower x={140} y={57} s={.9}/>
      <path d="M124 90H156L151 112H129Z" fill="#ea9566" stroke="#995433" strokeWidth="2.5"/>
      <path d="M122 87H158V94H122Z" fill="#ffc59a" stroke="#995433" strokeWidth="2"/>
      <g stroke="#356896" strokeWidth="3" fill="#81d2e6" strokeLinejoin="round">
        <path d="M80 67Q64 51 62 67Q63 77 75 75" fill="none"/>
        <path d="M76 56H102L103 69L116 60L119 68L102 81H76Z"/>
      </g>
      <path d="M121 71L124 76M118 76L120 80M115 83L117 86" stroke="#378cc1" strokeWidth="3" strokeLinecap="round"/>
    </g>}
    {action===1&&<g className="jst-pop">
      {who>=0&&<g><path d="M60 103L83 96" fill="none" stroke="#543d42" strokeWidth="12" strokeLinecap="round"/>
      <path d="M60 103L83 96" fill="none" stroke={who===1?'#ffc26f':'#fffdf4'} strokeWidth="7.5" strokeLinecap="round"/></g>}
      <path d="M93 82L102 78M94 90L112 83" stroke="#4285b3" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="131" cy="66" r="22" fill="#fff" stroke="#a0433a" strokeWidth="2.5"/>
      <path d="M110 59Q126 71 148 51L152 62Q135 80 110 70Z" fill="#f8886c"/>
      <path d="M114 78Q138 87 151 69Q145 95 120 84Z" fill="#ebaa41"/>
    </g>}
  </svg>
}
function Sentence({index}:Round){
  const [targetWho,targetDeed]=portraits[index]
  const [who,cast]=useState(-1)
  const [action,act]=useState(-1)
  const ok=who===targetWho&&action===targetDeed
  return <>
    <div className="jst-pair jst-stage">
      <div className="jst-scene"><span>原来的画</span><Scene who={targetWho} action={targetDeed}/></div>
      <div className="jst-scene" data-done={ok}><span>照你的话演</span><Scene who={who} action={action}/></div>
    </div>
    <div className="jst-copy"><Gap value={actors[who]} empty="谁"/><Gap value={deeds[action]} empty="做什么"/>。</div>
    <div className="jst-pair" role="group" aria-label="选主角和动作">
      {actors.map((name,i)=><button type="button" key={name} aria-pressed={who===i} onClick={()=>cast(i===who?-1:i)}>{name}</button>)}
      {deeds.map((name,i)=><button type="button" key={name} aria-pressed={action===i} onClick={()=>act(i===action?-1:i)}>{name}</button>)}
    </div>
    <Say ok={ok}>{ok?'两幅画一样了！把小手盖在主角的名字上，想想别人还能听清是谁在动吗？':
      who<0&&action<0?'点名字请主角上场，点动作让它演。再点一次能拿掉这个词。':
      who<0?'动作有了。原画里是谁在做这件事？':action<0?'主角上场了。原画里它在做什么？':
      who!==targetWho?'仔细看原画里主角的耳朵。谁的耳朵是这个形状？':'名字对上了。看它用的是手里的壶，还是脚边的球？'}</Say>
  </>
}

function Book({x=0,y=0,hue=0}:{x?:number,y?:number,hue?:number}){
  return <g transform={`translate(${x} ${y})`} stroke="#38527a" strokeWidth="2" strokeLinejoin="round">
    <path d="M7 17L25 3H68L50 17Z" fill={['#8db5ff','#84d5bc','#ffc880'][hue]}/>
    <path d="M7 17H50L68 3V14L50 28H7Q-1 23 7 17Z" fill="#fffef8"/>
    <path d="M50 17V28M10 22H44" stroke="#91a5bb"/>
    <path d="M22 7H47" stroke="#fff" strokeWidth="3"/>
  </g>
}
function Bunch({flowers,set}:{flowers:boolean,set:number[]}){
  return <svg className={set.length>1?'jst-pop':''} viewBox="0 0 84 66" aria-hidden="true">
    {flowers?<g>
      {set.map((item,i)=><g key={item} transform={'translate(42 56) rotate('+(set.length>1?(i-1)*29:0)+')'}>
        <Flower x={0} y={-39} yellow={item%2===1}/>
      </g>)}
      {set.length>1&&<path d="M42 51Q16 38 29 58L42 54Q68 68 56 45Z" fill="#9b80de" stroke="#57388a" strokeWidth="2"/>}
    </g>:set.map((item,i)=><Book key={item} x={8} y={set.length>1?33-i*14:19} hue={item%3}/>)}
  </svg>
}
function Measure({index}:Round){
  const flowers=index===1
  const [unit,pack,object,need]=flowers?['枝','束','花',3] as const:['本','摞','书',2] as const
  const [held,pick]=useState<number[]>([])
  const [groups,place]=useState<number[][]>([])
  const [tried,tryPack]=useState(false)
  const ok=groups.length*need===6
  function toggle(i:number){pick(held.includes(i)?held.filter(v=>v!==i):[...held,i]);tryPack(false)}
  function bundle(){
    if(held.length!==need){tryPack(true);return}
    place([...groups,held]);pick([]);tryPack(false)
  }
  return <>
    <div className="jst-copy">每 <b>{need} {unit}{object}</b> 合成 <b>1 {pack}</b></div>
    <div className="jst-items">
      {Array.from({length:6},(_,i)=>{
        const group=groups.findIndex(g=>g.includes(i))
        return <button key={i} type="button" disabled={group>=0} aria-pressed={held.includes(i)}
          aria-label={'第'+(i+1)+unit+object+(group>=0?'，已放进第'+(group+1)+pack:'')} onClick={()=>toggle(i)}>
          <Bunch flowers={flowers} set={[i]}/>
          <span>{group>=0?'第'+(group+1)+pack:held.includes(i)?'已拿起':(i+1)+' 号'}</span>
        </button>})}
    </div>
    <div className="jst-meter"><span>手上 <b>{held.length} {unit}</b></span><span>桌上 <b>{groups.length} {pack}</b></span></div>
    <div className="jst-shelf" aria-label={'桌上有'+groups.length+pack+object}>
      {!groups.length&&<span>放到这张桌上</span>}
      {groups.map((set,i)=><Bunch key={i} flowers={flowers} set={set}/>)}
    </div>
    <div className="jst-row">
      <button type="button" className="jst-act" disabled={ok} onClick={bundle}>合成一{pack}</button>
      <button type="button" disabled={!groups.length||!!held.length} onClick={()=>{pick(groups[groups.length-1]);place(groups.slice(0,-1));tryPack(false)}}><Undo2 size={16} aria-hidden="true"/>拆开一{pack}</button>
    </div>
    <Say ok={ok}>{ok?'同样是 6 '+unit+object+'，现在可以数成 '+groups.length+' '+pack+'。指着每一'+pack+'，再数数里面有几'+unit+'。':
      tried?held.length<need?'这次还差 '+(need-held.length)+' '+unit+'。凑够一'+pack+'，再放到桌上。':'这次多了 '+(held.length-need)+' '+unit+'。点一件拿起的东西就能放回去。':
      held.length===need?'刚好够一'+pack+'，把它们合起来看看。':held.length>need?'数数手上的'+object+'，这次有几'+unit+'？再点一下就能放回。':
      '点'+object+'拿起来，够一'+pack+'再合起来。看看每次桌上多了几'+pack+'。'}</Say>
  </>
}

function Cart({pos,side,goal,moved}:{pos:number,side:number,goal:number,moved:number}){
  const x=190+pos*70
  const pulling=moved===side
  return <svg className="jst-strip" viewBox="0 0 380 178" role="img"
    aria-label={'小猫站在车'+(side===-1?'左边':'右边')+'，小车'+(pos===goal?'到了旗子下':'距旗子还有'+Math.abs(pos-goal)+'步')}>
    <rect width="380" height="178" fill="#e7f4ff"/>
    <circle cx="327" cy="30" r="18" fill="#ffda80"/>
    <path d="M0 100Q53 47 135 92Q231 133 325 72Q356 64 380 83V178H0Z" fill="#bfe4cb"/>
    <path d="M0 143H380V178H0Z" fill="#fae7c8"/>
    <path d="M120 158H260" stroke="#a98a65" strokeWidth="2" strokeDasharray="5 4"/>
    {[120,190,260].map(p=><circle key={p} cx={p} cy="158" r={p===x?7:4} fill={p===x?'#294faf':'#a98a65'}/>)}
    <g transform={`translate(${190+goal*70} 0)`}>
      <path d="M0 15V144" stroke="#496c91" strokeWidth="4"/>
      <path d="M0 14L45 26L0 40Z" fill="#ec7b66" stroke="#ac4744" strokeWidth="2"/>
    </g>
    <g className="jst-slide" style={{transform:'translateX('+x+'px)'}}>
      <g transform={`scale(${side} 1)`}>
        {pulling?<path d="M31 115L56 115" fill="none" stroke="#755535" strokeWidth="4"/>:
          <path d="M31 116H43" fill="none" stroke="#775942" strokeWidth="5" strokeLinecap="round"/>}
        <Pet x={pulling?51:35} y={63} scale={.76} cat flip wave/>
      </g>
      <g stroke="#3c526c" strokeWidth="2.8" strokeLinejoin="round">
        <rect x="-20" y="80" width="40" height="40" rx="5" fill="#ffc16d"/>
        <path d="M-4 81V97L0 94L4 97V81" fill="#fff3c1" stroke="none"/>
        <path d="M-35 104H35L31 127H-31Z" fill="#6ba7eb"/>
        {[-20,20].map(w=><circle key={w} cx={w} cy="135" r="8" fill="#eef4ff" strokeWidth="5"/>)}
      </g>
      {moved!==0&&<g className="jst-pop" transform={`translate(0 61) scale(${moved} 1)`}><path d="M-22 0H24M13 -10L24 0L13 10" stroke="#2158b7" strokeWidth="5" strokeLinecap="round" fill="none"/></g>}
    </g>
  </svg>
}
function Motion({index}:Round){
  const goal=index%2===0?1:-1
  const want=index===0||index===3?'推':'拉'
  const [pos,move]=useState(0)
  const [side,stand]=useState(goal)
  const [direction,go]=useState(0)
  const [notice,warn]=useState('')
  const verb=direction===side?'拉':'推'
  const ok=direction!==0&&pos===goal&&verb===want
  function step(dx:number){
    if(Math.abs(pos+dx)>1){warn('到路的尽头了。往回走一步，再换个站位试试。');return}
    go(dx);move(pos+dx);warn('')
  }
  return <>
    <div className="jst-copy">请小猫把车<b>{want}</b>到{goal>0?'右':'左'}边的旗子下。</div>
    <Cart pos={pos} side={side} goal={goal} moved={direction}/>
    <div className="jst-pair" role="group" aria-label="小猫站哪边">
      {[-1,1].map(v=><button type="button" key={v} aria-pressed={side===v} onClick={()=>{
        if(side!==v){stand(v);go(0);warn('')}
      }}>{v===-1?'站车左边':'站车右边'}</button>)}
      <button type="button" className="jst-act" onClick={()=>step(-1)}><ArrowLeft size={17} aria-hidden="true"/>向左走</button>
      <button type="button" className="jst-act" onClick={()=>step(1)}>向右走<ArrowRight size={17} aria-hidden="true"/></button>
    </div>
    <Say ok={ok&&!notice}>{notice||(direction===0?(pos===goal?'车已经在旗子下。先往回走一步，再照要求运车。':'先给小猫选站位，再让车走一步。小猫和车，谁走在前面？'):
      (verb==='拉'?'小猫走在前面，牵着绳子拉车。':'小猫走在后面，手抵着车推。')+
      (ok?'车到旗子下了！':pos===goal?'地方对了。退回一步，换到车的另一边再来。':'看看旗子在哪边，车还得往哪儿走？'))}</Say>
  </>
}

const readings=[['树下的小猫','抱着花盆'],['池边的青蛙','跳进水里'],['山上的松树','长高了']]
function Read({index}:Round){
  const [subject,rest]=readings[index]
  const line=subject+rest
  const [cut,setCut]=useState(index===1?6:4)
  const [seen,mark]=useState<number[]>([])
  const ok=cut===subject.length&&seen.length===2
  const parts=[line.slice(0,cut),line.slice(cut)+'。']
  function slide(n:number){setCut(cut+n);mark([])}
  function cue(i:number){
    if(i===0)mark([0])
    else mark(seen[0]===0?[0,1]:[1])
  }
  return <>
    <div className="jst-read" aria-label={parts[0]+'，停一下，'+parts[1]}>
      <span className="jst-before">{parts[0]}</span><span className="jst-cut"/><span className="jst-after">{parts[1]}</span>
    </div>
    <div className="jst-pair">
      <button type="button" onClick={()=>slide(-1)} disabled={cut===1}><ArrowLeft size={17} aria-hidden="true"/>线往左</button>
      <button type="button" onClick={()=>slide(1)} disabled={cut===line.length-1}>线往右<ArrowRight size={17} aria-hidden="true"/></button>
    </div>
    <div className="jst-duet">
      {parts.map((part,i)=><button type="button" key={i} aria-pressed={seen.includes(i)} onClick={()=>cue(i)}>
        <svg viewBox="0 0 88 108" aria-hidden="true"><Pet cat={i===1} flip={i===1} wave={seen.includes(i)}/></svg>
        <small>{i===0?'我先读':'伙伴接着读'}</small><b>{part}</b>
      </button>)}
    </div>
    <Say ok={ok}>{!seen.length?'移动停顿线。让前半句先说清谁或什么。再依次点两只小动物，和伙伴照着读。':
      seen[0]===1?'先点小兔读开头，再点小猫接着读。':
      cut<subject.length?(cut===subject.length-1?'“'+subject.slice(-2)+'”是一个名字，别让两个字分开。':'只读“'+parts[0]+'”，还听不出说的是谁或什么。往后多读几个字。'):
      cut>subject.length?'前半句已经读到“'+rest.slice(0,cut-subject.length)+'”了。把后面讲变化或动作的话留在一起。':
      ok?'前半句讲“'+subject+'”，后半句接上“'+rest+'”。记住这个意思，连起来读也行。':'开头已经说清楚了。请伙伴点小猫，把后面的事一口气读完。'}</Say>
  </>
}

function Bubble({cat,children}:{cat:boolean,children:ReactNode}){
  return <div className="jst-chat" data-cat={cat}>
    <svg viewBox="0 0 88 108" role="img" aria-label={cat?'小猫说':'小兔说'}><Pet cat={cat} wave flip={!cat}/></svg>
    <div className="jst-speech">{children}</div>
  </div>
}
const talks=[
  {parts:['周六上午九点','小桥边','画画'],missing:1},
  {parts:['周日下午三点','操场上','放风筝'],missing:0},
  {parts:['周二上午十点','大树下','讲故事'],missing:2}
]
const prompts=['几点见？','去哪儿？','做什么？']
function Again({index}:Round){
  const {parts,missing}=talks[index]
  const [kept,keep]=useState<number[]>([])
  const [ask,reply]=useState(-1)
  const [attempt,tryAsk]=useState(false)
  const solved=ask===missing
  const ok=solved&&kept.length===2
  function recall(i:number){
    keep(kept.includes(i)?kept.filter(p=>p!==i):[...kept,i].sort())
    reply(-1);tryAsk(false)
  }
  function question(i:number){
    if(kept.length!==2){tryAsk(true);return}
    reply(i);tryAsk(false)
  }
  return <>
    <Bubble cat>{solved?'对，':null}{parts.map((s,i)=><span key={i}>{['','，到','去'][i]}
      {missing===i&&!solved?<span className="jst-missing">风声</span>:<b className={kept.includes(i)||missing===i?'jst-before':''}>{s}</b>}</span>)}。</Bubble>
    <Bubble cat={false}>{kept.length?kept.map(i=>parts[i]).join('、')+'，我记住了。':'我听清了哪两处？'}
      {ask>=0?<b>{prompts[ask]}</b>:null}</Bubble>
    <div className="jst-badge">先点听清的两处</div>
    <div className="jst-cards">{parts.map((s,i)=>missing===i?null:
      <button type="button" key={s} aria-pressed={kept.includes(i)} onClick={()=>recall(i)}>{s}</button>)}</div>
    <div className="jst-badge">接着问小猫</div>
    <div className="jst-cards">{prompts.map((q,i)=>
      <button type="button" key={q} aria-pressed={ask===i} onClick={()=>question(i)}>{q}</button>)}</div>
    <Say ok={ok}>{ok?'小猫补上了“'+parts[missing]+'”。把时间、地方和活动连起来，完整地说给它听。':
      attempt?'先告诉小猫你听清了哪两处，再问它漏掉的那一点。':
      ask>=0?'小猫答“'+parts[ask]+'”。你已经说过这一处了。风声盖住的是'+['时间','地方','要做的事'][missing]+'，再问一句。':
      kept.length===2?'用手指按住风声。想一想，哪一句问话能让小猫把空白补上？':'风声盖住了一小段。先把听清的话放进小兔的回答里。'}</Say>
  </>
}

function Pencil({x,y,red}:{x:number,y:number,red:boolean}){
  return <g transform={`translate(${x} ${y}) rotate(-22)`} stroke="#473d46" strokeWidth="2">
    <path d="M0 0L14 -7H56V7H14Z" fill="#ffdfaf" strokeLinejoin="round"/>
    <path d="M14 -7H55Q62 -7 62 0Q62 7 55 7H14Z" fill={red?'#f28275':'#709eeb'}/>
    <path d="M17 -2H51" stroke="#fff" opacity=".6"/><path d="M0 0L6 -3V3Z" fill="#5b4742"/>
  </g>
}
const requests=['能借我这支笔吗？','我想画个圈。','画完就还你。']
function Borrow({index}:Round){
  const [chosen,word]=useState<number[]>([])
  const [sent,send]=useState(false)
  const [busy,wait]=useState(index===0)
  const [owner,give]=useState(0)
  const [drawn,draw]=useState(false)
  const [note,tell]=useState('')
  const ok=owner===2
  const ready=sent&&!busy
  function speak(){
    const absent=requests.findIndex((_,i)=>!chosen.includes(i))
    if(absent>=0){tell(['先问一句，让小猫能答应，也能说现在不方便。','小猫想知道你要用笔做什么。','小猫待会儿也要用，你打算什么时候还？'][absent]);return}
    send(true);tell('')
  }
  function take(){
    if(!ready){tell(sent?'小猫的笔还在纸上。先等它画好，听它怎么回答。':'手先别伸过去。要让小猫听到你的请求，等它答应。');return}
    give(1);tell('')
  }
  function back(){
    if(!drawn){give(0);send(false);tell('已经还给小猫。小兔的圈还没画。若还想用，先再问一次。');return}
    give(2);tell('')
  }
  return <>
    <svg viewBox="0 0 390 150" className="jst-strip" role="img"
      aria-label={'笔在'+(owner===1?'小兔':'小猫')+'这边，小兔的圈'+(drawn?'画好了':'还没画')}>
      <rect width="390" height="150" fill="#e4f0ff"/>
      <Pet cat x={29} y={3} wave={ready}/><Pet x={268} y={3} flip wave={owner===1}/>
      <path d="M10 89H380L390 150H0Z" fill="#eac494"/>
      {[53,238].map(x=><rect key={x} x={x} y="97" width="100" height="46" rx="5" fill="#fffdf7"/>)}
      <path d={busy?'M70 130L97 104L113 119':'M70 130L97 104L127 130Z'} stroke="#43846e" fill="none" strokeWidth="4"/>
      {drawn&&<circle className="jst-pop" cx="282" cy="120" r="16" fill="none" stroke={index?'#4075cb':'#cc504c'} strokeWidth="4"/>}
      <g className="jst-slide" style={{transform:'translateX('+(owner===1?185:0)+'px)'}}><Pencil x={113} y={119} red={index===0}/></g>
    </svg>
    <Bubble cat={false}>{chosen.length?requests.filter((_,i)=>chosen.includes(i)).join(''):'我想借笔画个圈。要怎样开口？'}</Bubble>
    <Bubble cat>{ok?'笔还到我手里了，谢谢你！':owner===1?'笔借给你了，我等你画完。':sent?busy?'我的三角形还没画完。':'画好啦，可以借给你。':'这支笔是我的。'}</Bubble>
    <div className="jst-cards">{[2,0,1].map(i=>
      <button key={i} type="button" disabled={sent} aria-pressed={chosen.includes(i)} onClick={()=>{
        word(chosen.includes(i)?chosen.filter(k=>k!==i):[...chosen,i]);tell('')
      }}>{requests[i]}</button>)}</div>
    {!ok&&<div className="jst-row">
      {!sent&&<button type="button" className="jst-act" onClick={speak}><MessageCircle size={17} aria-hidden="true"/>开口问</button>}
      {sent&&busy&&<button type="button" className="jst-act" onClick={()=>{wait(false);tell('')}}>等它画好</button>}
      {owner===0?<button type="button" onClick={take}>接过笔</button>:<>
        <button type="button" disabled={drawn} onClick={()=>{draw(true);tell('')}}>画个圈</button>
        <button type="button" className="jst-act" onClick={back}>把笔还给小猫</button>
      </>}
    </div>}
    <Say ok={ok}>{note||(ok?'小猫答应了才借，画完就还。你说的和做的一样。':owner===1?
      drawn?'小兔的圈画好了。开口借笔时答应了什么？':'笔到小兔手里了，照说好的用途试试。':
      sent?busy?'听听小猫的回答。它还要用笔，怎么办？':'小猫答应了，可以接过笔了。':'点短句帮小兔向小猫借笔。要说清用来做什么、什么时候还。')}</Say>
  </>
}

const times=['周一早上','周二中午']
const locations=['那边','书架上','蓝盒里']
function Store({place,look}:{place:number,look:number}){
  return <svg viewBox="0 0 360 133" className="jst-strip" role="img" aria-label={'画册放在'+locations[place]+(look?'，小兔去'+locations[look]+'找':'')}>
    <rect width="360" height="133" fill="#fcf0de"/>
    <path d="M0 112H360V133H0Z" fill="#efce9e"/>
    <g fill="#a5704b" stroke="#805638" strokeWidth="2">
      <rect x="15" y="15" width="118" height="102" rx="5"/><path d="M24 23H124V65H24ZM24 73H124V109H24Z" fill="#ffe7c7"/>
    </g>
    {[33,47,61,75].map((x,i)=><rect key={x} x={x} y={i%2?80:77} width="13" height={i%2?29:32} fill={['#54a599','#ee967a','#e0ab48','#5b80ba'][i]}/>)}
    <path d="M236 64L244 46H333L345 64Z" fill="#5285bd" stroke="#2b598f" strokeWidth="2"/>
    {place===1?<Book x={34} y={36} hue={2}/>:<Book x={249} y={29} hue={2}/>}
    <path d="M235 62H346L340 116H241Z" fill="#78aef0" stroke="#2b598f" strokeWidth="2.5"/>
    <path d="M272 75H309" stroke="#3c6a9e" strokeWidth="7" strokeLinecap="round"/>
    <g className="jst-slide" style={{transform:'translateX('+(look===2?203:look===1?92:142)+'px)'}}>
      <Pet y={31} scale={.87} flip={look===1} wave={look>0}/>
    </g>
  </svg>
}
function Note({index}:Round){
  const time=times[index]
  const [place,put]=useState(index+1)
  const [to,address]=useState(index)
  const [from,sign]=useState(index===1?1:-1)
  const [when,date]=useState(-1)
  const [where,detail]=useState(0)
  const [sent,check]=useState(false)
  const issue=to!==0?'开头是在叫收条人。小兔收到这张条子，会知道是写给它的吗？':
    where===0?'纸条拿到门外，“那边”指哪里？看看画册放在哪儿。':
    where!==place?'小兔照着纸条去找，那里没有画册。图里的画册与条子上说的地方一样吗？':
    from!==1?'末尾要写还画册的人。小兔看完，能叫出那个人的名字吗？':
    when!==index?'小猫是在'+time+'留条的。看看署名旁边的时间。':''
  const ok=sent&&!issue
  function edit(change:()=>void){change();check(false)}
  return <>
    <div className="jst-copy">{time}，小猫还画册，给小兔留条。</div>
    <Store place={place} look={sent&&to===0?where:0}/>
    <div className="jst-pair" role="group" aria-label="移动画册">
      {[1,2].map(p=><button key={p} type="button" aria-pressed={place===p} onClick={()=>edit(()=>put(p))}>放{locations[p]}</button>)}
    </div>
    <div className="jst-note" role="group" aria-label="留言条">
      <button type="button" aria-label={'称呼，'+actors[to]} onClick={()=>edit(()=>address(1-to))}>{actors[to]}</button>，
      <div>　画册还给你，放在<button type="button" aria-label={'纸条上的地点，'+locations[where]} onClick={()=>edit(()=>detail((where+1)%3))}>{locations[where]}</button>了。请收好。</div>
      <div className="jst-sign">
        <button type="button" aria-label={'署名，'+(actors[from]||'空着')} onClick={()=>edit(()=>sign((from+1)%2))}>{actors[from]||'写名字'}</button>
        <button type="button" aria-label={'时间，'+(times[when]||'空着')} onClick={()=>edit(()=>date((when+1)%2))}>{times[when]||'写时间'}</button>
      </div>
    </div>
    <div className="jst-row"><button type="button" className="jst-act" onClick={()=>check(true)}>让小兔照着找</button></div>
    <Say ok={ok}>{!sent?'先放好画册。点条子上的虚线框换词，把地点、名字和时间写清楚。':issue||'小兔找到画册了，也知道是谁、什么时候送还的。挪动画册，条子里哪几个字要跟着改？'}</Say>
  </>
}

const passages=[
  {lines:[['清早','小猫','在树下','吃点心'],['午后','小兔','在桥边','放小船']],who:1,ask:2},
  {lines:[['周三','小兔','在家里','画画'],['周五','小猫','在公园','画画']],who:0,ask:0},
  {lines:[['傍晚','小猫','在院子里','浇花'],['晚上','小兔','在院子里','看星星']],who:1,ask:3}
]
function Literal({index}:Round){
  const {lines,who,ask}=passages[index]
  const line=lines[who]
  const [person,setPerson]=useState(-1)
  const [piece,mark]=useState(-1)
  const row=Math.floor(piece/4)
  const col=piece%4
  const clue=piece<0?'':lines[row][col]
  const askWords=['什么时候','谁','在哪里','做什么']
  const question=line[1]+askWords[ask]+(ask===3?'':line[3])+'？'
  const ok=person===who&&row===who&&col===ask
  const hint=person<0?'先在文中点问题里提到的小动物。':
    person!==who?'你点到的是'+lines[person][1]+'，问题问的是谁？把两个名字放在一起比。':
    piece<0?'名字找到了。沿亮起的这一行找能回答“'+askWords[ask]+'”的词。':
    row!==who?'顺着“'+clue+'”找同一句里的名字。这个词说的是'+lines[row][1]+'的事。':
    col!==ask?'“'+clue+'”能回答“'+askWords[col]+'”。再看看问题里问的那几个字。':
    '把两块亮起来的词放回原句。“'+line.join('')+'。”问题和回答说的是同一位。'
  return <>
    <Bubble cat={line[1]==='小猫'}><b>{question}</b></Bubble>
    <div className="jst-passage">
      {lines.map((words,r)=><div key={r} className="jst-line" data-picked={person===r} role="group" aria-label={'第'+(r+1)+'句'}>
        {words.map((word,c)=><button key={word+c} type="button" aria-pressed={c===1?person===r:piece===r*4+c} onClick={()=>{
          if(c===1){setPerson(r);mark(-1)}else mark(r*4+c)
        }}>{word}</button>)}<span>。</span>
      </div>)}
    </div>
    <div className="jst-copy"><Gap value={person<0?'':lines[person][1]} empty="说的是谁"/>　<Gap value={clue} empty="文中线索"/></div>
    <Say ok={ok}>{hint}</Say>
  </>
}

function Kite({high,long,blue}:{high:boolean,long:boolean,blue:boolean}){
  return <svg viewBox="0 0 130 189" role="img" aria-label={(high?'飞得高':'飞得低')+'，尾巴'+(long?'长':'短')}>
    <path d="M8 41H122M8 94H122" stroke="#7896bb" strokeDasharray="5 6" opacity=".7"/>
    <path d="M8 18Q7 13 17 12Q22 0 31 10Q43 8 45 18Z" fill="#fff"/>
    <path d="M128 72Q128 63 120 64Q107 48 101 66Q89 65 88 72Z" fill="#fff"/>
    <g className="jst-slide" style={{transform:'translateY('+(high?41:94)+'px)'}}>
      <path d={'M0 179Q42 97 65 0'} fill="none" stroke="#6c7e9e" strokeWidth="1.7"/>
      <path d={long?'M65 30Q90 47 67 62Q46 75 75 88':'M65 30Q78 40 75 51'} stroke="#8056a4" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <path d="M38 0L65 -26L92 0L65 33Z" stroke="#354d75" strokeWidth="2.5" fill={blue?'#6e9cec':'#f48b66'}/>
      <path d="M38 0H65L65 -26ZM65 0H92L65 33Z" fill={blue?'#c8e5ff':'#ffe390'}/>
      <path d="M38 0H92M65 -26V33" stroke="#354d75" strokeWidth="1.8"/>
      <path d="M-10 -6L10 6V-6L-10 6Z" transform={long?'translate(75 88)':'translate(75 51)'} fill="#af80d3" stroke="#6b4189" strokeWidth="2"/>
    </g>
  </svg>
}
function Opposite({index}:Round){
  const refHigh=index!==3
  const refLong=index!==2
  const height=index===0||index===3
  const key=height?'飞得':'尾巴'
  const original=height?refHigh?'高':'低':refLong?'长':'短'
  const [high,raise]=useState(refHigh)
  const [long,stretch]=useState(refLong)
  const [word,name]=useState('')
  const changed=height?high!==refHigh:long!==refLong
  const extra=height?long!==refLong:high!==refHigh
  const match=height?high?'高':'低':long?'长':'短'
  const ok=changed&&!extra&&word===match
  return <>
    <div className="jst-copy">红风筝{key}<b>{original}</b>。只把{height?'高低':'长短'}反过来。</div>
    <div className="jst-pair jst-kites">
      <div className="jst-scene"><span>红风筝</span><Kite high={refHigh} long={refLong} blue={false}/></div>
      <div className="jst-scene" data-done={ok}><span>蓝风筝</span><Kite high={high} long={long} blue/></div>
    </div>
    <div className="jst-pair">
      <button type="button" onClick={()=>raise(!high)}>{high?'降下来':'升上去'}</button>
      <button type="button" onClick={()=>stretch(!long)}>{long?'缩短尾巴':'加长尾巴'}</button>
    </div>
    <div className="jst-copy">蓝风筝{key}<Gap value={word} empty="填字"/>。</div>
    <div className="jst-row">{['高','短','低','长'].map(w=>
      <button key={w} type="button" aria-pressed={word===w} onClick={()=>name(w)}>{w}</button>)}</div>
    <Say ok={ok}>{ok?'“'+original+'”和“'+word+'”说的都是'+(height?'离地面有多远。比一比，尾巴没变。':'尾巴有多长。比一比，飞的高度没变。'):
      extra?(height?'尾巴也变了。把它改回来，找出能让蓝风筝上下动的按钮。':'飞的高度也变了。让两只风筝回到同一条虚线上，只改尾巴。'):
      word&&!(height?'高低':'长短').includes(word)?'“'+word+'”能说'+(height?'尾巴的样子。想想现在要比的是不是尾巴。':'风筝飞在哪儿。要说尾巴的样子，还可以用什么字？'):
      !changed?'点按钮改变蓝风筝，再选一个字，和红风筝的“'+original+'”配成反义词。':
      word===original?'这个字和红风筝的一样。图里的变化能用两个一样的字说清吗？':'图已经变了。挑一个字，把蓝风筝的样子补进句子。'}</Say>
  </>
}

function Bucket({leaks,full,x,seeds,spill}:{leaks:boolean,full:boolean,x:number,seeds:boolean,spill:boolean}){
  const color=leaks?'#f6b66e':'#87ccc5'
  return <g className="jst-slide" style={{transform:'translateX('+x+'px)'}}>
    <g transform="translate(0 94)" stroke="#42536b" strokeWidth="2.5" strokeLinejoin="round">
      <path d="M-24 0C-24 -40 24 -40 24 0" fill="none" strokeWidth="4"/>
      <path d="M-28 0H28L21 41H-21Z" fill={color}/>
      {full&&(seeds?<g fill="#a36c3d" stroke="#744629" strokeWidth="1.3">
        {Array.from({length:8},(_,i)=><ellipse key={i} cx={-19+5*i} cy={i%2?-4:-1} rx="5" ry="6"/>)}</g>:
        <path d="M-25 10Q-12 3 0 10T25 10L20 39H-20Z" fill="#66bced" stroke="none"/>)}
      <path d="M-29 0H29" strokeWidth="6" strokeLinecap="round"/>
      {leaks&&<ellipse cx="8" cy="36" rx="7" ry="6" fill="#42536b"/>}
      {spill&&<g className="jst-pop" fill={seeds?'#996039':'#438ed5'} stroke="none">
        <ellipse cx="8" cy="49" rx="3" ry="4"/><ellipse cx="11" cy="59" rx="3" ry="4"/>
      </g>}
    </g>
  </g>
}
function EventTask({index}:Round){
  const seeds=index===1
  const thing=seeds?'豆子':'水'
  const goal=seeds?'小碗':'花盆'
  const [leaks,switchBucket]=useState(true)
  const [stage,set]=useState(0)
  const [hint,explain]=useState('')
  const lost=leaks&&stage===2
  const ok=stage===3
  function swap(){switchBucket(!leaks);set(0);explain('')}
  function fill(){set(1);explain('')}
  function carry(){
    if(stage===0){explain('小桶还是空的。先让小兔装点'+thing+'。');return}
    set(2);explain('')
  }
  function pour(){
    if(stage!==2){explain('看看'+goal+'在哪一边。小兔还没把桶送过去。');return}
    if(lost){explain('一路上，'+thing+'从桶底的大洞漏光了。哪件东西要换？');return}
    set(3);explain('')
  }
  return <>
    <svg className="jst-strip" viewBox="0 0 360 169" role="img"
      aria-label={'小兔的'+(leaks?'破桶':'新桶')+(stage===1?'装好了'+thing:lost?'漏光了':ok?'把'+thing+'倒进了'+goal:'准备装'+thing)}>
      <rect width="360" height="169" fill="#dfedff"/>
      <path d="M0 95Q57 51 145 91Q290 134 360 71V169H0Z" fill="#d7eac6"/>
      <path d="M0 137H360V169H0Z" fill="#fbe4bf"/>
      <g className="jst-slide" style={{transform:'translateX('+(stage>=2?141:7)+'px)'}}><Pet y={25} wave/></g>
      <Bucket leaks={leaks} seeds={seeds} full={stage===1||stage===2&&!leaks} x={stage>=2?241:97} spill={lost}/>
      {lost&&<g fill={seeds?'#ad7342':'#70c3ec'}>
        {[96,125,146,168,193,222].map((x,i)=><ellipse key={x} cx={x} cy={145+i%2*7} rx={seeds?5:12} ry={seeds?5:3}/>)}
      </g>}
      {!seeds?<g>
        <Flower x={314} y={ok?48:65} s={ok?1.32:.95}/>
        <path d="M287 101H342L334 140H295Z" fill="#ee9a68" stroke="#944934" strokeWidth="2"/>
        <rect x="282" y="95" width="66" height="11" rx="3" fill="#ffc18b" stroke="#944934" strokeWidth="2"/>
        {ok&&<path d="M290 93L286 85M298 90L303 82M337 90L340 81" stroke="#318acc" strokeWidth="4" strokeLinecap="round"/>}
      </g>:<g>
        {ok&&Array.from({length:6},(_,i)=><circle className="jst-pop" key={i} cx={290+9*i} cy={i%2?108:113} r="7" fill="#a66832"/>)}
        <path d="M277 112H350Q348 141 314 141Q280 141 277 112Z" fill="#fff" stroke="#436598" strokeWidth="3"/>
        <path d="M282 122H345" stroke="#7db6ed" strokeWidth="5"/>
      </g>}
    </svg>
    <div className="jst-tale">
      <div><b>麻烦</b>小兔要把{thing}送到{goal}边，旧桶底下有个大洞。</div>
      <div><b>办法</b>{leaks?'还拿着旧桶。':'换了一只没有洞的桶。'}</div>
      <div><b>结果</b>{ok?thing+'装进'+goal+'了。':lost?thing+'漏了一路，桶空了。':stage===2?thing+'送到旁边了。':stage===1?'桶里有'+thing+'了。':'还没出发。'}</div>
    </div>
    <div className="jst-choice">
      <button type="button" onClick={swap}>{leaks?'换新桶':'换回旧桶'}</button>
      <button type="button" onClick={fill}>装{thing}</button>
      <button type="button" className="jst-act" onClick={carry} disabled={stage>=2}>提桶走</button>
      <button type="button" className="jst-act" onClick={pour} disabled={ok}>倒进{goal}</button>
    </div>
    <Say ok={ok}>{hint||(ok?'新桶底下没有洞，'+thing+'就能留在桶里。用“因为……所以……”讲给同伴听。':
      lost?'看看路上和桶底。想把'+thing+'送过去，只管再装一次行吗？':
      stage===2?'看看桶里还剩下什么。让小兔把它倒出来。':stage===1?'提着桶走一趟。留心桶底会发生什么。':'可以先试试旧桶。装好'+thing+'提着走，再看看有没有送到。')}</Say>
  </>
}

function Packet({step,pens}:{step:number,pens:boolean}){
  return <svg viewBox="0 0 170 106" aria-hidden="true">
    {pens?<g>
      <path d="M36 24Q38 7 53 7H150Q160 7 160 24V68H36Z" fill="#e0b8f5" stroke="#775297" strokeWidth="2"/>
      <path d="M39 25H157V68H39Z" fill="#775297"/>
      {step===2&&[0,1,2].map(i=><g key={i} transform={'translate(58 '+(29+i*15)+') rotate(22)'}>
        <Pencil x={0} y={0} red={i===0}/>
      </g>)}
      <rect x="34" y={step===3?12:63} width="129" height={step===3?69:27} rx="8" fill="#c79ae6" stroke="#775297" strokeWidth="2"/>
      <path d={step===3?'M40 21H158':'M40 68H158'} stroke="#fff9ed" strokeDasharray="4 3" strokeWidth="4"/>
      <rect x={step===3?144:41} y={step===3?17:64} width="12" height="16" rx="3" fill="#ffdb8e" stroke="#734530" strokeWidth="1.8"/>
      {step<2&&[0,1,2].map(i=><g key={i} transform={step===0?
        ['translate(8 42) rotate(-6)','translate(13 55) rotate(55)','translate(73 95) rotate(5)'][i]:
        'translate(8 '+(50+i*19)+') rotate(22)'}>
        <Pencil x={0} y={0} red={i===0}/>
      </g>)}
    </g>:<g>
      {step>=2&&<rect x="20" y="14" width="132" height="82" fill="#6696e4" stroke="#345993" strokeWidth="2.5" rx="5"/>}
      {[0,1,2].map(i=><g transform={step===0?`translate(${33+15*i} ${10+i*5}) rotate(${(i-1)*11} 49 34)`:`translate(${33+i*2} ${18+i*2})`} key={i}>
        <rect width="99" height="68" rx="2" fill="#fffefa" stroke="#536482" strokeWidth="2"/>
        <circle cx="73" cy="18" r="9" fill="#ffc75f"/>
        <path d="M7 61L38 20L61 51L74 35L93 61Z" fill="#73b591"/>
      </g>)}
      {step>=2&&<path d="M19 15H43V96H19Z" fill="#82b3f1" stroke="#345993" strokeWidth="2"/>}
      {step===3&&<g><rect x="13" y="43" width="41" height="24" rx="4" fill="#f6a151" stroke="#97522b" strokeWidth="2"/>
        <path d="M28 48H45M28 62H45" stroke="#fff2ce" strokeWidth="4" strokeLinecap="round"/></g>}
    </g>}
  </svg>
}
const chains=[
  {aim:'把三张画夹进蓝色画夹',verbs:['把画叠整齐','放进画夹','扣好夹子'],order:[2,0,1],why:['画还散着，先把三张边角对齐。','画在夹子外面，扣上能夹住什么？']},
  {aim:'把三支笔装好再带走',verbs:['拢好三支笔','装进笔袋','拉上拉链'],order:[1,2,0],why:['先把桌上的三支笔拿到一起，免得落下一支。','袋子合上了，外面的笔要从哪里进去？']}
]
function Chain({index}:Round){
  const {aim,verbs,why,order}=chains[index]
  const [step,play]=useState(0)
  const [hint,say]=useState('')
  function move(i:number){
    if(i===step){play(step+1);say('');return}
    say(i===2?why[1]:why[0])
  }
  const ok=step===3
  return <>
    <div className="jst-copy">{aim}</div>
    <div className="jst-desk" role="img" aria-label={step===0?'东西散在桌上':'已经'+verbs[step-1]}>
      <div key={step} className="jst-pop"><Packet step={step} pens={index===1}/></div>
    </div>
    <div className="jst-chain">{order.map(i=>
      <button type="button" key={i} disabled={i<step} onClick={()=>move(i)}>
        <Packet step={i+1} pens={index===1}/>
        {verbs[i]}{i<step&&<span>第 {i+1} 步</span>}
      </button>)}</div>
    <div className="jst-tale">{['我先','接着','最后'].map((word,i)=>
      <div key={word}><b>{word}</b>{i<step?verbs[i]+(i===2?'。':'，'):'……'}</div>)}</div>
    <div className="jst-row"><button type="button" disabled={!step} onClick={()=>{play(step-1);say('')}}><Undo2 size={17} aria-hidden="true"/>退回一步</button></div>
    <Say ok={ok}>{hint||(ok?'三步接起来了。遮住中间一句，听你讲的人还知道东西怎么进去的吗？':
      step?'看看桌上的变化。下一步，手要把什么放到哪里，或把什么合上？':'先把散开的东西拿到一起。点图做动作，看句子怎样接起来。')}</Say>
  </>
}

function activity(Task:ComponentType<Round>,count:number,title:string,label:string){
  return function Activity(){return <Story Task={Task} count={count} title={title} label={label}/>}
}
export const activities={
  'language-sentence':activity(Sentence,4,'让两幅画演同一句话','换一幅'),
  'language-measure':activity(Measure,2,'把六件东西分成组','换物品'),
  'language-motion':activity(Motion,4,'推还是拉，看谁走在前面','换任务'),
  'language-read-aloud':activity(Read,3,'移一移，和伙伴接着读','换一句'),
  'language-ask-again':activity(Again,3,'问回被风吹走的话','换消息'),
  'language-borrow':activity(Borrow,2,'借一支笔画个圈','换场景'),
  'language-note':activity(Note,2,'留张条子，让小兔找画册','换一天'),
  'language-literal':activity(Literal,3,'回到句子里找线索','换一段'),
  'language-opposite':activity(Opposite,4,'动一动蓝风筝，配一对反义词','换一对'),
  'language-event':activity(EventTask,2,'小桶漏了，怎样送到呢','换一样'),
  'language-chain':activity(Chain,2,'动手收好，再连起来讲','换物品'),
}
