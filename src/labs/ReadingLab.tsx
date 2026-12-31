import {useState, type ComponentType, type ReactNode} from 'react'
import {ArrowDown, ArrowUp, ArrowLeft, ArrowRight, ArrowLeftRight, CornerDownLeft, Lightbulb, Search, Shuffle, Telescope} from 'lucide-react'
import './readingLab.css'

type Sample={index:number}
function lesson(task:string, Experiment:ComponentType<Sample>, amount=2){
  return function Lab(){
    const [index,change]=useState(0)
    return <div className="rdl-lab">
      <div className="rdl-head">
        <strong>{task}</strong>
        <button type="button" className="rdl-next" onClick={()=>change((index+1)%amount)}><Shuffle size={16} aria-hidden="true"/>换材料 {index+1}/{amount}</button>
      </div>
      <Experiment key={index} index={index}/>
    </div>
  }
}
function Insight({caution=false,children}:{caution?:boolean,children:ReactNode}){
  const Icon=caution?Search:Lightbulb
  return <div role="status" aria-atomic="true" data-caution={caution} className="rdl-status">
    <Icon size={18} aria-hidden="true"/><span>{children}</span>
  </div>
}
function Step({before,after,value,min,max,change,children}:{
  before:string,after:string,value:number,min:number,max:number,change:(n:number)=>void,children:ReactNode
}){
  return <div className="rdl-step">
    <button type="button" aria-label={before} title={before} aria-disabled={value<=min} onClick={()=>value>min&&change(value-1)}><ArrowLeft size={19} aria-hidden="true"/></button>
    <b>{children}</b>
    <button type="button" aria-label={after} title={after} aria-disabled={value>=max} onClick={()=>value<max&&change(value+1)}><ArrowRight size={19} aria-hidden="true"/></button>
  </div>
}

const measures=[
  {rows:['第一批','第二批'],cols:['蓝色','白色'],values:[19.8,21.8,15.8,22.6],name:'纸盒',verb:'重',unit:'克'},
  {rows:['上午','下午'],cols:['东线','西线'],values:[8.3,8.5,10.1,9.1],name:'班车',verb:'用时',unit:'分钟'}
]
function Scope({index}:Sample){
  const {rows,cols,values,name,verb,unit}=measures[index]
  const [pivot,pick]=useState(0)
  const [keep,update]=useState([true,true,true])
  const row=(n:number)=>Math.floor(n/2)
  const label=(n:number)=>rows[row(n)]+cols[n%2]
  const matches=(n:number)=>(!keep[0]||row(pivot)===row(n))&&(!keep[1]||pivot%2===n%2)
  const used=values.filter((_,i)=>matches(i))
  const average=Number((used.reduce((a,b)=>a+b,0)/used.length).toFixed(2))
  const target=Math.round(values[pivot])
  const valid=(keep[2]?Math.round(average):average)===target
  const word=(text:string,i:number)=><button type="button" aria-pressed={keep[i]} aria-label={(keep[i]?'删去':'恢复')+text}
    onClick={()=>update(keep.map((on,j)=>j===i?!on:on))}>{text}</button>
  const scope=(keep[0]?rows[row(pivot)]:'')+(keep[1]?cols[pivot%2]:'')
  return <>
    <div className="rdl-caption">点词删改，再点恢复。点下方任一格可换起点。每格统计 10 {index?'趟班车':'个纸盒'}，均值已知。这里用“约”表示四舍五入到个位。</div>
    <div className="rdl-sheet">{word(rows[row(pivot)],0)}{word(cols[pivot%2],1)}{name}平均{verb}{word('约',2)}{target} {unit}。</div>
    <div className="rdl-ledger">{values.map((value,i)=>
      <button type="button" key={i} aria-pressed={i===pivot} data-used={matches(i)}
        aria-label={'以'+label(i)+'为起点，'+value+unit+(matches(i)?'，已计入':'，未计入')} onClick={()=>pick(i)}>
        <span>{matches(i)?'✓ ':''}{label(i)}</span><b>{value} {unit}</b>
      </button>)}
    </div>
    <div className="rdl-note">
      <b>改后</b>　{scope}{name}平均{verb}{keep[2]?'约':''}{target} {unit}。
      <div>实际均值　{used.length>1&&<>（{used.join('＋')}）÷ {used.length} ＝ </>}<b>{average} {unit}</b></div>
    </div>
    <Insight caution={!valid}>
      {used.length===1?'这句话只说一格。':'删去范围词后，要合看打勾的 '+used.length+' 格。'}
      {valid?(keep[2]?'取整后与句子相符。'+(average===target?'恰好是整数，这里也可以删“约”。':'删去“约”试试，读者会把它当作准确数。'):'这次均值正好吻合。换一格，检查这个写法还能不能用。'):
        !keep[2]&&Math.round(average)===target?'实际均值和 '+target+' 还有差距，写回“约”才贴合记录。':'换了范围，即使取整也得到 '+Math.round(average)+'。恢复范围词，或连数字一起改。'}
    </Insight>
  </>
}

const tales=[
  {dates:['上月','上周','昨天','今天'],lines:['屋顶漏雨，鼓皮湿透了。','我跟师傅重新蒙鼓。','我把修好的鼓搬上台。','开场的鼓声响遍礼堂。'],
   wonder:['湿鼓还敲得响吗？','为什么要换鼓皮？','鼓修好后，演出会顺利吗？','这面鼓登台前经历过什么？'],draft:[3,0,1,2]},
  {dates:['三月','四月','六月','九月'],lines:['我把种子装进纸袋。','妹妹把种子埋进土里。','细藤爬上了窗框。','窗边垂下了一个小葫芦。'],
   wonder:['袋里的种子会长出什么？','埋下的种子能发芽吗？','窗边会结出果实吗？','这只葫芦是怎么种出来的？'],draft:[3,1,0,2]}
]
function Flashback({index}:Sample){
  const {dates,lines,wonder,draft}=tales[index]
  const [order,write]=useState(draft)
  const move=(from:number,to:number)=>{
    if(to<0||to>=order.length)return
    const next=order.slice()
    next.splice(to,0,...next.splice(from,1))
    write(next)
  }
  const jump=order.findIndex((id,i)=>i>0&&order[i-1]>id)
  return <>
    <div className="rdl-caption">试着按发生时间排好四句，再把结局提到开头。日期跟着事件走。</div>
    <ol className="rdl-scenes">
      {order.map((id,i)=><li key={id}>
        <span><b>{dates[id]}</b>{lines[id]}</span>
        <button type="button" aria-label={dates[id]+'上移'} aria-disabled={i===0} onClick={()=>move(i,i-1)}><ArrowUp size={18} aria-hidden="true"/></button>
        <button type="button" aria-label={dates[id]+'下移'} aria-disabled={i===order.length-1} onClick={()=>move(i,i+1)}><ArrowDown size={18} aria-hidden="true"/></button>
      </li>)}
    </ol>
    <div className="rdl-caption">按时间从早到晚看，文中各排第几句？</div>
    <div className="rdl-flow">
      {dates.map((date,id)=><span key={date} data-first={id===order[0]}>{date}<b>第{order.indexOf(id)+1}句</b></span>)}
    </div>
    <Insight>
      {jump<0?'现在是顺叙，从起因读到结果。':order.join()==='3,0,1,2'?'先写结果，再退回开端顺着讲，这是倒叙。':
        '第'+(jump+1)+'句从'+dates[order[jump-1]]+'退回'+dates[order[jump]]+'。再检查后面还有没有跳转。'}
      只读开头，你可能会问“{wonder[order[0]]}”
    </Insight>
  </>
}

const ledgers=[
  {question:'昨天书站实际收到多少本书？',unit:'本',docs:['入库表','清点单','认捐表'],counts:[126,125,160],other:'认捐只说明承诺，不能代替实收。',audit:'同一天的入库与现场清点各自记录。'},
  {question:'今天有多少名选手跑完全程？',unit:'人',docs:['终点表','录像复核','报名表'],counts:[82,82,96],other:'报名者未必跑完全程。',audit:'终点裁判手记与另一组独立回看全程录像，均按选手去重。'}
]
const papers=['校报','晨讯','周刊']
function Chains({index}:Sample){
  const {question,docs,counts,other,audit,unit}=ledgers[index]
  const [refs,setRefs]=useState([0,3,4])
  const [open,read]=useState([true,true,true])
  const names=[...docs,...papers]
  // Each report may quote only an earlier item. Every path therefore ends at a record.
  const paths=refs.map((_,i)=>{
    const path=[i+docs.length]
    let link=refs[i]
    while(link>=docs.length){
      path.push(link)
      link=refs[link-docs.length]
    }
    return {path:[...path,link],root:link}
  })
  const roots=[...new Set(paths.map(x=>x.root))]
  const valid=roots.filter(id=>open[id]&&id!==2)
  const broken=roots.some(id=>!open[id])
  const otherRecord=valid[0]===0?1:0
  return <>
    <div className="rdl-sheet"><b>{question}</b> {audit}</div>
    <div className="rdl-caption">点原件可遮住或恢复。下方改动每篇稿件的引用，沿箭头追到记录。</div>
    <div className="rdl-records">{docs.map((doc,i)=>
      <button type="button" key={doc} aria-pressed={open[i]} aria-label={(open[i]?'遮住':'恢复')+doc} onClick={()=>read(open.map((v,j)=>j===i?!v:v))}>
        {doc}<b>{open[i]?counts[i]+unit:'缺原件'}</b>
      </button>)}
    </div>
    {paths.map(({path,root},i)=>
      <div key={i} className="rdl-chain">
        <label>{papers[i]}引
          <select aria-label={papers[i]+'引用的材料'} value={refs[i]} onChange={e=>setRefs(refs.map((v,j)=>i===j?Number(e.target.value):v))}>
            {names.slice(0,docs.length+i).map((name,j)=><option key={name} value={j}>{name}</option>)}
          </select>
        </label>
        <div data-gap={!open[root]||root===2}>
          {path.map((id,j)=><span key={id}>{j!==0&&<b>→</b>}{names[id]}</span>)}　
          <span>{!open[root]?'待核':root===2?'口径不同':counts[root]+unit}</span>
        </div>
      </div>)}
    <div className="rdl-note">3 篇稿件追到 {roots.length} 份记录。能核对问题的有 <b>{valid.length} 份</b>，{valid.length?valid.map(id=>docs[id]).join('、'):'都还缺依据'}。</div>
    <Insight caution={broken||roots.includes(2)||valid.length!==2||counts[0]!==counts[1]}>
      {broken&&'原件被遮住，沿用它的稿件都暂时无法核实。'}
      {roots.includes(2)&&other}
      {valid.length===2?(counts[0]===counts[1]?'两条独立记录给出同一结果，可以相互印证，仍须核对人名。':'两条独立记录相差 '+Math.abs(counts[1]-counts[0])+unit+'，回查明细，不能按转载篇数投票。'):
        valid.length===1?'沿用同一原件只算一次。'+(roots.includes(otherRecord)?'恢复'+docs[otherRecord]+'，再比较两份记录。':'让一篇改引'+docs[otherRecord]+'，再核对原件。'):'先让稿件指向能回答问题的原件，并把它打开。'}
    </Insight>
  </>
}

const comparisons=[
  {actor:'书店',metric:'周末售书',unit:'本',names:['海报','价格'],changes:['换新海报','全场打折'],prior:100,later:130,step:5,more:'保持折扣相同，随机给相似门店分配新旧海报。'},
  {actor:'阅览室',metric:'午间到访',unit:'人',names:['靠垫','书目'],changes:['添上靠垫','新书上架'],prior:52,later:64,step:2,more:'各区放相同的书，随机安排哪些区添靠垫。'}
]
const signed=(n:number)=>n<0?'−'+Math.abs(n):n===0?'0':'＋'+n
function Causality({index}:Sample){
  const {actor,metric,unit,names,changes,prior,later,step,more}=comparisons[index]
  const difference=later-prior
  const [first,set]=useState(0)
  const [active,alter]=useState([true,true])
  const impacts=[first,difference-first]
  const model=prior+impacts.reduce((sum,n,i)=>sum+(active[i]?n:0),0)
  const count=active.filter(Boolean).length
  const which=active[0]?0:1
  const button=(i:number)=><button type="button" aria-pressed={active[i]} aria-label={(active[i]?'撤回':'加回')+changes[i]}
    onClick={()=>alter(active.map((on,j)=>j===i?!on:on))}>{changes[i]}</button>
  return <>
    <div className="rdl-caption">记录里两件事同时发生。先拖动滑杆，试着解释同一组数。再点词撤回一项，看看还缺哪条记录。</div>
    <div className="rdl-sheet">{actor}这周{button(0)}，同时{button(1)}。</div>
    <div className="rdl-mix">
      <label>假设只有这两项起作用，影响直接相加
        <input type="range" min={-2*step} max={difference+2*step} step={step} value={first}
          aria-label={'假设'+names[0]+'带来的变化'} aria-valuetext={signed(first)+unit} onChange={e=>set(Number(e.target.value))}/>
      </label>
      <div className="rdl-head"><b>{names[0]} {signed(first)} {unit}</b><b>{names[1]} {signed(impacts[1])} {unit}</b></div>
    </div>
    <div className="rdl-caption">{metric}，实心条是原记录，斜纹条按假设计算。</div>
    {[prior,later,model].map((value,i)=>
      <div className="rdl-bar" key={i} data-draft={i===2}>
        {['上周','本周','模拟'][i]}<span aria-hidden="true"><i style={{width:value/(later+2*step)*100+'%'}}/></span><b>{value} {unit}</b>
      </div>)}
    <div className="rdl-note">
      {count===2?'两项都改':count===1?'只改'+names[which]:'两项都不改'}
      <b className="rdl-equation">{prior}{impacts.map((n,i)=>active[i]?' '+(n===0?'＋0':signed(n)):'').join('')} ＝ {model} {unit}</b>
    </div>
    <Insight>
      {count===2?'从上周到本周多了 '+difference+unit+'。即使把'+names[0]+'的影响设为 '+signed(first)+unit+' 也说得通，单凭先后无法归因。':
        count===1?'只改'+names[which]+'会得到 '+model+unit+'，这只是推算。拖动滑杆，原记录不变，推算却会变。':'在这个简化模型里，两项都撤回就回到上周。现实中还可能有其他变化。'}
      {' 想单看'+names[0]+'的作用，可以这样比较。'+more}
    </Insight>
  </>
}

const verses=[
  {words:['月光','把','晚归的船','牵进','港湾'],
   questions:['月光要做什么？','“把”后面会接什么？','船将被引向哪里？','究竟牵进哪里？'],
   readings:['先让月光占满一行，等下行再看它做什么。','停在“把”上会悬着一口气，朗读时可短停，别切断它和船的联系。','先把船的“晚归”读足，下行才有牵引的动作。','“牵进”之后缺一个去处，下行只留“港湾”，落点更醒目。']},
  {words:['小站','把','最后一声汽笛','留给','群山'],
   questions:['小站会怎样？','要把什么留下？','汽笛声会去哪里？','留给谁？'],
   readings:['小站先单独出现，下行才听到汽笛。','“把”引出后面的事物，停得太久容易割断语意。','让“汽笛”落在行尾，稍停可以拉长声音消失前的一瞬。','停在“留给”，下行只剩接住声音的群山。']}
]
function LineBreak({index}:Sample){
  const {words,questions,readings}=verses[index]
  const [fixed,save]=useState(1)
  const [cut,move]=useState(3)
  const [covered,cover]=useState(false)
  return <>
    <div className="rdl-caption">{covered?'只读两稿的第一行，想想下行会回答什么。':<>原句　{words.join('')}。移动乙稿的换行，再把两稿的第一行各读一遍。</>}</div>
    <div className="rdl-columns">
      {[fixed,cut].map((end,i)=><div className="rdl-poem" key={i}>
        <div><b>{i?'乙稿 · 试排':'甲稿 · 留样'}</b><CornerDownLeft size={17} aria-hidden="true"/></div>
        <p>
          <span>{words.slice(0,end-1).join('')}<mark>{words[end-1]}</mark></span>
          {covered?<span className="rdl-cover">……</span>:<span>{words.slice(end).join('')}</span>}
        </p>
      </div>)}
    </div>
    <Step before="换行往前移" after="换行往后移" value={cut} min={1} max={words.length-1} change={move}>
      乙稿停在“{words[cut-1]}”
    </Step>
    <div className="rdl-row">
      <button type="button" aria-pressed={covered} onClick={()=>cover(!covered)}>{covered?'读下行':'遮住下行'}</button>
      <button type="button" onClick={()=>save(cut)} disabled={fixed===cut}>将乙稿存为甲稿</button>
    </div>
    <Insight>
      {fixed===cut?'两稿现在分行相同，移一移乙稿。':
        covered?'只看上行，甲稿让人想问，'+questions[fixed-1]+'乙稿呢？'+questions[cut-1]:
        '甲稿停在“'+words[fixed-1]+'”，乙稿停在“'+words[cut-1]+'”。'+readings[cut-1]}
    </Insight>
  </>
}

const memories=[
  {title:'接力名单',times:['清晨','午休','傍晚'],actions:['我坐在门槛上系鞋带。','我把接力棒在手里转了两圈。','我站在操场的起跑线上。'],
   clue:'我这时才打开队长发来的名单。',secret:'我被排在第一棒。',echo:'我想起了名单上的安排。'},
  {title:'回家时间',times:['周一','周三','周五'],actions:['我把院门的铁锈擦掉。','我洗好两双筷子。','我把门口的灯打开。'],
   clue:'我这时才听到姐姐的留言。',secret:'她周六就回家。',echo:'姐姐的留言在我耳边响起。'}
]
function Reveal({index}:Sample){
  const {title,times,actions,clue,secret,echo}=memories[index]
  const [moments,set]=useState([2,0])
  const [actor,reader]=moments
  return <>
    <div className="rdl-caption">《{title}》是一段事后回忆。分别点两组时间，移动“我”得到消息和读者看到答案的时刻。</div>
    <div className="rdl-dual">
      {moments.map((moment,j)=><div key={j}>
        <b>{j?'读者看见答案':'当时的“我”得到消息'}</b>
        <div className="rdl-track" data-reader={j===1}>
          {times.map((time,i)=><button type="button" key={time} data-known={i>=moment} aria-pressed={i===moment}
            aria-label={(j?'读者':'我')+'在'+time+'得知'} onClick={()=>set(moments.map((v,k)=>k===j?i:v))}>
            {time}<span>{i===moment?'刚得知':i<moment?'还不知':'已知道'}</span>
          </button>)}
        </div>
      </div>)}
    </div>
    <div className="rdl-sheet rdl-draft">
      {times.map((time,i)=><p key={time}>
        <b>{time}</b>，{actions[i]}
        {actor===i&&<ins>{clue}</ins>}
        {reader===i&&<mark>{reader<actor?'后来我才知道，':reader>actor?echo:''}{secret}</mark>}
      </p>)}
    </div>
    <Insight>
      {actor===reader?'消息和内容在'+times[actor]+'同时出现。读者跟着当时的“我”一起揭开答案。':
        reader<actor?'读者在'+times[reader]+'先知道，人物要到'+times[actor]+'才知道。“后来我才知道”交代了回忆者为何能提前透露。':
          '“我”在'+times[actor]+'已得到消息，叙述却把内容留到'+times[reader]+'才说。中间的动作可以让读者猜测。'}
    </Insight>
  </>
}

const groups=[
  {word:'三个',n:3,place:'学校',role:'老师',places:'三所学校',people:'三位老师'},
  {word:'两个',n:2,place:'车队',role:'司机',places:'两支车队',people:'两位司机'}
]
function Brackets({index}:Sample){
  const {word,n,place,role,places,people}=groups[index]
  const [left,bracket]=useState(true)
  const [members,assign]=useState([1,1,n-2])
  const count=members.filter(v=>v>0).length
  const total=members.reduce((a,b)=>a+b,0)
  const fits=[count===n,total===n]
  const chosen=left?0:1
  const meanings=['来自'+places+'的'+role,'任职于'+place+'的'+people]
  function change(i:number,delta:number){
    assign(members.map((v,j)=>i===j?Math.min(3,Math.max(0,v+delta)):v))
  }
  return <>
    <div className="rdl-parse" role="img" aria-label={left?'（'+word+place+'）的'+role:word+'（'+place+'的'+role+'）'}>
      {left?<><mark>{word}{place}</mark>的{role}</>:<>{word}<mark>{place}的{role}</mark></>}
    </div>
    <div className="rdl-row">
      <button type="button" onClick={()=>bracket(!left)}><ArrowLeftRight size={16} aria-hidden="true"/>括号移到{left?'右':'左'}边</button>
      <button type="button" onClick={()=>assign(left?[2,1,n-2]:[n,0,0])}>造一个只合此意的例子</button>
    </div>
    <div className="rdl-caption">增减各{place}到场的{role}。每人只属于一{index?'支车队':'所学校'}，没派人的不计入。</div>
    {members.map((v,i)=>{
      const label=['甲','乙','丙'][i]+place
      return <div className="rdl-group" key={label}>
        <b>{label}<br/>{v} 人</b>
        <button type="button" aria-label={label+'减一人'} aria-disabled={v===0} onClick={()=>change(i,-1)}>−</button>
        <div className="rdl-people" aria-hidden="true">
          {v===0?'空':Array.from({length:v},(_,j)=>
            <svg key={j} viewBox="0 0 28 36">
              <path fill={['#317e75','#3f67ad','#a16126'][i]} d="M2 33V26Q2 17 14 17Q26 17 26 26V33Z"/>
              <circle cx="14" cy="9" r="7" fill="#ffdfac" stroke="#714b3e" strokeWidth="1.5"/>
              <path fill="#664438" d="M7 9C8-1 20-1 21 9L14 5Q10 8 7 9Z"/>
              <path fill="none" stroke="#fff" strokeWidth="2" d="M10 18L14 23L18 18"/>
            </svg>)}
        </div>
        <button type="button" aria-label={label+'加一人'} aria-disabled={v===3} onClick={()=>change(i,1)}>＋</button>
      </div>
    })}
    <div className="rdl-pair rdl-meanings">
      {meanings.map((phrase,i)=><div key={phrase} className="rdl-interpret" data-fit={fits[i]} data-current={i===chosen}>
        {phrase}<b>{i===0?count+(index?' 支车队':' 所学校'):total+' 人'} · {fits[i]?'符合':'不符'}</b>
      </div>)}
    </div>
    <Insight caution={!fits[chosen]}>
      这次“{word}”数的是{left?place:role}。
      {fits[0]&&fits[1]?'现在两种意思都说得通。给已有人的'+place+'再加一人，看看哪种读法还成立。':
        fits[chosen]?'这个例子只符合当前读法。只移括号，人数不动，检验另一种读法。':
          '当前读法需要'+(left?places+'都有人到场':people+'到场')+'。'+(fits[1-chosen]?'另一种分组倒是符合。':'试调各组人数。')}
    </Insight>
  </>
}

type Entry={text:string,original?:string,note?:boolean,wanted:boolean,why:string}
const corpus:{word:string,variant:string,meaning:string,rows:Entry[]}[]=[
  {word:'书',variant:'書',meaning:'书籍',rows:[
    {text:'架上有书三百卷。',wanted:true,why:'按卷计数，指书籍。'},
    {text:'借書十冊。',wanted:true,why:'所借之物以册计。'},
    {text:'取笔书其姓名。',wanted:false,why:'这里的“书”是写的动作。'},
    {text:'书，指藏书。',wanted:false,note:true,why:'编者所加，不在正文中。'},
    {text:'藏晝滿樓。',original:'藏書滿樓。',wanted:true,why:'楼中所藏为书籍。'}
  ]},
  {word:'画',variant:'畫',meaning:'图画',rows:[
    {text:'以炭画地为界。',wanted:false,why:'画地是个动作。'},
    {text:'壁上懸畫一幅。',wanted:true,why:'悬挂的一幅是图画。'},
    {text:'此画为山水图。',wanted:false,note:true,why:'这是编者说明。'},
    {text:'得古画一卷。',wanted:true,why:'所得之物是画卷。'},
    {text:'展晝於案。',original:'展畫於案。',wanted:true,why:'在桌上展开放置的是一幅画。'}
  ]}
]
function Concordance({index}:Sample){
  const {word,variant,meaning,rows}=corpus[index]
  const [query,search]=useState(word)
  const [fold,convert]=useState(false)
  const [body,restrict]=useState(false)
  const [audit,compare]=useState(false)
  const [excluded,exclude]=useState<number[]>([])
  const [amended,amend]=useState(false)
  const normalize=(s:string)=>fold?s.replaceAll(variant,word):s
  const key=normalize(query.trim())
  const records=rows.map((row,i)=>{
    const line=amended&&row.original?row.original:row.text
    const at=normalize(line).indexOf(key)
    const hit=key.length>0&&at>=0&&!(body&&row.note)
    const used=hit&&!excluded.includes(i)
    return {...row,line,at,hit,used,i}
  })
  const hits=records.filter(r=>r.hit).length
  const used=records.filter(r=>r.used).length
  const missed=records.filter(r=>r.wanted&&!r.hit).length
  const dropped=records.filter(r=>r.wanted&&r.hit&&!r.used).length
  const extras=records.filter(r=>r.used&&!r.wanted).length
  return <>
    <div className="rdl-caption">五句仿古材料，按句统计。只留正文里“{word}”指{meaning}的句子。试改检索词、剔除误检，再对照底稿。</div>
    <div className="rdl-query">
      <input type="text" value={query} maxLength={8} placeholder="输入检索词" aria-label="检索词" onChange={e=>search(e.target.value)}/>
      <button type="button" aria-pressed={fold} onClick={()=>convert(!fold)}>{fold?'✓ ':''}{word}{variant}同搜</button>
      <button type="button" aria-pressed={body} onClick={()=>restrict(!body)}>{body?'✓ ':''}只查正文</button>
    </div>
    <div className="rdl-note">匹配 {hits} 句，剔除 {hits-used} 句，<b>保留 {used} 句</b>。改检索词会保留手动剔除的标记。</div>
    {records.map(({i,original,line,note,at,hit,used,wanted,why})=>{
      const removed=excluded.includes(i)
      const head=(i+1)+' · '+(note?'注文':'正文')
      return <div className="rdl-source" key={i} data-hit={hit} data-gap={audit&&wanted!==used}>
        <div className="rdl-line">
          <span>{head} · {hit?(removed?'已剔除':'命中'):body&&note?'范围外':'未命中'}</span>
          <div>{hit?<>{line.slice(0,at)}<mark>{line.slice(at,at+key.length)}</mark>{line.slice(at+key.length)}</>:line}</div>
        </div>
        <button type="button" aria-label={(removed?'恢复':'剔除')+'第'+(i+1)+'句'} disabled={!hit&&!removed}
          onClick={()=>exclude(removed?excluded.filter(id=>id!==i):[...excluded,i])}>{removed?'恢复':'剔除'}</button>
        {audit&&<div className="rdl-compare">
          <div>
            <b>底稿　{original??line}</b>
            {wanted?(used?'应保留':hit?'误删':'漏检'):used?'误检':'不计'}　{why}
          </div>
          {original&&<button type="button" onClick={()=>amend(!amended)}>{amended?'还原录文':'校正录文'}</button>}
        </div>}
      </div>
    })}
    <button className="rdl-check" type="button" aria-pressed={audit} onClick={()=>compare(!audit)}><Telescope size={17} aria-hidden="true"/>{audit?'收起底稿':'逐句核对底稿'}</button>
    {audit&&key&&<div className="rdl-caption">本次查“{query.trim()}” · {fold?word+variant+'同搜':'逐字匹配'} · {body?'仅正文':'正文与注文'} · {amended?'第 5 句已校正':'原录文'}</div>}
    <Insight caution={audit&&missed+dropped+extras>0}>
      {!key?'输入一个字或短语，检查录文里哪些句子含有它。':audit?
        <>漏检 {missed} 句，误删 {dropped} 句，保留的误检 {extras} 句。
          {missed?(fold&&amended?'试用单字检索，长词可能漏掉别的搭配。':'比较繁简写法，再核对录文是否认错字。'):
            dropped?'恢复误删的正例。':extras?'检查命中词的用法和正文边界，排除无关句子。':'这五句已核清。结论只覆盖这份模拟材料，换版本需要再查。'}
        </>:
        <>当前保留 {used} 句。没搜到的句子也在上面，读一读，留意繁简写法和识别错误。</>}
    </Insight>
  </>
}

export const activities={
  'language-qualifier':lesson('删掉限定词，数字还合适吗？',Scope),
  'language-flashback':lesson('给同一个故事换开头',Flashback),
  'language-independent':lesson('沿着稿件找到原始记录',Chains),
  'language-causal':lesson('同样的增量，能有几种解释？',Causality),
  'language-linebreak':lesson('只移换行，听两次停顿',LineBreak),
  'language-adapt':lesson('移一移，看谁先知道',Reveal),
  'language-brackets':lesson('让一组人检验两种分法',Brackets),
  'language-search-text':lesson('检索录文，拿底稿查漏辨误',Concordance)
}
