import {useEffect, useRef, useState, type ReactNode} from 'react'
import {ArrowLeft, ArrowRight, Bell, Check, Drum, Footprints, Hand, HandHelping, MessageCircle, Pause, Shuffle, Volume2} from 'lucide-react'
import './youngHealth.css'

type SceneProps = {
  title: string
  children: ReactNode
  status: string
  done?: boolean
  change?: () => void
  changeText?: string
}

function Scene({title,children,status,done,change,changeText}: SceneProps){
  return <div className="yh">
    <div className="yh-heading">
      <strong>{title}</strong>
      {change && <button type="button" className="yh-change" onClick={change}><Shuffle size={15} aria-hidden/>{changeText}</button>}
    </div>
    {children}
    <p role="status" className={done?'yh-done':''}>{done && <Check size={19} aria-hidden/>}{status}</p>
  </div>
}

type Pet = 'bear' | 'bunny' | 'cat'
const names = {bear:'小熊',bunny:'小兔',cat:'小猫'}

// Local coordinates for the little actors are centred between their cheeks.
function Head({pet='bear',lilac=false}:{pet?:Pet;lilac?:boolean}){
  const fur = pet==='bunny'?'#fffdf6':pet==='cat'?'#f5bb68':lilac?'#c0aff7':'#db9960'
  const edge = pet==='bunny'?'#a78176':pet==='cat'?'#ab642c':lilac?'#715da4':'#955931'
  return <g stroke={edge} strokeWidth="1.6" strokeLinejoin="round" fill={fur}>
    {[-1,1].map(i=><g key={i} transform={'scale('+i+' 1)'}>
      {pet==='bunny'?<>
        <ellipse cx="11" cy="-22" rx="7" ry="17" transform="rotate(9 11 -22)"/>
        <path d="M11-15L13-32" stroke="#ffc0b4" strokeWidth="5" strokeLinecap="round"/>
      </>:pet==='cat'?<path d="M8-12 21-23 22-2Z"/>:<>
        <circle cx="16" cy="-14" r="8.5"/><circle cx="16" cy="-14" r="4" fill="#fbd1af" stroke="none"/>
      </>}
    </g>)}
    <rect x="-23" y="-17" width="46" height="36" rx="16"/>
    <g stroke="none">
      {pet==='cat'&&<path fill="#cd8842" d="M-8-17h4l-1 7ZM-2-17h5L0-8ZM5-17h4L6-10Z"/>}
      <ellipse cx="0" cy="7" rx="10" ry="8" fill="#fff2da"/>
      {[-1,1].map(i=><g key={i}><circle cx={i*9} cy="-1" r="2.1" fill="#3d3545"/><ellipse cx={i*15} cy="6" rx="4" ry="2.4" fill="#f59684"/></g>)}
      <path d="M-3 4Q-3 1 0 2Q5 1 2 5L0 7Z" fill="#543e42"/>
      <path d="M-5 8Q-3 11 0 7Q3 11 5 8" fill="none" stroke="#543e42" strokeWidth="1.6" strokeLinecap="round"/>
    </g>
  </g>
}
function Face({pet,lilac}:{pet:Pet;lilac?:boolean}){
  return <svg viewBox="-28 -40 56 62" aria-hidden><Head pet={pet} lilac={lilac}/></svg>
}
function Cushion(){
  return <g stroke="#77c5aa" strokeWidth="1.6" fill="#daf7e9">
    <rect x="-36" y="-8" width="72" height="16" rx="8"/>
    <path d="M-29 0H29" strokeDasharray="4 3"/>
  </g>
}

const foods = [
  {name:'米饭',group:0,icon:<>
    <path d="M9 30Q9 22 14 22Q15 16 21 16Q25 9 31 12Q38 8 42 14Q50 13 51 21Q56 22 55 30" stroke="#b0b8c7" fill="#fff"/>
    <path d="M20 22l4-2m4-2 3 2m10 1 3 2" stroke="#cfd7df"/>
    <path d="M23 46H41V54H23Z" fill="#5b8cd9" stroke="#3e639f"/>
    <path d="M6 28H58Q56 50 32 50T6 28Z" fill="#8ebefa" stroke="#3e639f"/>
    <path d="M10 34Q32 39 54 34" stroke="#eff9ff" fill="none" strokeWidth="4"/>
  </>},
  {name:'玉米',group:0,icon:<g transform="rotate(28 32 32)">
    <rect x="19" y="5" width="26" height="50" rx="13" stroke="#c98c23" fill="#ffda55"/>
    <path d="M28 8V44M36 8V44M21 16H43M20 24H44M20 32H44M20 40H44" stroke="#e6a836" fill="none"/>
    <path d="M32 58Q12 54 13 29Q25 34 32 46Q38 31 51 27Q50 52 32 58Z" fill="#75bd68" stroke="#3a8556"/>
  </g>},
  {name:'香蕉',group:1,icon:<>
    <path d="M43 8L51 10 52 18Q60 61 11 52L6 47 8 43Q48 45 43 8Z" fill="#ffdb53" stroke="#bd802c"/>
    <path d="M15 48Q49 49 49 18" stroke="#eab039" fill="none"/>
    <path d="M44 9L50 10M7 45L10 48" stroke="#805937" strokeWidth="4"/>
  </>},
  {name:'苹果',group:1,icon:<>
    <path d="M32 21C11 8 3 32 14 49Q21 60 32 55Q48 61 54 39C60 20 46 12 32 21Z" fill="#f47764" stroke="#bf423a"/>
    <path d="M32 22Q33 12 27 8" stroke="#90613b" fill="none" strokeWidth="3"/>
    <path d="M33 15Q36 4 49 7Q46 15 33 15Z" fill="#7BC578" stroke="#368858"/>
    <path d="M20 25Q16 27 16 34" stroke="#ffd1ab" strokeWidth="5" fill="none"/>
  </>},
  {name:'胡萝卜',group:2,icon:<g transform="rotate(31 32 32)">
    <path d="M32 23Q10 13 18 7Q24 3 30 16Q28 3 34 4Q40 5 35 17Q41 5 46 11Q51 16 32 23Z" fill="#74bd6c" stroke="#408856"/>
    <path d="M32 59Q16 31 20 23Q28 16 42 22Q50 26 32 59Z" fill="#ff994c" stroke="#c95522"/>
    <path d="M21 28H29M42 33H36M26 39H32M36 46H32" fill="none" stroke="#da6b28"/>
  </g>},
  {name:'黄瓜',group:2,icon:<g transform="rotate(35 32 32)">
    <path d="M24 13Q24 5 34 6Q42 6 43 16Q48 56 29 58Q17 56 22 44Q26 32 24 13Z" fill="#6cbf7a" stroke="#388456"/>
    <path d="M30 13Q35 27 27 49" fill="none" stroke="#ade697" strokeWidth="4"/>
    <path d="M38 17v2M38 30v2M35 41v1" stroke="#26764e" strokeWidth="3"/>
  </g>},
  {name:'橙子',group:1,icon:<>
    <circle cx="32" cy="35" r="22" fill="#ffb44d" stroke="#d28131"/>
    <path d="M31 14Q34 3 48 8Q43 17 31 14Z" fill="#6bbd64" stroke="#4a9059"/>
    <path d="M25 20Q18 24 18 31" stroke="#ffe0a0" strokeWidth="4" fill="none"/>
  </>},
  {name:'青菜',group:2,icon:<>
    <path d="M30 51C6 47 3 22 18 23C13 6 32 2 39 13Q57 6 51 24C66 39 46 51 30 51Z" fill="#76c779" stroke="#368950"/>
    <path d="M32 56Q35 25 31 15M33 42L15 30M33 34L47 22" stroke="#ddf3bd" strokeWidth="5" fill="none"/>
  </>},
]
function Food({n}:{n:number}){
  return <svg viewBox="0 0 64 64" aria-hidden strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">{foods[n].icon}</svg>
}
const meals = [[2,1,4,3,5,0],[6,4,0,7,2,1],[5,6,3,1,0,7]]
const bowlNames = ['主食','水果','蔬菜']
function Pantry(){
  const [round,swap]=useState(0)
  const [picked,choose]=useState(meals[0][0])
  const [placed,place]=useState<number[]>([])
  const [note,tell]=useState('')
  const tray=meals[round]
  const done=placed.length===tray.length
  function put(group:number){
    if(done)return
    const item=foods[picked]
    if(item.group!==group){
      tell(item.name+'先留在盘子里。'+bowlNames[group]+'篮上画的是'+foods[[0,6,7][group]].name+'，它们是一类吗？')
      return
    }
    const inside=[...placed,picked]
    place(inside)
    const next=tray.find(i=>!inside.includes(i))
    if(next!==undefined)choose(next)
    tell(item.name+'放进了'+bowlNames[group]+'篮。'+(next===undefined?'':'接着给'+foods[next].name+'找家。'))
  }
  function change(){
    const next=(round+1)%meals.length
    swap(next);choose(meals[next][0]);place([]);tell('')
  }
  return <Scene title="点食物，再点它的篮子" done={done} change={change} changeText="换一盘"
    status={done?(round===2?'都分好了。黄瓜和青菜住在一起，橙子住在哪里？':'都分好了。香蕉和玉米都是黄的，它们去了同一个篮子吗？'):note||'先给'+foods[picked].name+'找家。看篮子上的小图，也可以先点别的食物。'}>
    <div className="yh-tray" role="group" aria-label="盘子里的食物">
      {tray.map(i=><button type="button" key={i} disabled={placed.includes(i)}
        aria-label={foods[i].name+(placed.includes(i)?'已入篮':'')} aria-pressed={!done&&i===picked}
        onClick={()=>{choose(i);tell('')}}>
        {placed.includes(i)?<Check aria-hidden/>:<Food n={i}/>}
        <span>{foods[i].name}</span>
      </button>)}
    </div>
    <div className="yh-bowls">
      {bowlNames.map((label,j)=>{
        const contents=placed.filter(i=>foods[i].group===j)
        return <button type="button" key={label} onClick={()=>put(j)} disabled={done}
          aria-label={label+'篮，图标是'+foods[[0,6,7][j]].name+'，'+(contents.length?contents.map(n=>foods[n].name).join('、'):'还空着')}>
          <span className="yh-bowl-foods">{contents.map(i=><Food key={i} n={i}/>)}</span>
          <span className="yh-basket"><Food n={[0,6,7][j]}/>{label}</span>
        </button>
      })}
    </div>
  </Scene>
}

function Meadow(){
  const [positions,setPositions]=useState([3,3])
  const [open,setOpen]=useState(false)
  const x=[70+18*positions[0],270-18*positions[1]]
  const gap=x[1]-x[0]-128
  function shift(i:number,delta:number){
    const a=positions.slice()
    a[i]+=i?-delta:delta
    setPositions(a)
  }
  const status=gap<0?'脚下分开了，手边的圈还叠着。点箭头把小熊挪远些。':
    gap===0?'两个圈刚好碰到，再挪开一点，给手尖留条缝。':
      open?'手尖之间有空隙。把一只小熊移近，空隙还在吗？':'圆圈分开了！点“伸伸手”，看两只小熊的手尖。'
  return <Scene title="给两只小熊留出挥手的地方" status={status} done={gap>0&&open}>
    <svg className="yh-board" viewBox="0 0 340 158" role="img"
      aria-label={'两只熊脚下分开，手能碰到的圆圈'+(gap<0?'重叠':gap===0?'相碰':'已经分开')+(open?'，小熊伸开手臂':'，小熊收着手臂')}>
      <rect width="340" height="158" rx="15" fill="#def5eb"/>
      <path d="M0 117Q65 98 153 124T340 117V143Q340 158 325 158H15Q0 158 0 143Z" fill="#cbebd6"/>
      {[16,58,160,233,318].map((p,i)=><g key={p} transform={'translate('+p+' '+(i%2?19:139)+')'}>
        <path d="M-6-3 0 3 4-5" fill="none" stroke="#6fc2a1" strokeWidth="3" strokeLinecap="round"/>
        {i%2===0&&<circle r="4" cy="-5" fill="#ffcd66" stroke="#fff" strokeWidth="3"/>}
      </g>)}
      {x.map((pos,i)=><g key={i} className="yh-actor" style={{transform:'translate('+pos+'px,79px)'}}>
        <circle r="64" fill={i?'#d5cafd':'#ffe1af'} fillOpacity=".48" stroke={i?'#8263bd':'#b66a23'} strokeDasharray="5 4" strokeWidth="2"/>
      </g>)}
      {gap<0&&<path d={'M'+(x[0]+64)+' 79 A64 64 0 0 0 '+(x[1]-64)+' 79'} stroke="#de663c" strokeWidth="6" fill="none" strokeLinecap="round"/>}
      {x.map((pos,i)=><g key={i} className="yh-actor" style={{transform:'translate('+pos+'px,79px)'}}>
        <g transform="translate(0 44)"><Cushion/></g>
        {[-1,1].map(d=><g transform={'scale('+d+' 1)'} key={d}>
          <rect x="4" y="22" width="12" height="23" rx="6" fill={i?'#a28ad6':'#c78550'}/>
          <g className="yh-paw" style={{transform:open?'rotate(0deg)':'rotate(60deg)'}}>
            <path d="M13 0H56" stroke={i?'#9b86ce':'#c88851'} strokeWidth="12" strokeLinecap="round"/>
            <circle cx="56" r="7" fill={i?'#beaff3':'#e7ac70'} stroke={i?'#715da4':'#955931'} strokeWidth="1.5"/>
          </g>
        </g>)}
        <rect x="-19" y="-10" width="38" height="40" rx="15" fill={i?'#557fcf':'#f37956'}/>
        {i?<path d="M-13 11H13M-13 19H13" stroke="white" strokeWidth="3"/>:<path d="M0 3 3 9 10 10 5 15 6 22 0 19-6 22-5 15-10 10-3 9Z" fill="#fff4c6"/>}
        <g transform="translate(0 -21)"><Head lilac={!!i}/></g>
      </g>)}
      {gap<=0&&<g transform={'translate('+((x[0]+x[1])/2)+' 79)'}>
        <circle r="10" fill="#fff5e6" stroke="#de663c" strokeWidth="1.7"/>
        <path d="M-4-4 4 4M-4 4 4-4" stroke="#ba431c" strokeWidth="2.6" strokeLinecap="round"/>
      </g>}
    </svg>
    <div className="yh-shift">
      {['星星熊','条纹熊'].map((label,i)=><div key={label} role="group" aria-label={'挪动'+label}>
        {[-1,1].map(d=><button type="button" key={d} aria-label={label+(d<0?'向左挪':'向右挪')}
          disabled={positions[i]+(i?-d:d)<0||positions[i]+(i?-d:d)>3}
          onClick={()=>shift(i,d)}>{d===-1?<ArrowLeft aria-hidden/>:<ArrowRight aria-hidden/>}</button>)}
      </div>)}
      <button type="button" className="yh-main" onClick={()=>setOpen(!open)} aria-pressed={open}><Hand size={18} aria-hidden/>{open?'收回手':'伸伸手'}</button>
    </div>
  </Scene>
}

const orders=[[1,0,1,1,0],[0,1,1,0,1,0],[1,1,0,0,1,0]]
function Whistle(){
  const [round,swap]=useState(0)
  const [step,advance]=useState(0)
  const [miss,wrong]=useState(false)
  const [silent,quiet]=useState(false)
  const context=useRef<AudioContext|null>(null)
  useEffect(()=>()=>{void context.current?.close();context.current=null},[])
  const signals=orders[round]
  const done=step===signals.length
  const go=signals[step]===1
  const count=signals.slice(0,step).filter(Boolean).length
  const cue=go?'咚':'叮'
  // A short drum thump or bell chime plays only when the child requests a signal.
  async function sound(){
    try{
      const ctx=context.current??=new AudioContext()
      if(ctx.state==='suspended')await ctx.resume()
      if(ctx.state!=='running'){quiet(true);return}
      const t=ctx.currentTime
      const tone=ctx.createOscillator(),volume=ctx.createGain()
      tone.frequency.setValueAtTime(go?175:1080,t)
      if(go)tone.frequency.exponentialRampToValueAtTime(62,t+.11)
      volume.gain.setValueAtTime(.001,t)
      volume.gain.exponentialRampToValueAtTime(go ? .17 : .07,t+.006)
      volume.gain.exponentialRampToValueAtTime(.001,t+(go ? .16 : .42))
      tone.connect(volume).connect(ctx.destination);tone.start(t);tone.stop(t+.45)
      quiet(false)
    }catch{quiet(true)}
  }
  function act(moving:boolean){
    wrong(moving!==go)
    if(moving===go)advance(step+1)
  }
  return <Scene title="咚走一格，叮就停" change={()=>{swap((round+1)%orders.length);advance(0);wrong(false)}} changeText="换口令"
    done={done} status={done?'小火车到站了！最后一声“叮”，车轮停住了。换你给大人发口令吧。':
      miss?(go?'这声“咚”是小鼓在催车。让火车往前开一格。':'铃铛“叮”一响，车轮就休息。这一声不多走。'):
        (silent?'请大人读出“'+cue+'”。':'点中间的图听一声，也可以请大人念“'+cue+'”。')+'再让火车走或停。'}>
    <svg className="yh-board" viewBox="0 0 344 122" role="img" aria-label={'小火车已前进'+count+'格，一共三格'+(done?'，已经停稳':'')}>
      <rect width="344" height="122" rx="14" fill="#ddf1ff"/>
      <circle cx="37" cy="26" r="14" fill="#ffcf64"/>
      <path d="M77 36Q77 25 89 24C95 4 116 6 119 20Q136 20 137 36ZM182 24Q183 14 192 14Q199-2 211 11Q228 8 229 24Z" fill="#fff"/>
      <path d="M0 83Q60 36 113 67T201 65T344 75V110Q344 122 331 122H13Q0 122 0 110Z" fill="#acdcb0"/>
      <g stroke="#ae7040" strokeWidth="2" strokeLinejoin="round">
        <rect x="274" y="39" width="59" height="51" rx="4" fill="#fff1c7"/>
        <path d="M267 40 282 22H324L340 40Z" fill="#f59158"/>
        <rect x="294" y="54" width="18" height="36" fill="#b8865a"/>
        <circle cx="303" cy="31" r="9" fill="#fff"/><path d="M303 25V31L308 34" fill="none"/>
      </g>
      <path d="M0 94H344" stroke="#706254" strokeWidth="5" strokeDasharray="9 9"/>
      <path d="M0 90H344" stroke="#666f7f" strokeWidth="3"/>
      {[0,1,2,3].map(i=><circle key={i} cx={42+i*84} cy="108" r={i===count?7:5} fill={i<=count?'#305abe':'#fff'} stroke="#496cae" strokeWidth="2"/>)}
      <g className="yh-actor" style={{transform:'translate('+(42+count*84)+'px,77px)'}}>
        <rect x="-29" y="-39" width="30" height="38" rx="5" fill="#4581d0" stroke="#245695" strokeWidth="2"/>
        <rect x="-23" y="-33" width="18" height="17" rx="3" fill="#ecf9ff"/>
        <path d="M-32-39H4M18-27V-14" stroke="#314d77" strokeWidth="7" strokeLinecap="round"/>
        <rect x="-6" y="-21" width="35" height="22" rx="6" fill="#f27449" stroke="#b74926" strokeWidth="2"/>
        <rect x="-33" y="-6" width="68" height="9" rx="4" fill="#ffc754" stroke="#c88527" strokeWidth="2"/>
        {[-19,17].map(x=><g key={x}><circle cx={x} cy="4" r="9" fill="#38435a"/><circle cx={x} cy="4" r="4" fill="#ebf2fb"/></g>)}
      </g>
    </svg>
    <div className="yh-steps" aria-hidden>{signals.map((s,i)=><span key={i} className={i===step?'yh-now':i<step?'yh-past':''}>{i>step?'·':s?'咚':'叮'}</span>)}</div>
    <div className="yh-controls yh-train">
      <button type="button" onClick={()=>act(true)} disabled={done}><ArrowRight aria-hidden/>走</button>
      <button type="button" className="yh-main" disabled={done} aria-label={done?'已到站':['听一听',cue].join('')} onClick={sound}>
        {done?<Check aria-hidden/>:go?<Drum aria-hidden/>:<Bell aria-hidden/>}{done?'到站':cue}{!done&&<Volume2 size={16} aria-hidden/>}
      </button>
      <button type="button" onClick={()=>act(false)} disabled={done}><Pause aria-hidden/>停</button>
    </div>
  </Scene>
}

type Move = '拍手'|'点脚'|'停'
const moves:Move[]=['拍手','点脚','停']
function Motion({move}:{move:Move}){
  if(move==='停')return <Pause aria-hidden/>
  if(move==='点脚')return <Footprints aria-hidden/>
  return <span className="yh-clap" aria-hidden><Hand/><Hand/></span>
}
function Beats(){
  const [score,write]=useState<Move[]>(['拍手','拍手','点脚','停'])
  const [beat,play]=useState(-1)
  const at=beat%4
  const movement=score[at]
  function revise(i:number){
    write(score.map((m,j)=>j===i?moves[(moves.indexOf(m)+1)%3]:m))
    play(-1)
  }
  const info=beat<0?'点“走一拍”，让小兔照格子做。点任一格可以换动作。':
    '第 '+(at+1)+' 拍，'+(movement==='停'?'小兔停住，也要数一拍。':'小兔'+movement+'。')+
    (at===3?'再数一次，回到第一格。':at===0&&beat>0?'新一轮开始啦。':'')
  return <Scene title="四拍一圈，停也数一拍" status={info} done={at===3}>
    <div className="yh-puppet">
      <svg viewBox="0 0 150 148" role="img" aria-label={movement?'小兔'+movement:'小兔准备好了'}>
        <circle cx="75" cy="76" r="66" fill="#e1edff"/>
        <path d="M24 53 27 60 35 62 27 65 24 73 21 65 13 62 21 59ZM126 26 128 31 134 33 128 35 126 41 123 35 118 33 124 31Z" fill="#fdc455"/>
        <ellipse cx="75" cy="131" rx="55" ry="11" fill="#bfd7f0"/>
        <g key={beat} className={movement==='拍手'?'yh-hop':''} strokeLinecap="round" strokeLinejoin="round">
          <path d="M65 102V127M85 102 95 127" stroke="#a78176" strokeWidth="15"/>
          <path d="M65 102V127M85 102 95 127" stroke="#fffaf2" strokeWidth="12"/>
          <path d="M64 129H55" stroke="#ef7953" strokeWidth="12"/>
          <g className={movement==='点脚'?'yh-tap':''}>
            <path d="M95 128H106" stroke="#ef7953" strokeWidth="12"/>
            {movement==='点脚'&&<path d="m114 119 6-4m-2 13h7m-11 7 5 3" stroke="#cf6923" strokeWidth="3.2"/>}
          </g>
          <rect x="52" y="65" width="46" height="47" rx="17" fill="#5e8bdf" stroke="#3b66ba" strokeWidth="2"/>
          <path d="M55 96H95M57 103H92" stroke="#a0c6ff" strokeWidth="4"/>
          <g transform="translate(75 51) scale(1.12)"><Head pet="bunny"/></g>
          {[-1,1].map(d=><g key={d} transform={'translate(75 0) scale('+d+' 1)'}>
            <g className={movement==='拍手'?'yh-clapping':''}>
              <path d={movement==='拍手'?'M21 81 5 87':'M21 81 32 96'} stroke="#a78176" strokeWidth="14"/>
              <path d={movement==='拍手'?'M21 81 5 87':'M21 81 32 96'} stroke="#fffcf4" strokeWidth="11"/>
            </g>
          </g>)}
          {movement==='拍手'&&<path d="M68 79 65 76M75 78V74M82 79 85 76" stroke="#f9ae37" strokeWidth="3"/>}
          {movement==='停'&&<g fill="#355dad"><circle cx="124" cy="76" r="15" fill="#fff"/><rect x="117" y="68" rx="2" width="5" height="16"/><rect x="126" y="68" rx="2" width="5" height="16"/></g>}
        </g>
      </svg>
      <button type="button" className="yh-main" onClick={()=>play(beat+1)}><Hand size={19} aria-hidden/>走一拍</button>
    </div>
    <div className="yh-beats" role="group" aria-label="每点一格换一次动作">
      {score.map((m,i)=><button key={i} type="button" onClick={()=>revise(i)} aria-current={i===at?'step':undefined}
        aria-label={'第'+(i+1)+'拍，'+m+'，点一下换动作'}>
        <b>{i+1}</b><Motion move={m}/><span>{m}</span>
      </button>)}
    </div>
  </Scene>
}

type Toy='小车' | '布偶' | '皮球'
const toys:Toy[]=['小车','布偶','皮球']
function ToyIcon({toy}:{toy:Toy}){
  return <svg viewBox="0 0 72 64" aria-hidden strokeWidth="2" strokeLinejoin="round">
    {toy==='小车'?<>
      <path d="M7 46V33Q7 27 17 27L25 14H46L55 27Q66 28 66 36V46Z" fill="#f68456" stroke="#b3442b"/>
      <path d="M22 27 28 18H43L50 27Z" fill="#d2f3ff" stroke="#b3442b"/>
      <path d="M35 17V27" stroke="#b3442b"/>
      {[20,53].map(x=><g key={x}><circle cx={x} cy="46" r="9" fill="#425067"/><circle cx={x} cy="46" r="4" fill="#dcecff"/></g>)}
      <path d="M60 35H64" stroke="#ffffc2" strokeWidth="4" strokeLinecap="round"/>
    </>:toy==='布偶'?<>
      <path d="M16 39 36 36 56 39M23 55 34 41 49 55" stroke="#b57c49" strokeWidth="12" strokeLinecap="round" fill="none"/>
      <ellipse cx="36" cy="40" rx="14" ry="13" fill="#66c59c"/>
      <g transform="translate(36 20) scale(.8)"><Head/></g>
    </>:<>
      <circle cx="36" cy="32" r="25" fill="#70a6ed" stroke="#315c9f"/>
      <path d="M13 23Q46 28 50 52M25 10Q34 29 16 45M27 55Q29 24 55 17M45 36Q56 37 60 26" stroke="#f6f9ff" fill="none" strokeWidth="4"/>
      <circle cx="35" cy="31" r="6" fill="#ffce68"/>
    </>}
  </svg>
}

function Shelves(){
  const [bins,put]=useState<(Toy|null)[]>([null,null,null])
  const [taken,find]=useState(0)
  const [warning,warn]=useState('')
  const filled=bins.filter(Boolean).length
  const hunt=filled===3
  const target=toys[hunt?2-taken:filled]
  const done=taken===3
  function tap(i:number){
    if(done)return
    const toy=bins[i]
    if(!hunt){
      if(toy){warn('这个盒子已经贴了'+toy+'。再找一个空盒子。');return}
      put(bins.map((v,k)=>k===i?target:v))
    }else{
      if(toy!==target){warn('这里贴的是'+toy+'，看看哪个盒子贴着'+target+'。');return}
      find(taken+1)
    }
    warn('')
  }
  return <Scene title={!hunt?'给玩具贴上回家的记号':'合上盖子，照着记号找'}
    status={done?'三件都找到了！再玩时换个放法，请家人照着贴纸来找。':
      warning||(hunt?'小兔要找'+target+'。点有相同贴纸的盒子，把它拿出来。':
        '想把'+target+'放在哪个空盒里？点一下，放进去并贴好记号。')}
    done={done} change={done?()=>{put([null,null,null]);find(0);warn('')}:undefined} changeText="换个放法">
    <div className="yh-shelf">
      <div className="yh-fetch">
        <Face pet="bunny"/>
        <div>{done?toys.map(t=><ToyIcon key={t} toy={t}/>):<><ToyIcon toy={target}/><b>{hunt?'找':'放'}{target}</b></>}</div>
      </div>
      <div className="yh-boxes">
        {bins.map((toy,i)=>{
          const out=toy!==null&&toys.indexOf(toy)>=3-taken
          return <button key={i} type="button" onClick={()=>tap(i)} disabled={out}
            aria-label={'第'+(i+1)+'个盒子，'+(toy?(toy+'贴纸'+(out?'，已取出':'')):'空盒子')}>
            <span className="yh-inside">{toy&&(!hunt||out)&&<ToyIcon toy={toy}/>}</span>
            <span className={'yh-box'+(hunt&&!out?' yh-closed':'')}>
              <span>{toy?<ToyIcon toy={toy}/>:'＋'}</span>
            </span>
          </button>
        })}
      </div>
    </div>
  </Scene>
}

function Fold(){
  const [lifted,pick]=useState<number|null>(null)
  const [joined,match]=useState([false,false])
  const [hint,tell]=useState('')
  const [flat,smooth]=useState(false)
  const folded=joined.every(Boolean)
  function pair(i:number){
    if(joined[i])return
    if(lifted===null){tell('从下面选一个角，捏好再往上折。');return}
    if(i!==lifted){tell('这样会交叉。找正上方和它形状相同的记号。');return}
    match(joined.map((v,k)=>v||k===i))
    pick(null);tell('')
  }
  const info=flat?'两个角都对上了，鼓包也平了。手指沿着折边走一走。':
    folded?'对齐啦！扶好角，点鼓起来的地方，帮毛巾抚平。':
    hint||(lifted!==null?'现在捏住了'+(lifted?'右边的方角':'左边的圆角')+'，再点它正上方的朋友。':
      joined.some(Boolean)?'这一边对齐了，另一边还垂着。再捏下面的那个角。':'先点下面的圆点或方块，再点正上方相同的记号。')
  return <Scene title="给毛巾的两个角找朋友" status={info} done={flat}>
    <div className="yh-cloth">
      <svg viewBox="0 0 300 224" aria-hidden>
        <rect x="43" y="35" width="214" height="80" rx="6" fill="#9bdccc" stroke="#438e80" strokeWidth="2.2"/>
        <path d="M48 53H252M48 60H252" stroke="#d9fff0" strokeWidth="3" strokeDasharray="6 4"/>
        {!folded&&<g transform={joined[1]?'translate(300) scale(-1 1)':undefined}>
          <path d={joined.some(Boolean)?'M150 115H257V189Q257 195 251 195Q180 185 150 115Z':'M43 115H257V188Q257 195 250 195H50Q43 195 43 188Z'} fill="#8dd6c1" stroke="#438e80" strokeWidth="2"/>
          <path d={joined.some(Boolean)?'M198 172Q231 181 251 177M204 180Q232 188 251 184':'M48 173H252M48 181H252'} fill="none" stroke="#fff7c2" strokeWidth="4"/>
          {joined.some(Boolean)&&<path d="M43 115V40Q43 35 48 35Q121 41 150 115Z" fill="#f7d787" stroke="#bd8433" strokeWidth="2"/>}
        </g>}
        {folded&&<>
          <rect x="43" y="35" width="214" height="80" rx="5" fill="#f7d787" stroke="#bd8433" strokeWidth="2"/>
          <path d="M49 50H251M49 57H251" stroke="#fff3cb" strokeWidth="3.5"/>
          {!flat&&<path d="M80 95Q107 95 113 65T150 52Q180 46 187 70T222 95" fill="#ffe9a6" stroke="#d8a34c" strokeWidth="3"/>}
          <path d="M63 89H103M197 89H237" stroke="#bc842e" strokeWidth="2.2" strokeDasharray="4 3"/>
          {flat&&<path d="M81 91H219" stroke="#ba862d" strokeWidth="2.2" strokeDasharray="4 3"/>}
        </>}
        <path d="M45 115H255" stroke={folded?'#af7836':'#367f72'} strokeWidth="2.6" strokeDasharray={folded?'':'6 5'}/>
        {lifted!==null&&<g transform={'translate('+(lifted?257:43)+' 0)'} fill="none" stroke="#325ac7" strokeWidth="3" strokeLinecap="round">
          <path d="M0 158V74" strokeDasharray="5 6"/><path d="M-9 82 0 72 9 82"/>
        </g>}
        {folded&&<g fill="#7b98c0" stroke="none" transform="translate(150 160)">
          <path d="M-50 0H50" stroke="#aec2df" strokeWidth="1.5" strokeDasharray="4 4"/>
          {flat?<path d="M-9 -3 -2 4 10-9" fill="none" stroke="#177d61" strokeWidth="4" strokeLinecap="round"/>:
            <path d="M-18 0Q0-25 18 0" stroke="#bd8433" strokeWidth="3" fill="#ffe9a6"/>}
        </g>}
      </svg>
      {[0,1].map(i=>{
        const pos=i?'右':'左'
        const mark=i?'方块':'圆点'
        return <div key={i} className={i?'yh-right':'yh-left'}>
          <button type="button" className="yh-far" disabled={joined[i]} onClick={()=>pair(i)}
            aria-label={pos+'上角'+mark+(joined[i]?'已对齐':'')}>
            <span>{joined[i]&&<Check size={18} aria-hidden/>}</span>
          </button>
          {!joined[i]&&<button type="button" className="yh-near" aria-pressed={lifted===i}
            onClick={()=>{pick(lifted===i?null:i);tell('')}} aria-label={'捏住'+pos+'下角'+mark}><span/></button>}
        </div>
      })}
      {folded&&<button type="button" className="yh-smooth" onClick={()=>smooth(true)} disabled={flat}>
        {flat?<Check size={18} aria-hidden/>:<Hand size={18} aria-hidden/>}{flat?'平了':'抚平'}
      </button>}
    </div>
  </Scene>
}

const requests=[
  ['三角屋顶','请把三角屋顶递给我。','小兔接过屋顶。城堡搭高了，方积木还留在原处。'],
  ['方积木','请收好方积木，城堡还要玩。','方积木回筐了，城堡还在。小兔可以接着搭。'],
  ['自己的小车','我想自己搭，你收自己的小车吧。','小车回家了。你收了自己的玩具，小兔还能自己搭。'],
]
function Block({n}:{n:number}){
  return n===2?<ToyIcon toy="小车"/>:<svg viewBox="0 0 68 60" aria-hidden>
    {n===0?<path d="M5 50 33 9Q35 6 37 10L63 50Z" stroke="#ac4828" strokeWidth="2.5" fill="#f48157" strokeLinejoin="round"/>:
      <rect x="10" y="6" width="48" height="48" rx="6" fill="#85b5f3" stroke="#396fb3" strokeWidth="2.5"/>}
    <path d={n===0?'M19 41 34 20':'M18 41V15H46'} stroke="#fff" strokeOpacity=".55" strokeLinecap="round" strokeWidth="4" fill="none"/>
  </svg>
}
function Help(){
  const [round,change]=useState(0)
  const [asked,answer]=useState(false)
  const [done,help]=useState(false)
  const [note,tell]=useState('')
  function offer(n:number){
    if(!asked){tell('先别搬，问问小兔想怎么做。');return}
    if(n!==round){tell(round===2?'小兔想自己搭。找找你自己的玩具。':'听到小兔说的是'+requests[round][0]+'。其余的先不动。');return}
    help(true);tell('')
  }
  return <Scene title="城堡还没搭完，先问小兔" done={done}
    change={()=>{change((round+1)%requests.length);answer(false);help(false);tell('')}} changeText="换个心愿"
    status={done?requests[round][2]:note||(!asked?'点“要我帮忙吗”，听听小兔的心愿。':'照着小兔的心愿，点下面的东西。别拆掉搭好的城堡。')}>
    <div className="yh-help">
      <div className="yh-say">
        <Face pet="bunny"/>
        <span>{done?'谢谢你先问我！':asked?<><Block n={round}/>{requests[round][1]}</>:'我还在搭城堡。'}</span>
      </div>
      <svg viewBox="0 0 324 105" role="img" aria-label={done?requests[round][2]:'搭到一半的城堡和一只收纳筐'}>
        <path d="M0 87Q74 80 153 87T324 83V105H0Z" fill="#dae9ca"/>
        <g strokeWidth="2" strokeLinejoin="round">
          <rect x="48" y="59" width="31" height="33" rx="3" fill="#ffd071" stroke="#c28d34"/>
          <rect x="114" y="59" width="31" height="33" rx="3" fill="#ffd071" stroke="#c28d34"/>
          <rect x="40" y="44" width="113" height="16" rx="3" fill="#91d1bd" stroke="#499884"/>
          <rect x="73" y="23" width="47" height="21" rx="3" fill="#86b5ee" stroke="#396fb3"/>
          {done&&round===0&&<path className="yh-appear" d="M66 23 96 2 127 23Z" stroke="#ac4828" fill="#f48157"/>}
          {done&&round>0&&<g className="yh-appear" transform="translate(222 18)">
            <svg width="56" height="53"><Block n={round}/></svg>
          </g>}
          <path d="M204 56H294L282 94H216Z" fill="#f7cb83" stroke="#b98141"/>
          <rect x="200" y="51" width="98" height="11" rx="4" fill="#ffe4ab" stroke="#b98141"/>
          <path d="M220 72H278M221 81H276" stroke="#c89859" strokeDasharray="6 4"/>
        </g>
      </svg>
      <div className="yh-offers">
        {requests.map(([label],i)=><button key={label} type="button" onClick={()=>offer(i)} disabled={done} aria-label={label}>
          {done&&i===round?<Check aria-hidden/>:<Block n={i}/>}
        </button>)}
      </div>
    </div>
    <button className="yh-main yh-centered" type="button" onClick={()=>{answer(true);tell('')}} disabled={done}>
      <MessageCircle size={18} aria-hidden/>{asked?'再听听心愿':'要我帮忙吗'}
    </button>
  </Scene>
}

const places=['门边','桌边']
const troubles=['碎玻璃','不明液体']
function Location({place}:{place:number}){
  return place===0?<g stroke="#94613d" strokeWidth="2.3" strokeLinejoin="round">
    <path d="M-27 0V-75H27V0" fill="#f7cc90"/>
    <path d="M-21 0V-69H21V0Z" fill="#f7e3ba"/>
    <rect x="-15" y="-64" width="30" height="25" rx="3" fill="#9fdbf7"/>
    <circle cx="12" cy="-27" r="3" fill="#d18b33"/>
  </g>:<g stroke="#94613d" strokeWidth="2.3">
    <rect x="-33" y="-46" width="9" height="46" rx="2" fill="#c68d5a"/>
    <rect x="24" y="-46" width="9" height="46" rx="2" fill="#c68d5a"/>
    <rect x="-41" y="-54" width="82" height="12" rx="3" fill="#e8ab70"/>
    <path d="M-5-54H16L20-68H-9Z" fill="#efa36a"/>
    <path d="M6-68Q-18-74-10-81Q-4-84 5-73Q16-90 22-81Q25-74 6-68" fill="#72bc82" stroke="#468965"/>
  </g>
}
function Trouble({kind}:{kind:number}){
  return kind===0?<g fill="#c8f0ff" stroke="#477699" strokeWidth="2" strokeLinejoin="round">
    <path d="M-21-10-7-1-24 6ZM-8 9-2-10 8 7ZM13 3 20-12 26 1Z"/>
    <path d="M-15-16-21-22M0-18V-26M15-17 21-23" fill="none" stroke="#dc703c" strokeLinecap="round"/>
  </g>:<g stroke="#527fa8" strokeWidth="2" fill="#96cced">
    <path d="M-27-1Q-25-11-6-8C8-18 18-4 15-4Q31-2 27 6Q21 10 10 7C-2 15-17 9-15 6Q-29 7-27-1Z"/>
    <path d="M2-33Q-8-21 2-18Q12-20 2-33Z"/>
    <path d="M-16-2-8-3" stroke="#fff" strokeWidth="3" strokeLinecap="round"/>
  </g>
}
const settings=[[0,0],[1,1],[1,0],[0,1]]
function Notice(){
  const [round,change]=useState(0)
  const [phase,act]=useState(0)
  const [where,tell]=useState<number|null>(null)
  const [what,describe]=useState<number|null>(null)
  const [warning,warn]=useState('')
  const [place,kind]=settings[round]
  const report=places[place]+'有'+troubles[kind]
  const complete=phase===3&&where===place&&what===kind
  function respond(n:number){
    if(n!==phase){
      warn(phase===0?'小熊先停住脚，别靠近。':phase===1?'先退到左边空垫子上，离远些就叫大人。':'小熊已经退开了，现在叫大人。')
      return
    }
    warn('');act(phase+1)
  }
  function reportToAdult(isPlace:boolean,n:number){
    if(isPlace)tell(n);else describe(n)
    warn(n===(isPlace?place:kind)?'':isPlace?'再看看图，旁边是门还是桌子？':'看看图上是尖尖的碎片，还是摊开的液体？')
  }
  const hint=phase===0?'和大人看图。小熊发现了危险，先让脚停下来。':
    phase===1?'小熊停住了。点“退开”，回左边的空垫子。':
    phase===2?'小熊退到了安全处。大声叫老师来，别自己碰。':
      '从安全处告诉老师哪里有什么。点一张地点图和一张物品图。'
  return <Scene title="小熊遇到危险，帮它退开" done={complete}
    changeText="换张图" change={()=>{change((round+1)%settings.length);act(0);tell(null);describe(null);warn('')}}
    status={complete?'“老师，'+report+'！”小熊在安全处等，大人来处理。':warning||hint}>
    <svg viewBox="0 0 340 153" className="yh-board" role="img" aria-label={'图中'+report+'，'+['小熊正在收玩具','小熊停住了','小熊已退到空垫子上','小熊在空垫子上，老师来了'][phase]}>
      <rect width="340" height="153" rx="14" fill="#e0edff"/>
      <path d="M0 91H340V139Q340 153 326 153H14Q0 153 0 139Z" fill="#f9eacb"/>
      <g transform="translate(283 92)"><Location place={place}/></g>
      <g transform="translate(260 125)"><Trouble kind={kind}/></g>
      <g transform="translate(84 129) scale(1.4 1.2)"><Cushion/></g>
      {phase===3&&<g className="yh-appear" transform="translate(34 48)">
        <rect x="-22" y="12" width="44" height="60" rx="12" fill="#5185d4"/>
        <path d="M-15 15 0 34 15 15" fill="#eff5ff"/>
        <g transform="scale(1.15)"><Head pet="cat"/></g>
        <rect x="-11" y="35" width="22" height="16" rx="2" fill="#fff"/>
        <path d="M-6 40H6M-6 46H4" stroke="#678dae" strokeWidth="2"/>
      </g>}
      <g className="yh-actor" style={{transform:'translate('+(phase<2?169:91)+'px,72px)'}}>
        <path d="M-9 35V51M9 35V51" stroke="#995e3d" strokeWidth="12" strokeLinecap="round"/>
        <rect x="-18" y="8" width="36" height="36" rx="12" fill="#f17b4f"/>
        <Head/>
        {phase===1&&<g transform="translate(0 -40)">
          <circle r="14" fill="#e56242"/><path d="M-4-6V6M4-6V6" stroke="white" strokeWidth="4"/>
        </g>}
      </g>
      {phase===1&&<path d="M135 111H100L111 100M100 111 111 122" fill="none" stroke="#286c60" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>}
      {phase===2&&<path d="M59 64 43 59M59 73H40M59 82 43 87" stroke="#345cb5" strokeWidth="3" strokeLinecap="round"/>}
    </svg>
    {phase<3?<div className="yh-three">
      {['停住','退开','叫大人'].map((label,i)=><button type="button" key={label} onClick={()=>respond(i)} disabled={phase>i}>
        {phase>i?<Check aria-hidden/>:i===0?<Hand aria-hidden/>:i===1?<ArrowLeft aria-hidden/>:<MessageCircle aria-hidden/>}{label}
      </button>)}
    </div>:<div className="yh-reports">
      {[places,troubles].map((group,k)=><div key={k} role="group" aria-label={k?'看到什么':'在哪里'}>
        {group.map((word,i)=><button key={word} type="button" disabled={complete} aria-pressed={(k?what:where)===i} onClick={()=>reportToAdult(k===0,i)}>
          <svg aria-hidden viewBox={k?'-32 -40 64 54':'-44 -91 88 96'}>{k?<Trouble kind={i}/>:<Location place={i}/>}</svg>
          {word}
        </button>)}
      </div>)}
    </div>}
  </Scene>
}

function Napkin(){
  return <svg viewBox="0 0 36 40" aria-hidden>
    <path d="M3 3H33V37H3Z" fill="#fff8db" stroke="#c15d33" strokeWidth="2.5" strokeLinejoin="round"/>
    <path d="M9 4V36M26 4V36M4 10H32M4 29H32" stroke="#f09361" strokeWidth="2"/>
    <path d="M16 4V36M5 17H32" stroke="#ffcc8f" strokeWidth="4"/>
  </svg>
}
const dinners:{people:(Pet|null)[];linen:number[]}[]=[
  {people:['bear','bunny','cat'],linen:[2,1,0,0]},
  {people:['cat',null,'bunny'],linen:[0,1,0,2]},
  {people:[null,'bear','cat'],linen:[0,0,2,1]},
  {people:['cat','bunny','bear'],linen:[0,0,0,4]},
]
function Dinner(){
  const [round,change]=useState(0)
  const [counts,move]=useState(dinners[0].linen)
  const [holding,hold]=useState(false)
  const [info,say]=useState('')
  const guests=dinners[round].people
  const done=!holding&&guests.every((g,i)=>counts[i]===(g?1:0))
  function handle(i:number){
    const box=i===3
    const guest=guests[i]
    const at=box?'备用筐':guest?names[guest]+'面前':'空座位'
    if(!holding&&!counts[i]){say('这里还没有餐巾。先从有多的地方拿一张。');return}
    if(holding&&!box&&!guest){say('这张椅子没人坐。看看谁的盘子旁边还空着。');return}
    if(holding&&!box&&counts[i]>=2){say('这里已经有两张了。看看别处有没有少的。');return}
    const next=counts.map((n,j)=>i===j?n+(holding?1:-1):n)
    move(next)
    hold(!holding)
    say(!holding?'从'+at+'拿了一张。点一个位子放下，多的可以放进备用筐。':
      !box&&next[i]>1?at+'有两张。拿起多的一张，再看看别的位子。':
        '已经放在'+at+'。沿着桌边看看，每位客人都有一张吗？')
  }
  const prompt=round===0?'小熊有两张。先从它面前拿一张，再送给少了的那位。':'点有餐巾的地方拿一张，再点客人的位子放下。空椅子不用摆。'
  return <Scene title="一位客人，一张餐巾" done={done} changeText="换桌客人"
    change={()=>{const r=(round+1)%dinners.length;change(r);move(dinners[r].linen);hold(false);say('')}}
    status={done?'每位客人面前都有一张。'+(counts[3]?'筐里多出的一张留着备用。':'一张也没剩，正好！'):info||prompt}>
    <div className="yh-dinner">
      <div className="yh-table">
        {guests.map((guest,i)=><button type="button" key={i} onClick={()=>handle(i)}
          aria-label={(guest?names[guest]:'空座位')+'，有'+counts[i]+'张餐巾，'+(holding?'放下一张':'拿起一张')}>
          <span className="yh-guest">{guest?<Face pet={guest}/>:<span>空位</span>}</span>
          <span className="yh-setting"><i aria-hidden/>
            <span className="yh-linen">{Array.from({length:counts[i]},(_,j)=><Napkin key={j}/>)}</span>
          </span>
        </button>)}
      </div>
      <div className="yh-sideboard">
        <span className="yh-hand"><HandHelping aria-hidden/>{holding?<Napkin/>:'空手'}</span>
        <button type="button" onClick={()=>handle(3)} aria-label={'备用筐里有'+counts[3]+'张餐巾，'+(holding?'放下一张':'拿起一张')}>
          <span>{Array.from({length:counts[3]},(_,j)=><Napkin key={j}/>)}</span>备用筐
        </button>
      </div>
    </div>
  </Scene>
}

export const activities={
  'medicine-foods':Pantry,
  'sports-space':Meadow,
  'sports-cue':Whistle,
  'sports-beat':Beats,
  'labor-places':Shelves,
  'labor-fold':Fold,
  'labor-help':Help,
  'labor-stop':Notice,
  'labor-set':Dinner,
}
