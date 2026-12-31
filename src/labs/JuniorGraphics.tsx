import {useState, type ComponentType, type CSSProperties, type ReactNode} from 'react'
import {ArrowLeft, ArrowRight, ArrowUpDown, CheckCircle2, ChevronRight, RefreshCw} from 'lucide-react'
import './juniorGraphics.css'

type Sample = {sample:number}
const range=(n:number)=>Array.from({length:n},(_,i)=>i)
const ink='#31547b',blue='#325ecb',mint='#48ba98',gold='#ffbb42',coral='#ee765a'
const samples=['太阳','月牙','小花','小鱼']
function Scene({title,task:Task,change}:{title:string,task:ComponentType<Sample>,change:string}){
  const [sample,setSample]=useState(0)
  return <div className="jg-lab">
    <div className="jg-head"><strong>{title}</strong>
      <button type="button" onClick={()=>setSample((sample+1)%3)}><RefreshCw aria-hidden="true" size={15}/>{change}</button>
    </div>
    <Task sample={sample} key={sample}/>
  </div>
}
function Hint({done=false,children}:{done?:boolean,children:ReactNode}){
  return <div role="status" aria-atomic="true" className="jg-note" data-done={done}>
    {done&&<CheckCircle2 aria-hidden="true" size={17}/>}<span>{children}</span>
  </div>
}
function Mark({n,x=0,y=0,r=20}:{n:number,x?:number,y?:number,r?:number}){
  return <g transform={'translate('+x+' '+y+') scale('+r/20+')'} strokeLinejoin="round" strokeLinecap="round">
    {n===0?<g stroke="#b96614" strokeWidth="2.2">
      {range(8).map(i=><path key={i} transform={'rotate('+45*i+')'} d="M0-15v-4"/>)}
      <circle r="11.4" fill="#ffd771"/>
    </g>:n===1?<path d="M9-16A18 18 0 1 0 17 8A16 16 0 0 1 9-16Z" fill="#a3abf5" stroke="#5846ae" strokeWidth="2"/>:
      n===2?<g stroke="#b04455" strokeWidth="1.7">
        {range(5).map(i=><ellipse key={i} cy="-10" rx="7.5" ry="9" transform={'rotate('+72*i+')'} fill="#ff9cad"/>)}
        <circle r="6.2" fill="#ffdb67"/>
      </g>:<g stroke="#176978" strokeWidth="1.9">
        <path d="M-10 0L-19-9V9Z" fill="#56ceb3"/><ellipse cx="3" rx="15" ry="11" fill="#8ce3d1"/>
        <circle cx="10" cy="-1" r="1.8" fill="#194f70" stroke="none"/><path d="M-3-5Q6 0-3 5" fill="none"/>
      </g>}
  </g>
}
function Star({x,y,r}:{x:number,y:number,r:number}){
  return <path transform={'translate('+x+' '+y+') scale('+r/20+')'} d="M0-20L6-7L20-6L10 4L13 18L0 11L-13 18L-10 4L-20-6L-6-7Z"
    fill="#ffce59" stroke="#a8641a" strokeWidth="2.4" strokeLinejoin="round"/>
}

// The natural grain stays fixed in the wood as the edge and ticks are added.
function Ruler({sample}:Sample){
  const [edge,setEdge]=useState(false),[marks,mark]=useState(false)
  const [offset,move]=useState([1,-1,1][sample])
  const units=[5,7,4][sample],length=units*28,end=48+length
  const done=edge&&marks&&!offset
  return <>
    <div className="jg-stage">
      <svg viewBox="0 0 320 152" className="jg-art" role="img"
        aria-label={'纸条下是'+(edge?'直边':'毛边')+'木条，'+(marks?'有等距刻度':'没有刻度')+'，零点'+(offset===0?'已对齐':offset>0?'偏右':'偏左')}>
        <rect width="320" height="152" rx="15" fill="#e1f1fa"/>
        <path d="M17 29H303M17 121H303" stroke="#c3e3f6" strokeWidth="2" strokeDasharray="5 6"/>
        <g transform="translate(48 20)">
          <rect width={length} height="28" rx="3" fill={[coral,blue,mint][sample]} stroke={ink} strokeWidth="1.7"/>
          <path d={'M7 7h'+(length-14)} stroke="white" strokeOpacity=".63" strokeWidth="3" strokeLinecap="round"/>
        </g>
        <g className="jg-slide" style={{transform:'translate('+(offset*28)+'px,0)'}}>
          <path d={edge?'M39 65H281V134H39Z':'M39 71Q61 57 87 66T131 66L152 59L180 67Q217 55 226 65L256 61L281 69V127L260 137L226 129Q163 141 140 130L96 136L72 131L39 135Z'}
            fill="#f8d495" stroke="#a66e31" strokeWidth="2.2" strokeLinejoin="round"/>
          <g stroke="#e4ac60" strokeWidth="2" fill="none" opacity=".82">
            <path d="M45 121C72 111 97 132 132 122S208 125 276 118M43 91Q85 71 159 98T276 85M52 78Q88 66 112 77"/>
            <ellipse cx="182" cy="118" rx="18" ry="6"/><ellipse cx="182" cy="118" rx="8" ry="2.3"/>
          </g>
          {marks&&range(9).map(i=><g key={i} transform={'translate('+(48+28*i)+' 66)'}>
            <path d="M0 0V16" stroke={ink} strokeWidth="2.6"/>
            {i<8&&<path d="M14 0v8" stroke={ink} strokeWidth="1.8"/>}
            <text x="0" y="39" fill={ink} textAnchor="middle" fontSize="19" fontWeight="700">{i}</text>
          </g>)}
        </g>
        {[48,end].map(x=><path key={x} d={'M'+x+' 16V84'} stroke={done?'#08715a':ink} strokeWidth="2" strokeDasharray="4 3"/>)}
        {done&&<path d={'M'+(end-11)+' 88h22v21h-22Z'} fill="none" stroke="#0a7c62" strokeWidth="2.5"/>}
      </svg>
    </div>
    <div className="jg-actions">
      <button type="button" aria-pressed={edge} onClick={()=>{setEdge(!edge);if(edge)mark(false)}}>{edge?'看原边':'修直木边'}</button>
      <button type="button" aria-pressed={marks} disabled={!edge&&!marks} onClick={()=>mark(!marks)}>{marks?'擦去刻度':'添刻度'}</button>
      <button type="button" disabled={offset<=-1} onClick={()=>move(offset-1)}><ArrowLeft size={15}/>左移尺</button>
      <button type="button" disabled={offset>=1} onClick={()=>move(offset+1)}>右移尺<ArrowRight size={15}/></button>
    </div>
    <Hint done={done}>{!edge?'先把木边修直。木纹是天然长出的，能靠它一格一格量吗？':!marks?
      '边直了。添上间隔一样的刻度，看看多了什么。':offset?
        '找到 0。它在纸条左端的'+(offset>0?'右':'左')+'边，把 0 移到左端的虚线上。':
        '0 对准左端，右端在 '+units+'。纸条长 '+units+' 个大格。直边和刻度都是人加的。'}</Hint>
  </>
}
function Artifact(){return <Scene title="把木条做成尺" task={Ruler} change="换纸条"/>}

const wave='M29 110q11-13 22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0t20 0'
const line='M29 110H291'
function Bookmark({sample}:Sample){
  const [clear,change]=useState(sample===1),[straight,smooth]=useState(sample===2)
  const [cover,place]=useState(false),[pencil,trace]=useState<boolean|null>(null)
  const text=['早晨看太阳','月亮弯弯的','花儿开了呀'][sample]
  const done=cover&&clear&&straight&&pencil===true
  function swap(transparent:boolean,flat:boolean){
    change(transparent);smooth(flat);trace(null)
  }
  return <>
    <div className="jg-stage">
      <svg viewBox="0 0 320 184" className="jg-art" role="img"
        aria-label={(clear?'透明片':'硬纸片')+'，'+(straight?'直边':'波浪边')+'，'+(cover?(clear?'文字仍能看见':'文字被挡住'):'在文字下方')+
          (pencil===null?'':pencil?'，画出了直线':'，画出了波浪线')}>
        <rect width="320" height="184" rx="14" fill="#deecff"/>
        <rect x="15" y="10" width="290" height="165" rx="10" fill="#fffef8" stroke="#bacfdf" strokeWidth="2"/>
        <path d="M33 43H285M33 125H285" stroke="#d4e1f2" strokeWidth="2"/>
        <g transform="translate(39 26)">
          {range(3).map(i=><circle key={i} cx={i*15} cy="0" r="5" fill={[coral,gold,mint][i]}/>)}
        </g>
        <Mark n={sample} x={53} y={86} r={16}/>
        <text x="180" y="94" fill="#2c476c" fontSize="25" fontWeight="600" textAnchor="middle" letterSpacing="6">{text}</text>
        <g className="jg-slide" style={{transform:'translateY('+(cover?0:54)+'px)'}}>
          <path d={(straight?line:wave)+'V60H29Z'} stroke={clear?'#207a93':'#a86c30'} strokeWidth="2.1" strokeLinejoin="round"
            fill={clear?'#76dcef':'#ffdb90'} fillOpacity={clear ? .29 : 1}/>
          <path d="M39 65H280" stroke="#fff" strokeWidth="3" opacity=".78"/>
          {range(12).map(i=><path key={i} d={'M'+(42+21*i)+' 60v'+(i%2?6:9)} stroke={clear?'#328da5':'#b9833d'} strokeWidth="2"/>)}
        </g>
        {pencil!==null&&<path className="jg-line" d={pencil?line:wave} fill="none" stroke={coral} strokeWidth="4" strokeLinecap="round"/>}
      </svg>
    </div>
    <div className="jg-actions">
      <button type="button" onClick={()=>swap(!clear,straight)}>{clear?'换硬纸片':'换透明片'}</button>
      <button type="button" onClick={()=>swap(clear,!straight)}>{straight?'换波浪边':'换直边'}</button>
      <button type="button" onClick={()=>place(!cover)}>{cover?'移开看看':'盖在字上'}</button>
      <button type="button" className="jg-primary" disabled={!cover} onClick={()=>trace(straight)}>沿边画线</button>
    </div>
    <Hint done={done}>{!cover?(pencil===null?'把书签尺盖在字上。想看清字，还要在字下画直线。':'移开后，留下了'+(pencil?'直线':'弯线')+'。再盖上试试能不能读字。'):
      done?'透过尺还能读到“'+text+'”，沿着直边画出的线也直。':
        !clear?(pencil===false?'字被挡住，线也弯了。换一块能看穿的材料，再看看边。':'字被盖住了。要隔着它读字，材料得有什么本领？'):
          pencil===false?'字能看清，笔沿着波浪边拐弯了。换个边再试。':'能透过尺看字了。沿着下边画线，看看线直不直。'}</Hint>
  </>
}
function Material(){return <Scene title="读到字，画直线" task={Bookmark} change="换一页"/>}

const lane=[74,160,246]
function Car({paint}:{paint:string}){
  return <g stroke={ink} strokeWidth="2" strokeLinejoin="round">
    <rect x="-21" y="4" width="42" height="11" rx="3" fill={ink}/>
    <rect x="-21" y="37" width="42" height="11" rx="3" fill={ink}/>
    <rect x="-18" y="0" width="36" height="54" rx="11" fill={paint}/>
    <path d="M-12 14Q0 9 12 14L10 23H-10ZM-10 36H10L12 44Q0 48-12 44Z" fill="#dbf6ff"/>
    <path d="M-11 5H-7M7 5H11" stroke="#fff9d4" strokeWidth="4" strokeLinecap="round"/>
  </g>
}
function Garage({sample}:Sample){
  const door=[2,0,1][sample]
  const [pos,move]=useState([1,1,0][sample]),[inside,turn]=useState(sample===1),[run,drive]=useState(false)
  const arrived=run&&pos===door&&inside
  const top=!run?166:!inside?184:arrived?69:151
  const spot=['左边','中间','右边']
  function shift(delta:number){move(pos+delta);drive(false)}
  return <>
    <div className="jg-stage jg-sketch">
      <svg className="jg-art" viewBox="0 0 320 244" role="img"
        aria-label={'车库门在'+spot[door]+'，箭头在'+spot[pos]+(inside?'指向车库':'指向外面')+(arrived?'，车已进门':'')}>
        <path d="M25 125V47H295V125Z" fill="#e3f1ff" stroke={ink} strokeWidth="2.6"/>
        <path d="M16 47L41 18H278L304 47Z" fill="#6d90dc" stroke={ink} strokeWidth="2.6" strokeLinejoin="round"/>
        {range(7).map(i=><path key={i} d={'M'+(54+i*34)+' 25l-6 12'} stroke="#afc9fa" strokeWidth="3" strokeLinecap="round"/>)}
        {lane.map((x,i)=><g key={i} transform={'translate('+x+' 0)'}>
          {door===i?<g>
            <path d="M-31 125V64H31V125" stroke={ink} strokeWidth="3" fill="#76a0bd"/>
            <path d="M-34 125V60H34V125" stroke="#307a65" strokeWidth="2.7" fill="none"/>
          </g>:<g stroke={ink} strokeWidth="2.4">
            <rect x="-20" y="71" width="40" height="27" rx="4" fill="#fff6c9"/>
            <path d="M0 71V98m-20-13h40"/>
          </g>}
        </g>)}
        <path d="M15 125H305" stroke={ink} strokeWidth="2" strokeDasharray="4 4"/>
        <g className="jg-slide" style={{transform:'translateX('+lane[pos]+'px)'}}>
          <g transform="translate(0 140)">
            <path d={run&&inside&&!arrived?'M0 6V-20m-10 10L0-20l10 10':'M0 18V-20m-10 10L0-20l10 10'} fill="none"
              transform={inside?'':'rotate(180)'} stroke={blue} strokeLinecap="round" strokeLinejoin="round" strokeWidth="5.3"/>
            <text textAnchor="middle" x="-45" y="15" fontSize="18" fill={blue} fontWeight="700">{inside?'进去':'出去'}</text>
          </g>
          <g className="jg-slide" style={{transform:'translateY('+top+'px)'}}><Car paint={[coral,gold,mint][sample]}/></g>
        </g>
      </svg>
    </div>
    <div className="jg-actions">
      <button type="button" disabled={pos===0} onClick={()=>shift(-1)}><ArrowLeft size={15}/>左移箭头</button>
      <button type="button" disabled={pos===2} onClick={()=>shift(1)}>右移箭头<ArrowRight size={15}/></button>
      <button type="button" onClick={()=>{turn(!inside);drive(false)}}><ArrowUpDown size={15}/>调转方向</button>
      <button type="button" className="jg-primary" onClick={()=>drive(!run)}>{run?'回到起点':'照图试开'}</button>
    </div>
    <Hint done={arrived}>{arrived?'车进门了！箭头放在门前，朝向门里，旁边还写了“进去”。':
      !run?'窗下是墙。把箭头移到门口，指向车库，再让小车照图开。':
        !inside?'车离门更远了。沿箭头从尾巴指到尖头，它朝哪边？':'车在墙前停住了。箭头指着窗下还是门洞？移一移。'}</Hint>
  </>
}
function Sketch(){return <Scene title="画出进车库的路" task={Garage} change="换车库"/>}

const nouns=['故事卡','图画卡'],verbs=['打开','收藏']
function MiniCard({index,open}:{index:number,open:boolean}){
  return <g>
    <rect x="-38" y="3" width="76" height="86" rx="8" fill="#adc5dc" opacity=".55"/>
    <rect x="-38" width="76" height="86" rx="8" stroke={ink} strokeWidth="2" fill="#fffefa"/>
    <rect x="-32" y="6" width="64" height="49" rx="6" fill={index?'#d1eff7':'#fff0c9'}/>
    {index?<g>
      <Mark n={0} x={17} y={20} r={10}/><path d="M-31 51L-9 24L9 46L18 38L30 51Z" fill="#40b193"/>
      {open&&<path d="M-31 49Q-17 40 0 49T31 49" fill="none" stroke="#518ee4" strokeWidth="5"/>}
    </g>:<g>
      <Mark n={1} x={-14} y={23} r={12}/><Star x={16} y={17} r={6}/>
      {open?<path d="M-24 44H19M-24 36H24" stroke="#ac672b" strokeWidth="3" strokeLinecap="round"/>:<Star x={5} y={37} r={9}/>}
    </g>}
    <text y="76" textAnchor="middle" fontSize="18" fill={ink} fontWeight="700">{nouns[index]}</text>
    {open&&<text y="111" textAnchor="middle" fontSize="18" fill={ink} fontWeight="600">{index?'山下有条河':'月亮找星星'}</text>}
  </g>
}
function Wording({sample}:Sample){
  const a=[1,0,1][sample],b=[0,1,1][sample]
  const [verb,setVerb]=useState(1-a),[noun,setNoun]=useState(1-b),[tested,test]=useState(false)
  const done=tested&&verb===a&&noun===b
  const goal=verbs[a]+nouns[b],label=verbs[verb]+nouns[noun]
  return <>
    <div className="jg-stage jg-reader">
      <svg className="jg-art" viewBox="0 0 320 164" role="img"
        aria-label={'要'+goal+'。'+(tested?'刚才'+label:'两张卡都在桌上')}>
        <rect width="320" height="164" rx="14" fill="#e5f2ff"/>
        <rect x="208" y="39" width="101" height="106" rx="12" fill="#598bc7" stroke={ink} strokeWidth="2"/>
        {[0,1].map(i=>{
          const chosen=tested&&i===noun,stored=chosen&&verb
          return <g key={i} className="jg-slide" style={{transform:'translate('+(stored?258:56+i*97)+'px,'+(stored?17:chosen?9:30)+'px)'}}>
            <MiniCard index={i} open={chosen&&!verb}/>
          </g>
        })}
        <path d="M207 72H310V132Q310 146 298 146H219Q207 146 207 132Z" fill="#9cbeed" stroke={ink} strokeWidth="2.4"/>
        <Star x={259} y={92} r={14}/>
        <text x="259" y="131" fontSize="18" textAnchor="middle" fontWeight="700" fill="#183d73">收藏袋</text>
      </svg>
      <button type="button" className="jg-stamp-btn" onClick={()=>test(true)} aria-label={'试用星星按钮，'+label}>
        <svg width="25" height="25" viewBox="0 0 44 44" aria-hidden="true"><Star x={22} y={22} r={19}/></svg>
        {label}<ChevronRight aria-hidden="true" size={16}/>
      </button>
    </div>
    <div className="jg-keys">
      <button type="button" onClick={()=>{setVerb(1-verb);test(false)}}>换动作</button>
      <button type="button" onClick={()=>{setNoun(1-noun);test(false)}}>换卡名</button>
    </div>
    <Hint done={done}>{done?'星星旁写着“'+goal+'”，照着做就知道干什么、用哪张卡。':
      !tested?'目标是“'+goal+'”。换两个词，点黄色星星按钮试用。':
        verb!==a?'刚才做的是“'+verbs[verb]+'”。要'+goal+'，先换表示动作的词。':
          '动作对了，可是用了'+nouns[noun]+'。还要把哪张卡的名字放进去？'}</Hint>
  </>
}
function Label(){return <Scene title="给星星配短句" task={Wording} change="换任务"/>}

const captions=['清早，湖面金灿灿','夜里，山顶静悄悄','草地上，蜜蜂来了','小溪里，尾巴一摆']
function Photo({n}:{n:number}){
  const night=n===1,water=n===3
  return <svg className="jg-shot" viewBox="0 0 146 48" role="img" aria-label={samples[n]+'照片'}>
    <rect x=".7" y=".7" width="144.6" height="46.6" rx="5" fill={['#ffebc8','#566ca7','#cfeef7','#c9ecfe'][n]} stroke={ink} strokeWidth="1.4"/>
    {water?<g>
      <path d="M2 38Q33 47 76 36T144 40V44H2Z" fill="#86c7e8"/>
      {[22,35,121].map((x,i)=><circle key={i} cx={x} cy={10+i*7} r={3+i} stroke="#69a7d8" strokeWidth="1.8" fill="#ecfcff"/>)}
    </g>:<>
      <path d="M2 38L29 18L57 39L96 15L119 30L144 21V45H2Z" fill={night?'#314069':'#80bcb3'}/>
      <path d="M2 40Q42 26 84 37T144 33V45H2Z" fill={night?'#263456':n?'#76b765':'#65bed6'}/>
      {night&&[27,48,83,122].map((x,i)=><circle key={x} cx={x} cy={8+i*2} fill="#fffade" r="1.5"/>)}
      {n===2&&<g transform="translate(90 18)"><ellipse rx="8" ry="5.5" fill={gold} stroke={ink} strokeWidth="2"/>
        <path d="M-3-5v10M2-5v10" stroke={ink} strokeWidth="2"/><ellipse cy="-6" rx="5" ry="3" fill="white" stroke={ink}/></g>}
    </>}
    <Mark n={n} x={water?78:61} y={water?24:19} r={water?16:14}/>
  </svg>
}
function Gap({n,between=false}:{n:number,between?:boolean}){
  return <div className="jg-blank" aria-hidden="true" data-gap={between} style={{height:n*8}}>
    {range(n+1).map(i=><i key={i} style={{'--jg-n':i} as CSSProperties}/>)}
  </div>
}
function Size({title,value,set}:{title:string,value:number,set:(n:number)=>void}){
  return <div className="jg-step" role="group" aria-label={title+'的空格数'}>
    <span>{title}<b>{value} 格</b></span>
    <button type="button" aria-label={title+'减少一格'} disabled={value===1} onClick={()=>set(value-1)}>−</button>
    <button type="button" aria-label={title+'增加一格'} disabled={value===4} onClick={()=>set(value+1)}>＋</button>
  </div>
}
function Spread({sample}:Sample){
  const [near,setNear]=useState([3,4,2][sample]),[far,setFar]=useState([3,2,1][sample])
  const pictures=[[0,1],[2,3],[3,0]][sample],more=far-near
  return <>
    <div className="jg-pair">
      <div className="jg-sheet">
        {pictures.map((n,i)=><div key={n} style={{display:'grid',justifyItems:'center',width:'100%'}}>
          <Photo n={n}/><Gap n={near}/><div className="jg-caption">{captions[n]}</div>
          {i===0&&<Gap n={far} between/>}
        </div>)}
      </div>
      <div>
        <Size title="图和字" value={near} set={setNear}/>
        <Size title="组和组" value={far} set={setFar}/>
      </div>
    </div>
    <Hint done={more>=2}>{more>=2?'每行字离自己的图近，两组之间多了 '+more+' 格。现在顺着读更好认。':
      more<0?'上面的字更靠近下面的图了。缩小图和字的空隙，拉开两组。':
        more===0?'两边一样远。让字贴近上面的图，两组之间至少多留 2 格。':
          '字离自己的图近了。试让两组之间比图和字之间多留至少 2 格。'}</Hint>
  </>
}
function Pair(){return <Scene title="把说明排在图下" task={Spread} change="换照片"/>}

function Mug({n}:{n:number}){
  return <svg viewBox="0 0 145 132" className="jg-art" aria-hidden="true">
    <ellipse cx="70" cy="118" rx="57" ry="8" fill="#dee9f7"/>
    <path d="M101 43C151 31 138 100 100 89" stroke={ink} strokeWidth="16" fill="none"/>
    <path d="M101 43C151 31 138 100 100 89" stroke="#cae6ff" strokeWidth="11" fill="none"/>
    <path d="M15 24L23 101Q28 118 65 118Q102 118 106 101L114 24Z" fill="#c9e5ff" stroke={ink} strokeWidth="2.6"/>
    <path d="M26 37L33 97Q36 105 44 106" stroke="#f5fbff" strokeWidth="6" strokeLinecap="round" fill="none"/>
    <ellipse cx="64.5" cy="24" rx="49.5" ry="13" fill="#f5fbff" stroke={ink} strokeWidth="2.6"/>
    <ellipse cx="64.5" cy="24" rx="41.5" ry="8.5" fill="#92bdd9"/>
    <rect x="39" y="47" width="52" height="52" rx="10" fill="#fffef6" stroke="#679ecf" strokeDasharray="4 3" strokeWidth="2"/>
    <Mark n={n} x={65} y={73} r={20}/>
  </svg>
}
function Cups({sample}:Sample){
  const [tags,stamp]=useState([sample,sample]),[swapped,swap]=useState(false)
  const [tryFind,begin]=useState(false),[pick,choose]=useState(-1)
  const mine=sample%2,done=tryFind&&mine===pick,different=tags[0]!==tags[1]
  function exchange(){swap(!swapped);begin(true);choose(-1)}
  return <>
    <div className="jg-rail">
      {tags.map((n,i)=>{
        const right=swapped?i===0:i===1
        return <button type="button" key={i} aria-label={(right?'右':'左')+'杯，'+samples[n]+(tryFind?'，找自己的杯子':'，更换图案')}
          className="jg-slide" data-picked={pick===i&&done} onClick={()=>tryFind?choose(i):stamp(tags.map((v,j)=>j===i?(v+1)%4:v))}
          style={{transform:swapped?'translateX(calc('+(i?'-100% - 9px':'100% + 9px')+'))':''}}>
          <Mug n={n}/>{tryFind?(right?'右边':'左边'):(mine===i?'我的':'伙伴的')}
        </button>
      })}
    </div>
    <div className="jg-keys">
      <button type="button" disabled={!different||tryFind&&!done} className="jg-primary" onClick={exchange}>{tryFind?'再换一次':'交换位置'}</button>
    </div>
    <Hint done={done}>{!tryFind?!different?'两只杯子一样。点杯子换贴纸，给它们贴上不同的图案。':
      '你的杯子上是'+samples[tags[mine]]+'。记住图案，把杯子换个位置。':
      done?'认回来了！杯子换了位置，'+samples[tags[mine]]+'贴纸一直跟着你的杯子。':
        pick<0?'杯子换好啦。找一找，哪只是你的？点那只杯子。':
          '这只是伙伴的'+samples[tags[pick]]+'杯。你原来用的是'+samples[tags[mine]]+'杯，再找找。'}</Hint>
  </>
}
function Tag(){return <Scene title="换位置找杯子" task={Cups} change="换贴纸"/>}

const things=['蜡笔','积木','卡片','小球']
function Thing({n}:{n:number}){
  return <g stroke={ink} strokeWidth="1.6" strokeLinejoin="round">
    {n===0?[-8,0,8].map((x,i)=><g key={x} transform={'translate('+x+' 0)'}>
      <path d="M-3 11V-6L0-12L3-6V11Z" fill={[coral,gold,mint][i]}/><path d="M-3-4H3M-3 6H3"/>
    </g>):n===1?<g>
      <rect x="-12" y="1" width="11" height="11" fill={gold}/><rect x="1" y="1" width="11" height="11" fill={mint}/>
      <path d="M-11 0L0-12L11 0Z" fill={coral}/>
    </g>:n===2?<g>
      <rect x="-11" y="-10" width="16" height="20" rx="2" fill="#79afd8" transform="rotate(-15)"/>
      <rect x="-5" y="-8" width="16" height="20" rx="2" fill="#ffe6bd"/><Star x={3} y={2} r={5}/>
    </g>:<g><circle r="12" fill={coral}/><path d="M-11-5Q-1-4 3-12M-7 10Q-6-3 12-1" fill="none" stroke="#fff9be" strokeWidth="3"/></g>}
  </g>
}
function Crate({n,front,inside}:{n:number,front:boolean,inside:boolean}){
  return <svg className="jg-art" viewBox="0 0 150 141" aria-hidden="true">
    <rect width="150" height="141" rx="12" fill="#e7f3ff"/>
    <ellipse cx="74" cy="124" rx="63" ry="8" fill="#c0dbef"/>
    <g stroke={ink} strokeWidth="2.4" strokeLinejoin="round">
      <path d="M13 48L31 8H119L137 48Z" fill="#ffdf97"/>
      <path d="M14 55L21 117Q21 123 26 123H124Q129 123 129 117L136 55Z" fill="#f4b95f"/>
      <rect x="13" y="47" rx="3" width="124" height="14" fill="#ffd784"/>
      <rect x="53" y="66" width="44" height="8" rx="4" fill="#a66a36" stroke="none"/>
    </g>
    <g className="jg-slide" style={{transform:front?'translate(75px,97px)':'translate(75px,27px) scale(.9,.82)'}}>
      <rect x="-43" y="-18" width="86" height="36" rx="6" fill="#fffef7" stroke="#987344" strokeWidth="1.6"/>
      <g transform="translate(-24 0)"><Thing n={n}/></g>
      <text x="14" y="7" fontSize="20" textAnchor="middle" fill={ink} fontWeight="700">{things[n]}</text>
    </g>
    <g className="jg-slide" style={{transform:inside?'translateY(0)':'translateY(-50px)'}}>
      <path d="M0 0H150V47H0Z" fill="#849cbb"/>
      <rect x="0" y="0" width="150" height="35" rx="2" fill="#dbebfe" stroke="#7492bb" strokeWidth="2"/>
      <path d="M9 8H140" stroke="white" strokeWidth="3" strokeLinecap="round"/>
    </g>
    {inside&&<g fill="#92b0d2" stroke="#5b799e" strokeWidth="1.6">
      <path d="M1 45H11V126H1ZM139 45H149V126H139Z"/><rect x="0" y="124" width="150" height="16" rx="2"/>
    </g>}
  </svg>
}
function Shelf({sample}:Sample){
  const [front,setFront]=useState([[false,false],[false,true],[true,false]][sample])
  const [inside,push]=useState(false),visible=front.filter(Boolean).length
  const done=inside&&visible===2
  return <>
    <div className="jg-rail">
      {front.map((side,i)=>{
        const spot=i?'右':'左',hidden=inside&&!side
        const label=inside?(hidden?'标签被挡住':things[i+sample]):(side?'贴在正面':'贴在盒盖')
        return <button key={i} type="button" aria-label={spot+'盒，'+label+(inside?'':'，移动标签')} disabled={inside} data-hidden={inside}
          onClick={()=>setFront(front.map((v,j)=>i===j?!v:v))}>
          <Crate n={i+sample} front={side} inside={inside}/>{label}
        </button>
      })}
    </div>
    <div className="jg-keys"><button type="button" className="jg-primary" onClick={()=>push(!inside)}>{inside?'拉出来改':'推入书架'}</button></div>
    <Hint done={done}>{done?'两张标签都露在外面。不搬盒子，也能分清'+things[sample]+'和'+things[sample+1]+'。':
      inside?(visible===0?'书架的隔板挡住了盒盖。拉出来，把标签移到能看见的一面。':
        (front[0]?'右':'左')+'边的标签藏住了。对比另一盒，拉出来改一改。'):
        visible===2?'两张标签都移到正面了。推回去，看看还露不露在外面。':'点盒子能移动标签。先推入书架看看，哪里会被隔板挡住？'}</Hint>
  </>
}
function Face(){return <Scene title="不搬盒子找东西" task={Shelf} change="换两盒"/>}

function PencilCase({lid,taken,paint}:{lid:boolean,taken:boolean,paint:string}){
  return <svg className="jg-art" viewBox="0 0 132 100" aria-hidden="true">
    <rect x="2" y="2" width="128" height="96" rx="11" fill="#e8f2fc"/>
    <ellipse cx="65" cy="82" rx="56" ry="7" fill="#c8daf0"/>
    <rect x="10" y="49" width="112" height="33" rx="7" stroke={ink} strokeWidth="2.8" fill="#ffd990"/>
    <rect x="16" y="54" width="100" height="21" rx="5" stroke="#ae672c" strokeWidth="2" fill="#ffedba"/>
    <g className="jg-slide" style={{transform:lid?'translate(0,-31px)':'translate(0,0)'}}>
      <rect x="10" y="48" width="112" height="30" rx="7" fill="#68bfae" stroke={ink} strokeWidth="2.6"/>
      <Star x={65} y={63} r={10}/>
    </g>
    {(taken||lid)&&<g transform={taken?'translate(16 -11) rotate(-18 56 60)':'translate(16 39)'}>
      <path d="M8 20H75L91 26L75 32H8Q4 32 4 26Q4 20 8 20Z" fill={paint} stroke={ink} strokeLinejoin="round" strokeWidth="2.4"/>
      <path d="M75 20L91 26L75 32Z" fill="#ffe4c1" stroke={ink} strokeWidth="2.2"/>
      <path d="M85 23L91 26L85 29Z" fill={ink}/><path d="M12 21V31" stroke="#fff" strokeWidth="3"/>
    </g>}
    {lid&&taken&&<path d="M65 63V40m-7 7 7-7 7 7" fill="none" stroke={blue} strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round"/>}
  </svg>
}
const actions=['开盒盖','取画笔','盖回去']
function Sequence({sample}:Sample){
  const [order,setOrder]=useState([[2,0,1],[1,2,0],[0,2,1]][sample])
  const [held,select]=useState(-1),[tested,test]=useState(false)
  const paint=[coral,blue,mint][sample]
  const mismatch=order.findIndex((n,i)=>i!==n)
  const step=!tested?0:mismatch<0?3:mismatch,done=step===3
  function place(index:number){
    test(false)
    if(held===-1){select(index);return}
    const next=order.slice()
    next[held]=order[index];next[index]=order[held]
    setOrder(next);select(-1)
  }
  const trouble=mismatch===0?(order[0]===1?'笔还在盖子下面，没法直接拿。先让盒盖打开。':'一开始盒盖就是关的。哪一步能让人看见里面的笔？'):
    '才打开就盖回去，画笔还在盒里。取笔该放在哪两幅图之间？'
  return <>
    <div className="jg-order">
      {order.map((n,i)=><div key={i}><button type="button" onClick={()=>place(i)} aria-pressed={i===held}
        data-pass={i<step} data-block={tested&&mismatch===i} aria-label={'第'+(i+1)+'幅，'+actions[n]}>
        <b>{i+1}</b><PencilCase lid={n!==2} taken={n>0} paint={paint}/>{actions[n]}
      </button>
      {i<2&&<ChevronRight className="jg-next" aria-hidden="true" size={16}/>}</div>)}
    </div>
    <div className="jg-run">
      <PencilCase lid={step===1||step===2} taken={step>1} paint={paint}/>
      <button type="button" className="jg-primary" onClick={()=>{select(-1);test(true)}}>照图试一遍</button>
    </div>
    <Hint done={done}>{done?'画笔拿出来了，盒盖也盖好了。数字指明起点，箭头连起每一步。':
      tested?trouble:held>=0?'拿起了“'+actions[order[held]]+'”。点另一幅图，和它交换位置。':
        '点两幅图换位置。让伙伴从 1 开始，按箭头取出画笔，再盖好盒子。'}</Hint>
  </>
}
function Steps(){return <Scene title="排好取笔步骤图" task={Sequence} change="换次序"/>}

function Greeting({sample}:Sample){
  const [sticker,stick]=useState(-1),[closed,fold]=useState(false),[back,flip]=useState(false)
  const [seen,check]=useState(false)
  const name=samples[sample]
  const done=seen&&sticker===1
  function toggle(){
    fold(!closed);flip(false)
    if(!closed)check(true)
  }
  return <>
    <div className="jg-fold">
      <div className="jg-card" data-closed={closed} data-back={back}>
        {[0,1].map(i=><button type="button" key={i} disabled={closed}
          aria-label={closed?(i?'封面':'背面')+(sticker===i?'有'+name:'没有图案'):(i?'右':'左')+'半张，贴'+name}
          aria-pressed={i===sticker} aria-hidden={closed&&i!==Number(!back)}
          onClick={()=>{stick(i);check(false)}}>
          <svg className="jg-art" viewBox="0 0 108 135" aria-hidden="true">
            <rect x="6" y="6" width="96" height="123" rx="7" fill="#fffbef" stroke="#dfb674" strokeWidth="1.6" strokeDasharray="4 4"/>
            <path d="M16 27V16H27M81 16H92V27M16 108V119H27M81 119H92V108" fill="none" stroke="#cb9059" strokeWidth="2.5" strokeLinecap="round"/>
            {i===sticker?<g>
              <Mark n={sample} x={54} y={63} r={26}/>
              <Star x={27} y={39} r={5}/><Star x={85} y={83} r={4}/>
              <path d="M28 100Q54 94 80 100" fill="none" stroke={coral} strokeWidth="2.2" strokeLinecap="round"/>
            </g>:!closed&&<g fill="none" stroke="#9e7d58" strokeWidth="2">
              <circle cx="54" cy="62" r="19" strokeDasharray="3 4"/><path d="M46 62H62M54 54V70"/>
            </g>}
            {(seen||closed)&&<text x="54" y="120" textAnchor="middle" fill="#81532c" fontSize="17" fontWeight="700">{i?'前':'后'}</text>}
          </svg>
        </button>)}
      </div>
    </div>
    <div className="jg-keys">
      <button type="button" className="jg-primary" onClick={toggle}>{closed?'摊开外面':'向后对折'}</button>
      <button type="button" disabled={!closed} onClick={()=>flip(!back)}>{back?'回到封面':'翻看背面'}</button>
    </div>
    <Hint done={done}>{!closed?(seen?(done?'摊开外面，图案和“前”都在右半张。折好后，折痕在封面左边。':
      '看“前”和“后”各在哪边。选好一边贴'+name+'，再折一次。'):
        sticker<0?'纸的外面朝上。点一半贴'+name+'，把左半张向后折，让图案留在封面。':
          name+'贴在'+(sticker?'右':'左')+'半张。合起来，看看它在哪一面。'):
      sticker<0?'这是'+(back?'背面':'封面')+'。摊开看看“前”和“后”，再选一边贴图案。':
        done?(back?'背面写着“后”，图案留在另一面。翻回去或摊开看一看。':'封面上有'+name+'！右半张留在上面，左半张折到了背后。'):
          back?name+'在背面。摊开，把图案移到写“前”的那半张。':'封面空着。翻到背面找找，刚才的'+name+'跟着哪半张纸走了？'}</Hint>
  </>
}
function Card(){return <Scene title="折好卡片找封面" task={Greeting} change="换图案"/>}

export const activities={
  'technology-artifact':Artifact,
  'technology-material':Material,
  'technology-sketch':Sketch,
  'design-label':Label,
  'design-pair':Pair,
  'design-tag':Tag,
  'design-face':Face,
  'design-steps':Steps,
  'design-card':Card,
}
