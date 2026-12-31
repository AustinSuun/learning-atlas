import {useId, useState, type ReactNode} from 'react'
import {ArrowLeftRight, CheckCircle2, Eye, EyeOff, Info, Minus, Plus, ScanLine, TriangleAlert} from 'lucide-react'
import './studioLab.css'

const list=(n:number)=>Array.from({length:n},(_,i)=>i)
const rad=(x:number)=>Math.PI*x/180
const fmt=(v:number,places=1)=>String(Number(v.toFixed(places)))
const sign=(n:number)=>n>0?'＋'+n:n<0?'−'+Math.abs(n):'0'
const blue='#2c5cc2',orange='#d66329',green='#087866',ink='#253f67'
type XY=[number,number]
const coords=(ps:XY[])=>ps.map(p=>p.map(x=>fmt(x,2)).join(',')).join(' ')

function Study({name,ask,children}:{name:string;ask:string;children:ReactNode}){
  return <div className="slb-root">
    <h3>{name}</h3><p className="slb-prompt">{ask}</p>
    {children}
  </div>
}
function Sheet({height,title,width=360,children}:{height:number;width?:number;title:string;children:ReactNode}){
  return <svg role="img" aria-label={title} className="slb-figure" viewBox={'0 0 '+width+' '+height}
    fill={ink} fontSize={16} strokeLinecap="round" strokeLinejoin="round">{children}</svg>
}
function Point({title,kind='info',children}:{title:string;kind?:'info'|'done'|'warn';children:ReactNode}){
  const Badge=kind==='done'?CheckCircle2:kind==='warn'?TriangleAlert:Info
  return <div className={'slb-note slb-'+kind} role="status" aria-atomic="true">
    <Badge size={18} aria-hidden="true"/><div><strong>{title}</strong>{children}</div>
  </div>
}
type ScaleProps={title:string;value:number;min:number;max:number;step?:number;show:string;set:(n:number)=>void}
function Scale({title,value,min,max,step=1,show,set}:ScaleProps){
  const id=useId()
  return <div className="slb-range">
    <label className="slb-range-label" htmlFor={id}><span>{title}</span><b>{show}</b></label>
    <div className="slb-scale">
      <button type="button" onClick={()=>set(Math.max(min,value-step))} disabled={value<=min} aria-label={title+'减少'}><Minus size={17}/></button>
      <input type="range" id={id} aria-label={title} min={min} max={max} step={step} value={value} aria-valuetext={show}
        onChange={e=>set(Number(e.currentTarget.value))}/>
      <button type="button" onClick={()=>set(Math.min(max,value+step))} disabled={value>=max} aria-label={title+'增加'}><Plus size={17}/></button>
    </div>
  </div>
}
function Choice({title,options,value,set}:{title:string;options:string[];value:number;set:(i:number)=>void}){
  return <div role="group" aria-label={title} className="slb-select">
    {options.map((s,i)=><button key={s} type="button" onClick={()=>set(i)} aria-pressed={i===value}>{s}</button>)}
  </div>
}
function Stats({items}:{items:[string,string][]}){
  return <div className="slb-stats">{items.map(([label,v],i)=><div key={label} className={i?'slb-right':'slb-left'}>
    <span>{label}</span><b>{v}</b>
  </div>)}</div>
}
function Guides({on,toggle,show,hide}:{on:boolean;toggle:()=>void;show:string;hide:string}){
  const Badge=on?EyeOff:Eye
  return <button type="button" onClick={toggle} aria-pressed={on}><Badge size={16} aria-hidden="true"/>{on?hide:show}</button>
}

// 两条街互相垂直，保持相机水平。参数 u 是沿各自墙面走过的比例。
function Corner(){
  const [angle,turn]=useState(45)
  const [horizon,raise]=useState(104)
  const [side,choose]=useState(1)
  const [height,fit]=useState(92)
  const [aids,show]=useState(true)
  const c=Math.cos(rad(angle)),s=Math.sin(rad(angle))
  const vp=[180-106*c/s,180+106*s/c]
  function project(wall:number,u:number,y:number):XY{
    const d=1+3.3*u*(wall?c:s)
    return [180+106*3.3*u*(wall?s:-c)/d,horizon+(y-horizon)/d]
  }
  function facade(wall:number){
    const xy=(u:number,y:number)=>project(wall,u,y)
    const rect=(u:number,v:number,t:number,b:number)=>coords([xy(u,t),xy(v,t),xy(v,b),xy(u,b)])
    return <g key={wall}>
      <polygon points={rect(0,1,27,219)} fill={wall?'#f5d3ac':'#f9e8c9'} stroke="#80503c" strokeWidth={1.8}/>
      <polygon points={rect(0,1,27,36)} fill={wall?'#be6043':'#e08054'}/>
      <polygon points={rect(0,1,208,219)} fill="#bb8962"/>
      {[0,1,2].map(i=>{
        const u=.039+i*.33,v=u+.235
        return <g key={i}>
          <polygon points={rect(u,v,53,90)} fill="#fff9e9" stroke="#a77955" strokeWidth={1.4}/>
          <polygon points={rect(u+.018,v-.018,58,85)} fill={wall?'#5483a5':'#7fb4c1'}/>
          <polygon points={rect((u+v)/2-.01,(u+v)/2+.01,56,87)} fill="white"/>
          <polygon points={rect(u,v,167,207)} fill="#547786" stroke="#8f6648" strokeWidth={1.4}/>
          <polygon points={rect(u-.008,v+.008,164,175)} fill={wall?'#3d9386':'#53b1a2'}/>
        </g>
      })}
      <polygon points={rect(.06,.79,112,154)} fill={wall?'#406784':'#6292af'} stroke="#714b3d" strokeWidth={1.5}/>
      {[.22,.47].map(x=><polygon key={x} points={rect(x,x+.016,113,153)} fill="#f5e7d0"/>)}
      {wall!==side&&<polygon points={rect(.036,.83,153,159)} fill="#926047"/>}
    </g>
  }
  const a=project(side,.05,155),b=project(side,.82,155)
  const actualY=234-height,goal=Math.round(234-b[1])
  const miss=height-goal,done=Math.abs(miss)<=1
  const marker=done?green:'#b44121'
  const yAtVp=a[1]+(actualY-a[1])*(vp[side]-a[0])/(b[0]-a[0])
  const sideName=side?'右墙':'左墙'
  return <Study name="给转角小楼装窗台" ask="亮线靠墙角的一头固定。调另一头的高度，让窗台和同一面墙的屋檐朝同一点收拢。">
    <Sheet height={236} title={sideName+'的窗台外端'+(done?'对齐了屋檐方向':(miss>0?'偏高':'偏低')+Math.abs(miss)+'格')}>
      <rect width="360" height="236" fill="#e2f0ff"/>
      <path d={'M0 '+horizon+'H360V236H0Z'} fill="#e4ebdb"/>
      <path d="M0 195L180 149L360 195V236H0Z" fill="#c2d4de"/>
      {aids&&<path d={'M0 '+horizon+'H360'} stroke="#7389a9" strokeWidth="1.3" strokeDasharray="4 4"/>}
      {facade(0)}{facade(1)}
      {aids&&vp.map((x,i)=><g key={i}>
        {[27,219].map(y=><line key={y} x1="180" y1={y} x2={x} y2={horizon} stroke={blue} strokeDasharray="5 4" strokeWidth="1.7"/>)}
        <circle cx={x} cy={horizon} r={side===i?6.2:4.5} fill={side===i?green:blue} stroke="white" strokeWidth="2"/>
        <text x={x} y={horizon-14} textAnchor="middle" fill={side===i?green:blue}>{i?'右':'左'}</text>
      </g>)}
      {aids&&<>
        <line x1={b[0]} y1={actualY} x2={vp[side]} y2={yAtVp} stroke={marker} strokeWidth={2.3} strokeDasharray="5 4"/>
        <line x1={a[0]} y1={a[1]} x2={vp[side]} y2={horizon} stroke={green} strokeWidth={2} strokeDasharray="3 5"/>
      </>}
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={actualY} stroke="white" strokeWidth={8}/>
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={actualY} stroke={marker} strokeWidth={4}/>
      <circle cx={a[0]} cy={a[1]} r="4.5" fill={ink} stroke="white" strokeWidth="2"/>
      <circle cx={b[0]} cy={actualY} r="6" fill={marker} stroke="white" strokeWidth="2"/>
    </Sheet>
    <p className="slb-caption">{aids?'蓝虚线沿屋檐和墙脚延长，绿虚线从窗台固定端出发。':'隐藏延长线后，先看窗台的倾斜方向。'}</p>
    <div className="slb-tools">
      <Choice title="安装位置" options={['左墙','右墙']} value={side} set={choose}/>
      <Guides on={aids} toggle={()=>show(!aids)} show="显示辅助线" hide="隐藏辅助线"/>
    </div>
    <Scale title="窗台外端" min={54} max={165} value={height} set={fit} show={height+' 格高'}/>
    <Scale title="转角朝向" min={34} max={56} value={angle} set={turn} show={angle+'°'}/>
    <Scale title="视平线高度" min={90} max={152} step={2} value={234-horizon} set={v=>raise(234-v)} show={234-horizon+' 格高'}/>
    <Point kind={done?'done':'info'} title={done?sideName+'窗台已对齐，误差在一格内。':sideName+'外端'+(miss>0?'偏高':'偏低')+'约 '+Math.abs(miss)+' 格。'}>
      {done?'调一调视平线，再看同一侧的屋檐和窗台。现实中平行的边即使高低不同，也朝同一消失点收拢。':
        '把外端往'+(miss>0?'下':'上')+'移，试着让延长线穿过'+(side?'右':'左')+'侧的点。两墙朝向不同，不能共用同一个点。'}
    </Point>
  </Study>
}

// 平面坐标以米为单位，柱子在深度 2，箱子在深度 5。俯视图和取景框共用同一位置。
function Parallax(){
  const [shift,move]=useState(0)
  const [yaw,pan]=useState(0)
  const [wide,widen]=useState(0)
  const [trace,toggle]=useState(true)
  const eye=shift/10,half=wide?.5:.3
  const clearance=Math.abs(eye*.6)-half
  const blocked=clearance<=1e-8
  const t=rad(yaw),c=Math.cos(t),s=Math.sin(t)
  function project(x:number,d:number,y:number):XY{
    const z=(x-eye)*s+d*c
    return [180+152*((x-eye)*c-d*s)/z,85-152*y/z]
  }
  function surface(left:number,right:number,d:number,top:number,bottom:number){
    return coords([project(left,d,top),project(right,d,top),project(right,d,bottom),project(left,d,bottom)])
  }
  const [starX,starY]=project(0,5,0)
  const plan=(x:number)=>180+78*x
  const px=plan(eye)
  const ray=blocked?'#a7441f':green
  const change=shift===0?'正中':(shift<0?'向左 ':'向右 ')+Math.abs(shift*10)+' 厘米'
  const aim=yaw===0?'正前方':(yaw<0?'向左 ':'向右 ')+Math.abs(yaw)+'°'
  return <Study name="门柱后面藏着什么？" ask="木箱正中贴着一颗星。先原地转动镜头，再横移相机。比较哪种办法能看见星的中心。">
    <Sheet height={319} title={'取景框和俯视图。相机'+change+'，镜头'+aim+'。星心'+(blocked?'被门柱挡住':'已经露出')}>
      <rect width="360" height="168" fill="#deeff8"/>
      <g transform={'translate('+(-152*Math.tan(t))+' 0)'}>
        <circle cx="296" cy="31" r="17" fill="#ffe18a"/>
        <path d="M-58 76Q42 34 115 65T238 65T418 55V112H-58Z" fill="#9bceb2"/>
      </g>
      <path d="M0 85H360V168H0Z" fill="#ecdbbc"/>
      {[-2,-1,0,1,2].map(x=><polyline key={x} points={coords([project(x,2,-1),project(x,16,-1)])} stroke="#cfbc9c" strokeWidth="1.5" fill="none"/>)}
      {[3,5,8,11].map(z=><polyline key={z} points={coords([project(-3,z,-1),project(3,z,-1)])} stroke="#cfbc9c" strokeWidth="1.5" fill="none"/>)}
      <polygon points={surface(-1.36,1.36,5,.98,-1)} fill="#edac62" stroke="#945331" strokeWidth="2.3"/>
      <polygon points={surface(-1.20,1.20,5,.75,-.76)} fill="#facc87" stroke="#a96b3a" strokeWidth="1.5"/>
      {[-.68,0,.68].map(x=><polyline key={x} points={coords([project(x,5,.74),project(x,5,-.75)])} stroke="#d0955a" fill="none" strokeWidth="1.6"/>)}
      <polygon points={coords(list(10).map(i=>{
        const r=i%2?.238:.47
        return project(r*Math.sin(i*Math.PI/5),5,r*Math.cos(i*Math.PI/5))
      }))} fill={blue} stroke="#fff5d7" strokeWidth="2"/>
      <circle cx={starX} cy={starY} r="2.5" fill="white"/>
      <polygon points={surface(-half,half,2,1.5,-1)} fill="#547686" stroke="#304e60" strokeWidth="2"/>
      <polygon points={surface(-half+.06,half-.06,2,1.5,-.75)} fill="#82a9ae"/>
      <polygon points={surface(-half,half,2,.8,.66)} fill="#d1e4de"/>
      <rect y="168" width="360" height="151" fill="#f8fbff"/>
      <path d="M0 168H360" stroke="#b3cde4" strokeWidth="2"/>
      <text x="11" y="192" fill="#415b7f">俯视</text>
      <rect x={plan(-1.36)} y="182" width={2.72*78} height="12" rx="3" fill="#e8ab69" stroke="#946441" strokeWidth="1.4"/>
      <circle cx="180" cy="194" r="5.5" fill={blue} stroke="white" strokeWidth="1.5"/>
      <path d="M76 289H284" stroke="#aed0dd" strokeDasharray="5 5" strokeWidth="2"/>
      <g transform={'translate('+px+' 289) rotate('+(Math.atan2(78*s,19*c)*180/Math.PI)+')'}>
        <path d="M0 0L-39-56L39-56Z" fill="#a9c3f6" opacity=".27"/>
        <path d="M0 0V-52M-5-46L0-54L5-46" fill="none" stroke={blue} strokeWidth="2.4"/>
        <rect x="-15" y="0" width="30" height="19" rx="4" fill={ink}/>
        <rect x="-8" y="-4" width="16" height="8" rx="2" fill="#416795"/>
        <path d="M-7 10H7" stroke="white" strokeWidth="2"/>
      </g>
      {trace&&<>
        <line x1={px} y1="289" x2="180" y2="194" stroke={ray} strokeWidth="2.7" strokeDasharray="5 4"/>
        <circle cx={plan(eye*.6)} cy="251" r="4" fill={ray}/>
      </>}
      <rect x={plan(-half)} y="246" width={half*156} height="10" rx="3" fill="#597c88" stroke="#294756" strokeWidth="1.5"/>
      <path d={'M'+(184+half*78)+' 251H293'} stroke="#597c88" strokeWidth="1.5" strokeDasharray="2 5"/>
      <text x="320" y="257" textAnchor="middle" fill="#385c69">门柱</text>
      <text x="11" y="307" fontSize="14">机位</text>
    </Sheet>
    <p className="slb-caption">蓝箭头是镜头朝向，{trace?'虚线连相机和星心。':'下图是从上方看到的位置。'}俯视图把前后距离压短了。</p>
    <Scale title="原地转镜" value={yaw} min={-16} max={16} step={2} show={aim} set={pan}/>
    <Scale title="横移相机" value={shift} min={-13} max={13} show={change} set={move}/>
    <div className="slb-tools">
      <Choice title="门柱宽度" options={['窄柱','宽柱']} value={wide} set={widen}/>
      <Guides on={trace} toggle={()=>toggle(!trace)} show="显示视线" hide="隐藏视线"/>
    </div>
    <Point kind={blocked?'info':'done'} title={blocked?'星心仍被挡住了。':'星心露出来了。'}>
      {blocked?'原地摇镜头，星心和相机之间的直线仍碰到门柱。把相机向旁边再挪一挪。':'近处门柱相对远处木箱挪得更多。保持机位，再转镜头，检查星心是否仍看得见。'}
      这里用固定镜头中心来模拟摇摄。
    </Point>
  </Study>
}

function Core(){
  const [thick,trim]=useState(4)
  const [offset,shift]=useState(-2)
  const [vertical,change]=useState(0)
  const [rule,toggle]=useState(true)
  const left=thick+offset,right=thick-offset
  const outer=90,inner=outer-thick*7.5,cx=180+offset*7.5
  const edges=[90,cx-inner,cx+inner,270]
  const uniform=offset===0
  const empty=left===0||right===0
  const side=offset<0?'左':'右'
  function width(value:number){trim(value);shift(Math.min(value,Math.max(-value,offset)))}
  return <Study name="内芯偏一点，器壁差多少？" ask="外范内径固定为 24 毫米。左右移动内芯，观察金色器壁的变化。再把内芯缩小，看看两侧厚度之和。">
    <Sheet height={239} title={(vertical?'纵剖':'横剖')+'示意图。左壁 '+left+' 毫米，右壁 '+right+' 毫米。'}>
      <rect width="360" height="239" fill="#fff8eb"/>
      {vertical?<g>
        <path d="M59 35H90V188H270V35H301V218H59Z" stroke="#8e7262" strokeWidth="2" fill="#b99f87"/>
        <path d="M90 35H270V188H90Z" fill="#e7a24d" stroke="#915621" strokeWidth="2"/>
        <rect x={cx-inner} y="16" width={inner*2} height="147" rx="2" fill="#aad7d2" stroke="#306963" strokeWidth="2"/>
        <path d="M180 9V217" stroke="#986837" strokeDasharray="4 5" strokeWidth="1.6"/>
        <text x={cx} y="76" textAnchor="middle" fill="#1c554f">内芯</text>
        <text x="180" y="210" textAnchor="middle" fill="#39291e">外范</text>
      </g>:<g>
        <circle cx="180" cy="119" r="112" fill="#baa188" stroke="#896e5d" strokeWidth="2"/>
        <circle cx="180" cy="119" r={outer} fill="#e9a449" stroke="#8e5424" strokeWidth="2"/>
        <circle cx={cx} cy="119" r={inner} fill="#a4d5cf" stroke="#2a6c66" strokeWidth="2"/>
        <path d="M180 6V231" stroke="#825732" strokeWidth="1.5" strokeDasharray="4 5"/>
        <text x={cx} y="103" textAnchor="middle" fill="#174f4b">内芯</text>
        <text x="180" y="225" textAnchor="middle" fill="#39291e">外范</text>
      </g>}
      <circle cx={cx} cy="119" r="4.8" fill="#176d64" stroke="white" strokeWidth="1.5"/>
      {rule&&[0,1].map(i=>{
        const a=edges[2*i],b=edges[2*i+1],mid=(a+b)/2,color=i?'#993612':blue
        const x=i?326:34
        return <g key={i}>
          <path d={'M'+a+' 107V131M'+a+' 119H'+b+'M'+b+' 107V131'} stroke={color} strokeWidth="2.6" fill="none"/>
          <path d={'M'+mid+' 121L'+x+' 150'} stroke={color} strokeWidth="1.5" strokeDasharray="3 4"/>
          <rect x={x-25} y="146" width="50" height="30" rx="7" fill="#fff" stroke={color} strokeWidth="1.6"/>
          <text x={x} y="167" textAnchor="middle" fontSize="19" fill={color}>{i?right:left}</text>
        </g>
      })}
    </Sheet>
    <p className="slb-caption">绿块是内芯，金色是留给器壁的间隙。沿水平线量，单位是毫米。</p>
    <div className="slb-tools">
      <Choice title="切面" options={['横剖','纵剖']} value={vertical} set={change}/>
      <Guides on={rule} toggle={()=>toggle(!rule)} show="标尺寸" hide="藏尺寸"/>
    </div>
    <Scale title="内芯偏移" min={-thick} max={thick} value={offset} set={shift}
      show={uniform?'居中':(offset<0?'向左 ':'向右 ')+Math.abs(offset)+' 毫米'}/>
    <Scale title="内芯直径" min={10} max={20} step={2} value={24-2*thick} set={d=>width((24-d)/2)} show={24-2*thick+' 毫米'}/>
    <Stats items={[['左壁',left+' 毫米'],['右壁',right+' 毫米']]}/>
    <Point kind={empty?'warn':uniform?'done':'info'} title={'两侧合计 '+left+' ＋ '+right+' ＝ '+2*thick+' 毫米。'}>
      {empty?side+'侧两面碰在一起，已没有留给器壁的间隙。请向中间移回一些。':
        uniform?'内芯居中，两侧一样厚。把它移一毫米，看左右各变了多少。':
        '内芯向'+side+'偏 '+Math.abs(offset)+' 毫米，这边就薄了同样多，另一边等量增厚。'}
      总间隙等于外范内径减内芯直径。只比较直壁段，内芯偏移最多到碰壁为止。
    </Point>
  </Study>
}

const banks=['近岸','对岸']
function Shot({fromFar,turned,second,t}:{fromFar:boolean;turned:boolean;second:boolean;t:number}){
  const dir=second&&turned?-1:1
  const facing=dir*(fromFar?-1:1)
  const x=99+facing*(t/100-.5)*88
  return <Sheet width={198} height={122} title={(second?'第二镜，':'第一镜，')+(fromFar?'对岸拍摄，':'近岸拍摄，')+(facing>0?'船向画右':'船向画左')}>
    <rect width="198" height="122" fill={fromFar?'#e8f6ff':'#fff1d7'}/>
    <circle cx={fromFar?146:38} cy="21" r="12" fill="#ffc567"/>
    <path d={fromFar?'M0 32Q28 9 65 27T136 25T198 32V53H0Z':'M0 26Q40 35 63 17T137 29T198 19V53H0Z'} fill={fromFar?'#a2cfc0':'#a0c9aa'}/>
    <rect y="42" width="198" height="80" fill="#8acbd8"/>
    {[11,49,126,163].map((p,i)=><path key={p} d={'M'+p+' '+(50+i%2*5)+'h18m-3 43h13'} stroke="#d5f8fb" strokeWidth="2"/>)}
    <g transform={'translate('+x+' 83) scale('+facing+' 1)'}>
      <path d="M-25-21V-32H-18V-21" stroke="#364c76" strokeWidth="2" fill="#ef8453"/>
      <path d="M-29-11V-26H10L19-11Z" fill="white" stroke="#365673" strokeWidth="2"/>
      <path d="M-24-22H-15V-15H-24ZM-10-22H0V-15H-10ZM5-22H9L13-15H5Z" fill="#407697"/>
      <path d="M-35-12H37L22 3H-24Z" fill="#df6632" stroke="#993e24" strokeWidth="2"/>
      <path d="M-20-7H28" stroke="#fff5db" strokeWidth="3"/>
      <path d="M-33 3Q-45-2-49 4M-24 7L-38 9" fill="none" stroke="white" strokeWidth="2"/>
      <path d="M-15 24H16M10 19L16 24L10 29" stroke="#16365b" strokeWidth="3" fill="none"/>
    </g>
  </Sheet>
}
function Axis(){
  const [first,reframe]=useState(0)
  const [second,cut]=useState(1)
  const [reverse,turn]=useState(false)
  const [position,seek]=useState(50)
  const cross=first!==second
  const flip=cross!==reverse
  const sides=[first,second]
  const directions=[first===0,second===(reverse?1:0)]
  return <Study name="换个岸拍，船掉头了吗？" ask="俯视图标出同一条船先后经过的两处位置。给两镜各选一处机位，再拖动进度，比较两幅画里的方向。">
    <Sheet height={143} title={'第一镜在'+banks[first]+'，第二镜在'+banks[second]+'。船在两镜间'+(reverse?'掉头':'保持原方向')}>
      <rect width="360" height="143" fill="#f6eacd"/>
      <rect y="36" width="360" height="71" fill="#c5e9f1"/>
      <text x="10" y="24" fontSize="16">对岸</text>
      <text x="10" y="131" fontSize="16">近岸</text>
      <path d="M12 72H348" stroke="#4a8ca8" strokeDasharray="6 5" strokeWidth="2"/>
      {sides.map((bank,i)=>{
        const x=i?263:97, y=bank?17:126
        const d=i&&reverse?-1:1
        return <g key={i}>
          <path d={'M'+x+' '+y+'L'+(x-40)+' '+(bank?84:59)+'H'+(x+40)+'Z'} fill="#567cb0" opacity=".17"/>
          <rect x={x-14} y={y-13} width="28" height="26" rx="7" fill={ink}/>
          <path d={'M'+(x-7)+' '+(y+(bank?13:-13))+'h14'} stroke={blue} strokeWidth="5"/>
          <text x={x} y={y+5} fill="white" textAnchor="middle" fontSize="15">{i+1}</text>
          <g transform={'translate('+(x+d*(position/100-.5)*63)+' 72) scale('+d+' 1)'}>
            <path d="M-23-9H9Q18-8 25 0Q18 8 9 9H-23Z" fill="#e97e44" stroke="#ab4825" strokeWidth="1.7"/>
            <rect x="-15" y="-6" width="17" height="12" rx="2" fill="#fff4db" stroke="#885740"/>
            <path d="M29 0H43M39-4L43 0L39 4" stroke="#235784" strokeWidth="2.6" fill="none"/>
          </g>
        </g>
      })}
    </Sheet>
    <div className="slb-shots">
      {sides.map((v,i)=><div className="slb-shot" key={i}>
        <strong>第{i+1}镜 <span>向画{directions[i]?'右':'左'}</span></strong>
        <Shot fromFar={v===1} turned={reverse} second={i===1} t={position}/>
        <Choice title={'第'+(i+1)+'镜机位'} options={banks} value={v} set={i?cut:reframe}/>
      </div>)}
    </div>
    <Scale title="两镜同步进度" min={0} max={100} step={5} show={position+'%'} value={position} set={seek}/>
    <div className="slb-tools">
      <button type="button" aria-pressed={reverse} onClick={()=>turn(!reverse)}>
        <ArrowLeftRight size={16} aria-hidden="true"/>{reverse?'船已掉头，改回直行':'让船在两镜间掉头'}
      </button>
    </div>
    <Point kind={cross?'warn':'done'} title={(cross?'跨过航线':'机位同侧')+'，银幕方向'+(flip?'反了。':'相同。')}>
      {cross?reverse?'船真的掉了头，机位也换岸，左右又翻了一次。若没有过渡，观众反而可能以为船没转弯。':
        '船沿航线前进，拍摄位置换岸却让画面左右对调。试把两镜放在同一岸，看误会能否消失。':
        reverse?'机位没有跨轴，方向改变来自船真的转弯。拍下转弯过程，能让观众跟上变化。':
        '船没有掉头，保持在航线同一侧拍摄，前后两镜读到的行进方向一致。试换一处机位。'}
    </Point>
  </Study>
}

function Division(){
  const [beat,setBeat]=useState(600)
  const [part,width]=useState(3)
  const [cursor,seek]=useState(3)
  const tick=beat/6
  const answer=part===2
  const end=part*3
  const unit=part*tick
  const total=end*tick
  const x=(t:number)=>22+34*t
  const within=(span:number,count:number)=>cursor>=span*count?'已走完':('第 '+(Math.floor(cursor/span)+1)+' 份')
  const simultaneous=cursor%3===0&&cursor%part===0&&cursor<=end&&cursor<=6
  return <Study name="三个小格能住进一拍吗？" ask="上排把一拍平分成两份。下排想装进三份，先改变每份长度，再沿时间尺检查两排的分界。">
    <Sheet height={215} title={'一拍 '+beat+' 毫秒。上排两份共一拍，下排三份共 '+total+' 毫秒。时间尺停在 '+cursor*tick+' 毫秒。'}>
      <rect width="360" height="215" fill="#f8fbff"/>
      <rect x={x(6)} y="35" width={x(9)-x(6)} height="144" fill="#fff0d6"/>
      <text x={x(0)} y="23" fill={ink}>起点</text>
      <text x={x(6)} y="23" textAnchor="middle" fill={ink}>一拍结束</text>
      <text x={x(9)} y="23" textAnchor="end" fill="#835121" fontSize="14">下一拍</text>
      {list(10).map(i=><line key={i} x1={x(i)} x2={x(i)} y1="35" y2="177" stroke={i===6?'#96611d':'#c7d7ea'} strokeWidth={i===6?2.3:1} strokeDasharray={i===6?'4 4':undefined}/>)}
      {[3,part].map((v,row)=>{
        const y=row?116:49
        return <g key={row}>
          {list(row?3:2).map(i=>{
            const active=cursor>=i*v&&cursor<(i+1)*v
            return <g key={i}>
              <rect x={x(i*v)+2} y={y} width={v*34-4} height="44" rx="8"
                stroke={row?'#b45424':blue} strokeWidth={active?2.5:1.4} fill={row?(active?'#f7b36f':'#ffdfb9'):(active?'#a1c2ff':'#dae9ff')}/>
              <text x={x(i*v+v/2)} y={y+28} textAnchor="middle" fontSize="18" fill={row?'#713314':'#123f94'}>{i+1}</text>
            </g>
          })}
        </g>
      })}
      <path d={'M'+x(cursor)+' 35V174'} stroke={ink} strokeWidth="2.6"/>
      <path d={'M'+(x(cursor)-6)+' 30h12l-6 9Z'} fill={ink}/>
      <path d={'M'+x(0)+' 176H'+x(9)} stroke="#8ea8cb" strokeWidth="1.6"/>
      {list(10).map(i=><line key={i} x1={x(i)} x2={x(i)} y1={176} y2={i%3===0?187:181} stroke={ink} strokeWidth={1.3}/>)}
      {[0,3,6,9].map(i=><text key={i} x={x(i)} y="205" textAnchor="middle" fontSize="15">{i*tick}</text>)}
    </Sheet>
    <p className="slb-caption">时间尺的单位是毫秒。每小格 {tick} 毫秒，色块中的数字表示第几份。</p>
    <Scale title="一拍时长" value={beat} set={setBeat} min={480} max={1200} step={60} show={beat+' 毫秒'}/>
    <Scale title="下排每份" value={part} min={1} max={3} show={unit+' 毫秒'} set={width}/>
    <Scale title="时间尺位置" value={cursor} min={0} max={9} show={cursor*tick+' 毫秒'} set={seek}/>
    <Stats items={[['上排每份 '+beat/2+' 毫秒',within(3,2)],['下排每份 '+unit+' 毫秒',within(part,3)]]}/>
    <Point kind={answer?'done':'info'} title={unit+' × 3 ＝ '+total+' 毫秒，'+(answer?'正好一拍。':(total>beat?'多了 ':'还差 ')+Math.abs(total-beat)+' 毫秒。')}>
      {answer?'三连音把同一拍均分成三份，每份是普通八分时值的三分之二。'+(simultaneous?'黑线停在两排共同的边界。':cursor>6?'黑线已走进下一拍，两排都在上一拍末结束。':'两排的内部分界不重合，只有拍头和拍尾对齐。'):
        '这里以四分音符为一拍。试着把下排每份'+(total>beat?'缩短':'加长')+'，让最后一块的右边刚好落在拍尾。'}
    </Point>
  </Study>
}

function Spectrum(){
  const [gain,amplify]=useState(2)
  const [second,adjust]=useState(3)
  const [third,combine]=useState(6)
  const [ratios,normalize]=useState(0)
  const [wave,draw]=useState(false)
  const a=[10,6,2],b=[10,second,third]
  const same=second===6&&third===2
  const raw=[a,b.map(k=>k*gain)]
  const displayed=raw.map(values=>values.map(k=>ratios?k/values[0]:k))
  const peak=ratios?1:30
  const y=(k:number)=>175-119*k/peak
  const trace=(values:number[])=>coords(list(181).map(i=>{
    const x=i/180
    const displacement=values.reduce((sum,k,n)=>sum+k*Math.sin(2*Math.PI*(n+1)*x),0)/values[0]
    return [21+x*318,274-displacement*19]
  }))
  return <Study name="哪座峰只跟着增益变高？" ask="甲乙的基频都是 200 赫兹。先把乙的所有读数一起放大，再单独调节两座高次峰，看相对高度怎样变。">
    <div className="slb-tools"><Choice title="比较尺度" options={['原始幅值','各自基频为 1']} value={ratios} set={normalize}/></div>
    <Sheet height={wave?342:217} title={(ratios?'相对':'原始')+'幅值。甲 '+displayed[0].join('、')+'，乙 '+displayed[1].join('、')+'。依次为 200、400、600 赫兹。'}>
      <rect width="360" height="217" fill="#f7fbff"/>
      <text x="12" y="23" fontSize="15">{ratios?'各峰幅值 ÷ 本组基频幅值':'线性幅值'}</text>
      {list(5).map(i=><line key={i} x1="18" y1={y(peak*i/4)} x2="342" y2={y(peak*i/4)}
        stroke="#c8d9eb" strokeDasharray="4 4" strokeWidth="1.3"/>)}
      {a.map((_,i)=>{
        const cx=68+i*112
        return <g key={i}>
          {displayed.map((values,j)=>{
            const v=values[i],barX=cx+(j?2:-39)
            return <g key={j}>
              <rect x={barX} y={y(v)} width="37" height={Math.max(0,175-y(v))} rx="4" fill={j?orange:blue}/>
              <text x={barX+18.5} y={y(v)-6} textAnchor="middle" fill={j?'#943711':'#19489c'} fontSize="17">{fmt(v,2)}</text>
            </g>
          })}
          <text x={cx} y={201} textAnchor="middle" fontSize="16">{(i+1)*200} Hz</text>
        </g>
      })}
      <path d="M13 175H347" stroke="#708eae" strokeWidth="1.5"/>
      {wave&&<>
        <rect x="10" y="219" width="340" height="112" rx="10" fill="#f4f8fc"/>
        <path d="M21 274H339M180 228V320" stroke="#aec1dd" strokeDasharray="4 4" strokeWidth="1.6"/>
        <polyline points={trace(a)} stroke={blue} fill="none" strokeWidth="3.6"/>
        <polyline points={trace(b)} stroke={orange} fill="none" strokeWidth="2.5" strokeDasharray="6 4"/>
        <text x="16" y="328" fontSize="14">0</text>
        <text x="339" y="328" textAnchor="end" fontSize="14">5 毫秒</text>
      </>}
    </Sheet>
    <div className="slb-spectrum"><span><i/>甲在左，固定</span><span><i/>乙在右，可调</span></div>
    {wave&&<p className="slb-caption">下图为一个周期。三项同相起步，基频幅值统一为 1，甲实线、乙虚线。</p>}
    <Scale title="乙的整体增益" value={gain} min={1} max={3} set={amplify} show={gain+' 倍'}/>
    <Scale title="乙的二次谐波" value={second} min={0} max={9} set={adjust} show={'基频的 '+second*10+'%'}/>
    <Scale title="乙的三次谐波" value={third} min={0} max={9} set={combine} show={'基频的 '+third*10+'%'}/>
    <div className="slb-tools"><Guides on={wave} toggle={()=>draw(!wave)} show="看相对波形" hide="收起波形"/></div>
    <div className="slb-equations">
      <div>乙的 400 Hz 峰　{raw[1][1]} ÷ {raw[1][0]} ＝ <b>{fmt(second/10)}</b></div>
      <div>乙的 600 Hz 峰　{raw[1][2]} ÷ {raw[1][0]} ＝ <b>{fmt(third/10)}</b></div>
    </div>
    <Point kind={same?'done':'info'} title={same?'两组的三项相对幅值相同。':'同一音高，谐波比例仍有差别。'}>
      {same?'调乙的整体增益，再对照两种尺度。三个峰同乘一个数，分子分母一起变，比值就不变。':
        '甲的两项比例是 0.6 和 0.2。调乙的两项到相同比例，看看只改增益能不能做到。'}
      三座峰没有记录起音、噪声等细节，不能据此认定音色相同。
    </Point>
  </Study>
}

function Pipes(){
  const [open,setOpen]=useState(60)
  const [closed,setClosed]=useState(60)
  const [phase,setPhase]=useState(2)
  const [whole,show]=useState(false)
  const length=[open,closed]
  const lambda=[2*open,4*closed]
  const frequencies=lambda.map(cm=>34000/cm)
  const match=lambda[0]===lambda[1],equal=open===closed
  function diagram(i:number){
    const y=66+126*i
    const distance=length[i]*2.82
    const k=i?Math.PI/2:Math.PI
    const displacement=(x:number)=>i?Math.sin(k*x):-Math.cos(k*x)
    const outline=(dir:number)=>coords(list(81).map(j=>[37+distance*j/80,y-23*dir*displacement(j/80)]))
    const wallColor=i?'#ab5422':'#235394'
    const nodeX=37+(i?0:distance/2)
    return <g key={i}>
      <text x="13" y={y-41} fill={wallColor}>{i?'左闭右开':'两端开口'} · {length[i]} 厘米</text>
      <text x="347" y={y-41} textAnchor="end" fill={wallColor}>{fmt(frequencies[i])} Hz</text>
      <rect x="37" y={y-29} width={distance} height="58" fill={i?'#fff0d9':'#e4f0ff'}/>
      <path d={'M37 '+(y-29)+'h'+distance+'M37 '+(y+29)+'h'+distance} stroke={wallColor} strokeWidth="4" fill="none"/>
      {i===1&&<line x1="37" x2="37" y1={y-29} y2={y+29} stroke={wallColor} strokeWidth="6"/>}
      <line x1="37" x2={37+distance} y1={y} y2={y} stroke="#7a92a5" strokeDasharray="4 4" strokeWidth="1.5"/>
      {[-1,1].map(d=><polyline key={d} points={outline(d)} stroke={wallColor} strokeWidth="1.4" strokeDasharray="4 5" opacity=".55" fill="none"/>)}
      <polyline points={outline(phase-1)} stroke={wallColor} strokeWidth="3.3" fill="none"/>
      <circle cx={nodeX} cy={y} r="5" stroke="#fff" strokeWidth={1.6} fill="#354356"/>
      {[...(i?[]:[0]),1].map(edge=><circle key={edge} cx={37+edge*distance} cy={y-23*(phase-1)*displacement(edge)} r="5.5" fill="#fff" stroke={wallColor} strokeWidth="2.6"/>)}
      <text x={nodeX} y={y+50} textAnchor="middle" fill="#354356">节</text>
      {[...(i?[]:[0]),1].map(edge=><text key={edge} x={37+edge*distance} y={y+50} textAnchor="middle" fill={wallColor}>腹</text>)}
    </g>
  }
  return <Study name="封住一端，要多长才能同频？" ask="比较两根理想直管的最低共振。改变管长，让频率相同，再试两管等长时的结果。">
    <Sheet height={whole?365:256} title={'两端开口管长 '+open+' 厘米，最低共振约 '+fmt(frequencies[0])+' 赫兹。一端封闭管长 '+closed+' 厘米，约 '+fmt(frequencies[1])+' 赫兹。'}>
      <rect width="360" height="256" fill="#f8fbff"/>
      {[0,1].map(diagram)}
      <path d="M12 128H348" stroke="#d3e0ef" strokeWidth="1.5"/>
      {whole&&<>
        <text x="14" y="277" fontSize={15}>拼成一整个波长</text>
        {lambda.map((cm,i)=><g key={i}>
          {list(i?4:2).map(j=><rect key={j} x={16+j*length[i]*.62} y={288+i*32} width={length[i]*.62} height="23" rx={2}
            fill={i?orange:blue} opacity={j%2?.63:1} stroke="white" strokeWidth="1.4"/>)}
          <text x="348" y={306+i*32} textAnchor="end" fontSize={15}>{cm} 厘米</text>
        </g>)}
      </>}
    </Sheet>
    <p className="slb-caption">实心点是位移波节，空心点是波腹。曲线的上下表示空气沿管来回的位移。下方按钮按右端的位移切换。</p>
    <div className="slb-tools"><Choice title="各管在自身周期内的位移" options={['反向最大','过零','正向最大']} value={phase} set={setPhase}/></div>
    <Scale title="开管长度" min={30} max={100} step={10} show={open+' 厘米'} value={open} set={setOpen}/>
    <Scale title="单端闭管长度" min={15} max={100} step={5} show={closed+' 厘米'} value={closed} set={setClosed}/>
    <div className="slb-tools">
      <button type="button" onClick={()=>setClosed(open)} disabled={equal}><ScanLine size={15} aria-hidden="true"/>两管等长</button>
      <Guides on={whole} toggle={()=>show(!whole)} show="拼整波" hide="收起整波"/>
    </div>
    <div className="slb-equations">
      <div><b className="slb-a">开管</b>　波长 2 × {open} ＝ {lambda[0]} 厘米</div>
      <div><b className="slb-b">闭管</b>　波长 4 × {closed} ＝ {lambda[1]} 厘米</div>
    </div>
    <Point kind={match?'done':'info'} title={match?'两管波长相同，最低共振频率相同。':equal?'两管等长，单端闭管的频率只有一半。':
      '单端闭管的频率较'+(frequencies[1]<frequencies[0]?'低，试着缩短它。':'高，试着加长它。')}>
      开管容纳半波，单端闭管容纳四分之一波。声速取每秒 340 米，除以波长（米）得到赫兹数。这里只比较最低模态，忽略管口修正。
    </Point>
  </Study>
}

function Beat(){
  const [base,setBase]=useState(0)
  const [delta,tune]=useState(3)
  const [saved,keep]=useState<number|null>(null)
  const reference=base?440:300
  const f=reference+delta,rate=Math.abs(delta)
  const same=saved!==null&&rate===Math.abs(saved)
  const direction=saved!==null&&Math.abs(delta-saved)===1
  const x=(n:number)=>180+24*n
  const amplitude=(difference:number)=>coords(list(301).map(i=>{
    const time=i/300
    return [24+time*312,139-93*Math.abs(Math.cos(Math.PI*difference*time))]
  }))
  const interval=rate?'约 '+fmt(1/rate,3)+' 秒':'无周期起伏'
  const sides=rate?(reference-rate)+' 或 '+(reference+rate)+' 赫兹':reference+' 赫兹'
  return <Study name="同样的拍频，究竟偏高还是偏低？" ask="两个等幅纯音叠加。留下当前曲线，先把待测音移到参照另一侧，再试着只调高 1 赫兹。">
    <div className="slb-tools">
      <Choice title="固定参照" options={['参照 300 Hz','参照 440 Hz']} value={base} set={n=>{setBase(n);keep(null)}}/>
    </div>
    <Sheet height={271} title={'一秒内有 '+rate+' 次完整强弱起伏。待测 '+f+' 赫兹，参照 '+reference+' 赫兹。'+(saved===null?'':'对照为 '+(reference+saved)+' 赫兹。')}>
      <rect width="360" height="271" fill="#f9fbff"/>
      <text x="14" y="23" fontSize="15">相对振幅</text>
      <text x="346" y="23" textAnchor="end" fill={blue} fontSize="15">{rate?'一秒 '+rate+' 个周期':'相等频率'}</text>
      {[46,92.5,139].map(y=><line key={y} x1="24" x2="336" y1={y} y2={y} stroke="#d2dfef" strokeWidth="1.5"/>)}
      {list(5).map(i=><g key={i}>
        <path d={'M'+(24+78*i)+' 39V147'} stroke="#aec6df" strokeDasharray="3 4" strokeWidth="1.5"/>
        <text x={24+78*i} y="163" textAnchor="middle" fontSize="14">{i===4?'1 秒':i/4}</text>
      </g>)}
      <polygon points={'24,139 '+amplitude(delta)+' 336,139'} fill="#c6ddff" opacity=".72"/>
      <polyline points={amplitude(delta)} stroke={blue} strokeWidth="3.6" fill="none"/>
      {saved!==null&&<polyline points={amplitude(saved)} stroke="#c1581c" strokeWidth="2.5" strokeDasharray="5 5" fill="none"/>}
      {rate>0&&list(rate+1).map(i=><circle key={i} cx={24+312*i/rate} cy="46" r="4.5" stroke={blue} strokeWidth="2" fill="#f9fbff"/>)}
      <path d="M9 179H351" stroke="#d1e0f1" strokeWidth={1.4}/>
      <text x="15" y="201" fontSize="14" fill={blue}>当前</text>
      <text x="180" y="201" fontSize="14" textAnchor="middle" fill={ink}>参照</text>
      {saved!==null&&<text x="345" y="201" textAnchor="end" fontSize="14" fill="#a54c16">对照</text>}
      <path d="M36 226H324" stroke="#92abc7" strokeWidth="2"/>
      {list(13).map(i=><path key={i} d={'M'+x(i-6)+' 220V232'} stroke="#7791b4" strokeWidth="1.5"/>)}
      <path d="M180 207V241" stroke={ink} strokeWidth="2.2"/>
      {saved!==null&&<path d={'M180 236H'+x(saved)} stroke={orange} strokeWidth="2.5" strokeDasharray="5 4"/>}
      <path d={'M180 216H'+x(delta)} stroke={blue} strokeWidth="2.8"/>
      <circle cx={x(delta)} cy="226" r="7" stroke="white" strokeWidth="1.5" fill={blue}/>
      {saved!==null&&<circle cx={x(saved)} cy="226" r="10" stroke="#b34b17" strokeWidth="2.5" fill="none" strokeDasharray="4 3"/>}
      {[-6,0,6].map(p=><text key={p} x={x(p)} y="259" fontSize="15" textAnchor="middle">{reference+p}</text>)}
    </Sheet>
    <p className="slb-caption">上图描出强弱起伏的外轮廓，相邻两峰之间算一次。下图每小格 1 赫兹。{saved!==null?'橙色虚线是保留的读数。':''}</p>
    <Scale title="待测频率" min={-6} max={6} value={delta} set={tune} show={f+' 赫兹（'+sign(delta)+'）'}/>
    <div className="slb-tools">
      <button type="button" className="slb-primary" onClick={()=>keep(delta)} disabled={saved===delta}>
        {saved===null?'留作对照':'更新对照'}
      </button>
      <button type="button" onClick={()=>{keep(delta);tune(-delta)}} disabled={!rate}><ArrowLeftRight size={16} aria-hidden="true"/>换到另一侧</button>
    </div>
    <Stats items={[['拍频',rate+' 赫兹'],['相邻峰相隔',interval]]}/>
    <div className="slb-equations">
      <div><b className="slb-a">当前</b>　|{f} − {reference}| ＝ {rate} 赫兹</div>
      {saved!==null&&<div><b className="slb-b">对照</b>　|{reference+saved} − {reference}| ＝ {Math.abs(saved)} 赫兹</div>}
    </div>
    <Point kind={same&&saved!==delta||direction?'done':'info'} title={rate?'只知拍频，候选是 '+sides+'。':'两音同频，这个模型没有拍。'}>
      {saved!==null&&same&&saved!==delta?'两条曲线重合。偏高和偏低的距离相同，强弱起伏就一样。以当前值更新对照，再点一次加号。':
        saved!==null&&direction?'从对照值'+(delta>saved?'调高':'调低')+' 1 赫兹，拍频'+(rate<Math.abs(saved)?'减小，说明靠近参照。':'增大，说明离参照更远。')+
          (saved===0?'原来两音同频。':'因此对照时待测音偏'+(saved<0?'低。':'高。')):
        !rate?'两股声音从同一相位开始，振幅维持不变。调开 1 赫兹看一秒内的起伏。':
        '频率相差 '+rate+' 赫兹，一秒就有 '+rate+' 次起伏。只看差的绝对值，分不出在哪一侧。'}
    </Point>
  </Study>
}

export const activities={
  'arts-twopoint':Corner,
  'arts-frame-move':Parallax,
  'arts-bronze':Core,
  'arts-continuity':Axis,
  'music-triplet':Division,
  'music-spectrum':Spectrum,
  'music-pipes':Pipes,
  'music-beats':Beat,
}
