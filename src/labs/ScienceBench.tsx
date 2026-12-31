import {useState,type ReactNode} from 'react'
import {ArrowDown,ArrowUp,ChevronRight,Repeat2} from 'lucide-react'
import './scienceBench.css'

const seq=(n:number)=>Array.from({length:n},(_,i)=>i)
const ink='#213f63',blue='#2c62bb',teal='#108375',orange='#c57320'

function Bench({title,task,result,why,wait=false,children}:{
  title:string,task:string,result:string,why:string,wait?:boolean,children:ReactNode,
}){
  return <div className="scb-lab">
    <div className="scb-top"><h3>{title}</h3><p className="scb-small">{task}</p></div>
    {children}
    <div className="scb-note" role="status" aria-atomic="true" data-unsure={wait}>
      <b>{result}</b><p>{why}</p>
    </div>
  </div>
}

function Switches({name,labels,value,on}:{
  name:string,labels:string[],value:number,on:(i:number)=>void,
}){
  return <div role="group" aria-label={name} className={labels.length===2?'scb-pair':'scb-tools'}>
    {labels.map((s,i)=><button type="button" key={s} aria-pressed={i===value} onClick={()=>on(i)}>{s}</button>)}
  </div>
}

function Scale({label,value,unit,min,max,step=1,set}:{
  label:string,value:number,unit:string,min:number,max:number,step?:number,set:(n:number)=>void,
}){
  return <label className="scb-slider"><span>{label}</span><b>{value} {unit}</b>
    <input type="range" aria-label={label} aria-valuetext={value+' '+unit}
      min={min} max={max} step={step} value={value} onChange={e=>set(e.currentTarget.valueAsNumber)}/>
  </label>
}

function Pair({left,right}:{left:[string,string],right:[string,string]}){
  return <div className="scb-pair">
    {[left,right].map(([a,b],i)=><div key={i} data-other={i===1} className="scb-values"><span>{a}</span><b>{b}</b></div>)}
  </div>
}

function Legend({items}:{items:[string,string][]}){
  return <div className="scb-legend">{items.map(([label,color])=>
    <span key={label}><i aria-hidden style={{background:color}}/>{label}</span>)}</div>
}

function lengthText(mm:number){
  return Math.floor(mm/10)+' 厘米'+(mm%10?' '+mm%10+' 毫米':'')
}

function BrokenRuler(){
  const [left,move]=useState(27)
  const [pen,swap]=useState(0)
  const [unit,label]=useState(0)
  const [hold,pin]=useState<number|null>(null)
  const size=[37,54,29][pen],right=left+size
  const x=(v:number)=>17+3*(v-10)
  const tick=(v:number)=>unit?v+' 毫米':lengthText(v)
  const delta=hold===null?0:left-hold
  return <Bench title="没有零刻度，铅笔还能量准吗？"
    task="把铅笔放在断尺上，先记住一个位置，再左右平移。留意哪两个读数一起变了。"
    result={right+'－'+left+'＝'+size+' 毫米，合 '+lengthText(size)}
    why={delta?'铅笔向'+(delta>0?'右':'左')+'移了 '+Math.abs(delta)+' 毫米。两端读数一起'+(delta>0?'增加':'减少')+'，中间跨过的小格数没变。':
      '看相邻两条长线。它们相距 1 厘米，中间隔着 10 小格。每小格是 1 毫米。笔尖的读数里还包括笔尾以前的那一段。'}>
    <div className="scb-grid">
      <div className="scb-stack">
        <svg viewBox="0 0 308 172" role="img" className="scb-drawing"
          aria-label={'刻度尺数字单位是'+(unit?'毫米':'厘米')+'。铅笔尾端 '+tick(left)+'，尖端 '+tick(right)+'。'}>
          <rect width="308" height="172" fill="#e5eff9"/>
          {hold!==null&&<path d={'M'+x(hold)+' 31V19h'+size*3+'v12'} stroke="#5e7493" strokeWidth="2.6" strokeDasharray="4 4" fill="none"/>}
          <g transform={'translate('+x(left)+' 44)'}>
            <rect x="0" y="0" width={size*3-18} height="21" fill={['#ecaf2e','#199386','#516bc6'][pen]}/>
            <path d={'M10 6H'+(size*3-19)} stroke="#fff" strokeOpacity=".6" strokeWidth="5"/>
            <rect width="12" height="21" fill="#dd7073"/><rect x="12" width="7" height="21" fill="#7690a7"/>
            <path d={'M'+(size*3-18)+' 0l18 10.5-18 10.5Z'} fill="#e3ba81"/>
            <path d={'M'+(size*3-6)+' 7l6 3.5-6 3.5Z'} fill={ink}/>
          </g>
          <path d="M7 77H301V141H7L13 129L4 118L11 106L5 95L12 84Z" fill="#fff2d0" stroke="#c19a54" strokeWidth="1.5"/>
          {seq(91).map(i=><path key={i} d={'M'+(17+3*i)+' 77v'+(i%10===0?29:i%5===0?21:11)}
            stroke="#694d2f" strokeWidth={i%5===0?1.5:1}/>)}
          {seq(10).map(i=><text key={i} x={17+30*i} y="126" fill={ink} textAnchor="middle" fontSize="16" fontWeight="600">
            {(i+1)*(unit?10:1)}</text>)}
          {[left,right].map((v,i)=><g key={i}>
            <path d={'M'+x(v)+' 66V99'} stroke={i?'#a84910':blue} strokeWidth="2.5"/>
            <path d={'M'+(x(v)-5)+' 68h10l-5 8Z'} fill={i?'#a84910':blue}/>
          </g>)}
          <text x="154" y="162" textAnchor="middle" fill={ink} fontSize="16">尺面数字单位为{unit?'毫米':'厘米'}</text>
        </svg>
        <Pair left={['笔尾',tick(left)]} right={['笔尖',tick(right)]}/>
      </div>
      <div className="scb-stack">
        <Scale label="平移到笔尾读数" min={10} max={40} value={left} set={move} unit="毫米"/>
        <Switches name="刻度尺数字单位" labels={['标厘米','标毫米']} value={unit} on={label}/>
        <div className="scb-row">
          <button type="button" onClick={()=>pin(left)}>留个记号</button>
          <button type="button" onClick={()=>{swap((pen+1)%3);pin(null)}}><Repeat2 size={16} aria-hidden/>换支笔</button>
        </div>
        {hold!==null&&<p className="scb-chip">虚线处原来量到 {hold+size}－{hold}＝{size} 毫米。</p>}
      </div>
    </div>
  </Bench>
}

type Lane={height:number,cloth:boolean}

// 纸面记录以同一辆小车的三次读数为一组。三次偏差之和为零。
function distances(lane:Lane,index:number){
  return (index?[0,1,-1]:[1,-1,0]).map(error=>lane.height*(lane.cloth?3:6)+error)
}

function FairTrack(){
  const [lanes,update]=useState<Lane[]>([{height:4,cloth:false},{height:8,cloth:true}])
  const [runs,record]=useState(1)
  const [a,b]=lanes
  const changedHeight=a.height!==b.height,changedCloth=a.cloth!==b.cloth
  const traces=lanes.map((lane,i)=>distances(lane,i).slice(0,runs))
  const onlyOne=changedHeight!==changedCloth
  const long=Math.min(...traces[0])>Math.max(...traces[1])?'甲':'乙'
  function switchLane(i:number,height:boolean){
    update(lanes.map((v,j)=>j!==i?v:height?{...v,height:v.height===8?4:v.height+2}:{...v,cloth:!v.cloth}))
    record(1)
  }
  const title=changedHeight&&changedCloth?'高度和路面都变了':!onlyOne?'两组条件一样':changedHeight?'只改了斜板高度':'只换了水平路面'
  const cause=changedHeight&&changedCloth?'甲乙两项都不同。先把两个高度调成一样，只比较路面。即使两车停得很近，也不能说路面没有影响。':
    !onlyOne?'同样条件下的读数也可能略有差别。要比路面，保持高度不动，只给乙换路面。':
    runs<3?'现在只变了一项。再记几轮，看看较远的是否一直是同一组。':
    '三轮中'+long+'组每次都滑得更远。在这组记录里，'+(changedHeight?'两段路面相同，从较高的板顶松手滑得更远。':'斜板一样高，小车在纸板上比在毛巾上滑得远。')
  return <Bench title="小车滑得远，能归功于路面吗？"
    task="点高度或路面换条件。同一辆车分两组从板顶松手，不推车。换条件后从第一轮重新记录。"
    result={title} why={cause} wait={!onlyOne||runs<3}>
    {lanes.map(({height,cloth},i)=>{
      const name=i?'乙':'甲',trace=traces[i],dist=trace[runs-1]
      const start=78-4*Math.sqrt(16**2-height**2)
      const mat=cloth?'毛巾':'纸板'
      return <div className="scb-lane" key={i}>
        <svg viewBox="0 0 304 106" role="img" className="scb-drawing"
          aria-label={name+'组，高 '+height+' 厘米，'+mat+'，本轮滑行 '+dist+' 厘米。'}>
          <rect width="304" height="106" fill="#e9f3ff"/>
          <path d={'M'+start+' '+(62-height*4)+'L78 62H'+start+'Z'} fill="#92b1d4" stroke="#4d729e" strokeWidth="2"/>
          <rect x="78" y="62" width="220" height="12" rx="2" fill={cloth?'#4b9489':'#dba666'}/>
          {cloth&&seq(30).map(j=><path d={'M'+(78+7.2*j)+' 64q3 -5 6 0'} key={j} fill="none" stroke="#387b76" strokeWidth="2"/>)}
          <path d={'M78 55H'+(78+dist*4)} stroke="#406498" strokeDasharray="5 3" strokeWidth="2"/>
          {[0,10,20,30,40,50].map(v=><g key={v}>
            <path d={'M'+(78+4*v)+' 74v6'} stroke={ink} strokeWidth="1.5"/>
            <text x={78+v*4} y="97" textAnchor="middle" fontSize="15" fill={ink}>{v}</text>
          </g>)}
          <text x="33" y="97" textAnchor="middle" fontSize="15" fill={ink}>厘米</text>
          {trace.map((v,j)=><circle key={j} cx={78+v*4} cy={10+8*j} r="3.6" fill={blue}/>)}
          <g transform={'translate('+(78+4*dist)+' 48)'}>
            <rect x="-15" y="-5" width="30" height="12" rx="4" fill="#c04d26"/>
            <path d="M-9 -5L-4 -13H5L11 -5Z" fill="#ffc870" stroke="#a94a23" strokeWidth="1.8"/>
            {[-9,9].map(x=><circle key={x} cx={x} cy="9" r="5" fill={ink}/>)}
          </g>
          <text x="91" y="24" fontSize="17" fontWeight="700" fill={ink}>{name}</text>
        </svg>
        <div className="scb-ctrl">
          <button type="button" onClick={()=>switchLane(i,true)} aria-label={name+'组换高度，现为 '+height+' 厘米'}>
            <Repeat2 size={15} aria-hidden/>{height} 厘米高</button>
          <button type="button" onClick={()=>switchLane(i,false)} aria-label={name+'组换路面，现为'+mat}>
            <Repeat2 size={15} aria-hidden/>{mat}</button>
        </div>
        <div className="scb-line"><span>{name} 滑行</span><b>{trace.join('、')} 厘米</b></div>
      </div>
    })}
    <button type="button" className="scb-main" disabled={runs===3} onClick={()=>record(runs+1)}>
      {runs===3?'三轮已记完，换个条件再比':'两组各记第 '+(runs+1)+' 轮'}<ChevronRight size={18} aria-hidden/>
    </button>
    <p className="scb-small">从斜板末端的 0 开始量，车身中心对准停点。蓝点是各轮记录。这套图上的距离是假设数据。</p>
  </Bench>
}

type Water={ice:number,air:number,wall:number}
const waterStart:Water={ice:4,air:2,wall:0}
function nextWater(s:Water,event:number):Water{
  const n=Math.min(2,8-s.air-s.wall)
  const caught=Math.min(2,s.air)
  if(event===0)return {...s,air:s.air+n}
  if(event===1)return {...s,air:s.air-caught,wall:s.wall+caught}
  if(event===2)return {...s,wall:0}
  return {...s,ice:Math.max(0,s.ice-1)}
}

function Bottle(){
  const [water,set]=useState(waterStart)
  const [event,mark]=useState(-1)
  const {ice,air,wall}=water
  const tray=8-air-wall
  const events=['盘面蒸发','冷壁凝结','水珠滴回','瓶内融冰']
  const ready=[tray,air,wall,ice]
  const reason=[
    '盘里少的水变成了气态，跑到空气里。水蒸气本身看不见，图上用虚圈追踪它。',
    '瓶壁外的水珠增加，空气中的水蒸气减少。瓶里的份数没变，水珠来自外面。',
    '滑回盘子的水仍是液态。它换了位置，这一步没有换状态。',
    '瓶内的冰变成液态水。瓶内总份数没变，瓶外也没有因此多出一颗水珠。',
  ]
  function advance(i:number){
    set(nextWater(water,i))
    mark(i)
  }
  return <Bench title="瓶外的水珠从哪儿来？"
    task="图里只追踪 12 份水。密封瓶里有 4 份，外面有 8 份。让它们换位置或换状态，查查有没有水穿过瓶壁。"
    result={event<0?'试试让冷瓶外面出现水珠':events[event]+'后，瓶内仍有 4 份水'}
    why={event<0?'先找空气里的两个虚圈。点“冷壁凝结”，再对照瓶里的冰。':reason[event]}>
    <div className="scb-grid">
      <div className="scb-stack">
        <svg viewBox="0 0 304 232" role="img" className="scb-drawing"
          aria-label={'密封瓶内冰 '+ice+' 份、水 '+(4-ice)+' 份，瓶外盘中水 '+tray+' 份、水蒸气 '+air+' 份、瓶壁水珠 '+wall+' 份。'}>
          <rect width="304" height="232" fill="#e7f3ff"/>
          <rect x="37" y="20" width="86" height="19" rx="5" fill="#275da3"/>
          <path d="M44 39V53L23 77V164Q23 176 36 176H124Q137 176 137 164V77L116 53V39Z" fill="#fff" stroke="#387aa9" strokeWidth="3"/>
          <text x="80" y="67" textAnchor="middle" fontSize="16" fill={ink}>瓶内</text>
          {seq(4).map(i=>{
            const x=53+i%2*53,y=96+41*Math.floor(i/2)
            return i<ice?<g key={i}>
              <rect x={x-15} y={y-15} width="30" height="30" rx="5" fill="#addef2" stroke={blue} strokeWidth="2"/>
              <path d={'M'+(x-9)+' '+(y-1)+'v-7h10'} stroke="white" strokeWidth="4" fill="none" strokeLinecap="round"/>
            </g>:<circle key={i} cx={x} cy={y} r="12" fill={blue}/>
          })}
          <text x="231" y="28" fontSize="16" fill={ink} textAnchor="middle">空气中</text>
          {seq(air).map(i=><circle key={i} cx={197+i%3*36} cy={56+43*Math.floor(i/3)} r="10.5"
            fill="none" stroke={teal} strokeWidth="2.8" strokeDasharray="5 3"/>)}
          {seq(wall).map(i=><path key={i} transform={'translate('+(148+i%2*16)+' '+(76+28*Math.floor(i/2))+')'}
            d="M0 -10Q-13 7 0 9Q13 7 0 -10" fill={teal}/>)}
          <path d="M14 190L25 221H279L290 190" fill="#cfdfeb" stroke="#54708c" strokeWidth="3"/>
          {seq(tray).map(i=><circle key={i} cx={41+32*i} cy="205" r="10" fill={teal}/>)}
        </svg>
        <Legend items={[[ '瓶里的水',blue],['瓶外的水',teal]]}/>
      </div>
      <div className="scb-stack">
        <div className="scb-pair">
          {events.map((v,i)=><button key={v} type="button" onClick={()=>advance(i)} disabled={!ready[i]}>
            {i===0?<ArrowUp size={15} aria-hidden/>:i===2?<ArrowDown size={15} aria-hidden/>:null}{v}
          </button>)}
        </div>
        <div className="scb-chip">瓶内有 {ice} 份冰和 {4-ice} 份液态水。</div>
        <div className="scb-line"><span>盘中液态水</span><b>{tray} 份</b></div>
        <div className="scb-line"><span>空气中的水蒸气</span><b>{air} 份</b></div>
        <div className="scb-line"><span>瓶壁外的小水珠</span><b>{wall} 份</b></div>
        <div className="scb-line"><span>瓶外合计</span><b>{tray}＋{air}＋{wall}＝8</b></div>
      </div>
    </div>
    <p className="scb-small">方块代表冰，实心点和水滴代表液态水，虚圈代表水蒸气。假设这段时间瓶壁一直够冷，图中每次变化的份数只用来记账。</p>
  </Bench>
}

function SugarCup(){
  const [sugar,weigh]=useState(15)
  const [parts,put]=useState([true,false,false,false,false])
  const [show,reveal]=useState(true)
  const piece=sugar/5,n=parts.filter(Boolean).length
  const selected=n*piece,remaining=sugar-selected
  function shift(i:number){put(parts.map((v,k)=>k===i?!v:v))}
  return <Bench title="从上面分一份，从下面分一份，糖一样多吗？"
    task="把 100 克混匀的糖水画成五份。点一格，把这份标给乙杯。再点一次，送回甲杯。"
    result={'糖还在两杯里，'+remaining+'＋'+selected+'＝'+sugar+' 克'}
    why={n===0||n===5?'糖水现在都属于一只杯子。挑上面或下面的任意一份换杯，观察糖跟着哪一份走。':
      '每份一样重，里面都有 '+piece+' 克糖。先给乙杯选一格，再把它换成另一格。只要份数相同，乙杯里的糖就一样多。'}>
    <Scale label="配成 100 克糖水所用的糖" min={5} max={25} step={5} unit="克" value={sugar} set={weigh}/>
    <div className="scb-grid">
      <div className="scb-stack">
        <div className="scb-samples" role="group" aria-label="原杯从上到下的五份等重糖水">
          {parts.map((inB,i)=><button className="scb-portion" key={i} type="button" aria-pressed={inB} onClick={()=>shift(i)}
            aria-label={'从上第 '+(i+1)+' 份，20 克，当前归'+(inB?'乙':'甲')+'杯，含糖 '+piece+' 克'}>
            <b>{inB?'乙杯':'甲杯'}</b>
            <span aria-hidden>{show?seq(piece).map(j=><i key={j}/>):'已溶解'}</span>
            <span>20 克</span>
          </button>)}
        </div>
        <button type="button" aria-pressed={show} onClick={()=>reveal(!show)}>{show?'隐藏糖的标记':'显示糖的标记'}</button>
      </div>
      <div className="scb-stack">
        <p className="scb-chip">{100-sugar} 克水＋{sugar} 克糖＝100 克糖水。没有洒出，也没有水蒸发。</p>
        <p className="scb-small">每格有 100÷5＝20 克糖水。每个小方块代表 1 克糖，帮助记账。溶解后看不到这样的方块。</p>
        <div className="scb-line"><span>每份含糖</span><b>{sugar}÷5＝{piece} 克</b></div>
        <Pair left={['甲 '+(5-n)*20+' 克糖水','糖 '+remaining+' 克']} right={['乙 '+n*20+' 克糖水','糖 '+selected+' 克']}/>
      </div>
    </div>
  </Bench>
}

const particles=[
  {name:'小石子',width:18,color:'#665e54'},
  {name:'粗沙',width:10,color:'#a6652c'},
  {name:'细沙',width:6,color:'#d78d2c'},
  {name:'溶解的糖',width:2,color:'#8952bd'},
]
const meshes=[14,8,4]
function particleNames(min:number,max:number){
  return particles.filter(p=>p.width>min&&p.width<max).map(p=>p.name).join('、')
}

function Sieve(){
  const [mesh,select]=useState(0)
  const [limit,keep]=useState(20)
  const [source,trace]=useState<number|null>(null)
  const gap=meshes[mesh],used=source!==null
  const before=source??limit
  const left=particleNames(limit,20),caught=particleNames(gap,before)
  const below=particleNames(0,limit)
  function pour(){
    trace(limit)
    keep(Math.min(limit,gap))
  }
  return <Bench title="换一张网，什么能到下杯？"
    task="先比较图上的颗粒和孔，再点“过网”。下一次只把下杯里的东西送过网，看看糖能不能被拦住。"
    result={used?(caught?'这次拦住了'+caught:'这次没有再拦住东西'):'看一看，哪些颗粒比孔宽？'}
    why={used?(caught?'比孔宽的固体留在网上。溶解的糖很细，会随水穿过这三种网。':
      '杯里剩的颗粒都比这个孔细。换同样大小的孔再滤一遍，已经溶解的糖仍会通过。'):
      '图里的数字只用来比宽窄。每一列代表一种东西，横线中间的缺口就是选中的网孔。'}>
    <Switches name="网孔大小" labels={['粗网 14','细网 8','滤纸 4']} value={mesh} on={v=>{select(v);trace(null)}}/>
    <div className="scb-grid">
      <div className="scb-stack">
        <svg viewBox="0 0 312 212" role="img" className="scb-drawing"
          aria-label={'孔宽 '+gap+'。'+(used?'本次拦下'+(caught||'零种颗粒')+'，下杯还有'+below+'和水。':'准备过滤'+particleNames(0,before)+'和水。')}>
          <rect width="312" height="212" fill="#edf4fa"/>
          <path d="M12 133H300L290 198H22Z" fill="#c3e6fa"/>
          <path d="M8 107L22 198H290L304 107" stroke="#5081a4" fill="none" strokeWidth="3"/>
          {particles.map((p,i)=>{
            const center=39+i*78,span=gap*1.8
            const present=p.width<before
            const cy=!used?68:p.width>gap?100-p.width*.9:151
            return <g key={p.name}>
              <text x={center} y="23" fill={ink} fontWeight="650" fontSize="15" textAnchor="middle">{p.name}</text>
              <text x={center} y="44" fill={present?ink:'#667b8e'} fontSize="16" textAnchor="middle">{present?p.width:'已拦下'}</text>
              <path d={'M'+(center-39)+' 104h'+(39-span/2)+'m'+span+' 0h'+(39-span/2)} stroke="#5c6277" strokeWidth="8"/>
              {present&&<circle cx={center} cy={cy} r={p.width*.9} fill={p.color} stroke={p.color} strokeWidth=".6"/>}
              {present&&p.width===2&&[-1,1].map(k=><circle key={k} cx={center+8*k} cy={cy+8} r="1.8" fill={p.color}/>)}
              {present&&used&&p.width<gap&&<path d={'M'+center+' 114v17m-5 -5l5 5 5-5'} stroke={blue} fill="none" strokeWidth="2.5"/>}
            </g>
          })}
          <text x="156" y="187" fill={ink} fontSize="16" textAnchor="middle">{used?'下杯里的滤液':'准备过网'}</text>
        </svg>
        <button type="button" className="scb-main" onClick={pour}><ArrowDown size={17} aria-hidden/>{limit===20?'过网':'下杯再过网'}</button>
      </div>
      <div className="scb-stack">
        <div className="scb-line"><span>选中的孔宽</span><b>{gap}</b></div>
        <div className="scb-chip">{left?'历次共拦住了'+left:'还没有拦下任何固体'}。</div>
        <div className="scb-chip">{limit===20?'原杯':'下杯'}有水、{below}。</div>
        <p className="scb-small">紫点表示已经溶解的糖。图上宽度是假设数值，水可以通过所有孔。过滤后看起来清澈，不能据此判断能否饮用。</p>
      </div>
    </div>
  </Bench>
}

function rebound(choice:number,n:number){
  const height=64*[.5,.75,1][choice]**n
  const sound=choice===2?0:n
  return {height,sound,warm:64-height-sound}
}

function BallAccount(){
  const [choice,choose]=useState(0)
  const [n,move]=useState(2)
  const {height,sound,warm}=rebound(choice,n)
  const previous=rebound(choice,Math.max(0,n-1)).height,loss=previous-height
  const names=['松手','一跳','二跳','三跳']
  return <Bench title="球越弹越低，能量少了吗？"
    task="选每次能弹回上一回高度的几分之几，再点图下的时刻。每次都在最高处查账。"
    result={height+'＋'+warm+'＋'+sound+'＝64 份能量'}
    why={n===0?'刚松手时，64 份都记在高度这一栏。选后面的最高点，再看另外两栏。':
      choice===2?'这是没有损失的理想对照。每次都回到起点一样高，不能用它代替真实的球。':
      '这次从 '+previous+' 份变到 '+height+' 份。少的 '+loss+' 份里，有 '+(loss-1)+' 份增加了球和地面的内能，1 份随声音传走。三栏合计时，要把前面每一跳也算上。'}>
    <Switches name="反弹回原高度的比例" labels={['一半','四分之三','一样高']} value={choice} on={choose}/>
    <div className="scb-grid">
      <div className="scb-stack">
        <svg viewBox="0 0 304 205" role="img" className="scb-drawing"
          aria-label={'从松手到第三跳，各最高点按高度记的能量依次为 '+seq(4).map(i=>rebound(choice,i).height).join('、')+' 份。'}>
          <rect width="304" height="205" fill="#e7f2fd"/>
          <rect x={n*76+2} width="72" height="205" rx="12" fill="#ccdfef"/>
          {[0,16,32,48,64].map(h=><path key={h} d={'M8 '+(183-h*2)+'H296'} stroke="#aac5de" strokeDasharray="4 4"/>)}
          {seq(4).map(i=>{
            const v=rebound(choice,i).height,x=38+76*i,y=183-2*v
            return <g key={i}>
              <path d={'M'+x+' 183V'+y} stroke={n===i?blue:'#7f9db8'} strokeWidth="4"/>
              <circle cx={x} cy={y-12} r="12" fill={n===i?'#c96719':'#efaa5c'} stroke="#99541e" strokeWidth="1.7"/>
              <path d={'M'+(x-11)+' '+(y-13)+'q11 5 22 0m-12 -10q-6 12 0 22'} fill="none" stroke="#814720" strokeWidth="1.6"/>
              <text x={x} y={y-31} fill={ink} fontSize="17" fontWeight="700" textAnchor="middle">{v} 份</text>
            </g>
          })}
          <rect y="183" width="304" height="22" fill="#ac875b"/>
          <path d="M0 184H304" stroke="#835d36" strokeWidth="3"/>
        </svg>
        <div className="scb-trace" role="group" aria-label="在哪个最高点查账">
          {names.map((name,i)=><button key={i} type="button" aria-pressed={n===i} onClick={()=>move(i)}>{name}</button>)}
        </div>
      </div>
      <div className="scb-stack">
        <div className="scb-line"><span>查到{names[n]}时</span><b>共 64 份</b></div>
        <div className="scb-meter" aria-hidden>
          {[height,warm,sound].map((v,i)=><i key={i} style={{width:100*v/64+'%',background:[blue,orange,teal][i]}}/>)}
        </div>
        <Legend items={[[ '高度 '+height,blue],['内能增加 '+warm,orange],['声音 '+sound,teal]]}/>
        <p className="scb-chip">同一只球，最高点离地的高度减半，和高度有关的能量也减半。只盯着高度，会少记 {64-height} 份。</p>
        <p className="scb-small">图上假设每次弹低时，声音带走 1 份，其余差额转成内能。忽略空气阻力，数字只供查账。</p>
      </div>
    </div>
  </Bench>
}

function Piece({square,x}:{square:boolean,x:number}){
  return square?<rect x={x-9} y="-9" width="18" height="18" rx="2" fill="#df8f30" stroke="#895020" strokeWidth="1.6"/>:
    <circle cx={x} cy="0" r="9.5" fill="#4484cb" stroke="#1a4987" strokeWidth="1.6"/>
}

// 同一种圆方小组，左右颠倒后仍只算一种。
function pairKind(index:number,partner:boolean){
  return Number(index>=2)+Number(partner)
}

function Evidence(){
  const [right,pair]=useState([false,false,true,true])
  const [pending,pick]=useState<number|null>(null)
  const [up,rise]=useState(1)
  const [ever,remember]=useState(false)
  const [detail,write]=useState('先让气泡增多。比较上下两处的小组，数数每一种有几组。')
  const kinds=right.map((p,i)=>pairKind(i,p))
  const counts=seq(3).map(j=>kinds.filter(k=>k===j).length)
  const labels=['圆圆','圆方','方方']
  function exchange(i:number){
    if(pending===null){
      pick(i)
      write('选中了第 '+(i+1)+' 组。再选另一组，交换右边的小片。再点自己可以取消。')
      return
    }
    pick(null)
    if(i===pending){write('这次没有交换。试试各选一组圆圆和方方。');return}
    const next=right.slice()
    next[pending]=right[i]
    next[i]=right[pending]
    pair(next)
    const mixed=next.some((p,j)=>pairKind(j,p)===1)
    if(mixed)remember(true)
    write(right[i]===right[pending]?'换出去和换进来的小片形状相同，连成的小组没有变。':
      mixed?'圆片和方片总数各是 4 片。现在有开头清单上没有的圆方组，说明出现了新的组合。':
        '现在的清单又和开头一样了。只看头尾两张图，会漏掉中间出现过的圆方组。')
  }
  return <Bench title="冒了泡，物质的清单就变了吗？"
    task="两片连成一组，代表一种物质的粒子。先移动小组，再点两个组号互换右边的小片。圆方和方圆算同一种。"
    result={counts[1]>0?'出现了新种类，圆方有 '+counts[1]+' 组':ever?'头尾清单相同，中间有过变化':'现在只见原来的两种粒子'}
    why={detail} wait={pending!==null}>
    <div className="scb-grid">
      <div className="scb-stack">
        <svg viewBox="0 0 304 170" role="img" className="scb-drawing"
          aria-label={kinds.map((kind,i)=>'第 '+(i+1)+' 组为'+labels[kind]+(i<up?'，在气泡中':'，在液体中')).join('。')}>
          <rect width="304" height="170" fill="#e9f4fc"/>
          <path d="M0 84Q38 76 76 84T152 84T228 84T304 84V170H0Z" fill="#b9dfef"/>
          {right.map((p,i)=><g key={i} transform={'translate('+(38+76*i)+' '+(i<up?41:124)+')'}>
            {i<up&&<circle r="31" fill="#fff" stroke="#84bad3" strokeWidth="2.5"/>}
            {pending===i&&<rect x="-30" y="-21" width="60" height="42" rx="8" fill="none" stroke={blue} strokeWidth="3" strokeDasharray="5 3"/>}
            <path d="M-13 0H13" stroke={ink} strokeWidth="4"/>
            <Piece square={i>=2} x={-13}/><Piece square={p} x={13}/>
          </g>)}
        </svg>
        <div className="scb-trace" role="group" aria-label="选两组交换右边的小片">
          {kinds.map((k,i)=><button key={i} type="button" aria-pressed={pending===i} onClick={()=>exchange(i)}>
            <span>{i+1} 组</span><b>{labels[k]}</b>
          </button>)}
        </div>
      </div>
      <div className="scb-stack">
        <Scale label="移到气泡里的组数" min={0} max={4} value={up} unit="组" set={v=>{
          rise(v)
          pick(null)
          write('位置变了，每两片还是照原来的方式相连。单凭气泡多少，不能判断有没有新物质。')
        }}/>
        <table className="scb-book" aria-label="不同种类的粒子组数">
          <thead><tr><th scope="col">组数</th>{labels.map(v=><th scope="col" key={v}>{v}</th>)}</tr></thead>
          <tbody>
            <tr><th scope="row">开头</th><td>2</td><td>0</td><td>2</td></tr>
            <tr><th scope="row">现在</th>{counts.map((c,i)=><td key={i} data-new={i===1&&c>0}>{c}</td>)}</tr>
          </tbody>
        </table>
        <p className="scb-small">这是纸片模型，没有外来小片。真实物质要靠检测确认。原先溶在水里的气体跑出来，也会冒泡。</p>
      </div>
    </div>
  </Bench>
}

export const activities={
  'physics-measure':BrokenRuler,
  'physics-fair-test':FairTrack,
  'physics-phase':Bottle,
  'chemistry-solution':SugarCup,
  'chemistry-filter':Sieve,
  'physics-energy':BallAccount,
  'chemistry-change':Evidence,
}
