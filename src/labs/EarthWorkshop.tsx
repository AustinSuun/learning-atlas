import {useId, useState, type ReactNode} from 'react'
import {BusFront, House, Library, RotateCcw, RotateCw, School, Trees} from 'lucide-react'
import './earthWorkshop.css'

const range=(n:number)=>Array.from({length:n},(_,i)=>i)
const rad=(degrees:number)=>degrees*Math.PI/180
const round=(n:number)=>Math.round(n*10)/10
type Reading=[caption:string,amount:string]

function Experiment({title,task,children,result,readings}:{
  title:string,task:string,children:ReactNode,result:ReactNode,readings:Reading[]
}){
  return <div className="ew-lab">
    <strong className="ew-title">{title}</strong>
    <p className="ew-task">{task}</p>
    {children}
    <div className="ew-results" role="status" aria-atomic="true">
      <div className="ew-stats">{readings.map(([caption,amount])=>
        <div key={caption}><span>{caption}</span><b>{amount}</b></div>)}</div>
      <p>{result}</p>
    </div>
  </div>
}

function Picture({label,children,height=206,night=false}:{
  label:string,children:ReactNode,height?:number,night?:boolean
}){
  return <div className={night?'ew-frame ew-night':'ew-frame'}>
    <svg role="img" aria-label={label} viewBox={'0 0 360 '+height} className="ew-picture">
      {night&&range(38).map(i=><circle key={i} cx={4+(i*199)%351} cy={5+(i*83)%(height-10)}
        r={i%5===0?1.6:.8} fill="#d1e2ff" opacity={i%3===1?.65:.36}/>)}
      {children}
    </svg>
  </div>
}

function Adjust({label,value,min,max,step=1,read,change}:{
  label:string,value:number,min:number,max:number,step?:number,read:string,change:(v:number)=>void
}){
  return <label className="ew-range">
    <span>{label}</span><strong>{read}</strong>
    <input type="range" min={min} max={max} step={step} value={value} aria-label={label}
      aria-valuetext={read} onChange={e=>change(e.currentTarget.valueAsNumber)}/>
  </label>
}

function Options({label,items,current,choose}:{
  label:string,items:string[],current:number,choose:(i:number)=>void
}){
  return <div className="ew-choices" role="group" aria-label={label}>
    {items.map((item,i)=><button key={item} type="button" aria-pressed={i===current} onClick={()=>choose(i)}>{item}</button>)}
  </div>
}

function Sunshine({x,y,r=19}:{x:number,y:number,r?:number}){
  return <g transform={'translate('+x+' '+y+') scale('+r/20+')'}>
    <circle r="27" fill="#ffce62" opacity=".16"/>
    {range(12).map(i=><path key={i} d="M0 -23V-29" transform={'rotate('+i*30+')'} stroke="#f7a632" strokeWidth="3.4" strokeLinecap="round"/>)}
    <circle r="19" fill="#ffce5a" stroke="#f7a632" strokeWidth="1.8"/>
    <path d="M-13 -3Q-10 -13 0 -13" stroke="#fff0af" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
  </g>
}

function Arrow({x,y,angle,length,color='#365884',thickness=3}:{
  x:number,y:number,angle:number,length:number,color?:string,thickness?:number
}){
  return <g transform={'translate('+x+' '+y+') rotate('+angle+')'} stroke={color} strokeWidth={thickness} strokeLinecap="round" fill="none">
    <path d={'M0 0H'+length+'m-7 -5 7 5-7 5'}/>
  </g>
}

const places=['书店','公园','车站','我家']
const placesIcons=[Library,Trees,BusFront,House]
const directions=['北','东','南','西']
const screenEdges=['上','右','下','左']

function StreetMap(){
  const [turn,setTurn]=useState(0)
  const [goal,setGoal]=useState(1)
  const edge=(goal+turn)%4
  const north=rad(turn*90)
  const clip=useId()
  return <Experiment title="图转了，方向呢？" task={'从学校出发。把地图转到'+places[goal]+'在画面正上方，看指北针跟着转到哪边。'}
    readings={[[places[goal]+'在学校','正'+directions[goal]+'方'],['画面里的北','朝'+screenEdges[turn]]]}
    result={<>{edge===0?'对齐了！':'目的地现在在画面'+screenEdges[edge]+'方。'}从北开始，顺时针依次是北、东、南、西。换个目的地再转一次。</>}>
    <Picture label={'指北针朝'+screenEdges[turn]+'，'+places[goal]+'在学校的正'+directions[goal]+'方'} height={226}>
      <defs><clipPath id={clip}><rect x="-104" y="-104" width="208" height="208" rx="24"/></clipPath></defs>
      <g transform={'translate(180 113) rotate('+turn*90+')'} clipPath={'url(#'+clip+')'}>
        <rect x="-104" y="-104" width="208" height="208" fill="#dbeee1"/>
        <path d="M-115 88Q-75 60-89 5T-18-112" fill="none" stroke="#8ccdef" strokeWidth="17"/>
        <path d="M-102 -61H100M-102 62H103M-57 -110V110M58 -110V110" fill="none" stroke="#fffefa" strokeWidth="9"/>
        <path d="M-111 0H111M0 -113V113" fill="none" stroke="#fdfbf2" strokeWidth="24"/>
        {[[24,-90],[72,-90],[24,30],[-47,25],[-47,-47],[70,37],[-94,78],[27,73]].map(([x,y],i)=>
          <rect key={i} x={x} y={y} width="20" height="15" rx="3" fill={i%2?'#ecb68d':'#afcad1'} stroke="white" strokeWidth="2"/>)}
        <path d="M-95 -26Q-110 -55 -75 -68M35 -40Q45 -39 40 -27" stroke="#82c695" strokeWidth="11" fill="none" strokeLinecap="round"/>
      </g>
      <g transform="translate(40 46)">
        <circle r="23" fill="white" stroke="#b6ccdf" strokeWidth="2"/>
        <path d="M0 -20L7 5L0 1L-7 5Z" transform={'rotate('+turn*90+')'} fill="#c75535"/>
        <path d="M0 16L5 5L0 2L-5 5Z" transform={'rotate('+turn*90+')'} fill="#52729b"/>
        <text x={29*Math.sin(north)} y={6-29*Math.cos(north)} fill="#92331d" fontSize="17" fontWeight="700" textAnchor="middle">北</text>
      </g>
      <g transform={'translate(180 113) rotate('+edge*90+')'}>
        <path d="M0 -18V-51" stroke="#294cc4" strokeWidth="4" strokeDasharray="6 4" fill="none"/>
        <path d="M-6 -49L0 -57L6 -49" fill="none" stroke="#294cc4" strokeWidth="3"/>
      </g>
      {[...placesIcons,School].map((Icon,i)=>{
        const theta=rad((i+turn)*90)
        const x=180+(i===4?0:74*Math.sin(theta))
        const y=113-(i===4?0:74*Math.cos(theta))
        const active=i===goal
        return <g key={i} transform={'translate('+x+' '+y+')'}>
          <circle cy="-6" r="18" fill={active?'#3159be':i===4?'#ffcf70':'white'} stroke={active?'#1a3fa1':'#819ab0'} strokeWidth="1.6"/>
          <Icon x="-12" y="-18" size={24} color={active?'white':'#214561'} aria-hidden="true"/>
          <rect x="-22" y="11" width="44" height="21" rx="6" fill={active?'#274fb5':'white'}/>
          <text textAnchor="middle" y="27" fontSize="16" fontWeight="650" fill={active?'white':'#1f3c5e'}>{places[i]??'学校'}</text>
        </g>
      })}
    </Picture>
    <div className="ew-choices">
      <button type="button" onClick={()=>setTurn((turn+3)%4)}><RotateCcw size={18}/>左转地图</button>
      <button type="button" onClick={()=>setTurn((turn+1)%4)}><RotateCw size={18}/>右转地图</button>
    </div>
    <Options label="选择从学校出发的目的地" items={places} current={goal} choose={setGoal}/>
  </Experiment>
}

function dayState(hour:number){
  const h=hour%24
  return h===6?'日出':h===18?'日落':h>6&&h<18?'白天':'夜晚'
}

function SpinGlobe(){
  const [hour,setHour]=useState(9)
  const theta=rad(15*hour)
  const phase=dayState(hour)
  const other=dayState(hour+12)
  const boundary=hour%12===6
  const clock=hour%24+' 时'
  return <Experiment title="让甲地从白天转进黑夜" task="从北极上方向下看，阳光一直从左边来。拖动时间，找出甲地刚转过明暗分界的时刻。"
    readings={[['甲地',phase],['正对面的乙地',other]]}
    result={boundary?'两地一起经过明暗分界。继续往后拨一小时，看看哪一边迎来白天。':
      '球在转，亮面一直朝着太阳。甲地和乙地相隔半圈，现在一个在亮面，另一个在暗面。'}>
    <Picture night label={'春分简图，甲地当地太阳时'+clock+'，'+phase+'，对面乙地'+other}>
      <Sunshine x={43} y={103} r={26}/>
      <circle cx="225" cy="103" r="89" fill="#214375" stroke="#9abce8" strokeWidth="2"/>
      <path d="M225 14A89 89 0 0 0 225 192Z" fill="#429fdf"/>
      <g transform={'translate(225 103) rotate('+-15*hour+')'} opacity=".85">
        <path d="M32 -70Q60 -58 63 -34L50 -30 46 -10 21 -26 8 -58Z M-63 -38L-48 -53 -16 -39 -20 -16 -35 -5 -35 14 -55 29 -71 11 -63 -11Z M-18 42L0 19 43 28 57 55 25 70 2 58Z" fill="#85ce97"/>
        <circle r="37" stroke="white" strokeDasharray="4 5" fill="none" opacity=".55"/>
        {[0,45,90,135].map(angle=><path key={angle} d="M-88 0H88" transform={'rotate('+angle+')'} stroke="#f2fcff" fill="none" opacity=".32"/>)}
      </g>
      <path d="M225 14A89 89 0 0 1 225 192Z" fill="#111e46" opacity=".57"/>
      <circle cx="225" cy="103" r="69" stroke="white" opacity=".65" strokeWidth="1.5" fill="none" strokeDasharray="3 4"/>
      <path d="M225 13V193" stroke="white" strokeWidth="2.5" strokeDasharray="5 5"/>
      <circle cx="225" cy="103" r="5" fill="white"/>
      {[52,103,154].map(y=><Arrow key={y} x={y===103?88:59} y={y} angle={0} length={y===103?39:81} color="#ffdf87"/>)}
      {['甲','乙'].map((place,i)=>{
        const direction=i===0?1:-1
        return <g key={place} transform={'translate('+(225+69*direction*Math.cos(theta))+' '+(103-69*direction*Math.sin(theta))+')'}>
          <circle r="16" stroke="#153560" strokeWidth="2.3" fill={i?'white':'#ffd371'}/>
          <text y="6" fontSize="18" fontWeight="700" textAnchor="middle" fill="#172f56">{place}</text>
        </g>
      })}
    </Picture>
    <Adjust label="甲地太阳时" value={hour} min={0} max={24} read={clock} change={setHour}/>
    <div className="ew-choices">
      <button type="button" onClick={()=>setHour((hour+6)%24)}>转四分之一圈</button>
      <button type="button" onClick={()=>setHour((hour+12)%24)}>转半圈</button>
    </div>
    <small>春分的简图。两点都在赤道上，虚线圆表示转动路径。忽略大气折射。</small>
  </Experiment>
}

const moonNames=['新月','蛾眉月','上弦月','盈凸月','满月','亏凸月','下弦月','残月','新月']
function litMoon(index:number,r:number){
  const cos=Math.cos(rad(index*45))
  const w=Math.abs(cos)*r
  const limb='M0 '+(-r)+'A'+r+' '+r+' 0 0 1 0 '+r
  if(w<.001)return limb+'V'+(-r)+'Z'
  return limb+'A'+w+' '+r+' 0 0 '+(cos>0?0:1)+' 0 '+(-r)+'Z'
}

function MoonPhases(){
  const [position,setPosition]=useState(1)
  const a=rad(45*position)
  const fraction=Math.round((1-Math.cos(a))*50)
  const x=103+72*Math.cos(a),y=104-72*Math.sin(a)
  return <Experiment title="同一个月球，两种看法" task="让月球绕地球走一圈。左图从北面俯看，阳光从右边来。右图模拟从地球看月亮。"
    readings={[[moonNames[position]+'亮区','约 '+fraction+'%'],['月球受光表面','约一半']]}
    result={fraction===0?'亮面朝着太阳，主要背向地球，所以从地球这边几乎看不见亮面。':
      fraction===100?'月球转到太阳的对面，朝向地球的那一面几乎全部被照亮。':
      fraction===50?'从地球看，太阳和月球的方向呈直角。试试另一个半月，亮的会是哪边？':
      '小球总有一面朝向太阳。地球这边只能看见其中一部分，露出来的亮区就像现在这样。'}>
    <Picture night label={moonNames[position]+'，地球上看到的月面亮区约占圆盘的 '+fraction+'%，俯视图中月球右半受光'}>
      <circle cx="103" cy="104" r="72" fill="none" stroke="#85a8e1" strokeDasharray="5 4" strokeWidth="2"/>
      <path d="M103 104L175 104" stroke="#ffdc79" strokeWidth="2" strokeDasharray="3 4"/>
      <path d={'M103 104L'+x+' '+y} stroke="#edf5ff" opacity=".8" strokeWidth="2"/>
      <g transform="translate(103 104)">
        <circle r="21" fill="#244777" stroke="#9bbeec" strokeWidth="1.5"/>
        <path d="M0-21A21 21 0 0 1 0 21Z" fill="#48ace8"/>
        <path d="M3-18L13-12 9-3 16 1 6 13 4 5 -8 1 -6-11Z" fill="#7bca91"/>
        <text textAnchor="middle" y="41" fontSize="16" fill="#e8f7ff">地球</text>
      </g>
      {range(8).map(i=><circle key={i} cx={103+72*Math.cos(rad(45*i))} cy={104-72*Math.sin(rad(45*i))} r="3" fill="#b4c9eb"/>)}
      <g transform={'translate('+x+' '+y+')'}>
        <circle r="16" fill="#3d5077" stroke="#fff8d4" strokeWidth="2"/>
        <path d="M0-16A16 16 0 0 1 0 16Z" fill="#fff4c7"/>
      </g>
      {[70,104,138].map(v=><Arrow key={v} x={225} y={v} length={27} angle={180} color="#ffdb72"/>)}
      <text fontSize="16" fill="#ffdc8b" x="211" y="50" textAnchor="middle">阳光</text>
      <rect x="235" y="12" width="115" height="182" rx="19" fill="#122447" stroke="#49668f"/>
      <text x="292" y="42" textAnchor="middle" fill="#daeaff" fontSize="17">地球上看</text>
      <g transform="translate(292 105)">
        <circle r="45" fill="#304465" stroke="#7b93b4" strokeWidth="1.5"/>
        {fraction>0&&<path transform={'scale('+(position>4?-1:1)+' 1)'} d={litMoon(position,45)} fill="#ffedbd"/>}
        {[[12,-22,7],[-24,-4,11],[5,21,9],[23,8,5],[-8,-16,4],[-15,24,4]].map(([cx,cy,r],i)=>
          <circle cx={cx} cy={cy} r={r} fill="#1d2c50" opacity=".14" key={i}/>)}
      </g>
      <text x="292" y="180" textAnchor="middle" fontWeight="650" fill="#ffebbb" fontSize="19">{moonNames[position]}</text>
    </Picture>
    <Adjust label="绕行位置" value={position} min={0} max={8} read={position+' / 8 圈'} change={setPosition}/>
    <Options label="直接移到一个月相" items={['新月','上弦','满月','下弦']} current={position%8/2} choose={i=>setPosition(i*2)}/>
    <small>按北半球常见星图方向展示月面。只画方位关系，略去日食和月食。</small>
  </Experiment>
}
function RodShadow(){
  const [sun,setSun]=useState(45)
  const [height,setHeight]=useState(1.5)
  const [saved,save]=useState<{sun:number,height:number,length:number}|null>(null)
  const base=153,start=126,scale=44
  const angle=rad(sun)
  const top=base-scale*height
  const length=height/Math.tan(angle)
  const tip=start+length*scale
  const reach=Math.min(88/Math.cos(angle),(top-27)/Math.sin(angle))
  const sx=start-reach*Math.cos(angle),sy=top-reach*Math.sin(angle)
  const cm=Math.round(length*100)
  const difference=saved?cm-Math.round(saved.length*100):0
  return <Experiment title="给影子留一道记号" task="把第一条影子留下，再只改变光线角度。看影尖离杆脚更近了，还是更远了。"
    readings={[[sun+'° 时的影长',cm+' 厘米'],[saved?'留存 · '+saved.sun+'°':'留存的影长',saved?Math.round(saved.length*100)+' 厘米':'尚未标记']]}
    result={!saved?'橙线从杆顶延伸到地面，交点就是影尖。点“留下影长”存一个对照。':
      saved.height!==height?'两次杆高不同，暂时不能把影长变化都算给太阳。把杆调回 '+saved.height+' 米再比较。':
      difference?'同一根杆，太阳'+(sun>saved.sun?'升高':'降低')+'了 '+Math.abs(sun-saved.sun)+'°，影子约'+(difference>0?'变长':'变短')+' '+Math.abs(difference)+' 厘米。':
      '影尖和原来的记号重合。保持杆高不变，继续调节太阳高度。'}>
    <Picture label={'竖杆高'+height+'米，太阳高度'+sun+'度，影子从杆脚向右延伸约'+cm+'厘米'} height={218}>
      <rect width="360" height={base} fill="#e5f3ff"/>
      <path d="M0 108Q47 72 93 128T190 125Q242 70 296 100T375 116V153H0Z" fill="#c9e5dd"/>
      <path d="M0 126Q50 108 90 143Q137 100 218 133T360 125V157H0Z" fill="#a8d9b6"/>
      <path d="M0 153H360V218H0Z" fill="#faf1da"/>
      <path d={'M'+start+' '+top+'L'+tip+' '+base+'H'+start+'Z'} fill="#ffca54" fillOpacity=".24"/>
      <path d={'M'+sx+' '+sy+'L'+tip+' '+base} fill="none" stroke="#c27417" strokeWidth="2.5"/>
      <Sunshine x={sx} y={sy} r={15}/>
      <path d={'M'+start+' '+top+'V'+base} stroke="#2b526d" strokeWidth="6" strokeLinecap="round"/>
      <path d={'M'+(start-10)+' '+top+'h-7V'+base+'h7'} stroke="#315584" strokeWidth="1.8" fill="none"/>
      <text x="101" y={(top+base)/2+6} fontSize="17" textAnchor="end" fill="#163958">{height} 米</text>
      <path d="M0 153H360" stroke="#947e53" strokeWidth="2"/>
      <path d={'M126 153H'+tip} stroke="#283e76" strokeWidth="6" strokeLinecap="round"/>
      <circle cx={tip} cy={base} r="4.5" fill="#fff" stroke="#243e8b" strokeWidth="2.5"/>
      <path d="M126 178H346" stroke="#816e45" strokeWidth="1.5"/>
      {range(11).map(i=><g key={i} transform={'translate('+(start+i*scale/2)+' 178)'}>
        <path d={i%2?'M0 0V-6':'M0 0V-11'} stroke="#816e45" strokeWidth="2"/>
        {i%2===0&&<text y="22" fontSize="17" fill="#614e2e" textAnchor="middle">{i/2}</text>}
      </g>)}
      <text x="110" y="184" fontSize="17" textAnchor="end" fill="#614e2e">尺（米）</text>
      {saved&&<g>
        <path d={'M126 163H'+(start+saved.length*scale)} stroke="#ae4a37" strokeWidth="3" strokeDasharray="5 3"/>
        <path d={'M'+(start+saved.length*scale)+' 149v20'} stroke="#ae4a37" strokeWidth="3"/>
      </g>}
      <path d={'M'+tip+' 153V177'} stroke="#253f7a" strokeWidth="1.8" strokeDasharray="3 3"/>
    </Picture>
    <Adjust label="太阳高度" value={sun} change={setSun} min={25} max={85} step={5} read={sun+'°'}/>
    <div className="ew-row">
      <Options label="竖杆高度" items={['1 米','1.5 米','2 米']} current={height*2-2} choose={i=>setHeight(1+i*.5)}/>
      <button type="button" className="ew-action" onClick={()=>save({sun,height,length})}>{saved?'更新记号':'留下影长'}</button>
    </div>
    <small>读数取整到厘米。用图或地上的影子观察，切勿直视太阳。</small>
  </Experiment>
}

function CatchRain(){
  const [area,setArea]=useState(10)
  const [depth,setDepth]=useState(8)
  const [loss,setLoss]=useState(0)
  const volume=area*depth
  const caught=loss?volume/2:volume
  const full=Math.floor(caught/20),left=caught%20
  const rows=area/2
  return <Experiment title="屋顶接雨，小桶计量" task="屋顶每格 1 平方米，小桶每只装 20 升。先把雨量调到 1 毫米，再把屋顶面积翻倍。"
    readings={[['落到屋顶',volume+' 升'],['收进桶里',caught+' 升']]}
    result={<>{area} × {depth} ＝ {volume} 升。{loss?'只接到一半，得到 '+caught+' 升。':''}
      {caught===0?'这次没有水入桶。':full?'装满 '+full+' 桶，'+(left?'再装 '+left+' 升。':'刚好装完。'):'第一桶装了 '+left+' 升，还没满。'}</>}>
    <Picture label={area+' 平方米的屋顶，每平方米落下 '+depth+' 升，共接到 '+caught+' 升，可装满 '+full+' 个 20 升的桶'} height={194}>
      <rect width="360" height="194" fill="#e5f3ff"/>
      <path d="M0 158Q47 138 102 155T201 157V194H0Z" fill="#c0e2bd"/>
      <path d="M0 42H214Q209 23 185 27Q167 4 144 22Q111 -1 85 23Q56 2 38 24Q4 13 0 42Z" fill="#abcbe5"/>
      {range(depth*2).map(i=><path key={i} d={'M'+(14+(i*53)%190)+' '+(47+(i*71)%28)+'l-3 8'}
        stroke="#347db7" strokeWidth="2.3" strokeLinecap="round"/>)}
      <rect x="15" y="112" width="182" height="50" rx="4" fill="#f9d9a5" stroke="#c49461" strokeWidth="2"/>
      <rect x="89" y="127" width="30" height="35" rx="3" fill="#976140"/>
      {[31,132].map(x=><g key={x}><rect x={x} y="124" width="40" height="24" fill="#a5d0e4" stroke="#fff" strokeWidth="3"/>
        <path d={'M'+(x+20)+' 124V148M'+x+' 136h40'} stroke="white" strokeWidth="2"/></g>)}
      <rect x="10" y="81" width="193" height="42" rx="3" stroke="#6f91a5" fill="#f9fbff"/>
      {range(20).map(i=><rect key={i} x={12+(i%10)*19} y={83+Math.floor(i/10)*19} rx="2" width="18" height="18"
        fill={(i%10)<rows?'#4889c7':'#e9f1f3'} stroke={(i%10)<rows?'#24557d':'#b2c9d4'}/>)}
      <text x="105" y="185" fontSize="17" textAnchor="middle" fontWeight="600" fill="#214b55">蓝格接水</text>
      <rect x="211" y="6" width="144" height="182" rx="13" fill="#f9fcff" stroke="#abc8e3"/>
      <text x="283" y="31" fontSize="17" fontWeight="650" textAnchor="middle" fill="#1c426b">每桶 20 升</text>
      {range(20).map(i=>{
        const fill=Math.min(1,Math.max(0,caught/20-i))
        return <g key={i} transform={'translate('+(219+26*(i%5))+' '+(44+36*Math.floor(i/5))+')'}>
          <rect x="0" width="21" height="28" rx="4" fill="#daeaf7"/>
          {fill>0&&<rect x="1" y={27-26*fill} width="19" height={26*fill} rx={Math.min(3,13*fill)} fill="#3283cb"/>}
          <path d="M0 0V24Q0 28 4 28H17Q21 28 21 24V0M-1 0H22" stroke="#32638e" strokeWidth="1.6" fill="none"/>
          <path d="M14 14h6" stroke="#51738e" strokeWidth="2"/>
          {fill===1&&<path d="M5 15l4 4 7-10" fill="none" stroke="white" strokeWidth="2.3"/>}
        </g>
      })}
    </Picture>
    <div className="ew-control-pair">
      <Adjust label="接雨面积" min={2} max={20} step={2} value={area} read={area+' 平方米'} change={setArea}/>
      <Adjust label="降雨量" min={0} max={20} value={depth} read={depth+' 毫米'} change={setDepth}/>
    </div>
    <Options label="收集方式" items={['全部收集','只接一半']} current={loss} choose={setLoss}/>
  </Experiment>
}
const seasons=['6 月至日','春分或秋分','12 月至日']
function SeasonLab(){
  const [date,setDate]=useState(0)
  const [upright,setUpright]=useState(0)
  const [lat,setLat]=useState(40)
  const declination=upright?0:[23.4,0,-23.4][date]
  const north=24*Math.acos(-Math.tan(rad(lat))*Math.tan(rad(declination)))/Math.PI
  const south=24-north
  const half=77*Math.cos(rad(lat)),offset=77*Math.sin(rad(lat))
  const heightN=round(90-Math.abs(lat-declination)),heightS=round(90-Math.abs(-lat-declination))
  return <Experiment title="让地轴直立，再过一遍四季" task="两条白线离赤道一样远。切换至日，比较两地一天能晒到多久的太阳，再把地轴直立。"
    readings={[['北纬 '+lat+'° 正午',heightN+'°'],['南纬 '+lat+'° 正午',heightS+'°']]}
    result={upright?'假想地轴不倾斜，直射点留在赤道。现在切换日期，两地的昼长和正午太阳高度还会变吗？':
      declination===0?'春分和秋分，阳光直射赤道，两地各有约 12 小时的白天。这是从侧面看地轴倾斜投影为零的时刻。':
      (north>south?'北':'南')+'半球偏向太阳。按图上的读数，那里比另一地的白天长约 '+round(Math.abs(round(north)-round(south)))+' 小时，正午太阳也更高。'}>
    <Picture height={230} label={'太阳从左方照来。北纬'+lat+'度白昼'+round(north)+'小时，南纬同纬度白昼'+round(south)+'小时。'}>
      <rect width="360" height="230" fill="#eaf4fe"/>
      <Sunshine x={21} y={115} r={13}/>
      {[53,82,148,177].map((y,i)=><Arrow key={i} x={6} y={y} color="#ca7d21" length={i===0||i===3?51:33} thickness={2.5} angle={0}/>)}
      <circle cx="123" cy="115" r="77" fill="#284978" stroke="#173b69" strokeWidth="2.5"/>
      <path d="M123 38A77 77 0 0 0 123 192Z" fill="#63b9d0"/>
      <g transform={'translate(123 115) rotate('+-declination+')'}>
        <path d="M0 -92V92" stroke="#14355a" strokeWidth="2.5"/>
        <path d="M-77 0H77" stroke="#f6d97c" strokeWidth="2.5" strokeDasharray="5 4"/>
        {[-1,1].map(sign=><g key={sign}>
          <path d={'M'+(-half)+' '+offset*sign+'H'+half} stroke="#fff" strokeWidth="3.8" strokeLinecap="round"/>
          <circle cx={-half} cy={sign*offset} r="4" fill="#ffcc5d" stroke="#7b4e21"/>
        </g>)}
        <text y="-95" textAnchor="middle" fontWeight="700" fontSize="16" fill="#1f4266" transform={'rotate('+declination+' 0 -101)'}>北</text>
        <text y="107" textAnchor="middle" fontWeight="700" fontSize="16" fill="#1f4266" transform={'rotate('+declination+' 0 101)'}>南</text>
      </g>
      <path d="M123 38V192" stroke="#ebf5ff" strokeDasharray="4 5" strokeWidth="1.8" opacity=".9"/>
      <rect x="211" y="15" width="142" height="200" rx="15" fill="#fff" stroke="#c5dcea"/>
      {[north,south].map((hours,i)=>{
        const w=120*hours/24
        return <g key={i} transform={'translate(222 '+(i===0?42:135)+')'}>
          <text x="60" textAnchor="middle" fontSize="17" fontWeight="650" fill="#184265">{i?'南':'北'}纬 {lat}°</text>
          <rect y="11" width="120" height="19" rx="5" fill="#284978"/>
          <rect x={(120-w)/2} y="11" width={w} height="19" fill="#ffc453"/>
          <text x="60" y="55" textAnchor="middle" fontSize="17" fill="#235278">昼 {round(hours)} 小时</text>
        </g>
      })}
      <path d="M225 114H339" stroke="#dbe4ef"/>
    </Picture>
    <Options label="地球公转位置" items={seasons} current={date} choose={setDate}/>
    <Options label="地轴倾斜假设" items={['倾斜 23.4°','假想不倾斜']} current={upright} choose={setUpright}/>
    <Adjust label="两地纬度" value={lat} min={10} max={60} step={5} read={'南北各 '+lat+'°'} change={setLat}/>
    <small>地轴画的是朝向太阳方向的侧视投影。右侧每条代表 24 小时，黄色是白昼。忽略折射与地形。</small>
  </Experiment>
}

const lunarRadius=14,umbra=36,penumbra=62
function shadowContact(distance:number){
  if(distance>=penumbra+lunarRadius)return '未进入地影'
  if(distance>=umbra+lunarRadius)return '只进入半影'
  if(distance>umbra-lunarRadius)return '部分进入本影'
  return '整个进入本影'
}

function EclipseLab(){
  const [offset,setOffset]=useState(6)
  const [position,setPosition]=useState(-7)
  const x=180+position*lunarRadius,y=109-offset*lunarRadius
  const clip=useId()
  const closest=offset*lunarRadius
  const d=Math.hypot(position,offset)*lunarRadius
  const kind=closest>=penumbra+lunarRadius?'没有月食':closest>=umbra+lunarRadius?'半影月食':
    closest>umbra-lunarRadius?'月偏食':'月全食'
  return <Experiment title="满月怎样走进地球的影子？" task="朝背离太阳的方向看。上下调整这次满月经过的路线，再让月亮沿虚线从左走到右。"
    readings={[['月球此刻',shadowContact(d)],['这一趟',kind]]}
    result={d>=penumbra+lunarRadius?
      kind==='没有月食'?'即使走到最近处，月球也会从地影上方通过。把路线调低一点再试。':'这时月球还在地影外。把沿途位置拉到中间，看它最深能走到哪里。':
      d>=umbra+lunarRadius?'半影内只有部分阳光被地球挡住。月面会稍暗，一般不容易察觉。':
      d>umbra-lunarRadius?'只有一部分月面进入本影。继续移动，看看这一趟能不能让整个月面进入本影。':
      '整个月球都进入了本影。地球大气折射过来的部分红光，能让它显出暗红色。'}>
    <Picture night height={221} label={'地影横截面。轨道偏离中心 '+offset+' 个月球半径，此刻'+shadowContact(d)+'，本次'+kind}>
      <defs><clipPath id={clip}><circle cx={x} cy={y} r={lunarRadius}/></clipPath></defs>
      <circle cx="180" cy="109" r={penumbra} fill="#566a91" stroke="#9fbbdf" strokeDasharray="5 4"/>
      <circle cx="180" cy="109" r={umbra} fill="#0b162f" stroke="#91a1bc" strokeWidth="1.5"/>
      <path d="M175 109h10M180 104v10" stroke="#b7caf1" strokeWidth="2"/>
      <path d={'M20 '+y+'H339'} stroke="#ffdf85" strokeDasharray="6 5" strokeWidth="2" opacity=".85"/>
      <Arrow x={320} y={y} angle={0} length={18} color="#ffdf85"/>
      <path d={'M180 '+y+'V109'} stroke="#aec1dd" strokeWidth="1.5" strokeDasharray="3 4"/>
      <g clipPath={'url(#'+clip+')'}>
        <circle cx={x} cy={y} r={lunarRadius} fill="#ffefbc"/>
        <circle cx="180" cy="109" r={penumbra} fill="#c1af95"/>
        <circle cx="180" cy="109" r={umbra} fill="#bd5e45"/>
        <circle cx={x-5} cy={y+3} r="4" fill="#354763" opacity=".25"/>
        <circle cx={x+5} cy={y-5} r="3" fill="#354763" opacity=".21"/>
      </g>
      <circle cx={x} cy={y} r={lunarRadius} fill="none" stroke="#fff9e5" strokeWidth="2"/>
      {['月球','半影','本影'].map((s,i)=><g key={s} transform={'translate('+(56+i*104)+' 198)'}>
        <circle r="9" stroke="#cee1f6" strokeWidth="1.3" fill={['#ffefbc','#566a91','#0b162f'][i]}/>
        <text x="17" y="6" fill="#f3f7ff" fontSize="17">{s}</text>
      </g>)}
    </Picture>
    <div className="ew-control-pair">
      <Adjust label="路线偏高" min={0} max={6} step={.5} value={offset} read={offset+' 个半径'} change={setOffset}/>
      <Adjust label="沿途位置" min={-9} max={9} step={.5} value={position} read={position===0?'最近处':(position<0?'左移 ':'右移 ')+Math.abs(position)+' 个半径'} change={setPosition}/>
    </div>
    <button type="button" className="ew-action" onClick={()=>setPosition(0)} disabled={position===0}>移到最近处</button>
    <small>以月球半径为单位。月球轨道面有倾斜，不同满月经过的高度会变化。影区大小和深浅作了简化。</small>
  </Experiment>
}
function saturation(temp:number){
  // 0–35 °C，水面饱和水汽压的 Magnus 近似，单位为百帕。
  return 6.112*Math.exp(17.62*temp/(243.12+temp))
}
const dewpoints=[10,15,20]
function Cooler(){
  const [temp,setTemp]=useState(25)
  const [sample,setSample]=useState(1)
  const dew=dewpoints[sample],start=saturation(dew)
  const cap=saturation(temp),actual=Math.min(cap,start),humidity=round(100*actual/cap)
  const px=(v:number)=>40+8.4*v,py=(e:number)=>167-2.15*e
  const curve=range(71).map(i=>(i?'L':'M')+px(i/2)+' '+py(saturation(i/2))).join('')
  const bottom=py(0),x=px(temp),cross=px(dew)
  return <Experiment title="不加水，湿度也能升高吗？" task="从 35 ℃ 的同一份空气出发，调低目标温度。看蓝点何时碰到橙线，再试着改变起初的水汽压。"
    readings={[['实际 / 饱和（百帕）',actual.toFixed(2)+' / '+cap.toFixed(2)],['相对湿度',humidity+'%']]}
    result={temp>dew?'水汽压暂时不变，降温让饱和值变小。相对湿度＝实际水汽压÷饱和水汽压，越接近露点，比例越高。':
      temp===dew?'在 '+dew+' ℃，两个数相等，空气恰好饱和。再把目标温度调低一点，看看水汽压会怎样。':
      '这份空气在 '+dew+' ℃ 就达到饱和。继续降温，一部分水汽凝结。在这个平衡模型中，蓝点沿橙线下降，湿度保持 100%。'}>
    <Picture height={215} label={'目标温度为'+temp+'摄氏度，露点'+dew+'摄氏度，实际水汽压'+round(actual)+'百帕，饱和水汽压'+round(cap)+'百帕'}>
      <rect width="360" height="215" fill="#fcfdff"/>
      <text x="12" y="22" fontSize="16" fill="#344967">百帕</text>
      {[0,20,40,60].map(v=><g key={v}>
        <path d={'M40 '+py(v)+'H335'} stroke="#d5e1ef" strokeWidth="1.5"/>
        <text x="32" y={py(v)+5} fontSize="15" fill="#374d67" textAnchor="end">{v}</text>
      </g>)}
      {[0,5,10,15,20,25,30,35].map(t=><g key={t}>
        <path d={'M'+px(t)+' 37V172'} stroke="#cbd9ec" strokeWidth="1" strokeDasharray="3 4"/>
        <text x={px(t)} y="189" textAnchor="middle" fill="#344967" fontSize="15">{t}</text>
      </g>)}
      <path d="M40 34V167H338" stroke="#62768d" fill="none" strokeWidth="1.7"/>
      <text x="185" y="209" textAnchor="middle" fontSize="15" fill="#344967">目标温度（℃）</text>
      <path d={'M40 '+py(start)+'H334'} stroke="#2c659f" strokeDasharray="6 5" strokeWidth="2"/>
      <path d={'M'+cross+' 167V'+py(start)} stroke="#1a7e73" strokeWidth="2" strokeDasharray="3 3"/>
      <path d={'M'+x+' '+bottom+'V'+py(cap)} stroke="#fbdca6" strokeWidth="14"/>
      <path d={'M'+x+' '+bottom+'V'+py(actual)} stroke="#6aa9de" strokeWidth="13"/>
      <path d={curve} fill="none" stroke="#be621e" strokeWidth="3"/>
      <circle cx={cross} cy={py(start)} r="8.5" fill="white" stroke="#107364" strokeWidth="2.5"/>
      <circle cx={x} cy={py(cap)} r="5.8" fill="#fff" stroke="#be621e" strokeWidth="2.4"/>
      <circle cx={x} cy={py(actual)} r="5.5" fill="#1c58b0" stroke="#fff" strokeWidth="1.5"/>
      <g fill="#253d61" fontSize="16">
        <path d="M77 16h19" stroke="#be621e" strokeWidth="3"/>
        <text x="101" y="22">饱和</text>
        <circle cx="166" cy="16" r="5" fill="#1c58b0"/>
        <text x="177" y="22">实际</text>
        <circle cx="248" cy="16" r="6" fill="white" stroke="#107364" strokeWidth="2.5"/>
        <text x="260" y="22">露点</text>
      </g>
    </Picture>
    <Adjust label="目标温度" min={0} max={35} value={temp} read={temp+' ℃'} change={setTemp}/>
    <div className="ew-row"><span>初始水汽压（百帕）</span>
      <Options label="选择起初的水汽压，单位为百帕" items={dewpoints.map(d=>saturation(d).toFixed(2))} current={sample} choose={setSample}/>
    </div>
    <button type="button" className="ew-action" onClick={()=>setTemp(dew)} disabled={temp===dew}>调到刚好饱和</button>
    <small>各次都从 35 ℃ 重新降温，假定总气压不变，达到饱和后多余水汽凝结。数值按未舍入的数据计算。</small>
  </Experiment>
}

// 一场雨后六分钟内的出流分配，分别合计为 1，仅用于比较机制。
const grass=[0,.1,.2,.3,.25,.15],paving=[.25,.5,.2,.05,0,0]
function Runoff(){
  const [rain,setRain]=useState(20)
  const [fraction,setFraction]=useState(50)
  const hard=fraction/100,total=50*rain
  const natural=grass.map(w=>total*.4*w)
  const water=natural.map((g,i)=>round(g*(1-hard)+total*.8*hard*paving[i]))
  const peak=Math.max(...water)
  const minutes=water.flatMap((v,i)=>v===peak?[i+1]:[])
  const volume=round(total*(.4*(1-hard)+.8*hard))
  const px=(i:number)=>61+i*51,py=(value:number)=>174-value*.20
  const line=(series:number[])=>series.map((v,i)=>(i?'L':'M')+px(i)+' '+py(v)).join('')
  return <Experiment title="铺上硬地，雨水会更快到吗？" task="同一场雨浇在 50 平方米校园上。把草地逐步铺成硬地，比较六分钟的出水量和峰值出现的时间。"
    readings={[['六分钟径流总量',volume+' 升'],['第 '+minutes.join('、')+' 分钟最高',peak+' 升/分钟']]}
    result={fraction===0?'两条线重合。全是草地时，这场雨有四成转成地表径流，出水高点在第 4 分钟。':
      '这次落雨 '+total+' 升，草地有四成、硬地有八成转成径流。比全草地多流出 '+round(volume-total*.4)+' 升。最高的一分钟看点的高度，总量要把六格相加。'}>
    <Picture height={220} label={'当前方案与全草地相比，六分钟出水量依次为'+water.join('、')+'升。全草地为'+natural.map(round).join('、')+'升。'}>
      <rect width="360" height="220" fill="#fcfdff"/>
      <g fontSize="16" fill="#264263">
        <text x="12" y="24">升/分钟</text>
        <path d="M117 18h24" stroke="#178268" strokeWidth="3" strokeDasharray="5 3"/>
        <text x="148" y="24">全草地</text>
        <path d="M221 18h24" stroke="#365cc1" strokeWidth="3"/>
        <text x="252" y="24">当前方案</text>
      </g>
      {[0,200,400,600].map(v=><g key={v}>
        <path d={'M44 '+py(v)+'H337'} stroke="#d3dfee" strokeWidth="1.4"/>
        <text x="37" y={py(v)+5} fontSize="15" textAnchor="end" fill="#324f6d">{v}</text>
      </g>)}
      {water.map((v,i)=><g key={i}>
        <rect x={px(i)-14} width="28" y={py(v)} height={Math.max(0,174-py(v))} rx="3" fill={v===peak?'#ffe2a6':'#deebff'}/>
        <text x={px(i)} y="193" fill="#284363" fontSize="16" textAnchor="middle">{i+1}</text>
      </g>)}
      <path d={line(natural)} fill="none" stroke="#158367" strokeWidth="3.2" strokeDasharray="6 4"/>
      <path d={line(water)} fill="none" stroke="#3057bf" strokeWidth="2.7" strokeLinejoin="round"/>
      {water.map((v,i)=><g key={i}>
        <circle cx={px(i)} cy={py(v)} r={v===peak?5.5:3.8} stroke="#3057bf" strokeWidth="2" fill={v===peak?'#ffcd69':'#fff'}/>
        {v===peak&&<text x={px(i)} y={py(v)-10} textAnchor="middle" fill="#23428b" fontSize="16" fontWeight="700">{v}</text>}
      </g>)}
      <text x="188" y="213" textAnchor="middle" fill="#304e6e" fontSize="15">第几分钟</text>
    </Picture>
    <div className="ew-ground" aria-hidden="true">
      {range(8).map(i=><i key={i} className={i<hard*8?'ew-paved':''}/>)}
    </div>
    <Adjust label="硬地占比" value={fraction} min={0} max={100} step={25} change={setFraction} read={fraction+'%'}/>
    <Options label="同场降雨量" items={['10 毫米','20 毫米','30 毫米']} current={rain/10-1} choose={i=>setRain((i+1)*10)}/>
    <small>每个点表示这一分钟的平均流量。用假想分配模拟硬地汇水快、草地汇水慢，真实场地要看土壤和排水条件。</small>
  </Experiment>
}

export const activities={
  'earth-direction':StreetMap,
  'earth-rotation':SpinGlobe,
  'earth-phase':MoonPhases,
  'earth-shadow':RodShadow,
  'earth-rain':CatchRain,
  'earth-seasons':SeasonLab,
  'earth-eclipse':EclipseLab,
  'earth-humidity':Cooler,
  'earth-flood':Runoff,
}
