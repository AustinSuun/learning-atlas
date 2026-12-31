import {useState, type ReactNode} from 'react'
import {ArrowLeftRight, ArrowRight, Check, Shuffle} from 'lucide-react'
import './youngEducation.css'

type Pose = 'rest' | 'up' | 'middle' | 'out'
type Picture = 'leaf' | 'snail' | 'ball' | 'boot' | 'drops' | 'flower' | 'tree' | 'mat' | 'picnic' | 'basket' | 'apples' | 'letter' | 'apple' | 'paper' | 'boat' | 'water'
const ink='#544139'
const poses: Record<Pose, [number,number]>={
  rest:[25,87], up:[11,41], middle:[44,77], out:[9,66],
}

function Friend({rabbit=false,pose='rest',talk=false}:{rabbit?:boolean;pose?:Pose;talk?:boolean}){
  const fur=rabbit?'#fff9ed':'#efac6c'
  const line=rabbit?'#66525a':'#864d37'
  const [x,y]=poses[pose]
  return <svg className="ye-friend" viewBox="0 0 100 108" aria-hidden="true" stroke={line} strokeWidth="2.1" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx="50" cy="101" rx="33" ry="5" fill="#35745e" opacity=".14" stroke="none"/>
    {[false,true].map(m=><g key={String(m)} transform={m?'translate(100) scale(-1 1)':undefined}>
      {rabbit?<><path d="M31 35C14 7 30-15 41 24L44 35" fill={fur}/><path d="M31 11Q31 19 36 27" stroke="#f1a391" strokeWidth="5"/></>:
        <><circle cx="26" cy="32" r="11" fill={fur}/><circle cx="26" cy="32" r="6" fill="#ca7251" stroke="none"/></>}
      <ellipse cx="35" cy="97" rx="10" ry="5.5" fill={fur}/>
    </g>)}
    <path d="M35 59C25 61 20 79 23 91Q50 99 77 91C80 79 75 61 65 59Z" fill={rabbit?'#4dbba7':'#577ccd'}/>
    <path d="M33 66Q50 85 67 66" stroke="#fff9e7" strokeWidth="4" fill="none"/>
    <path d="M19 47C19 13 81 13 81 47C89 79 11 79 19 47Z" fill={fur}/>
    <ellipse cx="50" cy="56" rx="13" ry="9.5" fill={rabbit?'#fff':'#ffe0b8'} stroke="none"/>
    {[34,66].map(a=><g key={a} fill={ink} stroke="none">
      <ellipse cx={a+Math.sign(50-a)*3} cy="46" rx="2.6" ry="3.4"/>
      <ellipse cx={a-Math.sign(50-a)*4} cy="54" rx="5" ry="2.7" fill="#f69084"/>
    </g>)}
    <path d="M46 51Q50 48 54 51Q50 58 46 51" fill={rabbit?'#c56b67':ink} stroke="none"/>
    {talk?<ellipse cx="50" cy="59" rx="4" ry="3.6" fill="#ba5b4b" stroke={ink} strokeWidth="1.6"/>:
      <path d="M45 56Q50 63 55 56" stroke={ink} fill="none" strokeWidth="1.8"/>}
    {[false,true].map(m=><g key={String(m)} transform={m?'translate(100) scale(-1 1)':undefined}>
      <path d={`M29 72L${x} ${y}`} strokeWidth="14" fill="none"/>
      <path d={`M29 72L${x} ${y}`} stroke={fur} strokeWidth="10" fill="none"/>
      <circle cx={x} cy={y} r="7" fill={fur}/>
    </g>)}
    {pose==='middle'&&<path d="M50 61V65M40 63L43 67M60 63L57 67" stroke="#cd6817" strokeWidth="2.5"/>}
  </svg>
}

function Apple(){
  return <g strokeWidth="2.7" stroke="#a34135">
    <path d="M50 28C8 8 6 74 34 86Q41 90 50 86Q63 91 72 83C94 61 90 12 50 28Z" fill="#fb6d58"/>
    <path d="M49 33Q49 17 38 10" stroke="#855032" strokeWidth="5" fill="none"/>
    <path d="M50 26Q52 7 75 10Q70 27 50 26Z" fill="#63b873" stroke="#408757"/>
    <path d="M30 39L27 46" stroke="#ffd0ab" strokeWidth="6"/>
  </g>
}
function Drawing({item}:{item:Picture}){
  switch(item){
    case 'apple':return <Apple/>
    case 'leaf':return <g stroke="#327861">
      <path d="M17 75Q5 29 84 14Q91 93 17 75Z" fill="#7dcb80"/>
      <path d="M8 85L71 29M30 65L30 46M43 54L66 55M51 46L51 31" fill="none"/>
    </g>
    case 'snail':return <g stroke="#814e35">
      <path d="M10 73Q45 87 81 76C99 72 96 43 81 42Q67 39 62 66Z" fill="#ffe5a0"/>
      <path d="M75 45L70 33M87 45L90 32M76 60Q80 65 84 59" fill="none"/>
      <circle cx="70" cy="32" r="3" fill={ink}/><circle cx="90" cy="32" r="3" fill={ink}/>
      <circle cx="42" cy="46" r="28" fill="#ffac63"/>
      <path d="M61 65C78 44 48 16 32 33C13 52 44 69 50 53Q52 42 40 45" fill="none" stroke="#b76036" strokeWidth="5"/>
      <circle cx="79" cy="53" r="2" fill={ink}/>
    </g>
    case 'ball':return <g stroke="#a44932"><circle cx="50" cy="50" r="37" fill="#fa8052"/>
      <path d="M23 26Q45 47 44 86M53 14Q49 63 17 63M81 31Q50 39 66 82" stroke="#fff0b9" strokeWidth="6" fill="none"/></g>
    case 'boot':return <g stroke="#a35f20">
      <path d="M19 18H57V55Q88 55 88 79Q55 85 18 80Z" fill="#ffcd51"/>
      <rect x="14" y="12" width="48" height="13" rx="5" fill="#fd9445"/>
      <path d="M17 76H89V86H17Z" fill="#d87829"/>
      <path d="M27 31V51" stroke="#fff4c3" strokeWidth="6"/>
      <circle cx="41" cy="56" r="9" fill="#fff8db"/><circle cx="41" cy="56" r="4" fill="#fb9c3b" stroke="none"/>
    </g>
    case 'drops':return <g fill="#65b9ee" stroke="#367cb2">
      <ellipse cx="50" cy="82" rx="45" ry="8" fill="#b9e8fc" stroke="none"/>
      {[[9,43,.8],[31,9,1.15],[68,47,.75]].map(([x,y,s])=><g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M16 0Q34 22 31 31C29 47 4 47 2 31Q0 22 16 0Z"/>
        <path d="M9 27Q8 32 13 34" stroke="white" fill="none" strokeWidth="4"/>
      </g>)}
    </g>
    case 'flower':return <g>
      {Array.from({length:7},(_,i)=><ellipse key={i} transform={`rotate(${i*360/7} 50 50)`} cx="50" cy="26" rx="13" ry="21" fill="#ffe075" stroke="#a56725"/>)}
      <circle cx="50" cy="50" r="21" fill="#ff9c46" stroke="#a56725"/>
      <path d="M40 46V48M60 46V48M44 56Q50 62 56 56" stroke={ink} fill="none"/>
    </g>
    case 'letter':return <g stroke="#405da3">
      <rect x="6" y="20" width="88" height="62" rx="7" fill="#f8fcff"/>
      <path d="M10 78L49 46L90 78" fill="#c8dafc"/>
      <path d="M9 24L49 56L91 24" fill="#e0edff"/>
      <path d="M50 47C41 37 30 50 50 63C70 50 60 37 50 47Z" fill="#ee7565" stroke="#bf5344"/>
    </g>
    case 'tree':return <g>
      <path d="M45 55L40 94H62L56 55" fill="#c58555" stroke="#875235"/>
      <path d="M26 65Q3 62 10 37Q12 25 26 24C29-3 72 0 75 26C99 28 98 62 79 66Q65 76 51 66Q35 73 26 65Z" fill="#69bf80" stroke="#33795d"/>
      <path d="M21 43Q21 35 32 34M37 22Q45 13 55 17" fill="none" stroke="#a8e59a" strokeWidth="6"/>
      <g transform="translate(23 36) scale(.28)"><Apple/></g><g transform="translate(48 17) scale(.28)"><Apple/></g>
    </g>
    case 'mat':
    case 'picnic':return <g>
      <path d="M20 29H80L95 85H5Z" fill="#fff5df" stroke="#bd6756"/>
      <path d="M32 30L22 84M53 30V84M70 30L79 84M18 43H82M13 64H87" stroke="#f49581" opacity=".7" strokeWidth="8"/>
      {item==='picnic'&&<g>
        <ellipse cx="49" cy="56" rx="30" ry="14" fill="#f8fcff" stroke="#5e84b3"/>
        <path d="M26 54L49 28L69 54Z" stroke="#a46934" fill="#ffd179"/>
        <path d="M30 51H65" stroke="#70a855" strokeWidth="5"/>
        <g transform="translate(52 24) scale(.38)"><Apple/></g>
      </g>}
    </g>
    case 'basket':
    case 'apples':return <g stroke="#9a5a26">
      <path d="M24 50C21-1 79-1 76 50" fill="none" strokeWidth="7"/>
      {item==='apples'&&<><g transform="translate(8 21) scale(.44)"><Apple/></g><g transform="translate(43 19) scale(.46)"><Apple/></g></>}
      <path d="M12 47H88L77 84Q50 91 23 84Z" fill="#ecac55"/>
      <path d="M34 52L39 82M65 52L60 82M21 63H79M24 74H76" stroke="#b97134" fill="none"/>
      <rect x="8" y="43" width="84" height="12" rx="5" fill="#ffda87"/>
    </g>
    case 'paper':return <g transform="rotate(-9 50 50)">
      <rect x="10" y="21" width="80" height="58" rx="3" fill="#fffdf6" stroke="#4272ae"/>
      <path d="M50 23V77" stroke="#839cb9" strokeDasharray="5 6" strokeWidth="2"/>
      <path d="M16 63H84V72H16Z" stroke="none" fill="#85b5ec"/>
    </g>
    case 'water':
    case 'boat':return <g>
      {item==='water'&&<ellipse cx="50" cy="73" rx="49" ry="15" fill="#86d0ee"/>}
      <g className={item==='water'?'ye-float':''} stroke="#3a669f">
        <path d="M22 57L50 14L78 57Z" fill="#fffbf0"/>
        <path d="M50 16L49 57L78 57Z" fill="#cbe0fb"/>
        <path d="M6 43L50 56L94 43L75 73H25Z" fill="#659de2"/>
        <path d="M7 44L50 57L93 44" fill="none" stroke="#3a669f"/>
      </g>
      {item==='water'&&<path d="M6 74Q14 67 22 74T38 74T54 74T70 74T86 74" fill="none" stroke="white" strokeWidth="5"/>}
    </g>
  }
}

function Pic({item,view='0 0 100 100'}:{item:Picture;view?:string}){
  return <svg viewBox={view} className="ye-pic" aria-hidden="true" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"><Drawing item={item}/></svg>
}

function Lawn({children}:{children:ReactNode}){
  return <div className="ye-lawn">
    <svg className="ye-back" viewBox="0 0 420 170" preserveAspectRatio="none" aria-hidden="true">
      <path fill="#fff" d="M21 28Q21 17 34 17C40-1 67 7 66 19Q81 17 84 28ZM303 45Q305 31 320 32Q340 0 363 30Q385 24 389 45Z"/>
      <path fill="#bce7ce" d="M0 108Q95 61 215 114Q366 79 420 98V170H0Z"/>
      <path fill="#99d4b5" d="M0 131Q142 149 255 110Q365 89 420 122V170H0Z"/>
      <path fill="none" stroke="#5ba889" strokeWidth="3" strokeLinecap="round" d="M10 155L15 160L19 150M396 141L400 148L405 142M170 152L174 159L179 150"/>
    </svg>
    {children}
  </div>
}

function Status({children,done=false}:{children:ReactNode;done?:boolean}){
  return <p className={'ye-status'+(done?' ye-done':'')} role="status">{done&&<Check size={18} aria-hidden="true"/>}{children}</p>
}

const topics = [
  {item:'leaf',label:'藏在哪儿',reply:'它躲在叶子背面。'},
  {item:'ball',label:'去玩球吗',reply:'等一等，我想讲完小客人的事。'},
  {item:'snail',label:'长什么样',reply:'它背着圆壳，伸着两根触角。'},
] as const

function Conversation(){
  const [asked,ask]=useState<number|null>(null)
  const [answered,reply]=useState(false)
  const [seen,remember]=useState<number[]>([])
  const waiting=asked!==null&&!answered
  const subject=asked===null?null:topics[asked]
  const change=seen.includes(0)
  const detail=seen.includes(2)
  const complete=change&&detail
  const prompt=waiting?'轮到小熊了。点小熊，把说话花递回去。':
    asked===1?'小熊还想讲叶上的客人。换个问法试试。':
    complete?'两句话接起来了。你还想问小熊什么？':
    seen.length?'又多了一条线索。小兔还能接着问什么？':'小兔听完了。点一幅小图，帮它接着问。'
  function pass(){
    if(!waiting)return
    if(asked!==1&&!seen.includes(asked))remember([...seen,asked])
    reply(true)
  }
  return <div className="ye-lab">
    <strong>谁拿到花，谁说话</strong>
    <div className={'ye-speech'+(waiting?' ye-right':'')}>
      <b>{waiting?'小兔':'小熊'}</b>
      {subject?answered?subject.reply:subject.label+'？':'我在叶子上发现一位小客人！'}
    </div>
    <Lawn>
      <button type="button" className="ye-speaker" disabled={!waiting} onClick={pass} aria-label="把说话花交给小熊，听它回答">
        <Friend talk={!waiting}/>{waiting&&<span>递给小熊</span>}
      </button>
      <div className="ye-clue">
        <Pic item="leaf"/>
        {(change||detail)&&<span className={change?'ye-behind':''}><Pic item="snail"/></span>}
      </div>
      <div className="ye-pal"><Friend rabbit talk={waiting}/></div>
      <span className={'ye-token'+(waiting?' ye-token-right':'')}><Pic item="flower"/></span>
    </Lawn>
    <div className="ye-row" role="group" aria-label="帮小兔问一句">
      {topics.map(({item,label},i)=><button type="button" key={item} disabled={waiting} aria-pressed={asked===i}
        onClick={()=>{ask(i);reply(false)}}>
        <Pic item={item}/>{label}
        {seen.includes(i)&&<span className="ye-stamp"><Check size={13} aria-label="已问过"/></span>}
      </button>)}
    </div>
    <Status done={complete&&!waiting&&asked!==1}>{prompt}</Status>
  </div>
}

const details=[
  {item:'boot',name:'雨靴',view:'23 38 36 36',see:'靴筒上有一枚圆扣。',ask:'旁边有什么？'},
  {item:'drops',name:'水滴',view:'29 15 42 42',see:'大水滴上有一条白色的亮线。',ask:'旁边还有几滴小的？'},
  {item:'snail',name:'蜗牛',view:'19 24 46 46',see:'圆壳上有一条卷卷的线。',ask:'能跟着绕一圈吗？'},
] as const

function Look(){
  const [found,mark]=useState<number[]>([])
  const here=found.at(-1)
  const current=here===undefined?null:details[here]
  return <div className="ye-lab ye-look">
    <strong>点一点，放大看</strong>
    <Lawn>
      {details.map(({item,name},i)=><button type="button" key={item}
        aria-label={'放大'+name} aria-pressed={i===here}
        onClick={()=>mark([...found.filter(n=>n!==i),i])}>
        <Pic item={item}/>
        {found.includes(i)&&<span className="ye-stamp"><Check size={16} aria-label="看过了"/></span>}
      </button>)}
    </Lawn>
    <div className="ye-loupe">
      <span>{current?<Pic item={current.item} view={current.view}/>:<span>？</span>}</span>
      <div>{current?<><b>{current.name}</b>{current.see}</>:<>图里藏着三处发现。<br/>先指给身边的人看。</>}</div>
    </div>
    <Status done={found.length===3}>{current?
      current.ask+(found.length===3?' 三处都看过了。哪些是亲眼看见的？':' 再找一处给我看。'):
      '点画里的东西。你看见了什么？'}</Status>
  </div>
}

const leads=[
  {item:'tree',name:'苹果树',words:'树上有苹果。'},
  {item:'basket',name:'小篮子',words:'小熊拿着一个空篮子。'},
  {item:'mat',name:'格子布',words:'地上铺着格子布。'},
] as const
const endings=[
  {item:'apples',plan:'装苹果',notice:'空篮子里多了两颗苹果。'},
  {item:'picnic',plan:'吃点心',notice:'格子布上多了一盘点心。'},
] as const

function Guess(){
  const [clue,touch]=useState<number|null>(null)
  const [guess,predict]=useState<number|null>(null)
  const [page,turn]=useState(false)
  const [ending,write]=useState(1)
  const [check,inspect]=useState<number|null>(null)
  const [back,compare]=useState(false)
  const after=page&&!back
  const newObject=ending===0?1:2
  const verified=check===newObject
  function peek(i:number){
    if(after)inspect(i)
    else touch(i)
  }
  function flip(){
    if(!page){turn(true);inspect(null);return}
    if(!verified){compare(!back);return}
    turn(false);touch(null);predict(null);inspect(null);write(1-ending)
  }
  return <div className="ye-lab ye-guess">
    <strong>{back?'再看一眼原来的图':after?'翻过来，哪里变了？':'小熊要做什么？'}</strong>
    <Lawn>
      {leads.map(({item,name},i)=>{
        const changed=after&&i===newObject
        return <button type="button" key={item} aria-pressed={i===(after?check:clue)}
          aria-label={changed?ending?'布上的点心':'装了苹果的篮子':name} onClick={()=>peek(i)}>
          {i===1?<><Friend/><span><Pic item={changed?'apples':item}/></span></>:<Pic item={changed?'picnic':item}/>}
        </button>
      })}
    </Lawn>
    <div className="ye-row" role="group" aria-label="把猜想放进故事里">
      {endings.map(({item,plan},i)=><button type="button" key={plan} aria-pressed={guess===i}
        disabled={page||clue===null} onClick={()=>predict(i)}><Pic item={item}/>{plan}</button>)}
      <button type="button" className="ye-primary" disabled={guess===null} onClick={flip}>
        <ArrowRight size={22} aria-hidden="true" style={{transform:after&&!verified?'rotate(180deg)':undefined}}/>
        {back?'看后页':after?verified?'换结尾':'看前页':'翻一页'}
      </button>
    </div>
    <Status done={after&&verified}>
      {back?leads[clue!].words+' 记住这个样子，再点“看后页”。':after?verified?
        (guess===ending?'你猜到了。':'原先猜'+endings[guess!].plan+'也有道理。')+endings[ending].notice+' 现在怎么讲？':
        check===null?'你猜它会'+endings[guess!].plan+'。点一处刚冒出来的新东西。':leads[check].name+'原来就有。再看看哪里添了东西。':
        clue===null?'先点图里的一条线索，再选你猜的下一页。':leads[clue].words+(guess===null?'你猜接下来会怎样？':'带着猜想翻一页吧。')}
    </Status>
  </div>
}

const sheets=[
  {item:'paper',label:'一张纸'}, {item:'boat',label:'折好船'}, {item:'water',label:'放下水'},
] as const
const arrangements=[[1,2,0],[2,0,1],[2,1,0],[0,2,1]]
function Sequence(){
  const [round,deal]=useState(0)
  const [order,arrange]=useState(arrangements[0])
  const [selected,hold]=useState<number|null>(null)
  const [moved,swap]=useState(false)
  const done=order.every((v,i)=>v===i)
  function pick(i:number){
    if(selected===null){hold(i);return}
    if(selected!==i){
      const next=[...order]
      next[selected]=order[i]
      next[i]=order[selected]
      arrange(next);swap(true)
    }
    hold(null)
  }
  function shuffle(){
    const next=(round+1)%arrangements.length
    deal(next);arrange(arrangements[next]);hold(null);swap(false)
  }
  return <div className="ye-lab">
    <strong>给纸船排一排</strong>
    <div className={'ye-cards'+(done?' ye-sail':'')}>
      {order.map((id,i)=><div key={i}><b>{['先','接着','最后'][i]}</b>
        <button type="button" aria-pressed={i===selected} onClick={()=>pick(i)} aria-label={['先','接着','最后'][i]+'，'+sheets[id].label}>
          <Pic item={sheets[id].item}/>{sheets[id].label}
          {selected===i&&<span className="ye-stamp"><ArrowLeftRight size={15} aria-hidden="true"/></span>}
        </button>
      </div>)}
    </div>
    <div className="ye-line">
      <Status done={done&&selected===null}>{selected!==null?'拿起了“'+sheets[order[selected]].label+'”。点另一张交换。':
        done?'小船下水啦！把三张图连起来讲一遍。':
        !moved?'先点一张，再点另一张，两张就换位置。':
        order[0]!==0?'折船前，得先拿到什么？':'放到水里以前，小船折好了吗？'}</Status>
      <button type="button" className="ye-simple" onClick={shuffle}><Shuffle size={17}/>打乱</button>
    </div>
  </div>
}

const heights=['矮坡','高坡']
function Ramp(){
  const [high,lift]=useState(false)
  const [tried,mark]=useState([false,false])
  const [released,roll]=useState(false)
  const h=Number(high)
  const both=tried.every(Boolean)
  function change(next:boolean){
    if(high!==next){lift(next);roll(false)}
  }
  function run(){
    mark(tried.map((v,i)=>v||i===h))
    roll(!released)
  }
  return <div className="ye-lab">
    <strong>同一辆车，只换坡高</strong>
    <svg className={'ye-ramp'+(high?' ye-high':'')+(released?' ye-roll':'')} viewBox="0 0 420 154"
      role="img" aria-label={heights[h]+(released?high?'，小车到达远处的三角旗':'，小车到达近处的方旗':'，小车在坡顶')}>
      <path d="M0 119H420V154H0Z" fill="#c0e6d1"/>
      <path d="M0 118H420" stroke="#558771" strokeWidth="3"/>
      <g stroke="#a86433" strokeLinejoin="round" strokeWidth="2.5">
        <path d={high?'M28 36L185 119H28Z':'M28 86L185 119H28Z'} fill="#ffce80"/>
        <path d={high?'M28 36L185 119':'M28 86L185 119'} stroke="#935634" strokeWidth="5" strokeLinecap="round"/>
      </g>
      <path d="M40 110H110" stroke="#e3a049" strokeDasharray="5 6" strokeWidth="4"/>
      {tried.map((show,i)=>show&&<g key={i} transform={'translate('+(i?370:257)+' 0)'}>
        <path d="M0 119V47" stroke="#485c7b" strokeWidth="3.5"/>
        <path d={i?'M0 48L33 59L0 71Z':'M0 48H29V69H0Z'} fill={i?'#f58547':'#4274d8'} stroke={i?'#ad561a':'#2b529a'} strokeWidth="2.5"/>
        <text x="0" y="144" textAnchor="middle" fill="#23445c" fontSize="22" fontWeight="600">{heights[i]}</text>
      </g>)}
      <g className="ye-car" stroke="#5a3940" strokeWidth="2.5" strokeLinejoin="round">
        <path d="M-19-19L-14-34H5L16-20Z" fill="#f2faff"/>
        <path d="M-4-33V-17" fill="none"/>
        <rect x="-25" y="-22" width="50" height="15" rx="6" fill="#ff785c"/>
        <rect x="16" y="-19" width="9" height="6" rx="3" fill="#ffefae" strokeWidth="1.4"/>
        {[-15,15].map(x=><g key={x}><circle cx={x} cy="-7" r="7" fill="#314761"/><circle cx={x} cy="-7" r="3" fill="#f6faff" stroke="none"/></g>)}
      </g>
    </svg>
    <div className="ye-row">
      {heights.map((label,i)=><button type="button" key={label} aria-pressed={h===i} onClick={()=>change(Boolean(i))}>
        <svg aria-hidden="true" viewBox="0 0 40 30" width="36" height="28">
          <path d={i?'M3 4L37 27H3Z':'M3 16L37 27H3Z'} fill="#ffcf7b" stroke="#9b5c2b" strokeWidth="2"/>
        </svg>{label}
      </button>)}
      <button type="button" className="ye-primary" onClick={run}>
        <ArrowRight size={22} aria-hidden="true" style={{transform:released?'rotate(180deg)':undefined}}/>{released?'拉回来':'松手'}
      </button>
    </div>
    <Status done={both}>{both?'两面旗都留下了。高坡的三角旗更远。两次换了什么，什么没换？':
      released?(high?'三角旗':'小方旗')+'记下停车处。换成'+heights[1-h]+'再试。':
      tried[1-h]?'还是这辆车。猜猜这次会停在旗子哪边？点松手。':'选一座坡，点松手。小旗会记住车停在哪儿。'}</Status>
  </div>
}

const moves=[
  {pose:'middle',word:'合小手'},
  {pose:'out',word:'张开手'},
  {pose:'up',word:'举高高'},
] as const

function Demonstrate(){
  const [lesson,show]=useState<number|null>(null)
  const [history,copy]=useState<number[]>([])
  const [pending,wait]=useState(false)
  const last=history.at(-1)
  const first=history.at(-2)
  const different=first!==undefined&&first!==last
  function teach(i:number){show(i);wait(true)}
  function imitate(){
    if(lesson!==null&&pending){copy([...history.slice(-1),lesson]);wait(false)}
  }
  return <div className="ye-lab ye-teach">
    <strong>你教一个动作，小兔学一个</strong>
    <Lawn>
      <div className="ye-model"><Friend pose={lesson===null?'rest':moves[lesson].pose}/><b>小熊老师</b></div>
      <ArrowRight size={26} aria-hidden="true"/>
      <button type="button" disabled={!pending} onClick={imitate} aria-label="轮到小兔自己试一试">
        <Friend rabbit pose={last===undefined?'rest':moves[last].pose}/>
        <b>{pending?'小兔来试':'小兔学生'}</b>
      </button>
    </Lawn>
    <div className="ye-row" role="group" aria-label="教小熊做动作">
      {moves.map(({pose,word},i)=><button type="button" key={pose} aria-pressed={i===lesson}
        onClick={()=>teach(i)}><Friend pose={pose}/>{word}</button>)}
    </div>
    <Status done={!pending&&different}>{pending?'小熊做了“'+moves[lesson!].word+'”。停一停，点小兔让它自己试。':
      last===undefined?'点下面的小熊，示范一个动作。你也能做给它看吗？':
      different?'小兔先'+moves[first].word+'，再'+moves[last].word+'。换你带它连起来做一遍。':
      first===last?'小兔又做了一遍。下一步想教哪个新动作？':'小兔会'+moves[last].word+'了。再教一个不同的动作吧。'}</Status>
  </div>
}

const plans=[
  {role:'邮递员',start:'送信',item:'letter',finish:'信送到小兔手里了。'},
  {role:'水果店员',start:'摆苹果',item:'apple',finish:'苹果摆上了小摊。'},
] as const
const toys=[
  {item:'apple',name:'苹果'}, {item:'letter',name:'信封'}, {item:'ball',name:'小球'},
] as const
function Plan(){
  const [choice,choose]=useState<number|null>(null)
  const [toy,pack]=useState<number|null>(null)
  const [placed,place]=useState(false)
  const plan=choice===null?null:plans[choice]
  const prop=toy===null?null:toys[toy]
  const delivered=placed&&prop?.item===plan?.item
  const action=choice===1?'摆到摊上':'递给小兔'
  function decide(i:number){
    if(i===choice)return
    choose(i);pack(null);place(false)
  }
  return <div className="ye-lab ye-plan">
    <strong>今天想当谁？</strong>
    <div className="ye-row" role="group" aria-label="选角色和第一件事">
      {plans.map(({role,start,item},i)=><button type="button" key={role} aria-pressed={i===choice} onClick={()=>decide(i)}>
        <Pic item={item}/><span>{role}<small>先{start}</small></span>
      </button>)}
    </div>
    <Lawn>
      <div className="ye-worker"><Friend/>
        {prop&&!placed&&<span><Pic item={prop.item}/></span>}
      </div>
      <ArrowRight size={24} aria-hidden="true"/>
      <button className="ye-destination" type="button" disabled={!prop||placed} onClick={()=>place(true)} aria-label={choice===null?'先选角色':action}>
        {choice===1?<svg viewBox="0 0 100 108" aria-hidden="true">
          <path d="M15 93V26M85 93V26" stroke="#a17042" strokeWidth="5"/>
          <rect x="10" y="65" width="80" height="37" rx="5" fill="#ffd38a" stroke="#aa723f" strokeWidth="2"/>
          <path d="M7 70H93M28 77V100M50 77V100M72 77V100" stroke="#da9a56" strokeWidth="3"/>
          {[0,1,2,3,4].map(i=><path key={i} d={`M${10+i*16} 11h16l2 20q-10 15-20 0Z`} stroke="#b65d43" fill={i%2?'#fff3d8':'#f48161'} strokeWidth="1.5"/>)}
        </svg>:<Friend rabbit/>}
        {placed&&prop&&<span className={choice===1?'ye-table-prop':''}><Pic item={prop.item}/></span>}
        {prop&&!placed&&<b>{action}</b>}
      </button>
    </Lawn>
    <div className="ye-row" role="group" aria-label="挑一件玩具">
      {toys.map(({item,name},i)=><button type="button" key={item} disabled={!plan} aria-pressed={toy===i}
        onClick={()=>{pack(i);place(false)}}><Pic item={item}/>{name}</button>)}
    </div>
    <Status done={delivered}>{!plan?'先选一个角色，说说想做的第一件事。':
      !prop?'你是'+plan.role+'，打算先'+plan.start+'。挑一件玩具吧。':
      !placed?'小熊拿起了'+prop.name+'。点右边，试着'+action+'。':
      delivered?plan.finish+' 和你想的一样吗？后来还想做什么？':
      '你拿来的是'+prop.name+'。如果还想先'+plan.start+'，可以换件玩具。'}</Status>
  </div>
}

export const activities={
  'education-turn':Conversation,
  'education-look':Look,
  'education-guess':Guess,
  'education-sequence':Sequence,
  'education-try':Ramp,
  'education-show':Demonstrate,
  'education-choose':Plan,
}
