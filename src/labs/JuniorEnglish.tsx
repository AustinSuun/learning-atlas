import {useEffect,useRef,useState,type ComponentType,type ReactNode} from 'react'
import {ArrowDown,ArrowRight,ArrowUp,Check,ChevronRight,Repeat2,Shuffle,Square,Undo2,Volume2} from 'lucide-react'
import './juniorEnglish.css'

type Sample={index:number}
function Practice({title,count,Task,swap='换一组'}:{title:string,count:number,Task:ComponentType<Sample>,swap?:string}){
  const [index,change]=useState(0)
  return <div className="je-lab">
    <div className="je-head">
      <strong>{title}</strong>
      {count>1&&<button className="je-sample" type="button" onClick={()=>change((index+1)%count)}>
        <Shuffle aria-hidden="true" size={16}/>{swap}<span>{index+1}/{count}</span>
      </button>}
    </div>
    <Task index={index} key={index}/>
  </div>
}

function Note({good,children}:{good:boolean,children:ReactNode}){
  return <div role="status" aria-atomic="true" className="je-note" data-good={good}>
    {good&&<Check aria-hidden="true" size={19}/>}<div>{children}</div>
  </div>
}

function Badge({earned,children}:{earned:boolean,children:ReactNode}){
  return <span className="je-tag" data-on={earned}>{earned&&<Check size={16} aria-hidden="true"/>}{children}</span>
}

function englishVoice(){
  try{
    if(typeof window==='undefined'||!window.SpeechSynthesisUtterance)return
    const local=window.speechSynthesis?.getVoices().filter(v=>v.localService===true&&/^en(?:[-_]|$)/i.test(v.lang))
    return local?.find(v=>/^en[-_](US|GB)$/i.test(v.lang))??local?.[0]
  }catch{return}
}

// Never use a default voice. Keep the exact words available for reading together.
function Read({words,label='读一读',children}:{words:string,label?:string,children?:ReactNode}){
  const [available,enable]=useState(()=>Boolean(englishVoice()))
  const [playing,setPlaying]=useState(false)
  const [failed,warn]=useState(false)
  const active=useRef<SpeechSynthesisUtterance|null>(null)
  function stop(){
    if(!active.current)return
    active.current=null
    try{window.speechSynthesis.cancel()}catch{/* The written line stays available. */}
  }
  useEffect(()=>{
    const update=()=>enable(Boolean(englishVoice()))
    update()
    try{
      const synth=window.speechSynthesis
      synth?.addEventListener?.('voiceschanged',update)
      return ()=>synth?.removeEventListener?.('voiceschanged',update)
    }catch{return}
  },[])
  useEffect(()=>{
    setPlaying(false)
    warn(false)
    return stop
  },[words])
  function play(){
    if(active.current){stop();setPlaying(false);return}
    const voice=englishVoice()
    if(!voice){enable(false);return}
    try{
      const synth=window.speechSynthesis
      if(synth.speaking||synth.pending){warn(true);return}
      const line=new window.SpeechSynthesisUtterance(words)
      line.voice=voice
      line.lang=voice.lang
      line.rate=.82
      const finish=(error:boolean)=>{
        if(active.current!==line)return
        active.current=null
        setPlaying(false)
        warn(error)
      }
      line.onend=()=>finish(false)
      line.onerror=()=>finish(true)
      active.current=line
      warn(false)
      setPlaying(true)
      synth.speak(line)
    }catch{
      active.current=null
      setPlaying(false)
      warn(true)
    }
  }
  return <div className="je-vox">
    <span>{failed?'请照读':label}</span><b lang="en">{children??words}</b>
    {available&&<button type="button" onClick={play} aria-label={(playing?'停止朗读 ':'朗读英文 ')+words}>
      {playing?<Square size={15} fill="currentColor" aria-hidden="true"/>:<Volume2 size={20} aria-hidden="true"/>}
    </button>}
  </div>
}

type Item='map'|'milk'|'moon'|'mouse'|'sun'|'sock'|'star'|'swim'|'tap'|'mat'|'cat'|'cap'|'egg'|'bag'|'uniform'|'apple'|'hat'|'pen'|'ball'|'car'|'keys'

function Sketch({item,change=false}:{item:Item,change?:boolean}){
  const spot=change?'#ed8e32':'#61a8ee'
  switch(item){
    case 'map':return <>
      <path d="M8 22 34 13 61 24 88 15V75L61 84 34 73 8 82Z" fill="#fff3c5"/>
      <path d="M34 13V73L61 84V24Z" fill="#fbdea6"/>
      <path d="M8 56Q26 64 35 43T69 51L88 43V59L69 66Q54 58 45 60T8 72" fill="#91d6ee" stroke="none"/>
      <path d="M17 38Q25 19 42 36T73 33" fill="none" strokeDasharray="3 6"/>
      <path d="M68 25L80 37M68 37L80 25" stroke="#c64839" strokeWidth="5"/>
    </>
    case 'milk':return <>
      <path d="M30 10H67V22L78 38V85H18V38L30 22Z" fill="#fff"/>
      <path d="M18 38L30 22H67L56 38Z" fill="#9cceff"/>
      <path d="M56 38 67 22 78 38V85H56Z" fill="#71a8e2"/>
      <path d="M18 66Q29 58 40 68T56 68V85H18Z" stroke="none" fill="#5fa9ec"/>
      <path d="M38 43Q25 60 38 61Q51 60 38 43Z" fill="#85c9f2"/>
    </>
    case 'moon':return <>
      <path d="M69 11A38 38 0 1 0 83 70Q53 77 42 53T69 11Z" fill="#ffd765"/>
      <path d="M72 26l3 10 10 3-10 3-3 10-3-10-10-3 10-3Z" fill="#ffe790" stroke="#ac752c"/>
      <circle cx="22" cy="58" r="4" fill="#f4b553" stroke="none"/>
    </>
    case 'mouse':return <>
      {[21,75].map(x=><g key={x}><circle cx={x} cy="28" r="17" fill="#aebcd6"/><circle cx={x} cy="28" r="10" fill="#f7acb3" stroke="none"/></g>)}
      <path d="M16 48Q23 21 48 21T80 48Q86 71 48 84Q10 71 16 48Z" fill="#c8d2e1"/>
      <path d="M34 46V50M62 46V50M31 63 9 59M31 68 12 74M65 63 87 59M65 68 84 74" strokeWidth="4"/>
      <path d="M41 63Q48 60 55 63L48 71Z" fill="#f69ea4"/>
    </>
    case 'sun':return <>
      {Array.from({length:12},(_,i)=><path key={i} d="M48 5V15" transform={'rotate('+i*30+' 48 48)'} stroke="#da841f" strokeWidth="5"/>)}
      <circle cx="48" cy="48" r="25" fill="#ffd35c" stroke="#da841f"/>
      <path d="M34 42Q37 37 40 42M56 42Q59 37 62 42M39 54Q48 65 57 54" fill="none"/>
    </>
    case 'sock':return <>
      <path d="M39 11H73V49Q74 61 61 70L35 85Q19 93 11 78Q4 64 19 55L39 44Z" fill="#ec858c"/>
      <rect x="35" y="10" width="42" height="15" rx="4" fill="#fff4da"/>
      <path d="M39 34H73M39 43H73M19 55Q36 62 35 85" fill="none" stroke="#fff1d7" strokeWidth="5"/>
    </>
    case 'star':return <path d="M48 6 61 32 90 37 69 57 74 86 48 72 22 86 27 57 6 37 35 32Z" fill="#ffda6d" stroke="#ad701e"/>
    case 'swim':return <>
      <path d="M12 72Q31 39 51 52L82 70" fill="#598de0"/>
      <path d="M37 55 53 28 79 47" stroke="#36506d" fill="none" strokeWidth="15"/>
      <path d="M37 55 53 28 79 47" stroke="#ffca99" fill="none" strokeWidth="9"/>
      <circle cx="21" cy="44" r="14" fill="#ffcd9e"/>
      <path d="M7 42Q10 22 28 31L35 41Z" fill="#f77f68"/>
      <path d="M8 67Q18 57 28 67T48 67T68 67T88 67V84H8Z" fill="#66b6ed"/>
      <path d="M15 77H35M51 77H80" stroke="white"/>
    </>
    case 'tap':return <>
      <path d="M6 34H32V20H53V34H72Q88 34 88 52V59H65V50H6Z" fill="#90b7da"/>
      <rect x="19" y="11" width="48" height="12" rx="5" fill="#ed7971"/>
      <path d="M76 64Q60 87 76 88Q92 87 76 64Z" fill="#70cded"/>
    </>
    case 'mat':return <>
      <path d="M12 36H84L92 73H4Z" fill="#ffa763"/>
      <path d="M24 44H72L75 62H21Z" fill="#ffde8f"/>
      <path d="M38 54H58" stroke="#da7545" strokeWidth="4"/>
      {Array.from({length:8},(_,i)=><path d={'M'+(10+i*11)+' 73v6'} key={i}/>)}
    </>
    case 'cat':return <>
      <path d="M12 53 14 14 34 30Q47 26 61 30L81 14 84 53Q84 81 48 81T12 53Z" fill="#edab65"/>
      <path d="M29 46V51M67 46V51M41 59H55L48 65Z" fill="#cb6b55" strokeWidth="4"/>
      <path d="M35 68Q43 73 48 65Q53 73 61 68M22 59 5 54M21 66 4 69M74 59 91 54M75 66 92 69" fill="none"/>
    </>
    case 'cap':return <>
      <path d="M10 60Q8 19 44 19Q74 19 75 60Z" fill="#62a8e8"/>
      <path d="M44 19Q26 27 31 60M17 60H77Q101 80 74 80L32 68Z" fill="#447aca"/>
      <circle cx="44" cy="19" r="5" fill="#ec925c"/>
    </>
    case 'egg':return <g transform={change?undefined:'translate(12 12) scale(.75)'}>
      <path d="M48 6C70 6 85 51 78 69C69 95 27 95 18 69C11 51 26 6 48 6Z" fill="#fff6d9"/>
      <path d="M27 49Q29 30 41 23" stroke="white" fill="none" strokeWidth="8"/>
      <circle cx="57" cy="70" r="3" stroke="none" fill="#dab786"/>
    </g>
    case 'bag':return <>
      <rect x="34" y="9" width="28" height="22" rx="8" fill="none" strokeWidth="6"/>
      <rect x="14" y="19" width="68" height="69" rx="19" fill={spot}/>
      <path d="M23 43Q24 28 34 28H64" fill="none" stroke="#fff" opacity=".6" strokeWidth="4"/>
      <rect x="24" y="51" width="48" height="27" rx="9" fill="#fff3d9"/>
      <path d="M25 61H71M54 61V68"/>
    </>
    case 'uniform':return <>
      <path d="M31 13 7 27 16 48 27 41 24 83H72L69 41 80 48 89 27 65 13Z" fill={change?'#8ca0bd':'#5b8dd0'}/>
      <path d="M31 13 37 34 48 22 59 34 65 13 48 22Z" fill="#fff"/>
      <path d="M48 22 42 55 48 64 54 55Z" fill="#e67266"/>
      {change&&<><path d="M29 58L42 54 46 72 32 76Z" fill="#fff4cb" strokeDasharray="2 4"/><path d="M55 76L62 69 69 76" fill="none"/></>}
    </>
    case 'apple':return <>
      <path d="M48 32Q49 18 42 8" stroke="#7c4a30" strokeWidth="6"/>
      <path d="M49 21Q52 2 74 9Q69 24 49 21Z" fill="#71b67c"/>
      <path d="M48 31C10 11 2 51 21 76Q31 92 48 83Q65 92 75 76C94 51 86 11 48 31Z" fill={change?'#e55459':'#a8d66c'}/>
      <path d="M23 52Q21 40 32 38" fill="none" stroke="#fff" opacity=".7" strokeWidth="5"/>
    </>
    case 'hat':return <>
      <path d="M18 60Q20 17 48 17T78 60Z" fill="#ffc651"/>
      <path d="M20 46H76L78 61H18Z" fill="#f0766a"/>
      <ellipse cx="48" cy="65" rx="43" ry="12" fill="#ffdc7b"/>
    </>
    case 'pen':return <g transform="rotate(34 48 48)">
      <rect x="38" y="12" width="20" height="60" rx="4" fill="#489fe0"/>
      <rect x="35" y="7" width="26" height="33" rx="6" fill="#3764b6"/>
      <path d="M39 72 48 91 57 72Z" fill="#fff1c6"/>
      <path d="M52 13V29" stroke="#fff"/>
    </g>
    case 'ball':return <>
      <circle cx="48" cy="48" r="40" fill="#ff9d43"/>
      <path d="M9 47Q45 66 87 46M46 9Q68 49 46 87M24 17Q50 49 20 76M77 21Q49 41 79 75" fill="none" stroke="#994918"/>
      <path d="M21 33Q23 26 31 23" fill="none" stroke="#ffe2a2" strokeWidth="5"/>
    </>
    case 'car':return <>
      <path d="M17 51 29 28H56L72 49 88 53V70H7V56Z" fill="#e46a54"/>
      <path d="M23 49 32 33H53L65 49Z" fill="#ddf2ff"/>
      <path d="M42 33V49"/>
      {[24,70].map(x=><g key={x}><circle cx={x} cy="69" r="11" fill="#364969"/><circle cx={x} cy="69" r="5" fill="#f8faff" stroke="none"/></g>)}
    </>
    case 'keys':return <>
      <path d="M22 37V19H74V37" strokeWidth="6" fill="none"/>
      {[0,45].map(x=><g key={x} transform={'translate('+x+' 0)'}><path d="M18 45V85H39V74H31V65H38V55H30V45" fill="#ffc952"/>
        <circle cx="24" cy="37" r="16" fill="#ffdc72"/><circle cx="24" cy="37" r="6" fill="#fff"/></g>)}
    </>
  }
}

function ItemArt({item,change}:{item:Item,change?:boolean}){
  return <svg aria-hidden="true" className="je-art" viewBox="0 0 96 96" stroke="#314a70" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <Sketch item={item} change={change}/>
  </svg>
}

type Sound='m'|'s'
type SoundCard=[Item,string,Sound]
const soundGroups:SoundCard[][]=[
  [['moon','月亮','m'],['sun','太阳','s'],['sock','袜子','s'],['milk','牛奶','m']],
  [['swim','游泳','s'],['map','地图','m'],['mouse','老鼠','m'],['star','星星','s']],
  [['milk','牛奶','m'],['swim','游泳','s'],['moon','月亮','m'],['sock','袜子','s']],
]
function Mouth({sound}:{sound:Sound}){
  return <svg viewBox="0 0 80 46" aria-hidden="true" fill="none" stroke="#b84253" strokeWidth="2.5" strokeLinecap="round">
    <path d="M9 23Q23 3 34 10Q39 14 44 10Q55 3 69 23Q57 42 39 41Q21 42 9 23Z" fill="#ff9d9f"/>
    {sound==='m'?<>
      <path d="M9 23Q39 31 69 23" strokeWidth="3"/>
      <path d="M4 16Q0 23 4 30M74 16Q78 23 74 30" stroke="#3564a6"/>
    </>:<>
      <path d="M10 23Q39 14 68 23Q39 38 10 23Z" fill="#fff"/>
      <path d="M12 23L66 23"/>
      <path d="M45 25H78M42 25Q56 26 73 41" stroke="#3167a4" strokeDasharray="4 4"/>
    </>}
  </svg>
}
function SoundTask({index}:Sample){
  const group=soundGroups[index]
  const [chosen,choose]=useState(0)
  const [sent,send]=useState<number[]>([])
  const [test,trySound]=useState<Sound|null>(null)
  const [word,meaning,sound]=group[chosen]
  const done=sent.length===group.length
  function post(v:Sound){
    trySound(v)
    if(v===sound&&!sent.includes(chosen))send([...sent,chosen])
  }
  return <>
    <p className="je-tip">点一张图，慢读开头。再点嘴形，把图送进对应的声音盒。</p>
    <div className="je-cards" role="group" aria-label="图卡">
      {group.map(([name,zh],i)=><button type="button" key={name} aria-label={name+'，'+zh+(sent.includes(i)?'，已入盒':'')}
        aria-pressed={i===chosen} onClick={()=>{choose(i);trySound(null)}}>
        <ItemArt item={name}/><span lang="en">{name}</span>
        {sent.includes(i)&&<span className="je-corner"><Check size={14} aria-hidden="true"/></span>}
      </button>)}
    </div>
    <div className="je-line"><Read words={word}/><span>（{meaning}）</span></div>
    <div className="je-shelves" role="group" aria-label="按开头的音投递">
      {(['m','s'] as const).map(v=><button type="button" key={v} onClick={()=>post(v)}
        className={test===v&&sound!==v?'je-warm':''} aria-label={v==='m'?'闭唇哼 /m/':'齿缝送气 /s/'}>
        <span className="je-mouth"><Mouth sound={v}/>/{v}/</span>
        <small>{v==='m'?'闭唇轻哼':'齿缝送气'}</small>
        <span lang="en">{sent.filter(i=>group[i][2]===v).map(i=>group[i][0]).join(' · ')||'—'}</span>
      </button>)}
    </div>
    <Note good={test===sound||(!test&&done)}>
      {test&&test!==sound?(sound==='m'?'试着合拢双唇，轻轻哼出开头。齿缝送气是另一种声音。':
        word==='swim'?'swim 最后才合唇。慢读，留心开头齿缝里的气流。':'把嘴唇分开一点，让气从齿缝间出来。开头需要闭唇吗？'):
        done?'四张都到家了。分别读一读同盒里的两个词，开头一样，后面的音可以不同。':
        test===sound?word+' 从 /'+sound+'/ 开始。已送到 '+sent.length+' 张，再点一张图试试。':
        sent.includes(chosen)?'这张已在盒里。跟同盒里的词比比第一声，或点一张没打钩的图。':
        '慢读 '+word+'。只听开头第一个音，别把字母名称读进去。'}
    </Note>
  </>
}
function Initial(){return <Practice title="给图卡找声音盒" Task={SoundTask} count={soundGroups.length}/>}

const sounds:Record<string,string>={m:'m',a:'æ',p:'p',t:'t',c:'k'}
const words:[Item,string][]=[['map','地图'],['tap','水龙头'],['mat','垫子'],['cat','猫'],['cap','鸭舌帽']]
const letters=['p','a','t','m','c']
function BlendTask({index}:Sample){
  const [word,zh]=words[index]
  const [train,add]=useState('')
  const [miss,error]=useState('')
  const complete=train===word
  const target=word[train.length]
  const soundRun=Array.from(train).map(x=>sounds[x]).join('')
  function join(letter:string){
    if(complete)return
    if(letter===target){add(train+letter);error('')}
    else error(letter)
  }
  return <>
    <p className="je-tip">依次点字母，接起三个音。每接一格就连着读，不要在词尾加“呃”。</p>
    <div className="je-panel">
      <div className="je-line"><ItemArt item={word}/>{zh}</div>
      <div className="je-sound">{Array.from(word).map((v,i)=><b key={i} data-on={i===train.length}>/{sounds[v]}/</b>)}</div>
      <div className="je-track" aria-label={'已经拼出 '+(train||'空白')}>{[0,1,2].map(i=>
        <span key={i} data-on={i<train.length} lang="en">{train[i]||' '}</span>)}</div>
    </div>
    <div className="je-row" role="group" aria-label="字母积木">
      {letters.map(l=><button type="button" lang="en" key={l} className={'je-letter'+(miss===l?' je-warm':'')}
        onClick={()=>join(l)} disabled={complete} aria-label={'拼入 '+l}>{l}<small>/{sounds[l]}/</small></button>)}
      <button type="button" aria-label="退回一格" onClick={()=>{add(train.slice(0,-1));error('')}} disabled={!train&&!miss}><Undo2 aria-hidden="true" size={19}/></button>
    </div>
    {complete&&<Read words={word}/>}
    <Note good={complete}>
      {complete?'连起来是 /'+soundRun+'/，'+word+' 是'+zh+'。再读一遍，听尾音在哪里停下。':
        miss?miss+' 在这里读 /'+sounds[miss]+'/。'+(target==='a'?'中间要张开嘴发短音 /æ/。':
        target==='m'?'开头要闭住双唇轻哼。':target==='p'?'末尾双唇合上，再轻轻放开。':
        target==='c'?'开头用舌后部短促地发 /k/。':(train?'末尾':'开头')+'用舌尖轻触上齿龈，放开读 /t/。'):
        !train?'从左往右找，哪一块能发第一个音 /'+sounds[target]+'/？':
        train.length===1?'把 /'+soundRun+'/ 接到张嘴发的短元音上，连读试试。':'已经接成 /'+soundRun+'/，最后轻轻收住尾音。'}
    </Note>
  </>
}
function Blend(){return <Practice title="把三个音接成词" Task={BlendTask} count={words.length} swap="换个词"/>}

type ArticleCard={thing:Item,adj:string,cn:string,adjCN:string,plainAn:boolean,plainSound:string,adjSound:string}
const articles:ArticleCard[]=[
  {thing:'bag',adj:'orange',cn:'书包',adjCN:'橙色的',plainAn:false,plainSound:'bag 开头 /b/ 是辅音',adjSound:'orange 开头是元音'},
  {thing:'egg',adj:'big',cn:'鸡蛋',adjCN:'大',plainAn:true,plainSound:'egg 开头是元音',adjSound:'big 开头 /b/ 是辅音'},
  {thing:'uniform',adj:'old',cn:'校服',adjCN:'旧',plainAn:false,plainSound:'uniform 开头 /j/ 像 yes 的开头，是辅音',adjSound:'old 开头是元音'},
  {thing:'apple',adj:'red',cn:'苹果',adjCN:'红',plainAn:true,plainSound:'apple 开头是元音',adjSound:'red 开头 /r/ 是辅音'},
]
function ArticleTask({index}:Sample){
  const card=articles[index]
  const [modified,modify]=useState(false)
  const [stamp,mark]=useState('')
  const [seen,save]=useState<boolean[]>([])
  const phrase=(modified?card.adj+' ':'')+card.thing
  const correct=(modified?!card.plainAn:card.plainAn)?'an':'a'
  const match=stamp===correct
  const first=modified?card.adj:card.thing
  const why=modified?card.adjSound:card.plainSound
  function seal(v:string){
    mark(v)
    if(v===correct&&!seen.includes(modified))save([...seen,modified])
  }
  return <>
    <p className="je-tip">给两种说法各盖一枚 a 或 an。换个样子，再听冠词后面紧接着谁。</p>
    <div className="je-panel">
      <div className="je-item"><ItemArt item={card.thing} change={modified}/></div>
      <Read words={match?stamp+' '+phrase:phrase}>
        <span className="je-blank">{match?stamp:'　'}</span>{' '}
        <span className="je-ahead">{first}</span>{modified?' '+card.thing:''}
      </Read>
      <button type="button" onClick={()=>{modify(!modified);mark('')}}>
        <Repeat2 size={16} aria-hidden="true"/>{modified?'去掉 ':'加上 '}<span lang="en">{card.adj}</span>
      </button>
    </div>
    <div className="je-row" role="group" aria-label="冠词印章">
      {['a','an'].map(v=><button type="button" key={v} lang="en" aria-pressed={v===stamp} onClick={()=>seal(v)}>{v}</button>)}
    </div>
    <div className="je-flags">
      <Badge earned={seen.includes(false)}>{card.cn}</Badge>
      <Badge earned={seen.includes(true)}>{card.adjCN+card.cn}</Badge>
    </div>
    <Note good={match}>{match?why+'，所以用 '+stamp+'。'+(seen.length===2?'同一个名词，前面添了词，冠词也跟着变。':'现在切换上面的词，再盖一次。'):
      stamp?why+'。'+(modified?'先读 '+first+'，再接上 '+card.thing+'。':'下划线标出的词，开头需要用嘴唇或舌头挡住气流吗？'):
      '现在说的是'+(modified?card.adjCN:'')+card.cn+'。先读 '+first+'，元音开头接 an，辅音开头接 a。'}</Note>
  </>
}
function Article(){return <Practice title="给物品盖冠词章" count={articles.length} Task={ArticleTask} swap="换件物品"/>}

const names=['Amy','Ben','May']
const coats=['#e47d64','#4086c9','#26a384']
const tones=['#f8c898','#cf9169','#ffdaae']
function Kid({who,ready=false}:{who:number,ready?:boolean}){
  return <svg className="je-person" aria-hidden="true" viewBox="0 0 100 100">
    <Portrait who={who} ready={ready}/>
  </svg>
}
function Portrait({who,ready}:{who:number,ready:boolean}){
  const skin=tones[who]
  const hair=['#714137','#453345','#302f48'][who]
  return <g stroke="#2b4264" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {who===0&&<><circle cx="22" cy="40" r="17" fill={hair}/><circle cx="72" cy="40" r="17" fill={hair}/></>}
    {who===2&&<path d="M20 35Q15 78 9 80Q26 90 49 81Q73 90 84 78L73 26Z" fill={hair}/>}
    <path d="M17 96V87Q18 70 45 69Q73 68 76 87V96Z" fill={coats[who]}/>
    <path d="M30 72L48 87 62 72" fill="#fff"/>
    {ready&&<g><path d="M73 86Q90 77 87 57" strokeWidth="13" fill="none"/>
      <path d="M73 86Q90 77 87 57" stroke={skin} fill="none" strokeWidth="9"/>
      <path d="M84 64Q75 54 80 54L84 57 83 48Q87 44 88 55L90 48Q94 48 93 57Q94 67 84 64" fill={skin}/></g>}
    <circle cx="20" cy="48" r="7" fill={skin}/><circle cx="73" cy="48" r="7" fill={skin}/>
    <rect x="21" y="14" width="52" height="57" rx="25" fill={skin}/>
    {who===1?<path d="M20 43Q12 23 27 15L23 9 37 10 45 4 53 10Q81 5 75 43L62 23 50 31 42 23Z" fill={hair}/>:
      <path d="M20 44Q8 11 45 8Q82 9 74 44Q58 36 52 21Q38 36 20 35Z" fill={hair}/>}
    <path d="M36 43V47M58 43V47" strokeWidth="4.1"/>
    <path d="M39 56Q46 64 55 56" fill="none" stroke="#8d433a" strokeWidth="2.6"/>
    <path d="M28 52H33M61 52H66" stroke="#dd8273" strokeWidth="3"/>
    {who===2&&<><circle cx="59" cy="16" r="6" fill="#ffa671"/><circle cx="68" cy="18" r="6" fill="#ffa671"/></>}
  </g>
}

const borrowed:[number,Item,string][]=[[0,'hat','帽子'],[1,'pen','笔'],[2,'bag','书包'],[1,'cap','鸭舌帽']]
const ownerWords=['my','your','his','her']
function OwnerTask({index}:Sample){
  const [owner,item,zh]=borrowed[index]
  const friend=(owner+1)%3,other=(owner+2)%3
  const [turn,next]=useState(0)
  const [holder,pass]=useState(owner)
  const [answer,choose]=useState('')
  const [seen,earn]=useState<number[]>([])
  const [speaker,listener]=[[owner,friend],[friend,owner],[friend,other]][turn]
  const correct=owner===speaker?'my':owner===listener?'your':owner===1?'his':'her'
  const match=answer===correct
  const role=owner===speaker?'主人正在说话':owner===listener?'主人在听别人对自己说话':names[owner]+' 是谈话以外的那位'+(owner===1?'男孩':'女孩')
  function say(v:string){
    choose(v)
    if(v===correct&&!seen.includes(turn))earn([...seen,turn])
  }
  return <>
    <p className="je-tip">{zh}是 {names[owner]} 的。把它借给别人，再换人说说这件物品是谁的。</p>
    <div className="je-panel">
      <div className="je-roles"><b>{names[speaker]} 说</b><ArrowRight size={20} aria-hidden="true"/>{names[listener]} 听</div>
      <div className="je-people">{names.map((name,i)=><div key={name}>
        <Kid who={i} ready={i===speaker}/><b lang="en">{name}</b>
        <small>{i===owner?(i===1?'男孩·物主':'女孩·物主'):i===1?'男孩':'女孩'}</small>
        <div className="je-prop">{i===holder?<ItemArt item={item}/>:null}</div>
      </div>)}</div>
      <div className="je-row">
        <button type="button" onClick={()=>pass((holder+1)%3)}>递给 {names[(holder+1)%3]}</button>
        <button type="button" onClick={()=>{next((turn+1)%3);choose('')}}>换人说<ChevronRight size={15} aria-hidden="true"/></button>
      </div>
    </div>
    <Read label={names[speaker]} words={match?'This is '+correct+' '+item+'.':item}>
      This is <span className="je-blank">{match?correct:'　'}</span> {item}.
    </Read>
    <div className="je-row" role="group" aria-label="说明物主">
      {ownerWords.map(v=><button type="button" lang="en" key={v} aria-pressed={v===answer} onClick={()=>say(v)}>{v}</button>)}
    </div>
    <Note good={match}>
      <b>{names[holder]} 拿着{zh}。 </b>
      {match?role+'，所以说 '+correct+'。换手不换主人。'+(seen.length===3?'三个角度都说对了。':'已说对 '+seen.length+' 种，再换人说。'):
        !answer?'举手的 '+names[speaker]+' 在对 '+names[listener]+' 说话。想想主人在说、在听，还是被提到。':
        answer==='my'?'my 会把主人说成开口的 '+names[speaker]+'。这件物品原来归谁？':
        answer==='your'?'your 指正在听的 '+names[listener]+'。看看谁才是物主。':
        turn!==2?'his 和 her 用来指谈话双方以外的人。现在物主有没有参与这段对话？':
        answer==='his'?'his 指男孩的。物主 '+names[owner]+' 是女孩。':'her 指女孩的。这件物品是男孩 Ben 的。'}
    </Note>
  </>
}
function Owner(){return <Practice title="借给同伴，换人说" Task={OwnerTask} count={borrowed.length} swap="换件物品"/>}

const forms=['am','is','are']
const groupNames=['Amy','Ben','I']
function GroupTask(){
  const [people,select]=useState([2])
  const [direct,point]=useState(false)
  const [answer,say]=useState('')
  const [found,add]=useState<string[]>([])
  const group=people.slice().sort()
  const subject=direct?'You':group.length===3?'We':group.map(i=>groupNames[i]).join(' and ')
  const synonym=direct?(group.length===1?'你':'你们'):group.length>1?group.includes(2)?'We，我们':'They，他们':group[0]===0?'She，她':group[0]===1?'He，他':'我'
  const verb=direct||group.length>1?'are':group[0]===2?'am':'is'
  const match=answer===verb
  function toggle(i:number){
    if(group.length===1&&group.includes(i))return
    select(group.includes(i)?group.filter(x=>x!==i):[...group,i])
    if(i===2)point(false)
    say('')
  }
  return <>
    <p className="je-tip">点人像让伙伴进出合影，举手的都是要介绍的人。给每种说法配上 be，集齐三种。</p>
    <div className="je-people" role="group" aria-label="选择合影的人" data-camera="true">
      {groupNames.map((name,i)=><button key={name} type="button" onClick={()=>toggle(i)} aria-pressed={people.includes(i)}
        aria-label={(i===2?'我':name)+(people.includes(i)?'，在合影中':'，在合影外')}
        disabled={people.length===1&&people.includes(i)}>
        <Kid who={i} ready={people.includes(i)}/><span lang="en">{name}</span>
        <small>{people.includes(i)?'入镜':'加入'}</small>
      </button>)}
    </div>
    <div className="je-panel">
      <Read words={match?subject+' '+verb+' ready.':subject} label={match?'读一读':'主语'}>
        {subject} <span className="je-blank">{match?verb:'　'}</span> ready.
      </Read>
      <div className="je-roles">{synonym}
        {!people.includes(2)&&<button type="button" onClick={()=>{point(!direct);say('')}}><Repeat2 size={15} aria-hidden="true"/>{direct?'说名字':'对着说 You'}</button>}
      </div>
      <div className="je-row" role="group" aria-label="给主语配 be">
        {forms.map(v=><button key={v} type="button" lang="en" onClick={()=>{say(v);if(v===verb&&!found.includes(v))add([...found,v])}}
          aria-pressed={answer===v}>{v}{found.includes(v)&&<Check size={15} aria-hidden="true"/>}</button>)}
      </div>
    </div>
    <Note good={match}>{match?subject+' 配 '+verb+'。'+(found.length===3?'三种配法都找到了。再对一个伙伴说 You，看看有什么不同。':
      group.length===1?'再请一位伙伴入镜，看主语怎样变。':group.includes(2)?'只留下一个名字试试，也可以对着伙伴说 You。':'再让自己入镜，把姓名和 I 连起来读。'):
      !answer?group.length===1?'画面里只有一人。说自己、叫对方或提名字，配词会不同。':'把举手的人合起来读，别只看挨着空格的那个词。':
      direct?'面对别人说 You，即使只有一位听众，搭配也和 We 一样。':
      group.length>1?'看看一共有几只举起来的手。把整组换成 '+(group.includes(2)?'We':'They')+' 再读。':
      group[0]===2?'I 是我自己说话，用它专属的那个形式。':'只有一个名字，试把它换成 '+(group[0]===0?'She':'He')+'，再想该接什么。'}</Note>
  </>
}
function Be(){return <Practice title="一起拍照，说谁准备好了" Task={GroupTask} count={1}/>}

function Classroom({plural,active}:{plural:boolean,active:boolean}){
  return <svg viewBox="0 0 330 142" className="je-photo" role="img"
    aria-label={plural?active?'两盏灯都亮着':'两盏灯都关着':active?'教室门开着':'教室门关着'}
    stroke="#38577b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="326" height="138" rx="12" fill={plural&&!active?'#c9d7ee':'#e3f2ff'} stroke="none"/>
    <path d="M3 122H327" stroke="#7b9cb8" strokeWidth="3"/>
    <path d="M18 122V22H98V122" fill="#74b9c5"/>
    <path d="M26 122V31H90V122" fill="#32798e"/>
    <path d="M30 120V35H86V120" fill="#e5f8ff"/>
    <path d="M30 109Q44 81 56 102Q71 75 86 103V120H30" fill="#8acb9e" stroke="none"/>
    {active&&!plural?<g>
      <path d="M26 31 54 11V137L26 122Z" fill="#ec9f55"/>
      <path d="M33 42 47 33V69L33 71Z" fill="#dbf7ff"/>
      <path d="M46 90V94" strokeWidth="5"/>
    </g>:<g>
      <rect x="26" y="31" width="64" height="90" rx="1" fill="#edac62"/>
      <rect x="36" y="42" width="44" height="30" rx="4" fill="#eefaff"/>
      <circle cx="78" cy="88" r="4" fill="#fff4b0"/>
    </g>}
    <rect x="123" y="50" width="179" height="60" rx="5" fill="#f4ba76"/>
    <rect x="128" y="55" width="169" height="50" rx="3" fill="#377877"/>
    <path d="M156 70H197M156 83H212M156 94H181M245 89 267 67 282 89Z" stroke="#bce2dc" strokeWidth="3" fill="none"/>
    {[164,263].map(x=><g key={x} transform={'translate('+x+' 0)'}>
      {plural&&active&&<path d="M-22 32 -49 113H49L22 32Z" fill="#ffeb8d" opacity=".25" stroke="none"/>}
      <path d="M0 3V14"/>
      <circle cx="0" cy="30" r="10" fill={plural&&active?'#ffde59':'#e3ecf8'}/>
      <path d="M-24 29Q-19 13 0 13T24 29Z" fill="#538dd2"/>
      {plural&&active&&<path d="M-22 36 -30 45M0 44V50M22 36 30 45" stroke="#bb7412" strokeWidth="3"/>}
    </g>)}
  </svg>
}
const upper=(s:string)=>s[0].toUpperCase()+s.slice(1)
function QuestionTask({index}:Sample){
  const plural=index===1
  const [active,switchState]=useState(plural)
  const [moved,move]=useState(false)
  const [punct,mark]=useState(false)
  const [miss,error]=useState('')
  const topic=plural?'the lights':'the door',be=plural?'are':'is',rest=plural?'on':'open'
  const pieces=moved?[upper(be),topic,rest]:[upper(topic),be,rest]
  const done=moved&&punct
  const answer=plural?active?'Yes, they are.':"No, they aren't.":active?'Yes, it is.':"No, it isn't."
  function shift(v:string){
    const word=v.toLowerCase()
    if(word===be){move(!moved);error('')}
    else error(word)
  }
  return <>
    <p className="je-tip">点一个词块把它提到句首，再点句尾改标点。问好后试着{plural?'开关灯':'开关门'}，听回答怎么变。</p>
    <div className="je-panel">
      <Classroom plural={plural} active={active}/>
      <button type="button" onClick={()=>switchState(!active)}>{plural?active?'关灯':'开灯':active?'关门':'开门'}</button>
    </div>
    <div className="je-ribbon" role="group" aria-label="移动英文词块">
      {pieces.map(word=><button key={word.toLowerCase()} type="button" lang="en"
        className={word.toLowerCase()===miss?'je-warm':moved&&word.toLowerCase()===be?'je-on':''}
        onClick={()=>shift(word)}>{word}</button>)}
      <button className="je-stop" type="button" aria-label={punct?'句尾问号，换回句号':'句尾句号，改成问号'}
        onClick={()=>{mark(!punct);error('')}}>{punct?'?':'.'}</button>
    </div>
    <Read label={done?'对话':'原句'} words={done?pieces.join(' ')+'? '+answer:upper(topic)+' '+be+' '+rest+'.'}/>
    <Note good={done&&!miss}>{miss?miss===topic?'这是整组主语。让它留在一起，把说明状态的 be 移到它前面。':
      rest+' 说的是状态，仍要放在主语后。要往前搬的是 be。':
      done?'开头的 '+upper(be)+' 从主语后面移到前面，问号表示等待回答。'+(active?'图上确实如此。':'图上现在的情况不同。'):
      moved?'开头已经自动大写。还有哪个符号要换，才能让人知道你在问？':
      punct?'问号已经放好。找到 '+topic+' 后面的 be，点它移到开头。':
      '先读原句，再看图。拿不准时，把 '+be+' 移到主语前面来问。'}</Note>
  </>
}
function BeQuestion(){return <Practice title="把教室里的话变成问句" swap="换个问题" Task={QuestionTask} count={2}/>}

const prep=['under','in','on']
const meanings=['盒子下方','盒子里面','盒子顶面']
const placements:[Item,number][]=[['ball',1],['car',2],['ball',0],['car',1],['ball',2],['car',0]]
function ToyBox({item,level}:{item:Item,level:number}){
  const y=[213,130,56][level]
  return <svg viewBox="0 0 270 258" role="img" aria-label={(item==='car'?'玩具车':'球')+'在'+meanings[level]}
    stroke="#35577b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="135" cy="244" rx="115" ry="8" stroke="none" fill="#c8deee"/>
    <path d="M32 173V240H49V177M221 177V240H238V173" fill="#bb8251"/>
    <rect x="18" y="78" width="234" height="101" rx="8" fill="#f4bb72"/>
    <rect x="37" y="97" width="196" height="66" rx="9" fill="#fff6dc"/>
    <rect x="12" y="69" width="246" height="13" rx="6" fill="#ffda9c"/>
    <path d="M74 240H196" stroke="#7e9fb5"/>
    <g transform={'translate(103 '+(y-32+(level===2?-13:0)+(item==='car'?6:0))+') scale(.667)'}>
      <Sketch item={item}/>
    </g>
    {level===1&&<path d="M46 107H77M48 153H92M178 153H222" stroke="#e2b678" strokeWidth="4"/>}
    <path d="M31 87H50M217 87H229" stroke="#ffe6bd" strokeWidth="3"/>
  </svg>
}
function PlaceTask({index}:Sample){
  const [item,target]=placements[index]
  const [level,place]=useState((target+(index%2?1:2))%3)
  const [tried,attempt]=useState(false)
  const match=level===target
  const zh=item==='car'?'小车':'球'
  function move(d:number){place(level+d);attempt(true)}
  return <>
    <p className="je-tip">按英文口令，把{zh}上移或下移。盒子正面有一扇透明窗。</p>
    <Read words={'Put the '+item+' '+prep[target]+' the box.'}/>
    <div className="je-panel"><div className="je-path">
      <ToyBox item={item} level={level}/>
      <div>
        <button type="button" disabled={level===2} onClick={()=>move(1)}><ArrowUp size={21} aria-hidden="true"/>上移</button>
        <button type="button" disabled={level===0} onClick={()=>move(-1)}><ArrowDown size={21} aria-hidden="true"/>下移</button>
      </div>
    </div></div>
    <Note good={match}>{match?<><b lang="en">The {item} is {prep[level]} the box.</b> {prep[level]} 表示{meanings[level]}。{level===2?'看，它正碰着顶面。':level===1?'你能透过窗看到它。':'它在两条支腿之间。'}</>:
      (tried?'现在':'起初')+zh+'在'+meanings[level]+'。'+(target===0?'under 要往盒底下面找。':target===2?'on 要让它碰到盒子的顶面。':'in 要让它进入盒子，能从小窗看到。')}</Note>
  </>
}
function Place(){return <Practice title="听口令，移动小玩具" count={placements.length} Task={PlaceTask} swap="换个口令"/>}

const spots=['in the bag','on the desk','under the chair']
const lookup:[Item,number][]=[['hat',2],['keys',0],['hat',1],['keys',2],['hat',0],['keys',1]]
function HidingSpot({place,item,show}:{place:number,item:Item,show:boolean}){
  const object=<g transform={'translate(27 '+[20,4,47][place]+') scale(.44)'}><Sketch item={item}/></g>
  return <svg viewBox="0 0 96 96" aria-hidden="true" className="je-art" stroke="#365579" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round">
    {place===0?<><path d="M12 32Q48 11 84 32L78 76H18Z" fill="#4c7898"/>
      <path d="M29 31C27 4 69 4 68 31" strokeWidth="6" fill="none"/>
      {show&&object}<path d="M12 34Q48 56 84 34L80 83Q49 90 16 83Z" fill="#67c4b4"/>
      <path d="M33 54Q49 72 63 54" fill="none"/>
    </>:place===1?<><path d="M12 46V87H21V46M75 46V87H84V46" fill="#e6a663"/>
      <rect x="12" y="43" width="72" height="21" rx="4" fill="#efb174"/>
      <path d="M44 54H52" strokeWidth="4"/>
      <rect x="5" y="37" width="86" height="10" rx="4" fill="#ffcf8a"/>
      {show&&object}
    </>:<>
      <path d="M18 50 15 86M78 50 81 86M19 49V10M77 49V10" strokeWidth="6" fill="none"/>
      <rect x="14" y="9" width="68" height="26" rx="6" fill="#8fb8ee"/>
      <rect x="10" y="43" width="76" height="12" rx="5" fill="#6a99de"/>
      {show&&object}
    </>}
  </svg>
}

function WhereTask({index}:Sample){
  const [item,spot]=lookup[index]
  const [pieces,add]=useState<string[]>([])
  const [miss,error]=useState('')
  const [look,search]=useState<number|null>(null)
  const keys=item==='keys'
  const verb=keys?'are':'is',noun='my '+item,what=keys?'两把钥匙':'一顶帽子'
  const order=['Where',verb,noun]
  const asked=pieces.length===3
  const found=look===spot
  const reply=(keys?'They are ':'It is ')+spots[spot]+'.'
  const guess=look===null?'':upper(verb)+' '+noun+' '+spots[look]+'? '+
    (keys?found?'Yes, they are.':"No, they aren't.":found?'Yes, it is.':"No, it isn't.")
  function join(w:string){
    if(w===order[pieces.length]){add([...pieces,w]);error('')}
    else error(w)
  }
  return <>
    <p className="je-tip">找{what}。先点词块拼出问地点的句子，再按英文回答点藏身处。直接点图只能问“在这里吗”。</p>
    <div className="je-panel">
      <div className="je-wordline" lang="en" aria-label="正在拼的问句">
        {order.map((w,i)=><span key={w} data-on={Boolean(pieces[i])}>{pieces[i]||'　'}</span>)}?
      </div>
      <div className="je-row" role="group" aria-label="组装地点问句">
        {[noun,'are','Where','is'].map(w=><button key={w} type="button" lang="en"
          className={miss===w?'je-warm':''} onClick={()=>join(w)} disabled={asked||pieces.includes(w)}>{w}</button>)}
        <button type="button" aria-label="撤回一个词块" disabled={!pieces.length&&!miss}
          onClick={()=>{add(pieces.slice(0,-1));error('');search(null)}}><Undo2 size={18} aria-hidden="true"/></button>
      </div>
    </div>
    {asked?<Read words={order.join(' ')+'? '+reply}/>:look!==null?<Read words={guess}/>:<Read words={noun}/>}
    <div className="je-parts" role="group" aria-label="寻找物品">
      {['包里','桌上','椅子下'].map((name,i)=><button key={name} type="button"
        aria-pressed={look===i} onClick={()=>{search(i);error('')}} className={look===i&&found?'je-done':''}>
        <HidingSpot place={i} item={item} show={i===look&&found}/><small>{name}</small>
      </button>)}
    </div>
    <Note good={asked&&found}>{miss?pieces.length===0?'先用询问地点的词开头，别先猜一个位置。':
      pieces.length===2?'开头和 be 已经有了，接下来该说要找的东西。':
      miss===noun?'Where 后面先接 be，再接要找的东西。':keys?'钥匙不止一把，留心 keys 末尾的 s。':'只有一顶帽子，和 it 用同一种 be。':
      asked&&found?'找到了！Where 让伙伴说出了地点，'+(keys?'keys 是复数，接 are。':'hat 是单数，接 is。'):
      asked?(look===null?'留心回答里的位置词。':'那儿没有。')+(spot===0?'in 让你往里面看。':spot===1?'on 让你找桌子表面。':'under 让你往椅面下看。'):
      look!==null?(found?'猜中了，但只得到了肯定回答。':'只知道不在那里。')+'试着拼出 Where 问句，让伙伴直接说出地点。':
      pieces.length===0?'把未知的地点变成一个提问词，放到最前面。':pieces.length===1?'现在想想 '+item+' 是一个还是多个，再接 be。':'最后接上要找的东西，把 my 和名词留在一起。'}</Note>
  </>
}
function Where(){return <Practice title="拼好问句，寻找失物" Task={WhereTask} count={lookup.length} swap="换个藏法"/>}

const skills=[['Amy','draw','画画'],['Ben','jump','跳跃'],['May','read','读书']] as const
function TalentScene({index,perform}:{index:number,perform:boolean}){
  const [name,,skill]=skills[index]
  return <svg viewBox="0 0 310 165" className="je-photo" role="img"
    aria-label={name+(perform?'正在'+skill:'准备表演'+skill)} stroke="#35577a" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
    <path d="M10 149H300" stroke="#91bcda" strokeWidth="4"/>
    <path d="M16 21Q140 57 300 20" fill="none"/>
    {['#e67572','#6792e5','#f8bc5e','#5cbca1','#e67572','#6792e5','#f8bc5e'].map((color,i)=>
      <path key={i} d="M0 0 12 18 24 0Z" fill={color} stroke="none" transform={'translate('+(26+39*i)+' '+(22+12*Math.sin(i*Math.PI/6))+')'}/>)}
    <ellipse cx="104" cy="148" rx="43" ry="6" fill="#b9d5de" stroke="none"/>
    <g transform={index===1&&perform?'translate(48 -20)':'translate(48 0)'}>
      <path d="M47 107V140M64 107V140" fill="none" strokeWidth="14"/>
      <path d="M46 141H35M63 141H74" stroke="#43557e" strokeWidth="11"/>
      <g transform="translate(12 23) scale(.93)">
        <Portrait who={index} ready={perform&&index===1}/>
      </g>
      {index!==2&&<><path d={index===0&&perform?'M80 103 125 83':'M80 103 96 122'} strokeWidth="14" fill="none"/>
        <path d={index===0&&perform?'M80 103 125 83':'M80 103 96 122'} strokeWidth="9" stroke={tones[index]} fill="none"/></>}
    </g>
    {index===0?<g>
      <path d="M218 53 187 149M227 53 258 149" stroke="#a67751" strokeWidth="7" fill="none"/>
      <rect x="178" y="49" width="97" height="76" rx="6" fill="#fffbed"/>
      {perform&&<g><path d="M201 83 221 60 246 83 221 106Z" fill="#77bfd4"/>
        <path d="M221 60V106L234 117 248 110M201 83H246" fill="none"/>
        <path d="M164 92 196 73" stroke="#e59335" strokeWidth="6"/></g>}
    </g>:index===1?<g>
      <rect x="189" y="119" width="88" height="28" rx="9" fill="#95d1b6"/>
      <path d="M207 118V103Q226 100 224 119ZM247 118V103Q266 100 264 119Z" fill="#69b394"/>
      {perform&&<path d="M55 127 48 139M84 121 78 134M114 122 122 133M146 117 158 126" stroke="#d97c29" strokeWidth="4"/>}
    </g>:<g>
      <rect x="189" y="118" width="86" height="27" rx="5" fill="#a0c6f3"/>
      <rect x="198" y="102" width="80" height="17" rx="4" fill="#f3b358"/>
      <rect x="189" y="87" width="83" height="15" rx="4" fill="#e48179"/>
      {perform&&<g><path d="M73 84Q91 80 108 91Q124 80 144 84V119Q126 115 108 126Q92 115 73 119Z" fill="#fffbea"/>
        <path d="M108 91V126M81 94 98 96M81 103 98 105M117 96 137 94M117 105 137 103" stroke="#7193b9"/></g>}
    </g>}
  </svg>
}
function CanTask({index}:Sample){
  const [name,verb,zh]=skills[index]
  const [modal,insert]=useState(false)
  const [extra,mark]=useState(false)
  const [suffix,attach]=useState(true)
  const [named,change]=useState(true)
  const success=modal&&!extra&&!suffix
  const who=named?name:'I'
  const source=who+' '+verb+(named?'s':'')+'.'
  const canLine=who+' can '+verb+'.'
  return <>
    <p className="je-tip">把平时的动作改成“会{zh}”。插入 can，点词尾装上或取下 s，让 {name} 上台表演。</p>
    <div className="je-panel">
      <TalentScene index={index} perform={success}/>
      <div className="je-ribbon" lang="en">
        <b>{who}</b>
        {!modal?<button type="button" aria-label="插入 can" onClick={()=>insert(true)}>＋ can</button>:
          <button type="button" aria-label={extra?'摘下 can 的 s':'给 can 加 s'} onClick={()=>mark(!extra)}>
            can{extra?<span className="je-suffix">s</span>:<span className="je-drop">＋s</span>}
          </button>}
        <button type="button" aria-label={(suffix?'摘下 ':'给 ')+verb+(suffix?' 的 s':' 加 s')} onClick={()=>attach(!suffix)}>
          {verb}{suffix?<span className="je-suffix">s</span>:<span className="je-drop">＋s</span>}
        </button>.
      </div>
    </div>
    <div className="je-row">
      <button type="button" onClick={()=>{change(!named);if(!modal)attach(!named)}}>
        <Repeat2 size={15} aria-hidden="true"/>{named?'自己说 I':'换回 '+name}
      </button>
      {modal&&<button type="button" onClick={()=>{insert(false);mark(false);attach(named)}}>说平时的动作</button>}
    </div>
    <Read label={success?'说本领':'原句'} words={success?canLine:source}/>
    <Note good={success}>{success?'本领说清了。can 后面的 '+verb+' 保持原形。换个说话人，看哪两个词不变。':
      !modal?'先读原句。表示会做某件事，把 can 放在人和动作之间。':
      extra?'即使用一个名字，can 自己也不加 s。点它把多出的字母摘下来。':
      '现在有 can 说明会做，后面的动作要用原形。看 '+verb+' 末尾还挂着哪个字母？'}</Note>
  </>
}
function Can(){return <Practice title="把动作说成本领" count={skills.length} Task={CanTask} swap="换项本领"/>}

export const activities={
  'english-initial':Initial,
  'english-blend':Blend,
  'english-article':Article,
  'english-owner':Owner,
  'english-be':Be,
  'english-be-question':BeQuestion,
  'english-place':Place,
  'english-where':Where,
  'english-can':Can,
}
