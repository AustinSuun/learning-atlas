import {useState, type ComponentType, type ReactNode} from 'react'
import {ArrowDown,ArrowLeft,ArrowRight,ArrowUp,Camera,Check,ChevronLeft,ChevronRight,Cpu,FileText,Folder,MapPin,Shuffle,Volume2} from 'lucide-react'
import './juniorMachines.css'

const range=(n:number)=>Array.from({length:n},(_,i)=>i)
type Round={index:number}

function Bench({title,swap,count,Task}:{title:string,swap:string,count:number,Task:ComponentType<Round>}){
  const [index,setIndex]=useState(0)
  return <div className="jmac">
    <div className="jmac-top">
      <strong>{title}</strong>
      <button type="button" onClick={()=>setIndex((index+1)%count)}><Shuffle size={16} aria-hidden="true"/>{swap}</button>
    </div>
    <Task index={index} key={index}/>
  </div>
}
function Note({done=false,children}:{done?:boolean,children:ReactNode}){
  return <div role="status" aria-atomic="true" data-done={done}>
    {done&&<Check size={19} aria-hidden="true"/>}<div>{children}</div>
  </div>
}
function Art({label,height,children,style='',overlay}:{
  label:string,height:number,children:ReactNode,style?:string,overlay?:ReactNode
}){
  return <div className={'jmac-art '+style}>
    <svg viewBox={'0 0 320 '+height} role="img" aria-label={label} strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>{overlay}
  </div>
}
function Icon({children}:{children:ReactNode}){
  return <svg viewBox="0 0 50 50" aria-hidden="true" className="jmac-icon" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
}
function Sky(){
  return <>
    <circle cx="276" cy="31" r="18" fill="#ffcf60"/>
    <path d="M13 31Q14 20 26 21Q36 2 52 20Q66 17 70 31ZM207 50Q206 40 218 40Q230 20 243 40Q255 39 257 50Z" fill="#fff" opacity=".89"/>
  </>
}

// 做记号时清单跟着增加。桌面零件总数相同，缺的一种要单独找出来。
const boatPlans=[
  {need:[3,1,1],have:[2,2,1]},
  {need:[2,2,1],have:[2,1,2]},
  {need:[2,1,2],have:[3,1,1]},
]
const parts=['圆窗','小旗','救生圈']
function Part({kind}:{kind:number}){
  return <Icon>
    {kind===0?<g>
      <circle cx="25" cy="25" r="21" fill="#ffe9a8" stroke="#794821" strokeWidth="2"/>
      <circle cx="25" cy="25" r="15" fill="#51bcef" stroke="#245279" strokeWidth="2"/>
      <path d="M16 25L24 17M22 30L32 20" stroke="#f8fdff" strokeWidth="4"/>
    </g>:kind===1?<g>
      <path d="M9 46V5" stroke="#643d21" strokeWidth="5"/>
      <path d="M10 6L45 17L10 29Z" fill="#fa6a44" stroke="#9c3b29" strokeWidth="2"/>
      <circle cx="9" cy="5" r="3.5" fill="#ffcc49" stroke="#824627" strokeWidth="1.5"/>
    </g>:<g fill="none">
      <circle cx="25" cy="25" r="16" stroke="#84351d" strokeWidth="14"/>
      <circle cx="25" cy="25" r="16" stroke="#ff6c37" strokeWidth="11"/>
      <circle cx="25" cy="25" r="16" stroke="#fffcf7" strokeWidth="11" strokeDasharray="12 13.13" strokeDashoffset="6" strokeLinecap="butt"/>
    </g>}
  </Icon>
}
function BoatTask({index}:Round){
  const {need,have}=boatPlans[index]
  const [marks,mark]=useState<number[]>([])
  const [request,take]=useState(-1)
  const short=need.findIndex((n,k)=>have[k]<n)
  const extra=need.findIndex((n,k)=>have[k]>n)
  const covered=marks.length===need.reduce((a,b)=>a+b,0)
  const done=request===short
  const counted=need.map((_,k)=>marks.filter(n=>Math.floor(n/10)===k).length)
  return <>
    <div>点船上的圆窗、小旗和救生圈，各记一笔。再从盒里取出缺的那一件。</div>
    <div className="jmac-floor">
      <Art label="小船图纸，只给三种装饰做记号" height={232} style="jmac-boat" overlay={
        need.map((n,k)=>range(n).map(i=>{
          const key=k*10+i
          const on=marks.includes(key)
          return <button type="button" className="jmac-on" key={key} aria-pressed={on}
            aria-label={parts[k]+'第'+(i+1)+'件，'+(on?'擦去记号':'记一笔')}
            style={{left:(50+(i-(n-1)/2)*26)+'%',top:([116,37,189][k]/232*100)+'%',width:'20.5%'}}
            onClick={()=>{take(-1);mark(on?marks.filter(m=>m!==key):[...marks,key])}}>
            <Part kind={k}/>{on&&<Check className="jmac-pin" size={23} aria-hidden="true"/>}
          </button>
        }))
      }>
        <Sky/>
        <path d="M0 194Q38 184 74 198T150 198T225 198T320 198V232H0Z" fill="#67cde5"/>
        <path d="M38 158V82Q38 74 46 74H274Q282 74 282 82V158" fill="#fffdf1" stroke="#427194" strokeWidth="2"/>
        <rect x="30" y="67" width="260" height="12" rx="6" fill="#f6b34d" stroke="#925527" strokeWidth="2"/>
        <path d="M12 150H308L283 199Q275 217 245 217H75Q45 217 37 199Z" fill="#4b7bc6" stroke="#1f497d" strokeWidth="2.6"/>
        <path d="M18 155H302" stroke="#a0daf7" strokeWidth="5"/>
        <path d="M0 218Q20 225 40 218T80 218T120 218T160 218T200 218T240 218T280 218T320 218V232H0Z" fill="#2e9ecb"/>
      </Art>
      <div className="jmac-side">
        <div className="jmac-small">图纸清单 · 已记 {marks.length} 件</div>
        <div className="jmac-grid jmac-list">
          {parts.map((name,k)=><button type="button" className="jmac-stack" key={name}
            aria-label={name+'，已记'+counted[k]+'件，桌上'+(have[k]+Number(done&&k===short))+'件，补一件'}
            disabled={!covered||done} onClick={()=>take(k)}>
            <Part kind={k}/>{name}
            <span className="jmac-count" aria-hidden="true">图 {counted[k]?range(counted[k]).map(i=><i key={i}/>):'—'}</span>
            <span>桌上 {have[k]+Number(done&&k===short)}</span>
            <span className="jmac-want">{done?(k===short?'已补齐':k===extra?'余 1 件':'刚好'):'补 1 件'}</span>
          </button>)}
        </div>
      </div>
    </div>
    <Note done={done}>{!covered?'点过的零件有小勾，每道竖线记一件。再点一次可擦去记号。'
      :done?'图上和桌上原来各有 5 件。补上'+parts[short]+'才配齐，'+parts[extra]+'还多一件。'
      :request>=0?parts[request]+'要 '+need[request]+' 件，桌上有 '+have[request]+' 件，不用补。找找哪一栏的竖线比桌上的件数多。'
      :'图上和桌上各有 5 件。逐栏比一比，哪种零件还少一件？'}</Note>
  </>
}
function Boat(){return <Bench title="给小船列清单" swap="换艘船" count={boatPlans.length} Task={BoatTask}/>}

const places=['树','长椅','凉亭']
const shapes=['圆圈','方框','三角形']
const routes=[[0,1,2],[2,0,1],[1,2,0]]
const sites=[[54,139],[160,94],[266,152]]
function Landmark({kind}:{kind:number}){
  return <Icon>
    {kind===0?<g>
      <path d="M24 30V46" stroke="#93562c" strokeWidth="7"/>
      <path d="M8 25Q4 17 13 13Q17 1 28 4Q38 5 39 16Q52 24 40 33Q30 39 23 34Q6 40 8 25Z" fill="#4cbd7a" stroke="#166846" strokeWidth="2.4"/>
      <path d="M14 18L20 12" stroke="#aeefb7" strokeWidth="4"/>
    </g>:kind===1?<g stroke="#80451e" strokeWidth="2.5">
      <path d="M11 13V44M39 13V44" strokeWidth="4"/>
      <rect x="5" y="9" width="40" height="15" rx="3" fill="#ffcc6c"/>
      <path d="M6 28H44L48 34V37H2V34Z" fill="#ffa457"/>
      <path d="M11 17H38"/>
    </g>:<g strokeWidth="2.5">
      <path d="M11 22V42M39 22V42M25 5V13M6 44H44" stroke="#7e3e22" strokeWidth="5"/>
      <path d="M2 21Q14 20 25 7Q36 20 48 21L42 26H8Z" fill="#ed8b55" stroke="#91421d"/>
      <path d="M18 41V31H32V41" fill="#ffdb9a" stroke="#995929"/>
    </g>}
  </Icon>
}
function Mark({shape}:{shape:number}){
  return <svg className="jmac-symbol" viewBox="0 0 32 32" aria-hidden="true" fill="none" strokeWidth="3.5" strokeLinejoin="round" stroke={['#2459c5','#ac5019','#147254'][shape]}>
    {shape===0?<circle cx="16" cy="16" r="12"/>:shape===1?<rect x="4" y="4" width="24" height="24" rx="2"/>:<path d="M16 3L30 28H2Z"/>}
  </svg>
}
function MapTask({index}:Round){
  const order=routes[index],target=[1,2,0][index]
  const [signs,put]=useState([0,0,0])
  const [test,hidePictures]=useState(false)
  const [chosen,visit]=useState(-1)
  const [tried,tryMap]=useState(false)
  const duplicate=signs.findIndex((s,i)=>signs.indexOf(s)!==i)
  const ready=duplicate<0
  const done=test&&chosen===target
  function change(k:number){
    visit(-1);tryMap(false);hidePictures(false)
    put(signs.map((s,i)=>k===i?(s+1)%3:s))
  }
  return <>
    <div>{test?'图片收起来了。只看图例，点地图上的'+places[target]+'。':'点图例换标记。让三种地方各有一个不同的记号。'}</div>
    <div className="jmac-floor">
      <Art label="公园小路连接三个地点" height={213} style="jmac-map" overlay={order.map((k,i)=>
        <button key={i} className="jmac-on" type="button" aria-pressed={chosen===k}
          aria-label={['左边','中间','右边'][i]+(test?shapes[signs[k]]:'的'+places[k]+'，换掉'+shapes[signs[k]])}
          style={{left:(sites[i][0]/3.2)+'%',top:(sites[i][1]/2.13)+'%',width:'20%',aspectRatio:1}}
          onClick={()=>test?visit(k):change(k)}>
          {!test&&<span className="jmac-spot"><Landmark kind={k}/></span>}
          <Mark shape={signs[k]}/>{chosen===k&&<MapPin size={25} className="jmac-pin" data-miss={!done} aria-hidden="true"/>}
        </button>
      )}>
        <path d="M0 65Q74 15 101 71T174 193Q202 222 232 213H0Z" fill="#bde5bf"/>
        <path d="M226 0Q186 26 214 55T320 71V0" fill="#8ed8ec" stroke="#f9ffe4" strokeWidth="6"/>
        <path d="M239 25H255M269 37H299M230 49H245" stroke="#fff" strokeWidth="4"/>
        <path d="M20 218Q65 177 54 139C40 87 107 66 160 94S193 177 266 152Q300 136 328 161" fill="none" stroke="#fef5d3" strokeWidth="26"/>
        <path d="M20 218Q65 177 54 139C40 87 107 66 160 94S193 177 266 152Q300 136 328 161" fill="none" stroke="#a37c41" strokeWidth="2.8" strokeDasharray="6 9"/>
        {[[22,52],[147,174],[296,100],[91,21],[204,190]].map(([x,y])=><path key={x} d="M-7-8L0 0L6-11" transform={'translate('+x+' '+y+')'} fill="none" stroke="#66a671" strokeWidth="4"/>)}
      </Art>
      <div className="jmac-side">
        <b className="jmac-small">图例 · {test?'看图找记号':'点一下换一种'}</b>
        <div className="jmac-grid">{places.map((name,k)=>
          <button key={name} type="button" className="jmac-stack" aria-label={name+'用'+shapes[signs[k]]+'，点一下换标记'}
            onClick={()=>change(k)}><Landmark kind={k}/>{name}<Mark shape={signs[k]}/></button>
        )}</div>
        <button type="button" className="jmac-primary" onClick={()=>{tryMap(true);visit(-1);hidePictures(!test&&ready)}}>{test?'展开图片改图例':'收起图片，试着找'}</button>
      </div>
    </div>
    <Note done={done}>{!ready?(tried?'还不能收起图片。':'')+places[signs.indexOf(signs[duplicate])]+'和'+places[duplicate]+'都画成了'+shapes[signs[duplicate]]+'。换掉其中一个。'
      :!test?'三种标记分开了！收起图片，让同伴照图例找一找。'
      :done?'找到了！图例里的'+shapes[signs[target]]+'只代表'+places[target]+'，别人也能照着找。'
      :chosen>=0?'这个'+shapes[signs[chosen]]+'代表'+places[chosen]+'。看看图例中'+places[target]+'旁边的标记。'
      :'先在图例里找到'+places[target]+'，再到地图上找一样的标记。'}</Note>
  </>
}
function MapLegend(){return <Bench title="画公园图例" swap="换条路" count={routes.length} Task={MapTask}/>}

// 底片只保留取样的瞬间。跳到另一帧时不补间，避免凭动画臆测两帧之间的运动。
const directions=['上边','右边','下边','左边']
const positions=[[0,1,2,3,0],[0,0,0,0,0],[0,2,0,2,0]]
function Wheel({side}:{side:number}){
  return <g>
    <circle r="27" fill="#213956" stroke="#102542" strokeWidth="2"/>
    <circle r="22" fill="#f9fbff"/>
    <g transform={'rotate('+side*90+')'}>
      <path d="M0 0V-21" stroke="#bd3d20" strokeWidth="3.5"/>
      <circle cy="-21" r="7" fill="#f53928" stroke="#fff" strokeWidth="2"/>
    </g>
    <circle r="5" fill="#3a5677"/>
  </g>
}
function CarTask({index}:Round){
  const strip=positions[index]
  const [frame,seek]=useState(0)
  const [kept,keep]=useState([0,4])
  const [again,repeated]=useState(false)
  const aim=strip[frame],x=69+frame*14*Math.PI
  const changed=kept.some(i=>strip[i]!==strip[0])
  const done=kept.length===strip.length
  function move(i:number){seek(i);repeated(false)}
  function snap(){
    if(kept.includes(frame)){repeated(true);return}
    keep([...kept,frame])
  }
  return <>
    <div>头尾两张的红点都朝上。点空格移动纸车，拍下中间三张。</div>
    <div className="jmac-floor">
      <Art height={156} label={'第'+(frame+1)+'张，红点在轮心'+directions[aim]}>
        <Sky/>
        <path d="M0 98Q86 51 147 86T320 72V135H0Z" fill="#b7e7bf"/>
        <rect y="127" width="320" height="29" fill="#839abc"/>
        <path d="M0 125H320" stroke="#fff" strokeWidth="4"/>
        {range(5).map(i=><path key={i} d={'M'+(99+i*14*Math.PI)+' 131v13'} stroke="#fff" strokeWidth="4"/>)}
        <g transform={'translate('+x+' 99)'}>
          <path d="M-66-25L-55-31L-41-58Q-38-65-30-65H13Q23-65 28-54L39-34L57-29Q65-26 65-14V-2Q65 5 58 5H-59Q-66 5-66-3Z" fill="#ffbd55" stroke="#92441b" strokeWidth="2.5"/>
          <path d="M-46-34L-33-56H-13V-34ZM-5-56H13L26-34H-5Z" fill="#e9f8ff" stroke="#a46135" strokeWidth="1.6"/>
          <path d="M-16-18H-6M53-18H61" stroke="#fff" strokeWidth="5"/>
          <circle cx="-39" r="27" fill="#213956" stroke="#102542" strokeWidth="2"/>
          <circle cx="-39" r="16" fill="#daeafa"/>
          <circle cx="-39" r="6" fill="#6180a9"/>
          <g transform="translate(30)"><Wheel side={aim}/></g>
        </g>
      </Art>
      <div className="jmac-side">
        <div className="jmac-strip" role="group" aria-label="按时间排好的五格照片">
          {strip.map((v,i)=><button type="button" key={i} aria-current={frame===i?'step':undefined}
            aria-label={'看第'+(i+1)+'格，'+(kept.includes(i)?'已拍下，红点在'+directions[v]:'还没拍')}
            onClick={()=>move(i)}>{kept.includes(i)?<svg viewBox="-32 -32 64 64" aria-hidden="true"><Wheel side={v}/></svg>:i+1}</button>)}
        </div>
        <div className="jmac-grid jmac-car-controls">
          <button type="button" aria-label="上一格" disabled={frame===0} onClick={()=>move(frame-1)}><ChevronLeft aria-hidden="true"/></button>
          <button type="button" className="jmac-primary" onClick={snap}><Camera size={18} aria-hidden="true"/>拍第 {frame+1} 格</button>
          <button type="button" aria-label="下一格" disabled={frame===4} onClick={()=>move(frame+1)}><ChevronRight aria-hidden="true"/></button>
        </div>
        <span className="jmac-small">车头朝右 · 红点在轮心{directions[aim]}</span>
      </div>
    </div>
    <Note done={done}>{done?changed?'车身向右走，红点也换过方向，说明轮子转过。只凭这些照片，还看不出有没有打滑。'
      :'车身往右走，五张照片里红点都朝上。也许轮子没转，也许两张之间恰好转了整圈。要拍得更密才好判断。'
      :again?'这一格已有照片。点一格还写着数字的空位，再按相机。'
      :!kept.includes(frame)?'先找轮心，看红点在哪边。点相机把这个位置留在下面。'
      :changed?'红点和开头的位置不同了！把剩下的空格也拍下来，看看它怎样回到上边。'
      :'车身移了，单看头尾还不知道轮子转没转。把中间几格也拍下来比一比。'}</Note>
  </>
}
function Car(){return <Bench title="给车轮拍连环照" swap="换一卷" count={positions.length} Task={CarTask}/>}

const boxes=[
  {inside:10,left:1,right:1},
  {inside:9,left:0,right:2},
  {inside:8,left:2,right:0},
]
function SlotTask({index}:Round){
  const {inside,left,right}=boxes[index]
  const [width,resize]=useState(inside+1)
  const [offset,slide]=useState(0)
  const gap=inside-width, fits=gap>=0,done=offset===left&&gap-offset===right
  const unit=22,start=160-inside*unit/2
  function size(delta:number){
    const n=width+delta
    resize(n);slide(Math.min(offset,Math.max(0,inside-n)))
  }
  const cardLeft=fits?start+offset*unit:160-width*unit/2
  const tip=gap<0?'纸卡比开口宽 '+(-gap)+' 厘米，碰到边框了。两边的框各占 1 厘米，量内宽要去掉它们。'
    :gap<left+right?'空隙加起来只有 '+gap+' 厘米。把卡调窄一点，空隙会怎样变？'
    :gap>left+right?'两边合起来空得太多。把卡调宽一点再量。'
    :done?'左右合起来空 '+gap+' 厘米。移动纸卡只改变两边怎么分。真实的卡还要看是否弯曲或被挡住。'
    :'总空隙正好。保持宽度，把卡向'+(offset<left?'右':'左')+'挪一格，看看哪边的空隙变大。'
  return <>
    <div>每格 1 厘米。把纸卡调到左边空 {left} 厘米、右边空 {right} 厘米。</div>
    <div className="jmac-floor">
      <Art height={188} style="jmac-ruler" label={'开口宽'+inside+'厘米，纸卡宽'+width+'厘米，'+(fits?'左边空'+offset+'厘米，右边空'+(gap-offset)+'厘米':'纸卡太宽')}>
        <rect x={start-unit} y="82" width={(inside+2)*unit} height="82" rx="7" fill="#4d72a7" stroke="#2d537d" strokeWidth="2"/>
        <rect x={start} y="82" width={inside*unit} height="65" fill="#ccf0dd"/>
        {range(inside+1).map(i=><path key={i} d={'M'+(start+i*unit)+' 82V147'} stroke="#659682" strokeWidth="1.5"/>)}
        <path d={'M'+(start-unit)+' 75v-8h'+(inside+2)*unit+'v8'} stroke="#6b5229" strokeWidth="2" fill="none"/>
        {fits&&<text x="160" y="48" textAnchor="middle" fill="#6f4b23" fontSize="20" fontWeight="600">外宽 {inside+2} 厘米</text>}
        <g transform={'translate('+cardLeft+' '+(fits?88:9)+')'}>
          <rect width={width*unit} height="53" rx="5" fill="#fffdf8" stroke={fits?'#23766c':'#b54525'} strokeWidth="2.7"/>
          <rect width={width*unit} y="4" height="10" fill={fits?'#7fc8ad':'#ffaf77'}/>
          {range(width-1).map(i=><path key={i} d={'M'+(i+1)*unit+' 4v11'} stroke="#fff" strokeWidth="2.2"/>)}
          <text x={width*unit/2} y="40" textAnchor="middle" fill="#224a62" fontSize="20" fontWeight="650">{width} 厘米</text>
        </g>
        {range(inside+2).map(i=><path key={i} d={'M'+(start-unit*(.5-i))+' 155h1'} stroke="#dceaf8" strokeWidth="4"/>)}
        {fits&&range(inside).map(i=>i<offset||i>=offset+width?<path key={i} d={'M'+(start+unit*i+5)+' 115h12'} stroke="#166c58" strokeWidth="4"/>:null)}
        {!fits&&[cardLeft,cardLeft+width*unit].map(x=><path key={x} d={'M'+x+' 62v26'} stroke="#b54525" strokeWidth="2.5" strokeDasharray="3 5"/>)}
      </Art>
      <div className="jmac-side">
        <div className="jmac-slot">内宽 {inside+2} − 1 − 1 ＝ {inside} 厘米</div>
        <div className="jmac-two jmac-slot-tools">
          <button type="button" disabled={width===4} onClick={()=>size(-1)}>窄 1 厘米</button>
          <button type="button" disabled={width===inside+2} onClick={()=>size(1)}>宽 1 厘米</button>
          <button type="button" disabled={!fits||!offset} onClick={()=>slide(offset-1)}><ArrowLeft size={17} aria-hidden="true"/>左挪 1 格</button>
          <button type="button" disabled={!fits||offset===gap} onClick={()=>slide(offset+1)}>右挪 1 格<ArrowRight size={17} aria-hidden="true"/></button>
        </div>
        <div className="jmac-counter jmac-small">{fits?<><b>总空隙 {inside} − {width} ＝ {gap} 厘米</b><br/>左 {offset} 厘米　右 {gap-offset} 厘米</>:<>纸卡宽 {width} 厘米<br/>还在开口外面</>}</div>
      </div>
    </div>
    <Note done={done}>{tip}</Note>
  </>
}
function Slot(){return <Bench title="让纸卡留出空隙" swap="换卡槽" count={boxes.length} Task={SlotTask}/>}

const sightings=[
  {ink:'#db7023',color:'橙色',place:'清晨 · 池边',chirps:2,want:[0,1],ask:'翅膀是什么颜色？叫声听起来怎样？'},
  {ink:'#4662c0',color:'蓝色',place:'午后 · 林间',chirps:1,want:[0,2],ask:'翅膀是什么颜色？什么时候、在哪里看见的？'},
  {ink:'#278449',color:'绿色',place:'傍晚 · 草地',chirps:3,want:[1,2],ask:'叫声听起来怎样？什么时候、在哪里听见的？'},
]
const media=['照片','声音','便条']
function Bird({ink}:{ink:string}){
  return <g stroke="#363b52" strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
    <path d="M-21 15L-49 27L-41 31L-46 38L-10 31" fill={ink}/>
    <path d="M-4 24V39L3 39M10 24V38L17 38" fill="none" strokeWidth="3"/>
    <path d="M-31 14Q-25 8-19-14Q-12-37 9-34Q33-34 34-6Q38 23 14 29Q-11 38-31 14Z" fill="#fff5ce"/>
    <path d="M-29 7Q-10-13 4 1Q18 16-3 21Q-23 25-36 17Z" fill={ink}/>
    <path d="M15-19Q29-21 29-9Q29 2 20 0Q12-3 15-19" fill="#fff" stroke="none"/>
    <circle cx="21" cy="-10" r="4" fill="#222c44"/>
    <path d="M33-9L48-3L34 2Z" fill="#ff9937"/>
    <path d="M-11 6L-23 12M-4 10L-14 16" stroke="#fff" strokeWidth="2" opacity=".75"/>
  </g>
}

// 一声短促的滑音模拟鸟叫。只在点按时合成，关闭音频也有拟声字和声波图。
async function chirp(n:number){
  const context=new AudioContext()
  try{
    if(context.state==='suspended')await context.resume()
    const start=context.currentTime+.02
    for(let i=0;i<n;i++){
      const t=start+i*.27
      const bird=context.createOscillator(),volume=context.createGain()
      bird.frequency.setValueAtTime(1750,t)
      bird.frequency.exponentialRampToValueAtTime(2730,t+.04)
      bird.frequency.exponentialRampToValueAtTime(1280,t+.15)
      volume.gain.setValueAtTime(0,t)
      volume.gain.linearRampToValueAtTime(.045,t+.016)
      volume.gain.linearRampToValueAtTime(0,t+.16)
      bird.connect(volume).connect(context.destination)
      bird.start(t);bird.stop(t+.17)
      if(i===n-1)await new Promise<void>(resolve=>{bird.onended=()=>resolve()})
    }
  }finally{await context.close()}
}
function MediaTask({index}:Round){
  const {ink,color,place,chirps,want,ask}=sightings[index]
  const [packed,pack]=useState<number[]>([])
  const [silent,fallback]=useState(false)
  const [playing,play]=useState(false)
  const sound=Array(chirps).fill('啾').join('，')
  function hear(){
    if(silent||playing)return
    play(true)
    void chirp(chirps).catch(()=>fallback(true)).finally(()=>play(false))
  }
  const missing=want.filter(i=>!packed.includes(i)),extra=packed.find(i=>!want.includes(i))
  const done=!missing.length&&extra===undefined
  const icons=[Camera,Volume2,FileText]
  return <>
    <div>同学想知道“{ask}”点工具把需要的记录放进信封，再点可取出。</div>
    <div className="jmac-floor">
      <div className="jmac-side">
        <Art height={168} label={place+'，小鸟的翅膀是'+color+'，叫声是'+sound}>
          <Sky/>
          <path d="M0 98Q53 62 142 98T320 87V168H0Z" fill={index===0?'#82d4ef':'#a4d88d'}/>
          <path d="M0 137Q53 104 199 114L220 126Q69 121 0 157Z" fill="#ac7248" stroke="#865131" strokeWidth="2"/>
          <path d="M60 122Q17 125 16 89Q50 85 60 122M62 122Q52 89 85 81Q93 98 62 122" fill="#3f9d65" stroke="#23774a" strokeWidth="2"/>
          <g transform="translate(135 72)"><Bird ink={ink}/></g>
          <path d="M193 60L206 51M197 70H213M193 80L206 88" stroke="#a45c23" strokeWidth="4"/>
          <rect x="207" y="51" width="103" height="37" rx="15" fill="#fffefa"/>
          <text x="258" y="76" fontSize="20" textAnchor="middle" fill="#834624">{sound}</text>
          <rect x="163" y="126" width="147" height="33" rx="9" fill="#fffbec"/>
          <text x="236" y="149" fontSize="19" textAnchor="middle" fill="#234f6b">{place}</text>
        </Art>
        <div className="jmac-grid">{media.map((name,i)=>{
          const Tool=icons[i]
          const on=packed.includes(i)
          return <button key={name} type="button" className="jmac-stack" aria-pressed={on}
            aria-label={(on?'取出':'放入')+name} onClick={()=>pack(on?packed.filter(k=>k!==i):[...packed,i])}>
            <Tool size={23} aria-hidden="true"/>{on?'取出':'放入'}{name}
          </button>
        })}</div>
      </div>
      <div className="jmac-side">
        <div className="jmac-receipt">
          <b className="jmac-small">同学打开信封能收到什么？</b>
          <div className="jmac-mini">{packed.includes(0)?<><svg width="48" height="42" viewBox="-51 -42 102 88" aria-hidden="true"><Bird ink={ink}/></svg>{color}的翅膀</>:<><Camera size={20} aria-hidden="true"/>还没放照片</>}</div>
          <div className="jmac-mini">
            <Volume2 size={20} aria-hidden="true"/>{packed.includes(1)?sound:'还没放声音'}
            <span className="jmac-track" data-sound={packed.includes(1)} aria-hidden="true">
              {range(chirps*5).map(i=><i key={i} style={{height:packed.includes(1)?[6,22,14,5,2][i%5]:2}}/>)}
            </span>
          </div>
          <div className="jmac-mini"><FileText size={20} aria-hidden="true"/>{packed.includes(2)?place:'还没放便条'}</div>
        </div>
        <button type="button" onClick={hear} disabled={silent||playing}><Volume2 size={18} aria-hidden="true"/>
          {silent?'照着念 '+sound:playing?'正在模拟 '+sound:'听模拟鸟叫'}
        </button>
        <div className="jmac-small">模拟记录，不用相机和麦克风。</div>
      </div>
    </div>
    <Note done={done}>{done?['照片看得出翅膀的颜色。想听鸟叫，还得有声音。','照片留住了翅膀的颜色，便条补上了时间和地点。','声音保留了叫声，便条说明了听到它的时间和地点。'][index]
      :extra!==undefined?'多放了一份'+media[extra]+'。同学问到'+['翅膀的样子','叫声','时间和地点'][extra]+'了吗？再点一次可以取出。'
      :!packed.length?'想想同学要看什么、听什么，还有哪些信息要写下来。'
      :['只靠现在的记录，能看出翅膀的颜色吗？','看得见“啾”这个字，能听出声音的高低吗？','同学还想知道时间和地点。可以把它们写在哪里？'][missing[0]]}</Note>
  </>
}
function Media(){return <Bench title="装一封观察信" swap="换只鸟" count={sightings.length} Task={MediaTask}/>}

const privateThings=['姓名贴','同伴的脸','地址单','校牌']
const permission=['我同意把纸鱼给全班看。','我只想让老师看这条纸鱼。','今天请把作品收起来，我不想展示。']
const audience=['班里看','老师看','收起来']
function PrivateThing({kind}:{kind:number}){
  return <Icon>
    {kind===1?<g>
      <circle cx="25" cy="27" r="19" fill="#ffd4a3" stroke="#7c452c" strokeWidth="2"/>
      <path d="M5 26Q1 1 27 4Q49 4 45 27Q33 23 28 13Q23 24 5 26Z" fill="#78412e"/>
      <path d="M17 28v2M32 28v2M21 36Q25 40 29 36" fill="none" stroke="#522e23" strokeWidth="3"/>
    </g>:kind===2?<g stroke="#8f4e29" strokeWidth="2.2">
      <path d="M4 14L13 5H39L46 14V44H4Z" fill="#ffc878"/>
      <path d="M4 14H46M25 5V14"/>
      <rect x="10" y="19" width="27" height="19" rx="2" fill="#fffaf0"/>
      <path d="M15 26H31M15 31H22"/>
    </g>:kind===3?<g>
      <path d="M8 2L20 19M42 2L30 19" stroke="#2c66b3" strokeWidth="6"/>
      <rect x="6" y="15" width="38" height="31" rx="4" fill="#d0e9ff" stroke="#2a568d" strokeWidth="2"/>
      <path d="M13 28L25 20L37 28M16 29V38M25 29V38M34 29V38M12 39H38" fill="none" stroke="#315c98" strokeWidth="3"/>
    </g>:<g stroke="#a34832" strokeWidth="2.4">
      <rect x="3" y="9" width="44" height="32" rx="5" fill="#ffd9c3"/>
      <path d="M10 20H40M10 30H30"/>
    </g>}
  </Icon>
}
function PaperFish({index}:{index:number}){
  return <g stroke="#8e5325" strokeWidth="2.1">
    <path d="M-24 2L-64-31V32Z" fill="#ffb944"/>
    <path d="M-21-20L-10-49L24-19L13 1L-14 46L-20 22" fill="#ffb944"/>
    <path d="M-45 0L6-34L65 0L6 34Z" fill={['#ff894f','#79c9e8','#9ada85'][index]}/>
    <path d="M-45 0H6V34M6-34V0L65 0" fill="none" stroke="#fff0bb"/>
    <circle cx="32" cy="-6" r="7" fill="#fff"/>
    <circle cx="34" cy="-5" r="3" fill="#283b57" stroke="none"/>
  </g>
}
function PrivacyTask({index}:Round){
  const [moved,hide]=useState<number[]>([])
  const [asked,ask]=useState(false)
  const [choice,choose]=useState(-1)
  const clean=moved.length===4
  const done=asked&&choice===index&&(index===2||clean)
  function toggle(k:number){
    choose(-1);hide(moved.includes(k)?moved.filter(i=>i!==k):[...moved,k])
  }
  return <>
    <div>同伴折了纸鱼。先问能给谁看，再点四角挪走多余的东西。这里只做演练。</div>
    <div className="jmac-floor">
      <Art height={234} style="jmac-private" label={done?index===2?'纸鱼已收进作品袋':'预览里只有纸鱼':'桌上的纸鱼，四角有可移走的物件'}
        overlay={!done&&range(4).map(i=>{
          const k=(i+index)%4,on=moved.includes(k)
          return <button type="button" key={i} className="jmac-on" style={{left:i%2?'81%':'19%',top:i>=2?'79%':'21%',width:'35%'}}
            aria-label={(on?'放回':'挪走')+privateThings[k]} aria-pressed={on} onClick={()=>toggle(k)}>
            {on?<><Check size={22} aria-hidden="true"/>已挪走</>:<><PrivateThing kind={k}/>{privateThings[k]}</>}
          </button>
        })}>
        <path d="M0 25H320M0 82H320M0 167H320M0 211H320" stroke="#e6cb9e" strokeWidth="2"/>
        {done&&index===2?<g stroke="#92562c" strokeWidth="2.6">
          <rect x="56" y="42" width="208" height="150" rx="8" fill="#ffc776"/>
          <path d="M56 50L160 125L264 50V42H56Z" fill="#ffdf9f"/>
          <circle cx="160" cy="117" r="15" fill="#e26f48"/>
        </g>:<>
          <rect x="73" y="52" width="174" height="135" rx="5" fill="#fffdf9" stroke="#cdb589" strokeWidth="2"/>
          <g transform="translate(160 118)"><PaperFish index={index}/></g>
          <path d="M14 40V14H40M280 14H306V40M14 194V220H40M280 220H306V194" stroke="#795132" strokeWidth="4" fill="none"/>
        </>}
      </Art>
      <div className="jmac-side">
        <button type="button" className="jmac-primary" disabled={asked} onClick={()=>{ask(true);choose(-1)}}>{asked?'问过作者了':'问问作者'}</button>
        <div className="jmac-dialog">{asked?'同伴说：“'+permission[index]+'”':'问一问：“我可以展示你的纸鱼吗？可以给谁看？”'}</div>
        <div className="jmac-small">试摆作品 · 不会真的发送</div>
        <div className="jmac-grid">{audience.map((s,k)=><button type="button" key={s} aria-pressed={choice===k}
          disabled={done} onClick={()=>choose(k)}>{s}</button>)}</div>
      </div>
    </div>
    <Note done={done}>{done?index===2?'作者说暂时不展示，作品已收好。下次想展示时要重新问。'
      :'画面只留下纸鱼，预览范围也和作者说好的一样。真的展示前，还要和老师确认。'
      :!asked?'展示谁的作品，就要先问谁。即使只剩纸鱼，也要听听作者怎么说。'
      :index===2?'同伴不想展示。尊重这个决定，现在就可以把作品收好。'
      :choice===2?'可以先收好。若要继续演练，请按同伴说的范围摆放纸鱼。'
      :choice>=0&&choice!==index?'再听听同伴同意给谁看。预览时按这次约好的范围来。'
      :!clean?'画面里还有'+privateThings.find((_,k)=>!moved.includes(k))+'。只展示纸鱼，先把它挪走。'
      :'四角清理好了。按同伴说的范围，试摆一下纸鱼。'}</Note>
  </>
}
function Privacy(){return <Bench title="只留下纸鱼" swap="换个约定" count={permission.length} Task={PrivacyTask}/>}

const herbs=['豆苗','薄荷']
const days=['周一','周三']
const pages=[[0,2],[2,3],[3,1]]
const leafTotal=[2,4,4,6]
const shortName=(id:number)=>herbs[Math.floor(id/2)]+' · '+days[id%2]
const fullName=(id:number)=>'自然角/'+herbs[Math.floor(id/2)]+'/'+days[id%2]+'.txt'
function Plant({id}:{id:number}){
  const bean=id<2,n=leafTotal[id]
  return <svg viewBox="0 0 76 79" role="img" aria-label={shortName(id)+'，'+n+'片叶'}>
    <path d="M38 62V17" fill="none" stroke="#277149" strokeWidth="3" strokeLinecap="round"/>
    {range(n/2).map(i=><g transform={'translate(38 '+(22+13*i)+')'} key={i}>
      {[-1,1].map(sign=><path key={sign} transform={'scale('+sign+' 1)'} d={bean?'M0 0C7-20 26-22 28-15C28-2 13 6 0 0Z':'M0 0L5-12L9-11L11-15L15-13L19-15L22-11L26-11L24-5L19-4L17-1L12-1L9 2Z'}
        fill={bean?'#7bc865':'#45bd97'} stroke="#24684a" strokeWidth="1.9" strokeLinejoin="round"/>)}
    </g>)}
    <path d="M17 53H59L54 75H22Z" fill="#df8950" stroke="#8a4625" strokeWidth="2"/>
    <rect x="14" y="50" width="48" height="9" rx="3" stroke="#914526" strokeWidth="2" fill="#ffbf79"/>
  </svg>
}
function FileTask({index}:Round){
  const goal=pages[index]
  const [folder,enter]=useState(-1)
  const [selected,open]=useState(-1)
  const [saved,keep]=useState<number[]>([])
  const done=saved.length===2
  const other=goal.find(id=>!saved.includes(id))
  function browse(next:number){enter(next);open(-1)}
  function read(id:number){
    open(id)
    if(goal.includes(id)&&!saved.includes(id))keep([...saved,id])
  }
  return <>
    <div>打开两份记录来比较。要找的是<b>{shortName(goal[0])}</b>和<b>{shortName(goal[1])}</b>。</div>
    <div className="jmac-floor">
      <div className="jmac-browser">
        <div className="jmac-row">
          <button type="button" disabled={folder===-1} className="jmac-back" onClick={()=>browse(-1)}>
            {folder===-1?<Folder size={18} aria-hidden="true"/>:<ChevronLeft size={18} aria-hidden="true"/>}自然角
          </button>
          {folder!==-1&&<b> / {herbs[folder]}</b>}
        </div>
        <div className="jmac-two">
          {folder===-1?herbs.map((name,i)=><button key={name} type="button" className="jmac-folder jmac-file jmac-stack"
            aria-label={'打开'+name+'文件夹'} onClick={()=>browse(i)}><Folder aria-hidden="true"/>{name}</button>)
            :days.map((day,i)=><button type="button" key={day} aria-pressed={selected===folder*2+i}
              className="jmac-file jmac-stack" onClick={()=>read(folder*2+i)}><FileText aria-hidden="true"/>{day}.txt</button>)}
        </div>
        <div className="jmac-preview">{selected===-1?<span className="jmac-small">{folder===-1?'点一个文件夹进去看。':'点文件，打开观察记录。'}</span>
          :<><Plant id={selected}/><b>{shortName(selected)} · {leafTotal[selected]} 片叶</b></>}</div>
      </div>
      <div className="jmac-side">
        <b className="jmac-small">找到的记录 · {saved.length} / 2</b>
        {goal.map(id=><div key={id} data-found={saved.includes(id)} className="jmac-record">
          {saved.includes(id)?<><Plant id={id}/><div><b>{leafTotal[id]} 片叶</b><br/><span>{fullName(id)}</span></div></>
            :<><FileText size={28} aria-hidden="true"/><div>{shortName(id)}<br/><span>还没打开</span></div></>}
        </div>)}
      </div>
    </div>
    <Note done={done}>{done?(index===1?'同一个薄荷文件夹里，文件名中的日期不同。':'两个文件都叫“'+days[goal[0]%2]+'.txt”，看中间的文件夹就能分清。')
      +shortName(goal[0])+'有 '+leafTotal[goal[0]]+' 片叶，'+shortName(goal[1])+'有 '+leafTotal[goal[1]]+' 片叶。'
      :selected!==-1&&!goal.includes(selected)?'打开的是 '+fullName(selected)+'。'+(goal.some(id=>!saved.includes(id)&&Math.floor(id/2)===folder)?'植物对了，再看文件名里的日期。':'点“自然角”回到上层，换一个植物文件夹。')
      :folder===-1?'先按植物名找文件夹，再按日期找文件。'
      :other!==undefined&&Math.floor(other/2)!==folder&&saved.length?'这份记录找到了。点“自然角”回到上层，再找'+shortName(other)+'。'
      :'上方是当前文件夹。打开文件，就能看到这里记下了什么。'}</Note>
  </>
}
function Files(){return <Bench title="走进自然角" swap="换两份" count={pages.length} Task={FileTask}/>}

const lights=[[0,3,6,7,8],[1,3,4,5,7],[0,2,4,6,8]]
const cell=(i:number)=>'第'+(Math.floor(i/3)+1)+'行第'+(i%3+1)+'格'
function DeviceTask({index}:Round){
  const pattern=lights[index]
  const [lit,show]=useState<number[]>([])
  const [pending,touch]=useState(-1)
  const [last,record]=useState(-1)
  const [warn,wait]=useState(false)
  const extra=lit.find(i=>!pattern.includes(i))
  const done=pending===-1&&extra===undefined&&lit.length===pattern.length
  function processTouch(){
    if(pending<0){wait(true);return}
    show(lit.includes(pending)?lit.filter(k=>k!==pending):[...lit,pending])
    record(pending);touch(-1);wait(false)
  }
  return <>
    <div>照小图点亮触摸屏。点一个格子，再让设备处理。暗的会亮，亮的会熄。</div>
    <div className="jmac-floor">
      <div className="jmac-terminal">
        <div className="jmac-panel" role="group" aria-label="三行三列的触摸屏">
          {range(9).map(i=><button key={i} type="button" aria-pressed={lit.includes(i)}
            data-chosen={pending===i} aria-label={cell(i)+(lit.includes(i)?'已亮':'没亮')+(i===pending?'，等设备处理':'')}
            onClick={()=>{touch(i);wait(false)}}>
            <svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true">
              <circle cx="18" cy="18" r="9" fill={lit.includes(i)?'#fffde4':'#608bb5'}/>
              {lit.includes(i)&&range(8).map(k=><path key={k} d="M18 2V5" stroke="#956011" strokeWidth="2.5" strokeLinecap="round" transform={'rotate('+k*45+' 18 18)'}/>)}
            </svg>
          </button>)}
        </div>
        <div className="jmac-chip">照着点
          <div className="jmac-model" role="img" aria-label={'小图要点亮'+pattern.map(cell).join('、')}>{range(9).map(i=><i data-lit={pattern.includes(i)} key={i}/>)}</div>
        </div>
      </div>
      <div className="jmac-side">
        <div className="jmac-flow" data-active={pending!==-1}><ArrowDown size={18} aria-hidden="true"/>输入 · {pending<0?'等手指点屏幕':cell(pending)}</div>
        <button type="button" className="jmac-primary" onClick={processTouch}><Cpu size={21} aria-hidden="true"/>让设备处理</button>
        <div className="jmac-flow" data-active={pending===-1&&last!==-1}><ArrowUp size={18} aria-hidden="true"/>输出 · {last===-1?'等屏幕显示结果':cell(last)+(lit.includes(last)?'亮了':'熄了')}</div>
      </div>
    </div>
    <Note done={done}>{done?'大图和小图一样了！同一块屏幕接收手指点的位置，又把处理后的亮暗显示给你看。'
      :warn?'设备还没有收到这一次的位置。先点屏幕上的一个格子。'
      :pending!==-1?'虚线框标出输入的位置。'+(lit.includes(pending)===pattern.includes(pending)?'这个格子原来就和小图一样。处理前可以换一格。':'按“让设备处理”，看屏幕怎样输出变化。')
      :extra!==undefined?cell(extra)+'比小图多亮了一格。再点它，让设备把它熄掉。'
      :last!==-1?'屏幕显示的明暗就是输出。再找找小图中还有哪一格需要点亮。'
      :'手指点的是位置。先试一个格子，看输入栏出现什么。'}</Note>
  </>
}
function Devices(){return <Bench title="点亮触摸屏" swap="换小图" count={lights.length} Task={DeviceTask}/>}

export const activities={
  'engineering-partslist':Boat,
  'engineering-markmap':MapLegend,
  'engineering-steady':Car,
  'engineering-clearance':Slot,
  'cs-media':Media,
  'cs-privacy':Privacy,
  'cs-files':Files,
  'cs-devices':Devices,
}
