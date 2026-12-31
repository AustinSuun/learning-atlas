import {useState, type ComponentType, type ReactNode} from 'react'
import {ArrowDown, ArrowRight, ArrowUp, Check, Coins, Eye, Hand, MessageCircle, Minus, Plus, Shuffle, Ticket, Undo2} from 'lucide-react'
import './juniorCommunity.css'

type Sample={sample:number}
const range=(n:number)=>Array.from({length:n},(_,i)=>i)
function Lab({title,Task,n=2}:{title:string,Task:ComponentType<Sample>,n?:number}){
  const [sample,change]=useState(0)
  return <div className="jc-lab">
    <div className="jc-head">
      <strong>{title}</strong>
      <button type="button" className="jc-next" onClick={()=>change((sample+1)%n)}>
        <Shuffle size={16} aria-hidden="true"/>换一组<span>{sample+1}/{n}</span>
      </button>
    </div>
    <Task key={sample} sample={sample}/>
  </div>
}

function Note({done=false,children}:{done?:boolean,children:ReactNode}){
  return <div role="status" aria-atomic="true" className="jc-status" data-done={done}>
    {done&&<Check size={20} aria-hidden="true"/>}<div>{children}</div>
  </div>
}

const items={book:'故事书',pen:'彩铅',eraser:'橡皮',water:'水壶',bread:'面包',milk:'牛奶',ball:'足球',brush:'画笔',
  plant:'盆栽',pad:'画本',lens:'放大镜',bowl:'碗',sticks:'筷子',spoon:'勺子',apple:'苹果',paper:'白纸',
  glue:'胶棒',stamp:'邮票',flap:'信封',bag:'书包',chair:'椅子',leaf:'树叶',tag:'登记卡',can:'洒水壶',glove:'手套'}
type Item=keyof typeof items

function Bloom(){
  return <g>
    {[0,60,120,180,240,300].map(angle=><ellipse key={angle} transform={'rotate('+angle+')'} cy="-12" rx="7" ry="10" fill="#ff8062" stroke="#ba4a32" strokeWidth="1.6"/>)}
    <circle r="8.5" fill="#ffe682" stroke="#955121" strokeWidth="2"/>
  </g>
}

function Art({id}:{id:Item}){
  switch(id){
    case 'book':case 'pad':case 'tag':return <g stroke="#285383">
      <rect x="14" y="15" width="57" height="58" rx="6" fill="#5079b2"/>
      <rect x="16" y="12" width="54" height="56" rx="4" fill="#fff4d6"/>
      <rect x="14" y="6" width="57" height="56" rx="5" fill={id==='book'?'#659cf0':id==='pad'?'#78d6b4':'#fefdf6'}/>
      <path d="M24 8V60" fill="none"/>
      {id==='book'?<><circle cx="49" cy="30" r="12" fill="#ffe190" stroke="#995f2e"/><path d="M36 48H61" stroke="white" strokeWidth="4"/></>:
        id==='pad'?<g transform="translate(46 35) scale(.78)"><Bloom/></g>:
        <><path d="M33 21L38 26 45 16M33 37L38 42 45 32" fill="none" stroke="#16865f" strokeWidth="3.5"/><path d="M51 22H63M51 38H63M33 51H63" stroke="#6f8ba6"/></>}
    </g>
    case 'pen':return <g transform="rotate(24 42 40)">
      {[19,37,55].map((x,i)=><g key={x} transform={'translate('+x+' '+(i===1?-3:2)+')'} stroke="#714f41">
        <path d="M0 21 7 4 14 21V70H0Z" fill={['#ff7958','#ffcf61','#599add'][i]}/>
        <path d="M0 21 7 4 14 21Z" fill="#ffe7c6"/><path d="M5 10 7 4 9 10" fill="#74432d"/>
        <path d="M5 27V63" fill="none" stroke="white" opacity=".6"/>
      </g>)}
    </g>
    case 'eraser':return <g transform="rotate(-31 42 40)" stroke="#90484c">
      <rect x="7" y="21" width="70" height="39" rx="7" fill="#ffaca6"/>
      <path d="M37 21H70Q77 21 77 28V53Q77 60 70 60H37Z" stroke="#305e95" fill="#78b1ed"/>
      <path d="M14 31H27M47 31H67" stroke="white" strokeWidth="4"/>
    </g>
    case 'water':return <g stroke="#285383">
      <path d="M53 18C79 10 80 47 59 39" fill="none" strokeWidth="5"/>
      <rect x="19" y="17" width="44" height="57" rx="12" fill="#7ed8cb"/>
      <rect x="26" y="6" width="30" height="15" rx="5" fill="#4074bc"/>
      <path d="M24 39H58V57H24Z" fill="#f4fff9" stroke="none"/>
      <path d="M42 32Q62 56 42 58Q22 56 42 32Z" fill="#50b6ef"/>
    </g>
    case 'bread':return <g stroke="#9d5729">
      <path d="M15 39C-7 24 16 7 28 11Q42 3 55 11C74 6 89 30 68 39V65Q68 71 61 71H22Q15 71 15 65Z" fill="#e5a04e"/>
      <path d="M22 35C8 27 20 15 32 19Q42 12 53 19C66 14 76 30 61 35V64H22Z" fill="#ffe5a6" stroke="#bb7835"/>
      <path d="M31 38H32M48 31H49M52 53H53M36 56H37" stroke="#dc9e51" strokeWidth="5"/>
    </g>
    case 'milk':return <g stroke="#295890">
      <path d="M18 26 29 8H61L69 27V68L57 75H18Z" fill="#f3fbff"/>
      <path d="M18 26H57L61 8H29ZM18 56H57V75H18Z" fill="#88c8fc"/>
      <path d="M57 26 69 27V68L57 75Z" fill="#6099dc"/>
      <path d="M28 9H61" strokeWidth="7"/><path d="M27 41q8 5 16 0t13 0" stroke="#427dc6" strokeWidth="5" fill="none"/>
    </g>
    case 'ball':return <g stroke="#294465">
      <circle cx="42" cy="40" r="34" fill="#fffefd"/>
      <path d="M42 25 57 36 51 53H33L27 36Z M27 10 42 18 57 10Q42 2 27 10M8 36L17 43 12 56ZM76 36L67 43 72 56ZM28 71L42 62 56 71Q42 77 28 71" fill="#2f4d76"/>
      <path d="M42 25V13M27 36 15 42M57 36 67 43M33 53 29 70M51 53 55 70" fill="none"/>
    </g>
    case 'brush':return <g transform="rotate(35 42 40)" stroke="#805330">
      <rect x="36" y="28" width="12" height="49" rx="6" fill="#ffb755"/>
      <path d="M31 31Q22 21 36 11L42 1Q62 19 53 31Z" fill="#508adc" stroke="#2d5697"/>
      <rect x="30" y="27" width="24" height="12" rx="4" fill="#dbe7f1" stroke="#6181a2"/>
    </g>
    case 'plant':return <g>
      <path d="M42 55V28M42 46Q15 50 11 31Q31 29 42 46Q57 28 74 32Q70 51 42 46" stroke="#307c55" fill="#64c28c"/>
      <g transform="translate(42 23) scale(.87)"><Bloom/></g>
      <path d="M20 50H64L58 74H26Z" fill="#f39666" stroke="#a95030"/>
      <rect x="16" y="47" width="52" height="9" rx="3" fill="#ffbc82" stroke="#a95030"/>
    </g>
    case 'lens':return <g>
      <path d="M49 48 71 71" stroke="#29466d" strokeWidth="15"/><path d="M51 50 71 71" stroke="#ee8962" strokeWidth="9"/>
      <circle cx="34" cy="31" r="24" fill="#beedff" stroke="#2f5d9f" strokeWidth="6"/>
      <path d="M21 29Q23 20 32 18" fill="none" stroke="white" strokeWidth="6"/>
    </g>
    case 'bowl':return <g stroke="#345e90">
      <ellipse cx="42" cy="65" rx="17" ry="4" fill="#5e8bc8"/>
      <path d="M6 27C11 79 72 79 78 27Z" fill="#8ccbef"/>
      <path d="M16 45Q41 59 67 45" fill="none" stroke="white" strokeWidth="5"/>
      <ellipse cx="42" cy="27" rx="36" ry="11" fill="#fffdf7"/>
    </g>
    case 'spoon':return <g transform="rotate(26 42 40)" stroke="#566e94">
      <path d="M38 35V64C32 80 52 80 46 64V35" fill="#c1dbf4"/>
      <ellipse cx="42" cy="22" rx="15" ry="19" fill="#dfecf9"/>
      <path d="M35 20Q35 15 39 13" stroke="white" strokeWidth="5" fill="none"/>
    </g>
    case 'sticks':return <g transform="rotate(26 42 40)" stroke="#86582e">
      <path d="M28 6H39L36 75H31ZM47 6H58L55 75H50Z" fill="#f4b365"/>
      <path d="M30 18H37M49 18H56" stroke="#c44432" strokeWidth="6"/>
    </g>
    case 'apple':return <g>
      <path d="M42 28Q30 12 17 22C-3 37 18 85 42 70C67 85 86 35 67 22Q55 15 42 28Z" fill="#ef7558" stroke="#a33c2c"/>
      <path d="M42 28Q43 12 36 7" stroke="#71482e" strokeWidth="5" fill="none"/>
      <path d="M43 18Q47 2 67 7Q61 25 43 18Z" fill="#77be79" stroke="#34805e"/>
      <path d="M21 39Q22 32 28 31" stroke="#ffd7c4" strokeWidth="6"/>
    </g>
    case 'paper':return <g stroke="#4776ac"><path d="M15 6H51L69 24V74H15Z" fill="#fff"/><path d="M51 6V24H69" fill="#bdddff"/></g>
    case 'glue':return <g stroke="#345a85">
      <rect x="24" y="8" width="36" height="64" rx="5" fill="#fbfdff"/>
      <rect x="21" y="5" width="42" height="21" rx="5" fill="#568be3"/>
      <rect x="21" y="60" width="42" height="14" rx="4" fill="#f5b456"/>
      <path d="M34 41H50M42 33V49" stroke="#509d86" strokeWidth="6"/>
    </g>
    case 'stamp':return <g>
      <rect x="13" y="6" width="58" height="68" rx="3" fill="white" stroke="#4675b8" strokeDasharray="4 3"/>
      <rect x="20" y="13" width="44" height="54" rx="3" fill="#d4f1ff" stroke="#73acd4"/>
      <g transform="translate(42 40) scale(.9)"><Bloom/></g>
    </g>
    case 'flap':return <g stroke="#965c26"><rect x="5" y="15" width="74" height="52" rx="5" fill="#ffe0a3"/><path d="M6 17L42 47 78 17M6 66L30 37M78 66L54 37" fill="none"/></g>
    case 'bag':return <g stroke="#2b5187">
      <path d="M31 19C31 1 53 1 53 19" strokeWidth="6" fill="none"/>
      <rect x="8" y="41" width="68" height="28" rx="7" fill="#386abe"/>
      <rect x="16" y="14" width="52" height="60" rx="15" fill="#6aa0eb"/>
      <rect x="21" y="41" width="42" height="28" rx="8" fill="#ffc978"/>
      <path d="M25 51H58M47 51V56" strokeWidth="3.2" fill="none"/>
      <path d="M32 28H52" stroke="white" strokeWidth="5"/>
    </g>
    case 'chair':return <g stroke="#a3642b">
      <rect x="20" y="8" width="44" height="30" rx="6" fill="#fccc76"/>
      <path d="M23 27V71M61 27V71" strokeWidth="6"/>
      <rect x="12" y="37" width="60" height="14" rx="7" fill="#ffae62"/>
    </g>
    case 'leaf':return <g stroke="#227953">
      <path d="M20 58Q6 21 72 8Q75 75 20 58Z" fill="#59c78b"/>
      <path d="M10 70 56 27M29 51V33M41 39H57" fill="none" strokeWidth="4"/>
    </g>
    case 'glove':return <g stroke="#2e598d"><path d="M24 58 9 36Q6 25 16 29L24 35V16Q28 9 34 13V8Q42 1 46 10Q54 5 57 16Q65 11 67 22L63 48 57 59Z" fill="#e3efff"/><rect x="23" y="56" width="37" height="15" rx="4" fill="#4e82d8"/><path d="M34 13V30M46 10V30M57 16V30" fill="none"/></g>
    case 'can':return <g stroke="#1f7693">
      <ellipse cx="16" cy="40" rx="12" ry="14" strokeWidth="6" fill="none"/>
      <path d="M41 48L71 23 77 28 52 63Z" fill="#61bcdc"/>
      <path d="M64 18L77 13 82 33 73 35Z" fill="#ffce70"/>
      <rect x="15" y="25" width="38" height="43" rx="6" fill="#65c9e1"/>
      <path d="M18 25Q34-3 51 25" fill="none" strokeWidth="5"/>
      <circle cx="34" cy="46" r="8" fill="#fff8dc"/>
    </g>
  }
}
function ItemIcon({id}:{id:Item}){
  return <svg className="jc-item" viewBox="0 0 84 80" aria-hidden="true" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <Art id={id}/>
  </svg>
}
function ObjectAt({id,x,y,s=1}:{id:Item,x:number,y:number,s?:number}){
  return <g transform={'translate('+x+' '+y+') scale('+s+')'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><Art id={id}/></g>
}

function Coin({n=1}:{n?:number}){
  return <svg className="jc-coin" viewBox="0 0 34 34" aria-hidden="true">
    <circle cx="17" cy="18" r="15" fill="#dda03a" stroke="#b9721f" strokeWidth="1.5"/>
    <circle cx="17" cy="16" r="14" fill="#ffdb79" stroke="#c8832a" strokeWidth="1.8"/>
    <circle cx="17" cy="16" r="10" fill="none" stroke="#fff1ac" strokeWidth="1.8"/>
    <text x="17" y="22" fill="#864512" fontSize="16" fontWeight="700" textAnchor="middle">{n}</text>
  </svg>
}

function Purse({n,label}:{n:number,label:string}){
  return <div className="jc-purse"><b>{label} {n} 元</b><span>{range(n).map(i=><Coin key={i}/>)}</span></div>
}

const markets:{id:Item,prices:number[],money:number,tomorrow:number}[]=[
  {id:'bread',prices:[5,3],money:8,tomorrow:4},
  {id:'milk',prices:[4,6],money:9,tomorrow:5},
  {id:'apple',prices:[3,2],money:6,tomorrow:3},
]
const stalls=['星星铺','月亮铺']
function Money({sample}:Sample){
  const {id,prices,money,tomorrow}=markets[sample]
  const [seen,show]=useState([false,false])
  const [chosen,select]=useState<number|null>(null)
  const [paid,pay]=useState(0)
  const [saved,save]=useState(false)
  const checked=seen.every(Boolean)
  const [warning,nudge]=useState('')
  function open(i:number){
    nudge('')
    if(!seen[i]){show(seen.map((v,k)=>v||i===k));return}
    if(!checked){nudge('这张价签已经翻开。再看另一家，才好比一比。');return}
    select(i)
  }
  function act(){
    if(paid){save(true);return}
    if(!checked){nudge('先翻开两张价签。光看价格，钱还在自己手里。');return}
    if(chosen===null){nudge('点一家小铺，再付给店主。看价签没有把钱交出去。');return}
    nudge('');pay(prices[chosen])
  }
  const left=money-paid
  const cheap=prices[0]<prices[1]?0:1
  return <>
    <p className="jc-lead">两家卖同样的{items[id]}。翻开价签，选一家买一份。</p>
    <div className="jc-pair">{stalls.map((name,i)=><button key={name} type="button" className="jc-shop jc-card" disabled={paid>0}
      aria-pressed={chosen===i} onClick={()=>open(i)} aria-label={(seen[i]?'选':'看价 ')+name+(seen[i]?' '+prices[i]+' 元':'')}>
      <span className="jc-awning" aria-hidden="true"/><b>{name}</b>
      <ItemIcon id={id}/><span className="jc-tag">{seen[i]?prices[i]+' 元':<><Eye size={16} aria-hidden="true"/>翻价签</>}</span>
      <span className="jc-shop-state">{chosen===i?(paid?'已付款':'准备买'):'收款 0 元'}</span>
    </button>)}</div>
    <div className="jc-panel">
      <Purse label="手里" n={saved?0:left}/>
      <Purse label="店主" n={paid}/>
      <Purse label="存钱罐" n={saved?left:0}/>
    </div>
    <div className="jc-row"><button type="button" className="jc-btn jc-primary" disabled={saved} onClick={act}>
      <Coins size={18} aria-hidden="true"/>{saved?'已存好':paid?'把余钱存好':chosen===null?'付钱':'付 '+prices[chosen]+' 元'}</button></div>
    <Note done={saved}>{warning||(saved?'存下 '+left+' 元。明天一份卖 '+tomorrow+' 元，'+(left>=tomorrow?'还买得起，买后余 '+(left-tomorrow)+' 元。':'还差 '+(tomorrow-left)+' 元。'):
      paid?'店主收了 '+paid+' 元，手里还剩 '+left+' 元。把余钱放进存钱罐，看看明天够不够。':
      checked?stalls[cheap]+'便宜 '+Math.abs(prices[0]-prices[1])+' 元。'+(chosen===null?'现在点一家，还没有花钱。':'选好了，点付钱才把钱交出去。'):
      '先点两家小铺。每枚游戏币算 1 元，翻一次价签后，看看手里的数变了吗？')}</Note>
  </>
}

function Strip({total,spent,reserved=0,change=0}:{total:number,spent:number,reserved?:number,change?:number}){
  const extra=Math.max(0,spent+reserved+change-total)
  return <div className="jc-strip" aria-hidden="true">{range(total+extra).map(i=>
    <span key={i} className={i>=total?'jc-extra':i<reserved?'jc-reserve':i<reserved+spent?'jc-spend':i<reserved+spent+change?'jc-back':''}>
      {i>=total?'×':i<reserved?'票':i<reserved+spent?'●':i<reserved+spent+change?'＋':''}</span>)}</div>
}

const plans:{total:number,fare:number,goods:Item[],prices:number[]}[]=[
  {total:20,fare:4,goods:['book','pen','eraser'],prices:[12,6,3]},
  {total:18,fare:5,goods:['bread','milk','apple'],prices:[8,5,3]},
  {total:16,fare:3,goods:['pad','brush','glue'],prices:[9,5,4]},
]
function Budget({sample}:Sample){
  const {total,fare,goods,prices}=plans[sample]
  const [held,hold]=useState(false)
  const [cart,pack]=useState<number[]>([])
  const [checked,check]=useState(false)
  const spent=cart.reduce((sum,i)=>sum+prices[i],0)
  const spare=total-fare-spent
  const done=checked&&held&&spare>=0
  function pick(i:number){check(false);pack(cart.includes(i)?cart.filter(k=>k!==i):[...cart,i])}
  return <>
    <p className="jc-lead">带了 {total} 元，回程要 {fare} 元。先给车票留钱，再点商品装入或取出。</p>
    <div className="jc-panel">
      <div className="jc-line"><b>每格 1 元</b><span className="jc-small">购物 {spent} 元</span></div>
      <Strip total={total} spent={spent} reserved={held?fare:0}/>
      <div className="jc-budget-line">
        <button className="jc-btn" type="button" aria-pressed={held} onClick={()=>{hold(!held);check(false)}}>
          <Ticket size={18} aria-hidden="true"/>{held?'已留':'留车费'} {fare} 元
        </button>
        <b>{held?spare<0?'超出 '+(-spare)+' 元':'余 '+spare+' 元':'车费还没留'}</b>
      </div>
    </div>
    <div className="jc-trio">{goods.map((item,i)=><button type="button" key={item} className="jc-card" aria-pressed={cart.includes(i)}
      aria-label={(cart.includes(i)?'取出':'装入')+items[item]+' '+prices[i]+' 元'} onClick={()=>pick(i)}>
      <ItemIcon id={item}/><span>{items[item]}</span><span className="jc-tag">{prices[i]} 元</span>
      <span className="jc-small">{cart.includes(i)?'已装入':'＋ 装入'}</span>
    </button>)}</div>
    <div className="jc-row"><button className="jc-btn jc-primary" type="button" onClick={()=>check(true)}>{spent?'核对购物篮':'这次不买'}</button></div>
    <Note done={done}>{done?'车费 '+fare+' 元＋购物 '+spent+' 元＋剩下 '+spare+' 元，正好是 '+total+' 元。'+(spare?'钱可以留着下次用。':'车费也保住了。'):
      !held?(spent||checked?'先留出回程的 '+fare+' 元。不能把口袋里的钱都当购物费。':'点“留车费”，看看有几个格子要先给车票。'):
      spare<0?'购物最多用 '+(total-fare)+' 元。多出 '+(-spare)+' 元，点已装入的商品取出来再试。':
        '标“票”的格子留给回程，圆点是购物用的钱。还可以花 '+spare+' 元，也可以有剩余。'}</Note>
  </>
}

const receipts:{goods:Item[],prices:number[],total:number,start:number}[]=[
  {goods:['pad','eraser'],prices:[8,3],total:20,start:7},
  {goods:['milk','bread'],prices:[5,8],total:20,start:9},
  {goods:['pen','glue'],prices:[4,3],total:10,start:3},
]
function Till({sample}:Sample){
  const {goods,prices,total,start}=receipts[sample]
  const [change,give]=useState(start)
  const [checked,check]=useState(false)
  const bill=prices[0]+prices[1]
  const gap=total-bill-change
  function move(n:number){give(change+n);check(false)}
  return <>
    <p className="jc-lead">递出 {total} 元，店员找回 {start} 元。对对小票，多了就退，少了就补。</p>
    <div className="jc-receipt">
      <div className="jc-slip">{goods.map((item,i)=><div key={item} className="jc-line"><ItemIcon id={item}/><span>{items[item]}</span><b>{prices[i]} 元</b></div>)}
        <div className="jc-line"><b>应付</b><b>{bill} 元</b></div>
      </div>
      <div className="jc-change">
        <b>找回 {change} 元</b>
        <div className="jc-cash">{range(Math.floor(change/5)).map(i=><Coin key={'f'+i} n={5}/>)}{range(change%5).map(i=><Coin key={i}/>)}</div>
        <div className="jc-row"><button type="button" className="jc-btn" onClick={()=>move(-1)} disabled={change===0} aria-label="退回 1 元"><Minus size={18} aria-hidden="true"/>1 元</button>
          <button type="button" className="jc-btn" onClick={()=>move(1)} disabled={change>=total-bill+3} aria-label="补回 1 元"><Plus size={18} aria-hidden="true"/>1 元</button></div>
      </div>
    </div>
    <div className="jc-panel">
      <div className="jc-sum">应付 {bill} ＋ 找回 {change} ＝ {bill+change} 元</div>
      <Strip total={total} spent={bill} change={change}/>
      <div className="jc-center jc-small">圆点是应付，加号是找回。共 {total} 格。</div>
    </div>
    <div className="jc-row"><button type="button" className="jc-btn jc-primary" onClick={()=>check(true)}>核对小票</button></div>
    <Note done={checked&&!gap}>{checked&&!gap?(start===change?'原来就找对了！':'现在找对了！')+prices.join('＋')+'＝'+bill+' 元，应付加找回，正好还原 '+total+' 元。':
      checked?(gap>0?'还空着 '+gap+' 格，找少了。点加号补回来。':'多出 '+(-gap)+' 格，找多了。点减号退回多出的部分。'):
        '让应付和找回合起来等于递出的钱。每点一次加号或减号，找回的钱就变 1 元。'}</Note>
  </>
}

function Friend({gray=false,smile=false}:{gray?:boolean,smile?:boolean}){
  const edge=gray?'#42618b':'#985738'
  const fur=gray?'#9cb5d0':'#ffd397'
  return <g stroke={edge} strokeWidth="2.8">
    <g fill={fur}><circle cx="18" cy="18" r="13"/><circle cx="70" cy="18" r="13"/>
      <path d="M6 46C6 25 23 13 44 13S82 25 82 46Q82 74 44 74Q6 74 6 46Z"/></g>
    <ellipse cx="44" cy="53" rx="17" ry="13" fill="#fff4de" stroke="none"/>
    <g fill="#203c58" stroke="#203c58">
      {smile?<path d="M23 41q4-7 8 0m26 0q4-7 8 0" fill="none" strokeLinecap="round" strokeWidth="3"/>:
        <><circle cx="27" cy="39" r="2.6"/><circle cx="61" cy="39" r="2.6"/></>}
      <ellipse cx="44" cy="49" rx="4" ry="2.5"/>
      <path d="M44 50V55M37 55q3 6 7 0q4 6 7 0" fill="none" strokeLinecap="round" strokeWidth="2"/>
    </g>
    <path d="M17 50h6M65 50h6" fill="none" stroke="#ed937e" strokeWidth="4" strokeLinecap="round"/>
  </g>
}
function Portrait({gray=false,happy=false}:{gray?:boolean,happy?:boolean}){
  return <svg className="jc-face" viewBox="0 0 88 80" aria-hidden="true"><Friend gray={gray} smile={happy}/></svg>
}

const jobs:{role:string,place:string,need:string,done:string,item:Item}[]=[
  {role:'图书员',place:'书角',need:'同学来借书',done:'借书登记好了',item:'tag'},
  {role:'守门员',place:'球场',need:'球滚到门前',done:'球接住了',item:'glove'},
  {role:'园艺员',place:'花园',need:'花盆的土干了',done:'浇过水了',item:'can'},
  {role:'美术员',place:'画室',need:'海报缺朵花',done:'画上花了',item:'brush'},
]

function JobScene({id,done,tool}:{id:number,done:boolean,tool:Item|null}){
  return <svg className="jc-scene" viewBox="0 0 398 172" aria-hidden="true">
    <rect width="398" height="172" fill={id===1||id===2?'#d7f0ff':'#ffefd8'}/>
    <path d="M0 114H398V172H0Z" fill={id===1||id===2?'#87cf9e':'#f1cea1'}/>
    {id===0?<><rect x="16" y="20" width="127" height="99" rx="5" fill="#be7948"/>
      {[0,1].map(r=><g key={r} transform={'translate(23 '+(r*45+28)+')'}>
        <rect x="0" y="0" width="113" height="38" rx="3" fill="#7c5035"/>
        {range(6).map(i=><rect key={i} x={4+i*18} y={2+(i%3)*4} width="15" height={36-(i%3)*4} rx="3" fill={['#58afca','#ffdd75','#fa8867','#89d894','#88a9d6','#ffaf5f'][i]}/>)}
      </g>)}
      <g transform="translate(270 14) scale(.91)"><Friend gray smile={done}/></g>
      <rect x="229" y="110" width="158" height="33" rx="7" fill="#975939"/><rect x="220" y="104" width="171" height="11" rx="5" fill="#d68b54"/>
      <ObjectAt id="book" x={250} y={63} s={.58}/>{done&&<ObjectAt id="tag" x={311} y={62} s={.59}/>}</>:
     id===1?<><path d="M38 141V25H219V141" stroke="#3c6895" strokeWidth="12" fill="none" strokeLinejoin="round"/>
        <path d="M38 141V25H219V141" stroke="white" strokeWidth="7" fill="none" strokeLinejoin="round"/>
        <g stroke="#6b97a8" opacity=".65" strokeWidth="2">{range(8).map(i=><path key={i} d={'M'+(54+i*21)+' 30v102'}/>)}
          {range(5).map(i=><path key={i} d={'M43 '+(41+i*21)+'h171'}/>)}</g>
        <path d="M15 145H375" fill="none" stroke="white" strokeWidth="4"/>
        <circle cx="346" cy="39" r="21" fill="#ffd174"/>
        <g className="jc-move" style={{transform:done?'translate(47px,95px)':'translate(283px,91px)'}}><ObjectAt id="ball" x={0} y={0} s={.7}/></g></>:
     id===2?<><circle cx="70" cy="42" r="21" fill="#ffd174"/>
        <ObjectAt id="plant" x={243} y={48} s={1.3}/>
        {done?<g stroke="#337bc9" strokeLinecap="round" strokeWidth="6"><path d="M214 69l11 10m17 10 10 9m-37-9 9 11m12-38 11 9"/>
          <ellipse cx="297" cy="153" rx="52" ry="5" fill="#66b6d8" stroke="none"/></g>:
          <path d="M224 133 241 124 252 139 268 131" stroke="#90532d" fill="none" strokeWidth="3"/>}</>:
      <><rect x="235" y="14" width="135" height="135" rx="7" fill="#fffdf7" stroke="#b77b50" strokeWidth="7"/>
        <path d="M256 39H347M256 53H320" stroke="#73aadc" strokeWidth="8" strokeLinecap="round"/>
        <g transform="translate(301 97) scale(1.42)">{done?<Bloom/>:<circle r="21" stroke="#88a1bb" strokeDasharray="5 4" strokeWidth="2.5" fill="none"/>}</g>
        <ObjectAt id="pen" x={34} y={66} s={.9}/></>}
    <g transform={'translate('+(id===1?93:id===0?144:102)+' 20)'}>
      <path d="M7 120Q0 60 43 60Q93 60 84 120Z" fill={id%2?'#4081cc':'#398d7a'} stroke="#285274" strokeWidth="3"/>
      <Friend smile={done}/>
      {tool&&<ObjectAt id={tool} x={26} y={69} s={.72}/>}
    </g>
  </svg>
}

function Roles({sample}:Sample){
  const pair=sample?[2,3]:[0,1]
  const [place,go]=useState(pair[0])
  const [uniform,wear]=useState<number|null>(null)
  const [jobsDone,finish]=useState<number[]>([])
  const [step,hint]=useState('')
  const job=jobs[place]
  const here=jobsDone.includes(place)
  const done=jobsDone.length===2
  function act(){
    if(here){hint('这里已经帮过忙。试试另一个地方。');return}
    if(uniform===null){hint('先想想伙伴在等什么，再给小熊戴上一个工作牌。');return}
    if(uniform!==place){hint(jobs[uniform].role+'能在'+jobs[uniform].place+'帮忙。眼前是'+job.place+'，伙伴需要什么？');return}
    hint('');finish([...jobsDone,place])
  }
  return <>
    <p className="jc-lead">小熊有两份任务。换场地，戴工作牌，再去帮忙。</p>
    <div className="jc-row">{pair.map(i=><button className="jc-btn" type="button" key={i} aria-pressed={place===i} onClick={()=>{go(i);hint('')}}>
      {jobsDone.includes(i)&&<Check size={16} aria-label="已完成"/>}去{jobs[i].place}</button>)}</div>
    <JobScene id={place} done={here} tool={uniform===null?null:jobs[uniform].item}/>
    <div className="jc-center"><b>{job.place} · {here?job.done:job.need}</b></div>
    <div className="jc-work-badges">{[...pair].reverse().map(i=><button type="button" key={i} className="jc-card" aria-pressed={uniform===i}
      onClick={()=>{wear(i);hint('')}}><ItemIcon id={jobs[i].item}/>{jobs[i].role}</button>)}
      <button type="button" className="jc-btn jc-primary" onClick={act} disabled={here}>{here?'已帮忙':'去帮忙'}</button>
    </div>
    <Note done={done}>{done?'两处都帮到了。同一只熊，在'+jobs[pair[0]].place+'当'+jobs[pair[0]].role+'，在'+jobs[pair[1]].place+'当'+jobs[pair[1]].role+'。':
      step||(here?job.done+'。去另一个地方，今天要做的事变了吗？':uniform===null?'看看场地，先给小熊选一个工作牌。':'现在戴着'+jobs[uniform].role+'的牌。换个地方，这个牌还合适吗？')}</Note>
  </>
}

const chores:{theme:string,main:string,mainTime:number,extras:[string,number,Item][]}[]=[
  {theme:'玩具展',main:'摆玩具',mainTime:5,extras:[['列清单',4,'tag'],['找玩具',6,'ball'],['收进包',3,'bag']]},
  {theme:'班级午餐',main:'摆餐具',mainTime:4,extras:[['想菜单',5,'tag'],['分水果',3,'apple'],['收餐具',4,'bowl']]},
]
const helpers=['米米','多多']
function Unseen({sample}:Sample){
  const {theme,main,mainTime,extras}=chores[sample]
  const [owners,assign]=useState([-1,-1,-1])
  const totals=helpers.map((_,p)=>mainTime+owners.reduce((sum,v,i)=>sum+(v===p?extras[i][1]:0),0))
  const missing=owners.filter(p=>p<0).length
  const max=mainTime+extras.reduce((n,row)=>n+row[1],0)
  const gap=Math.abs(totals[0]-totals[1])
  return <>
    <p className="jc-lead">{theme}，两人都花 {mainTime} 分钟{main}。再给每件准备和收尾工作安排一个人，看看用时。</p>
    <div className="jc-panel jc-bars">
      {helpers.map((name,p)=><div className="jc-work-line" key={name}>
        <Portrait gray={p===1} happy={!missing}/><b>{name}</b>
        <span className="jc-timeline" aria-hidden="true">
          <i style={{width:(mainTime/max*100)+'%'}}/>
          {extras.map((row,j)=><i key={j} style={{width:owners[j]===p?(row[1]/max*100)+'%':'0'}}/>)}
        </span><b>{totals[p]} 分</b>
      </div>)}
      <div className="jc-small">蓝条为{main}，新分到的工作接在后面。</div>
    </div>
    <div className="jc-planning">{extras.map(([title,time,item],i)=><div key={title} className="jc-assign">
      <ItemIcon id={item}/>
      <span><b>{title}</b><span className="jc-small">{i===2?'收尾':'准备'} · {time} 分</span></span>
      {helpers.map((name,p)=><button key={p} type="button" className="jc-btn" aria-label={name+'负责'+title} aria-pressed={owners[i]===p}
        onClick={()=>assign(owners.map((val,k)=>i===k?p:val))}>{name}</button>)}
    </div>)}</div>
    <Note done={!missing}>{missing?'还剩 '+missing+' 件没分。点一位伙伴的名字，看看哪条时间条变长。':
      (gap?helpers[totals[0]>totals[1]?0:1]+'多做了 '+gap+' 分钟。':'两个人总用时刚好一样。')+'合起来 '+(totals[0]+totals[1])+' 分钟。换一件给另一人，看总用时会变吗？'}</Note>
  </>
}

function Norm({sample}:Sample){
  const [clear,tidy]=useState([false,true,false])
  const [heard,ask]=useState(false)
  const [walked,travel]=useState(false)
  const [cue,show]=useState('')
  const id=sample?'bag':'chair'
  const object=items[id]
  const verb=sample?'收好书包':'推回椅子'
  const count=clear.filter(Boolean).length
  const done=walked&&heard
  function move(i:number){
    if(walked)return
    tidy(clear.map((v,j)=>j===i?!v:v))
    show('')
  }
  function walk(){
    if(count<3){show('第 '+(clear.indexOf(false)+1)+' 张桌旁还有'+object+'挡着。看看地上的脚印。');return}
    travel(true);show('')
  }
  return <>
    <p className="jc-lead">看纸上教室，昨天大家都{verb}了。今天听听同伴怎么说，帮小熊走过通道。</p>
    <div className="jc-hall">
      <svg viewBox="0 0 396 194" aria-hidden="true">
        <rect width="396" height="194" fill="#fbe6c5"/>
        <rect x="0" y="117" width="396" height="69" fill="#fffaf0"/>
        {range(10).map(i=><g key={i} transform={'translate('+(23+i*37)+' '+(i%2?157:142)+') rotate(-20)'}>
          <ellipse rx="9" ry="5" fill="#e8c88a"/><circle cx="-12" r="3" fill="#e8c88a"/>
        </g>)}
        {range(3).map(i=><g key={i} transform={'translate('+(71+i*92)+' 9)'}>
          <path d="M9 41V97M65 41V97" fill="none" stroke="#9d714a" strokeWidth="8" strokeLinecap="round"/>
          <g className="jc-move" style={{transform:'translateY('+(clear[i]?35:91)+'px)'}}>
            <ObjectAt id={id} x={2} y={0} s={.85}/>
          </g>
          <rect width="74" height="48" rx="8" fill="#ffbe72" stroke="#a6622f" strokeWidth="2.5"/>
          <path d="M3 37H71" stroke="#c88544" strokeWidth="3"/>
          <text x="37" y="29" textAnchor="middle" fill="#70441b" fontWeight="700" fontSize="24">{i+1}</text>
        </g>)}
        <path d="M349 140h32m-12-12 12 12-12 12" stroke="#5b9f7b" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <g className="jc-travel" style={{transform:'translate('+(walked?328:5)+'px,112px)'}}><g transform="scale(.76)"><Friend smile={walked}/></g></g>
      </svg>
      <div className="jc-trio">{clear.map((v,i)=><button type="button" className="jc-btn" key={i} aria-pressed={v} disabled={walked}
        aria-label={'第 '+(i+1)+' 张桌，'+object+(v?'已收好，点按移出':'在过道上，点按收回')} onClick={()=>move(i)}>
        {v?<Check size={17} aria-hidden="true"/>:<ArrowUp size={17} aria-hidden="true"/>}{i+1}号{v?'已收':'收回'}
      </button>)}</div>
    </div>
    <div className="jc-row">
      <button type="button" className="jc-btn" aria-pressed={heard} onClick={()=>{ask(true);show('')}}><MessageCircle size={17} aria-hidden="true"/>听同伴说</button>
      <button type="button" className="jc-btn jc-primary" onClick={walk} disabled={walked}>{walked?'通过了':'走一走'}<ArrowRight size={17} aria-hidden="true"/></button>
    </div>
    {heard&&<div className="jc-quote"><Portrait gray/>“离开前请{verb}，让大家都能走过去。”</div>}
    <Note done={done}>{done?'小熊走过去了！昨天大家都这样做，今天同伴还提醒别人、说明原因，这才看出大家的期待。':
      cue||(walked?'小熊顺利走过了。常常这样做，就说明有规矩吗？再听听伙伴的提醒。':
      count===3?'通道空出来了。让小熊走走看。':heard?'同伴说出了希望别人做的事和理由。点桌号，把过道让出来。':'大家常常这样做，可能只是习惯。点“听同伴说”，再试着让小熊通过。')}</Note>
  </>
}

function Custom({sample}:Sample){
  const [sides,set]=useState([false,false])
  const [moved,give]=useState([false,false])
  const [message,say]=useState('')
  const item=sample?'apple':'book'
  const label=sample?'苹果':'书'
  const count=sample?'个':'本'
  const hosts=['米米','多多']
  const done=moved.every(Boolean)
  function ask(i:number){
    set(sides.map((v,j)=>v||i===j));say(hosts[i]+'说出了自己的意思。用篮子和手里的'+label+'演一遍。')
  }
  function act(i:number,put:boolean){
    if(!sides[i]){say('同样是指着篮子，不一定是同一个意思。先问问'+hosts[i]+'。');return}
    if(put!==(i===sample)){say(hosts[i]+'说想请你“'+(i===sample?'放进':'拿走')+'一'+count+'”。再看箭头朝哪边。');return}
    give(moved.map((v,j)=>v||j===i));say('这家的'+label+'移动了。另一家也指着篮子，意思会相同吗？')
  }
  return <>
    <p className="jc-lead">两位主人都指着篮子。每次做客你都带着一{count}{label}，先问这家怎么做，再试一试。</p>
    <div className="jc-pair">{hosts.map((name,i)=>{
      const put=i===sample
      const amount=moved[i]?(put?2:0):1
      return <div className="jc-home" key={i}>
        <div className="jc-center"><Portrait gray={i===1} happy={moved[i]}/><b>{name}家</b></div>
        <button type="button" className="jc-btn jc-ask" onClick={()=>ask(i)} disabled={moved[i]} aria-label={'问问'+name+'指篮子是什么意思'}>
          <MessageCircle aria-hidden="true" size={17}/>{sides[i]?'再问问':'问一问'}
        </button>
        <div className="jc-words">{sides[i]?(put?'“请放进一'+count+'。”':'“请拿走一'+count+'。”'):<span><Hand size={15} aria-hidden="true"/> 指着篮子……</span>}</div>
        <svg viewBox="0 0 164 150" aria-hidden="true" key={String(moved[i])}>
          <path d="M9 32H154L140 76H23Z" fill="#ffce82" stroke="#a86c2e" strokeWidth="3"/>
          {range(amount).map(k=><ObjectAt key={k} id={item} x={amount===1?49:19+k*61} y={2} s={.76}/>)}
          <path d="M11 42H152L140 76H23Z" fill="#e9a04e" stroke="#97571f" strokeWidth="3"/>
          <path d="M27 56H136M46 45 50 74M82 45V74M118 45 114 74" fill="none" stroke="#ffd88f" strokeWidth="6" strokeLinecap="round"/>
          <rect x="3" y="91" width="158" height="57" rx="14" fill="#d7eaff"/>
          {range(2-amount).map(k=><ObjectAt key={k} id={item} x={amount===1?53:20+k*64} y={91} s={.68}/>)}
        </svg>
        <div className="jc-small">手里 {2-amount} {count}</div>
        <div className="jc-give">
          <button className="jc-btn" type="button" disabled={moved[i]} onClick={()=>act(i,true)} aria-label={name+'家，放进篮子'}><ArrowUp size={17} aria-hidden="true"/>放进</button>
          <button className="jc-btn" type="button" disabled={moved[i]} onClick={()=>act(i,false)} aria-label={name+'家，从篮子拿走'}><ArrowDown size={17} aria-hidden="true"/>拿走</button>
        </div>
      </div>
    })}</div>
    <Note done={done}>{done?'都是指篮子，一家请你放进，另一家请你拿走。换一家，记得重新问。':message||'篮子在上面，手里的东西在下面。向上放进，向下拿走。'}</Note>
  </>
}

function Teams({sample}:Sample){
  const pairs=sample?3:2
  const dish:Item[]=sample?['bowl','spoon']:['bowl','sticks']
  const units=sample?['只','把']:['只','双']
  const [owners,assign]=useState([-1,-1])
  const [counts,put]=useState([0,0])
  const [review,check]=useState(false)
  const [message,say]=useState('')
  const ready=owners.every(v=>v!==-1)&&owners[0]!==owners[1]
  const full=counts.every(v=>v===pairs)
  const locked=counts.some(v=>v>0)
  const done=review&&full
  function act(p:number){
    if(!ready){
      say(owners.includes(-1)?'先给两种餐具各找一位负责人，分好再动手。':'两件事都给了'+helpers[owners[0]]+'。试着让两人各管一样。');return
    }
    const t=owners.indexOf(p)
    if(counts[t]>=pairs){say(helpers[p]+'已经摆够了，看看另一种餐具。');return}
    check(false);say('');put(counts.map((n,j)=>t===j?n+1:n))
  }
  const absent=counts.findIndex(v=>v<pairs)
  return <>
    <p className="jc-lead">摆好 {pairs} 副餐具，每副有碗和{items[dish[1]]}。两人各管一样，点名字分工。</p>
    <div className="jc-planning">{dish.map((item,i)=><div className="jc-assign" key={item}>
      <ItemIcon id={item}/><span><b>{items[item]}</b><span className="jc-small">{counts[i]} / {pairs} {units[i]}</span></span>
      {helpers.map((name,p)=><button type="button" key={name} className="jc-btn" disabled={locked} aria-label={'请'+name+'负责'+items[item]}
        aria-pressed={owners[i]===p} onClick={()=>{assign(owners.map((v,j)=>i===j?p:v));say('');check(false)}}>{name}</button>)}
    </div>)}</div>
    <div className="jc-table">{range(pairs).map(n=><div key={n} className="jc-mat" aria-label={'第 '+(n+1)+' 副餐具'}>
      {dish.map((item,i)=><span key={item} data-empty={counts[i]<=n}>
        {counts[i]>n?<ItemIcon id={item}/>:items[item]}
      </span>)}
    </div>)}</div>
    <div className="jc-row">{helpers.map((name,p)=><button key={p} type="button" className="jc-btn" disabled={full}
      onClick={()=>act(p)}><Portrait gray={p===1}/>{name}摆{ready?items[dish[owners.indexOf(p)]]:'一件'}</button>)}
      <button type="button" className="jc-btn jc-primary" onClick={()=>{check(true);say('')}}>查一查</button>
    </div>
    <Note done={done}>{message||(done?'每只碗都配上了'+(sample?'一把勺子':'一双筷子')+'。两位负责人都摆齐了。':
      !ready?owners[0]===owners[1]&&owners[0]!==-1?'同一个人领了两项。换一个负责人，让两人各有分工。':'每种餐具都要有人管。名字分好后，点下方按钮摆餐具。':
      review?'还缺 '+(pairs-counts[absent])+' '+units[absent]+items[dish[absent]]+'，请'+helpers[owners[absent]]+'来补。':
      full?'对着每一副看一遍，再点“查一查”。':'分好了！点一次名字旁的“摆”，就放一件。看空位还缺什么。')}</Note>
  </>
}

const orderTasks:{theme:string,verbs:string[],images:Item[],needs:number[][],goal:string}[]=[
  {theme:'明信片',verbs:['写祝福','贴邮票','写地址','投进邮筒'],images:['pen','stamp','tag','flap'],needs:[[],[],[],[0,1,2]],goal:'给朋友寄一张有祝福的明信片。要有地址和邮票。'},
  {theme:'树叶画',verbs:['拿白纸','选树叶','贴树叶','放进画册'],images:['paper','leaf','glue','pad'],needs:[[],[],[0,1],[2]],goal:'做一张树叶画。把纸和树叶准备好，贴好才放进画册。'},
]
function Sequence({sample}:Sample){
  const {theme,verbs,images,needs,goal}=orderTasks[sample]
  const [path,place]=useState<number[]>([])
  const [cue,show]=useState('')
  const done=path.includes(3)
  const has=(i:number)=>path.includes(i)
  function tryStep(i:number){
    const wait=needs[i].filter(k=>!has(k))
    if(wait.length){show('先等等，'+verbs[i]+'之前还得'+wait.map(k=>verbs[k]).join('、')+'。');return}
    place([...path,i]);show('')
  }
  return <>
    <p className="jc-lead">{goal}点工具，试试哪一步能调换。</p>
    <svg className="jc-scene" viewBox="0 0 400 172" aria-label={theme+'进度，'+(path.length?path.map(k=>verbs[k]).join('，'):'还没动手')} role="img">
      <rect width="400" height="172" fill="#f9e6c6"/>
      {sample?<><ObjectAt id="pad" x={257} y={18} s={1.7}/>
        <g className="jc-move" style={{transform:done?'translate(259px,35px) scale(.55)':'translate(13px,12px)'}}>
          {has(0)?<rect x="6" y="0" width="195" height="146" rx="4" fill="white" stroke="#8faeca" strokeWidth="3"/>:
            <rect x="6" y="0" width="195" height="146" rx="5" fill="none" stroke="#bb8f5f" strokeWidth="3" strokeDasharray="7 5"/>}
          {has(2)&&<><ObjectAt id="leaf" x={51} y={12} s={1.25}/><path d="M38 125H166" stroke="#eeae4d" strokeWidth="7" strokeLinecap="round"/></>}
        </g>
        {has(1)&&!has(2)&&<ObjectAt id="leaf" x={203} y={72} s={1.09}/>}</>:
        <><rect x="255" y="12" width="126" height="156" rx="20" fill="#0e966b" stroke="#246750" strokeWidth="3"/>
          <rect x="264" y="39" width="108" height="22" rx="6" fill="#174a43"/>
          <ObjectAt id="flap" x={277} y={69} s={1}/>
          <g className="jc-move" style={{transform:done?'translate(271px,44px) scale(.42,.15)':'translate(13px,15px)'}}>
            <rect x="0" y="0" rx="6" width="222" height="142" fill="#fffefa" stroke="#ba8052" strokeWidth="2.5"/>
            <path d="M109 14V130M122 84H203M122 109H203" stroke="#d5b694" fill="none" strokeWidth="2.4"/>
            {has(0)&&<><g transform="translate(54 48) scale(1.35)"><Bloom/></g>
              <text x="54" y="107" textAnchor="middle" fill="#9b4c27" fontWeight="bold" fontSize="19">生日快乐</text></>}
            {has(1)&&<ObjectAt id="stamp" x={156} y={1} s={.7}/>}
            {has(2)&&<text x="162" y="81" textAnchor="middle" fill="#2d5883" fontWeight="600" fontSize="19">星光小镇</text>}
            {has(2)&&<text x="162" y="105" textAnchor="middle" fill="#2d5883" fontWeight="600" fontSize="18">花园街2号</text>}
          </g></>}
      {done&&<g className="jc-appear"><circle cx="130" cy="84" r="48" fill="#d6f6ea" stroke="#22835f" strokeWidth="4"/>
        <path d="M105 82 123 103 158 62" fill="none" stroke="#157555" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/></g>}
    </svg>
    <div className="jc-actions">{[3,1,0,2].map(i=><button key={i} className="jc-card" type="button" onClick={()=>tryStep(i)}
      data-done={has(i)} disabled={has(i)}><ItemIcon id={images[i]}/><span>{has(i)&&<Check size={15} aria-hidden="true"/>}{verbs[i]}</span></button>)}</div>
    <div className="jc-trail"><span>{path.length?path.map(k=>verbs[k]).join(' → '):'你的顺序会留在这里。'}</span>
      <button type="button" className="jc-btn" disabled={!path.length} onClick={()=>{place(path.slice(0,-1));show('')}}><Undo2 size={17} aria-hidden="true"/>退一步</button>
    </div>
    <Note done={done}>{cue||(done?(sample?'白纸和树叶谁先拿都行。两样齐了才能贴，最后放进画册。':'祝福、地址和邮票能换着做。投进邮筒后就没法再写了。')+'退几步换个顺序试试。':
      !path.length?'找一个现在就能做的动作。想先完成最后一步，也可以试一试。':'看看画面里多了什么。下一步需要用的东西都准备好了吗？')}</Note>
  </>
}

const kits:{title:string,list:Item[]}[]=[
  {title:'写生课',list:['pad','pen','water']},
  {title:'观察课',list:['pad','lens','water']},
  {title:'阅读课',list:['book','pen','tag']},
  {title:'手工课',list:['paper','glue','pen']},
]
function Checklist({sample}:Sample){
  const [bag,pack]=useState<Item[]>([])
  const [changed,swap]=useState(false)
  const [check,verify]=useState(false)
  const next=kits[sample*2+1]
  const lesson=kits[sample*2+Number(changed)]
  const options:Item[]=sample?['book','paper','pen','tag','glue']:['lens','pen','water','pad','book']
  const missing=lesson.list.filter(id=>!bag.includes(id))
  const extra=bag.filter(id=>!lesson.list.includes(id))
  const ready=!missing.length&&!extra.length
  const done=check&&ready&&changed
  function review(){
    if(ready&&!changed){swap(true);verify(false)}
    else verify(true)
  }
  return <>
    <p className="jc-lead">只装清单里的东西，各带一件。点物品放进书包，再点一次拿出来。</p>
    <div className="jc-kit">
      <div className="jc-list">
        <b>{lesson.title}清单</b>
        {lesson.list.map(id=><span key={id} data-packed={bag.includes(id)}>
          <i>{bag.includes(id)&&<Check size={16} aria-label="已放入"/>}</i>{items[id]} ×1
        </span>)}
      </div>
      <div className="jc-inbag">
        <div className="jc-center"><ItemIcon id="bag"/><b>已装 {bag.length} 件</b></div>
        <div className="jc-packed">{bag.map(id=><ItemIcon id={id} key={id}/>)}</div>
      </div>
    </div>
    <div className="jc-kit-items">{options.map(id=><button key={id} type="button" className="jc-card" aria-pressed={bag.includes(id)}
      aria-label={(bag.includes(id)?'取出':'装入')+items[id]} onClick={()=>{
        pack(bag.includes(id)?bag.filter(x=>x!==id):[...bag,id]);verify(false)
      }}>
      <ItemIcon id={id}/><span>{items[id]}</span><span className="jc-small">{bag.includes(id)?'− 取出':'＋ 装入'}</span>
    </button>)}</div>
    <div className="jc-row"><button type="button" className="jc-btn jc-primary" onClick={review}>
      {ready&&!changed?'核对后改上'+next.title:'核对书包'}
    </button></div>
    <Note done={done}>{done?'换课后重新逐项核对，'+lesson.list.map(id=>items[id]).join('、')+'都齐了。件数相同，物品也可能不同。':
      check&&!ready?(missing.length?'还少'+missing.map(id=>items[id]).join('、')+'。':'清单上的都在。')+(extra.length?'书包里多了'+extra.map(id=>items[id]).join('、')+'。':''):
      ready?changed?'空格都勾好了。还有没有清单以外的东西？点核对检查。':'原清单齐了。点核对，看看临时换课后要改哪几样。':
      changed?'临时换成'+next.title+'！书包还装着上节课的东西。请按新清单重新配。':'放进去一件，对应的一行才会打钩。别只数书包里有几件。'}</Note>
  </>
}

export const activities={
  'economics-money':()=> <Lab Task={Money} title="同样的东西，哪家便宜？" n={markets.length}/>,
  'economics-budget':()=> <Lab Task={Budget} title="回程的车费留了吗？" n={plans.length}/>,
  'economics-till':()=> <Lab Task={Till} title="找回来的钱对不对？" n={receipts.length}/>,
  'society-roles':()=> <Lab Task={Roles} title="小熊今天帮谁忙？"/>,
  'society-unseen':()=> <Lab Task={Unseen} title="前前后后谁在忙？"/>,
  'society-norm':()=> <Lab Task={Norm} title="留出一条小通道"/>,
  'society-custom':()=> <Lab Task={Custom} title="同样的手势，意思一样吗？"/>,
  'management-roles':()=> <Lab Task={Teams} title="两个人怎样分工摆餐具？"/>,
  'management-sequence':()=> <Lab Task={Sequence} title="有些步骤能换位置吗？"/>,
  'management-checklist':()=> <Lab Task={Checklist} title="书包装对了吗？"/>,
}
