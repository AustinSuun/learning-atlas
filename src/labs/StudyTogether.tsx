import {useState, type ComponentType, type ReactNode} from 'react'
import {ArrowRight, ArrowLeftRight, BookOpen, Check, ChevronLeft, ChevronRight, Eye, EyeOff, HandHeart, Lightbulb, MessageCircle, Minus, Pause, Play, Plus, RotateCw, Shuffle, Undo2} from 'lucide-react'
import './studyTogether.css'

type Pair={index:number;player:string;partner:string}
function Session({name,swap,count,Scene}:{name:string;swap:string;count:number;Scene:ComponentType<Pair>}){
  const [index,sample]=useState(0)
  const [away,pause]=useState(false)
  const [adult,trade]=useState(false)
  const player=adult?'大人':'孩子',partner=adult?'孩子':'大人'
  return <div className="stg-box">
    <div className="stg-bar">
      <h3>{name}</h3>
      <button type="button" onClick={()=>pause(!away)}>
        {away?<Play size={16} aria-hidden="true"/>:<Pause size={16} aria-hidden="true"/>}{away?'继续':'暂停'}
      </button>
    </div>
    {away&&<div role="status" className="stg-calm">
      <strong>先歇一会儿</strong>
      <p>停多久都可以。留在这一页，点“继续”就能接着试。</p>
    </div>}
    <div hidden={away}>
      <Scene key={index} index={index} player={player} partner={partner}/>
      <div className="stg-end">
        <span>这次{player}先试。可以只在心里想，也可以换人。</span>
        <button type="button" onClick={()=>trade(!adult)}><ArrowLeftRight size={16} aria-hidden="true"/>交换角色</button>
        <button type="button" onClick={()=>sample((index+1)%count)}><Shuffle size={16} aria-hidden="true"/>{swap}</button>
      </div>
    </div>
  </div>
}
function Memo({title,children,soft=false}:{title:string;children:ReactNode;soft?:boolean}){
  const Icon=soft?HandHeart:Lightbulb
  return <div className={'stg-note'+(soft?' stg-together':'')} role="status" aria-atomic="true">
    <Icon size={17} aria-hidden="true"/><div><b>{title}</b>{children}</div>
  </div>
}
function NumberPad({title,unit,max,value,change,blank=false}:{title:string;unit:string;max:number;value:number;change:(v:number)=>void;blank?:boolean}){
  return <div className="stg-counter" role="group" aria-label={title}>
    <button type="button" aria-label={title+'减少'} disabled={!value} onClick={()=>change(value-1)}><Minus size={17}/></button>
    <b aria-live="polite" aria-atomic="true">{blank&&value===0?'—':value} {unit}</b>
    <button type="button" aria-label={title+'增加'} disabled={value>=max} onClick={()=>change(value+1)}><Plus size={17}/></button>
  </div>
}
function Cover({children}:{children:ReactNode}){
  return <div className="stg-curtain"><EyeOff size={18} aria-hidden="true"/><span>{children}</span></div>
}
const swapAt=(row:number[],i:number,n:number)=>row.map((v,k)=>k===i?n:v)
const toggle=(row:number[],i:number)=>row.includes(i)?row.filter(v=>v!==i):[...row,i]

const storyQuestions=['谁打算做什么？','哪里出了岔子？','后来怎样解决？']
const stories=[
  {title:'屋顶上的花牌',parts:['小宁想给屋顶花园的花盆挂上名字牌。','一场雨把纸牌上的字淋花了。','她请园丁帮忙认出花名，再给新写的牌子套上透明小袋。']},
  {title:'没带走的书',parts:['阿远要把一箱图书送到隔壁班。','他试了试，箱子太重，一个人搬不动。','他把书分进几个轻便的袋子，和同学一起送到了隔壁班。']},
  {title:'操场边的表演',parts:['小禾和搭档想在操场边演一出纸偶戏。','风把纸幕吹得摇来摇去，影子总是跑出画面。','他们征得老师同意，换到室内演完了这出戏。']},
]
function Questions({index,player,partner}:Pair){
  const story=stories[index]
  const [stage,go]=useState<'read'|'speak'|'look'>('read')
  const [hidden,hide]=useState<number[]>([])
  const [exposed,reveal]=useState<number[]>([])
  const reading=stage==='read',checking=stage==='look'
  const next=[1,2,0].find(i=>!hidden.includes(i))
  function retry(){
    if(next!==undefined)hide([...hidden,next])
    reveal([]);go('speak')
  }
  return <>
    <p className="stg-prompt">{player}读完再讲，{partner}听。可以用自己的话，想一想事情为什么变了。</p>
    {reading?<div className="stg-copy"><strong>{story.title}</strong>{story.parts.join('')}</div>:
      <Cover>{checking?'原文拆成了三段，想查哪段就翻哪段。':'故事已合上。点一问能把它盖住，再点会回来。'}</Cover>}
    <div className="stg-map">
      {storyQuestions.map((q,i)=><div key={q}>
        <button type="button" aria-pressed={!hidden.includes(i)}
          aria-label={(hidden.includes(i)?'显示':'遮住')+'第'+(i+1)+'问'+(hidden.includes(i)?'':'，'+q)}
          onClick={()=>hide(toggle(hidden,i))}>
          <span className="stg-mark">{i+1}</span>{hidden.includes(i)?'自己接着讲':q}
        </button>
        {checking&&<button type="button" className={exposed.includes(i)?'stg-preview':''} aria-expanded={exposed.includes(i)}
          onClick={()=>reveal(toggle(exposed,i))}>
          {exposed.includes(i)?story.parts[i]:<>翻看第 {i+1} 段<BookOpen size={16} aria-hidden="true"/></>}
        </button>}
      </div>)}
    </div>
    <div className="stg-buttons">
      {reading?<button type="button" className="stg-main" onClick={()=>go('speak')}><EyeOff size={16} aria-hidden="true"/>合上故事</button>:
        checking?<button type="button" className="stg-main" onClick={retry}>{next===undefined?'合上再讲':'少一问再讲'}</button>:
        <button type="button" className="stg-main" onClick={()=>go('look')}><Eye size={16} aria-hidden="true"/>分段核对</button>}
    </div>
    <Memo soft={checking} title={reading?'三问先带路。':checking?'只翻想核对的那一段。':hidden.length===3?'三个问题都盖住了。':'还留着 '+(3-hidden.length)+' 个问题。'}>
      {reading?'先读一遍故事，再读下面的问题。想自己挑战，也可以提前盖住某一问。':
        checking?'听的人可以问“哪件事让办法变了？”核对后再讲，哪段需要提示就把那一问翻回来。':
        '想起多少就讲多少。伙伴先等一等，想不起来时，可以把刚才遮住的问题翻回来。'}
    </Memo>
  </>
}
function QuestionMap(){return <Session name="少看一问，再讲一遍" swap="换个故事" count={stories.length} Scene={Questions}/>}

const notices=[
  {title:'图书角借阅卡',text:'每人一次最多借 3 本绘本，借走后 5 天内归还。',items:['一次最多借几本？','几天内归还？'],units:['本','天'],answer:[3,5]},
  {title:'美术角领纸条',text:'每组先领 6 张彩纸，再领 2 张白纸。',items:['彩纸领几张？','白纸领几张？'],units:['张','张'],answer:[6,2]},
  {title:'小小摄影展',text:'每人可交 4 张照片，从中选 1 张配上故事。',items:['每人可交几张？','几张要配故事？'],units:['张','张'],answer:[4,1]},
]
function ClosedBook({index,player,partner}:Pair){
  const card=notices[index]
  const [phase,go]=useState<'study'|'covered'|'compare'>('study')
  const [row,write]=useState([0,0])
  const [last,save]=useState<number[]|null>(null)
  const covered=phase==='covered',compare=phase==='compare'
  const first=row.findIndex((v,i)=>v!==card.answer[i])
  const mixed=row[0]===card.answer[1]&&row[1]===card.answer[0]
  return <>
    <p className="stg-prompt">{player}先读通知，把两个问题说给{partner}听。盖住后自己回想，伙伴先不报数字。</p>
    {covered?<Cover>通知已盖住。想不起来的地方可以留空。</Cover>:
      <div className="stg-copy"><strong>{card.title}</strong>{card.text}</div>}
    <div className="stg-digits">
      {card.items.map((q,i)=><div className="stg-stat" key={q}>
        <span>{q}</span>
        {covered?<NumberPad blank title={q} max={8} unit={card.units[i]} value={row[i]} change={n=>write(swapAt(row,i,n))}/>:
          compare?<div className="stg-memo">
            {last&&<span>上回　{last[i]?last[i]+' '+card.units[i]:'留空'}</span>}
            <b>这回　{row[i]?row[i]+' '+card.units[i]:'留空'}</b>
            <em>原话　{card.answer[i]} {card.units[i]}</em>
          </div>:<BookOpen size={24} color="#395d9a" aria-hidden="true"/>}
      </div>)}
    </div>
    <div className="stg-buttons">
      {covered?<button type="button" className="stg-main" onClick={()=>go('compare')}>翻开逐项核对</button>:
        <button type="button" className="stg-main" onClick={()=>{if(compare)save(row);write([0,0]);go('covered')}}>
          <EyeOff size={16} aria-hidden="true"/>{compare?'再盖住试一次':'盖住通知'}
        </button>}
    </div>
    <Memo soft={compare} title={compare?first<0?'这两处都和通知对上了。':mixed?'两个数字都想到了，再看它们各管哪件事。':!row[first]?'这里先留了空，能翻回去找。':'从这一问开始比一比。':covered?'有把握的先摆出来。':'留意每个数字旁边的词。'}>
      {compare?first<0?'试着把两件事连成一句话。过一会儿还能换人再问。':
        '请指着原话回答“'+card.items[first]+'”再合上试一次，两次的记录会一起出现。':
        covered?'点加减号调数字。减到短横线就是留空，随时可以翻开。':'把一句通知分成两个小问题。看看只听问题能不能想起原话。'}
    </Memo>
  </>
}
function CheckBook(){return <Session name="合上通知，核对两个数字" swap="换张通知" count={notices.length} Scene={ClosedBook}/>}

const plans=[
  {name:'送信到小屋',aim:[1,1,0,1,0],draft:[1,0,1,1,0]},
  {name:'把点心送到凉亭',aim:[0,0,1,2,1],draft:[0,0,3,2,1]},
  {name:'把书送回书架',aim:[3,0,3,0,1],draft:[0,0,3,0,3]},
]
const vector=[[0,-1],[1,0],[0,1],[-1,0]]
const way=['上','右','下','左']
function walk(route:number[]){
  const p=[[151,151]]
  route.forEach(v=>{
    const [a,b]=p[p.length-1]
    p.push([a+25*vector[v][0],b+25*vector[v][1]])
  })
  return p
}
function Road({index,player,partner}:Pair){
  const {name,aim,draft}=plans[index]
  const [mine,edit]=useState(draft)
  const [pos,at]=useState(0)
  const blue=walk(aim),amber=walk(mine)
  const first=mine.findIndex((d,i)=>i<=pos&&d!==aim[i])
  const met=blue[pos+1].every((n,k)=>n===amber[pos+1][k])
  const arrived=pos===aim.length-1
  const paths=[blue,amber]
  return <>
    <p className="stg-prompt">{player}照着纸条走，{partner}照原图走。每次走一格，朝向都按屏幕的上、右、下、左来看。</p>
    <svg viewBox="0 0 302 302" role="img" className="stg-scene" aria-label={name+'。走到第'+(pos+1)+'步，两条路线'+(met?'停在同一格':'停在不同格')}>
      <rect width={302} height={302} fill="#eff6fe"/>
      {Array.from({length:12},(_,i)=><path key={i} d={'M'+(13.5+25*i)+' 13.5V288.5M13.5 '+(13.5+25*i)+'H288.5'} stroke="#c2d8ef" strokeWidth={1} fill="none"/>)}
      <path d="M26 55V24M19 32L26 24L33 32" fill="none" stroke="#385779" strokeWidth={2.5} strokeLinecap="round"/>
      <text x="38" y="36" fill="#27486b" fontSize="16">上</text>
      <g transform={'translate('+blue[5][0]+' '+blue[5][1]+')'}>
        <path d="M-10-1L0-10L10-1V9H-10Z" fill="#cfeadb" stroke="#167363" strokeWidth={2}/>
        <path d="M-3 9V2H3V9" stroke="#167363" strokeWidth="2" fill="#fcfffe"/>
      </g>
      {paths.map((p,i)=>{
        const x=p[pos+1][0],y=p[pos+1][1],color=i?'#b44c1b':'#2254ba'
        return <g key={i}>
          <polyline points={p.slice(0,pos+2).map(q=>q.join(',')).join(' ')}
            fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth={i?3.7:7} strokeDasharray={i?'4 5':undefined}/>
          {i?<rect x={x-5} y={y-5} width="10" height="10" rx="2" stroke="white" fill={color} strokeWidth={1.5}/>:
            <circle cx={x} cy={y} r="9" fill="white" stroke={color} strokeWidth={3}/>}
        </g>
      })}
      <circle cx={151} cy={151} r="5" fill="#254566" stroke="white" strokeWidth="1.5"/>
    </svg>
    <span className="stg-caption">{name} · 蓝线圆点是原图，橙色虚线和方块是纸条。</span>
    {[aim,mine].map((row,j)=><div key={j} className={'stg-strip'+(j?' stg-own':'')}>
      <b>{j?'纸条':'原图'}</b>
      {row.map((d,i)=><span key={i} role="img" className={pos===i?'stg-now':''} aria-label={'第'+(i+1)+'步向'+way[d]}>
        <ArrowRight aria-hidden="true" size={20} style={{transform:'rotate('+((d-1)*90)+'deg)'}}/>
      </span>)}
    </div>)}
    <div className="stg-step">
      <button type="button" aria-label="退一步" disabled={!pos} onClick={()=>at(pos-1)}><ChevronLeft size={19}/></button>
      <button type="button" className="stg-main" onClick={()=>edit(swapAt(mine,pos,(mine[pos]+1)%4))}>
        <RotateCw size={15} aria-hidden="true"/>转纸条第 {pos+1} 步
      </button>
      <button type="button" aria-label="走下一步" disabled={arrived} onClick={()=>at(pos+1)}><ChevronRight size={19}/></button>
    </div>
    <Memo soft={first<0&&arrived} title={first<0?arrived?'五步都接上了。':'走到第 '+(pos+1)+' 步，两条路线还一样。':
      '从起点看，第 '+(first+1)+' 步先不一样。'}>
      {first<0?arrived?'请两人互相指一指，原先哪一步影响了后面的路？换个任务再试。':'点右箭头，两条线一起往前走。发现不同，再转动那一步的纸条箭头。':
        (met?'现在又碰到一起了，经过的路却有不同。':'')+(first===pos?'纸条向'+way[mine[pos]]+'，原图向'+way[aim[pos]]+'。转一下纸条箭头，看看方块往哪儿走。':
          '点左箭头退回第 '+(first+1)+' 步，先改那里再往后看。')}
    </Memo>
  </>
}
function Mistake(){return <Session name="走两条路，改第一处不同" swap="换条路" count={plans.length} Scene={Road}/>}

const puzzles=[
  {title:'画展标签',task:'有 3 组画，每组 4 幅。每幅贴一张标签，另备 2 张。一共准备几张？',
    phrases:['我想算出该准备几张标签。','我算出三组画用 12 张。','备用的要算进去吗？请提醒一句。'],
    hint:'请你指一指“另备”两个字。这部分已经贴到画上了吗？',start:12,unit:'张',answer:14,proof:'画上贴 3 × 4 ＝ 12 张，再加备用的 2 张，共 14 张。'},
  {title:'看懂果篮图',task:'图里一个整篮标记代表 4 个梨。两只整篮标记和半只篮标记，合起来表示几个梨？',
    phrases:['我想算出图里有几个梨。','两只整篮是 8 个梨。','半只篮标记该怎么读？请给个提示。'],
    hint:'把一个整篮代表的梨平均分成两份。半只篮标记取几份？',start:8,unit:'个',answer:10,proof:'一个整篮表示 4 个，半篮是 4 ÷ 2 ＝ 2 个。两整篮加半篮，共 8 ＋ 2 ＝ 10 个。'},
  {title:'借书还剩几天',task:'登记卡上写着“可以借 9 天”。已经过了 3 个完整的日子，还剩几天？',
    phrases:['我想知道还能借几天。','我已经在九格日历上划去三格。','接着该数哪一段？请帮我指个起点。'],
    hint:'划去的是已经过去的日子，剩下的日子从哪一格开始？',start:9,unit:'天',answer:6,proof:'借期一共 9 天，已经用去 3 天，没划去的 6 格就是剩下的 6 天。'},
]
const lines=['要做什么','已经试到哪儿','卡在哪里']
function AskStep({index,player,partner}:Pair){
  const p=puzzles[index]
  const [selected,arrange]=useState<number[]>([])
  const [hint,give]=useState(false)
  const [amount,adjust]=useState(p.start)
  const [review,compare]=useState(false)
  const missing=[0,1,2].find(i=>!selected.includes(i))
  const order=[[2,0,1],[1,2,0],[1,0,2]][index]
  const phrase=selected.map(i=>p.phrases[i]).join('')
  const ordered=selected.every((v,i)=>v===i)
  return <>
    <p className="stg-prompt">{player}扮演题里求助的人，{partner}只给一句提示。把下面三句话按想说的顺序点进对话框，再点可以撤回。</p>
    <div className="stg-copy"><strong>{p.title}</strong>{p.task}</div>
    <div className="stg-phrase">
      {order.map(i=><button type="button" key={i} aria-pressed={selected.includes(i)}
        onClick={()=>{arrange(toggle(selected,i));give(false);compare(false)}}>
        <span aria-hidden="true" className="stg-mark">{selected.includes(i)?selected.indexOf(i)+1:'＋'}</span>
        <span>{p.phrases[i]}</span>
      </button>)}
    </div>
    <div className="stg-speech"><b>{player}可以这样开口</b>{phrase||'“能听我说说，我卡在哪儿了吗？”'}</div>
    <div className="stg-buttons">
      <button type="button" disabled={missing!==undefined} aria-pressed={hint} onClick={()=>give(!hint)}>
        <MessageCircle size={16} aria-hidden="true"/>{hint?'收起提示':'请伙伴提示一句'}
      </button>
    </div>
    {hint&&<div className="stg-paper"><b>{partner}可以问</b>　{p.hint}</div>}
    <div className="stg-counter-line">
      <span>从 {p.start} {p.unit}接着调</span>
      <NumberPad title="自己接着算" value={amount} change={v=>{adjust(v);compare(false)}} unit={p.unit} max={18}/>
    </div>
    <div className="stg-buttons">
      <button type="button" className="stg-main" onClick={()=>compare(!review)}>{review?'收起做法':'自己算完，看看做法'}</button>
    </div>
    <Memo soft={review||hint} title={review?(amount===p.answer?'数框和做法对上了。':'把数框和下面的过程比一比。'):
      missing!==undefined?'还可以告诉伙伴，'+lines[missing]+'。':hint?'伙伴说到这里，余下的留给自己。':ordered?'先说目标，再说试过什么，最后问卡住的一步。':'三件事都说到了，也可以把“我想……”放在前面。'}>
      {review?p.proof+' 换个角色，说说刚才需要的那一句提示。':
        missing!==undefined?'不用一下问完，也可以先自己动手算。':hint?'哪一个词提醒了你？自己试着调数框，想核对时再看做法。':'用自己的话试说一次。听的人可以先问“你希望我帮到哪一步？”'}
    </Memo>
  </>
}
function HelpStep(){return <Session name="拼一句求助，自己接着算" swap="换道题" count={puzzles.length} Scene={AskStep}/>}

const packs=[
  {name:'一天里的词',symbols:'早中晚上下红黄蓝',cue:'一天里三个时候，两个方向，三种颜色。',idea:'早中晚｜上下｜红黄蓝'},
  {name:'两组四个字',symbols:'笔墨纸砚春夏秋冬',cue:'写字画画用的四件东西，再按顺序说四季。',idea:'笔墨纸砚｜春夏秋冬'},
  {name:'三字和五字',symbols:'天地人金木水火土',cue:'先说天、地和人，再说熟悉的五行。',idea:'天地人｜金木水火土'},
]
const randomOrder=[[3,6,1,5,2,7,0,4],[5,2,7,4,0,6,1,3],[2,5,0,7,4,3,6,1]]
function Chunks({index,player,partner}:Pair){
  const pack=packs[index]
  const symbols=Array.from(pack.symbols)
  const [cuts,split]=useState<number[]>([])
  const [put,place]=useState<number[]>([])
  const [stage,go]=useState<'make'|'hidden'|'inspect'>('make')
  const [cue,clue]=useState(false)
  const group=stage==='make',opened=stage==='inspect'
  const wrong=symbols.findIndex((_,i)=>put[i]!==i)
  const grouped=(row:string[])=>row.map((s,i)=>s+(cuts.includes(i)?'｜':'')).join('')
  const parts=Array.from({length:symbols.length},(_,i)=>symbols[put[i]]??'□')
  const repeat=()=>{go('hidden');place([]);clue(false)}
  return <>
    <p className="stg-prompt">{player}把八个字分成自己熟悉的几组，给每组起个小名。{partner}可以听着，先不替对方排。</p>
    {group?<div className="stg-copy">
      <strong>{pack.name}</strong>点一个字就在它后面分组，再点合回去。字卡换行也要顺着读。
    </div>:<Cover>{opened?'把两行按位置对照。':'原来的顺序已遮住，按记得的顺序摆字。'}</Cover>}
    {group?<div className="stg-grid" role="group" aria-label="在字后面标分组">
      {symbols.map((s,i)=>i===7?<span key={s} className="stg-hole stg-full">{s}</span>:
        <button type="button" key={s} className={cuts.includes(i)?'stg-cut':''} aria-pressed={cuts.includes(i)}
          aria-label={s+'字后分组'} onClick={()=>split(toggle(cuts,i))}>{s}</button>)}
    </div>:<div className="stg-grid" role="group" aria-label="自己摆的字">
      {parts.map((s,i)=><span key={i} className={'stg-hole'+(s==='□'?'':' stg-full')+(cuts.includes(i)?' stg-cut':'')}>{s==='□'?'·':s}</span>)}
    </div>}
    {group?<><div className="stg-textline">{grouped(symbols)}</div>
      <div className="stg-buttons"><button type="button" className="stg-main" onClick={repeat}><EyeOff size={16} aria-hidden="true"/>盖住，自己摆</button></div></>:
      opened?<><div className="stg-copy">
        <strong>原来的字序</strong>{grouped(symbols)}
      </div><div className="stg-paper">另一种记法　{pack.idea}<br/>{pack.cue}</div>
        <div className="stg-buttons">
          <button type="button" onClick={()=>{go('make');clue(false);place([])}}>改分组</button>
          <button type="button" className="stg-main" onClick={repeat}>盖住再摆</button>
        </div></>:<>
        <div className="stg-grid" role="group" aria-label="待摆字卡">
          {randomOrder[index].map(i=><button key={i} type="button" className={put.includes(i)?'stg-used':''}
            disabled={put.includes(i)} aria-label={'放上'+symbols[i]} onClick={()=>place([...put,i])}>{put.includes(i)?<Check size={19} aria-hidden="true"/>:symbols[i]}</button>)}
        </div>
        <div className="stg-buttons">
          <button type="button" disabled={!put.length} onClick={()=>place(put.slice(0,-1))}><Undo2 size={15} aria-hidden="true"/>撤回一张</button>
          <button type="button" aria-pressed={cue} onClick={()=>clue(!cue)}>{cue?'藏起提示':'借个提示'}</button>
          <button type="button" className="stg-main" onClick={()=>go('inspect')}>翻开对照</button>
        </div>
        {cue&&<div className="stg-paper">伙伴也可以这样分　{pack.cue}</div>}
      </>}
    <Memo soft={opened} title={group?'现在分成 '+(cuts.length+1)+' 组。':opened?wrong<0?'两行按同样的顺序排开了。':
      '指着第 '+(wrong+1)+' 个位置，看看前后怎么连。':'先想一整组，再摆出里面的字。'}>
      {group?'不分也可以先试一遍。分组时除了数几个字，还可以说说它们怎么联系。':
        opened?'哪一组能靠自己的小名展开？顺序一样就行，分组办法可以不同。换组字再试，熟悉程度也会影响回想。':
        '下排是打乱的卡片。可以撤回，想不起下一张也能先翻开。这里有字卡可看，试着再不看卡口头说一遍。'}
    </Memo>
  </>
}
function Chunk(){return <Session name="分好组，盖住再摆八个字" swap="换组字" count={packs.length} Scene={Chunks}/>}

const skits=[
  {scene:'小芽等着上台介绍一张画',signal:'我的心跳比刚才快了。',words:['我有点期待。','我有点紧张。','我既期待又有点紧张。','我还不确定。'],actions:['我拿起小提示卡。','我请伙伴陪我等一会儿。','我想先歇一会儿。']},
  {scene:'小川刚走到新小组旁边',signal:'我的手心有一点热。',words:['我对新小组很好奇。','我有点不好意思。','我又好奇又紧张。','我一时说不上来。'],actions:['我先和旁边的人打招呼。','我问能不能先看看。','我先坐在旁边歇一歇。']},
  {scene:'小满看见同伴打开了自己做的贺卡',signal:'我的脸有点热。',words:['我很开心。','我有点害羞。','我有点期待，也有点担心。','我还说不清。'],actions:['我问对方喜欢哪一页。','我静静坐着等一会儿。','我想先去做点别的。']},
]
function Signals({index,player,partner}:Pair){
  const scene=skits[index]
  const [mood,pick]=useState(0)
  const [step,act]=useState(0)
  const [kept,save]=useState<[number,number]|null>(null)
  const skip=mood<0
  const changed=kept&&(kept[0]!==mood||kept[1]!==step)
  const voice=(which:number,action:number,label:string,pin=false)=><div className={'stg-frame'+(pin?' stg-pinned':'')}>
    <b>{label}</b>
    <div><small>心里</small>　{which<0?'这句先不说。':scene.words[which]}</div>
    <div><small>身体</small>　{scene.signal}</div>
    <div><small>动作</small>　{scene.actions[action]}</div>
  </div>
  return <>
    <p className="stg-prompt">{player}替故事人物配三句话，{partner}听。只演故事，不用讲自己的事。任何一句都可以不念。</p>
    <div className="stg-copy stg-card"><div className="stg-icon"><MessageCircle size={25} aria-hidden="true"/></div>
      <div><strong>虚构小剧场</strong>{scene.scene}。</div>
    </div>
    <div className="stg-row">
      {kept&&voice(kept[0],kept[1],'刚才那一幕',true)}
      {voice(mood,step,kept?'现在这一幕':'试演一幕')}
    </div>
    <div className="stg-buttons">
      <button type="button" onClick={()=>pick((mood+1)%scene.words.length)}><RotateCw size={15} aria-hidden="true"/>换句心里话</button>
      <button type="button" onClick={()=>act((step+1)%scene.actions.length)}><RotateCw size={15} aria-hidden="true"/>换个动作</button>
    </div>
    <div className="stg-buttons">
      <button type="button" onClick={()=>pick(skip?0:-1)} aria-pressed={skip}>{skip?'试配心情':'心情先留白'}</button>
      <button type="button" className="stg-main" onClick={()=>save([mood,step])} disabled={!!kept&&!changed}>
        {kept?'换这幕作对照':'留这幕作对照'}
      </button>
    </div>
    <Memo soft={!!changed} title={!kept?'这里没有规定角色该是什么心情。':!changed?'留住一幕，再换一句看看。':
      mood!==kept[0]?'同一句身体描述，心里话可以不同。':'心里话和身体描述没变，行动也可以换。'}>
      {skip?'不想配心情也可以。听的人可以说“先不说也没关系，你想让我怎么陪你？”':
        !kept?'先读角色的话，再把这幕留作对照。伙伴可以试着说“我听见了，你想接着说吗？”':
        '只听身体那一句，猜不准角色心里怎么想。可以换人演，也可以只听，等角色自己说。'}
    </Memo>
  </>
}
function Signal(){return <Session name="换一句心里话，再演一幕" swap="换个场景" count={skits.length} Scene={Signals}/>}

const boards=[
  {name:'花园画',ground:'#fff6ce',rim:'#c47b26'},
  {name:'小船画',ground:'#dff2ff',rim:'#4b83b6'},
  {name:'夜空画',ground:'#334676',rim:'#273558'},
]
type Request='left'|'right'|'self'|null
function Gallery({index,placed,hold}:{index:number;placed:number[];hold:Request}){
  const board=boards[index]
  const fixed=placed.length===2
  const rotate=fixed||hold?0:placed.includes(0)?5:placed.includes(1)?-5:8
  const center=placed.includes(0)?64:placed.includes(1)?256:160
  const label=hold==='left'?'伙伴正托住左下角':hold==='right'?'伙伴正托住右下角':'伙伴的手已离开'
  return <svg className="stg-scene" role="img" viewBox="0 0 320 220" aria-label={board.name+'。'+label+'。'+(fixed?'两角已贴好。':placed.length?(placed[0]?'右':'左')+'上角已贴。':'还没贴纸。')}>
    <rect width="320" height="220" rx="15" fill="#d9edf0"/>
    <rect x="12" y="11" width="296" height="198" rx="13" stroke="#729ca4" strokeWidth="2" fill="#f0fffc"/>
    <path d="M32 110H288M160 23V194" stroke="#afd8d1" strokeWidth="2" strokeDasharray="5 8"/>
    <g transform={'rotate('+rotate+' '+center+' 48)'}>
      <rect x="55" y="44" width="218" height="132" rx="6" fill="#729da4" opacity=".19"/>
      <rect x="51" y="38" width="218" height="132" rx="6" stroke={board.rim} strokeWidth="2.4" fill={board.ground}/>
      {index===0?<g>
        <path d="M60 138Q120 118 156 136T260 137V161H60Z" fill="#8ac495"/>
        {[100,160,213].map((x,i)=><g key={x} transform={'translate('+x+' '+[104,77,98][i]+')'}>
          <path d={'M0 0V'+[36,63,42][i]} stroke="#377a55" strokeWidth="5"/>
          <path d="M0 32Q-24 32-28 14Q-9 12 0 32" fill="#5baf72"/>
          {[0,72,144,216,288].map(r=><ellipse key={r} cx="0" cy="-13" rx="8" ry="12" fill={i===1?'#dd7556':'#f5ac52'} transform={'rotate('+r+')'}/>)}
          <circle r="9" fill="#fff5c6"/>
        </g>)}
      </g>:index===1?<g>
        <circle cx="217" cy="73" r="17" fill="#ffcc6c"/>
        <path d="M60 132Q80 122 100 132T140 132T180 132T220 132T260 132V161H60Z" fill="#6db6c7"/>
        <path d="M102 118H216L196 139H122Z" fill="#d47448" stroke="#9a512e" strokeWidth="2"/>
        <path d="M155 117V55" stroke="#4c6694" strokeWidth="4"/>
        <path d="M151 62L111 111H151Z" fill="#fffaf2" stroke="#5589b5" strokeWidth="2"/>
        <path d="M160 67L194 111H160Z" fill="#ffc158" stroke="#b47722" strokeWidth="2"/>
      </g>:<g>
        <path d="M146 63C101 61 97 127 143 132Q172 133 181 109Q131 120 146 63Z" fill="#ffe39a"/>
        {[[96,83],[200,67],[223,119],[82,136],[194,147]].map(([x,y])=><path key={x} transform={'translate('+x+' '+y+')'} d="M0-10L3-3L10 0L3 3L0 10L-3 3L-10 0L-3-3Z" fill="#fff2b0"/>)}
      </g>}
      {[0,1].map(i=><g key={i} transform={'translate('+(i?255:65)+' 43) rotate('+(i?33:-33)+')'}>
        {placed.includes(i)?<rect x="-25" y="-10" width="50" height="20" fill="#269482" stroke="#17554c" strokeWidth="2" rx="2"/>:
          <rect x="-25" y="-10" width="50" height="20" fill="#ffffffae" stroke="#2f6aaa" strokeWidth="2" rx="2" strokeDasharray="4 3"/>}
        {placed.includes(i)&&<path d="M-7 0L-2 5L7-6" stroke="white" strokeWidth="3" fill="none"/>}
      </g>)}
      {hold&&<g transform={'translate('+(hold==='left'?63:257)+' 164) scale('+(hold==='left'?1:-1)+' 1)'}>
        <path d="M-41 37L-20 11Q-5 9-1 1Q12-8 15 1Q23 10 10 21L-6 29L-19 44Z" fill="#f6bd86" stroke="#a46739" strokeWidth="2.2"/>
        <path d="M-41 37L-27 20L-10 33L-23 49Z" fill="#3265c5" stroke="#214e99" strokeWidth="2"/>
        <path d="M1 1L-10 9" stroke="#995638" strokeWidth="2"/>
      </g>}
    </g>
  </svg>
}
function Respect({index,player,partner}:Pair){
  const [asked,ask]=useState(false)
  const [request,reply]=useState<Request>(null)
  const [helping,help]=useState(false)
  const [tape,fix]=useState<number[]>([])
  const self=request==='self'
  const supported=request&&request!=='self'
  const edge=request==='left'?'左下角':'右下角'
  const placed=tape.length===2
  const ready=self||!!supported&&helping
  function choose(value:Request){reply(value);help(false)}
  return <>
    <p className="stg-prompt">{player}要贴一张{boards[index].name}，{partner}是帮手。可以找一张纸在桌上演，也可以只在图里试。换人时重新问。</p>
    <Gallery index={index} placed={tape} hold={helping?request:null}/>
    <span className="stg-caption">上方虚线框是胶带的位置，两个角由{player}自己贴。</span>
    {!asked?<div className="stg-buttons">
      <button type="button" className="stg-main" onClick={()=>ask(true)}>{partner}先问“要我帮哪儿吗？”</button>
    </div>:<>
      <div className="stg-speech"><b>{player}来决定，需要的时候可以改口</b>
        {request===null?'不急着回答，也可以说想自己试。':placed?self?'“画贴好了，谢谢你等我。”':'“贴好了，谢谢你。”':
          self?'“我想自己贴，先让我试试。”':'“请只帮我托住'+edge+'，胶带我自己贴。”'}
      </div>
      {!placed&&<div className="stg-buttons">
        <button type="button" aria-pressed={self} onClick={()=>choose('self')}>我自己来</button>
        <button type="button" aria-pressed={request==='left'} onClick={()=>choose('left')}>帮我托左边</button>
        <button type="button" aria-pressed={request==='right'} onClick={()=>choose('right')}>帮我托右边</button>
      </div>}
      {supported&&(!placed||helping)&&<div className="stg-buttons">
        <button type="button" className="stg-main" onClick={()=>help(!helping)} aria-pressed={helping}>
          {partner}{helping?'松手':'托住'+edge}
        </button>
      </div>}
      {request!==null&&<div className="stg-buttons">
        {['左上角','右上角'].map((q,i)=><button type="button" key={q} aria-pressed={tape.includes(i)}
          disabled={!ready&&!placed&&!tape.includes(i)} onClick={()=>fix(toggle(tape,i))}>
          {tape.includes(i)?'揭下':'贴好'}{q}
        </button>)}
      </div>}
    </>}
    <Memo soft={placed||self} title={!asked?'先问，再等回答。':!request?'需要哪一小步，由贴画的人说。':
      placed?helping?'两角贴好了，帮手可以松手。':'画固定了。换人时，重新听一次对方的意思。':
      self?'这回想自己试，帮手先等一等。':helping?'只托住'+edge+'，贴画的步骤留给'+player+'。':'先听清请求，再托住'+edge+'。'}>
      {!asked?'画纸歪了一点，也许对方正想自己调整。先听听对方希望怎样做。':
        placed?'可以问“刚才哪一步你想自己做？下一次还要我托住吗？”不想多说也可以。':
          request===null?'帮手等一等，先不替对方动手。':self?'点左右两处胶带自己贴。想改主意时，还可以请伙伴帮一小步。':
            '先托，再贴。中途想自己来就说一声，图里的手会离开，贴好的角也会留下。'}
    </Memo>
  </>
}
function TogetherRound(props:Pair){return <Respect {...props} key={props.player}/>}
function AskHelp(){return <Session name="先问一声，一起贴画" swap="换张画" count={boards.length} Scene={TogetherRound}/>}

export const activities={
  'education-question-map':QuestionMap,
  'education-check':CheckBook,
  'education-mistake':Mistake,
  'education-help':HelpStep,
  'psychology-chunk':Chunk,
  'psychology-signal':Signal,
  'psychology-help':AskHelp,
}
