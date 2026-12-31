import {useState, type ReactNode} from 'react'
import {ArrowRight, ArrowUp, Check, Shuffle, Undo2} from 'lucide-react'
import './youngChinese.css'

type Friend='小兔'|'小熊'
type Mood='平静'|'开心'|'难过'|'吃惊'|'生气'
type Wear='帽子'|'围巾'|'小花'

function Picture({children,box='0 0 100 100'}:{children:ReactNode;box?:string}){
  return <svg viewBox={box} aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
}

function Reply({children,done=false,action}:{children:ReactNode;done?:boolean;action?:ReactNode}){
  return <div className="yc-reply">
    <p role="status" className={done?'yc-good':''}>{done&&<Check size={17} aria-hidden="true"/>}{children}</p>
    {action}
  </div>
}

function Petal(){
  return <g fill="#ff937d" stroke="#c55542" strokeWidth="2.5">
    {[0,72,144,216,288].map(angle=><ellipse key={angle} cy="-22" rx="15" ry="20" transform={'rotate('+angle+')'}/>)}
    <circle r="14" fill="#ffe68a"/>
  </g>
}

function Outfit({kind}:{kind:Wear}){
  if(kind==='帽子')return <g stroke="#4162a8" strokeWidth="3">
    <path d="M17 60Q16 28 49 24Q81 23 84 59" fill="#8aaffd"/>
    <path d="M49 25Q66 34 63 57M29 35Q39 28 47 29" stroke="#e1f0ff" strokeWidth="4"/>
    <ellipse cx="49" cy="23" rx="8" ry="5" fill="#3e6ac3"/>
    <path d="M14 55Q40 50 83 57Q112 75 63 72L15 68Z" fill="#4e7bd5"/>
  </g>
  if(kind==='围巾')return <g stroke="#bf553d" strokeWidth="3">
    <path d="M48 32L77 42L72 85L47 78L46 46" fill="#ff8e67"/>
    <path d="M8 30Q52 42 92 30V54Q51 68 8 54Z" fill="#ff8061"/>
    <path d="M29 38V55M40 40V57M52 68L69 72" stroke="#ffe597" strokeWidth="5"/>
  </g>
  return <g transform="translate(50 49)"><Petal/></g>
}

function FriendArt({who='小兔',mood='平静',wear=[],held}:{who?:Friend;mood?:Mood;wear?:Wear[];held?:ReactNode}){
  const bunny=who==='小兔'
  const fur=bunny?'#fff9ea':'#eab279'
  const line=bunny?'#9a6b54':'#875431'
  const ink='#503733'
  return <g stroke={line} strokeWidth="2.2">
    <ellipse cx="50" cy="113" rx="40" ry="6" fill="#507669" opacity=".17" stroke="none"/>
    <rect x="25" y="68" width="50" height="44" rx="19" fill={bunny?'#65bfad':'#f8c865'} stroke={bunny?'#297c72':'#b97524'}/>
    {[0,1].map(i=><g key={i} transform={i?'translate(100) scale(-1 1)':undefined}>
      <ellipse cx="31" cy="109" rx="13" ry="7.5" fill={fur}/>
      {bunny?<g transform="rotate(-10 34 42)">
        <ellipse cx="34" cy="30" rx="10" ry="26" fill={fur}/>
        <ellipse cx="34" cy="29" rx="5" ry="18" fill="#ffb6b0" stroke="none"/>
      </g>:<g>
        <circle cx="24" cy="38" r="14" fill={fur}/>
        <circle cx="24" cy="38" r="8" fill="#b97752" stroke="none"/>
      </g>}
    </g>)}
    <path d="M15 60Q15 31 50 31Q85 31 85 60Q85 83 50 83Q15 83 15 60Z" fill={fur}/>
    {!bunny&&<ellipse cx="50" cy="69" rx="16" ry="11" fill="#ffe4bd" stroke="none"/>}
    {[0,1].map(i=><g key={i} transform={i?'translate(100) scale(-1 1)':undefined}>
      <ellipse cx="27" cy="66" rx="6" ry="3.5" fill={bunny?'#ffb7af':'#ec8e6f'} stroke="none"/>
      {mood==='开心'?<path d="M30 58Q35 50 40 58" stroke={ink} strokeWidth="3"/>:
        <ellipse cx="35" cy="57" rx={mood==='吃惊'?4:3} ry={mood==='吃惊'?5:4} fill={ink} stroke="none"/>}
      {mood==='难过'&&<path d="M30 50L39 47" stroke={ink} strokeWidth="2.8"/>}
      {mood==='生气'&&<path d="M30 46L40 51" stroke={ink} strokeWidth="3"/>}
    </g>)}
    <path d="M46 62Q50 60 54 62Q50 70 46 62Z" fill={ink} stroke={ink} strokeWidth="1.2"/>
    {mood==='吃惊'?<ellipse cx="50" cy="72" rx="4" ry="4.8" fill="#9c594b" stroke={ink}/>:mood==='开心'?
      <path d="M43 68Q50 70 57 68Q51 81 43 68Z" fill="#fa978b" stroke={ink} strokeWidth="1.7"/>:
      <path d={mood==='平静'?'M43 68Q50 74 57 68':'M44 73Q50 67 56 73'} stroke={ink} strokeWidth="2.4"/>}
    {wear.includes('帽子')&&<g transform="translate(10 -7) scale(.8)"><Outfit kind="帽子"/></g>}
    {wear.includes('围巾')&&<g transform="translate(12 54) scale(.76)"><Outfit kind="围巾"/></g>}
    {wear.includes('小花')&&<g transform="translate(76 42) scale(.31)"><Petal/></g>}
    {held}
    <ellipse cx="26" cy="92" rx="10" ry="8" transform="rotate(25 26 92)" fill={fur}/>
    <ellipse cx="74" cy="92" rx="10" ry="8" transform="rotate(-25 74 92)" fill={fur}/>
  </g>
}

function Meadow(){
  return <g>
    <circle cx="269" cy="30" r="17" fill="#ffdd7f"/>
    <path d="M7 36Q10 24 22 26Q30 9 43 23Q59 18 63 36ZM175 23Q179 13 188 15Q198 2 211 16Q221 15 224 23Z" fill="#fff" opacity=".88"/>
    <path d="M0 90Q47 58 111 82T240 81Q276 65 320 76V160H0Z" fill="#bce6bf"/>
    <path d="M0 105Q86 85 153 104T320 92V160H0Z" fill="#dbf0c4"/>
    <path d="M19 126L14 121M20 126L23 119M278 141L273 135M279 141L282 134M286 140L289 137" stroke="#80b483" strokeWidth="3"/>
  </g>
}

function Ball(){
  return <g>
    <circle cx="50" cy="50" r="39" fill="#ff936d" stroke="#bf533c" strokeWidth="3"/>
    <path d="M22 24Q61 27 76 78M11 53Q38 63 64 14" stroke="#fff1c0" strokeWidth="7"/>
    <path d="M59 86Q47 72 55 46" stroke="#d15b47" strokeWidth="3"/>
    <ellipse cx="31" cy="33" rx="7" ry="5" fill="#fff" opacity=".85"/>
  </g>
}

function Blocks(){
  return <g strokeWidth="3">
    <rect x="10" y="51" width="39" height="37" rx="5" fill="#7cb6f3" stroke="#356cb2"/>
    <rect x="51" y="51" width="39" height="37" rx="5" fill="#fbd365" stroke="#ac7129"/>
    <path d="M12 45L50 10L88 45Q89 48 85 48H15Q10 48 12 45Z" fill="#ff9676" stroke="#c46046"/>
    <path d="M18 61H39M60 61H81M43 30L50 23L68 38" stroke="#fff7d4" strokeWidth="4"/>
  </g>
}

const dishes=['大勺子','小勺子','大杯子','小杯子']
function Dish({kind}:{kind:number}){
  return <g transform={kind%2?'translate(21 32) scale(.58)':undefined}>
    {kind<2?<g transform="rotate(34 50 50)" stroke="#416f9c" strokeWidth="3">
      <path d="M44 41L42 88A8 8 0 0 0 58 88L56 41" fill="#77abc9"/>
      <ellipse cx="50" cy="25" rx="18" ry="22" fill="#b5ddf1"/>
      <path d="M39 27Q38 14 49 10M50 59V81" stroke="white" strokeWidth="4"/>
    </g>:<g stroke="#b27034" strokeWidth="3">
      <path d="M67 35C105 28 104 75 69 72V61Q91 59 85 48Q80 43 67 47Z" fill="#ffb963"/>
      <path d="M10 28H73L69 77Q68 86 41 86Q14 86 14 77Z" fill="#ffc76f"/>
      <ellipse cx="41.5" cy="28" rx="31.5" ry="8" fill="#fff4dc"/>
      <path d="M19 48Q43 55 65 48M20 60Q42 67 64 60" stroke="#fff7e5" strokeWidth="5"/>
    </g>}
  </g>
}

const orders=[[1,2,0,3],[2,1,3,0],[0,3,2,1],[3,0,1,2]]
function Listen(){
  const [round,change]=useState(0)
  const [pick,hold]=useState(-1)
  const [given,give]=useState(false)
  const want=orders[round][0]
  const done=given&&pick===want
  const table=orders[(round+1)%orders.length]
  const comment=pick<0?'听大人念完，点一样东西，再点小兔。':
    !given?'你拿起了'+dishes[pick]+'。点小兔递给它，也可以换一件。':
    done?'谢谢！我收到'+dishes[want]+'了。换你说，大人拿。':
    Math.floor(pick/2)===Math.floor(want/2)?'是'+dishes[want].slice(1)+'。再听一遍，我说的是大的还是小的？':
    '我拿到的是'+dishes[pick]+'。比画一下，我要的东西怎么用？'
  return <div className="yc-lab">
    <strong>听一听，递给小兔</strong>
    <div className="yc-say">
      <button type="button" className="yc-person" disabled={pick<0||given}
        aria-label={given?'小兔拿到了'+dishes[pick]:pick<0?'小兔正等着':'把'+dishes[pick]+'递给小兔'} onClick={()=>give(true)}>
        <Picture box="0 0 100 120">
          <FriendArt mood={done?'开心':given?'吃惊':'平静'}
            held={given&&<g transform="translate(19 52) scale(.62)"><Dish kind={pick}/></g>}/>
        </Picture>
      </button>
      <span className="yc-bubble">请把<b>{dishes[want]}</b>给我。</span>
    </div>
    <div className="yc-row yc-table" role="group" aria-label="桌上的餐具">
      {table.map(i=><button type="button" key={i} aria-label={dishes[i]} aria-pressed={i===pick} disabled={done}
        onClick={()=>{hold(i);give(false)}} className={given&&pick===i?'yc-away':''}>
        <Picture><Dish kind={i}/></Picture>
      </button>)}
    </div>
    <Reply done={done} action={<button className="yc-action" type="button" onClick={()=>{change((round+1)%orders.length);hold(-1);give(false)}}>
      <Shuffle size={16} aria-hidden="true"/>换个口令</button>}>{comment}</Reply>
  </div>
}

function Snail({shell=false,leaf=false}:{shell?:boolean;leaf?:boolean}){
  return <g>
    {leaf&&<g stroke="#368559" strokeWidth="3">
      <path d="M3 85Q49 44 96 74Q67 109 3 85Z" fill="#73c387"/>
      <path d="M5 90L85 78M60 81L72 69M44 84L57 92" stroke="#377355" strokeWidth="2.5"/>
    </g>}
    <g transform={shell?'translate(-12 -9) scale(1.2)':'translate(5 8) scale(.9)'}>
      <path d="M13 79Q45 71 57 60Q65 54 65 46Q65 30 79 35Q96 39 87 56Q80 83 57 84H19Q9 84 13 79Z"
        fill="#ffd986" stroke="#a66938" strokeWidth="3"/>
      <path d="M71 35L67 23M81 35L87 23" stroke="#835439" strokeWidth="3"/>
      {[67,87].map(x=><circle key={x} cx={x} cy="21" r="4.5" fill="#654139"/>)}
      <path d="M74 45Q78 51 82 45" stroke="#664537" strokeWidth="2.8"/>
      <circle cx="38" cy="48" r="27" fill="#f59b70" stroke="#ae5340" strokeWidth="3"/>
      {shell&&<path d="M59 55C59 30 29 24 22 43S44 70 46 51Q47 43 36 45" stroke="#9c463c" strokeWidth="6"/>}
      <path d="M20 37Q24 30 32 28" stroke="#ffdeac" strokeWidth="4"/>
    </g>
  </g>
}

const questions=[
  ['问住处','你在哪儿看见它的？','在一片绿叶上。'],
  ['问外壳','它的壳上有什么花纹？','有一圈圈的花纹。'],
]
function Turn(){
  const [asked,ask]=useState(-1)
  const [heard,hear]=useState<number[]>([])
  const [swap,exchange]=useState(false)
  const [child,adult]=swap?friends:[...friends].reverse()
  const waiting=asked>=0
  const done=heard.length===2
  const last=heard.at(-1)
  const speech=waiting?child+'问“'+questions[asked][1]+'”':adult+'说“'+(last===undefined?'我看见一只小蜗牛。':questions[last][2])+'”'
  return <div className="yc-lab">
    <strong>拿着小花，轮流说话</strong>
    <div className="yc-talk">
      <span className="yc-bubble">{speech}</span>
      <div className="yc-pals">
        {[child,adult].map((name,i)=><button type="button" key={name}
          onClick={()=>{hear([...heard,asked]);ask(-1)}} disabled={!waiting||i===0}
          aria-label={waiting&&i===1?'把花递给'+adult+'，听它回答':name+(waiting===(i===0)?'拿着花':'在听')}>
          <Picture box="0 0 100 120"><FriendArt who={name} mood={waiting===(i===0)?'开心':'平静'}
            held={waiting===(i===0)&&<g transform="translate(50 88) scale(.46)"><Petal/></g>}/></Picture>
        </button>)}
        <span className="yc-snail"><Picture><Snail shell={heard.includes(1)} leaf={heard.includes(0)}/></Picture></span>
      </div>
    </div>
    <div role="group" className="yc-row yc-questions" aria-label={child+'想问什么'}>
      {questions.map(([label,line],i)=><button type="button" key={label} aria-pressed={asked===i} disabled={heard.includes(i)}
        aria-label={heard.includes(i)?label+'，已经问过':line} onClick={()=>ask(i)}>
        <Picture>{i?<Snail shell/>:<Snail leaf/>}</Picture><span>{label}{heard.includes(i)&&<Check size={14} aria-hidden="true"/>}</span>
      </button>)}
    </div>
    <Reply done={done} action={done&&<button type="button" className="yc-action" onClick={()=>{hear([]);exchange(!swap)}}>交换角色</button>}>
      {waiting?'大人演'+adult+'。你问完，点'+adult+'把花递给它。':done?'叶子、花纹都问到了。试问“它后来爬去哪儿啦？”':
        heard.length?'等'+adult+'说完，再拿花问一件新鲜事。':'大人念'+adult+'的话。你演'+child+'，点一张图，接着问。'}
    </Reply>
  </div>
}
function ToyBox({open=false,mark,inside}:{open?:boolean;mark?:ReactNode;inside?:ReactNode}){
  return <g stroke="#40827c" strokeWidth="2.5">
    <rect x="10" y="48" width="80" height="41" rx="5" fill="#4a8c88"/>
    {open&&<g stroke="none" transform="translate(17 -3) scale(.66)">{inside}</g>}
    <path d="M5 54H95L90 91Q89 96 82 96H18Q11 96 10 91Z" fill="#9cddcf"/>
    {mark&&<g>
      <rect x="31" y="56" width="38" height="36" rx="6" fill="#ffffef" stroke="#5b9c91" strokeWidth="1.6"/>
      <g transform="translate(32 56) scale(.36)" stroke="none">{mark}</g>
    </g>}
    {!mark&&<path d="M37 69H63" stroke="#448d82" strokeWidth="6"/>}
    {!open&&<g>
      <path d="M4 47L14 36Q16 34 20 34H80Q84 34 86 36L96 47" fill="#e5fff4"/>
      <rect x="3" y="45" width="94" height="12" rx="4" fill="#7fcabd"/>
    </g>}
  </g>
}

const friends:Friend[]=['小熊','小兔']
function Request(){
  const [round,change]=useState(0)
  const [who,call]=useState<Friend|null>(null)
  const [point,show]=useState(false)
  const [act,doIt]=useState(-1)
  const ready=who!==null&&point
  const done=act===round
  const lid=act===0
  const taken=act===1
  function next(){change(1-round);call(null);show(false);doIt(-1)}
  return <div className="yc-lab">
    <strong>{round?'我要清空桌子，铺画纸。':'我想拿出盒里的积木。'}</strong>
    <div className="yc-help">
      {friends.map(name=><button type="button" key={name} aria-pressed={name===who} onClick={()=>{call(name);doIt(-1)}}>
        <Picture box="0 0 100 120"><FriendArt who={name} mood={who===name?'开心':'平静'}
          held={taken&&who===name&&<g transform="translate(13 37) scale(.74)"><ToyBox/></g>}/></Picture>
        叫{name}
      </button>)}
      <button type="button" className="yc-box" aria-pressed={point} onClick={()=>{show(true);doIt(-1)}}>
        <Picture>
          <path d="M2 92H98" stroke="#946342" strokeWidth="8"/>
          {taken?<path d="M15 90L26 78H80L95 90Z" fill="#fffcf2" stroke="#bd9b72" strokeWidth="2"/>:
            <g transform="translate(3 -1) scale(.94)"><ToyBox open={lid} inside={<Blocks/>}/></g>}
        </Picture>
        {taken?'拿回来':'指盒子'}
      </button>
    </div>
    <div className="yc-strip">{who||'____'}，请帮我{act<0?'____':lid?'打开':'拿走'}{point?'这个盒子':'这件东西'}。</div>
    <div className="yc-row">
      <button type="button" className="yc-action" disabled={!ready} aria-pressed={lid} onClick={()=>doIt(0)}>
        <ArrowUp size={18} aria-hidden="true"/>打开盖子
      </button>
      <button type="button" className="yc-action" disabled={!ready} aria-pressed={taken} onClick={()=>doIt(1)}>
        <ArrowRight size={18} aria-hidden="true"/>拿走盒子
      </button>
    </div>
    <Reply done={done} action={<button type="button" className="yc-action" onClick={next}>换件事</button>}>
      {!who?'先叫一位帮手。大人可以应一声“我在呢！”':!point?who+'来了。指给它看，你要它帮忙动什么？':
        act<0?'还差一个动作。点一下，让帮手照你的话做。':
        done?(lid?'盖子打开，积木露出来了。':'盒子搬开，可以铺画纸了。')+'叫着帮手的名字道声谢吧。':
        lid?'盖子开了，盒子还在桌上。能换个动作吗？':'盒子跟着帮手走了。要拿里面的积木，盖子该怎样？'}
    </Reply>
  </div>
}

const moods:Mood[]=['开心','吃惊','难过','生气']
function Feeling(){
  const [fallen,tip]=useState(false)
  const [mood,choose]=useState<Mood>('平静')
  const reason=fallen?'我搭的桥倒了':'我把桥搭好了'
  return <div className="yc-lab">
    <strong>小兔搭桥，心情会怎样？</strong>
    <button type="button" className="yc-picture yc-bridge" onClick={()=>{tip(!fallen);choose('平静')}}
      aria-label={fallen?'点这里重新搭好积木桥':'点这里让积木桥倒下'}>
      <Picture box="0 0 320 160">
        <Meadow/>
        <g transform="translate(21 13) scale(1.06)"><FriendArt mood={mood}/></g>
        <ellipse cx="218" cy="136" rx="87" ry="9" fill="#97c28c" opacity=".6"/>
        <g strokeWidth="2.5">
          <g className="yc-post" style={{transform:fallen?'translate(-14px,11px) rotate(-38deg)':'none'}}>
            <rect x="155" y="81" width="32" height="54" rx="4" fill="#77bdf5" stroke="#4077ae"/>
            <path d="M161 88V126" stroke="#c9e5ff" strokeWidth="4"/>
          </g>
          <g className="yc-post" style={{transform:fallen?'translate(24px,1px) rotate(54deg)':'none'}}>
            <rect x="246" y="81" width="32" height="54" rx="4" fill="#77bdf5" stroke="#4077ae"/>
            <path d="M252 88V126" stroke="#c9e5ff" strokeWidth="4"/>
          </g>
          <g className="yc-post" style={{transform:fallen?'translate(-3px,52px) rotate(13deg)':'none'}}>
            <rect x="144" y="61" width="146" height="20" rx="5" fill="#ffb960" stroke="#a36b31"/>
            <path d="M153 67H268" stroke="#ffdf93" strokeWidth="4"/>
          </g>
          <g className="yc-post" style={{transform:fallen?'translate(-15px,50px) rotate(-24deg)':'none'}}>
            <rect x="194" y="34" width="45" height="27" rx="4" fill="#f88775" stroke="#b25347"/>
            <path d="M201 41H224" stroke="#ffd4ad" strokeWidth="4"/>
          </g>
        </g>
        {fallen&&<path d="M205 52L194 39M220 45L222 29M235 52L246 43" stroke="#b6682c" strokeWidth="4"/>}
      </Picture>
      <span>{fallen?'再搭起来':'轻轻推倒'}</span>
    </button>
    <div className="yc-row yc-faces" role="group" aria-label="替小兔挑一种心情">
      {moods.map(m=><button key={m} type="button" aria-pressed={mood===m} onClick={()=>choose(m)}>
        <Picture box="8 10 84 77"><FriendArt mood={m}/></Picture>{m}
      </button>)}
    </div>
    <Reply>{mood==='平静'?'点一张脸，替小兔说“'+reason+'，我有点……”':
      '“'+reason+'，我有点'+mood+'。” 你怎么会这样想？也可以换张脸，再讲一遍。'}</Reply>
  </div>
}

const pieces:Wear[]=['帽子','围巾','小花']
const instructions=[[1,0],[0,2],[2,1],[0,1]]
const dressing=['戴上帽子','围上围巾','别上小花']
function Sequence(){
  const [round,change]=useState(0)
  const [order,put]=useState<number[]>([])
  const [first,next]=instructions[round]
  const done=order[0]===first&&order[1]===next
  const miss=order.findIndex((v,i)=>v!==instructions[round][i])
  const note=!order.length?'大人把口令念完，再点两样东西给小熊穿戴。':
    done?'小熊穿戴好了！换你发口令，大人照着做。':
    miss===0?'刚才先'+dressing[order[0]]+'了。点“取下”往回倒，再听“先”后面的话。':
    miss===1?'第一步对上了。取下最后一样，听听“再”后面是哪样？':
    '已经'+dressing[first]+'了。接着呢？'
  return <div className="yc-lab">
    <strong>先{dressing[first]}，再{dressing[next]}</strong>
    <div className="yc-say">
      <span className="yc-person"><Picture box="0 0 100 120">
        <FriendArt who="小熊" mood={done?'开心':'平静'} wear={order.map(i=>pieces[i])}/>
      </Picture></span>
      <div className="yc-steps" aria-label="刚才的动作顺序">
        {[0,1].map(i=><span key={i}>{i?'再':'先'}
          {order[i]!==undefined?<Picture><Outfit kind={pieces[order[i]]}/></Picture>:<b>？</b>}
        </span>)}
      </div>
    </div>
    <div className="yc-row yc-wardrobe" role="group" aria-label="给小熊穿戴">
      {pieces.map((v,i)=><button type="button" key={v} disabled={order.length===2||order.includes(i)}
        aria-pressed={order.includes(i)} onClick={()=>put([...order,i])}>
        <Picture><Outfit kind={v}/></Picture>{v}
      </button>)}
    </div>
    <Reply done={done} action={<div className="yc-row">
      <button type="button" className="yc-action" disabled={!order.length} onClick={()=>put(order.slice(0,-1))}>
        <Undo2 size={15} aria-hidden="true"/>取下
      </button>
      <button type="button" className="yc-action" onClick={()=>{change((round+1)%instructions.length);put([])}}>换个口令</button>
    </div>}>{note}</Reply>
  </div>
}
function Kite(){
  return <g stroke="#93543c" strokeWidth="3">
    <path d="M48 70Q32 85 56 93" stroke="#b76742"/>
    <path d="M40 82L31 74L29 88ZM43 84L57 87L54 74Z" fill="#f39677"/>
    <path d="M48 4L80 30L48 72L16 30Z" fill="#ffae66"/>
    <path d="M48 4V30H16ZM48 72V30H80Z" fill="#e56850"/>
    <path d="M48 4V72M17 30H80" stroke="#ffedaf" strokeWidth="2.5"/>
  </g>
}

function Can(){
  return <g stroke="#3d71ad" strokeWidth="3">
    <path d="M28 35C-1 18 -7 69 27 61" fill="none" strokeWidth="8"/>
    <path d="M39 51L85 16L93 28L51 72Z" fill="#7eb9fa"/>
    <path d="M72 10L97 35L83 37L70 24Z" fill="#3e7acf"/>
    <rect x="20" y="31" width="47" height="52" rx="6" fill="#86bcfa"/>
    <ellipse cx="43.5" cy="30" rx="25" ry="6" fill="#3d71ad"/>
    <path d="M29 44V71" stroke="#d7ecff" strokeWidth="5"/>
    <circle cx="49" cy="57" r="8" fill="#ffe394"/>
  </g>
}

const scenes=[
  ['小兔','蓝水壶','小兔提起水壶，给花浇水。'],
  ['小熊','红风筝','小熊拉着线放风筝。'],
]
function Scene(){
  const [who,choose]=useState(-1)
  const [seen,find]=useState<number[]>([])
  const [match,connect]=useState(-1)
  const right=who>=0&&match===who
  const done=seen.length===2
  function pair(actor:number,item:number){
    if(actor>=0&&item===actor&&!seen.includes(actor))find([...seen,actor])
    choose(actor)
    connect(item)
  }
  return <div className="yc-lab">
    <strong>点点谁在忙，再找它用的东西</strong>
    <div className="yc-picture yc-field">
      <Picture box="0 0 320 160">
        <Meadow/>
        <g transform="translate(3 24) scale(.93)"><FriendArt mood={seen.includes(0)?'开心':'平静'}/></g>
        <g transform="translate(228 24) scale(.93)"><FriendArt who="小熊" mood={seen.includes(1)?'开心':'平静'}/></g>
        <path d="M141 142Q139 134 143 119M140 137Q130 126 126 132Q129 139 140 137M141 132Q152 120 156 127Q153 133 141 132"
          stroke="#438760" fill="#7cba6c" strokeWidth="2.5"/>
        <g transform="translate(144 116) scale(.32)"><Petal/></g>
        <g transform="translate(108 87) rotate(42) scale(.64) translate(-50 -50)"><Can/></g>
        {[0,1,2].map(i=><path key={i} className={seen.includes(0)?'yc-drops':''}
          d={'M'+(140+i*7)+' '+(90+i*2)+'l2 5'} stroke="#3c86ca" strokeWidth="3" style={{animationDelay:(i*.13)+'s'}}/>)}
        <path d={seen.includes(1)?'M253 111Q205 89 192 29':'M253 111Q216 100 191 43'} stroke="#735443" strokeWidth="1.8"/>
        <g className="yc-flying" style={{transform:seen.includes(1)?'translateY(-11px)':'none'}}>
          <g transform="translate(151 11) scale(.83)"><Kite/></g>
        </g>
      </Picture>
      {scenes.map(([name],i)=><button key={name} type="button" className={'yc-spot yc-actor-'+i}
        aria-pressed={who===i} aria-label={'看'+name} onClick={()=>pair(i,who<0?match:-1)}/>)}
      {scenes.map(([,prop],i)=><button key={prop} type="button"
        className={'yc-spot yc-thing-'+i+(right?' yc-connected':'')} aria-label={prop}
        aria-pressed={match===i} onClick={()=>pair(who,i)}/>)}
    </div>
    <div className="yc-strip">{right?scenes[who][2]:who<0?'谁在做什么？':scenes[who][0]+'在……'}</div>
    <Reply done={right&&done}>
      {who<0?(match>=0?'找到了'+scenes[match][1]+'。顺着它找一找谁正在用它。':'大人先示范指一指小动物。轮到你啦。'):
        match<0?'看看'+scenes[who][0]+'的爪子，点点它在用什么。':
        !right?'沿着'+scenes[match][1]+'找找看，另一位朋友在用它呢。':
        done?'两件事都找到了。大人闭眼听，你把整幅画讲给他听。':
        '学学这个动作，再讲讲另一位朋友在做什么。'}
    </Reply>
  </div>
}

function Frog(){
  return <g stroke="#387b56" strokeWidth="3">
    <ellipse cx="50" cy="68" rx="34" ry="21" fill="#7bc179"/>
    <ellipse cx="50" cy="70" rx="20" ry="17" fill="#e3ed99" stroke="none"/>
    <path d="M31 88Q15 68 7 84L13 91H36M69 88Q85 68 93 84L87 91H64" fill="#70b971"/>
    <path d="M12 48Q8 12 32 14Q43 13 50 22Q61 10 76 16Q93 19 88 48Q84 65 50 65Q16 65 12 48Z" fill="#91d47d"/>
    {[29,71].map(x=><g key={x}><circle cx={x} cy="32" r="10" fill="#fff" stroke="none"/><circle cx={x} cy="32" r="5" fill="#2b513a" stroke="none"/></g>)}
    <path d="M39 47Q50 56 61 47"/>
  </g>
}

function Predict(){
  const [east,blow]=useState(true)
  const [guess,land]=useState(-1)
  const [opened,flip]=useState(false)
  const [flag,point]=useState(false)
  const target=east?1:0
  const places=['小青蛙','红花']
  const place=opened?target:guess
  function wind(){blow(!east);land(-1);flip(false);point(false)}
  return <div className="yc-lab">
    <strong>一阵风吹来，纸船要去哪儿？</strong>
    <div className="yc-picture yc-pond">
      <Picture box="0 0 320 160">
        <Meadow/>
        <path d="M0 104Q69 91 159 103Q224 110 320 96V160H0Z" fill="#80c8ee"/>
        <path d="M25 138Q44 143 65 139M241 145Q259 141 283 143M121 149Q138 143 153 148" stroke="#ccf4ff" strokeWidth="3"/>
        <path d="M156 15V95M149 94H165" stroke="#a2693f" strokeWidth="5"/>
        <g transform={east?'translate(156 0)':'translate(156 0) scale(-1 1)'}>
          <path d="M0 17Q17 12 31 18T61 17L48 33L60 48Q42 54 29 47T0 48Z" fill="#ff9074" stroke="#b15241" strokeWidth="2"/>
          <path d="M12 26Q34 25 41 34L37 40Q21 33 12 35Z" fill="#ffe694"/>
          {flag&&<path d="M-65 29H-18Q-5 28 -13 20M-84 44H-29Q-16 45 -23 52" stroke="#4588b8" strokeWidth="3.5"/>}
        </g>
        <ellipse cx="43" cy="101" rx="39" ry="10" fill="#549d65"/>
        <g transform="translate(6 31) scale(.76)"><Frog/></g>
        <path d="M279 99L276 77M276 89Q248 69 247 86Q261 96 276 89M277 91Q298 69 305 85Q294 95 277 91"
          fill="#61ab62" stroke="#3c7d52" strokeWidth="3"/>
        <g transform="translate(276 56) scale(.65)"><Petal/></g>
        <g className="yc-boat" style={{transform:'translateX('+(opened?(east?96:-96):0)+'px)'}}>
          <path d="M126 119L153 91L170 105L190 118Z" fill="#fff5c8" stroke="#956939" strokeWidth="2"/>
          <path d="M114 109L155 120L202 109L181 134H136Z" fill="#fffdf2" stroke="#ac774a" strokeWidth="2"/>
          <path d="M155 120L136 134M156 120L181 134" stroke="#cf9c6a" strokeWidth="1.5"/>
        </g>
      </Picture>
      <button type="button" aria-label="指一指小旗，看风向" className="yc-spot yc-flag" aria-pressed={flag}
        disabled={opened} onClick={()=>point(true)}/>
      {places.map((v,i)=><button type="button" key={v} className={'yc-spot yc-shore-'+i}
        aria-label={'我猜纸船会到'+v+'旁边'} aria-pressed={place===i} disabled={opened} onClick={()=>land(i)}/>)}
    </div>
    <div className="yc-row">
      <button type="button" className="yc-action" onClick={wind}><Shuffle size={15} aria-hidden="true"/>换风向</button>
      <button type="button" className="yc-action" onClick={()=>flip(!opened)} disabled={guess<0||!flag}>{opened?'翻回去':'翻开下一页'}</button>
    </div>
    <Reply>
      {opened?'故事里，风把船送到'+places[target]+'旁。'+(target===guess?'你从哪儿看出风往那边吹？':'你猜到了'+places[guess]+'旁。怎样吹，故事就会像你猜的那样？'):
        !flag?'请大人念“风轻轻地吹，小船摇呀摇”。点一下面前的小旗。':
        guess<0?'小旗朝'+places[target]+'那边飘。你来猜，点青蛙或红花。':
        '“我看到……所以猜船会到'+places[guess]+'旁。” 说说理由，再翻页。'}
    </Reply>
  </div>
}
const story=['小熊捡起皮球','小熊抱着皮球过桥','小熊把皮球还给小兔']
const shuffled=[[2,0,1],[1,2,0],[2,1,0]]
function StoryPage({page}:{page:number}){
  const bear=<FriendArt who="小熊" mood={page===2?'开心':'平静'}
    held={page===1&&<g transform="translate(18 50) scale(.64)"><Ball/></g>}/>
  return <Picture box="0 0 180 140">
    <circle cx="152" cy="23" r="13" fill="#ffdb78"/>
    <path d="M0 77Q43 49 95 73T180 63V140H0Z" fill="#b8dda2"/>
    <path d="M0 110Q54 92 105 103T180 101V140H0Z" fill="#d9ebaa"/>
    {page===0&&<g>
      <g transform="translate(45 -6) rotate(18 50 110)">{bear}</g>
      <g transform="translate(93 69) scale(.68)"><Ball/></g>
      <path d="M137 69L142 58M149 78L162 70" stroke="#c17b35" strokeWidth="4"/>
    </g>}
    {page===1&&<g>
      <path d="M0 109Q90 97 180 109V140H0Z" fill="#7ec6ec"/>
      <path d="M28 128H50M124 124H151" stroke="#e9faff" strokeWidth="3"/>
      <path d="M7 115Q90 76 173 115L163 123Q90 90 17 123Z" fill="#e6a66c" stroke="#966138" strokeWidth="3"/>
      <path d="M16 111V81M164 111V81M45 101V72M135 101V72M10 83Q90 52 170 83" stroke="#a66836" strokeWidth="6"/>
      <g transform="translate(52 4) scale(.77)">{bear}</g>
    </g>}
    {page===2&&<g>
      <g transform="translate(1 4) scale(.88)">{bear}</g>
      <g transform="translate(88 3) scale(.9)"><FriendArt mood="开心"/></g>
      <g transform="translate(60 51) scale(.6)"><Ball/></g>
      <path d="M84 38L90 44L98 35M89 44V56" stroke="#cb7344" strokeWidth="3"/>
    </g>}
  </Picture>
}

function Retell(){
  const [round,shuffle]=useState(0)
  const [order,arrange]=useState(shuffled[round])
  const [focus,select]=useState(-1)
  const [swapped,mark]=useState(false)
  const done=order.every((v,i)=>v===i)
  const active=focus<0?0:focus
  function swap(i:number){
    if(done||focus<0){select(i);return}
    if(i!==focus){
      const next=[...order]
      next[i]=order[focus]
      next[focus]=order[i]
      arrange(next)
      mark(true)
    }
    select(-1)
  }
  function next(){
    const index=(round+1)%shuffled.length
    shuffle(index);arrange(shuffled[index]);select(-1);mark(false)
  }
  return <div className="yc-lab">
    <strong>大人讲，孩子把三张画排好</strong>
    <span className="yc-voice">小熊捡起皮球，抱着球过桥，最后把球还给小兔。</span>
    <div className="yc-book">
      <div className="yc-large" role="img" aria-label={story[order[active]]}><StoryPage page={order[active]}/></div>
      <div className="yc-row yc-pages" role="group" aria-label="按先、接着、最后的顺序排图">
        {order.map((page,i)=><button key={i} type="button" aria-pressed={focus===i}
          onClick={()=>swap(i)} aria-label={['先，','接着，','最后，'][i]+story[page]}>
          <StoryPage page={page}/>{['先','接着','最后'][i]}
        </button>)}
      </div>
    </div>
    <Reply done={done} action={<button className="yc-action" type="button" onClick={next}><Shuffle size={15} aria-hidden="true"/>打乱图</button>}>
      {done?'故事接上了！点小图看大图，用你自己的话讲给我听。':
        focus>=0?'你拿起了“'+story[order[focus]]+'”。点另一张交换，也能点原图放下。':
        !swapped?'图排乱了。点一张，再点另一张，两张会换位置。':
        order[0]!==0?'小熊怎么拿到球的？把这件事放在最前面。':
        '小熊刚捡起球，还要经过哪里才能找到小兔？'}
    </Reply>
  </div>
}

const stamps=['皮球','积木','小花']
function Sign({kind}:{kind:number}){
  return kind===0?<Ball/>:kind===1?<Blocks/>:<g transform="translate(50 50)"><Petal/></g>
}
function SymbolBoxes(){
  const [labels,stick]=useState([-1,-1])
  const [stamp,pick]=useState(-1)
  const [closed,close]=useState(false)
  const [opened,look]=useState(-1)
  const [want,ask]=useState(1)
  const marked=labels.every(i=>i>=0)
  const accurate=labels.every((value,i)=>value===i)
  const done=closed&&accurate&&opened===want
  const order=closed?[1,0]:[0,1]
  function touch(i:number){
    if(closed){look(i);return}
    if(stamp>=0){stick(labels.map((v,index)=>index===i?stamp:v));pick(-1)}
  }
  function test(){
    if(done){ask(1-want);stick([-1,-1])}
    close(!closed);pick(-1);look(-1)
  }
  const instruction=!closed?stamp>=0?'选好'+stamps[stamp]+'图了。点盒子贴上，盖住旧图就能改。':
    marked?'把盒子盖上，换个位置。请大人扮小兔，只看图案找东西。':'挑一枚图章，再点盒子，给两盒都做个记号。':
    opened<0?'小兔想找'+stamps[want]+'。只看盒上的图，点一盒试试。':
    labels[0]===labels[1]?'两盒都贴着'+stamps[labels[0]]+'，小兔分不清。试试两种不同的记号。':
    labels[opened]!==opened?'图上是'+stamps[labels[opened]]+'，打开却是'+stamps[opened]+'。怎样改图才能让朋友一看就懂？':
    !accurate?'这一盒图和东西一样。另一盒画的也和里面一样吗？':
    done?'看见'+stamps[want]+'图，打开就是'+stamps[want]+'！画在纸上，大人能认出来吗？':
    '这一盒是'+stamps[opened]+'。小兔想找'+stamps[want]+'，再看看另一张图。'
  return <div className="yc-lab">
    <strong>{closed?'盒子换了位置，找找'+stamps[want]:'给玩具盒做记号'}</strong>
    <div className="yc-boxes" role="group" aria-label={closed?'看标记找玩具':'点盒子贴图'}>
      {order.map(i=>{
        const visible=!closed||opened===i
        const label=labels[i]<0?'还没贴图':'贴着'+stamps[labels[i]]+'图'
        return <button key={i} type="button" disabled={!closed&&stamp<0}
          aria-label={(visible?'装着'+stamps[i]:'盖好的盒子')+'，'+label}
          onClick={()=>touch(i)}>
          <Picture><ToyBox open={visible} mark={labels[i]>=0?<Sign kind={labels[i]}/>:null} inside={<Sign kind={i}/>}/></Picture>
        </button>
      })}
    </div>
    <div className="yc-row yc-stamps" role="group" aria-label="小图章">
      {stamps.map((name,i)=><button key={name} type="button" disabled={closed} aria-pressed={!closed&&stamp===i}
        aria-label={name+'图章'} onClick={()=>pick(stamp===i?-1:i)}><Picture><Sign kind={i}/></Picture></button>)}
    </div>
    <Reply done={done} action={<button type="button" className="yc-action" disabled={!marked} onClick={test}>
      {closed?done?'换个玩具':'打开改图':'盖好换位'}</button>}>{instruction}</Reply>
  </div>
}

export const activities={
  'language-listen':Listen,
  'language-turn':Turn,
  'language-request':Request,
  'language-feeling':Feeling,
  'language-sequence':Sequence,
  'language-scene':Scene,
  'language-predict':Predict,
  'language-retell':Retell,
  'language-symbol':SymbolBoxes,
}
