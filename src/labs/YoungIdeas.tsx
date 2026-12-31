import {useId, useState, type ReactNode} from 'react'
import {ArrowLeft, ArrowRight, BookOpen, Bookmark, Check, ChevronDown, ChevronUp, Eye, Footprints, Hand, MessageCircle, Minus, Plus, RotateCw, Shuffle} from 'lucide-react'
import './youngIdeas.css'

function Game({title,children,feedback,done=false}:{title:string,children:ReactNode,feedback:string,done?:boolean}){
  return <div className="yi-play">
    <strong>{title}</strong>
    {children}
    <div role="status" className={done?'yi-good':''}>{done&&<Check size={19} aria-hidden="true"/>}{feedback}</div>
  </div>
}
function Scene({description,children,height=180}:{description:string,children:ReactNode,height?:number}){
  return <svg className="yi-stage" viewBox={'0 0 320 '+height} role="img" aria-label={description}>{children}</svg>
}
function Tile({chosen,action,label,children,disabled}:{chosen:boolean,action:()=>void,label:string,children:ReactNode,disabled?:boolean}){
  return <button type="button" onClick={action} disabled={disabled} aria-pressed={chosen} className="yi-tile">
    <svg aria-hidden="true" viewBox="-32 -24 64 48">{children}</svg>{label}
    {chosen&&<Check aria-hidden="true" size={16}/>}
  </button>
}
function Meadow({top=118}:{top?:number}){
  return <>
    <path d="M8 30Q6 21 19 21C23 6 45 6 48 20Q63 17 65 30ZM224 43Q224 35 235 35Q241 20 253 34Q266 31 267 43Z" fill="#fff"/>
    <path d={'M0 '+top+'q74 -26 164 0t156 -7v115H0Z'} fill="#bfebc4"/>
    <path d={'M0 '+(top+16)+'q100 12 186 -5t134 6v100H0Z'} fill="#99dabc"/>
    <g stroke="#55af96" strokeWidth="3" fill="none">{[9,106,209,300].map(x=><path key={x} d={'M'+x+' '+(top+29)+'l4 6 4 -8'}/>)}</g>
  </>
}
type Animal='brown'|'cream'|'rabbit'
function Pal({animal='brown',happy=false}:{animal?:Animal,happy?:boolean}){
  const bunny=animal==='rabbit',light=animal!=='brown'
  const fur=bunny?'#fffef7':light?'#ffe1ae':'#bf794f',edge=light?'#a76a42':'#78462e'
  const shirt=light?'#60c5ad':'#ffca62',seam=light?'#258978':'#c27b29'
  return <g strokeWidth="2.1" fill={fur} stroke={edge}>
    {[-1,1].map(k=><g key={k} transform={'scale('+k+' 1)'}>
      {bunny?<><rect x="5" y="-53" width="15" height="38" rx="8" transform="rotate(7 14 -30)"/>
        <path d="M15-45L13-29" stroke="#f6a695" strokeWidth="6"/></>:
        <><circle cx="22" cy="-18" r="11"/><circle cx="22" cy="-18" r="6.5" fill="#f4b49c" stroke="none"/></>}
      <ellipse cx="21" cy="27" rx="8" ry="13" transform="rotate(-25 21 27)"/>
      <ellipse cx="14" cy="43" rx="10" ry="7"/>
    </g>)}
    <rect x="-22" y="10" width="44" height="32" rx="12" fill={shirt} stroke={seam}/>
    {light?<path d="M-19 28H19M-18 35H18" stroke="#eaffef" strokeWidth="3"/>:<circle cy="30" r="5.5" fill="#fff5c8" stroke="none"/>}
    <path d="M-30 1C-30-17-18-24 0-24S30-17 30 1Q30 22 0 22T-30 1Z"/>
    <ellipse cy="9" rx="12.5" ry="9.5" fill="#fff4e1" stroke="none"/>
    {[-1,1].map(k=><g key={k} transform={'scale('+k+' 1)'}>
      {happy?<path d="M9 0Q13-6 17 0" stroke="#493735" strokeWidth="3" fill="none"/>:<ellipse cx="13" cy="-1" rx="2.6" ry="3.3" fill="#493735" stroke="none"/>}
      <ellipse cx="20" cy="6" rx="5" ry="3.4" fill="#fa9683" stroke="none"/>
    </g>)}
    <ellipse cy="5" rx="4.2" ry="2.9" fill="#593b33" stroke="none"/>
    <path d="M0 8V10Q-3 14-6 10M0 10Q3 14 6 10" stroke="#593b33" fill="none" strokeWidth="1.6"/>
  </g>
}
function Wheels(){
  return <>{[-16,16].map(x=><g key={x}><circle cx={x} cy="11" r="8.5" fill="#314568"/><circle cx={x} cy="11" r="3.5" fill="#fff1c3"/></g>)}</>
}
function Toy({kind}:{kind:number}){
  if(kind===2)return <g transform="translate(0 -11)"><Wheels/></g>
  if(kind===0)return <g>
    <path d="M-29 6V-2Q-29-7-22-7L-16-17Q-14-20-10-20H7Q12-20 15-15L21-7Q29-7 29 0V8Q29 12 24 12H-24Q-29 12-29 6Z" fill="#f9784c" stroke="#a84129" strokeWidth="2.4"/>
    <path d="M-16-7L-10-15H-4V-7ZM0-15H7Q10-15 15-7H0Z" fill="#e5fbff"/>
    <path d="M24-1V2" stroke="#fff4b3" strokeWidth="5"/><Wheels/>
  </g>
  return <g strokeWidth="2.5">
    <rect x="-22" y="-1" width="19" height="20" rx="3" fill="#67cea9" stroke="#288971"/>
    <rect x="1" y="-1" width="19" height="20" rx="3" fill="#6fa8ff" stroke="#3361b4"/>
    <path d="M-23-4L-1-22 21-4Z" fill="#ffc65a" stroke="#b96f24"/>
    <circle cx="-1" cy="-11" r="3" fill="#fff6d9"/>
  </g>
}

const labels=['小车','积木','车轮']
function Stickers(){
  const [round,change]=useState(0)
  const [chosen,choose]=useState<number|null>(null)
  const [stickers,stick]=useState([ -1,-1 ])
  const [closed,cover]=useState(false)
  const [opened,reveal]=useState(-1)
  const [remind,prompt]=useState(false)
  const toys=round%2?[1,0]:[0,1],wanted=Math.floor(round/2)
  const complete=stickers.every(v=>v>=0)
  const matches=stickers.every((v,i)=>v===toys[i])
  const found=opened>=0&&toys[opened]===wanted
  function touch(index:number){
    if(closed){reveal(index);return}
    if(chosen===null){prompt(true);return}
    stick(stickers.map((s,i)=>i===index?chosen:s))
    prompt(false)
    choose(null)
  }
  function edit(next=false){
    cover(false);reveal(-1);prompt(false);choose(null)
    if(next){change((round+3)%4);stick([-1,-1])}
  }
  const note=closed?
    found?matches?'找到了！小画和盒里的玩具一样。刚才看哪儿认出来的？':'找到了。再看看两张小画，哪张可以改得更清楚？':
      opened>=0?'打开是'+labels[toys[opened]]+'。换一盒看看，或者把小画贴得更像里面的玩具。':
      '请伙伴只看盒上的小画，点一盒找'+labels[wanted]+'。':
    remind?'点下面一张小画，再点要贴的盒子。':
    chosen!==null?'拿好了'+labels[chosen]+'小画。点盒子贴上去，原来的小画可以换掉。':
    complete?'合上盖，请伙伴试试能不能只看小画找到玩具。':
    stickers.some(v=>v>=0)?'再选一张小画，给另一盒也贴上。':'先选一张小画，再点盒子贴上。盒里的玩具有什么样子？'
  return <Game title={closed?'请伙伴帮忙找'+labels[wanted]:'给两盒玩具贴上小画'} done={found&&matches} feedback={note}>
    <div className="yi-boxes">{toys.map((toy,i)=>{
      const open=!closed||opened===i
      const mark=stickers[i],side=i===0?'左':'右'
      return <button type="button" key={i} aria-label={side+'盒，'+(open?'装着'+labels[toy]:'盖着盖子')+'，'+(mark<0?'还没贴画':'贴着'+labels[mark])+'，'+(closed?'打开看看':'贴上小画')} onClick={()=>touch(i)}>
        <svg viewBox="0 0 138 150" aria-hidden="true">
          <ellipse cx="69" cy="142" rx="58" ry="6" fill="#d9b683"/>
          <rect x="11" y="52" width="116" height="34" rx="8" fill="#b97f44"/>
          {open&&<g transform="translate(69 36) scale(1.44)"><Toy kind={toy}/></g>}
          <rect x="11" y="64" width="116" height="77" rx="10" fill="#ffcb78" stroke="#b67936" strokeWidth="2.2"/>
          <rect x="7" y="57" width="124" height="12" rx="5" fill="#ffda9c" stroke="#b67936" strokeWidth="2"/>
          {!open&&<path d="M8 58L23 42H115L130 58Z" fill="#ffecb8" stroke="#b67936" strokeWidth="2"/>}
          <rect x="31" y="78" width="76" height="54" rx="9" fill="#fffdf7" stroke={mark<0?'#99602c':'#e7a957'} strokeDasharray={mark<0?'5 5':undefined} strokeWidth="2"/>
          {mark<0?<path d="M58 105H80M69 94V116" stroke="#7d6854" strokeWidth="5"/>:<g transform="translate(69 105) scale(1.12)"><Toy kind={mark}/></g>}
        </svg>
      </button>
    })}</div>
    {closed?<>
      <div className="yi-controls">
        <svg viewBox="0 0 139 70" height="68" width="135" aria-label={'小兔想找'+labels[wanted]} role="img">
          <g transform="translate(28 36) scale(.61)"><Pal animal="rabbit" happy={found}/></g>
          <path d="M64 39Q53 28 64 14Q69 7 96 7Q135 7 135 33Q135 59 96 59Q74 59 66 49L49 52Z" fill="#fff" stroke="#89add9" strokeWidth="2"/>
          <g transform="translate(96 33)"><Toy kind={wanted}/></g>
        </svg>
      </div>
      <div className="yi-controls">
        <button type="button" onClick={()=>edit()}>改贴画</button>
        {found&&matches&&<button type="button" className="yi-action" onClick={()=>edit(true)}><Shuffle size={17}/>换一轮</button>}
      </div>
    </>:<>
      <div className="yi-controls" role="group" aria-label="选一张小画">{[2,1,0].map(i=><Tile key={i} chosen={i===chosen} label={labels[i]} action={()=>{choose(i);prompt(false)}}><Toy kind={i}/></Tile>)}</div>
      <div className="yi-controls"><button type="button" className="yi-action" disabled={!complete} onClick={()=>{cover(true);choose(null)}}>合上盖，找玩具</button></div>
    </>}
  </Game>
}

function Hat({blue}:{blue:boolean}){
  return blue?<g stroke="#2a58a0" strokeWidth="2.3">
    <path d="M-23 8L-14-12Q-11-18-4-16L9-12Q17-9 21 8Z" fill="#629cf8"/>
    <path d="M-26 8H27Q31 13 26 16H-26Q-31 12-26 8Z" fill="#3563c1"/>
    <path d="M-8-6L-4-2 1-5 5 0" stroke="#f3fcff" strokeWidth="3.5" fill="none"/>
  </g>:<g stroke="#b44332" strokeWidth="2">
    <path d="M-21 8Q-19-13 0-12Q18-13 21 8Z" fill="#fc775c"/>
    <rect x="-25" y="6" width="50" height="10" rx="4" fill="#ffc0a4"/>
    <circle cy="-14" r="7" fill="#ffcf70"/>
    <path d="M-9-4L-11 2M10-4L12 2" stroke="#ffb497" strokeWidth="2.6"/>
  </g>
}
function Near(){
  const [positions,move]=useState([1,2])
  const [wear,dress]=useState(false)
  const apart=positions.includes(0)&&positions.includes(3)
  const names=['绒球帽','尖顶帽']
  const places=['左熊脚边','中间偏左','中间偏右','右熊脚边']
  function slide(i:number,d:number){
    const next=positions[i]+d
    move(positions.map((p,k)=>k===i?next:p===next?positions[i]:p))
    dress(false)
  }
  const which=positions[0]===0?'绒球帽':'尖顶帽'
  const explain=wear?'左边小熊戴上了'+which+'。换换两顶帽子的位置，大家还会这样配吗？':
    apart?'两只小熊脚边各有一顶帽子。请伙伴先指一指谁戴哪顶，再试戴。':
    positions.every(p=>p<2)?'两顶都在左边，右边小熊还没分到呢。':
    positions.every(p=>p>1)?'两顶都在右边，左边小熊还没分到呢。':
    positions.includes(0)||positions.includes(3)?'一顶靠近小熊了。另一顶离谁更近？再挪挪。':'帽子挤在一起了。点帽子旁的箭头，把它们挪到两只小熊脚边。'
  return <Game title="挪帽子，看看谁戴哪顶" feedback={explain} done={apart}>
    <Scene height={192} description={wear?'两只熊戴上帽子，左熊戴'+which:names.map((n,i)=>n+'在'+places[positions[i]]).join('，')}>
      <Meadow top={105}/>
      {[53,267].map((x,i)=><g key={i} transform={'translate('+x+' 81)'}>
        <ellipse cy="48" rx="38" ry="7" fill="#74be9f"/>
        <Pal animal={i?'cream':'brown'} happy={wear}/>
        {!wear&&<ellipse cy="77" rx="34" ry="23" stroke="#41876d" fill="#e4fae5" strokeDasharray="5 6" strokeWidth="2"/>}
      </g>)}
      {positions.map((p,i)=><g key={i} className="yi-moving" style={{transform:'translate('+(53+p*214/3)+'px,'+(wear?49:158)+'px)'}}><Hat blue={i===1}/></g>)}
    </Scene>
    <div className="yi-controls yi-hatrow">
      {names.map((n,i)=><div key={n} role="group" className="yi-hats" aria-label={n}>
        <button type="button" aria-label={'把'+n+'向左挪'} disabled={positions[i]===0} onClick={()=>slide(i,-1)}><ArrowLeft size={22}/></button>
        <svg viewBox="-32 -24 64 48" aria-hidden="true" className="yi-cap"><Hat blue={i===1}/></svg>
        <button type="button" aria-label={'把'+n+'向右挪'} disabled={positions[i]===3} onClick={()=>slide(i,1)}><ArrowRight size={22}/></button>
      </div>)}
    </div>
    <div className="yi-controls"><button className="yi-action" type="button" disabled={!apart} onClick={()=>dress(!wear)}>{wear?'摘下帽子':'试着戴上'}</button></div>
  </Game>
}

const hops=[[1,0,'右'],[0,1,'下'],[-1,0,'左'],[0,-1,'上']] as const
const gardens=[[3,2],[2,3],[5,0],[0,5]]
const hopX=(n:number)=>56+n%3*104
const hopY=(n:number)=>55+Math.floor(n/3)*102
const cellName=(n:number)=>['左上','上排中间','右上','左下','下排中间','右下'][n]
function Carrot(){
  return <g transform="rotate(20)" strokeWidth="2.4">
    <path d="M0-8C-24-26-4-30-3-20Q1-38 6-21Q23-28 10-12Z" fill="#66c974" stroke="#228957"/>
    <path d="M-13-9C-12-18 15-17 14-7Q11 11 1 24Q-3 28-7 16Z" fill="#ff9439" stroke="#bb5a1b"/>
    <path d="M-11-5L-3-3M11 2H4M-5 10H-1" stroke="#c96720"/>
  </g>
}
function Arrow(){
  const [garden,change]=useState(0)
  const [tile,place]=useState(gardens[0][0])
  const [heading,rotate]=useState(2)
  const [notice,say]=useState('')
  const [dx,dy,name]=hops[heading%4]
  const goal=gardens[garden][1],done=tile===goal
  const blocked=tile%3+dx<0||tile%3+dx>2||Math.floor(tile/3)+dy<0||Math.floor(tile/3)+dy>1
  function hop(){
    if(blocked){say('这边没有下一块石头，小兔停住了。转转箭头试试。');return}
    const next=tile+dx+dy*3
    const distance=(n:number)=>Math.abs(goal%3-n%3)+Math.abs(Math.floor(goal/3)-Math.floor(n/3))
    say(distance(next)<distance(tile)?'往'+name+'跳了一格，离胡萝卜更近了。接着往哪边跳？':'向'+name+'跳后离胡萝卜更远了。转两次箭头能跳回去吗？')
    place(next)
  }
  function next(){
    const n=(garden+1)%gardens.length
    change(n);place(gardens[n][0]);rotate(n%4);say('')
  }
  return <Game title="转动箭头，小兔跳一格" done={done} feedback={done?'吃到胡萝卜啦！用手指沿着刚才的路走，在哪儿转了弯？':notice||'箭头尖朝'+name+'。那边有石头吗？先指一指，再让小兔跳。'}>
    <Scene height={212} description={'小兔在'+cellName(tile)+'，胡萝卜在'+cellName(goal)+(done?'，已经到了':'，箭头朝'+name)}>
      <rect width="320" height="212" fill="#b5e9ed"/>
      <path d="M13 99q7-6 14 0t14 0m79 9q7-6 14 0t14 0m91-7q7-6 14 0t14 0" fill="none" stroke="#eafdff" strokeWidth="4"/>
      {[0,1,2,3,4,5].map(i=><g key={i} transform={'translate('+hopX(i)+' '+hopY(i)+')'}>
        <ellipse cy="9" rx="41" ry="34" fill="#6fb4b6"/>
        <ellipse cy="3" rx="41" ry="34" fill="#fff5d8" stroke="#d5b37b" strokeWidth="2"/>
        <path d="M-28 14L-19 19M19-17L25-13" stroke="#efdaac" strokeWidth="5"/>
      </g>)}
      {!done&&<g transform={'translate('+hopX(goal)+' '+hopY(goal)+')'}><Carrot/></g>}
      <g className="yi-moving" style={{transform:'translate('+hopX(tile)+'px,'+hopY(tile)+'px)'}}>
        <g transform="scale(.66)"><Pal animal="rabbit" happy={done}/></g>
        {done?<g transform="translate(14 16) scale(.64)"><Carrot/></g>:
          <g className="yi-moving" style={{transform:'rotate('+(heading*90)+'deg)'}}>
            <path d="M23-6H35V-15L51 0 35 15V6H23Z" fill="#2155ce" stroke="white" strokeWidth="2.5"/>
          </g>}
      </g>
    </Scene>
    <div className="yi-controls yi-pair">
      <button type="button" disabled={done} onClick={()=>{rotate(heading+1);say('')}}><RotateCw size={18}/>转箭头</button>
      <button type="button" className="yi-action" onClick={done?next:hop}>{done?<Shuffle size={18}/>:<Footprints size={18}/>}{done?'换条路':'跳一格'}</button>
    </div>
  </Game>
}

const archHeights=[0,16,34,52]
function PaperGrip(){
  const [height,adjust]=useState(0)
  const [thick,change]=useState(false)
  const [trying,test]=useState(false)
  const h=archHeights[height],diameter=thick?40:24
  const fits=h-5>=diameter
  const lifted=trying&&fits
  const x=lifted?193:trying?124:95
  const y=lifted?137-h+diameter/2:137-diameter/2-1
  function setH(value:number){test(false);adjust(value)}
  const label=['贴平','低低的','拱起来了','高高的'][height]
  const report=lifted?'手指穿进空隙，托住了纸带。换根'+(thick?'细':'粗')+'手指再试，空隙还合适吗？':
    trying?h===0?'纸带贴得平平的，手指碰到边了。给中间留点空隙再试。':'纸带下有缝，手指还进不去。再拱高一点，看看哪里变了。':
    height?'纸带现在'+label+'。试提一下，先看手指能不能伸进去。':'试着提一提，再点加号把纸带拱起来。'
  return <Game title="拱起纸带，提起空盒盖" done={lifted} feedback={report}>
    <Scene height={212} description={'纸带'+label+'，现在是'+(thick?'粗':'细')+'手指。'+(lifted?'空盒盖被提起来了':trying?'手指被挡住了':'手指还在纸带外面')}>
      <rect y="175" width="320" height="37" fill="#ffe6be"/>
      <ellipse cx="174" cy="199" rx="123" ry="10" fill="#ecc995"/>
      <rect x="70" y="143" width="208" height="55" rx="6" fill="#ffcb79" stroke="#bd7b37" strokeWidth="2.2"/>
      <rect x="70" y="143" width="208" height="10" rx="4" fill="#be8647"/>
      <path d="M78 162V188H270" fill="none" stroke="#ffe2a7" strokeWidth="4"/>
      <rect x="149" y="163" width="50" height="22" rx="4" fill="#fff2d7"/>
      <path d="M166 173H182" stroke="#b47a36" strokeWidth="5"/>
      <g className="yi-moving" style={{transform:'translateY('+(lifted?-34:0)+'px)'}}>
        <rect x="61" y="137" width="226" height="19" rx="5" fill="#ffae54" stroke="#b57233" strokeWidth="2.5"/>
        <path d="M72 144H278" stroke="#ffd897" strokeWidth="4"/>
        <path d={'M106 132H130Q136 132 136 '+(132-h/2)+'V'+(132-h*.65)+'Q136 '+(132-h)+' 151 '+(132-h)+'H200Q216 '+(132-h)+' 216 '+(132-h*.65)+'V'+(132-h/2)+'Q216 132 222 132H246'} stroke="#285ca9" strokeWidth="10" fill="none"/>
        <path d={'M108 130H131M220 130H244M153 '+(130-h)+'H198'} stroke="#87bcff" strokeWidth="3.4"/>
        {trying&&!fits&&<path d="M126 113L119 107M128 104L125 95M135 103L140 96" stroke="#bd572a" strokeWidth="3.4"/>}
        <g className="yi-moving" style={{transform:'translate('+x+'px,'+y+'px)'}}>
          <path d="M-155-18H-86Q-77-23-63-17L-48-10L-43 9Q-30 17-41 24Q-31 36-46 40Q-44 51-58 51H-82L-106 40H-155Z" fill="#ffd8b3" stroke="#b77751" strokeWidth="2.4"/>
          <rect x="-210" y="-22" width="103" height="68" rx="9" fill="#58c3a5" stroke="#27886e" strokeWidth="2"/>
          <path d="M-117-16V40M-129-16V40" stroke="#a5edd0" strokeWidth="4"/>
          <path d="M-41 24H-65M-46 40H-66" stroke="#ce9067" strokeWidth="2.4"/>
          <path d={'M-67 0H'+(-diameter/2)} stroke="#b77751" strokeWidth={diameter}/>
          <path d={'M-68 0H'+(-diameter/2)} stroke="#ffd8b3" strokeWidth={diameter-4.5}/>
          <rect x={-diameter*.86} y={-diameter*.28} width={diameter*.61} height={diameter*.4} rx={diameter*.18} fill="#fff0dc"/>
        </g>
      </g>
    </Scene>
    <div className="yi-controls yi-tight">
      <button type="button" disabled={height===0} onClick={()=>setH(height-1)}><Minus size={18}/>压低</button>
      <button type="button" disabled={height===3} onClick={()=>setH(height+1)}><Plus size={18}/>拱高</button>
      <button type="button" className="yi-action" onClick={()=>test(!trying)}><Hand size={18}/>{lifted?'放下':trying?'收手':'试提'}</button>
    </div>
    <div className="yi-controls"><button type="button" onClick={()=>{change(!thick);test(false)}}><Shuffle size={17}/>换{thick?'细':'粗'}手指</button></div>
  </Game>
}

const hiddenNames=['苹果','皮球','气球']
function HiddenThing({which}:{which:number}){
  return <g strokeWidth="2.8">
    {which===0&&<>
      <path d="M0-28Q-2-48 8-55" stroke="#805538" strokeWidth="5" fill="none"/>
      <path d="M3-43Q10-63 32-54Q28-35 3-43Z" fill="#57bc7b" stroke="#217c4e"/>
    </>}
    {which===2&&<>
      <path d="M0 36C-23 53 23 61-4 73" stroke="#547199" fill="none"/>
      <path d="M0 31L-8 44H8Z" fill="#de5440" stroke="#a9332a"/>
    </>}
    <circle r="36" fill="#f46653" stroke="#b13b31"/>
    {which===1&&<g fill="none" stroke="#ffeba8" strokeWidth="7">
      <path d="M-20-24Q0-20 20-24M-20 24Q0 20 20 24"/>
    </g>}
    <path d="M-23-12Q-20-19-14-21" stroke="#ffb4a2" fill="none" strokeWidth="6"/>
  </g>
}
function WindowGame(){
  const hole=useId()
  const [round,change]=useState(0)
  const [view,move]=useState(1)
  const [guess,choose]=useState<number|null>(null)
  const [first,record]=useState<number|null>(null)
  const [open,show]=useState(false)
  const thing=[2,0,1][round],real=hiddenNames[thing]
  const clue=view===1?'一小块红色':view===0?['一片叶子和一截梗','红色上方有一道浅黄条纹','一段红色的圆边'][thing]:
    ['一段红色的圆边','红色下方有一道浅黄条纹','一个结和一根细线'][thing]
  const answer=guess===null?'':hiddenNames[guess]
  const note=open?(first!==guess&&first!==null?'一开始猜'+hiddenNames[first]+'，后来猜'+answer+'。':'刚才猜的是'+answer+'。')+'拉开才看清是'+real+'。哪一处是你真的看见的？':
    '我看见'+clue+'。'+(guess===null?'点一张图说说你的猜想。':'我猜是'+answer+'。可以挪动小窗，也可以改主意。')
  function next(){change((round+1)%3);move(1);choose(null);record(null);show(false)}
  return <Game title="小窗后面藏着什么？" feedback={note} done={open}>
    <Scene height={168} description={open?'幕布拉开了，露出'+real:'小窗里看见'+clue}>
      <defs>
        <mask id={hole} maskUnits="userSpaceOnUse" x="0" y="0" width="320" height="168">
          <rect width="320" height="168" fill="white"/>
          <circle cx="160" cy={78+(view-1)*41} r={view===1?17:22} fill="black"/>
        </mask>
      </defs>
      <rect width="320" height="168" fill="#fff5d9"/>
      <ellipse cx="160" cy="155" rx="58" ry="6" fill="#eedbac"/>
      <g transform="translate(160 78)"><HiddenThing which={thing}/></g>
      {open?<g fill="#4676ca" stroke="#3158a4" strokeWidth="3">
        <path d="M0 0H76Q66 80 24 93Q47 119 51 168H0Z"/>
        <path d="M320 0H244Q254 80 296 93Q273 119 269 168H320Z"/>
        <path d="M1 96L23 92M319 96L297 92" stroke="#ffd77e" strokeWidth="9"/>
      </g>:<>
        <g mask={'url(#'+hole+')'}>
          <rect width="320" height="168" fill="#5c88dc"/>
          {[10,70,130,190,250,310].map(x=><g key={x}>
            <path d={'M'+x+' 0V168'} stroke="#4671c4" strokeWidth="18"/>
            <path d={'M'+(x+13)+' 0V168'} stroke="#709ceb" strokeWidth="6"/>
          </g>)}
        </g>
        <circle cx="160" cy={78+(view-1)*41} r={view===1?20:25} stroke="#ffe39b" strokeWidth="6" fill="none"/>
        <circle cx="160" cy={78+(view-1)*41} r={view===1?24:29} stroke="#2c5598" strokeWidth="2" fill="none"/>
      </>}
    </Scene>
    <div className="yi-controls yi-tight">
      <button type="button" disabled={open||view===0} onClick={()=>move(view-1)}><ChevronUp size={19}/>往上看</button>
      <button type="button" disabled={open||view===2} onClick={()=>move(view+1)}><ChevronDown size={19}/>往下看</button>
      <button type="button" className="yi-action" disabled={guess===null} onClick={open?next:()=>show(true)}>{open?<Shuffle size={18}/>:<Eye size={18}/>}{open?'换一个':'拉开布'}</button>
    </div>
    <div className="yi-controls" role="group" aria-label="我猜是">
      {hiddenNames.map((label,i)=><Tile key={i} disabled={open} action={()=>{choose(i);if(first===null)record(i)}} chosen={guess===i} label={label}>
        <g transform="scale(.37) translate(0 -5)"><HiddenThing which={i}/></g>
      </Tile>)}
    </div>
  </Game>
}

const channel=[56,116,180]
const lengths=[88,152]
function Timber({length}:{length:number}){
  return <g strokeWidth="2.3" stroke="#985a2d">
    <rect x={-length/2} y="-11" width={length} height="24" rx="4" fill="#cf8344"/>
    <rect x={-length/2} y="-16" width={length} height="21" rx="4" fill="#ffd188"/>
    <path d={'M'+(-length/2+7)+' -9H-8M6 -3H'+(length/2-8)} stroke="#d48a42"/>
  </g>
}
function River(){
  const [width,setWidth]=useState(1)
  const [wood,place]=useState<number|null>(null)
  const [tried,test]=useState(false)
  const gap=channel[width],left=160-gap/2,right=160+gap/2
  const length=wood===null?0:lengths[wood],fits=length>gap,across=tried&&fits
  const board=wood===null?'还没选板':wood?'长板':'短板'
  function setGap(to:number){setWidth(to);test(false)}
  const note=wood===null?'选一块板，搭上去看看。你选它，是因为它的哪一处能帮到小熊？':
    across?width===0?'两头都搭在岸上，小熊过去了。这条窄河用另一块板能过吗？':'小熊过去了！我选长板，因为……指指两头，补完这句话。':
    tried?width===2?'长板和短板都够不到两岸，小熊留在岸上。要换块怎样的板呢？':'小熊留在岸上。板头和岸之间还有空，换一块试试。':
    '我选'+board+'，因为……看看两端下方，再让小熊试一试。'
  return <Game title="给小熊选桥，说说你的理由" feedback={note} done={across}>
    <Scene height={176} description={['窄河','中等宽的河','宽河'][width]+'，'+board+(wood===null?'':fits?'两头都搭在岸上':'两端够不到岸')+'。小熊在'+(across?'右岸':'左岸')}>
      <Meadow top={95}/>
      <path d={'M'+left+' 94h'+gap+'v82H'+left+'Z'} fill="#80cfea"/>
      <path d={'M'+left+' 94V176M'+right+' 94V176'} stroke="#6e986f" strokeWidth="4"/>
      <path d="M144 143q7-5 14 0t14 0m-24 16q7-5 14 0t14 0" stroke="#e8fdff" strokeWidth="3" fill="none"/>
      <path d={'M5 105H'+left+'M'+right+' 105H315'} stroke="#6ca369" strokeWidth="5"/>
      <g transform="translate(301 98)">
        <path d="M0 0V-32Q-17-30-10-15" stroke="#37855c" strokeWidth="3" fill="none"/>
        <path d="M-1-16Q9-29 15-20Q13-10-1-13Z" fill="#4eae6b"/>
        {[-1,0,1].map(i=><ellipse key={i} cy="-37" rx="6" ry="15" transform={'rotate('+(i*60)+' 0 -37)'} fill="#fe8664"/>)}
        <circle cy="-37" r="7" fill="#ffde70"/>
      </g>
      {wood!==null&&<g transform={'translate(160 '+(fits?104:tried?133:104)+')'}>
        <Timber length={length}/>
        {fits?[left,right].map(x=><path key={x} d={'M'+(x-160)+' -22V16'} stroke="#2c754e" strokeWidth="2.4" strokeDasharray="3 5"/>):
          [-1,1].map(k=><path key={k} d={'M'+k*(length/2+3)+' -4H'+k*(gap/2-3)} stroke="#fff" strokeWidth="4" strokeDasharray="4 5"/>)}
      </g>}
      <g className="yi-moving" style={{transform:'translate('+(across?263:37)+'px,62px) scale(.73)'}}><Pal happy={across}/></g>
    </Scene>
    <div className="yi-controls yi-select" role="group" aria-label="选一块木板">
      {lengths.map((v,i)=><button type="button" key={i} aria-pressed={wood===i} onClick={()=>{place(i);test(false)}}>
        <svg aria-hidden="true" width="54" height="20" viewBox="-80 -25 160 50"><Timber length={v}/></svg>{i?'长板':'短板'}
      </button>)}
      <button type="button" className="yi-action" disabled={wood===null} onClick={()=>test(!tried)}><Footprints size={19}/>{tried?across?'走回来':'拿回来':'试过桥'}</button>
    </div>
    <div className="yi-controls yi-pair">
      <button type="button" disabled={width===0} onClick={()=>setGap(width-1)}><Minus size={18}/>河变窄</button>
      <button type="button" disabled={width===2} onClick={()=>setGap(width+1)}><Plus size={18}/>河变宽</button>
    </div>
  </Game>
}

type Turn='invite'|'reply'|'yes'|'no'|'read'|'pause'|'saved'|'play'
function PictureBook({open,second,marked}:{open:boolean,second:boolean,marked:boolean}){
  return open?<g fill="#fffdf2" strokeWidth="2.4">
    <rect x="-53" y="-27" width="106" height="65" rx="5" stroke="#284f99" fill="#638ee5"/>
    <path d="M0-24Q-22-37-48-30V29Q-22 25 0 33Q22 25 48 29V-30Q22-37 0-24Z" stroke="#907e62"/>
    <path d="M0-23V32" stroke="#c8b693"/>
    <g transform="translate(-25 -1) scale(.48)">{second?<Carrot/>:<Toy kind={0}/>}</g>
    <g transform="translate(25 -1) scale(.37)"><HiddenThing which={second?0:2}/></g>
    <path d="M-36 19H-14M14 19H36" stroke="#bda882"/>
  </g>:<g strokeWidth="2">
    <rect x="-26" y="-33" width="52" height="66" rx="5" fill="#5c8be3" stroke="#254f9e"/>
    <path d="M-18-31V31" stroke="#3b6bbb"/>
    <path d="M-17 22H25V29H-17Q-23 25-17 22Z" fill="#fff8df" stroke="#254f9e"/>
    <g transform="translate(3 -5) scale(.49)"><Carrot/></g>
    {marked&&<path d="M6 25H18V45L12 39 6 45Z" fill="#fa8063" stroke="#aa3e2b"/>}
  </g>
}
function StoryTime(){
  const [turn,setTurn]=useState<Turn>('invite')
  const [second,flip]=useState(false)
  const [warning,warn]=useState(false)
  const [reverse,swap]=useState(false)
  const teller=reverse?'小熊':'小兔',listener=reverse?'小兔':'小熊'
  const open=turn==='read'||turn==='pause'
  const paused=turn==='pause'||turn==='no'
  const done=turn==='saved'||turn==='play'
  const ready=turn==='yes'||turn==='read'
  const sentence:Record<Turn,string>={
    invite:'想读故事的'+teller+'还没问伙伴。请你替它开口问一声。',
    reply:teller+'问“想一起听故事吗？”轮到你扮'+listener+'，两种回答都可以。',
    yes:listener+'说“好，我想听”。你们可以打开书。它也可以改主意。',
    no:listener+'说“我想搭积木”。轮到'+teller+'了，手里的书怎么办？',
    read:second?'翻到了新的一页。请你扮'+listener+'说“我想停一停”。':'两位伙伴在一起看书。想停下来的时候，可以随时告诉对方。',
    pause:listener+'说“先停一下，我想去搭积木”。刚才说好，现在还想听吗？',
    saved:'故事停下来了，书签记住了这一页。以后想再读，可以重新问一声。',
    play:'书收好了，'+listener+'在搭积木。它说出了自己的想法，伙伴也听到了。',
  }
  function go(t:Turn){warn(false);setTurn(t)}
  function again(){swap(!reverse);flip(false);go('invite')}
  const feedback=warning?turn==='invite'?'书先合着。你想听，伙伴也想听吗？问一问它。':
    '书没有往下翻。'+listener+'现在想搭积木，我们可以把书收好。':sentence[turn]
  const speech=turn==='invite'?'想读故事':turn==='reply'?'想一起听故事吗？':paused?'想停下，去搭积木':ready?'想一起读':'在搭积木'
  return <Game title={done?'两位伙伴各有自己的想法':turn==='reply'?'扮'+listener+'，说出你想做的事':'扮'+teller+'，听听伙伴的想法'} feedback={feedback} done={done}>
    <Scene height={192} description={(turn==='invite'||turn==='reply'?teller:listener)+speech+'。故事书'+(open?'打开了':turn==='saved'?'夹了书签':'合着')}>
      <Meadow top={126}/>
      <ellipse cx="154" cy="163" rx="144" ry="22" fill="#ffdf9a"/>
      <g className="yi-moving" style={{transform:'translate('+(open?85:60)+'px,104px) scale(.9)'}}><Pal animal={reverse?'brown':'rabbit'} happy={open&&!paused}/></g>
      <g className="yi-moving" style={{transform:'translate('+(open&&!paused?235:259)+'px,104px) scale(.9)'}}><Pal animal={reverse?'rabbit':'brown'} happy={ready||done}/></g>
      <g className="yi-moving" style={{transform:'translate('+(open?160:done?90:123)+'px,134px) scale('+(open?1:.8)+')'}}><PictureBook open={open} second={second} marked={turn==='saved'}/></g>
      {(paused||done)&&<g transform="translate(235 155) scale(.88)"><Toy kind={1}/></g>}
      {!done&&<g transform={'translate('+(turn==='invite'||turn==='reply'?115:202)+' 33)'}>
        <path d={(turn==='invite'||turn==='reply'?'M-24 9L-44 23 -34 3':'M24 9L44 23 34 3')} stroke="#88afd9" strokeWidth="3" fill="white"/>
        <rect x="-37" y="-28" width="74" height="53" rx="23" stroke="#88afd9" strokeWidth="2" fill="white"/>
        {paused?<g transform="translate(-13 -2) scale(.75)"><Toy kind={1}/><path d="M26-12V12M38-12V12" stroke="#c34d30" strokeWidth="7"/></g>:
          <><g transform="translate(-10 -1) scale(.55)"><PictureBook open={false} marked={false} second={false}/></g>
            {ready?<path d="M9 0L15 7 27-8" fill="none" stroke="#20825e" strokeWidth="5"/>:
              <path d="M9-7C9-17 27-17 26-7Q26-2 18 1V5M18 12V13" fill="none" stroke="#2c5baa" strokeWidth="4.5"/>}</>}
      </g>}
    </Scene>
    <div className="yi-controls yi-pair yi-book">
      {turn==='invite'?<>
        <button type="button" className="yi-action" onClick={()=>go('reply')}><MessageCircle size={18}/>问{listener}</button>
        <button type="button" onClick={()=>warn(true)}><BookOpen size={18}/>打开书</button>
      </>:turn==='reply'?<>
        <button type="button" onClick={()=>go('yes')}><BookOpen size={18}/>想听</button>
        <button type="button" onClick={()=>go('no')}><svg viewBox="-32 -24 64 48" width="22" height="20" aria-hidden="true"><Toy kind={1}/></svg>想搭积木</button>
      </>:turn==='yes'?<>
        <button type="button" className="yi-action" onClick={()=>go('read')}><BookOpen size={18}/>打开书</button>
        <button type="button" onClick={()=>go('no')}><Hand size={18}/>改主意</button>
      </>:turn==='read'?<>
        <button type="button" onClick={()=>flip(!second)}><BookOpen size={18}/>{second?'往前翻':'翻一页'}</button>
        <button type="button" onClick={()=>go('pause')}><Hand size={18}/>{listener}喊停</button>
      </>:paused?<>
        <button type="button" onClick={()=>warn(true)}><BookOpen size={18}/>{open?'翻一页':'打开书'}</button>
        <button type="button" onClick={()=>go(open?'saved':'play')}><Bookmark size={18}/>{open?'夹书签':'收好书'}</button>
      </>:<button type="button" onClick={again}><Shuffle size={18}/>换角色玩</button>}
    </div>
  </Game>
}

export const activities={
  'design-sign':Stickers,
  'design-near':Near,
  'design-arrow':Arrow,
  'design-use':PaperGrip,
  'philosophy-look':WindowGame,
  'philosophy-why':River,
  'philosophy-ask-first':StoryTime,
}
