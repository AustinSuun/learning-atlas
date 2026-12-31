import {useState,type ReactNode,type ComponentType} from 'react'
import {ArrowDown,ArrowLeftRight,BookOpen,MessageCircle,PenLine,RefreshCw,Shuffle} from 'lucide-react'
import './readingClues.css'

type Page={page:number}
type Mood='plain'|'good'|'warm'
type Pair<T>=[T,T]
const toggle=(values:number[],i:number)=>values.includes(i)?values.filter(v=>v!==i):[...values,i]
const alternate=(i:number)=>i===0?1:0

function Book({title,guide,Task}:{title:string,guide:string,Task:ComponentType<Page>}){
  const [page,open]=useState(0)
  return <div className="rcl-lab">
    <div className="rcl-head">
      <strong>{title}</strong>
      <button type="button" className="rcl-small" onClick={()=>open(alternate(page))}><Shuffle size={15} aria-hidden="true"/>换一篇 {page+1}/2</button>
    </div>
    <div>{guide}</div>
    <Task key={page} page={page}/>
  </div>
}
function Title({children,pen=false}:{children:ReactNode,pen?:boolean}){
  const Icon=pen?PenLine:BookOpen
  return <div className="rcl-title"><Icon size={17} aria-hidden="true"/>{children}</div>
}
function Clue({mode='plain',talk,children}:{mode?:Mood,talk:string,children:ReactNode}){
  return <>
    <div className="rcl-note" data-mode={mode} role="status" aria-atomic="true">{children}</div>
    <div className="rcl-talk"><MessageCircle size={17} aria-hidden="true"/><div><b>一起聊</b>{talk}</div></div>
  </>
}
function Swap({children,doIt}:{children:ReactNode,doIt:()=>void}){
  return <button type="button" onClick={doIt}><ArrowLeftRight size={16} aria-hidden="true"/>{children}</button>
}
function Options({name,labels,at,onPick}:{name:string,labels:string[],at:number,onPick:(i:number)=>void}){
  return <div className="rcl-tools" role="group" aria-label={name}>{labels.map((label,i)=>
    <button type="button" key={label} aria-pressed={i===at} onClick={()=>onPick(i)}>{label}</button>)}</div>
}

const wordPairs=[
  {
    name:'晨读前的教室',
    words:['陆续','连续'],
    meaning:['不同的人或事情有先有后','接连发生，中间没有停'],
    lines:[
      {left:'同学们',right:'走进教室。',detail:'小安刚到，隔了几分钟小雨才来。',why:'到校有先有后'},
      {left:'小安',right:'读了三遍开场白。',detail:'读完一遍，他不歇气又接着读。',why:'三遍一口气读完'},
    ],
    talk:'一人说“大家陆续进门”，另一人接一句，让人听出大家进门有先有后。再试试“连续敲门”。',
  },
  {
    name:'讲台边的两个人',
    words:['耐心','仔细'],
    meaning:['愿意花时间，不厌烦','留心细处，不疏漏'],
    lines:[
      {left:'林老师',right:'地教我打结。',detail:'我拆了又系，她一遍遍讲给我听。',why:'反复教，也不厌烦'},
      {left:'我',right:'地检查绳结。',detail:'连藏在背面的小线头也看过了。',why:'细小的地方也没漏掉'},
    ],
    talk:'一个人能既耐心又仔细吗？请各补一个小动作，让对方听出你想强调哪一面。',
  },
]
function WordPair({page}:Page){
  const {name,words,meaning,lines,talk}=wordPairs[page]
  const [choices,place]=useState([1,0])
  const [marked,underline]=useState<number[]>([])
  const [current,point]=useState(0)
  const [compared,compare]=useState(false)
  const swap=(i:number)=>{place(choices.map((v,k)=>i===k?alternate(v):v));point(i);compare(true)}
  const changed=choices[current]!==current
  return <>
    <div className="rcl-paper">
      <Title>{name} · 试读稿</Title>
      {lines.map((s,i)=><div className="rcl-unit" key={i}>
        {s.left}<button type="button" className="rcl-intext" aria-label={'第'+(i+1)+'句换词，当前是'+words[choices[i]]} onClick={()=>swap(i)}>
          {words[choices[i]]}<RefreshCw size={13} aria-hidden="true"/>
        </button>{s.right}
        <button type="button" className="rcl-under" aria-pressed={marked.includes(i)} aria-label={'画线索，'+s.detail} onClick={()=>{underline(toggle(marked,i));point(i)}}>{s.detail}</button>
      </div>)}
      <div className="rcl-tools"><Swap doIt={()=>{place([choices[1],choices[0]]);compare(true)}}>两处对调</Swap></div>
    </div>
    <div className="rcl-edit">
      <Title pen>同一句，两种读法</Title>
      <Options name="对照句" labels={lines.map(l=>l.left+'这一句')} at={current} onPick={point}/>
      <div className="rcl-vs">{words.map((w,i)=><div key={w} className="rcl-summary">
        <div className="rcl-words">{lines[current].left}<b className="rcl-mark">{w}</b>{lines[current].right}</div>
        <small>{meaning[i]}</small>
      </div>)}</div>
    </div>
    <Clue talk={talk} mode={!marked.includes(current)?'plain':changed?'warm':'good'}>
      {!marked.includes(current)?'读完“'+lines[current].left+'”这一句，再点它后面的短句画出线索。':
        '“'+lines[current].detail.slice(0,-1)+'”写出'+lines[current].why+'。'+(changed?'想突出这点，可换用“'+words[current]+'”。现在的“'+words[choices[current]]+'”更强调'+meaning[choices[current]]+'。':
        '用“'+words[current]+'”能突出这点。'+(compared?'另一个词让你注意到什么？':'再点蓝字，听听侧重点有什么变化。'))}
    </Clue>
  </>
}
function Synonym(){return <Book title="换一个词，听听差别" guide="点蓝字换词，点后面的短句画线。把两种读法都读给身边的人听。" Task={WordPair}/>}

const animals=[
  {
    names:['小羊','小鸭'],start:'小羊跟着小鸭走到池塘边。',action:'低下了头',
    details:['咩咩地叫了两声','拍了拍两只翅膀'],reasons:['小羊会咩咩叫','小鸭有翅膀，小羊没有'],
    talk:'把两个名字的前后位置调换，再读有“翅膀”的一句。离“它”近的名字一定就是答案吗？',
  },
  {
    names:['小狗','小猫'],start:'小狗和小猫一起跑进餐厅。',action:'停在了椅子旁',
    details:['汪汪地叫了起来','喵喵地叫了一声'],reasons:['汪汪是常见的狗叫声','喵喵是常见的猫叫声'],
    talk:'如果把叫声改成“摇了摇尾巴”，谁还能做这个动作？试着改写原句，让听的人不必猜。',
  },
]
function NameTest({page}:Page){
  const {names,start,action,details,reasons,talk}=animals[page]
  const [choice,replace]=useState(-1)
  const [detail,add]=useState(-1)
  const [seen,remember]=useState<number[]>([])
  const suffix=detail<0?'。':'，'+details[detail]+'。'
  const name=choice<0?'它':names[choice]
  return <>
    <div className="rcl-paper">
      <Title>先把名字放回去</Title>
      <div>{start}<b className="rcl-mark">{name}</b>{action}{detail<0?'。':<>，<b className="rcl-extra">{details[detail]}</b>。</>}</div>
      <div className="rcl-tools" role="group" aria-label="替换它">
        {names.map((n,i)=><button type="button" key={n} aria-pressed={choice===i} onClick={()=>{replace(i);remember(seen.includes(i)?seen:[...seen,i])}}>{n}</button>)}
        <button type="button" aria-pressed={choice<0} onClick={()=>replace(-1)}>写回“它”</button>
      </div>
    </div>
    <div className="rcl-edit">
      <Title pen>给原句接上动作</Title>
      <Options name="续写" labels={['只读原句',...details]} at={detail+1} onPick={i=>add(i-1)}/>
      <div className="rcl-stack">{names.map((n,i)=><div className="rcl-trace" key={n}>
        <b>{n}</b>{action}{suffix}<br/>
        <small>{!seen.includes(i)?'点名字试读':detail<0?'这个动作说得通':detail===i?'和补写的动作相合':'再核对补写的动作'}</small>
      </div>)}</div>
    </div>
    <Clue talk={talk} mode={detail<0||choice<0?'plain':choice===detail?'good':'warm'}>
      {detail<0?(seen.length<2?'把两个名字轮流代入。谁能“'+action+'”？':'两种读法都通。只凭原句还不能确定“它”是谁。试着接上一个动作。'):
        choice<0?'先看新接的动作，再替换“它”。':reasons[detail]+'。'+(choice===detail?'加上这条线索后，读成“'+name+'”更合适。':'在普通的动物观察里，“'+name+'”很难做出这个动作。试试另一个名字。')}
    </Clue>
  </>
}
function Referent(){return <Book title="把“它”换回名字" guide="原句有两种读法。试读两个名字，再补写动作，看判断会不会变。" Task={NameTest}/>}

const events=[
  {
    parts:['读书会搬到了教室里','操场上积了水','小雨带来一本画册'],
    source:'小雨带来一本画册。读书会搬到了教室里，因为操场上积了水。',
    cause:1,effect:0,extra:2,why:'场地有积水，大家才换到室内',
    talk:'把“因为”前后的内容换个位置，仍然说清同一件事。画册也在场，它能解释换地点吗？',
  },
  {
    parts:['窗边的风吹翻了纸页','午休铃响了','小林用石头压住了书角'],
    source:'午休铃响了。因为窗边的风吹翻了纸页，所以小林用石头压住了书角。',
    cause:0,effect:2,extra:1,why:'风翻动书页，压住书角能让书页留在原处',
    talk:'如果午休铃没响，风仍然吹着，小林还可能压住书角吗？回到原文找你的依据。',
  },
]
function LinkEvents({page}:Page){
  const {parts,source,cause,effect,extra,why,talk}=events[page]
  const [chain,put]=useState<Pair<number>>([-1,-1])
  const [focus,select]=useState(0)
  const [back,reverse]=useState(false)
  const [a,b]=chain
  function insert(i:number){
    if(chain[alternate(focus)]===i){put([b,a])}
    else put(focus?[a,i]:[i,b])
    select(alternate(focus))
  }
  const complete=a>=0&&b>=0
  const matches=a===cause&&b===effect
  const left=<b className="rcl-mark">{parts[a]??'〔原因〕'}</b>
  const right=<b className="rcl-extra">{parts[b]??'〔结果〕'}</b>
  return <>
    <div className="rcl-paper"><Title>原文</Title><div>{source}</div></div>
    <div className="rcl-edit">
      <div className="rcl-chain">
        {['原因 · 为什么','结果 · 发生什么'].flatMap((name,i)=>[
          ...(i?[<ArrowDown key="arrow" size={20} aria-hidden="true"/>]:[]),
          <div key={name} className="rcl-slot">
            <button type="button" aria-pressed={focus===i} onClick={()=>select(i)}>
              <span><b>{name}</b><br/>{parts[chain[i]]||'待放入'}</span>
            </button>
          </div>,
        ])}
      </div>
      <small>下一张放进{focus?'结果':'原因'}格。点格子能改放的位置。</small>
      <div className="rcl-list">{parts.map((s,i)=><button type="button" key={i} className="rcl-take" aria-pressed={chain.includes(i)} onClick={()=>insert(i)}>
        {s}<span className="rcl-tag">{a===i?'原因':b===i?'结果':'放入'}</span>
      </button>)}</div>
      <div className="rcl-tools"><Swap doIt={()=>put([b,a])}>对调两格</Swap></div>
    </div>
    <div className="rcl-summary">
      <div className="rcl-boxhead"><Title pen>回读</Title><button type="button" className="rcl-small" onClick={()=>reverse(!back)}>{back?'先说原因':'先说结果'}</button></div>
      <div className="rcl-words">{back?<>{right}，是因为{left}。</>:<>因为{left}，所以{right}。</>}</div>
    </div>
    <Clue mode={matches?'good':complete?'warm':'plain'} talk={talk}>
      {chain.includes(extra)?'“'+parts[extra]+'”也发生了，但原文没有说它和另一件事有因果关系。点它所在的格子再换一张。':
        !complete?'回原文问一句“为什么'+parts[effect]+'？”把能回答这句问话的事放进原因格。':
        matches?why+'。换成先说结果，原因和结果的关系仍然一样。':
        '这样说成了“'+parts[a]+'”引起“'+parts[b]+'”。看看原文“因为”后面写的是什么，试着对调两格。'}
    </Clue>
  </>
}
function Cause(){return <Book title="把原因和结果接起来" guide="挑两张纸条放进两格，再换个语序读。剩下的一张也在原文里。" Task={LinkEvents}/>}

const contrasts=[
  {
    thing:'这本图册',begins:['足有两指厚','只有薄薄几页'],ends:['很沉','很轻'],
    intro:'拿在手里',why:'图册厚，常会让人先想到分量重',other:'图册薄，常会让人先想到分量轻',
    unknown:'纸张是什么材料',talk:'有人看见厚图册也会猜它很轻吗？说说你凭什么猜。原句能确定它用了哪种纸吗？',
  },
  {
    thing:'这只纸船',begins:['折得歪歪扭扭','折得左右匀称'],ends:['打起了转','直直地向前漂去'],
    intro:'一放进水里',why:'船身歪，可能会让人担心它打转',other:'船身匀称，可能会让人猜它能直着漂',
    unknown:'水流有没有帮忙',talk:'请一人只念开头，另一人接出意外的后半句。换成“果然”时，你会怎样改结尾？',
  },
]
function CompareTurn({page}:Page){
  const {thing,begins,ends,intro,why,other,unknown,talk}=contrasts[page]
  const [front,describe]=useState(0)
  const [end,finish]=useState(1)
  const [word,join]=useState(0)
  const unexpected=front!==end
  const linked=unexpected===(word===0)
  const original=front===0&&end===1&&word===0
  return <>
    <div className="rcl-paper"><Title>原句</Title><div>{thing}{begins[0]}，{intro}却{ends[1]}。</div></div>
    <div className="rcl-edit">
      <Title pen>改写台 · 点带箭头的词句</Title>
      <div className="rcl-words">{thing}<button type="button" className="rcl-intext" onClick={()=>describe(alternate(front))}>
        {begins[front]}<RefreshCw size={13} aria-hidden="true"/></button>，{intro}
        <button type="button" className="rcl-intext" onClick={()=>join(alternate(word))}>{word?'果然':'却'}<RefreshCw size={13} aria-hidden="true"/></button>
        <button type="button" className="rcl-intext" onClick={()=>finish(alternate(end))}>{ends[end]}<RefreshCw size={13} aria-hidden="true"/></button>。
      </div>
      <div className="rcl-vs">
        <div className="rcl-summary"><small>按开头试猜</small><strong>{ends[front]}</strong></div>
        <div className="rcl-summary"><small>{original?'原句实际写的':'这次改写的结果'}</small><strong>{ends[end]}</strong></div>
      </div>
      <div className="rcl-faint">{front?other:why}。先按这个预想比较。</div>
    </div>
    <Clue talk={talk} mode={linked?'good':'warm'}>
      {unexpected?(linked?'预想和结果相反，“却”提醒我们留心这处变化。':'结果和预想相反。“果然”通常接应预想，试换连接词或结尾。'):
        linked?'“果然”接住了开头的预想。和原句对照，意外的感觉还在吗？':'按这个预想，结果没有转弯。“却”显得突然，试换一个结尾。'}
      {original?'至于'+unknown+'，原句没交代。':''}
    </Clue>
  </>
}
function Turning(){return <Book title="换掉“却”，对照前后" guide="改开头、换连接词或改结果。每次只改一处，再把整句连起来读。" Task={CompareTurn}/>}
const paragraphs=[
  {
    head:'周六，几位家长来到学校。',
    who:'几位家长',wide:'全校家长',
    details:['他们给操场边装了长椅。','又给走廊里的书架安了挡板。','还在楼梯口贴了楼层标志。'],
    short:['装长椅','给书架安挡板','贴楼层标志'],
    group:'为校园添了几样方便大家的设施',
    talk:'请家长说一句没提“长椅”的大意。再让孩子找一找，哪几个字也能把长椅包括进去？',
  },
  {
    head:'午休时，五年级一班在小广场办活动。',
    who:'五年级一班',wide:'五年级所有班级',
    details:['有人带低年级同学猜谜语。','有人陪他们玩跳房子。','还有人教他们折纸船。'],
    short:['带低年级同学猜谜语','陪低年级同学跳房子','教低年级同学折纸船'],
    group:'为低年级同学组织了几种午休活动',
    talk:'试把“活动”换成“体育游戏”。原文里哪几件事会被漏掉？再想一个能一起概括它们的说法。',
  },
]
function Summary({page}:Page){
  const {head,who,wide,details,short,group,talk}=paragraphs[page]
  const [kept,keep]=useState<number[]>([0])
  const [compact,shrink]=useState(false)
  const [scope,choose]=useState(0)
  const full=kept.length===details.length
  const listed=short.filter((_,i)=>kept.includes(i)).join('、')
  const omitted=short.filter((_,i)=>!kept.includes(i))
  const useGroup=compact&&kept.length>1
  return <>
    <div className="rcl-wrap">
      <div className="rcl-paper">
        <Title>原文 · 点句子取材料</Title>
        <div>{head}</div>
        {details.map((line,i)=><button type="button" key={line} className="rcl-snip" aria-pressed={kept.includes(i)} onClick={()=>keep(toggle(kept,i))}>
          <span className="rcl-tag">{kept.includes(i)?'已取':'取用'}</span>{line}
        </button>)}
      </div>
      <div className="rcl-edit">
        <Title pen>把材料收成一句话</Title>
        <Options name="谁做的" labels={[who,wide]} at={scope} onPick={choose}/>
        <Options name="怎么说" labels={['列出小事','合用一个说法']} at={Number(compact)} onPick={i=>shrink(!!i)}/>
        <div className="rcl-summary">
          <div className="rcl-words"><b className={scope?'rcl-extra':'rcl-mark'}>{scope?wide:who}</b>{kept.length?useGroup?group:listed:'〔做了什么〕'}。</div>
          <div className="rcl-scope" aria-hidden="true">{short.map((s,i)=><span key={s} data-kept={kept.includes(i)}/>)}</div>
          <small>选取了 {kept.length}/{details.length} 件事{omitted.length?'，还剩'+omitted.join('、'):'，可逐件回查'}。</small>
        </div>
      </div>
    </div>
    <Clue talk={talk} mode={scope?'warm':full&&useGroup?'good':'plain'}>
      {scope?'找一找“'+wide+'”能从哪句话看出。原文只写了“'+who+'”，不要把做事的人说多了。':
        !kept.length?'先选一件原文里的小事，读读这句话现在能说明什么。':
        kept.length===1?'目前只写到了“'+listed+'”。再取一件，试试什么说法能同时概括它们。':
        !full?(useGroup?'这句也有可能包括没选的那件事。回去点它，检查能不能放进这个说法。':'还有“'+omitted[0]+'”没有写到，试着把它也放进来。'):
        useGroup?'这是一种概括。把三件事逐一放回去，都能包含在“'+group+'”里。你也可以换自己的说法。':
        '三件事都有了。现在还在逐件讲，试试“合用一个说法”，看能不能更简短。'}
    </Clue>
  </>
}
function MainIdea(){return <Book title="给三件小事找一句大意" guide="先取一句，再添回其余细节。换一换做事的人，检查有没有多说或漏说。" Task={Summary}/>}

const notebooks=[
  {
    place:'窗台边的麻雀',
    facts:['麻雀落在窗台上','它把头向左右各转了一次','它啄了两下玻璃'],
    guesses:['它想进屋','它把玻璃里的倒影当成了同伴'],
    check:['窗户开着和关着时，它接下来分别往哪儿飞？','玻璃反光不同的时候，它还会啄几次？'],
    why:'落、转头、啄玻璃都能观察。它心里怎么想，还要另找线索。',
    talk:'两人背对背，各自说一个能解释啄玻璃的猜想，再想想下次能数什么。只在远处观察，不惊动它。',
  },
  {
    place:'操场旁的小猫',
    facts:['小猫钻到长椅下','它把尾巴绕在身前','它闭上了眼睛'],
    guesses:['它跑累了','它想躲开阳光'],
    check:['钻进去之前，它做了什么？','阴影移到一旁后，它还留在原处吗？'],
    why:'钻到哪里、尾巴放在哪儿、眼睛有没有闭上，都可以观察。原因还要找证据。',
    talk:'闭上眼睛就能确定它睡着了吗？请家长描述一个能直接看到的动作，孩子再提出另一种可能。',
  },
]
function Journal({page}:Page){
  const {place,facts,guesses,check,why,talk}=notebooks[page]
  const [alternative,change]=useState(0)
  const [tentative,tag]=useState<number[]>([])
  const [last,select]=useState(-1)
  const question=page?3:2
  const text=[...facts]
  text.splice(question,0,guesses[alternative])
  const guess=text.filter((_,i)=>tentative.includes(i))
  const seen=text.filter((_,i)=>!tentative.includes(i))
  const missing=!tentative.includes(question)
  const misplaced=tentative.find(i=>i!==question)
  const ok=!missing&&misplaced===undefined
  return <>
    <div className="rcl-wrap">
      <div className="rcl-paper">
        <Title>{place} · 原笔记</Title>
        <div>{text.map((line,i)=><button type="button" key={i} className="rcl-under" aria-pressed={tentative.includes(i)}
          onClick={()=>{tag(toggle(tentative,i));select(i)}}>{line}。</button>)}</div>
        <div className="rcl-flex"><button type="button" className="rcl-small" onClick={()=>{change(alternate(alternative));select(-1)}}><RefreshCw size={14} aria-hidden="true"/>换一种解释</button></div>
      </div>
      <div className="rcl-edit">
        <Title pen>重写笔记</Title>
        <div className="rcl-summary"><b className="rcl-fact">我看见</b>
          <div className="rcl-stage">{seen.length?seen.join('，')+'。':'还没留下能看见的事。'}</div>
        </div>
        <div className="rcl-summary"><b>我猜</b>
          <div className="rcl-stage">{guess.length?guess.join('，')+'。':'点原笔记，把猜想移过来。'}</div>
        </div>
        {ok&&<div className="rcl-trace"><b>下次留意</b><br/>{check[alternative]}</div>}
      </div>
    </div>
    <Clue talk={talk} mode={ok?'good':last<0?'plain':'warm'}>
      {ok?why+'换一种解释再看，动作也跟着变了吗？':misplaced!==undefined?
        '“'+text[misplaced]+'”可以直接看到或数出来。再点一次，放回“我看见”。':
        missing?'我看见的每一句都能用眼睛核对吗？想法和原因有时藏在动作背后。':why}
    </Clue>
  </>
}
function Observe(){return <Book title="给猜想加个记号" guide="点原笔记里不能直接看见的那句，移到“我猜”。再点就能放回原处。" Task={Journal}/>}
const stories=[
  {
    title:'木偶戏开场了',
    scene:'午休，小禾答应过要教小星折纸船。操场上正要演她盼了很久的木偶戏。',
    name:'小禾',theme:'小禾把答应别人的事放在心上',
    ends:[
      {doing:'她留下来陪小星折好了纸船',cost:'等她走到操场，开场那一段已经演完了',missing:'错过了盼着看的开场'},
      {doing:'她跟同学一起赶去看开场',cost:'午休结束了，小星还在教室里等她',missing:'让小星等了一整个午休'},
    ],
    weight:'愿意错过喜欢的开场，去做答应过的事',
    talk:'如果开场已经演完，她才来帮小星，故事给你的感觉一样吗？还可以从哪一句读出她看重什么？',
  },
  {
    title:'多出的一分',
    scene:'答题赛结束，阿言发现裁判多给自己记了一分。多了这一分，他刚好排在第一，其他人都没发现记错了。',
    name:'阿言',theme:'阿言愿意如实说明自己的分数',
    ends:[
      {doing:'他举手请裁判核对多出来的一分',cost:'分数改回去了，他退到第二名',missing:'失去了第一名'},
      {doing:'他收起答题纸，没有提出核对',cost:'成绩公布了，榜上仍多着那一分',missing:'留下了一个不准确的成绩'},
    ],
    weight:'主动指出了对自己有利的记分错误，即使名次会下降',
    talk:'“排到第一名”本身能说明诚实吗？请一人指动作，另一人讲讲他原本还能怎样做。',
  },
]
function Decision({page}:Page){
  const {title,scene,name,theme,ends,weight,talk}=stories[page]
  const [route,change]=useState(0)
  const [marked,circle]=useState<number[]>([])
  const [compare,both]=useState(false)
  const {doing,cost,missing}=ends[route]
  const enough=marked.length===2&&compare
  const other=ends[alternate(route)].doing
  return <>
    <div className="rcl-paper">
      <div className="rcl-boxhead"><Title>{title}</Title><span className={'rcl-tag '+(route?'rcl-warm':'')}>{route?'假如换个结局':'原故事'}</span></div>
      <div>{scene}</div>
      <div>{[doing,cost].map((s,i)=><button type="button" key={s} className="rcl-under" aria-pressed={marked.includes(i)} onClick={()=>circle(toggle(marked,i))}>{s}。</button>)}</div>
    </div>
    <div className="rcl-edit">
      <Title pen>给这句理解找依据</Title>
      <strong>“{theme}。”</strong>
      <div className="rcl-stack">
        <div className="rcl-trace"><b>当时还可以</b>　{compare?other+'。':'试着说另一种做法，再展开对照。'}</div>
        <div className="rcl-trace"><b>实际选择</b>　{marked.includes(0)?doing+'。':'点文中写决定的那句话。'}</div>
        <div className="rcl-trace"><b>这样一来</b>　{marked.includes(1)?cost+'。':'点文中写后果的那句话。'}</div>
      </div>
      <div className="rcl-tools">
        <button type="button" aria-pressed={compare} onClick={()=>both(!compare)}>{compare?'收起对照':'展开另一条路'}</button>
        <button type="button" onClick={()=>{change(alternate(route));circle([])}}><ArrowLeftRight size={15} aria-hidden="true"/>{route?'读回原故事':'换个结局'}</button>
      </div>
    </div>
    <Clue talk={talk} mode={enough?route?'warm':'good':'plain'}>
      {enough?(route?'换个结局后，'+name+missing+'。这段新文字对原来的理解支持就弱了。单凭一件事，也不能断定一个人一贯怎样。':
        name+missing+'。从“'+doing+'”这处选择能读出，'+name+weight+'。这是有原文支持的一种理解。'):
        marked.length===0?'先圈出'+name+'做了什么，再圈这件事带来的后果。换结局后要重新找依据。':
        !marked.includes(0)?'已经找到后果。往前读，是什么决定让故事走到这里？':
        !marked.includes(1)?'把接下来的变化也圈出来。这个选择让'+name+'得到了什么，又失去了什么？':
        '再展开另一条路。把两种做法放在一起，哪一处选择最能说明这句话？'}
    </Clue>
  </>
}
function ThemeDetail(){return <Book title="换个结局，再找依据" guide="圈出人物的决定和后果。展开另一条路，再改写结局，看看原来的理解还有多少依据。" Task={Decision}/>}

export const activities={
  'language-synonym':Synonym,
  'language-referent':Referent,
  'language-cause':Cause,
  'language-turning':Turning,
  'language-main':MainIdea,
  'language-observe':Observe,
  'language-theme-detail':ThemeDetail,
}
