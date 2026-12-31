import {useState, type ReactNode} from 'react'
import {ArrowDown,ArrowLeft,ArrowRight,ArrowUp,Check,Play,RotateCcw,Shuffle,Undo2} from 'lucide-react'
import './youngCode.css'

function Game({title,aside,children,done,message}:{
  title:ReactNode,aside?:ReactNode,children:ReactNode,done:boolean,message:string
}){
  return <div className="yc">
    <div className="yc-head"><strong>{title}</strong>{aside}</div>
    <div className="yc-main">{children}</div>
    <div role="status" aria-atomic="true" className={done?'yc-good':''}>
      {done&&<Check size={20} aria-hidden="true"/>}{message}
    </div>
  </div>
}
function Scene({label,children,height=160}: {label:string,children:ReactNode,height?:number}){
  return <div className="yc-scene">
    <svg viewBox={'0 0 320 '+height} role="img" aria-label={label} strokeLinecap="round" strokeLinejoin="round">{children}</svg>
  </div>
}
function Swap({label,onClick}:{label:string,onClick:()=>void}){
  return <button type="button" onClick={onClick}><Shuffle size={16} aria-hidden="true"/>{label}</button>
}

// 回放只移动到下一张，整排指令卡始终保留。
function useTrail<T>(){
  const [steps,setSteps]=useState<T[]>([])
  const [cursor,seek]=useState(0)
  const playing=cursor<steps.length
  function edit(next:T[]){setSteps(next);seek(next.length)}
  return {
    steps,cursor,playing,shown:steps.slice(0,cursor),
    add:(item:T)=>edit([...steps,item]),
    undo:()=>edit(steps.slice(0,-1)),
    start:()=>edit([]),
    play:()=>seek(playing?cursor+1:0),
    reverse:()=>{setSteps(steps.slice().reverse());seek(0)},
  }
}
type Trail<T>=ReturnType<typeof useTrail<T>>
function Tape<T>({trail,slots,tile,name,clear,paired=false,targets,canReverse}:{
  trail:Trail<T>,slots:number,tile:(step:T)=>ReactNode,name:(step:T)=>string,clear?:()=>void,paired?:boolean,targets?:string[],canReverse?:boolean
}){
  const {cursor,steps,playing}=trail
  return <div className={'yc-tape'+(paired?' yc-paired':'')}>
    <ol aria-label="从左往右的动作卡">
      {Array.from({length:slots},(_,i)=>{
        const full=i<steps.length
        return <li key={i} className={i<cursor?'yc-used':full?'yc-waiting':''}
          aria-current={i===cursor-1?'step':undefined} aria-label={'第'+(i+1)+'张，'+(full?name(steps[i]):targets?.[i]??'空位')}>
          {full?tile(steps[i]):targets?.[i]??i+1}
        </li>
      })}
    </ol>
    <div className="yc-tools">
      {canReverse!==undefined&&<button type="button" disabled={!canReverse} onClick={trail.reverse}><Shuffle size={17} aria-hidden="true"/>换顺序</button>}
      <button type="button" disabled={!steps.length||playing} onClick={()=>{clear?.();trail.undo()}}>
        <Undo2 size={18} aria-hidden="true"/>退一步
      </button>
      <button type="button" disabled={!steps.length} className={playing?'yc-play':''} onClick={()=>{clear?.();trail.play()}}>
        {playing?<Play size={17} aria-hidden="true"/>:<RotateCcw size={17} aria-hidden="true"/>}{playing?'演一步':'回放'}
      </button>
    </div>
  </div>
}

function Star(){
  return <path d="M0-13 4-5 13-4 6 3 8 12 0 8-8 12-6 3-13-4-4-5Z" fill="#fff5be" stroke="#a7621c" strokeWidth="1.4"/>
}
function Block(){
  return <g stroke="#b66319" strokeWidth="2">
    <path d="M-22-16-11-26H27L17-16Z" fill="#ffe499"/>
    <path d="M17-16 27-26V13L17 23Z" fill="#e98e29"/>
    <rect x="-22" y="-16" width="39" height="39" rx="4" fill="#ffbb45"/>
    <g transform="translate(-2.5 3)"><Star/></g>
  </g>
}
type BoxMove='开盖'|'放进去'|'盖好'
const boxOrder:BoxMove[]=['开盖','放进去','盖好']
const boxDescription=['积木在盒外，盒盖合着','积木还在外面，盖子拿开了','积木在盒里，盖子还开着','积木在盒里，盖子盖好了']
function BoxCard({move}:{move:BoxMove}){
  return <svg viewBox="0 0 50 44" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
    {move==='放进去'?<g transform="translate(23 23) scale(.8)"><Block/></g>:
      <g stroke="#227066" strokeWidth="2">
        <rect x="7" y="24" width="36" height="17" rx="3" fill="#8cdec7"/>
        <rect x="4" y={move==='开盖'?3:20} width="42" height="7" rx="2" fill="#429cc5" stroke="#1c608c"/>
        <path d={move==='开盖'?'M25 21V13M20 17l5-5 5 5':'M25 3V15M19 10l6 6 6-6'} fill="none" stroke="#2252b4" strokeWidth="3"/>
      </g>}
  </svg>
}
function Pack(){
  const trail=useTrail<BoxMove>()
  const [notice,say]=useState('')
  const {cursor:i,playing}=trail
  const open=i===1||i===2,inside=i>=2,done=i===3
  function put(move:BoxMove){
    if(move===boxOrder[i]){say('');trail.add(move);return}
    if(move==='盖好'&&open){trail.undo();say('空盒子合上了。积木还在外面，再开一次吧。');return}
    if(move==='放进去')say(open?'积木已经在盒里啦。看看盖子。':'盖子挡住了！先挪开什么，积木才能进去？')
    else say(open?'盖子已经拿开了。看看积木在哪儿。':'盒子已经盖好，积木还在外面。')
  }
  const prompt=['点动作卡，先让积木能进盒子。','盒子开了。下一步，该动哪样东西？','星星进了盒子，还差哪一步？','收好了！指着三张卡，把顺序讲一遍。']
  return <Game title="把星星积木收好" done={done} message={notice||(playing?boxDescription[i]+'。点“演一步”接着看。':prompt[i])}>
    <Scene label={boxDescription[i]}>
      <path d="M0 113H320V160H0Z" fill="#ffe7bf"/>
      <path d="M0 113H320M14 140h52m9 9h63m120-10h41" fill="none" stroke="#e7bd87" strokeWidth="2"/>
      <ellipse cx="214" cy="139" rx="79" ry="8" fill="#deb17e" opacity=".52"/>
      <path d="M147 79 164 59H268L282 79Z" fill="#417d82" stroke="#236967" strokeWidth="2"/>
      <path d="M155 77 167 65H264L274 77Z" fill="#23586c"/>
      {!inside&&<ellipse cx="61" cy="130" rx="34" ry="5" fill="#d9a667" opacity=".6"/>}
      <g className="yc-shift" style={{transform:inside?'translate(216px,100px)':'translate(60px,104px)'}}><Block/></g>
      <rect x="147" y="79" rx="7" width="135" height="58" fill="#73d4bb" fillOpacity=".38" stroke="#277f77" strokeWidth="2.5"/>
      <path d="M148 82H281M150 129H279" stroke="#3fae98" strokeWidth="6"/>
      <path d="M158 91v24m7-24v10" stroke="white" strokeWidth="3" opacity=".8"/>
      <g className="yc-shift" style={{transform:open?'translate(-75px,-43px)':'translate(0,0)'}}>
        <path d="M142 70 157 54H273L287 70Z" fill="#a2dcff" stroke="#286faa" strokeWidth="2.3"/>
        <rect x="142" y="70" width="145" height="15" rx="4" fill="#63adea" stroke="#286faa" strokeWidth="2.3"/>
        <path d="M159 74H265" stroke="#cdeeff" strokeWidth="3"/>
      </g>
      {done&&<path d="M127 54v20m-10-10h20m140-43v18m-9-9h18" stroke="#d48d15" strokeWidth="5"/>}
      {!open&&!inside&&notice&&<path d="M86 88Q112 58 135 62m-9-9 10 9-11 7" fill="none" stroke="#c94d2c" strokeWidth="4" strokeDasharray="5 6"/>}
    </Scene>
    <div className="yc-controls yc-cards" role="group" aria-label="选择收积木的动作">
      {(['放进去','盖好','开盖'] as const).map(move=><button key={move} type="button" disabled={playing||done} onClick={()=>put(move)}>
        <BoxCard move={move}/>{move}
      </button>)}
    </div>
    <Tape trail={trail} slots={3} name={x=>x} tile={move=><BoxCard move={move}/>} clear={()=>say('')}/>
  </Game>
}

type Spot=[number,number]
const moves={上:[0,-1],下:[0,1],左:[-1,0],右:[1,0]} as const
type Direction=keyof typeof moves
const arrows={上:ArrowUp,下:ArrowDown,左:ArrowLeft,右:ArrowRight}
function Arrow({way}:{way:Direction}){
  const Icon=arrows[way]
  return <Icon size={27} strokeWidth={2.8} aria-hidden="true"/>
}
function advance([x,y]:Spot,dir:Direction):Spot{return [x+moves[dir][0],y+moves[dir][1]]}
function trailPoints(start:Spot,route:Direction[]){
  const points=[start]
  for(const dir of route)points.push(advance(points[points.length-1],dir))
  return points
}
function inMap([x,y]:Spot,w:number){return x>=0&&x<w&&y>=0&&y<2}
function equals(a:Spot,b:Spot){return a[0]===b[0]&&a[1]===b[1]}
function place([col,row]:Spot,wide=false){
  return (col===0?'左':wide&&col===1?'中':'右')+(row?'下格':'上格')
}
function Car(){
  return <g stroke="#234772" strokeWidth="2.2">
    <ellipse cy="17" rx="32" ry="5" fill="#8498af" stroke="none" opacity=".34"/>
    <path d="M-24 0-17-16Q-15-20-10-20H11Q15-20 17-15L24 0Z" fill="#ff8e49"/>
    <path d="M-17-3-12-14H11L17-3Z" fill="#e4f6ff" strokeWidth="1.8"/>
    <rect x="-24" y="5" width="11" height="14" rx="4" fill="#354767"/>
    <rect x="13" y="5" width="11" height="14" rx="4" fill="#354767"/>
    <rect x="-28" y="-4" width="56" height="17" rx="8" fill="#ff995a"/>
    <circle cx="-18" cy="3" r="4" fill="#fff9cf"/><circle cx="18" cy="3" r="4" fill="#fff9cf"/>
    <path d="M-5 5Q0 11 5 5" fill="none"/>
  </g>
}
function Cottage(){
  return <g stroke="#875028" strokeWidth="2.2">
    <rect x="-22" y="-11" width="44" height="33" rx="4" fill="#fff4c8"/>
    <path d="M-29-8 0-29 29-8 26-4 0-21-26-4Z" fill="#fd8666"/>
    <path d="M-8 22V8a8 8 0 0 1 16 0V22Z" fill="#77c8b3"/>
    <circle cx="3" cy="12" r="1.5" fill="#386052" stroke="none"/>
  </g>
}
function Lawn(){
  return <>
    <path d="M0 102Q62 76 136 107T320 94V190H0Z" fill="#d8efd5"/>
    <path d="M0 137Q98 153 173 130T320 141V190H0Z" fill="#bce5ca"/>
    <path d="M12 41Q10 32 21 31Q24 18 36 26Q47 24 48 34Q57 33 57 41ZM248 31Q247 23 260 22Q266 7 278 17Q290 16 293 26Q301 23 304 31Z" fill="#fff"/>
    <g stroke="#579e7d" strokeWidth="2.5" fill="none"><path d="m14 144 4 6 4-10m274 12 5 8 4-10M7 105h1M311 108h1"/></g>
  </>
}
function MapScene({start,home,route,road,miss,bump}:{
  start:Spot,home:Spot,route:Direction[],road?:Direction[],miss?:boolean,bump?:Direction
}){
  const cols=road?3:2,cell=road?96:101,origin=160-(cols-1)*cell/2
  const xy=([x,y]:Spot):Spot=>[origin+cell*x,49+82*y]
  const points=trailPoints(start,route)
  const toLine=(path:Spot[])=>path.map(p=>xy(p).join(',')).join(' ')
  const car=points[points.length-1],[x,y]=xy(car),[hx,hy]=xy(home)
  const parked=equals(car,home)
  const prev=points[Math.max(0,points.length-2)]
  const marker=bump?[x+moves[bump][0]*34,y+moves[bump][1]*33]:[(x+xy(prev)[0])/2,(y+xy(prev)[1])/2]
  const label='小车在'+place(car,!!road)+'，家在'+place(home,!!road)+(road?'，黄色小路从起点依次向'+road.join('、'):'')
  return <Scene height={180} label={label}>
    <Lawn/>
    <g stroke="#9bbad6" strokeWidth="2">
      <rect x={origin-cell/2+1} y="8" width={cols*cell-2} height="164" rx="17" fill="#fbfeff" fillOpacity=".94"/>
      {Array.from({length:cols-1},(_,i)=><path key={i} d={'M'+(origin+cell*(i+.5))+' 8v164'} strokeDasharray="4 5"/>)}
      <path d={'M'+(origin-cell/2+1)+' 90h'+(cols*cell-2)} strokeDasharray="4 5"/>
    </g>
    {road&&<g fill="none">
      <polyline points={toLine(trailPoints(start,road))} stroke="#e2ad45" strokeWidth="25"/>
      <polyline points={toLine(trailPoints(start,road))} stroke="#ffe293" strokeWidth="21"/>
      <polyline points={toLine(trailPoints(start,road))} stroke="#fffdf4" strokeWidth="3.5" strokeDasharray="6 9"/>
    </g>}
    <polyline points={toLine(miss?points.slice(0,-1):points)} fill="none" stroke="#3569cb" strokeWidth="6" strokeDasharray="1 11"/>
    {miss&&<polyline points={toLine([prev,car])} stroke="#b94729" strokeWidth="4" strokeDasharray="6 5" fill="none"/>}
    <circle cx={xy(start)[0]} cy={xy(start)[1]} r="8" fill="#f1f7ff" stroke="#3569cb" strokeWidth="4"/>
    <g transform={'translate('+hx+' '+(hy-(parked?11:0))+') scale('+(parked?0.86:1)+')'}><Cottage/></g>
    <g className="yc-car" style={{transform:'translate('+x+'px,'+(y+(parked?17:0))+'px) scale('+(parked?0.78:1)+')'}}><Car/></g>
    {(bump||miss)&&<g transform={'translate('+marker.join(' ')+')'}>
      <circle r="12" fill="#fff8ec" stroke="#bd4528" strokeWidth="2.5"/>
      <path d="M-5-5 5 5M5-5-5 5" stroke="#bd4528" strokeWidth="3.5"/>
    </g>}
  </Scene>
}

const corners:Spot[]=[[0,1],[1,0],[1,1],[0,0]]
function Route(){
  const trail=useTrail<Direction>()
  const [round,setRound]=useState(0)
  const [bump,mark]=useState<Direction>()
  const start=corners[round],home:Spot=[1-start[0],1-start[1]]
  const current=trail.shown.reduce(advance,start)
  const full=trail.cursor===2,done=equals(current,home)
  function go(dir:Direction){
    if(!inMap(advance(current,dir),2)){mark(dir);return}
    mark(undefined)
    trail.add(dir)
  }
  const message=bump?'再往'+bump+'就出格子了。换个方向，车还在'+place(current)+'。':
    done?'两步到家了！点“换顺序”再演一回，还能到吗？':
    full?'绕回起点啦。退一步，看看家在哪边。':
    trail.playing?'现在在'+place(current)+'，点“演一步”看下一张。':
    trail.cursor?'到了'+place(current)+'。看小屋，还要往哪边走？':'点一张箭头，车就走一格。两步送它回家。'
  return <Game title="两步到家" done={done} message={message} aside={<Swap label="换起点" onClick={()=>{
    setRound((round+1)%corners.length);mark(undefined);trail.start()
  }}/>}>
    <MapScene start={start} home={home} route={trail.shown} bump={bump}/>
    <div className="yc-controls yc-arrows" role="group" aria-label="选一张箭头卡">
      {(['左','上','下','右'] as const).map(d=><button type="button" key={d} aria-label={'向'+d+'一格'} disabled={trail.playing||full} onClick={()=>go(d)}>
        <Arrow way={d}/><span>{d}</span>
      </button>)}
    </div>
    <Tape trail={trail} slots={2} canReverse={done} name={d=>'向'+d} tile={d=><Arrow way={d}/>} clear={()=>mark(undefined)}/>
  </Game>
}

const roads:{plan:Direction[],error:number}[]=[
  {plan:['右','右','上'],error:1},
  {plan:['上','右','右'],error:0},
  {plan:['右','上','右'],error:2},
]
function turn(dir:Direction):Direction{return dir==='上'?'右':'上'}
function faulty(i:number){
  return roads[i].plan.map((dir,j)=>j===roads[i].error?turn(dir):dir)
}
function Repair(){
  const [round,setRound]=useState(0)
  const [cards,setCards]=useState(()=>faulty(0))
  const [cursor,step]=useState(0)
  const [edited,mark]=useState<number>()
  const start:Spot=[0,1],home:Spot=[2,0],{plan}=roads[round]
  const tried=cards.slice(0,cursor)
  const bad=tried.findIndex((d,i)=>d!==plan[i])
  const bump=!inMap(tried.reduce(advance,start),3)
  const done=cursor===3&&bad<0
  function flip(i:number){
    setCards(cards.map((c,j)=>i===j?turn(c):c))
    step(0)
    mark(i)
  }
  function drive(){mark(undefined);step(done||bad>=0?1:cursor+1)}
  const msg=done?'三步都在小路上！哪张箭头让小车转了弯？':
    bad>=0?'第 '+(bad+1)+' 步'+(bump?'出了格子。':'离开小路了。')+'点带叉的箭头换方向，再从头试。':
    edited!==undefined?'第 '+(edited+1)+' 张换成向'+cards[edited]+'。从起点试一试。':
    cursor?'第 '+cursor+' 步还在路上。下一张会带车去哪儿？':'点“开一步”，看小车从哪一步离开黄路。点箭头能换方向。'
  return <Game title="修好小车的路" done={done} message={msg} aside={<Swap label="换条路" onClick={()=>{
    const next=(round+1)%roads.length
    setRound(next);setCards(faulty(next));step(0);mark(undefined)
  }}/>}>
    <MapScene start={start} home={home} road={plan} route={bump?tried.slice(0,-1):tried}
      miss={bad>=0&&!bump} bump={bump?tried[cursor-1]:undefined}/>
    <div className="yc-repair">
      <div className="yc-controls" role="group" aria-label="点一张卡，切换向上或向右">
        {cards.map((dir,i)=><button key={i} type="button" aria-current={i===cursor-1?'step':undefined}
          aria-label={'第'+(i+1)+'张向'+dir+(bad===i?'，离开小路':'')+'，点一下换成向'+turn(dir)}
          className={i===bad?'yc-error':i<cursor?'yc-pass':''} onClick={()=>flip(i)}>
          <small>{i===bad?'×':i+1}</small><Arrow way={dir}/>
        </button>)}
      </div>
      <button type="button" className="yc-play" onClick={drive}>
        {done||bad>=0?<RotateCcw size={18} aria-hidden="true"/>:<Play size={18} aria-hidden="true"/>}
        {done?'再走一遍':bad>=0?'从头试':'开一步'}
      </button>
    </div>
  </Game>
}

type Sound='鼓'|'铃'
const voices:Record<Sound,string>={鼓:'咚',铃:'叮'}
function Instrument({sound}:{sound:Sound}){
  return <svg viewBox="0 0 50 46" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
    {sound==='鼓'?<g stroke="#9b4428">
      <path d="M4 20H46V34Q44 44 25 44T4 34Z" fill="#f17458"/>
      <path d="M7 25 15 42 25 28 34 42 43 25" stroke="#ffe293" fill="none" strokeWidth="3"/>
      <ellipse cx="25" cy="20" rx="21" ry="8" fill="#fff1cd"/>
      <path d="m7 4 14 15m23-16L32 15" fill="none" strokeWidth="4"/>
      <circle cx="21" cy="19" r="4" fill="#ffb966"/><circle cx="32" cy="16" r="4" fill="#ffb966"/>
    </g>:<g stroke="#966321">
      <circle cx="25" cy="8" r="5" fill="#ffcb65"/>
      <circle cx="25" cy="38" r="6" fill="#e98838"/>
      <path d="M6 34C15 29 6 10 25 10S35 29 44 34V37H6Z" fill="#ffcf5b"/>
      <path d="M11 31H39" stroke="#bd7d25"/>
      <path d="M18 23Q18 17 23 16" stroke="#fff3c5" strokeWidth="3" fill="none"/>
    </g>}
  </svg>
}
function Rabbit({waiting}:{waiting:boolean}){
  return <g stroke="#805445" strokeWidth="2.2" fill="#fffdf5">
    <circle cx="-17" cy="-12" r="8"/>
    <ellipse cx="1" cy="-19" rx="16" ry="19" fill="#6dc5bb" stroke="#306f79"/>
    <ellipse cx="-8" cy="-3" rx="11" ry="5"/><ellipse cx="12" cy="-3" rx="11" ry="5"/>
    <path d="M-13-24q-9 17 2 13l8-8M14-23q11 8 7 12-5 3-12-7"/>
    {[-1,1].map(s=><g key={s} transform={'translate('+s*10+' -58) rotate('+s*(waiting?32:10)+')'}>
      <ellipse cy="-8" rx="8.5" ry="23"/>
      <ellipse cy="-10" rx="4" ry="15" stroke="none" fill="#ffb39f"/>
    </g>)}
    <ellipse cy="-44" rx="25" ry="21"/>
    <g fill="#54392f" stroke="none">
      <ellipse cx="-6" cy="-45" rx="2.4" ry="3"/><ellipse cx="12" cy="-45" rx="2.4" ry="3"/>
      <ellipse cx="3" cy="-40" rx="3" ry="2" fill="#ce7063"/>
    </g>
    <path d="M3-38Q-2-32-5-37M3-38Q7-32 11-37" fill="none" strokeWidth="1.6"/>
    <path d="M-16-39h4m27 0h4" stroke="#ffa78d" strokeWidth="4"/>
  </g>
}
function Signal(){
  const trail=useTrail<Sound>()
  const [rule,choose]=useState<Sound>('鼓')
  const goal=[true,false,true]
  const jumps=trail.shown.filter(s=>s===rule).length
  const last=trail.shown.at(-1)
  const mismatch=trail.shown.findIndex((s,i)=>(s===rule)!==goal[i])
  const full=trail.cursor===3,done=full&&mismatch<0
  const x=40+jumps*80,wait=!!last&&last!==rule
  const msg=done?'跳、等、跳！哪两声让小兔往前跳了？':
    trail.playing?'点“演一步”，看小兔还会不会跳。':
    mismatch>=0?'第 '+(mismatch+1)+' 声时小兔'+(goal[mismatch]?'停住了，想让它跳一下。':'跳了，这里要等一等。')+(mismatch+1===trail.cursor?'退一步换个信号吧。':'退到这张卡，换个信号吧。'):
    !last?'请大人念“咚”或“叮”，孩子点图。让小兔跳、等、跳。':
    (wait?'小兔等了一下。':'小兔跳了一格。')+(goal[trail.cursor]?'下一声让它跳！':'下一声让它等一等。')
  return <Game title={<><Instrument sound={rule}/>{rule}响才跳</>} done={done} message={msg} aside={<Swap label="换信号" onClick={()=>choose(rule==='鼓'?'铃':'鼓')}/>}>
    <Scene label={'听见'+rule+'响才跳。'+(last?'刚才是'+voices[last]+'，小兔'+(wait?'没动。':'跳了一格。'):'')+'已经跳了'+jumps+'格。'}>
      <Lawn/>
      <path d="M0 120Q80 128 160 120T320 120V160H0Z" fill="#a8ddf6"/>
      <path d="M3 143h20m43 8h23m43-6h21m102 5h20m19-5h14" stroke="#e7faff" strokeWidth="3"/>
      {[0,1,2,3].map(i=><g key={i} transform={'translate('+(40+80*i)+' 126)'}>
        <ellipse rx="34" ry="12" fill="#427664"/>
        <ellipse cy="-5" rx="34" ry="12" fill={i===2?'#ffda77':'#bce6b1'} stroke={i===2?'#b88023':'#5c9b74'} strokeWidth="2"/>
        {i<jumps&&<path d="M-7-5l5 5 9-10" stroke="#266959" strokeWidth="3" fill="none"/>}
      </g>)}
      <g transform="translate(231 96) rotate(26)" strokeWidth="2">
        <path d="M0-7-9-20M0-7 0-24M0-7 8-19" stroke="#338369" strokeWidth="5"/>
        <path d="M-10-6Q0-12 10-6L1 22Q0 24-1 22Z" fill="#ff9947" stroke="#b55e27"/>
        <path d="M-7 0h6m2 6h4" stroke="#fff0bb"/>
      </g>
      <g className="yc-rabbit" style={{transform:'translate('+x+'px,117px)'}}>
        <g key={trail.cursor} className={last&&!wait?'yc-jump':''}><Rabbit waiting={wait}/></g>
      </g>
      {last&&<g transform={'translate('+(x>160?x-59:x+59)+' 36)'}>
        <path d="M-26-18H26Q35-18 35-9V8Q35 17 26 17H-26Q-35 17-35 8V-9Q-35-18-26-18Z" fill="#fff" stroke="#7faed0" strokeWidth="2"/>
        <text textAnchor="middle" y="6" fontSize="17" fontWeight="700" fill="#224c84">{voices[last]}，{wait?'等':'跳'}</text>
      </g>}
    </Scene>
    <div className="yc-controls yc-sounds" role="group" aria-label="请让小兔跳、等、跳">
      {(['鼓','铃'] as const).map(s=><button type="button" key={s} disabled={full||trail.playing} onClick={()=>trail.add(s)}>
        <Instrument sound={s}/>{s==='鼓'?'敲鼓':'摇铃'} · {voices[s]}
      </button>)}
    </div>
    <Tape trail={trail} slots={3} targets={goal.map(shouldJump=>shouldJump?'跳':'等')} name={s=>s+'声，'+(s===rule?'跳':'等')}
      tile={s=><><Instrument sound={s}/>{s===rule?'跳':'等'}</>}/>
  </Game>
}

type Pose='摸头'|'拍肩'|'拍膝'
function Bear({pose}:{pose?:Pose}){
  const paw=pose==='摸头'?[16,-56]:pose==='拍肩'?[23,3]:pose==='拍膝'?[24,40]:[43,20]
  const elbow=pose==='摸头'?[64,-44]:pose==='拍肩'?[58,25]:[48,16]
  return <g stroke="#84512d" fill="#ffbc70" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
    <rect x="-30" y="-1" width="60" height="53" rx="23" fill="#67b9d6" stroke="#296c9b"/>
    <path d="M-10 17H10V26Q0 34-10 26Z" fill="#c9ebfc" stroke="#326d92"/>
    {[-1,1].map(s=><g key={s} transform={'scale('+s+' 1)'}>
      <circle cx="24" cy="44" r="15" fill="#5894ca" stroke="#3667a1"/>
      <ellipse cx="26" cy="55" rx="16" ry="10"/>
      <circle cx="28" cy="-49" r="13"/><circle cx="28" cy="-49" r="7" fill="#eb8756" stroke="none"/>
    </g>)}
    <rect x="-36" y="-57" width="72" height="65" rx="31"/>
    <ellipse cy="-13" rx="18" ry="13" fill="#fff1cc" stroke="none"/>
    <g fill="#51311f" stroke="none">
      <circle cx="-14" cy="-29" r="3.1"/><circle cx="14" cy="-29" r="3.1"/>
      <ellipse cy="-18" rx="5.5" ry="3.5"/>
    </g>
    <path d="M-7-12Q0-3 7-12Z" fill="#e6634d" strokeWidth="1.5"/>
    <path d="M-26-20h5m42 0h5" stroke="#ed805d" strokeWidth="5"/>
    {[-1,1].map(s=><g key={s} transform={'scale('+s+' 1)'}>
      <path d={'M28 13Q'+elbow.join(' ')+' '+paw.join(' ')} stroke="#84512d" strokeWidth="17" fill="none"/>
      <path d={'M28 13Q'+elbow.join(' ')+' '+paw.join(' ')} stroke="#ffbc70" strokeWidth="12" fill="none"/>
      <circle cx={paw[0]} cy={paw[1]} r="9"/>
      {pose&&<path d={'M'+(paw[0]+12)+' '+(paw[1]-6)+'l5-4m-5 10h7'} fill="none" stroke="#b9691c" strokeWidth="3.4"/>}
    </g>)}
  </g>
}
function PoseCard({pose}:{pose:Pose}){
  return <svg viewBox="-54 -70 108 140" aria-hidden="true"><Bear pose={pose}/></svg>
}
function Dance(){
  const trail=useTrail<Pose>()
  const [attempt,tryPose]=useState<Pose>()
  const {cursor,playing}=trail
  const pose=attempt||trail.shown.at(-1)
  const done=cursor===4
  function dance(p:Pose){
    if((cursor===1&&p===trail.steps[0])||(cursor>=2&&p!==trail.steps[cursor-2])){
      tryPose(p)
      return
    }
    tryPose(undefined)
    trail.add(p)
  }
  const help=['选一个动作，小熊跟着你做。','再选个不同的动作，凑成一小段。','一整段做完了！再照前两张卡做一遍。','第二遍还差一个动作。看看第二张卡。','两颗星都翻出来了！跟着回放一起跳吧。']
  const msg=playing?'点“演一步”。做完几个动作，才翻出一颗星？':
    attempt?cursor===1?'这个刚做过啦。换一个动作来接。':'看看第一遍的第 '+(cursor-1)+' 张卡，这里也要做同样的动作。':help[cursor]
  return <Game title="教小熊跳两遍" done={done} message={msg}>
    <Scene label={'小熊'+(pose?'在'+pose:'等你选动作')+'，已完成'+Math.floor(cursor/2)+'遍。'}>
      <path d="M0 126H320V160H0Z" fill="#ffebc3"/>
      <path d="M0 126H320m-38 0 14 34m-54-34 10 34M38 126l-14 34m54-34-10 34" stroke="#e5c598" strokeWidth="2"/>
      <ellipse cx="160" cy="138" rx="66" ry="12" fill="#eac28b"/>
      {[-1,1].map((s,i)=>{
        const flipped=cursor>=2*(i+1)
        return <g key={i} transform={'translate('+(160+s*105)+' 76) rotate('+s*6+')'}>
          <rect x="-24" y="-29" width="48" height="62" rx="8" fill={flipped?'#f7b548':'#b7cee9'}/>
          <rect x="-24" y="-33" width="48" height="62" rx="8" fill={flipped?'#ffe492':'#fff'} stroke={flipped?'#aa6b18':'#87a8ce'} strokeWidth="2"/>
          {flipped?<g transform="translate(0 -3) scale(1.35)"><Star/></g>:
            <text x="0" y="8" textAnchor="middle" fontSize="28" fontWeight="700" fill="#426ca1">{i+1}</text>}
        </g>
      })}
      <g transform="translate(160 78)"><Bear pose={pose}/></g>
    </Scene>
    <div className="yc-controls yc-cards" role="group" aria-label="给小熊选动作">
      {(['摸头','拍肩','拍膝'] as const).map(p=><button key={p} type="button" disabled={playing||done} onClick={()=>dance(p)}>
        <PoseCard pose={p}/>{p}
      </button>)}
    </div>
    <Tape trail={trail} slots={4} paired name={p=>p} tile={p=><PoseCard pose={p}/>} clear={()=>tryPose(undefined)}/>
  </Game>
}

export const activities={
  'cs-steps':Pack,
  'cs-arrows':Route,
  'cs-signal':Signal,
  'cs-replay':Dance,
  'cs-fix-step':Repair,
}
