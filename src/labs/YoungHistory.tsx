import {useState, type ReactNode} from 'react'
import {ArrowRight, Check, ChevronLeft, ChevronRight, Eye, Footprints, Images, Shuffle} from 'lucide-react'
import './youngHistory.css'

function Art({children,box='0 0 100 100'}:{children:ReactNode,box?:string}) {
  return <svg viewBox={box} aria-hidden="true" focusable="false" fill="none" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
}

function Feedback({children,done=false}:{children:ReactNode,done?:boolean}) {
  return <p role="status" className={done?'yh-good':''}>{done&&<Check aria-hidden="true" size={18}/>}{children}</p>
}

// All sticker drawings use local coordinates, so the same object stays recognisable in different scenes.
function Face() {
  return <>
    <g fill="#3e3946"><ellipse cx="-12" cy="-1" rx="2.5" ry="3.5"/><ellipse cx="12" cy="-1" rx="2.5" ry="3.5"/></g>
    <g fill="#fa9780"><ellipse cx="-20" cy="5" rx="5" ry="2.5"/><ellipse cx="20" cy="5" rx="5" ry="2.5"/></g>
    <path d="M-4 6Q0 11 4 6" stroke="#9e493b" strokeWidth="2.1"/>
  </>
}

function Teddy(){
  return <>
    <g stroke="#94592f" strokeWidth="2" fill="#f6b96e">
      <circle cx="28" cy="24" r="13"/><circle cx="72" cy="24" r="13"/>
      <path d="M36 60Q7 60 12 75Q15 83 30 78L28 93H72L70 78Q85 83 88 75Q93 60 64 60Z"/>
      <path d="M50 15C28 15 17 28 17 45S32 69 50 69 83 62 83 45 72 15 50 15Z"/>
      <ellipse cx="30" cy="87" rx="12" ry="10"/><ellipse cx="70" cy="87" rx="12" ry="10"/>
    </g>
    <path d="M33 65Q50 71 67 65L70 72Q49 79 30 72Z" fill="#3988aa"/>
    <path d="M56 73L60 85 70 82 65 71" fill="#56a7bc"/>
    <g fill="#fff1ce"><ellipse cx="50" cy="51" rx="15" ry="11"/><ellipse cx="30" cy="88" rx="7" ry="5"/><ellipse cx="70" cy="88" rx="7" ry="5"/></g>
    <g fill="#4a3640"><circle cx="35" cy="39" r="3"/><circle cx="65" cy="39" r="3"/><ellipse cx="50" cy="47" rx="5" ry="3.5"/></g>
    <path d="M43 53Q46 57 50 53Q54 57 57 53M50 49V53" stroke="#79452f" strokeWidth="1.7"/>
    <path d="M26 49H32M68 49H74" stroke="#e57d55" strokeWidth="4"/>
  </>
}

function Flower() {
  return <>
    <path d="M50 44Q45 69 49 88" stroke="#479668" strokeWidth="5"/>
    <path d="M47 79Q46 53 21 62Q27 80 47 79ZM49 84Q55 56 79 65Q71 85 49 84Z" fill="#65b980"/>
    {[0,60,120,180,240,300].map(turn=><circle key={turn} transform={'rotate('+turn+' 50 36)'} cx="50" cy="19" r="13" fill="#ff8061"/>)}
    <circle cx="50" cy="36" r="13" fill="#ffdb73" stroke="#c77a35" strokeWidth="2"/>
  </>
}

function Drawing({round}:{round:number}) {
  if(round===0)return <Flower/>
  if(round===1)return <>
    <path d="M15 72a35 35 0 0 1 70 0" stroke="#e96b56" strokeWidth="11"/>
    <path d="M24 72a26 26 0 0 1 52 0" stroke="#ffc251" strokeWidth="10"/>
    <path d="M32 72a18 18 0 0 1 36 0" stroke="#52b9a3" strokeWidth="9"/>
    <path d="M9 79H35M64 79H91" stroke="#a1d5ee" strokeWidth="13"/>
  </>
  return <>
    <path d="M49 53Q35 64 49 71T43 93" stroke="#5084aa" strokeWidth="3"/>
    <path d="M49 5 86 30 49 61 12 30Z" fill="#f8b44a" stroke="#c78026" strokeWidth="2"/>
    <path d="M49 5 12 30H49L49 61 86 30H49Z" fill="#ea705c"/>
    <path d="M40 65L56 71V62L40 72Z" fill="#398bb9"/>
  </>
}

function Envelope({closed=false}:{closed?:boolean}){
  return <>
    <rect x="7" y="30" width="86" height="59" rx="6" fill="#ffda80" stroke="#b77b33" strokeWidth="2.5"/>
    <path d="M10 85 47 56Q50 54 53 56L90 85" stroke="#de9f48" strokeWidth="2"/>
    {closed&&<>
      <path d="M9 33 45 60Q50 64 55 60L91 33" fill="#ffebac" stroke="#bc8033" strokeWidth="2"/>
      <path d="M50 55C42 46 32 59 50 69 68 59 58 46 50 55Z" fill="#e65b56" stroke="#b43e43" strokeWidth="1.3"/>
    </>}
  </>
}

function Letter({stage,round}:{stage:number,round:number}) {
  return <>
    {stage===2&&<path d="M8 47V33L45 6Q50 2 55 6L92 33V47Z" fill="#cc8a46" stroke="#b77b33" strokeWidth="2"/>}
    {stage<3&&<g transform={stage===2?'translate(10 0) scale(.8)':'rotate(-6 50 50)'}>
      <rect x="10" y="9" width="80" height="83" rx="3" fill="white" stroke="#839fbd" strokeWidth="2"/>
      {stage>0&&<g transform={stage===2?'translate(25 10) scale(.5)':'translate(10 12) scale(.8)'}><Drawing round={round}/></g>}
      {stage===0&&<g transform="rotate(35 69 47)">
        <rect x="64" y="7" width="12" height="64" rx="3" fill="#ffb14c" stroke="#986333" strokeWidth="2"/>
        <path d="M64 69H76L70 86Z" fill="#f4d9af" stroke="#986333" strokeWidth="2"/><path d="M70 81V86" stroke="#3d4860" strokeWidth="4"/>
        <path d="M66 12H74" stroke="#db6e74" strokeWidth="8"/>
      </g>}
    </g>}
    {stage>=2&&<g transform={stage===2?'translate(0 12) scale(1 .95)':undefined}><Envelope closed={stage===3}/></g>}
  </>
}

function LetterStory(){
  const [stage,setStage]=useState(0)
  const [round,draw]=useState(0)
  const [note,tell]=useState('')
  const subject=['小花','彩虹','风筝'][round]
  const actions=['画'+subject,'装信封','封好口']
  const correct=['白纸和笔都在。小熊想把'+subject+'画给朋友。','画好了！现在要把画放到哪里？','画装进去了。怎样让它不掉出来？','画好、装好、封好。把这三步讲给小熊听。']
  const retry=['还没画呢。空信封里能找到'+subject+'吗？','画还在外面。先把它送到信封里去。']
  function act(i:number){
    if(i!==stage){tell(retry[stage]);return}
    setStage(stage+1);tell('')
  }
  return <div className="yh">
    <strong>点小图，帮小熊寄一幅画</strong>
    <div className="yh-post" role="img" aria-label={['小熊和白纸','小熊和画好的'+subject,'画放进打开的信封','封好的信和小熊'][stage]}>
      <Art box="0 0 320 128">
        <path d="M0 0H320V128H0Z" fill="#dfedff"/>
        <path d="M16 93H305V104H16Z" fill="#b6d4f0"/>
        <path d="M0 98H320V128H0Z" fill="#fbe1b9"/>
        <path d="M0 110H320" stroke="#eed0a4" strokeWidth="2"/>
        <g transform="translate(12 6) scale(1.08)"><Teddy/></g>
        <ellipse cx="213" cy="111" rx="64" ry="6" fill="#e8c69b"/>
        <g key={stage} className="yh-enter"><g transform="translate(155 2) scale(1.15)"><Letter stage={stage} round={round}/></g></g>
        {stage===3&&<g fill="#ed9d28"><path d="M143 34l3 9 9 3-9 3-3 9-3-9-9-3 9-3ZM277 18l4 12 12 4-12 4-4 12-4-12-12-4 12-4Z"/></g>}
      </Art>
    </div>
    <div className="yh-grid" role="group" aria-label="依次完成三个动作">
      {[[2,0,1],[1,2,0],[2,1,0]][round].map(i=><button type="button" key={i} disabled={i<stage} className="yh-tile" onClick={()=>act(i)}>
        <Art><Letter stage={i+1} round={round}/></Art>
        {i<stage&&<span className="yh-number">{i+1}</span>}{actions[i]}
      </button>)}
    </div>
    <div className="yh-base">
      <Feedback done={stage===3}>{note||correct[stage]}</Feedback>
      <button type="button" onClick={()=>{setStage(0);draw((round+1)%3);tell('')}}><Shuffle size={16} aria-hidden="true"/>换幅画</button>
    </div>
  </div>
}

function Kitten(){
  return <>
    <path d="M29 75Q3 77 9 53" stroke="#c47945" strokeWidth="12"/>
    <path d="M29 75Q3 77 9 53" stroke="#ffbb68" strokeWidth="8"/>
    <ellipse cx="54" cy="69" rx="25" ry="22" fill="#fff0d8" stroke="#b16b42" strokeWidth="2"/>
    <path d="M22 39 24 10 43 23Q52 20 63 23L82 10 84 39C98 76 6 76 22 39Z" fill="#fff3db" stroke="#b16b42" strokeWidth="2.5"/>
    <path d="M23 37 24 11 44 23 43 32Q34 43 23 37ZM83 37 82 11 62 23 63 32Q71 43 83 37Z" fill="#f8a958"/>
    <g transform="translate(53 43)"><Face/></g>
    <path d="M52 39H55L53 42Z" fill="#b66e57" stroke="#b66e57" strokeWidth="2"/>
    <path d="M39 69Q53 77 68 69" stroke="#52ad97" strokeWidth="5"/>
    <circle cx="53" cy="76" r="5" fill="#ffca4d" stroke="#b5801a" strokeWidth="1.5"/>
    <g fill="#ffe4bb" stroke="#b16b42" strokeWidth="2"><ellipse cx="39" cy="88" rx="10" ry="5"/><ellipse cx="68" cy="88" rx="10" ry="5"/></g>
  </>
}

function Cloud(){
  return <path d="M9 57Q1 35 24 32Q42 1 63 32Q88 29 91 57Z" fill="white" stroke="#a1c4d4" strokeWidth="2"/>
}

function Diary(){
  const [day,move]=useState(0)
  const [visited,mark]=useState([0])
  function walk(next:number){move(next);if(!visited.includes(next))mark([...visited,next])}
  const status=['今天周一，明天去看小猫。','今天周二，今天去看小猫！','今天周三，昨天去看了小猫。']
  return <div className="yh">
    <strong>周二看小猫，挪挪今天的脚印</strong>
    <div className="yh-journal">
      <div className="yh-grid" role="group" aria-label="点一天，把今天的脚印挪过去">
        {['周一','周二','周三'].map((name,i)=><button type="button" key={name} aria-pressed={day===i}
          onClick={()=>walk(i)} aria-label={name+(i===1?'，看小猫':'')+(day===i?'，今天':'，脚印挪到这里')}>
          {name}
          <Art>
            <path d="M0 78Q44 62 100 78V100H0Z" fill="#9ad5a8"/>
            {i===1?<Kitten/>:<>
              <g transform="translate(18 2) scale(.65)"><Cloud/></g>
              <g transform={i===0?'translate(14 34) scale(.62)':'translate(33 37) scale(.58)'}><Flower/></g>
            </>}
          </Art>
        </button>)}
      </div>
      <div className="yh-steps" aria-hidden="true">
        <span style={{transform:'translateX('+day*100+'%)'}}><b><Footprints size={22}/>今天</b></span>
      </div>
    </div>
    <div className="yh-controls">
      <button type="button" disabled={!day} onClick={()=>walk(day-1)}><ChevronLeft size={17} aria-hidden="true"/>退一天</button>
      <button type="button" disabled={day===2} onClick={()=>walk(day+1)}>过一夜<ChevronRight size={17} aria-hidden="true"/></button>
    </div>
    <Feedback done={visited.length===3}>{status[day]}{visited.length===3?'小猫没挪窝，哪句话变了？':'点日历或箭头走一走。'}</Feedback>
  </div>
}

function Person({baby=false,bow=false,coat='#4085be'}:{baby?:boolean,bow?:boolean,coat?:string}){
  return <>
    {baby?<rect x="19" y="45" width="62" height="54" rx="26" fill={coat} stroke="#356d9c" strokeWidth="1.8"/>:<>
      <path d="M17 99V83Q18 66 50 66T83 83V99Z" fill={coat}/>
      <path d="M35 67Q49 92 65 67" fill="white" stroke="#fff" strokeWidth="4"/>
      <circle cx="50" cy="87" r="3" fill="#fff"/>
    </>}
    <g transform={baby?'translate(0 7)':'translate(0 0)'}>
      <ellipse cx="50" cy="40" rx="35" ry="33" fill="#4d3f4b"/>
      <path d="M22 42Q10 35 12 47Q14 54 23 52M78 42Q90 35 88 47Q86 54 77 52" fill="#f6b88d" stroke="#ad684f" strokeWidth="1.3"/>
      <path d="M19 42Q35 35 37 24Q52 37 66 32Q75 40 81 39C86 83 16 83 19 42Z" fill="#ffcea0" stroke="#ad684f" strokeWidth="1.6"/>
      <g transform="translate(50 49)"><Face/></g>
      <path d="M33 19Q41 14 49 15" stroke="#705561" strokeWidth="4"/>
      {bow&&<g fill="#df5559" stroke="#aa393c" strokeWidth="1.6">
        <path d="M69 15C53 -2 49 24 69 19 87 35 92 4 69 15Z"/>
        <circle cx="69" cy="17" r="4" fill="#ffc062"/>
      </g>}
    </g>
    {baby&&<path d="M24 74 57 98M76 74 43 98" stroke="#dfedf5" strokeWidth="4"/>}
  </>
}

const photoOrders=[[2,0,1],[1,2,0],[2,1,0]]
const ages=[1,3,5]
function Portrait({age}:{age:number}){
  return <Art box="0 0 100 120">
    <rect width="100" height="120" rx="4" fill="#ffecd2"/>
    <path d="M0 15Q50 34 100 15" stroke="#d79363" strokeWidth="2"/>
    <path d="M2 16l4 12 9-9M85 19l9 9 4-12" fill="#4ead96"/>
    <g transform={['translate(10 1) scale(.8)','translate(6 -1) scale(.88)','translate(2 -2) scale(.96)'][age]}><Person coat="#548fac" baby={!age}/></g>
    <rect x="0" y="97" width="100" height="23" fill="#ddad79"/>
    <rect x="10" y="89" width="80" height="21" rx="6" fill="#ffb390" stroke="#c76942" strokeWidth="1.6"/>
    <path d="M10 96Q10 88 18 88H82Q90 88 90 96Q83 104 76 96Q69 104 62 96Q55 104 48 96Q41 104 34 96Q27 104 20 96Q14 103 10 96Z" fill="#fff"/>
    {Array.from({length:ages[age]},(_,j)=><g key={j} transform={'translate('+(50+13*(j-(ages[age]-1)/2))+' 85)'}>
      <rect x="-3" y="-10" width="6" height="13" rx="2" fill="#318194"/>
      <path d="M0 -21Q-8 -10 0 -11Q8 -10 0 -21" fill="#ed732e"/>
    </g>)}
  </Art>
}

function Album(){
  const [round,setRound]=useState(0)
  const [photos,position]=useState(photoOrders[0])
  const [pick,select]=useState<number|null>(null)
  const [scale,resize]=useState(0)
  const [note,tell]=useState('先点一张，再点另一张，让它们换位置。')
  const done=photos.every((v,i)=>v===i)
  function exchange(i:number) {
    if(pick===i){select(null);tell('松开了。再选两张试试。');return}
    if(pick===null){select(i);tell('拿起了'+ages[photos[i]]+'岁这张。想和谁换？');return}
    const copy=photos.slice()
    copy[i]=photos[pick];copy[pick]=photos[i]
    position(copy);select(null)
    tell(copy[0]>copy[1]?'看看左边两张，先过几岁生日？':'再比比右边两张的岁数。')
  }
  function again(){
    const next=(round+1)%photoOrders.length
    setRound(next);position(photoOrders[next]);select(null)
    tell('照片又打乱啦。数数生日蜡烛，再来排。')
  }
  return <div className="yh">
    <strong>给小禾的生日照从小排到大</strong>
    <div className="yh-rule">早一点 <span/><ArrowRight aria-hidden="true" size={17}/> 晚一点</div>
    <div className="yh-grid yh-portraits" role="group" aria-label="点两张相片交换位置">
      {photos.map((v,i)=><button key={i} type="button" className="yh-tile" aria-pressed={i===pick} onClick={()=>exchange(i)}
        aria-label={'第'+(i+1)+'张，'+ages[v]+'岁生日照'}>
        <span className="yh-frame">
          <span style={{width:[98,85,74][(scale+v)%3]+'%'}}><Portrait age={v}/></span>
        </span>
        {ages[v]}岁
      </button>)}
    </div>
    <div className="yh-controls">
      <button type="button" onClick={()=>{resize((scale+1)%3);select(null);tell('相片大小换了，生日先后会变吗？')}}><Images size={17} aria-hidden="true"/>换大小</button>
      <button type="button" onClick={again}><Shuffle size={17} aria-hidden="true"/>打乱</button>
    </div>
    <Feedback done={done&&pick===null}>{done&&pick===null?'先一岁，再三岁，最后五岁。换个大小，先后还一样！':note}</Feedback>
  </div>
}

function AlbumPage({now,hasBear,hasBaby}:{now:boolean,hasBear:boolean,hasBaby:boolean}){
  return <Art box="0 0 164 129">
    <path d="M0 0H164V130H0Z" fill="#fff0cc"/>
    <path d="M0 0V87H164V0Z" fill={now?'#d9eefb':'#e8e8d8'}/>
    <path d="M0 8Q80 30 164 8" stroke="#86a6b3" strokeWidth="2"/>
    {[12,37,62,87,112,137].map((x,i)=><path key={i} transform={'translate('+x+' '+(i===0||i===5?10:i===1||i===4?13:17)+')'}
      d="M0 0H14L7 13Z" fill={['#e68861','#41a68e','#6991cd'][i%3]}/>)}
    <ellipse cx="88" cy="115" rx="68" ry="8" fill="#e1bf83" fillOpacity=".54"/>
    <g transform={now?'translate(8 4) scale(1.1)':'translate(15 26) scale(.88)'}><Person bow coat="#df655e"/></g>
    {hasBaby&&<g className="yh-enter"><g transform="translate(64 54) scale(.62)"><Person baby/></g></g>}
    {hasBear?<g className="yh-enter"><g transform="translate(108 63) scale(.53)"><Teddy/></g></g>:
      <g stroke="#92754b" strokeWidth="2.3">
        <circle cx="134" cy="94" r="19" strokeDasharray="4 5" fill="#fff8e8"/>
        <path d="M134 86V102M126 94H142"/>
      </g>}
  </Art>
}

function Family(){
  const [choice,choose]=useState(0)
  const [bears,show]=useState([false,false])
  const [baby,place]=useState(false)
  const [note,tell]=useState('小熊在妈妈小时候就有了。把它贴到两张照片里吧。')
  const complete=bears.every(Boolean)&&baby
  function stamp(i:number) {
    if(choice===1) {
      if(!i){tell('那时妈妈还是小朋友，小星还没出生。让妈妈先长大吧。');return}
      if(baby){tell('小星已经在妈妈怀里了。再找找小熊。');return}
      place(true);tell('妈妈长大后，小星才出生。小熊在哪张照片里呢？')
      choose(0)
    } else {
      if(bears[i]){tell('这里已经有小熊了。换一张照片或换张贴纸试试。');return}
      const next=bears.map((b,j)=>b||i===j)
      show(next)
      if(next.every(Boolean)){choose(1);tell('两张都有小熊。选一张能贴上小星的照片。')}
      else tell('小熊贴好啦。同一只小熊还陪着另一张照片里的妈妈。')
    }
  }
  return <div className="yh">
    <strong>选贴纸，再点妈妈的照片</strong>
    <div className="yh-grid yh-family">
      {['妈妈小时候','小星出生后'].map((label,i)=><button key={label} type="button" onClick={()=>stamp(i)} disabled={complete}
        aria-label={label+(bears[i]?'，有小熊':'，小熊还没贴')+(i&&baby?'，有小星':'')}>
        <AlbumPage now={!!i} hasBear={bears[i]} hasBaby={!!i&&baby}/>{label}
      </button>)}
    </div>
    <div role="group" aria-label="贴纸" className="yh-controls yh-stickers">
      {['小熊','小星'].map((label,i)=><button type="button" key={i} aria-pressed={choice===i} disabled={complete}
        onClick={()=>{choose(i);tell(i?'小星是妈妈的宝宝。试试哪张照片能放小星。':'点照片，给妈妈贴上陪她长大的小熊。')}}>
        <Art>{i?<Person baby/>:<Teddy/>}</Art>{label}{(i?baby:bears.every(Boolean))&&<Check aria-hidden="true" size={15}/>}
      </button>)}
    </div>
    <Feedback done={complete}>{complete?'小熊陪妈妈长大。妈妈小时候，小星还没出生。哪一张里有小星？':note}</Feedback>
  </div>
}

function YardItem({item}:{item:string}) {
  switch(item){
    case '大树':return <>
      <path d="M45 94 48 39 54 39 57 94Z" stroke="#995f43" strokeWidth="2" fill="#b57452"/>
      <path d="M50 69 31 54M52 60 70 40" stroke="#995f43" strokeWidth="5"/>
      <path d="M28 64Q-3 57 15 30Q18 13 34 17Q50 -1 67 17Q90 17 87 37Q103 64 72 68Q57 75 45 64Q34 69 28 64" fill="#55b782" stroke="#337c60" strokeWidth="2"/>
      <path d="M26 30Q28 23 37 25M48 18Q56 13 61 23" stroke="#afe59f" strokeWidth="5"/>
      <g fill="#fff1af"><circle cx="25" cy="46" r="4"/><circle cx="56" cy="35" r="4"/><circle cx="73" cy="51" r="4"/></g>
    </>
    case '红门':return <>
      <path d="M13 93V35Q13 7 50 7T87 35V93Z" fill="#ffdfa0" stroke="#ae7744" strokeWidth="2"/>
      <path d="M24 93V38Q24 18 50 18T76 38V93Z" fill="#da6255" stroke="#aa4339" strokeWidth="2.5"/>
      <path d="M50 19V93M31 40H43M57 40H69" stroke="#9f3f37" strokeWidth="2"/>
      <circle cx="40" cy="58" r="5" fill="#ffd56d"/><circle cx="60" cy="58" r="5" fill="#ffd56d"/>
    </>
    case '路灯':return <>
      <path d="M50 40V93M38 93H62" stroke="#475b76" strokeWidth="7"/>
      <path d="M29 25H71L64 53H36Z" fill="#ffdb70" stroke="#475b76" strokeWidth="4"/>
      <path d="M24 25 50 8 76 25Z" fill="#497fa7" stroke="#475b76" strokeWidth="3"/>
      <path d="M18 40H8M82 40H92M26 56 18 63M74 56 82 63" stroke="#e89d33" strokeWidth="4"/>
    </>
    case '长椅':return <>
      <path d="M22 48V89M78 48V89" stroke="#744d3b" strokeWidth="7"/>
      <g fill="#eca855" stroke="#a26027" strokeWidth="2.5">
        <rect x="9" y="30" width="82" height="30" rx="5"/>
        <rect x="5" y="65" width="90" height="11" rx="4"/>
      </g>
      <path d="M9 45H91" stroke="#b36b36" strokeWidth="2"/>
    </>
    case '水缸':return <>
      <path d="M21 39Q1 59 27 88Q50 97 73 88Q99 59 79 39Z" fill="#7fabce" stroke="#355c83" strokeWidth="3"/>
      <ellipse cx="50" cy="39" rx="33" ry="10" fill="#cef5fc" stroke="#355c83" strokeWidth="4"/>
      <path d="M19 66Q50 80 81 66" stroke="#e5f7ff" strokeWidth="6"/>
    </>
    default:return <>
      <g transform="translate(9 -3) scale(.83)"><Flower/></g>
      <path d="M26 62H74L67 92H33Z" fill="#dc7253" stroke="#9c4d37" strokeWidth="2"/>
      <rect x="21" y="58" width="58" height="11" rx="3" fill="#ffad6c" stroke="#9c4d37" strokeWidth="2"/>
    </>
  }
}

const yards=[
  [['大树','红门','水缸'],['大树','红门','花盆']],
  [['花盆','长椅','路灯'],['水缸','长椅','大树']],
  [['路灯','水缸','花盆'],['路灯','红门','花盆']],
]
function Compare(){
  const [round,setRound]=useState(0)
  const [first,select]=useState<number|null>(null)
  const [marks,match]=useState<number[]>([])
  const [note,tell]=useState('先点以前的一样东西，再点现在同一处。')
  const views=yards[round],done=marks.length===3
  function inspect(row:number,col:number){
    const id=row*3+col,label=views[row][col],other=row?'以前':'现在'
    if(marks.includes(col)){
      tell(views[0][col]===views[1][col]?'这里两次都是'+label+'。':'这里从'+views[0][col]+'换成了'+views[1][col]+'。')
      return
    }
    if(first===null||Math.floor(first/3)===row){select(id);tell('找到'+label+'了。再看'+other+'，点同一个位置。');return}
    if(first%3!==col){tell('两根手指上下对齐。你选的两处在同一边吗？');return}
    match([...marks,col]);select(null)
    tell(views[0][col]===views[1][col]?'一样，两张图里都有'+label+'。':'换了，以前是'+views[0][col]+'，现在是'+views[1][col]+'。')
  }
  return <div className="yh">
    <strong>上下找一对，院子哪里变了？</strong>
    <div className="yh-yard">
      {views.map((view,row)=><div key={row} className="yh-yard-row">
        <b>{row?'现在':'以前'}</b>
        {view.map((item,i)=><button type="button" key={i} onClick={()=>inspect(row,i)} aria-pressed={first===row*3+i}
          data-pair={marks.includes(i)||undefined} aria-label={(row?'现在':'以前')+['左边','中间','右边'][i]+item+(marks.includes(i)?'，已对过':'')}>
          <Art><ellipse cx="50" cy="93" rx="36" ry="5" fill="#92bd87"/><YardItem item={item}/></Art>
        </button>)}
      </div>)}
      <div className="yh-yard-row yh-pairs" aria-hidden="true"><i/>{views[0].map((item,i)=>
        <span key={i} data-change={item!==views[1][i]&&marks.includes(i)||undefined}>
          {marks.includes(i)?(item===views[1][i]?'一样':'换了'):'↕'}
        </span>)}</div>
    </div>
    <div className="yh-base">
      <Feedback done={done}>{note}{done?'说一个没变的，再说一个变了的。':''}</Feedback>
      <button type="button" onClick={()=>{setRound((round+1)%yards.length);match([]);select(null);tell('换了个小院。把上下同一处配成一对。')}}><Shuffle size={16} aria-hidden="true"/>换小院</button>
    </div>
  </div>
}

function Weather({sunny}:{sunny:boolean}) {
  if(sunny)return <>
    {[0,45,90,135,180,225,270,315].map(a=><path key={a} transform={'rotate('+a+' 50 50)'} d="M50 10V19" stroke="#eb9a21" strokeWidth="6"/>)}
    <circle cx="50" cy="50" r="23" fill="#ffce54" stroke="#e99a28" strokeWidth="2"/>
  </>
  return <>
    <Cloud/>
    <path d="M24 66 19 78M48 66 42 85M72 66 67 78" stroke="#3881c0" strokeWidth="5"/>
  </>
}

function Umbrella(){
  return <>
    <path d="M50 16V87Q50 96 42 96Q34 96 34 88" stroke="#465976" strokeWidth="4"/>
    <path d="M4 54Q9 17 50 17Q91 17 96 54Q83 44 70 54Q50 43 30 54Q17 44 4 54Z" fill="#ee6757" stroke="#a6403a" strokeWidth="2"/>
    <path d="M30 53Q33 19 50 18Q67 19 70 53Q50 43 30 53Z" fill="#ffcc62" stroke="#af543e" strokeWidth="1.7"/>
    <path d="M17 34Q24 26 32 25" stroke="#ffb7a8" strokeWidth="4"/>
  </>
}

function Notice(){
  const [weather,imagine]=useState(0)
  const [ideas,remember]=useState<number[]>([])
  const [seen,point]=useState(false)
  function choose(i:number){
    imagine(i)
    if(i&&!ideas.includes(i))remember([...ideas,i])
    if(i===0)point(true)
  }
  const done=seen&&ideas.length===2
  const notes=['原图里只有一把撑开的伞。天气呢？试试添上两种猜想。','我猜在下雨。雨云是后来添的，原图里有雨点吗？','我猜在遮阳。太阳是后来添的，原图里有太阳吗？']
  return <div className="yh">
    <strong>点伞看原图，再添上你的猜想</strong>
    <div className={'yh-window yh-weather-'+weather}>
      {[0,1].map(i=><div key={i} className="yh-imagine" aria-hidden="true">
        <Art>
          {weather?<g key={weather} className="yh-enter">{i===0||weather===1?<Weather sunny={weather===2}/>:<Cloud/>}</g>:
            <g stroke="#92aacc" strokeWidth="3" strokeDasharray="3 7"><circle cx="50" cy="50" r="32"/><path d="M41 50H59M50 41V59" strokeDasharray="none"/></g>}
        </Art>
      </div>)}
      <button type="button" aria-pressed={weather===0&&seen} onClick={()=>choose(0)} aria-label="看原图，只有一把撑开的伞">
        <Art><Umbrella/></Art><span><Eye size={16} aria-hidden="true"/>原图</span>
      </button>
    </div>
    <div className="yh-controls yh-stickers">
      {[1,2].map(i=><button key={i} type="button" onClick={()=>choose(i)} aria-pressed={weather===i}>
        <Art><Weather sunny={i===2}/></Art>{i===1?'添雨云':'添太阳'}
      </button>)}
    </div>
    <Feedback done={done}>{done?'看见的是伞，雨天和晴天都能猜。你能换个故事讲讲吗？':ideas.length===2&&!seen?'两种天气都添过了。点伞拿掉猜想，还剩什么？':seen||weather?notes[weather]:'先点中间的照片。哪些东西一开始就在里面？'}</Feedback>
  </div>
}

export const activities={
  'history-order':LetterStory,
  'history-days':Diary,
  'history-growing':Album,
  'history-before':Family,
  'history-changes':Compare,
  'history-notice':Notice,
}
