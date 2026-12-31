import {useState, type ComponentType, type ReactNode} from 'react'
import {ArrowLeftRight, ArrowRight, Check, Eraser, Shuffle, Undo2} from 'lucide-react'
import {Speak} from '../Speak'
import './juniorWords.css'

type Round={index:number}
function Desk({title,repeat,count,Task}:{title:string,repeat:string,count:number,Task:ComponentType<Round>}){
  const [index,select]=useState(0)
  return <div className="jw-lab">
    <div className="jw-head">
      <strong>{title}</strong>
      <button type="button" className="jw-next" onClick={()=>select((index+1)%count)}>
        <Shuffle size={16} aria-hidden="true"/>{repeat} <span>{index+1}/{count}</span>
      </button>
    </div>
    <Task key={index} index={index}/>
  </div>
}
function Note({ok=false,children}:{ok?:boolean,children:ReactNode}){
  return <div role="status" aria-atomic="true" className="jw-note" data-ok={ok}>
    {ok&&<Check size={18} aria-hidden="true"/>}<div>{children}</div>
  </div>
}

const samples=[
  ['米','大米','m','ǐ'],['把','一把伞','b','ǎ'],['马','小马','m','ǎ'],
  ['布','花布','b','ù'],['木','木头','m','ù'],['笔','铅笔','b','ǐ'],
]
function Picture({word}:{word?:string}){
  return <svg viewBox="0 0 120 100" aria-hidden="true" stroke="#355982" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="60" cy="88" rx="45" ry="6" fill="#aecce5" opacity=".5" stroke="none"/>
    {word==='米'?<>
      <path fill="#fffef6" d="M15 50q-2-13 11-15 3-12 17-11 8-16 23-8 16-4 21 11 15 2 15 13l4 10Z"/>
      <path fill="none" stroke="#c7b694" d="M29 43l5-4m8-6 6 2m5 7 5-5m1-13 5 2m8 9 4-4m8 9 6 2"/>
      <path fill="#fff" d="M40 79h40v8H40z"/>
      <path fill="#92c9ff" d="M11 48h98Q101 82 60 82T11 48Z"/>
      <path fill="none" stroke="white" d="M20 58q39 13 80 0"/>
    </>:word==='把'?<>
      <path fill="none" strokeWidth="6" d="M60 9v65q0 19-17 10l-2-6"/>
      <path fill="#ffad70" d="M7 51Q60-23 113 51q-13-10-27 0-12-10-26 0-13-10-26 0-14-10-27 0Z"/>
      <path fill="#ffda75" d="M34 51q4-27 26-37 20 9 26 37-12-10-26 0-13-10-26 0Z"/>
    </>:word==='马'?<>
      <path fill="#85533b" d="M78 30Q99 22 100 50l7 33H80L64 37Z"/>
      <path fill="#e3a16e" d="M59 30 51 8q19 2 21 16Q89 11 91 18l-8 17q10 18 6 48H48l10-25-20 13Q12 77 14 57l21-20 9-13Z"/>
      <path fill="#85533b" d="M47 23Q31 9 25 38q16-2 22-5ZM16 54q17-6 17 17Q8 76 16 54Z"/>
      <circle cx="51" cy="40" r="4" fill="#264164" stroke="none"/>
      <path d="M40 54q9 1 14-4" fill="none"/>
    </>:word==='布'?<>
      <path fill="#8abfea" d="M9 19 95 15l15 67-87 3Z"/>
      <path fill="#ffdb84" d="M9 19h86Q65 46 68 74L8 80Z"/>
      {[0,1,2].map(i=><g key={i} transform={'translate('+(24+18*i)+' '+(34+i%2*21)+')'} stroke="none">
        <path fill="#e47f56" d="M0-2C-8-16-14 2-5 2-9 13 7 13 5 2 16-3 5-13 0-2Z"/>
        <circle r="3" fill="#fff"/>
      </g>)}
      <path fill="none" stroke="white" strokeDasharray="4 6" d="M90 27 101 73l-27 2"/>
    </>:word==='木'?<>
      <path fill="#dc9b5f" d="M13 53 81 21q26-3 29 32L42 84Z"/>
      <ellipse cx="29" cy="65" rx="20" ry="24" transform="rotate(-36 29 65)" fill="#ffe1a1"/>
      <ellipse cx="29" cy="65" rx="10" ry="15" transform="rotate(-36 29 65)" fill="none" stroke="#b4764d"/>
      <path d="M42 48 87 28M54 60l44-20M53 72l39-18" stroke="#ab6a44"/>
    </>:word==='笔'?<g transform="rotate(-40 60 50)">
      <path fill="#ffd788" d="M9 50 31 36h59v28H31Z"/>
      <path fill="#ec926e" d="M91 36h12q9 0 9 14t-9 14H91Z"/>
      <path fill="white" d="M9 50 32 36v28Z"/>
      <path fill="#355982" d="m9 50 9-6v12Z"/>
      <path d="M35 45h55M35 55h55"/>
      <path fill="#a2dbdf" d="M86 36h9v28h-9Z"/>
    </g>:<g fill="white" strokeDasharray="4 7">
      <rect x="22" y="13" width="76" height="73" rx="24"/>
      <path d="M49 38c0-17 29-17 23 1-4 9-13 8-13 17M59 67v1" fill="none" strokeWidth="6" strokeDasharray="none"/>
    </g>}
  </svg>
}
function Merge({index}:Round){
  const [front,start]=useState('')
  const [end,finish]=useState('')
  const [goal,example,initial,final]=samples[index]
  const chosen=samples.find(([, ,a,b])=>a===front&&b===end)
  const ok=goal===chosen?.[0]
  return <>
    <div className="jw-desk">
      <div className="jw-stage">
        <div className="jw-pair">
          <div className="jw-word"><small>要拼的字</small><Picture word={goal}/><strong>{goal}</strong><small>{example}</small></div>
          <ArrowRight size={18} aria-hidden="true"/>
          <div className="jw-word"><small>你拼出的音</small><Picture word={chosen?.[0]}/><strong className="jw-py">{front||'＿'}{end||'＿'}</strong><small>{chosen?.[1]||'等你来拼'}</small></div>
        </div>
        <div className="jw-row"><Speak text={goal+'。'} label={'听“'+goal+'”'}/>{chosen&&!ok&&<Speak text={chosen[0]+'。'} label={'听“'+chosen[0]+'”'}/>}</div>
      </div>
      <div className="jw-stack">
        <div>给“{goal}”拼音。点一个开头，再接一个带调的韵母。</div>
        <div className="jw-rail">
          <span>声母</span><div className="jw-row">{['b','m'].map(s=><button type="button" key={s} className="jw-py" aria-pressed={front===s} onClick={()=>start(s)}>{s}</button>)}</div>
          <span>韵母</span><div className="jw-row">{['ǎ','ǐ','ù'].map(s=><button type="button" key={s} className="jw-py jw-gold" aria-pressed={end===s} onClick={()=>finish(s)}>{s}</button>)}</div>
        </div>
      </div>
    </div>
    <Note ok={ok}>{!chosen?'照读“'+goal+'”的字音 '+initial+final+'。把声母读得短一些。':ok?
      initial+' 接上 '+final+'，连读 '+initial+final+'。只换一个部件，看看图会怎么变。':
      '现在拼成了“'+chosen[0]+'”的字音 '+front+end+'。'+(front!==initial?(initial==='m'?'“'+goal+'”开头双唇合拢，让声音从鼻子出来，试试 m。':'“'+goal+'”开头双唇合拢后放开，试试 b。'):'开头对了，后面要接 '+final+'，看清上面的调号。')}</Note>
  </>
}
function Syllable(){return <Desk title="拼字音，换张图" repeat="换个字" count={samples.length} Task={Merge}/>}

const tones=[
  {word:'马',py:'mǎ',name:'第三声',way:'先降到低处，再扬起来',dots:[2,1,4]},
  {word:'麻',py:'má',name:'第二声',way:'从中间一路扬上去',dots:[3,4,5]},
  {word:'妈',py:'mā',name:'第一声',way:'从头到尾保持高而平',dots:[5,5,5]},
  {word:'骂',py:'mà',name:'第四声',way:'从高处一路落下来',dots:[5,3,1]},
  {word:'梨',py:'lí',name:'第二声',way:'起点居中，向上扬',dots:[3,4,5]},
  {word:'里',py:'lǐ',name:'第三声',way:'起点偏低，先降再升',dots:[2,1,4]},
  {word:'力',py:'lì',name:'第四声',way:'起点高，收尾低',dots:[5,3,1]},
]
const positions=['起','中','收']
const heights=['','低','偏低','中间','偏高','高']
function Pitch({index}:Round){
  const {word,py,name,way,dots}=tones[index]
  const [current,set]=useState([0,0,0])
  const [last,touch]=useState(-1)
  const miss=current.findIndex((p,i)=>p!==dots[i])
  const wrong=last>=0&&current[last]!==dots[last]?last:current.findIndex((p,i)=>p&&p!==dots[i])
  const line=(points:number[])=>points.map((p,i)=>(50+i*100)+','+(550-p*100)).join(' ')
  return <>
    <div className="jw-stage jw-desk">
      <div className="jw-stack">
        <div className="jw-row"><b className="jw-big">{word}</b><b className="jw-py">{py}</b><Speak text={word+'。'} label="听单字"/></div>
        <strong>{name}，{way}。</strong>
        <span>在三列各点一个圈，沿虚线连出单读时的音高走向。</span>
      </div>
      <div className="jw-pitch">
        <div className="jw-scale" aria-hidden="true">{[5,4,3,2,1].map(p=><span key={p}>{heights[p]}</span>)}</div>
        <div className="jw-frets">
          <svg viewBox="0 0 300 500" preserveAspectRatio="none" aria-hidden="true">
            {[50,150,250,350,450].map(y=><path d={'M10 '+y+'h280'} key={y} stroke="#ccdaee" vectorEffect="non-scaling-stroke"/>)}
            <polyline points={line(dots)} fill="none" stroke="#ac551e" strokeWidth="2.5" strokeDasharray="4 5" vectorEffect="non-scaling-stroke"/>
            {[0,1].map(i=>current[i]&&current[i+1]?<line key={i} x1={50+100*i} x2={150+100*i} y1={550-current[i]*100} y2={550-current[i+1]*100} stroke="#2255b5" strokeWidth="4" vectorEffect="non-scaling-stroke"/>:null)}
          </svg>
          {[5,4,3,2,1].flatMap(p=>positions.map((place,i)=>
            <button type="button" className="jw-dot" key={place+p} aria-pressed={current[i]===p} aria-label={place+'，'+heights[p]+(dots[i]===p?'，虚线经过':'')}
              data-target={dots[i]===p} onClick={()=>{set(current.map((v,j)=>i===j?p:v));touch(i)}}/>))}
        </div>
        <span/><div className="jw-ends">{positions.map(place=><span key={place}>{place}</span>)}</div>
      </div>
    </div>
    <Note ok={miss<0}>{miss<0?'线连好了！手指沿线走，嘴里单读 '+py+'。换个字，比比线的起点和终点。':
      wrong>=0?'“'+positions[wrong]+'”这一列点得太'+(current[wrong]>dots[wrong]?'高，向下':'低，向上')+'移到“'+heights[dots[wrong]]+'”。':
      '先看“'+positions[miss]+'”这一列，在“'+heights[dots[miss]]+'”的位置点一下。'}</Note>
  </>
}
function Tone(){return <Desk title="给声音连条线" repeat="换个音" count={tones.length} Task={Pitch}/>}

const drops=[
  ['去','q','ǜ','ù','去学校'],['绿','l','ǜ','ù','绿色'],['鱼','','ǘ','ú','小鱼'],
  ['女','n','ǚ','ǔ','女孩'],['橘','j','ǘ','ú','橘子'],['许','x','ǚ','ǔ','许多'],
]
function Dots({index}:Round){
  const [word,head,full,bare,meaning]=drops[index]
  const [front,choose]=useState<string>()
  const [dotted,paint]=useState<boolean>()
  const keep=head==='n'||head==='l'
  const ok=front===head&&keep===dotted
  const prompt=head?'声母是 '+head:'没有声母，左边用 y 开头'
  const hasDots=dotted??true
  const left=front===undefined?'＿':front||'y'
  const draft=left+(hasDots?full:bare)
  const explanation=keep?'“'+(head==='n'?'女”写 nǚ，换成 nǔ 就成了“努力”的“努”。':'绿”写 lǜ，换成 lù 就成了“道路”的“路”。'):
    (head?'和 '+head+' 相拼，':'没有声母，ü 写成 yu。')+'省去两点，仍读 ü，声调不变。'
  return <>
    <div className="jw-stage">
      <div>给“{meaning}”的“{word}”写拼音。{prompt}，韵母是 {full}。</div>
      <div className="jw-mix jw-spelling">
        <div><small>拼起来</small><div className="jw-row jw-py"><b className="jw-box">{front===undefined?'＿':front||'无'}</b>＋<b className="jw-box jw-gold">{full}</b></div></div>
        <ArrowRight aria-hidden="true" size={22}/>
        <div><small>{ok?'写好了':'拼音草稿'}</small><div className="jw-row jw-py"><b className="jw-box">{draft}</b></div></div>
      </div>
    </div>
    <div className="jw-row" role="group" aria-label="选开头">
      {['j','q','x','n','l',''].map(s=><button type="button" key={s} className={s?'jw-character':''} aria-pressed={s===front}
        onClick={()=>{choose(s);paint(undefined)}}>{s||'无声母'}</button>)}
    </div>
    <div className="jw-row">
      <button type="button" aria-pressed={dotted===true} onClick={()=>paint(true)} disabled={front===undefined}>保留两点</button>
      <button type="button" aria-pressed={dotted===false} onClick={()=>paint(false)} disabled={front===undefined}><Eraser aria-hidden="true" size={16}/>省去两点</button>
    </div>
    <Note ok={ok}>{front===undefined?'先放开头，再给 ü 的两点做决定。':
      front!==head?'再看“'+word+'”的开头，'+prompt+'。':
      dotted===undefined?'开头放对了。两点要不要留下来？别碰声调符号。':
      ok?explanation:keep?'草稿里的 '+draft+' 是“'+(head==='n'?'努':'路')+'”的字音。这里要写 ü，给它补回两点。':
      '草稿里的两点多了。'+(head?'ü 遇到 j、q、x 就把两点藏起来。':'没有声母时，ü 写成 yu。')}</Note>
  </>
}
function Umlaut(){return <Desk title="两点藏不藏" repeat="换个字" count={drops.length} Task={Dots}/>}
type Brush={label:string,d:string}
const frame:Brush[]=[
  {label:'外竖',d:'M23 14L23 88'},
  {label:'外横折',d:'M23 16L77 16L77 88'},
  {label:'封底横',d:'M23 84H77'},
]
const inside:Brush[]=[
  {label:'内竖',d:'M37 34L38 66'},
  {label:'内横折',d:'M37 35L63 35L62 66'},
  {label:'内横',d:'M38 63H62'},
]
const writing=[
  {char:'日',list:[frame[0],frame[1],{label:'中横',d:'M23 49H77'},frame[2]],order:[2,0,3,1]},
  {char:'回',list:[frame[0],frame[1],...inside,frame[2]],order:[5,3,0,1,4,2]},
  {char:'口',list:[{label:'竖',d:'M15 21L18 82'},{label:'横折',d:'M15 23H85L82 82'},{label:'封底横',d:'M18 78H82'}],order:[1,2,0]},
]
function Grid({list,n,error,choice}:{list:Brush[],n:number,error?:number,choice?:number}){
  return <svg viewBox="0 0 100 100" className={choice===undefined?'jw-cell':''} aria-hidden="true">
    {choice===undefined&&<path d="M0 50H100M50 0V100" stroke="#a6bde4" fill="none" strokeDasharray="4 3"/>}
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth={choice===undefined?5:7}>
      {list.map(({d},i)=><path key={d} d={d} stroke={choice!==undefined&&choice===i?'#204fba':i<n-1?'#223b68':'#d8e2ef'}/>)}
      {n>0&&<path key={'ink'+n} className="jw-draw" d={list[n-1].d} pathLength={1} strokeDasharray="1" stroke="#2262c1"/>}
      {error!==undefined&&<path d={list[error].d} stroke="#b45610" strokeDasharray="4 6"/>}
    </g>
  </svg>
}
function StrokeOrder({index}:Round){
  const {char,list,order}=writing[index]
  const [step,write]=useState(0)
  const [error,warn]=useState<number>()
  const ok=step===list.length
  const hint=step===0?'从左上向下写竖。':step===1?'先向右再向下，横折不断笔。':
    step===list.length-1?'底边留到最后，从左往右封口。':char==='日'?'先在中间写一横。':
    ['写里面的“口”，先竖。','再写里面的横折。','给里面的“口”补上一横。'][step-2]
  function put(i:number){
    if(i===step){write(step+1);warn(undefined)}
    else warn(i)
  }
  return <>
    <div className="jw-desk">
      <div className="jw-stage">
        <strong>给“{char}”添笔　{step}/{list.length} 笔</strong>
        <Grid list={list} n={step} error={error}/>
        <div className="jw-small">{step?list.slice(0,step).map(s=>s.label.replace(/[外内中]|封底/g,'')).join(' → '):'浅色笔画等你来写'}</div>
      </div>
      <div className="jw-stack">
        <div>找出下一笔，点图写进田字格。</div>
        <div className="jw-row">{order.map(i=><button type="button" key={i} className="jw-stroke" aria-label={list[i].label} disabled={i<step} onClick={()=>put(i)}>
          <Grid list={list} n={0} choice={i}/>{i<step?'第'+(i+1)+'笔':list[i].label}
        </button>)}</div>
        <div className="jw-row"><button type="button" disabled={!step&&error===undefined} onClick={()=>{if(error===undefined)write(step-1);warn(undefined)}}><Undo2 size={15} aria-hidden="true"/>{error===undefined?'退一笔':'收起虚线'}</button></div>
      </div>
    </div>
    <Note ok={ok}>{ok?'“'+char+'”共 '+list.length+' 笔。'+(char==='回'?'内外两个横折各算一笔。先写完内口，最后封外口。':'上边和右边是一个横折，只算一笔，最后封底。'):
      (error===undefined?'':error===list.length-1?'虚线是底边，现在封口还早。':'虚线这笔要晚些写。')+hint}</Note>
  </>
}
function Stroke(){return <Desk title="一笔一笔写进格" repeat="换个字" count={writing.length} Task={StrokeOrder}/>}

const structures=[
  {word:'杏',parts:['木','口'],vertical:true,example:'杏子',hint:'木在上，口在下。'},
  {word:'明',parts:['日','月'],vertical:false,example:'明亮',hint:'日窄一点，放在月的左边。'},
  {word:'呆',parts:['口','木'],vertical:true,example:'发呆',hint:'口在上，木在下。'},
  {word:'林',parts:['木','木'],vertical:false,example:'树林',hint:'两个木并排，左边木的最后一笔写成点，给右边让地方。'},
  {word:'和',parts:['禾','口'],vertical:false,example:'和平',hint:'禾在左，口在右。'},
]
function Pieces({index}:Round){
  const {word,parts,vertical,example,hint}=structures[index]
  const [up,layout]=useState<boolean>(!vertical)
  const [placed,put]=useState<number[]>([])
  const spots=up?['上','下']:['左','右']
  const values=placed.map(i=>parts[i])
  const formed=structures.find(s=>s.vertical===up&&s.parts.join()===values.join())
  const ok=formed?.word===word
  return <>
    <div className="jw-desk">
      <div className="jw-stage">
        <strong>摆出“{example}”的“{word}”</strong>
        <div className="jw-board" data-vertical={up}>
          {spots.map((pos,i)=><span key={pos} data-empty={!values[i]}>{values[i]||pos+'边'}</span>)}
        </div>
        <div className="jw-row"><small>{formed?'合起来':'试拼中'}</small><strong className="jw-big">{formed?.word||'□'}</strong></div>
      </div>
      <div className="jw-stack">
        <div>先选摆法，再按顺序放入两块。点已用的卡能取回。</div>
        <div className="jw-row">{[false,true].map(v=><button type="button" aria-pressed={up===v} key={String(v)} onClick={()=>layout(v)}>{v?'上下叠':'左右排'}</button>)}</div>
        <div className="jw-parts">{(index%2?[0,1]:[1,0]).map(i=><button type="button" key={i} className="jw-character" aria-label={parts[i]+'字卡'+(i+1)} aria-pressed={placed.includes(i)}
          onClick={()=>put(placed.includes(i)?placed.filter(k=>k!==i):[...placed,i])}>{parts[i]}</button>)}
          <button type="button" disabled={placed.length!==2} onClick={()=>put([...placed].reverse())}><ArrowLeftRight aria-hidden="true" size={15}/>对调</button>
        </div>
      </div>
    </div>
    <Note ok={ok}>{ok?'拼出了“'+word+'”！'+hint:placed.length<2?'下一块放在'+spots[placed.length]+'边。观察“'+word+'”的两部分在哪里。':
      vertical!==up?'两个部件都在，位置还要改。试试把它们'+(vertical?'上下叠起来。':'左右排开。'):
      (formed?'现在是“'+formed.word+'”。':'顺序反了。')+hint+'试试对调。'}</Note>
  </>
}
function Components(){return <Desk title="摆字块，换位置" repeat="换个字" count={structures.length} Task={Pieces}/>}
const families=[
  {base:'青',sound:'qīng',order:[2,0,3,1],items:[
    ['氵','清','qīng','□水','水很干净','三点水提示水'],
    ['日','晴','qíng','□天','阳光照下来','日提示天气'],
    ['忄','情','qíng','心□','心里很高兴','竖心旁提示心里的感受'],
    ['目','睛','jīng','眼□','用它看东西','目提示眼睛'],
  ]},
  {base:'包',sound:'bāo',order:[1,2,0],items:[
    ['足','跑','pǎo','□步','双脚快快动','足字旁提示脚的动作'],
    ['扌','抱','bào','拥□','张开双臂','提手旁提示手的动作'],
    ['氵','泡','pào','水□','水面冒出小气球一样的东西','三点水提示水'],
  ]},
]
function Family({index}:Round){
  const {base,sound,items,order}=families[index]
  const [target,focus]=useState(0)
  const [result,fill]=useState<number[]>(items.map(()=>-1))
  const n=result[target]
  const ok=result.every((v,i)=>v===i)
  const [part,word,py,phrase]=items[n]||[]
  const selected=items[target]
  return <>
    <div>点一个词，再给“{base}”配左边的形旁。把每个词都补好。</div>
    <div className="jw-compose" data-count={items.length}>
      {items.map(([, , ,slot,clue],i)=><button type="button" key={clue} aria-label={slot+'，'+clue} aria-pressed={i===target} data-right={result[i]===i} onClick={()=>focus(i)}>
        <strong>{slot.split('□')[0]}<b>{items[result[i]]?.[1]||'□'}</b>{slot.split('□')[1]}</strong>
        <small>{result[i]===i?'配好了':clue}</small>
      </button>)}
    </div>
    <div className="jw-stage">
      <div className="jw-row">
        <b className="jw-box jw-big jw-gold">{part||'？'}</b>＋<b className="jw-box jw-big">{base}</b>
        <ArrowRight aria-hidden="true" size={20}/><b className="jw-box jw-big">{word||'□'}</b>
      </div>
      <div>声旁 {base} 读 {sound}，{n<0?'猜猜合起来的字怎么读。':word+' 读 '+py+'。'}</div>
      <div className="jw-row jw-sides">{order.map(i=><button type="button" key={i} aria-pressed={n===i} className={items[i][0]==='足'?'':'jw-character'}
        onClick={()=>fill(result.map((v,k)=>k===target?i:v))}>{items[i][0]==='足'?'足字旁':items[i][0]}</button>)}</div>
    </div>
    <Note ok={ok}>{ok?'整组配好了。'+(index===0?'“睛”读 jīng，“青”读 qīng，韵母相同，声母不同。':'“抱、泡、跑”都带 ao，声母或声调会变。')+'声旁只给线索。':
      n<0?'想一想，“'+selected[4]+'”和什么有关？':n===target?
      (phrase.replace('□',word)+'配对了！'+selected[5]+'。点另一个空格继续。'):
      items[n][5]+'，可以组词“'+phrase.replace('□',word)+'”。这里说的是“'+selected[4]+'”，再换一个形旁。'}</Note>
  </>
}
function Phonetic(){return <Desk title="给声旁找搭档" repeat="换一组" count={families.length} Task={Family}/>}

// 小字典的页码只对应这组练习，按拼音排序。
const timber=['M21 32H74','M50 10V90','M47 33Q39 59 17 76','M54 43Q68 51 75 62']
const rest=[
  {char:'枝',right:'支',py:'zhī',word:'树枝',strokes:['M12 23H88','M50 7V42','M20 43H77Q60 74 10 90','M24 45Q41 79 90 90']},
  {char:'桥',right:'乔',py:'qiáo',word:'小桥',strokes:['M76 8Q56 14 20 16','M9 32H91','M50 14Q48 50 8 66','M51 32Q69 55 91 62','M34 56Q36 81 17 92','M68 57V93']},
  {char:'村',right:'寸',py:'cūn',word:'村子',strokes:['M8 31H92','M67 9V88Q66 94 51 87','M22 45L37 63']},
  {char:'树',right:'对',py:'shù',word:'大树',strokes:['M6 26H43Q38 64 6 82','M9 40Q28 55 45 76','M47 33H96','M79 9V87Q77 94 64 86','M50 45L60 64']},
]
const pages=['板','材','村','杆','桂','架','林','桥','树','桃','枝','柱']
const entries=['材村杆','板林枝','架树柱','桂桥桃']
const roots=['口土扌','木日月','田目石']
function CountInk({glyph,strokes}:{glyph:string,strokes:string[]}){
  const [n,count]=useState(0)
  return <div className="jw-row">
    <svg className="jw-mini" viewBox="0 0 100 100" aria-hidden="true">
      {strokes.map((d,i)=><path d={d} key={d} stroke={i<n-1?'#234c9f':'#c8d6ed'} fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>)}
      {n>0&&<path className="jw-draw" key={n} d={strokes[n-1]} pathLength={1} strokeDasharray="1" fill="none" stroke="#b85915" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>}
    </svg>
    <div className="jw-stack"><strong>{glyph} · {n} 画</strong>
      <button type="button" onClick={()=>count((n+1)%(strokes.length+1))}>{n===strokes.length?'再数一遍':'数一笔'}</button>
    </div>
  </div>
}
function ByShape({index}:Round){
  const {char,right,py,word,strokes}=rest[index]
  const [inside,open]=useState(false)
  const [tab,turn]=useState<number>()
  const [picked,pick]=useState('')
  const ok=inside&&picked===char
  const cols=inside?entries:roots
  const column=tab===undefined?'':cols[tab-3]
  const key=inside?strokes.length:4
  function change(){
    open(!inside);turn(undefined);pick('')
  }
  return <>
    <div>查“<b className="jw-big">{char}</b>”的读音。点笔画数一数，再翻练习小字典。</div>
    <div className="jw-desk">
      <div className="jw-stage">
        <div className="jw-row"><b className="jw-big">{char}</b>＝<b className={inside?'jw-big':'jw-big jw-gold'}>木</b>＋<b className={inside?'jw-big jw-gold':'jw-big'}>{right}</b></div>
        <strong>{inside?'木部已找到，只数右边':'先数左边的木字旁'}</strong>
        <CountInk key={String(inside)} glyph={inside?right:'木字旁'} strokes={inside?strokes:timber}/>
      </div>
      <div className="jw-book">
        <strong>{inside?'② 木部 · 余下几画':'① 部首表 · 部首几画'}</strong>
        <div className="jw-row">{cols.map((col,i)=><button type="button" className="jw-tab" aria-pressed={tab===i+3} key={col}
          onClick={()=>{turn(i+3);pick('')}}>{i+3} 画</button>)}</div>
        {column?<div className="jw-row">{[...column].map(ch=><button type="button" key={ch} data-entry={ch} aria-pressed={ch===picked}
          onClick={()=>{if(!inside&&ch==='木')change();else pick(ch)}}>
          <strong>{ch}</strong>{inside&&<small>第{pages.indexOf(ch)+1}页</small>}
        </button>)}</div>:<div className="jw-small">翻开画数栏，找“{inside?char:'木'}”。</div>}
        {inside&&picked&&<div className="jw-page">练习第 {pages.indexOf(picked)+1} 页 · {picked}{ok?' '+py+'，'+word+'。':''}</div>}
        {inside&&<div><button type="button" onClick={change}>回部首表</button></div>}
      </div>
    </div>
    <Note ok={ok}>{ok?'木有四画，“'+right+'”有'+key+'画。按“木部、余'+key+'画”查到“'+char+'”，读 '+py+'。':
      tab===undefined?inside?'部首的四画不用再加。找出“'+right+'”的画数。':'部首是“木”。左边的木最后一笔写成点，仍然算一画。':
      tab!==key?'这一栏里没有“'+(inside?char:'木')+'”。再数“'+(inside?right:'木')+'”，比 '+tab+' 画'+(key>tab?'多。':'少。'):
      picked?'再比一比，“'+picked+'”的'+(inside?'右边和“'+right+'”不同。':'样子和木不一样。'):
      inside?'找到余笔栏了。点“'+char+'”翻到它的练习页。':'找到四画栏了。点“木”进入木部。'}</Note>
  </>
}
function Radical(){return <Desk title="数笔画，翻小字典" repeat="换个字" count={rest.length} Task={ByShape}/>}
const groups:Record<string,Record<string,string[][]>>={
  F:{
    fang:[['方','fāng','方向'],['房','fáng','房屋'],['放','fàng','放学']],
    feng:[['风','fēng','大风'],['峰','fēng','山峰'],['蜂','fēng','蜜蜂'],['缝','fèng','门缝']],
  },
  S:{
    shi:[['诗','shī','古诗'],['石','shí','石头'],['市','shì','城市']],
    shu:[['书','shū','书本'],['叔','shū','叔叔'],['树','shù','大树']],
  },
  Z:{
    zhong:[['中','zhōng','中间'],['钟','zhōng','时钟'],['种','zhòng','种地']],
    zhu:[['猪','zhū','小猪'],['竹','zhú','竹子'],['住','zhù','住下']],
  },
}
const lookups=[
  ['feng','峰','山□','山的尖顶'],['zhong','钟','时□','看时间的东西'],
  ['shu','书','□本','翻开来读'],['feng','蜂','蜜□','会采花蜜的虫子'],
  ['shi','石','□头','又硬又重'],['zhu','竹','□子','茎上有一节一节的植物'],
]
function BySound({index}:Round){
  const [key,target,slot,meaning]=lookups[index]
  const initial=key[0].toUpperCase()
  const [letter,setLetter]=useState('')
  const [sound,setSound]=useState('')
  const [selected,pick]=useState<string[]>()
  const py=groups[initial][key].find(([ch])=>ch===target)![1]
  const ok=selected?.[0]===target
  return <>
    <div className="jw-desk">
      <div className="jw-stage">
        <strong>听到的字音是 <b className="jw-py">{py}</b></strong>
        <div className="jw-big">{slot.split('□')[0]}<b className="jw-gold">{selected?.[0]||'□'}</b>{slot.split('□')[1]}</div>
        <span>{meaning}。查哪个字填在这里？</span>
      </div>
      <div className="jw-book">
        <strong>练习小字典 · 音节索引</strong>
        <div className="jw-row">{Object.keys(groups).map(c=><button type="button" key={c} aria-pressed={letter===c}
          onClick={()=>{setLetter(c);setSound('');pick(undefined)}}>{c}</button>)}</div>
        {letter&&<div className="jw-row">{Object.keys(groups[letter]).map(s=><button type="button" key={s} aria-pressed={sound===s}
          onClick={()=>{setSound(s);pick(undefined)}}>{s}</button>)}</div>}
        {sound&&<div className="jw-page">
          <div className="jw-row">{groups[letter][sound].map(item=><button type="button" data-entry={item[0]} aria-pressed={selected===item} key={item[0]} onClick={()=>pick(item)}>
            <small>{item[1]}</small><strong>{item[0]}</strong><small>{item[2]}</small>
          </button>)}</div>
        </div>}
      </div>
    </div>
    <Note ok={ok}>{ok?'按 '+initial+' → '+key+' → '+py+' 找到“'+target+'”。用“'+selected[2]+'”的意思再核对一次。':
      !letter?'先找 '+py+' 第一个字母对应的大写字母。'+(key.startsWith('zh')||key.startsWith('sh')?'开头有两个字母也只看第一个。':''):
      letter!==initial?'翻到 '+letter+' 了，这里都以 '+letter.toLowerCase()+' 开头。要找的字音从 '+key[0]+' 开始。':
      !sound?'首字母找对了。再找完整音节，索引里先不标调号。':
      sound!==key?'“'+sound+'”和“'+key+'”的后半段不一样，换个音节。':
      !selected?'翻到正文了。看声调和例词，点字填空。':
      selected[1]!==py?'“'+selected[0]+'”在这个词里读 '+selected[1]+'。先比一比调号。':
      '字音一样，可“'+selected[2]+'”不表示“'+meaning+'”。再找一个意思合适的字。'}</Note>
  </>
}
function Initial(){return <Desk title="翻音节索引取字" repeat="换个词" count={lookups.length} Task={BySound}/>}

const doubles=[
  {parts:['','银行','门口停着一辆','自行车','。'],char:'行',sounds:['háng','xíng'],why:['存钱、取钱的地方','车能向前行进']},
  {parts:['奶奶在花盆里','种下','','种子','。'],char:'种',sounds:['zhòng','zhǒng'],why:['把东西埋进土里的动作','能长出小苗的东西']},
  {parts:['小树','长高','了，影子也','变长','了。'],char:'长',sounds:['zhǎng','cháng'],why:['在生长，个头变高','从这头到那头距离更大']},
  {parts:['我们听着','音乐','，','快乐','地拍手。'],char:'乐',sounds:['yuè','lè'],why:['歌声、乐曲一类的声音','心里很高兴']},
]
function WordPairs({index}:Round){
  const {parts,char,sounds,why}=doubles[index]
  const [focus,mark]=useState<number>()
  const [values,assign]=useState(['',''])
  const ok=values.every((s,i)=>s===sounds[i])
  const words=[parts[1],parts[3]]
  const order=index%2?[0,1]:[1,0]
  return <>
    <div>点词语，圈出“{char}”和它的伙伴。再给这个词里的“{char}”标音。</div>
    <div className="jw-stage">
      <div className="jw-select">{parts.map((s,i)=>i%2===0?<span key={i}>{s}</span>:
        <button type="button" key={i} aria-label={'圈出'+s} aria-pressed={focus===(i-1)/2} onClick={()=>mark((i-1)/2)}>
          <span>{[...s].map((c,j)=>c===char?<b key={j}>{c}</b>:<span key={j}>{c}</span>)}</span>
        </button>)}</div>
      <div className="jw-cue">{words.map((w,i)=><div className="jw-paper" key={i}>
        <small>{w} · {char}</small><strong className="jw-py">{values[i]||'＿'}</strong>
      </div>)}</div>
    </div>
    <div className="jw-row">{order.map(i=><button type="button" key={i} className="jw-py" disabled={focus===undefined}
      aria-pressed={focus!==undefined&&values[focus]===sounds[i]} onClick={()=>assign(values.map((s,j)=>j===focus?sounds[i]:s))}>{sounds[i]}</button>)}</div>
    <Note ok={ok}>{ok?'“'+words[0]+'”的“'+char+'”读 '+sounds[0]+'，“'+words[1]+'”里的读 '+sounds[1]+'。把两个词放回整句读一遍。':
      focus===undefined?'先圈一个词，想想它说的是什么。':
      !values[focus]?'“'+words[focus]+'”说的是'+why[focus]+'。这里的“'+char+'”怎么读？':
      values[focus]!==sounds[focus]?'这个音用在“'+words[1-focus]+'”里。你圈的是“'+words[focus]+'”，说的是'+why[focus]+'。换个音试试。':
      '这个词标对了，“'+words[focus]+'”说的是'+why[focus]+'。再圈另一个词。'}</Note>
  </>
}
function Polyphone(){return <Desk title="圈词语，标字音" repeat="换一句" count={doubles.length} Task={WordPairs}/>}
const scripts=[
  {line:'你到家了',responses:['嗯，我刚进门。','对，我已经到家了。','是呀，终于见面了！'],order:[1,0,2]},
  {line:'车来了',responses:['好，我知道了。','还没呢，那是另一辆车。','太好了，终于等到了！'],order:[2,1,0]},
  {line:'下雪了',responses:['嗯，地上白了。','真的，我看见雪花了。','快看，雪花真漂亮！'],order:[0,2,1]},
]
const marks=['。','？','！']
const aims=['平静地说','想问清楚','又惊又喜']
const delivery=['平稳地告诉对方','等对方给你答案','读出强烈的惊喜']
function Listener({mood}:{mood:number}){
  const happy=mood===2
  return <svg viewBox="0 0 100 100" aria-hidden="true" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#284565">
    <path d="M11 98Q13 68 50 68T89 98" fill="#58bfaf"/>
    <g transform={mood===1?'rotate(-9 50 50)':undefined}>
      <path fill="#ffddb8" d="M17 44Q6 32 6 47t13 11C25 88 75 88 81 58Q95 61 94 47T83 44Q84 12 50 11T17 44Z"/>
      <path fill="#5b5579" d="M17 49Q5 13 36 10q2-9 14-7Q93 6 83 47q-14-9-18-24-8 13-38 12-3 11-10 14Z"/>
      {happy?<path d="M28 49q6-11 12 0M60 49q6-11 12 0" fill="none"/>:<g fill="#284565">
        <circle cx="35" cy="48" r={mood===1?5:3}/><circle cx="65" cy="48" r={mood===1?5:3}/>
      </g>}
      {mood===1&&<path d="M26 38l10-2M61 37l13-4" fill="none"/>}
      <path d="M23 56h7m40 0h7" stroke="#e98d73" strokeWidth="4"/>
      <path d={happy?'M36 58h28Q51 84 36 58Z':mood===1?'M45 61q5-9 10 0-5 10-10 0Z':mood===0?'M40 61q10 8 20 0':'M45 63h10'} fill={happy?'#eb886f':'none'}/>
    </g>
    {happy&&<path d="M8 17 4 8m12 5V4m69 10 5-9m1 16 7-4" stroke="#b97100"/>}
  </svg>
}
function Conversation({index}:Round){
  const {line,responses,order}=scripts[index]
  const [spot,focus]=useState(order[0])
  const [assigned,set]=useState([-1,-1,-1])
  const choice=assigned[spot]
  const ok=assigned.every((v,i)=>v===i)
  return <>
    <div>同一句话演三遍。点台词，盖上句末标点，看小伙伴会怎么接话。</div>
    <div className="jw-mark">{order.map(i=><button type="button" key={i} aria-label={aims[i]} aria-pressed={i===spot} data-right={assigned[i]===i} onClick={()=>focus(i)}>
      <small>{aims[i]}</small><strong>{line}<b>{marks[assigned[i]]||'□'}</b></strong>
    </button>)}</div>
    <div className="jw-stage">
      <div className="jw-row">{marks.map((m,i)=><button type="button" key={m} className="jw-sign" aria-label={['句号','问号','感叹号'][i]} aria-pressed={choice===i}
        onClick={()=>set(assigned.map((v,j)=>j===spot?i:v))}>{m}</button>)}</div>
      <div className="jw-balloon"><Listener mood={choice}/><div>{choice<0?'我在听呢。':responses[choice]}</div></div>
    </div>
    <Note ok={ok}>{ok?'三种语气都配好了。点台词换着演，问号后等回答，感叹号读出惊喜，句号平静收尾。':
      choice<0?'这次要'+delivery[spot]+'。在方格里放哪个标点？':
      choice===spot?'这样读很合适，可以'+delivery[spot]+'。再点另一句台词。':
      '用了“'+marks[choice]+'”，像在'+['平静叙述','提问','惊喜地喊'][choice]+'。可这次要'+delivery[spot]+'，试试别的标点。'}</Note>
  </>
}
function Punctuation(){return <Desk title="给台词盖标点" repeat="换一句" count={scripts.length} Task={Conversation}/>}

export const activities={
  'language-syllable':Syllable,
  'language-tone':Tone,
  'language-umlaut':Umlaut,
  'language-stroke':Stroke,
  'language-components':Components,
  'language-phonetic':Phonetic,
  'language-radical':Radical,
  'language-initial':Initial,
  'language-polyphone':Polyphone,
  'language-punctuation':Punctuation,
}
