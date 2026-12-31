import {useState,type ComponentType,type ReactNode} from 'react'
import {ArrowDown,ArrowLeftRight,ArrowUp,CheckCircle2,Lightbulb,Minus,Plus,Shuffle,Undo2} from 'lucide-react'
import './englishScenes.css'

type Scene={index:number}
function activity(title:string,count:number,Task:ComponentType<Scene>){
  return function EnglishScene(){
    const [index,change]=useState(0)
    return <div className="egs-lab">
      <div className="egs-head"><strong>{title}</strong>
        <button type="button" className="egs-more" onClick={()=>change((index+1)%count)}>
          <Shuffle size={16} aria-hidden="true"/>换情境 {index+1}/{count}
        </button>
      </div>
      <Task key={index} index={index}/>
    </div>
  }
}
function Note({good,children}:{good:boolean,children:ReactNode}){
  const Icon=good?CheckCircle2:Lightbulb
  return <div className="egs-note" data-good={good} role="status" aria-atomic="true">
    <Icon size={18} aria-hidden="true"/><div>{children}</div>
  </div>
}
const nums=['zero','one','two','three','four']
type Item='cap'|'cape'|'kit'|'kite'|'tap'|'tape'|'box'|'bus'|'pen'|'apple'|'bag'|'book'|'cup'
function Drawing({name,tint='#ef8566'}:{name:Item,tint?:string}){
  return <g stroke="#364967" strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx="45" cy="72" rx="33" ry="4" fill="#7f8da2" stroke="none" opacity=".21"/>
    {name==='cap'&&<>
      <path fill="#5088d9" d="M9 49C10 8 58 4 66 34L68 49Q36 65 9 49Z"/>
      <path d="M29 52Q28 30 40 18M35 15H43" fill="none" stroke="#2b578b" strokeWidth="3"/>
      <path d="M29 54Q45 43 65 42L85 51Q71 70 29 54Z" fill="#ef8867"/>
      <path fill="#ffdc74" d="M51 25L58 32L51 39L44 32Z"/>
    </>}
    {name==='cape'&&<>
      <path fill="#ee765e" d="M32 16L20 24Q24 43 6 62L29 59L45 70L62 59L84 63Q66 43 69 24L58 16Z"/>
      <path d="M33 38L29 59M56 38L62 59" fill="none" stroke="#ab4039"/>
      <path fill="#bc4d52" d="M20 24L30 10Q45 18 59 10L69 24L45 34Z"/>
      <path fill="#ffefbe" d="M30 10Q45 30 59 10L55 26L45 34L34 26Z"/>
      <circle cx="45" cy="34" r="6" fill="#ffd568"/>
    </>}
    {name==='kit'&&<>
      <path fill="none" strokeWidth="5" d="M30 29V17H60V29"/>
      <rect x="9" y="27" width="72" height="40" rx="6" fill="#f3ae4a"/>
      <path d="M9 43H81M19 37V50H27V37ZM62 37V50H70V37Z" fill="#d4e3ef"/>
      <path d="M39 55H51" strokeWidth="5"/>
    </>}
    {name==='kite'&&<>
      <path d="M42 56Q39 72 62 66Q80 60 79 73" fill="none"/>
      <path d="M40 5L71 22L42 59L10 24Z" fill={tint}/>
      <path d="M40 5L42 59L10 24Z" fill="#fff" opacity=".5" stroke="none"/>
      <path d="M40 5L42 59M10 24L71 22" fill="none"/>
      <path d="M49 61L62 73V60L49 73Z" fill="#ffcf61"/>
    </>}
    {name==='tap'&&<>
      <path d="M15 29H50Q74 29 74 50H57Q57 44 49 44H15Z" fill="#a7cbe3"/>
      <path d="M9 20H20V54H9ZM33 29V16H43V29ZM23 11H53V18H23Z" fill="#7ea2c2"/>
      <path d="M66 55Q53 72 66 72Q79 72 66 55Z" fill="#62c6ee"/>
    </>}
    {name==='tape'&&<>
      <path d="M39 13A28 28 0 1 0 39 69H83L77 62L83 55H63A28 28 0 0 0 39 13Z" fill="#f5c155"/>
      <circle cx="39" cy="41" r="28" fill="#ffdf92"/>
      <circle cx="39" cy="41" r="13" fill="#fff7df"/>
      <path d="M40 22Q55 23 58 37" stroke="#fff4d9" strokeWidth="5" fill="none"/>
    </>}
    {name==='box'&&<>
      <path d="M9 23L46 9L81 23V58L45 71L9 58Z" fill="#e9ae6a"/>
      <path d="M9 23L46 37L81 23L46 9Z" fill="#ffdb9c"/>
      <path d="M46 37V70L81 58V23Z" fill="#c88249"/>
      <path d="M22 18L58 32V43L68 40V28L32 14Z" fill="#fff0c6"/>
      <path d="M18 41L34 47V57L18 51Z" stroke="none" fill="#fff4d7"/>
    </>}
    {name==='bus'&&<>
      <path d="M6 24Q6 15 15 15H67Q76 15 78 28L83 42V58H6Z" fill="#ffc958"/>
      <path d="M13 23H53V39H13ZM61 23H72L77 39H61Z" fill="#e1f4fb"/>
      <path d="M26 23V39M40 23V39M61 43V55M8 47H54" fill="none"/>
      {[23,66].map(x=><g key={x}><circle cx={x} cy="59" r="9" fill="#495370"/><circle cx={x} cy="59" r="4" fill="white"/></g>)}
    </>}
    {name==='pen'&&<g transform="rotate(-45 45 39)">
      <path d="M10 31H76Q82 31 82 39Q82 47 76 47H10L1 39Z" fill="#709beb"/>
      <path d="M15 31V47L1 39Z" fill="#fce9b6"/>
      <path d="M45 31V47H74V31ZM51 25H69V31" fill="#9ad5e6"/>
    </g>}
    {name==='apple'&&<>
      <path d="M44 26Q38 9 50 5" stroke="#644032" strokeWidth="4" fill="none"/>
      <path d="M46 17Q53 2 70 10Q62 23 46 17Z" fill="#66b66f"/>
      <path d="M45 25C9 5 5 54 28 67Q35 71 45 67Q56 71 63 67C83 48 80 6 45 25Z" fill={tint}/>
      <path d="M25 35Q26 29 33 29" stroke="#fff5d9" strokeWidth="4" fill="none"/>
    </>}
    {name==='bag'&&<>
      <path d="M29 30V23A16 16 0 0 1 61 23V30" fill="none" strokeWidth="5"/>
      <path d="M18 25H71L78 67H12Z" fill={tint}/>
      <path d="M18 25L39 45H51L71 25" fill="#fff" fillOpacity=".32"/>
      <rect x="38" y="40" width="14" height="12" rx="4" fill="#ffdf8b"/>
    </>}
    {name==='book'&&<>
      <path fill="#fff6db" d="M9 35L25 18L79 25V55L63 68L9 60Z"/>
      <path fill="#73bba8" d="M9 22L26 8L79 16V55L62 68V31L9 22Z"/>
      <path d="M9 22V60L62 68V31Z" fill="#83a5e6"/>
      <path d="M20 36L47 40M20 45L39 48" stroke="#f9f5d9" strokeWidth="4"/>
    </>}
    {name==='cup'&&<>
      <path d="M58 29H69Q85 29 79 44Q73 55 56 51Z" fill="#fff"/>
      <path d="M12 21H65L58 59Q38 70 19 59Z" fill={tint}/>
      <ellipse cx="38.5" cy="21" rx="26.5" ry="7" fill="#fff3d8"/>
      <path d="M20 39H57" stroke="#fff" strokeWidth="4"/>
    </>}
  </g>
}
function Picture({name,tint}:{name:Item,tint?:string}){
  return <svg viewBox="0 0 90 80" aria-hidden="true"><Drawing name={name} tint={tint}/></svg>
}

const sounds=[
  {words:['cap','cape'],names:['帽子','披风'],onset:'k',vowels:['æ','eɪ'],last:'p'},
  {words:['kit','kite'],names:['工具箱','风筝'],onset:'k',vowels:['ɪ','aɪ'],last:'t'},
  {words:['tap','tape'],names:['水龙头','胶带'],onset:'t',vowels:['æ','eɪ'],last:'p'}
] as const
function SilentE({index}:Scene){
  const {words,names,onset,vowels,last}=sounds[index]
  const [extra,change]=useState(false)
  const [track,record]=useState('')
  const [triedE,explain]=useState(false)
  const n=extra?1:0
  const word=words[n]
  const parts=[onset,vowels[n],last]
  const joined=parts.join('')
  const right=track==='012'
  const problem=[...track].findIndex((token,i)=>Number(token)!==i)
  function press(pos:number){
    explain(pos===3)
    if(pos!==3)record(track+pos)
  }
  return <>
    <div className="egs-hint">请家长读 {words[0]} 和 {words[1]}。移进或拿走 e，再按读音顺序点字母。</div>
    <div className="egs-soundboard">
      <Picture name={word}/>
      <div><strong lang="en">{word[0]}<mark>{word[1]}</mark>{word[2]}{extra&&<span>e</span>}</strong>
        <b>/{joined}/</b>　{names[n]}</div>
    </div>
    <div className="egs-tiles">
      {[...words[1]].map((letter,i)=>i===3&&!extra?
        <button type="button" key={i} className="egs-move" onClick={()=>{change(true);record('');explain(false)}}>+ e<span>移进</span></button>:
        <button type="button" key={i} aria-label={i===3?'末尾的 e':'读字母 '+letter} className={track.includes(String(i))?'egs-active':''}
          disabled={track.length>=3&&i!==3} onClick={()=>press(i)}><span lang="en">{letter}</span><span>{i===3?'静音':'/'+parts[i]+'/'}</span></button>)}
    </div>
    <div className="egs-line">{[0,1,2].map(i=><span key={i}>{i>0&&' → '}{track[i]?'/'+parts[Number(track[i])]+'/':'＿'}</span>)}</div>
    <div className="egs-row">
      <button type="button" disabled={!track} onClick={()=>{record(track.slice(0,-1));explain(false)}}><Undo2 size={16} aria-hidden="true"/>退一个音</button>
      {extra&&<button type="button" onClick={()=>{change(false);record('');explain(false)}}>拿走 e</button>}
    </div>
    <Note good={right}>{triedE?'词尾 e 没有单独的声音。看中间的 '+word[1]+'，它现在读 /'+vowels[n]+'/。':
      problem>=0?'第 '+(problem+1)+' 个音该读 /'+parts[problem]+'/。退回这一步，从左往右试。':
        right?'三个音连在一起读成 /'+joined+'/。'+(extra?'加 e 后，中间从 /'+vowels[0]+'/ 变成 /'+vowels[1]+'/。have 等词例外。':'移进 e，听听中间变成什么音。'):
          '下一步读 '+word[track.length]+' 的音 /'+parts[track.length]+'/。两边的声音保持不变。'}</Note>
  </>
}

const pluralCards=[
  {name:'box',zh:'个盒子',tail:'es'},
  {name:'pen',zh:'支钢笔',tail:'s'},
  {name:'bus',zh:'辆公交车',tail:'es'}
] as const
function Plural({index}:Scene){
  const {name,zh,tail}=pluralCards[index]
  const [count,set]=useState(2)
  const [end,edit]=useState('')
  const expected=count===1?'':tail
  const ok=expected===end
  const rule=tail==='es'?name+' 末尾是 '+name.at(-1)+'，保留原词，再添 e 和 s。':name+' 变复数，末尾只添 s。'
  return <>
    <div className="egs-hint">增减架上的物品。数字会跟着变，请按顺序接上字母。</div>
    <div className="egs-shelf" role="img" aria-label={count+zh}>{Array.from({length:count},(_,i)=><Picture key={i} name={name}/>)}</div>
    <div className="egs-edit">
      <button type="button" aria-label="拿走一个" disabled={count===1} onClick={()=>set(count-1)}><Minus size={18} aria-hidden="true"/></button>
      <b>{count} {zh}</b>
      <button type="button" aria-label="添一个" disabled={count===4} onClick={()=>set(count+1)}><Plus size={18} aria-hidden="true"/></button>
    </div>
    <div className="egs-line" lang="en" data-good={ok}>{nums[count]} {name}<span className="egs-end">{end}</span></div>
    <div className="egs-row">
      {['s','e'].map(letter=><button type="button" key={letter} disabled={end.length>=3} onClick={()=>edit(end+letter)}>添 {letter}</button>)}
      <button type="button" disabled={!end} onClick={()=>edit(end.slice(0,-1))}><Undo2 size={16} aria-hidden="true"/>退一格</button>
    </div>
    <Note good={ok}>{count===1?(ok?'只有一个，读 one '+name+'。再添一个试试。':'只剩一个，退掉添上的字母，留下 '+name+'。'):
      ok?'读作 '+nums[count]+' '+name+end+'。'+rule+'像 child 变 children 要另记。':
      end.startsWith(expected)?'词尾已经拼好，退掉最后多添的字母。':
      !expected.startsWith(end)?'先退回不合适的字母。'+rule:
      end==='e'?'只添 e 还没拼完，后面再接 s。':count+' 件要用复数。'+rule}</Note>
  </>
}

const stories=[
  {name:'kite',colors:['red','blue'],paints:['#ed7063','#5d9feb']},
  {name:'apple',colors:['green','red'],paints:['#87be53','#ea6c5b']},
  {name:'bag',colors:['orange','blue'],paints:['#f1a038','#6a9fe7']}
] as const
// The small set here contains only two vowel-sound openings.
const article=(text:string)=>/^(apple|orange)( |$)/.test(text)?'an':'a'
function Known({index}:Scene){
  const {name,colors,paints}=stories[index]
  const [both,tell]=useState(false)
  const [definite,point]=useState(false)
  const [color,paint]=useState(-1)
  const noun=(color<0?'':colors[color]+' ')+name
  const phrase=(i:number)=>article(colors[i])+' '+colors[i]+' '+name
  const matches=(i:number)=>(i===0||both)&&(color<0||color===i)
  const unique=!both||color>=0
  const ok=definite&&unique
  return <>
    <div className="egs-hint">听者只听这段话。点冠词，让最后一句指回前面的一件。点图添颜色词，再点去掉。</div>
    <div className="egs-story" lang="en">I see {phrase(0)}.{both&&<> I see {phrase(1)}, too.</>}</div>
    <div className="egs-choices">
      {colors.map((word,i)=><button type="button" key={word} disabled={!both&&i===1} aria-pressed={color===i}
        aria-label={(color===i?'去掉':'加入')+'颜色词 '+word} data-found={definite&&matches(i)} onClick={()=>paint(color===i?-1:i)}>
        <Picture name={name} tint={paints[i]}/><b lang="en">{word} {name}</b>
        <span>{i===1&&!both?'还没提到':definite&&matches(i)?unique?'指到这一件':'可能指它':'已提到'}</span>
      </button>)}
    </div>
    <div className="egs-line" data-good={ok} lang="en">
      I pick up <button type="button" aria-label={'切换冠词 '+(definite?'the':article(noun))} onClick={()=>point(!definite)}>{definite?'the':article(noun)}<ArrowLeftRight size={15} aria-hidden="true"/></button> {noun}.
    </div>
    <div className="egs-row">
      <button type="button" onClick={()=>{tell(!both);if(color===1)paint(-1)}}>{both?'只讲第一件':'再讲一件'}</button>
    </div>
    <Note good={ok}>
      {!definite?article(noun)+' '+noun+' 没有明说是刚才那件。用 the 试试。':
        !unique?'前面讲过两件，the '+name+' 还指不准。点一件，补上它的颜色。':
          both?'加了 '+colors[color]+'，听者能从两件中找到 the '+noun+'。':
          '目前只提到一件，the '+name+' 已经能指回它。再讲一件，看看还能不能认出。'}
    </Note>
  </>
}

type Pose='point'|'read'|'draw'|'walk'|'jump'
function Student({pose,friend=false}:{pose:Pose,friend?:boolean}){
  const skin=friend?'#da986a':'#ffdbb4'
  const shirt=friend?'#ef9977':'#6199e8'
  const stride=pose==='walk'||pose==='jump'
  return <g stroke="#41405b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="44" cy="110" rx="32" ry="4" fill="#7087a1" opacity=".17" stroke="none"/>
    <g transform={pose==='jump'?'translate(0,-9)':undefined}>
      <path d={stride?'M36 76L21 101M51 76L69 101':'M35 76L33 101M53 76L54 101'} stroke="#364f7a" strokeWidth="11"/>
      <path d={stride?'M17 101H29M66 101H78':'M29 101H40M50 101H62'} strokeWidth="8" stroke="#40394e"/>
      <path d="M28 49Q44 39 60 49L66 81H23Z" fill={shirt}/>
      <path d="M31 57H56M30 64H58" stroke="#fff" strokeWidth="4" opacity=".76"/>
      <path d={pose==='jump'?'M26 53L12 38L9 22M60 53L75 38L79 22':
        pose==='point'?'M28 53L16 66L28 75M61 53L76 45L88 43':
        pose==='walk'?'M28 53L9 69M60 53L71 62L83 52':'M28 51L13 63L26 75M60 51L73 63L61 75'}
        strokeWidth="8" stroke={skin} fill="none"/>
      {!friend&&<path d="M23 15Q9-2 7 23L15 32Q14 22 23 22" fill="#633f3c"/>}
      <ellipse cx="44" cy="27" rx="22" ry="21" fill={skin}/>
      <path d={friend?'M22 26Q13 15 25 10L26 3L37 6L46 1L52 5Q71 5 66 28L58 20L52 24L45 17Q33 18 22 26Z':
        'M22 29Q13 6 41 4Q69 1 66 30L55 22L50 14Q43 23 22 29Z'} fill={friend?'#443b48':'#64423f'}/>
      <g stroke="none" fill="#332e43">
        <ellipse cx="37" cy="30" rx="2" ry="2.8"/><ellipse cx="55" cy="30" rx="2" ry="2.8"/>
      </g>
      <path d="M42 37Q46 41 50 37" fill="none"/>
      {pose==='read'&&<>
        <path d="M18 57Q30 54 44 61Q56 54 71 57V82Q56 79 44 86Q30 79 18 82Z" fill="#78c5a0"/>
        <path d="M44 61V85M23 64L35 66M52 66L63 63" stroke="#fff4d4" fill="none"/>
      </>}
      {pose==='draw'&&<>
        <rect x="22" y="56" width="44" height="32" rx="3" fill="#fff7df"/>
        <path d="M29 82L43 67L52 78L59 72" fill="none" stroke="#4d9277"/>
        <circle cx="32" cy="64" r="4.5" fill="#fbc660" stroke="none"/>
        <path d="M55 71L71 47L76 50L60 74L54 77Z" fill="#f3b33c"/>
      </>}
    </g>
  </g>
}

const pointed=[
  {name:'kite',zh:'风筝',unit:'只',tint:'#e8765b'},
  {name:'book',zh:'书',unit:'本',tint:'#669be5'},
  {name:'cup',zh:'杯子',unit:'个',tint:'#e69254'}
] as const
const demonstrative=(far:boolean,pair:boolean)=>far?(pair?'those':'that'):(pair?'these':'this')
function Point({index}:Scene){
  const {name,zh,unit,tint}=pointed[index]
  const [distant,move]=useState(false)
  const [two,count]=useState(false)
  const [target,order]=useState([3,2,1][index])
  const far=target>=2
  const pair=target%2===1
  const word=demonstrative(distant,two)
  const ok=far===distant&&pair===two
  const y=distant?7:90
  return <>
    <div className="egs-hint">小朋友站在前面。请家长读口令，你来搬{zh}，让画面和口令对上。</div>
    <div className="egs-cue"><b lang="en">{demonstrative(far,pair)} {name}{pair?'s':''}</b>
      <button type="button" onClick={()=>order((target+1)%4)}>换口令</button>
    </div>
    <div className="egs-pointer">
      <svg viewBox="0 0 322 175" role="img" aria-label={(distant?'远处':'近处')+(two?'有两':'有一')+unit+zh}>
        <path d="M0 0H322V75H0Z" fill="#d9ecfb"/>
        <path d="M36 75L113 175M291 75L319 175M162 75V175M0 132H322" stroke="#dac6a3" strokeWidth="2" fill="none"/>
        <path d="M69 71H285M105 163H274" stroke="#ba8853" strokeWidth="8" strokeLinecap="round"/>
        <path d={distant?'M87 111Q102 60 145 44':'M89 112L139 126'} stroke="#407080" strokeDasharray="4 6" strokeWidth="2.5" fill="none"/>
        <g transform="translate(3 65) scale(.92)"><Student pose="point"/></g>
        {Array.from({length:two?2:1},(_,i)=><g key={i} transform={'translate('+(two?110+i*84:151)+' '+y+') scale('+(distant ? .78 : .9)+')'}>
          <Drawing name={name} tint={tint}/>
        </g>)}
      </svg>
      <span data-on={distant}>远</span><span data-on={!distant}>近</span>
    </div>
    <div className="egs-row">
      <button type="button" onClick={()=>move(!distant)}>{distant?'搬到面前':'搬到远处'}</button>
      <button type="button" onClick={()=>count(!two)}>{two?'收起一':'再添一'}{unit}</button>
    </div>
    <div className="egs-line" data-good={ok} lang="en"><mark>{word}</mark> {name}{two&&<mark>s</mark>}</div>
    <Note good={ok}>
      {distant?'远处':'近处'}{two?'有两':'有一'}{unit}{zh}，用 {word}。
      {ok?'只改变远近，看看名词词尾会不会变。':far!==distant?'口令指向'+(far?'远处':'近处')+'，先把位置对上。':'位置对了，再按口令把数量改为'+(pair?'两':'一')+unit+'。'}
    </Note>
  </>
}

const deskItems=[
  {name:'book',zh:'本书',plural:'books',top:1},
  {name:'apple',zh:'个苹果',plural:'apples',top:3},
  {name:'box',zh:'个盒子',plural:'boxes',top:2}
] as const
function Desk({index}:Scene){
  const {name,zh,plural,top}=deskItems[index]
  const [above,move]=useState<number>(top)
  const [verbs,set]=useState(['are','is'])
  const [reverse,flip]=useState(top===3)
  const amounts=[above,4-above]
  const places=['on the desk','under the desk']
  const expected=amounts.map(n=>n===1?'is':'are')
  const first=expected.findIndex((v,i)=>v!==verbs[i])
  const ok=first<0&&!reverse
  const noun=(n:number)=>n===1?(name==='apple'?'an ':'a ')+name:nums[n]+' '+plural
  return <>
    <div className="egs-hint">桌上桌下共 4 {zh}，每处至少留一件。搬动后，点两句里的 is 或 are 调整，检查地点是否放反。</div>
    <div className="egs-space">
      <div className="egs-scene">
        <svg viewBox="0 0 300 190" role="img" aria-label={'桌上'+above+zh+'，桌下'+(4-above)+zh}>
          <path d="M0 165H300V190H0Z" fill="#efdbbb"/>
          <g stroke="#855638" strokeWidth="2.5" fill="#c88b53">
            <path d="M23 91V177H39L43 91ZM257 91L262 177H278V91Z"/>
            <rect x="10" y="78" width="280" height="18" rx="6" fill="#ecb574"/>
          </g>
          {amounts.map((count,j)=>Array.from({length:count},(_,i)=>
            <g key={j+'-'+i} transform={'translate('+(150+72*(i-(count-1)/2)-36)+' '+(j?118:19)+') scale(.8)'}>
              <Drawing name={name}/>
            </g>))}
        </svg>
      </div>
      <div>
        <div className="egs-row">
          <button type="button" disabled={above===3} onClick={()=>move(above+1)}><ArrowUp size={15} aria-hidden="true"/>搬上来</button>
          <button type="button" disabled={above===1} onClick={()=>move(above-1)}><ArrowDown size={15} aria-hidden="true"/>搬下去</button>
        </div>
        <div className="egs-places">
          {amounts.map((n,i)=><div key={i} className="egs-place" data-good={!reverse&&verbs[i]===expected[i]}>
            <span>{i?'桌下':'桌上'}</span>
            <strong lang="en">There{' '}
              <button type="button" aria-label={(i?'桌下':'桌上')+'切换 '+verbs[i]} onClick={()=>set(verbs.map((v,j)=>i===j?v==='is'?'are':'is':v))}>{verbs[i]}</button>{' '}
              <b>{noun(n)}</b> {places[reverse?1-i:i]}.
            </strong>
          </div>)}
        </div>
        <div className="egs-row"><button type="button" onClick={()=>flip(!reverse)}><ArrowLeftRight size={17} aria-hidden="true"/>交换两句的地点</button></div>
      </div>
    </div>
    <Note good={ok}>
      {reverse?(above===2?'两处一样多，但两句的地点与题签相反。':'')+'第一句要说桌上，用 on the desk。第二句要说桌下，用 under the desk。交换回来试试。':
        first>=0?(first?'桌下':'桌上')+'说的是 '+noun(amounts[first])+'，'+(amounts[first]===1?'只有一件，要用 is。':'有好几件，要用 are。'):
          above===2?'两处都有两件，所以两句都用 are。搬走其中一件，再看变化。':'只有一件的地方用 is，其余三件用 are。搬一件过去，让两处数量一样。'}
    </Note>
  </>
}

function Photo({pose,friend,who}:{pose:Pose,friend:boolean,who:string}){
  return <div className="egs-photo">
    <svg viewBox="0 0 296 144" role="img" aria-label={who}>
      <circle cx="254" cy="31" r="17" fill="#ffd779"/>
      <path d="M14 40Q11 24 29 23Q34 5 52 18Q74 14 75 40ZM186 59Q186 46 198 46Q209 28 222 47Q236 47 236 59Z" fill="#fff"/>
      <path d="M0 102Q75 78 170 91T296 79V144H0Z" fill="#c1e2b5"/>
      <path d="M0 121Q156 105 296 116V144H0Z" fill="#f8e8c5"/>
      <g transform={friend?'translate(47 17)':'translate(103 17)'}><Student pose={pose}/></g>
      {friend&&<g transform="translate(156 17)"><Student pose={pose} friend/></g>}
    </svg>
  </div>
}
const habits=[
  {verb:'read',what:'读书',more:''},
  {verb:'walk',what:'走路去上学',more:' to school'},
  {verb:'draw',what:'画画',more:''}
] as const
function Habit({index}:Scene){
  const {verb,what,more}=habits[index]
  const [self,speak]=useState(false)
  const [friend,invite]=useState(false)
  const [suffix,attach]=useState(false)
  const subject=self?friend?'We':'I':friend?'Mia and Ben':'Mia'
  const needsS=!friend&&!self
  const ok=needsS===suffix
  const line=subject+' '+verb+(suffix?'s':'')+more+' every day.'
  return <>
    <div className="egs-hint">每天都{what}。换说话人，或让 Ben 加入。再看动作词是否需要 s。</div>
    <div className="egs-space">
      <Photo pose={verb} friend={friend} who={(friend?'Mia 和 Ben':'Mia')+'在'+what}/>
      <div>
        <div className="egs-days" aria-label="一周七天都做">{['一','二','三','四','五','六','日'].map(d=><span key={d}>{d}<b>✓</b></span>)}</div>
        <div className="egs-focus">{self?'Mia 自己说':'旁白用名字讲'} · {friend?'两人':'一人'}</div>
        <div className="egs-row">
          <button type="button" onClick={()=>speak(!self)}>{self?'换旁白讲':'让 Mia 说'}</button>
          <button type="button" onClick={()=>invite(!friend)}>{friend?'只留 Mia':'请 Ben 加入'}</button>
        </div>
      </div>
    </div>
    <div className="egs-line" data-good={ok} lang="en"><mark>{subject}</mark> {verb}{suffix&&<mark>s</mark>}{more} every day.</div>
    <div className="egs-row"><button className="egs-move" type="button" onClick={()=>attach(!suffix)}>{suffix?'拿走 s':'给 '+verb+' 加 s'}</button></div>
    <Note good={ok}>
      {needsS?'旁白只讲 Mia，可以用 she 代替，动作词要加 s。':
        friend?(self?'Mia 把两人说成 We':'两个人名合起来相当于 they')+'，动作词用原形。':
          'Mia 说自己时用 I。虽然只有一个人，I 后面也用原形。'}
      {ok?<span lang="en"> {line}</span>:suffix?'把 s 拿掉。':'把 s 接在 '+verb+' 后面。'}
    </Note>
  </>
}

const photos=[
  {verb:'jump',what:'跳跃'},
  {verb:'draw',what:'画画'},
  {verb:'read',what:'看书'}
] as const
const voices=[
  {speaker:'旁白说 Mia',subject:'Mia',be:'is'},
  {speaker:'Mia 自己说',subject:'I',be:'am'},
  {speaker:'旁白说两人',subject:'They',be:'are'}
]
function Now({index}:Scene){
  const {verb,what}=photos[index]
  const [voice,change]=useState(index)
  const {speaker,subject,be}=voices[voice]
  const [slots,fill]=useState(['','',''])
  const expected=[be,verb,'-ing']
  const gap=slots.indexOf('')
  const wrong=slots.findIndex((word,i)=>word!==expected[i])
  const ok=wrong===-1
  const sentence=[subject,...slots.map(s=>s||'___')].join(' ').replace(verb+' -ing',verb+'ing')+'.'
  const next=()=>change((voice+1)%voices.length)
  function put(i:number,word:string){
    fill(slots.map((v,j)=>i===j?word:v))
  }
  return <>
    <div className="egs-hint">照片里正在{what}。点词块填最左边的空格，点已放的词可以取回。换镜头后，词块留在原处。</div>
    <div className="egs-space">
      <Photo pose={verb} friend={voice===2} who={(voice===2?'Mia 和 Ben':'Mia')+'正在'+what}/>
      <div>
        <div className="egs-focus">{speaker} · {subject}</div>
        <div className="egs-row"><button type="button" onClick={next}><ArrowLeftRight size={16} aria-hidden="true"/>换镜头</button></div>
      </div>
    </div>
    <div className="egs-build" data-good={ok}>
      <strong lang="en">{subject}</strong>
      {slots.map((part,i)=><button type="button" key={i} lang="en" disabled={!part}
        aria-label={part?'取回 '+part:'第'+(i+1)+'格空着'} onClick={()=>put(i,'')}>{part||i+1}</button>)}
    </div>
    <div className="egs-words">
      {['are',verb,'am','-ing','is'].map(word=><button type="button" key={word} lang="en" aria-label={'放入 '+word}
        disabled={gap<0||slots.includes(word)} onClick={()=>put(gap,word)}>{word}</button>)}
    </div>
    <div className="egs-line" data-good={ok} lang="en">{sentence}</div>
    <Note good={ok}>{ok?subject+' 配 '+be+'，'+verb+' 接 ing，合写成 '+verb+'ing。换镜头，看看哪一块要跟着主语变。':
      wrong===0?(slots[0]?'取回第一块。':'先放与主语搭配的小词。')+subject+' 要和 '+be+' 搭配。':
      wrong===1?'第二格放动作 '+verb+'，把 -ing 留给最后一格。':
        '最后接 -ing，把 '+verb+' 变成 '+verb+'ing。'}
      {!ok&&slots.includes(expected[wrong])&&'需要的词已经放在别处，先把它取回。'}
    </Note>
  </>
}

export const activities={
  'english-silent-e':activity('添上 e，试读变出的新词',sounds.length,SilentE),
  'english-plural':activity('数一数，拼出标签的词尾',pluralCards.length,Plural),
  'english-known':activity('让听者知道你拿的是哪件',stories.length,Known),
  'english-point':activity('照着口令搬远近、改数量',pointed.length,Point),
  'english-there':activity('搬动物品，改好桌边的两句话',deskItems.length,Desk),
  'english-usual':activity('谁来讲每天的事？',habits.length,Habit),
  'english-now':activity('把这一刻拼成完整的句子',photos.length,Now)
}
