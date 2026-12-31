import {useState,type ReactNode} from 'react'
import {Minus,Plus} from 'lucide-react'
import './appliedEngineering.css'

const blue='#285ecc',green='#11806b',orange='#c65911',ink='#446487'
const steps=(n:number)=>Array.from({length:n},(_,i)=>i)
const f=(n:number,d=2)=>String(Number(n.toFixed(d))).replace('-', '−')
const signed=(n:number)=>n>0?'＋'+f(n):f(n)
const fraction=(a:number,b:number)=>a%b?'（'+a+'÷'+b+'）':f(a/b)
const round=(n:number)=>Math.round(n*1e9)/1e9

function Range({name,value,on,min,max,step=1,unit=''}:{
  name:string,value:number,on:(v:number)=>void,min:number,max:number,step?:number,unit?:string
}){
  return <div className="aen-group">
    <div className="aen-label">{name}<output>{f(value)} {unit}</output></div>
    <div className="aen-stepper">
      <button type="button" aria-label={'减小'+name} disabled={value<=min} onClick={()=>on(Math.max(min,round(value-step)))}><Minus size={18} aria-hidden="true"/></button>
      <input type="range" aria-label={name} aria-valuetext={f(value)+' '+unit} min={min} max={max} step={step} value={value} onChange={e=>on(e.target.valueAsNumber)}/>
      <button type="button" aria-label={'增大'+name} disabled={value>=max} onClick={()=>on(Math.min(max,round(value+step)))}><Plus size={18} aria-hidden="true"/></button>
    </div>
  </div>
}

function Choice({label,items,value,on}:{label:string,items:[number,string][],value:number,on:(n:number)=>void}){
  return <div className="aen-group" role="group" aria-label={label}>
    <div className="aen-label">{label}</div>
    <div className={'aen-choices'+(items.length===5?' aen-five':'')}>{items.map(([id,text])=><button type="button" key={id} aria-pressed={value===id}
      onClick={()=>on(id)}>{text}</button>)}</div>
  </div>
}

function Scene({title,ask,desc,diagram,legend,stats,controls,answer,math,watch,children}:{
  title:string,ask:string,desc:string,diagram:ReactNode,legend?:ReactNode,stats:[[string,string],[string,string]],
  controls:ReactNode,answer:string,math:ReactNode,watch?:boolean,children:ReactNode
}){
  return <div className="aen-lab">
    <h3 className="aen-heading">{title}</h3>
    <p className="aen-prompt">{ask}</p>
    <div className="aen-layout">
      <div className="aen-figure">
        <svg viewBox="0 0 328 194" role="img" aria-label={desc}>{diagram}</svg>
        {legend&&<div className="aen-legend">{legend}</div>}
        <div className="aen-values">{stats.map(([label,text])=><div key={label}><span>{label}</span><b>{text}</b></div>)}</div>
      </div>
      <div className="aen-controls">{controls}</div>
    </div>
    <div className={'aen-explain'+(watch?' aen-watch':'')} role="status" aria-atomic="true">
      <strong>{answer}</strong><div className="aen-math">{math}</div><p>{children}</p>
    </div>
  </div>
}

// 箭头终点就是力或电流的方向。极小值缩短箭头，零值不画虚假的方向。
function Arrow({x,y,dx=0,dy=0,color=blue,dotted=false}:{x:number,y:number,dx?:number,dy?:number,color?:string,dotted?:boolean}){
  const len=Math.hypot(dx,dy)
  if(len<.001)return null
  const head=Math.min(10,len*.8)
  return <g transform={'translate('+x+' '+y+') rotate('+Math.atan2(dy,dx)*180/Math.PI+')'}>
    <line x2={len-head*.7} stroke={color} strokeWidth="3.5" strokeLinecap="round" strokeDasharray={dotted?'5 5':undefined}/>
    <path d={'M'+len+' 0l-'+head+' -5v10Z'} fill={color}/>
  </g>
}

function Friction(){
  const [force,push]=useState(6)
  const [limit,surface]=useState(12)
  const above=force>limit
  const friction=Math.min(force,limit)
  return <Scene title="推得越用力，摩擦就越大吗？"
    ask="水平桌面托住木块，支持力是 40 牛。先把推力调到极限，再多推 1 牛。换张桌面试试。"
    desc={'木块受到向右的推力 '+force+' 牛，'+(above?'静摩擦最多提供 '+limit+' 牛，无法维持静止。':'向左的静摩擦力为 '+friction+' 牛。')}
    diagram={<>
      <rect x="10" y="122" width="308" height="21" rx="5" fill="#dfb07a"/>
      <path d="M10 122H318" stroke="#815334" strokeWidth="2"/>
      {steps(7+limit).map(i=><path key={i} d={'M'+(15+i*295/(6+limit))+' 140l6-9'} stroke="#a66633" strokeWidth="1.5"/>)}
      <rect x="124" y="64" width="80" height="57" rx="5" fill="#f9d690" stroke="#965b26" strokeWidth="2"/>
      <path d="M130 78Q157 75 160 81T198 87M137 104Q160 95 191 105" stroke="#db994b" strokeWidth="2" fill="none"/>
      <ellipse cx="145" cy="91" rx="7" ry="4" fill="#eeb65b"/>
      <text x="316" y="29" textAnchor="end" className="aen-blue">推力 {force} 牛</text>
      <text x="12" y="29" className={above?'aen-warm':'aen-green'}>{above?'最多':'静摩擦'} {friction} 牛</text>
      <path d={'M'+(124-limit*5.3)+' 62v54'} stroke={orange} strokeWidth="2" strokeDasharray="4 4"/>
      <Arrow x={204} y={88} dx={force*5.3}/>
      <Arrow x={124} y={88} dx={-friction*5.3} color={above?orange:green} dotted={above}/>
      <text x="164" y="174" textAnchor="middle" className="aen-warm">虚线标出静摩擦上限</text>
    </>}
    stats={[[above?'维持静止需':'现有静摩擦',force+' 牛'],['静摩擦上限',limit+' 牛']]}
    controls={<>
      <Range name="向右推力" value={force} on={push} min={0} max={20} unit="牛"/>
      <Choice label="桌面的静摩擦系数" items={[[6,'0.15'],[12,'0.30'],[18,'0.45']]} value={limit} on={surface}/>
      <div className="aen-choices">
        <button type="button" onClick={()=>push(limit)}>推到极限</button>
        <button type="button" onClick={()=>push(limit+1)}>超过 1 牛</button>
      </div>
    </>}
    watch={above} answer={above?'还差 '+(force-limit)+' 牛，静止条件不成立。':force===limit?'恰好达到上限，仍可维持静止。':force?'静摩擦向左，刚好抵消推力。':'没有水平推力，此时静摩擦为零。'}
    math={<>上限为 {f(limit/40)} × 40 ＝ {limit} 牛。{above?'所需 '+force+' 牛 ＞ '+limit+' 牛。':'合力为 '+force+' − '+friction+' ＝ 0 牛。'}</>}>
    {above?'这里画的是静止能承受的极限。滑动后的摩擦力还需动摩擦系数，不能直接照搬这个数。':'每次都从静止开始试推。摩擦力按平衡需要取值，剩下的 '+(limit-force)+' 牛是还可增加的推力。'}
  </Scene>
}

function NodeBalance(){
  const [draw,setDraw]=useState(4)
  const [assume,choose]=useState(1)
  const net=15-draw
  const unknown=assume*net
  const total=Math.max(draw,15)
  const dir=net>0?'流出':net<0?'流入':'零电流'
  return <Scene title="把未知支路的箭头画反，会怎样？"
    ask="节点不积累电荷。改动下支路，再反转右支路的假设方向，观察算式里的符号和图里的实际电流的方向。"
    desc={'已知 6 和 9 毫安流入，下方流出 '+draw+' 毫安。右支路实际'+dir+' '+Math.abs(net)+' 毫安。'}
    diagram={<>
      <g stroke="#91aec9" strokeWidth="5" fill="none" strokeLinecap="round"><path d="M16 97H312M145 15V180"/></g>
      <Arrow x={42} y={97} dx={74} color={green}/>
      <Arrow x={145} y={28} dy={42} color={green}/>
      <Arrow x={145} y={119} dy={48} color={blue}/>
      <Arrow x={net>0?181:294} y={97} dx={net===0?0:net>0?113:-113} color={net>0?blue:green}/>
      <Arrow x={assume>0?186:286} y={49} dx={100*assume} color={orange} dotted/>
      <circle cx="145" cy="97" r="11" fill="#244570" stroke="white" strokeWidth="3"/>
      <g textAnchor="middle">
        <text x="70" y="79" className="aen-green">6 毫安</text>
        <text x="89" y="32" className="aen-green">9 毫安</text>
        <text x="94" y="165" className="aen-blue">{draw} 毫安</text>
        <text x="236" y="32" className="aen-warm">假设{assume>0?'流出':'流入'}</text>
        <text x="241" y="126">{net?'实际'+dir+' '+Math.abs(net)+' 毫安':'实际为 0'}</text>
      </g>
    </>}
    stats={[['列式求得 I',signed(unknown)+' 毫安'],['实际流入总量',total+' 毫安']]}
    controls={<>
      <Range name="下支路流出" min={1} max={21} value={draw} on={setDraw} unit="毫安"/>
      <Choice label="把未知电流 I 画成" items={[[1,'向右流出'],[-1,'向左流入']]} value={assume} on={choose}/>
      <div className="aen-choices"><button type="button" onClick={()=>setDraw(15)}>让右支路为零</button></div>
    </>}
    answer={net===0?'右支路电流为零，换箭头也不变。':unknown<0?'负号说明实际方向与虚线相反。':'正号说明实际方向与虚线一致。'}
    math={<>流入总量 ＝ 流出总量<br/>{assume>0?'6 ＋ 9 ＝ '+draw+' ＋ I':'6 ＋ 9 ＋ I ＝ '+draw}，I ＝ {signed(unknown)} 毫安。</>}>
    {net<0?'下方要流出 '+draw+' 毫安，原有两股一共送来 15 毫安。右边还要送来 '+(-net)+' 毫安。':net>0?'两股流入共 15 毫安，下方流走 '+draw+' 毫安，余下 '+net+' 毫安从右边流出。':'原有两股流入刚好够下方流出。把下支路再调大一点，看右支路怎样补上差额。'}
  </Scene>
}

function Shelf(){
  const [x,place]=useState(.5)
  const [load,weigh]=useState(40)
  const [pivot,from]=useState(0)
  const left=load*(2-x)/2,right=load*x/2
  const arm=pivot?2-x:x
  const px=42+x*122
  const near=pivot?'右':'左',far=pivot?'左':'右'
  return <Scene title="把书挪到架子边，哪边更吃力？"
    ask="架子长 2 米，忽略板重。滑动书堆，比较两端向上的支持力。再换一个取矩点复算。"
    desc={'书堆距左端 '+f(x)+' 米，左端支持力 '+f(left)+' 牛，右端 '+f(right)+' 牛。'}
    diagram={<>
      <path d="M42 20H286" stroke="#8a9fbd" strokeWidth="1.5"/>
      {steps(9).map(i=><path key={i} d={'M'+(42+30.5*i)+' 15v10'} stroke={ink} strokeWidth="1.5"/>)}
      <path d={'M'+(pivot?286:42)+' 20H'+px} stroke={orange} strokeWidth="4" strokeLinecap="round"/>
      <text x={px>164?86:237} y="48" textAnchor="middle" className="aen-warm">力臂 {f(arm)} 米</text>
      <rect x="28" y="93" width="272" height="10" rx="4" stroke="#885426" fill="#f9c982" strokeWidth="1.7"/>
      {steps(2).map(i=><g key={i} transform={'translate('+(42+244*i)+' 103)'}>
        <path d="M0 0l-13 20h26Z" fill={pivot===i?'#ffeaca':'#e1edff'} stroke={pivot===i?orange:ink} strokeWidth="2"/>
        <path d="M-18 22H18" stroke={ink} strokeWidth="2"/>
        <circle r={i===pivot?6:3} fill={i===pivot?orange:ink}/>
      </g>)}
      {steps(load/20).map(i=><g key={i} transform={'translate('+(px+(i%2)*5-2)+' '+(88-11*i)+')'}>
        <rect x="-29" y="-5" width="58" height="10" rx="3" fill={['#4175d7','#6e57ad','#2b887a'][i]}/>
        <path d="M-22 0H24" stroke="white" strokeWidth="4"/>
      </g>)}
      <Arrow x={px} y={91-load/20*11-load*.48} dy={load*.48} color={orange}/>
      <Arrow x={42} y={130+left*.48} dy={-left*.48} color={blue}/>
      <Arrow x={286} y={130+right*.48} dy={-right*.48} color={green}/>
      <g textAnchor="middle">
        <text x="90" y="149" className="aen-blue">左端</text>
        <text x="238" y="149" className="aen-green">右端</text>
        <text x="164" y="179">合计托住 {load} 牛</text>
      </g>
    </>}
    stats={[[ '左端支持力',f(left)+' 牛'],['右端支持力',f(right)+' 牛']]}
    controls={<>
      <Range name="书堆距左端" value={x} on={place} min={0} max={2} step={.25} unit="米"/>
      <Choice label="书堆重量" items={[[20,'20 牛'],[40,'40 牛'],[60,'60 牛']]} value={load} on={weigh}/>
      <Choice label="绕哪一端取矩" items={[[0,'左端'],[1,'右端']]} value={pivot} on={from}/>
    </>}
    answer={x===1?'书放在正中，两端各承担一半。':x===0||x===2?'书恰好压在支点上，另一端无需出力。':'书靠近'+(x<1?'左':'右')+'端，这一端承担得更多。'}
    math={<>绕{near}端，书重的力矩为 {load} × {f(arm)} ＝ {f(load*arm)} 牛·米。<br/>{far}端托力为 {f(load*arm)} ÷ 2 ＝ {f(pivot?left:right)} 牛。<br/>{near}端托力为 {load} − {f(pivot?left:right)} ＝ {f(pivot?right:left)} 牛。</>}>
    {near}端的托力通过取矩点，力臂为零。换到{far}端取矩时，先求出的会是{near}端托力，两端各自的结果不变。
  </Scene>
}

function Loading(){
  const [pair,change]=useState(0)
  const [meter,connect]=useState(0)
  const top=pair?1:2,low=pair?4:2
  const combined=meter?meter*low/(meter+low):low
  const before=6*low/(top+low),after=6*combined/(top+combined)
  const diverted=meter?after/meter:0
  const eq=(v:number)=>Math.abs(round(v)-Number(v.toFixed(2)))<1e-8?'＝':'≈'
  return <Scene title="表接上后，为什么中点电压变了？"
    ask="只看 6 伏仿真电路。先看空载电压，接入不同内阻的显示模块，再把模块断开。"
    desc={'上方 '+top+' 千欧，下方 '+low+' 千欧，'+(meter?'模块内阻 '+meter+' 千欧，分走 '+f(diverted)+' 毫安。':'模块未接入。')+'中点电压 '+f(after)+' 伏。'}
    diagram={<>
      <path d="M51 18H104V171H51M104 96H250" stroke={ink} strokeWidth="3" fill="none" strokeLinejoin="round"/>
      <path d="M104 171H250V142M250 123V116" stroke={meter?green:'#90a5bf'} strokeWidth="3" fill="none"/>
      <path d={meter?'M250 96V116':'M250 116L268 103'} stroke={meter?green:orange} strokeWidth="3"/>
      <circle cx="250" cy="96" r="4" fill={ink}/>
      <rect x="94" y="35" width="20" height="45" rx="4" fill="#cee2ff" stroke={blue} strokeWidth="2"/>
      <rect x="94" y="111" width="20" height="45" rx="4" fill="#cee2ff" stroke={blue} strokeWidth="2"/>
      <rect x="215" y="120" width="70" height="31" rx="7" fill={meter?'#d3f5e9':'#fff'} stroke={meter?green:ink} strokeWidth="2"/>
      <circle cx="104" cy="96" r="6" fill={blue}/>
      <text x="8" y="24">6 伏</text><text x="8" y="177">0 伏</text>
      <text x="21" y="64">{top} kΩ</text><text x="21" y="141">{low} kΩ</text>
      <text x="243" y="25" textAnchor="middle" className="aen-blue">中点电压</text>
      <rect x="169" y="39" width="146" height="13" rx="4" fill="#dce8ff"/>
      <rect x="169" y="39" width={after/6*146} height="13" rx="4" fill={blue}/>
      <path d={'M'+(169+before/6*146)+' 32v27'} stroke={orange} strokeWidth="3" strokeDasharray="4 2"/>
      <text x="242" y="79" textAnchor="middle" className="aen-warm">虚线为空载值</text>
      {meter>0&&<Arrow x={139} y={96} dx={50} color={green}/>}
      <text x="250" y="142" textAnchor="middle" className={meter?'aen-green':''}>{meter?meter+' kΩ':'断开'}</text>
    </>}
    stats={[[ '空载中点',f(before)+' 伏'],['现在的中点',f(after)+' 伏']]}
    controls={<>
      <Choice label="上、下电阻（千欧）" items={[[0,'上 2 下 2'],[1,'上 1 下 4']]} value={pair} on={change}/>
      <Choice label="显示模块内阻（千欧）" items={[[0,'断开'],[1,'1'],[2,'2'],[4,'4'],[8,'8']]} value={meter} on={connect}/>
    </>}
    answer={meter?'模块分走约 '+f(diverted)+' 毫安，中点比空载低约 '+f(before-after)+' 伏。':'下方只有一条支路，模块没有取电。'}
    math={meter?<>下方并联等效电阻为 {low} × {meter} ÷（{low} ＋ {meter}）{eq(combined)} {f(combined)} 千欧。<br/>中点电压为 6 × {fraction(low*meter,low+meter)} ÷（{top} ＋ {fraction(low*meter,low+meter)}）{eq(after)} {f(after)} 伏。</>:<>中点电压为 6 × {low} ÷（{top} ＋ {low}）＝ {f(before)} 伏。</>}>
    {meter?'用并联后的电阻重算下方分压。内阻越大，模块取电越少，读数越接近空载时的值。':'接入后，模块和下方电阻跨在同两个点之间。试试看内阻和下方电阻一样大时，等效电阻会怎样变。'}
  </Scene>
}

function Pressure(){
  const [height,size]=useState(3)
  const [depth,sink]=useState(0)
  const [bottom,axis]=useState(1)
  // 每米板宽，水重度取每立方米 10 千牛。将梯形拆成矩形与三角形，分别对所选边取矩。
  const block=10*depth*height,tri=5*height*height,total=block+tri
  const rectArm=height/2,wedgeArm=height*(bottom?1:2)/3
  const moment=block*rectArm+tri*wedgeArm,arm=moment/total
  const offset=(block*height/2+tri*height*2/3)/total
  const scale=143/(height+depth)
  const y0=23+scale*depth,y1=166,centerY=y0+offset*scale
  const width=(d:number)=>d*20
  const axisName=bottom?'底':'顶'
  return <Scene title="水推力究竟作用在哪里？"
    ask="把板顶往水下移，看压力图怎样从三角形变成梯形，再换一条边计算力矩。图按深度自动缩放。"
    desc={'水面下 '+depth+' 米处是板顶，板高 '+height+' 米。压力中心距板顶 '+f(offset,3)+' 米。相对'+axisName+'边的力矩 '+f(moment)+' 千牛米。'}
    diagram={<>
      <rect x="6" y="23" width="167" height="163" rx="5" fill="#dbefff"/>
      <path d="M6 23H173" stroke="#3c89bf" strokeWidth="2" strokeDasharray="6 3"/>
      <text x="12" y="19">水面</text>
      <path d={'M173 '+y0+'h-'+width(depth)+'V166H173Z'} fill="#a3c6f8" stroke={blue} strokeWidth="1.6"/>
      <path d={'M'+(173-width(depth))+' '+y0+'L'+(173-width(height+depth))+' 166H'+(173-width(depth))+'Z'} fill="#8adcc4" stroke={green} strokeWidth="1.6"/>
      {steps(5).map(i=>{
        const d=depth+height*(i+.5)/5
        return <Arrow key={i} x={173-width(d)} y={23+d*scale} dx={width(d)} color="#376481"/>
      })}
      <path d={'M176 '+y0+'V166'} stroke="#233a5b" strokeWidth="7" strokeLinecap="round"/>
      <path d={'M181 '+((y0+y1)/2)+'H233'} stroke={blue} strokeWidth="2.5" strokeDasharray="5 4"/>
      <path d={'M248 '+(bottom?166:y0)+'V'+centerY+'M240 '+(bottom?166:y0)+'H256M240 '+centerY+'H256'} stroke={orange} strokeWidth="2.5"/>
      <Arrow x={178} y={centerY} dx={55} color={orange}/>
      <circle cx={176} cy={centerY} r="4.5" fill={orange}/>
      <circle cx={176} cy={bottom?166:y0} r="6" fill="white" stroke={orange} strokeWidth="3"/>
      <text x="246" y={bottom?187:Math.max(22,y0-9)} textAnchor="middle" className="aen-warm">{axisName}边取矩</text>
      <text x="291" y={((bottom?166:y0)+centerY)/2+6} textAnchor="middle" className="aen-warm">力臂</text>
    </>}
    legend={<><span><i className="aen-dash" style={{borderColor:blue}}/>板中点</span><span><i style={{borderColor:orange}}/>合力方向</span></>}
    stats={[[ '总推力',f(total)+' 千牛'],['距'+axisName+'边',f(arm,3)+' 米']]}
    controls={<>
      <Range name="板顶入水深度" min={0} max={3} step={.5} value={depth} on={sink} unit="米"/>
      <Choice label="板高（板宽固定 1 米）" items={[[1,'1 米'],[2,'2 米'],[3,'3 米']]} value={height} on={size}/>
      <Choice label="绕哪条边取矩" items={[[0,'顶边'],[1,'底边']]} value={bottom} on={axis}/>
    </>}
    answer={'合力在板顶下方约 '+f(offset,3)+' 米，对'+axisName+'边的力矩为 '+f(moment)+' 千牛·米。'}
    math={<>每深 1 米表压增加 10 千帕。<br/>矩形推力为 10 × {depth} × {height} ＝ {block} 千牛。<br/>三角形推力为 10 × {height}² ÷ 2 ＝ {tri} 千牛。<br/>力矩为 {block} × {f(rectArm)} ＋ {tri} × {height*(bottom?1:2)} ÷ 3 ＝ {f(moment)} 千牛·米。</>}>
    {depth?'矩形部分的力通过板中点，三角形部分的力偏下。板越深，矩形占比越大，合力越靠近板中点。':'上方压强为零，只有三角形部分，合力距顶边为板高的三分之二。'}用力矩除以总推力，就能核对力臂。这里只算静水、背面通大气的竖板。
  </Scene>
}

function Alias(){
  const [frequency,setFrequency]=useState(9)
  const [sampleRate,sample]=useState(10)
  const [phase,begin]=useState(0)
  const [show,reveal]=useState(true)
  const edge=sampleRate===2*frequency,low=sampleRate<2*frequency
  const folded=low?frequency-sampleRate:frequency
  const wave=(freq:number,t:number)=>phase?Math.sin(2*Math.PI*freq*t):Math.cos(2*Math.PI*freq*t)
  const point=(freq:number,t:number)=>[24+t*286,91-55*wave(freq,t)]
  const line=(freq:number)=>steps(361).map(i=>(i?'L':'M')+point(freq,i/360).join(' ')).join('')
  const atZero=edge&&phase===1
  return <Scene title="这些采样点，能画出几条波？"
    ask="观察 1 秒钟。先只看采样点，再叠回连续波。试着刚好每周期采两次，并改成从过零点起采。"
    desc={frequency+' 赫兹波，每秒采 '+sampleRate+' 次。'+(atZero?'样点全为零。':low?'这些点也可以来自 '+Math.abs(folded)+' 赫兹的低频波。':'相邻采样间隔为 1/'+sampleRate+' 秒。')}
    diagram={<>
      <g stroke="#bfcee3" strokeWidth="1.25">
        <path d="M24 36H310M24 146H310M24 36V146M167 36V146M310 36V146" strokeDasharray="4 4" fill="none"/>
        <path d="M24 91H310"/>
      </g>
      <text x="20" y="23">振幅为 1</text>
      <text x="8" y="96">0</text>
      <text x="24" y="178">0</text><text x="167" y="178" textAnchor="middle">0.5 秒</text>
      <text x="309" y="178" textAnchor="end">1 秒</text>
      {show&&<path d={line(frequency)} stroke={blue} fill="none" strokeWidth="2.1"/>}
      {show&&(low||atZero)&&<path d={atZero?'M24 91H310':line(folded)} stroke={orange} strokeWidth="2.5" strokeDasharray="6 4" fill="none"/>}
      {steps(sampleRate+1).map(i=>{
        const [x,y]=point(frequency,i/sampleRate)
        return <circle key={i} cx={x} cy={y} r="4" fill="#36bba2" stroke="#0c513c" strokeWidth="1.5"/>
      })}
    </>}
    legend={<>{show&&<span><i/>输入波</span>}<span><i className="aen-dot"/>样点</span>{show&&(low||atZero)&&<span><i className="aen-dash"/>{atZero?'零信号':'同样点的慢波'}</span>}</>}
    stats={[[ '输入频率',frequency+' 赫兹'],['每周期采样',f(sampleRate/frequency)+' 次']]}
    controls={<>
      <Choice label="输入波" items={[[6,'6 赫兹'],[9,'9 赫兹']]} value={frequency} on={setFrequency}/>
      <Choice label="每秒采样次数" items={[[10,'10'],[12,'12'],[18,'18'],[24,'24']]} value={sampleRate} on={sample}/>
      <Choice label="第一个采样点" items={[[0,'从波峰'],[1,'从过零点']]} value={phase} on={begin}/>
      <button type="button" onClick={()=>reveal(!show)}>{show?'只看采样点':'叠回连续波'}</button>
    </>}
    watch={low||edge}
    answer={low?'两条波都穿过这些点，可能把 '+frequency+' 赫兹看成 '+Math.abs(folded)+' 赫兹。':atZero?'每次都采在过零点，波形信息丢失。':edge?'刚好卡在两倍，换个起点再看。':'采样率超过输入频率的两倍。'}
    math={low?<>相邻样点相差 {frequency}/{sampleRate} 圈。少转一整圈就是 {f(folded)}/{sampleRate} 圈，等同于每秒反向转 {Math.abs(folded)} 圈。</>:<>每步前进（{frequency} ÷ {sampleRate}）圈 {edge?'＝':'＜'} 半圈。采样率 {sampleRate} {edge?'＝':'＞'} 2 × {frequency}。</>}>
    {low?phase?'慢波要从零向下走，才能在每个采样时刻和原波相遇。':'从波峰左右对称地走，余弦读数相同，倒转的慢波看起来也像正转。':edge?'每隔半圈记一个点。若第一点为零，往后的读数就与零信号相同。':'这里假定输入已限带，最高频率就是图中频率。真实采样前还应限制带外信号。'}图中包含下一秒的起点。
  </Scene>
}

function TimeSteps(){
  const [h,stepSize]=useState(3)
  const [n,advance]=useState(2)
  const ratio=1-h/2
  const estimate=(k:number)=>10*(1-ratio**k)
  const exact=(s:number)=>10*(1-Math.exp(-s/2))
  const prev=estimate(n-1),current=estimate(n),truth=exact(h*n)
  const low=h===5?-110:0,high=h===5?90:20
  const x=(t:number)=>48+259*t/(6*h),y=(v:number)=>152-122*(v-low)/(high-low)
  const label=h===5?'一边越过目标，一边越偏越远。':h===4?'误差等幅反向，始终无法稳定。':h===3?'每步越过目标，误差却在缩小。':h===2?'离散值一步就到目标，连续值仍有差距。':'从下方逐步接近目标，没有越过它。'
  return <Scene title="来回振荡，是设备还是步长？"
    ask="目标为 10，初值为 0，时间常数为 2 秒。换步长重算前 6 步，沿折线逐点核对同一时刻的连续解。"
    desc={'仿真步长 '+h+' 秒，第 '+n+' 步到第 '+n*h+' 秒，离散值 '+f(current,3)+'，连续值 '+f(truth,3)+'。'+label}
    diagram={<>
      <path d={'M48 25V152H307M48 '+y(0)+'H307'} stroke="#bbcee4" strokeWidth="1.6" fill="none"/>
      <path d={'M48 '+y(10)+'H307'} stroke={green} strokeWidth="1.75" strokeDasharray="5 4"/>
      <text x="42" y={y(high)+6} textAnchor="end">{high}</text>
      <text x="42" y={y(10)+5} textAnchor="end" className="aen-green">10</text>
      <text x="42" y={y(low)+4} textAnchor="end">{f(low)}</text>
      <text x="48" y="179">0</text><text x={x(3*h)} y="179" textAnchor="middle">{3*h} 秒</text>
      <text x="307" y="179" textAnchor="end">{6*h} 秒</text>
      <path d={'M'+x(n*h)+' 25V152'} stroke="#7992b8" strokeWidth="1.5" strokeDasharray="3 4"/>
      <path d={steps(161).map(i=>(i?'L':'M')+x(6*h*i/160)+' '+y(exact(6*h*i/160))).join('')} stroke={blue} fill="none" strokeWidth="2.8"/>
      <path d={steps(7).map(i=>(i?'L':'M')+x(h*i)+' '+y(estimate(i))).join('')} stroke={orange} strokeWidth="2.5" strokeDasharray="6 3" fill="none"/>
      {steps(7).map(i=><circle key={i} cx={x(i*h)} cy={y(estimate(i))} r={i===n?5.5:3} fill={i===n?orange:'white'} stroke={orange} strokeWidth="2"/>)}
      <circle cx={x(n*h)} cy={y(truth)} r="4" fill="white" stroke={blue} strokeWidth="2"/>
      <text x="173" y="19" textAnchor="middle">第 {n} 步 · {n*h} 秒</text>
    </>}
    legend={<><span><i/>连续模型</span><span><i className="aen-dash"/>欧拉法</span></>}
    stats={[[ '连续值约为',f(truth,3)],['仿真读数',f(current,5)]]}
    controls={<>
      <Choice label="每步时长（秒）" items={[[1,'1'],[2,'2'],[3,'3'],[4,'4'],[5,'5']]} value={h} on={stepSize}/>
      <Range name="查看第几步" min={1} max={6} value={n} on={advance} unit="步"/>
    </>}
    answer={label} watch={h>=4}
    math={<>误差倍率为 1 − {h} ÷ 2 ＝ {f(ratio)}。<br/>第 {n} 步读数为 {f(prev,4)} ＋（10 − {prev<0?'（'+f(prev,4)+'）':f(prev,4)}）× {h} ÷ 2 ＝ {f(current,5)}。</>}>
    {h===5?'步长太大，误差每步反向并扩大到 1.5 倍。纵轴已放宽。':h===4?'此时误差倍率为 −1，读数在 0 和 20 之间交替。':h===3?'负倍率让误差交替变号，绝对值只有原来一半。':'连续模型每时每刻都在更新变化率，欧拉法在一步内沿用起点的变化率。'}换步长后同一步数对应的时刻也会改变。
  </Scene>
}

function Waiting(){
  const [gap,dispatch]=useState(4)
  const [arrival,arrive]=useState(6)
  const second=20-gap
  const mean=(gap**2+second**2)/40
  const wait=arrival===0||arrival===gap||arrival===20?0:arrival<gap?gap-arrival:20-arrival
  const x=(t:number)=>38+t*13.3
  const y=(t:number)=>148-6.1*t
  return <Scene title="班次一样多，平均要多等多久？"
    ask="每 20 分钟重复两段发车间隔。挪动中间班车，再选一个到站时刻，看竖线有多高。"
    desc={'0、'+gap+'、20 分钟发车。第 '+arrival+' 分钟到站要等 '+wait+' 分钟。均匀到站时平均等 '+f(mean)+' 分钟。'}
    diagram={<>
      <text x="17" y="22">等车时长（分钟）</text>
      <path d="M38 35V148H304" stroke="#8cadd1" strokeWidth="1.7" fill="none"/>
      {[5,10,15].map(t=><g key={t}><path d={'M38 '+y(t)+'H304'} stroke="#c5d7eb" strokeDasharray="5 4"/>
        <text x={29} y={y(t)+5} textAnchor="end">{t}</text></g>)}
      {[[0,gap],[gap,20]].map(([start,finish],i)=><g key={i}>
        <path d={'M'+x(start)+' 148V'+y(finish-start)+'L'+x(finish)+' 148Z'} fill={i?'#beecde':'#cfe0ff'} opacity=".87"/>
        <path d={'M'+x(start)+' '+y(finish-start)+'L'+x(finish)+' 148'} stroke={i?green:blue} strokeWidth="2.6"/>
        <circle cx={x(start)} cy={y(finish-start)} r="3" fill="white" stroke={i?green:blue} strokeWidth="1.7"/>
      </g>)}
      {[0,gap,20].map(t=><g key={t}>
        <circle cx={x(t)} cy="148" r="4.5" fill={ink}/>
        <text x={x(t)} y="176" textAnchor="middle">{t}</text>
      </g>)}
      <path d={'M'+x(arrival)+' 148V'+y(wait)} stroke={orange} strokeWidth="4"/>
      <circle cx={x(arrival)} cy={y(wait)} r="5" fill="white" stroke={orange} strokeWidth="3"/>
    </>}
    legend={<><span><i style={{borderColor:ink}}/>横轴为到站分钟数</span></>}
    stats={[[ '这次要等',wait+' 分钟'],['全体平均等',f(mean)+' 分钟']]}
    controls={<>
      <Range name="中间班车发车" min={2} max={18} step={2} value={gap} on={dispatch} unit="分"/>
      <Range name="你到站的时刻" min={0} max={20} value={arrival} on={arrive} unit="分"/>
      <div className="aen-choices"><button type="button" onClick={()=>dispatch(10)}>均匀发车</button><button type="button" onClick={()=>arrive(gap)}>赶上中间班</button></div>
    </>}
    answer={gap===10?'两段各 10 分钟，平均等待最短。':'比均匀发车平均多等 '+f(mean-5)+' 分钟。'}
    math={<>第一段 {gap} 分钟，平均等 {f(gap/2)} 分钟。<br/>第二段 {second} 分钟，平均等 {f(second/2)} 分钟。<br/>合起来为（{gap} × {f(gap/2)} ＋ {second} × {f(second/2)}）÷ 20 ＝ {f(mean)} 分钟。</>}>
    假设大家均匀随机到站，都能上下一班车，正好赶上算等 0 分钟。{gap!==10?'较长那段会接到 '+Math.max(gap,second)*5+'% 的乘客，所以两段不能各算一半。':'两段等长，各接到一半乘客。'}图中两个三角形的总面积除以 20，就是平均等待时间。
  </Scene>
}

export const activities={
  'engineering-friction':Friction,
  'engineering-kcl':NodeBalance,
  'engineering-support':Shelf,
  'engineering-loading':Loading,
  'engineering-pressurecenter':Pressure,
  'engineering-alias':Alias,
  'engineering-timesteps':TimeSteps,
  'engineering-waiting':Waiting,
}
