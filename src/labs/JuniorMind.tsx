import {useState, type ReactNode, type ComponentType} from 'react'
import {ArrowLeftRight, Check, CircleHelp, Eye, EyeOff, MessageCircle, Minus, Plus, RotateCw, Shuffle} from 'lucide-react'
import './juniorMind.css'

type RoundProps={index:number}
function Lesson({name,count,swap,Game}:{name:string;count:number;swap:string;Game:ComponentType<RoundProps>}){
  const [index,setIndex]=useState(0)
  return <div className="jm-root">
    <div className="jm-head">
      <strong>{name}</strong>
      <button type="button" onClick={()=>setIndex((index+1)%count)}><Shuffle size={16} aria-hidden="true"/>{swap}</button>
    </div>
    <Game key={index} index={index}/>
  </div>
}
function Tip({done=false,children}:{done?:boolean;children:ReactNode}){
  return <div className={'jm-status'+(done?' jm-good':'')} role="status" aria-atomic="true">
    {done?<Check size={18} aria-hidden="true"/>:<CircleHelp size={18} aria-hidden="true"/>}
    <span>{children}</span>
  </div>
}
function Counter({value,onChange,max,min=0,label,unit}:{value:number;onChange:(value:number)=>void;max:number;min?:number;label:string;unit:string}){
  return <div className="jm-stepper" role="group" aria-label={label}>
    <button type="button" onClick={()=>onChange(value-1)} disabled={value<=min} aria-label={label+'减少'}><Minus size={18}/></button>
    <b>{value} {unit}</b>
    <button type="button" onClick={()=>onChange(value+1)} disabled={value>=max} aria-label={label+'增加'}><Plus size={18}/></button>
  </div>
}
function Mark(){return <span className="jm-mark"><Check size={14} aria-hidden="true"/></span>}

function Fox({look=false,away=false}:{look?:boolean;away?:boolean}){
  return <svg className="jm-figure jm-fox" viewBox="0 0 120 120" aria-hidden="true" stroke="#81452e" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx="60" cy="110" rx="47" ry="7" fill="#376f74" stroke="none" opacity=".13"/>
    <path d="M73 98Q99 91 102 68Q122 75 112 93Q106 108 75 108Z" fill="#fa9855"/>
    <path d="M93 90L104 99M101 79L113 86" stroke="#a4523a" strokeWidth="7"/>
    <g fill="#eb8b49"><ellipse cx="43" cy="107" rx="12" ry="6"/><ellipse cx="77" cy="107" rx="12" ry="6"/></g>
    <path d="M40 67Q23 78 29 101Q60 109 91 101Q96 78 80 67Z" fill="#48b6aa"/>
    {!away&&<g>
      <path d="M46 71Q60 91 74 71" fill="none" stroke="#f1fff4" strokeWidth="5"/>
      <path d="M34 81Q14 96 39 98M86 81Q106 96 81 98" fill="#f8a15d"/>
    </g>}
    <g key={String(look)} className={look?'jm-glance':''} transform={look?'translate(4 -2) rotate(7 60 50)':undefined}>
      <path d="M23 47Q12 26 23 9Q36 10 45 26Q60 21 75 26Q84 10 97 9Q108 26 97 47Q116 76 60 79Q4 76 23 47Z" fill="#f9a35d"/>
      {!away&&<>
        <path d="M25 33Q22 25 26 18Q34 19 38 29ZM95 33Q98 25 94 18Q86 19 82 29Z" fill="#cf6642" stroke="none"/>
        <path d="M19 54Q37 49 60 64Q83 49 101 54C101 87 19 87 19 54Z" fill="#ffefcf" stroke="none"/>
        <g transform={look?'translate(7 -2)':undefined} fill="#4c3830" stroke="none">
          {[43,77].map(x=><g key={x}>
            <ellipse cx={x} cy="46" rx="10" ry="9" fill="#fffdf7"/>
            <ellipse cx={x+(look?5:0)} cy={look?44:46} rx="4.2" ry="5.4"/>
            <circle cx={x+(look?4:-1)} cy={look?42:44} r="1.45" fill="white"/>
          </g>)}
          <path d="M54 56Q60 53 66 56Q60 66 54 56Z"/>
          <path d="M54 64Q60 70 66 64" fill="none" stroke="#5c392e"/>
        </g>
        <path d="M30 58H36M82 58H88" stroke="#f2907b" strokeWidth="5"/>
      </>}
      {away&&<path d="M49 29L52 40M60 26V37M71 29L68 40" fill="none" stroke="#bd652e" strokeWidth="5"/>}
    </g>
  </svg>
}
type ObjectName='风筝'|'纸船'|'星星'|'苹果'|'水杯'|'皮球'|'画笔'|'图书'|'窗外'|'时钟'|'图书角'|'操场'|'画室'
function IconBody({item}:{item:ObjectName}){
  switch(item){
    case '风筝':return <g stroke="#a14a38">
      <path d="M42 74C43 97 75 68 80 93" fill="none"/>
      <path d="M44 6L82 34L42 77L10 30Z" fill="#fd8667"/>
      <path d="M44 6L42 77L10 30Z" fill="#ffe185"/>
      <path d="M10 30L82 34M54 84L45 92V75Z" fill="#ec6a5b"/>
    </g>
    case '纸船':return <g stroke="#3a649c">
      <path d="M16 62L49 15L75 57Z" fill="white"/>
      <path d="M49 15L49 65L79 60Z" fill="#c3dbff"/>
      <path d="M5 40L50 58L95 40L73 78H27Z" fill="#729cef"/>
      <path d="M10 85Q20 80 30 85T50 85T70 85T90 85" stroke="#36a8b7" fill="none"/>
    </g>
    case '星星':return <g stroke="#b57519">
      <path d="M50 6L64 33L94 38L72 59L77 90L50 75L23 90L28 59L6 38L36 33Z" fill="#ffd85a"/>
      <path d="M40 47V51M60 47V51M44 60Q50 66 56 60" stroke="#835326" fill="none" strokeWidth="4"/>
    </g>
    case '苹果':return <g stroke="#ad4135">
      <path d="M50 31Q8 12 12 53C14 78 33 99 50 87C67 99 86 78 88 53Q92 12 50 31Z" fill="#f26c56"/>
      <path d="M51 36Q51 14 39 9" stroke="#83512e" strokeWidth="5" fill="none"/>
      <path d="M51 23Q54 4 77 11Q71 30 51 23Z" fill="#59b46c" stroke="#2c805b"/>
      <path d="M28 44Q24 48 25 56" stroke="#ffc7ae" strokeWidth="7" fill="none"/>
    </g>
    case '水杯':return <g stroke="#2f69a4">
      <path d="M66 29Q99 26 93 51Q88 73 66 66" strokeWidth="8" fill="none"/>
      <path d="M12 22L21 81Q43 93 65 81L75 22Z" fill="#72bfed"/>
      <ellipse cx="43.5" cy="22" rx="31.5" ry="9.5" fill="#d9f4ff"/>
      <path d="M24 41L27 63" stroke="#d7f1fc" strokeWidth="6"/>
    </g>
    case '皮球':return <g stroke="#a7472b">
      <circle cx="50" cy="50" r="40" fill="#ff9963"/>
      <path d="M12 39Q63 17 84 68M41 12Q26 48 61 88" fill="none" stroke="#fff3cb" strokeWidth="8"/>
    </g>
    case '画笔':return <g transform="rotate(39 50 50)" stroke="#70432f">
      <rect x="43" y="33" width="14" height="62" rx="7" fill="#fabf53"/>
      <path d="M42 40Q22 26 55 4Q54 16 62 23Q67 35 57 40Z" fill="#7054a3"/>
      <path d="M43 34Q39 26 53 17" stroke="#b3a1eb" fill="none"/>
      <rect x="41" y="39" width="18" height="12" rx="2" fill="#e0ecf6"/>
    </g>
    case '图书':return <g transform="rotate(-8 50 50)" stroke="#225e5b">
      <rect x="16" y="13" width="69" height="78" rx="7" fill="#effcfa"/>
      <path d="M19 85H83V71H26Q17 73 19 85Z" fill="#f9fcf7"/>
      <rect x="16" y="8" width="69" height="65" rx="6" fill="#4abba3"/>
      <path d="M29 9V73M40 28H70M40 39H58" stroke="#e7ffea" strokeWidth="5"/>
    </g>
    case '窗外':return <g stroke="#486392">
      <rect x="9" y="8" width="82" height="79" rx="6" fill="#b6defb"/>
      <circle cx="30" cy="29" r="12" stroke="#db952b" fill="#ffda6b"/>
      <path d="M12 68L32 55L59 72L80 56L89 62V84H12Z" fill="#70ba87" stroke="none"/>
      <path d="M50 9V86M10 46H90" strokeWidth="5"/>
      <rect x="4" y="85" width="92" height="8" rx="3" fill="#f4c68e" stroke="#9b6437"/>
    </g>
    case '时钟':return <g stroke="#315c97">
      <circle cx="50" cy="50" r="44" fill="#769fe1"/><circle cx="50" cy="50" r="37" fill="white"/>
      <path d="M50 20V25M80 50H75M50 80V75M20 50H25M50 30V50L66 61" fill="none" strokeWidth="5"/>
      <circle cx="50" cy="50" r="4" fill="#fd9764"/>
    </g>
    case '图书角':return <g stroke="#966236">
      <rect x="9" y="13" width="82" height="76" rx="4" fill="#ffdfaa"/>
      {[0,1].map(i=><g key={i} transform={'translate(0 '+(i*34)+')'}>
        <rect x="18" y="20" width="14" height="26" rx="2" fill="#f2886c"/>
        <rect x="32" y="24" width="12" height="22" rx="2" fill="#82bf8a"/>
        <rect x="48" y="20" width="11" height="26" rx="2" fill="#77abe2"/>
        <path d="M60 24L71 21L80 45H68Z" fill="#fbca69"/>
        <path d="M10 47H90" strokeWidth="4"/>
      </g>)}
    </g>
    case '操场':return <g>
      <rect x="5" y="23" width="90" height="60" rx="27" fill="#eb8666" stroke="#b55336"/>
      <rect x="13" y="31" width="74" height="44" rx="20" fill="none" stroke="white"/>
      <rect x="21" y="39" width="58" height="28" rx="13" fill="#69b98a" stroke="white"/>
      <path d="M50 39V67" stroke="white"/><circle cx="50" cy="53" r="8" stroke="white" fill="none"/>
    </g>
    case '画室':return <g stroke="#935936">
      <path d="M50 9L22 92M50 9L78 92" strokeWidth="7"/>
      <rect x="10" y="17" width="80" height="58" rx="4" fill="#fffcf0"/>
      <circle cx="66" cy="35" r="10" fill="#ffd673" stroke="none"/>
      <path d="M16 68L32 41L54 66L68 52L82 68Z" fill="#5db78a" stroke="none"/>
    </g>
  }
}
function Picture({item}:{item:ObjectName}){
  return <svg className="jm-figure" aria-hidden="true" viewBox="0 0 100 100" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><IconBody item={item}/></svg>
}

const scenes=[
  {subject:'窗外',guesses:['它在等朋友','它怕下雨','它在找风筝'],reply:'我想看看巢里的小鸟飞走了没有。'},
  {subject:'时钟',guesses:['它想吃午饭','它在等下课','它担心迟到'],reply:'我在看，还有多久轮到我讲故事。'},
] as const

function ObserveRound({index}:RoundProps){
  const {subject,guesses,reply}=scenes[index]
  const [views,look]=useState(0)
  const [idea,guess]=useState(-1)
  const [heard,ask]=useState(false)
  return <>
    <p className="jm-info">点小狸，让它看一眼{subject}。每点一次，记一次。</p>
    <div className="jm-scene jm-observe">
      <button type="button" aria-label={'让小狸看一眼'+subject} disabled={views>=5||heard}
        onClick={()=>look(views+1)}>
        <Fox key={views} look={views>0}/><b>看一眼</b>
      </button>
      <div className="jm-trace" aria-hidden="true">
        {views>0&&<span className="jm-sight"/>}
        {Array.from({length:5},(_,i)=><span key={i} className={i<views?'jm-seen':''}>{i<views?i+1:''}</span>)}
      </div>
      <div className="jm-observed"><Picture item={subject}/></div>
    </div>
    <div className="jm-record">
      <div><b><Eye size={17}/>看见</b><span>{views?'小狸看了 '+views+' 次'+subject+'。':'还没做动作。'}</span></div>
      <div><b><CircleHelp size={17}/>猜想</b><span>{idea<0?'可能……':'可能'+guesses[idea]+'。'}</span></div>
      <div><b><MessageCircle size={17}/>它说</b><span>{heard?reply:'还没问它。'}</span></div>
    </div>
    <div className="jm-actions">
      <button type="button" disabled={!views||heard} onClick={()=>guess((idea+1)%guesses.length)}>
        <RotateCw size={16}/>{idea<0?'猜猜原因':'换个猜想'}
      </button>
      <button type="button" className="jm-action" disabled={idea<0||heard} onClick={()=>ask(true)}>问问小狸</button>
    </div>
    <Tip done={heard}>{heard?'动作能数，想法要问。小狸的回答和你的猜想一样吗？':
      !views?'先做动作。你能在图里数到什么？':
      idea<0?'记录里有了次数。先想个原因，再点“猜猜原因”。':
      idea===0?'同一个动作还能怎么想？换个猜想，看看哪一行没变。':
      '次数没跟着猜想变。想知道小狸的理由，可以问问它。'}</Tip>
  </>
}
function Observe(){return <Lesson name="看见的和猜的" count={scenes.length} swap="换场景" Game={ObserveRound}/>}

const boxes=['星星盒','月亮盒']
function Chest({number,inside,open}:{number:number;inside:boolean;open:boolean}){
  const paint=number?'#6095df':'#f9b950'
  const edge=number?'#385b93':'#a86225'
  return <svg className="jm-figure" viewBox="0 0 116 110" aria-hidden="true" stroke={edge} strokeWidth="2.3" strokeLinejoin="round">
    <ellipse cx="58" cy="101" rx="54" ry="6" fill="#335783" stroke="none" opacity=".13"/>
    <path d="M13 47L18 96Q58 104 98 96L103 47Z" fill={paint}/>
    <g transform={open?'translate(-4 -13) rotate(-7 10 40)':undefined}>
      <rect x="6" y="36" width="104" height="20" rx="5" fill={number?'#a4cffb':'#ffdb8c'}/>
    </g>
    <g transform={inside?'translate(-11 10) scale(.87)':undefined}>
      {number?<path d="M58 60C34 61 34 93 58 93Q72 93 75 81Q52 85 58 60Z" fill="#ffeda4"/>:
        <path d="M58 59L64 69L77 72L68 80L70 92L58 86L46 92L48 80L39 72L52 69Z" fill="#fff6d9"/>}
    </g>
    {inside&&<g transform="translate(54 54) scale(.46)" strokeWidth="3" strokeLinecap="round">
      <circle cx="50" cy="50" r="48" fill="#fff" strokeDasharray="8 5"/>
      <IconBody item="皮球"/>
    </g>}
  </svg>
}

function BeliefRound({index}:RoundProps){
  const [ball,move]=useState(index)
  const [known,remember]=useState(index)
  const [away,leave]=useState(false)
  const [step,record]=useState(0)
  const [lastWatched,witness]=useState(true)
  const [guess,tryBox]=useState<number|null>(null)
  const matches=guess===known
  function transport(){
    const dest=1-ball
    move(dest)
    if(!away)remember(dest)
    witness(!away)
    record(step+1)
    tryBox(null)
  }
  return <>
    <p className="jm-info">小狸看见球放进{boxes[index]}。让它出门，再挪球。它会先找哪盒？</p>
    <div className="jm-belief jm-scene">
      <div className="jm-witness">
        <Fox away={away}/>
        <b>{away?'在门外':'在屋里'}</b>
      </div>
      {boxes.map((label,i)=><button type="button" key={label} disabled={!step} onClick={()=>tryBox(i)}
        aria-label={'猜小狸会先找'+label+(ball===i?'，球在这里':'，这里是空的')} aria-pressed={guess===i}>
        <Chest number={i} inside={ball===i} open={i===guess}/><b>{label}</b>
        {matches&&i===guess&&<Mark/>}
      </button>)}
    </div>
    <div className="jm-belief-strip">
      <span>你能看见球的位置。小狸看不透盒盖。</span>
      <span>{step?'上次挪球时，小狸'+(lastWatched?'看见了。':'没看见。'):'还没挪球。'}</span>
    </div>
    <div className="jm-actions">
      <button type="button" onClick={()=>{leave(!away);tryBox(null)}}>{away?<Eye size={17}/>:<EyeOff size={17}/>}{away?'请它回来':'请它出门'}</button>
      <button type="button" className="jm-action" onClick={transport}><ArrowLeftRight size={17}/>挪到另一盒</button>
    </div>
    <Tip done={matches}>{matches?
      '小狸最后看见球进了'+boxes[known]+'，多半先找这里。'+(known===ball?'这回它知道球的位置。试试让它出门再挪。':'你却知道球现在在'+boxes[ball]+'。'):
      guess!==null?known===ball?'再看上次换盒时，它也看到了吗？想想它最后看见球进了哪盒。':'这里是球现在的位置。小狸没看见上次换盒，它手里还有哪条线索？':
      !step?away?'小狸出门了。把球挪走，给它留一道谜题。':'小狸还看得见。你也可以先在它面前挪球。':
      '移好了。'+(away?'假如现在叫它回来，':'盒盖已合上，')+'点小狸最可能先找的盒子。'}</Tip>
  </>
}
function Belief(){return <Lesson name="换盒时，谁看见了？" count={2} swap="换起点" Game={BeliefRound}/>}

const searches: {seek:ObjectName;other:ObjectName;tiles:ObjectName[]}[]=[
  {seek:'星星',other:'风筝',tiles:['星星','纸船','风筝','星星','苹果','风筝','星星','水杯']},
  {seek:'纸船',other:'水杯',tiles:['风筝','水杯','纸船','星星','水杯','纸船','苹果','水杯']},
  {seek:'苹果',other:'纸船',tiles:['苹果','星星','苹果','皮球','画笔','苹果','纸船','星星']},
]

function FocusRound({index}:RoundProps){
  const {seek,other,tiles}=searches[index]
  const [picked,pick]=useState<number[]>([])
  const [miss,notice]=useState<ObjectName|null>(null)
  const [phase,go]=useState<'search'|'hidden'|'check'>('search')
  const [count,estimate]=useState(0)
  const found=picked.length===tiles.filter(v=>v===seek).length
  const answer=tiles.filter(v=>v===other).length
  const hidden=phase==='hidden'
  const checked=phase==='check'
  function touch(i:number){
    if(tiles[i]!==seek){notice(tiles[i]);return}
    notice(null)
    pick(picked.includes(i)?picked.filter(k=>k!==i):[...picked,i])
  }
  return <>
    <p className="jm-info">{hidden?'图已盖住。回想一下，刚才还有几张'+other+'？':checked?'现在只看圈起来的'+other+'。':<>先只找<b>{seek}</b>，每找到一张就点一下。已找 {picked.length} 张。</>}</p>
    <div className={'jm-grid'+(hidden?' jm-hidden':'')}>
      {tiles.map((tile,i)=><button type="button" key={i} disabled={phase!=='search'}
        className={checked&&tile===other?'jm-ring':''} onClick={()=>touch(i)}
        aria-label={'第'+(i+1)+'格，'+(hidden?'盖住了':tile)} aria-pressed={!hidden&&picked.includes(i)}>
        {hidden?<span>？</span>:<><Picture item={tile}/>{picked.includes(i)&&<Mark/>}</>}
      </button>)}
    </div>
    <div className="jm-actions">
      {phase==='search'?<button type="button" className="jm-action" disabled={!found} onClick={()=>go('hidden')}>盖住图卡</button>:
        hidden?<><Counter value={count} onChange={estimate} max={tiles.length} unit="张" label={other+'的张数'}/>
          <button type="button" className="jm-action" onClick={()=>go('check')}>揭开核对</button></>:
          <span className="jm-chip">你记得 {count} 张，图中有 {answer} 张{other}</span>}
    </div>
    <Tip done={checked}>{checked?
      (count===answer?'这次你还记得另一种图。':'专心找'+seek+'时，别的图可能没留意。')+'没留意到，不等于图里没有。':
      hidden?'先用加减号记下你想到的张数。想不起来也可以揭开，再单独找一遍。':
      found?'找齐了。点“盖住图卡”，试试还记得哪些细节。':
      miss?'这是'+miss+'。先找'+seek+'，看完一行再看下一行。':'不用赶时间。看完一格，再往旁边走一格。'}</Tip>
  </>
}
function Focus(){return <Lesson name="专心找一类图" count={searches.length} swap="换一组" Game={FocusRound}/>}

const mosaics=[[0,3,4,5,6],[1,3,4,5,7],[0,2,4,6,8],[0,1,2,4,7],[0,1,2,3,6],[1,3,5,7,8]]
const albums=[[2,1,0,4],[3,4,5,1],[2,0,3,1],[1,3,4,5]]
function Mini({tiles}:{tiles:number[]}){
  return <svg className="jm-figure" viewBox="0 0 96 96" aria-hidden="true">
    {Array.from({length:9},(_,i)=><rect key={i} x={32*(i%3)+1} y={32*Math.floor(i/3)+1} width="30" height="30" rx="5"
      fill={tiles.includes(i)?'#3160ce':'#e1eaf6'}/>)}
  </svg>
}
function RecallRound({index}:RoundProps){
  const original=mosaics[index]
  const [stage,go]=useState<'look'|'draw'|'find'>('look')
  const [sketch,paint]=useState<number[]>([])
  const [choice,recognize]=useState<number|null>(null)
  const good=choice===index
  const missing=original.filter(t=>!sketch.includes(t)).length
  const extra=sketch.filter(t=>!original.includes(t)).length
  const shown=stage==='look'
  const identifying=stage==='find'
  return <>
    <p className="jm-info">{shown?'看看五块蓝砖拼的花纹。准备好就藏起它。':identifying?choice===null?'草图已收好。点一张和原来一样的花纹。':'把你画的花纹和原图对照一下。':'没有现成图可选。凭记忆点格子，再点一次擦掉。'}</p>
    {!identifying?<div className="jm-sketch" role="group" aria-label={shown?'原来的花纹':'凭记忆重画'}>
      {Array.from({length:9},(_,i)=>{
        const on=(shown?original:sketch).includes(i)
        return <button type="button" key={i} aria-label={Math.floor(i/3)+1+'行'+(i%3+1)+'列'+(on?'，蓝砖':'，空白')}
          disabled={shown} aria-pressed={on}
          onClick={()=>paint(on?sketch.filter(x=>x!==i):[...sketch,i])}/>
      })}
    </div>:<div className="jm-album" role="group" aria-label="看图再认">
      {albums[index].map((n,i)=><button type="button" key={n} aria-pressed={choice===n}
        aria-label={'图'+(i+1)+'，蓝砖位置为'+mosaics[n].map(x=>x+1).join('、')}
        onClick={()=>recognize(n)}>
        <Mini tiles={mosaics[n]}/>{good&&choice===n&&<Mark/>}
      </button>)}
    </div>}
    {!identifying?<div className="jm-actions">
      <button type="button" className="jm-action" onClick={()=>go(shown?'draw':'find')}>{shown?'藏起花纹，自己画':'收起草图，去认图'}</button>
      {!shown&&<span className="jm-chip">已摆 {sketch.length} 块</span>}
    </div>:<div className="jm-compare">
      <div><b>你的回忆</b>{choice!==null?<Mini tiles={sketch}/>:<span>？</span>}</div>
      <div><b>原来的图</b>{choice!==null?<Mini tiles={original}/>:<span>？</span>}</div>
    </div>}
    <Tip done={good}>{!identifying?shown?'试着找个特点，说给同伴听。比如哪一行特别满？':'想不起来的格子也可以留空。自己把花纹想出来，叫“回忆”。':
      choice===null?'有现成的图作提示，从中找出见过的花纹，叫“再认”。':
      !good?'这张和原图有不同。对照下方原图，再找一遍。自己画和看图认，哪步更难？':
      '找到原图了。'+(missing||extra?'刚才自己画时少放 '+missing+' 块，多放 '+extra+' 块。':'你的草图也和原图一样。')+'回忆时没有备选图，再认时有。'}</Tip>
  </>
}
function Recall(){return <Lesson name="先重画，再认图" count={albums.length} swap="换花纹" Game={RecallRound}/>}

const tasks=[
  {name:'摆好点心桌',things:['水杯','苹果'],words:'一只水杯和一个苹果'},
  {name:'备好绘画桌',things:['图书','画笔'],words:'一本图书和一支画笔'},
] as const
function AimRound({index}:RoundProps){
  const {name,things,words}=tasks[index]
  const [people,invite]=useState(index+2)
  const [full,setTable]=useState<number[]>([])
  const [tried,check]=useState(false)
  const next=Array.from({length:people*2},(_,i)=>i).find(i=>!full.includes(i))
  const enough=next===undefined
  function give(i:number){setTable(full.includes(i)?full.filter(n=>n!==i):[...full,i]);check(false)}
  return <>
    <p className="jm-info">我想{name}。先定人数，再把目标说具体。</p>
    <div className="jm-goal">
      <Counter label="人数" value={people} min={2} max={4} unit="人" onChange={n=>{
        invite(n);setTable(full.filter(t=>t<n*2));check(false)
      }}/>
      <span>给 <b>{people}</b> 人各摆{words}。</span>
    </div>
    <div className={'jm-table jm-seats-'+people}>
      {Array.from({length:people},(_,i)=>{
        const ready=full.includes(i*2)&&full.includes(i*2+1)
        return <div key={i} className={'jm-place'+(tried?(ready?' jm-ready':' jm-missing'):'')}>
          <b>{i+1} 号桌 {tried&&(ready?'已齐':'待补')}</b>
          <div>{things.map((item,j)=>{
            const position=i*2+j
            const here=full.includes(position)
            return <button type="button" key={item} aria-label={i+1+'号桌'+(here?'收回':'放上')+item} aria-pressed={here}
              onClick={()=>give(position)}>
              <Picture item={item}/>{here?<Mark/>:<span>＋</span>}
            </button>
          })}</div>
        </div>
      })}
    </div>
    <div className="jm-actions">
      <span className="jm-chip">已摆 {full.length} 件</span>
      <button type="button" className="jm-action" onClick={()=>check(true)}>逐桌核对</button>
    </div>
    <Tip done={tried&&enough}>{tried?enough?'每桌两样都齐了。人数和每人要拿的东西说清楚，就能逐桌查。':
      '先看 '+(Math.floor(next/2)+1)+' 号桌，那里还缺'+things[next%2]+'。按目标把每一桌都查一遍。':
      enough?'每张桌上的东西都摆好了。点“逐桌核对”，看看是否符合你定的目标。':'点淡色图放上物品，再点能收回。摆一部分也能先核对。'}</Tip>
  </>
}
function Aim(){return <Lesson name="把目标摆出来" count={tasks.length} swap="换任务" Game={AimRound}/>}

const times=['周一早读前','周三午休时','周五放学后']
const places=['图书角','操场','画室'] as const
const supplies=[{item:'图书',unit:'本'},{item:'皮球',unit:'个'},{item:'画笔',unit:'支'}] as const
const notices=[
  {at:0,where:2,what:2,count:2},
  {at:1,where:1,what:1,count:1},
  {at:2,where:0,what:0,count:3},
  {at:1,where:2,what:0,count:2},
]
function Day({time}:{time:number}){
  return <svg className="jm-figure" viewBox="0 0 100 100" aria-hidden="true">
    <rect x="6" y="12" width="88" height="76" rx="10" fill={['#d7efff','#cfe7ff','#ffe2bb'][time]} stroke="#557ba2" strokeWidth="3"/>
    <circle cx={[28,50,72][time]} cy={[53,36,52][time]} r="14" fill="#ffbb4a" stroke="#c88529" strokeWidth="3"/>
    <path d="M8 64Q34 53 52 67T92 61V78Q92 86 84 86H16Q8 86 8 78Z" fill="#62b886"/>
  </svg>
}
function ListenRound({index}:RoundProps){
  const note=notices[index]
  const [visible,show]=useState(true)
  const [at,setAt]=useState(-1)
  const [what,setWhat]=useState(-1)
  const [where,setWhere]=useState(-1)
  const [count,setCount]=useState(0)
  const [seen,verify]=useState(false)
  const when=at===note.at
  const item=what===note.what
  const amount=count===note.count
  const place=where===note.where
  const missing=!when?'时间':!item?'物品':!amount?'数量':!place?'地点':''
  const done=seen&&!missing
  const ready=at>=0&&what>=0&&where>=0&&count>0
  function cycle(set:(n:number)=>void,n:number){set((n+1)%3);verify(false)}
  const report=times[note.at]+'，请把 '+note.count+' '+supplies[note.what].unit+supplies[note.what].item+'带到'+places[note.where]+'。'
  const controls=[
    {name:'时间',n:at,set:setAt,ok:when,value:times[at]},
    {name:'物品',n:what,set:setWhat,ok:item,value:supplies[what]?.item},
    {name:'地点',n:where,set:setWhere,ok:place,value:places[where]},
  ]
  return <>
    <p className="jm-info">请大人念一次，或自己读一遍。遮住通知，再做张传话卡。</p>
    <div className="jm-note">
      <span>{visible?report:'原话已遮住，想不起来可以再看。'}</span>
      <button type="button" onClick={()=>show(!visible)}>{visible?<EyeOff size={16}/>:<Eye size={16}/>}{visible?'遮住':'再看'}</button>
    </div>
    <div className="jm-tickets">
      {controls.map(({name,n,set,value,ok},i)=><button type="button" key={name}
        aria-label={'切换'+name+'，当前'+(value??'未选')} onClick={()=>cycle(set,n)} className={seen?(ok?'jm-match':'jm-revise'):''}>
        <span>{name}<RotateCw size={13} aria-hidden="true"/></span>
        {n<0?<span className="jm-q">？</span>:i===0?<Day time={n}/>:<Picture item={i===1?supplies[n].item:places[n]}/>}
        <b>{value??'点我换'}</b>{seen&&ok&&<Mark/>}
      </button>)}
    </div>
    <div className={'jm-quantity'+(seen?(amount?' jm-match':' jm-revise'):'')}>
      <b>数量</b>
      <Counter label="物品数量" value={count} max={3} unit={supplies[what]?.unit??'件'}
        onChange={v=>{setCount(v);verify(false)}}/>
      <div aria-hidden="true">{what>=0&&count>0&&Array.from({length:count},(_,i)=><Picture key={i} item={supplies[what].item}/>)}</div>
    </div>
    <div className="jm-answer">
      {ready?times[at]+'，带 '+count+' '+supplies[what].unit+supplies[what].item+'去'+places[where]+'。':'点卡片换图，再加上要带的数量。'}
    </div>
    <div className="jm-actions"><button className="jm-action" type="button" onClick={()=>verify(true)}>对照原话</button></div>
    <Tip done={done}>{done?'时间、物品、数量、地点都对上了。用自己的话再讲一次，让伙伴照着做。':
      seen?'先核对'+missing+'。'+(!when?'哪一天、哪个时段？':!item?'要带哪样东西？':!amount?'原话里要带几件？':'通知要你把东西带到哪儿？')+'拿不准可以请伙伴再念一次。':
      ready?'先照传话卡说一遍，再对照原话。':'漏掉的地方可以追问。“再说一遍要带几件，好吗？”'}</Tip>
  </>
}
function Listen(){return <Lesson name="拼一张传话卡" count={notices.length} swap="换通知" Game={ListenRound}/>}

const hours=['上午','中午','下午']
const targets=['花盆','石头','小花']
const contact=[0,2,1]
function Garden({hour,records,target}:{hour:number;records:number[];target:number}){
  const sun=([ [39,55],[180,23],[321,55] ])[hour]
  const tips=[[298,143],[180,168],[62,143]]
  const marks=[[300,145],[60,145],[180,174]]
  function shade(h:number,old=false){
    const [x,y]=tips[h]
    return <g key={h} fill={old?'none':'#39586d'} fillOpacity=".43" stroke={old?'#315f9c':'none'} strokeWidth="2.6" strokeDasharray="5 4" strokeLinecap="round">
      <path d={`M175 125L${x-5} ${y}H${x+5}L185 125Z`}/>
      <ellipse cx={x} cy={y} rx={h===1?26:38} ry="18"/>
    </g>
  }
  return <svg viewBox="0 0 360 201" className="jm-garden" role="img" aria-label={hours[hour]+'示意图，树影碰到'+targets[contact[hour]]+'。观察目标是'+targets[target]}>
    <rect width="360" height="201" rx="12" fill="#dceeff"/>
    <path d="M0 102Q87 73 195 100Q263 76 360 88V189Q360 201 348 201H12Q0 201 0 189Z" fill="#b7e1bf"/>
    <path d="M38 56Q180-9 322 56" stroke="#8eb5d9" strokeDasharray="5 6" fill="none" strokeWidth="2"/>
    <g className="jm-sun" style={{transform:'translate('+sun[0]+'px,'+sun[1]+'px)'}}>
      {Array.from({length:8},(_,i)=><path key={i} d="M0-17V-21" stroke="#e29525" strokeWidth="3.5" strokeLinecap="round" transform={'rotate('+i*45+')'}/>)}
      <circle r="13" fill="#ffd668" stroke="#efab38" strokeWidth="2"/>
    </g>
    <g strokeLinejoin="round">
      <path d="M172 127L175 83H185L189 127Z" stroke="#8a5b37" strokeWidth="2" fill="#ad794b"/>
      <path d="M159 100C116 100 127 54 151 58Q177 24 205 56C241 53 242 97 208 99Q181 110 159 100Z" fill="#61b77a" stroke="#30805b" strokeWidth="2.5"/>
      <path d="M149 74Q152 68 162 69M171 58Q183 51 192 59" stroke="#9bdb90" strokeWidth="7" strokeLinecap="round" fill="none"/>
    </g>
    {records.filter(h=>h!==hour).map(h=>shade(h,true))}
    {shade(hour)}
    <ellipse cx={marks[target][0]} cy={marks[target][1]} rx="32" ry="21" fill="none" stroke="#2855c3" strokeWidth="3.5"/>
    <path d="M39 147Q42 123 62 125Q74 122 82 147Q66 156 39 147Z" fill="#93a6b7" stroke="#586a7a" strokeWidth="2"/>
    <path d="M49 138L61 132L70 134" fill="none" stroke="#ccdae4" strokeWidth="4"/>
    <path d="M285 129H315L310 151H290Z" stroke="#975039" fill="#ef9466" strokeWidth="2"/>
    <path d="M300 129Q274 128 283 109Q302 110 300 127Q298 105 317 106Q321 125 300 129" fill="#4d9e57" stroke="#297852" strokeWidth="2"/>
    <path d="M180 175V156" stroke="#388455" strokeWidth="4"/>
    {[0,72,144,216,288].map(a=><circle key={a} cx="180" cy="147" transform={'rotate('+a+' 180 156)'} r="7" fill="#fffaf2" stroke="#dfaa5e" strokeWidth="1"/>)}
    <circle cx="180" cy="156" r="6" fill="#f6b441"/>
  </svg>
}
function AskRound({index}:RoundProps){
  const [hour,setHour]=useState(index)
  const [log,note]=useState<number[]>([])
  const [duplicate,repeat]=useState(false)
  const target=targets[index]
  const hit=log.filter(h=>contact[h]===index)
  const done=log.length>=2
  function save(){
    const seen=log.includes(hour)
    repeat(seen)
    if(!seen)note([...log,hour].sort((a,b)=>a-b))
  }
  return <>
    <p className="jm-info">同一棵树的影子，什么时候碰到圈里的<b>{target}</b>？</p>
    <Garden hour={hour} records={log} target={index}/>
    <div className="jm-hours" role="group" aria-label="改变模拟观察时间">
      {hours.map((time,i)=><button type="button" key={time} aria-pressed={hour===i}
        onClick={()=>{setHour(i);repeat(false)}}>{time}
        <small>{log.includes(i)?contact[i]===index?'碰到了':'没碰到':'未记'}</small>
      </button>)}
    </div>
    <div className="jm-actions">
      <button className="jm-action" type="button" onClick={save}>记下{hours[hour]}的影子</button>
      <span className="jm-chip">同一位置 · {log.length} 次</span>
    </div>
    <Tip done={done&&!duplicate}>{duplicate?
      log.length===3?'三个时段都记过了。换个目标，再提一个能对照的问题。':'这个时段记过了。换个没记过的时段，比较影子碰到哪里。':
      !log.length?'这是示意图。先描一次影子，再换时段看。':(log.some(h=>h!==hour)?'地上的虚线是之前的影子。':'换个时段，刚才的影子会留下虚线。')+(done?
        hit.length?'记录里，'+hours[hit[0]]+'碰到了'+target+'，其他已记时段没碰到。':'这两次都没碰到'+target+'。还没记录的时段呢？':
        '只记了一次，还不能比较。点另一个时段再记。')}</Tip>
  </>
}
function Ask(){return <Lesson name="换时段，描树影" count={3} swap="换目标" Game={AskRound}/>}

export const activities={
  'psychology-notice':Observe,
  'psychology-belief':Belief,
  'psychology-focus':Focus,
  'psychology-recall':Recall,
  'education-aim':Aim,
  'education-listen':Listen,
  'education-ask':Ask,
}
