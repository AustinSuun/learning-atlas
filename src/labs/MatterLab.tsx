import {useEffect,useRef,useState,type CSSProperties,type ReactNode} from 'react'
import {ArrowLeftRight,Minus,Pause,Play,Plus,RotateCcw,StepForward} from 'lucide-react'
import {fmt} from './controls'
import './matterLab.css'

const seq=(n:number)=>Array.from({length:n},(_,i)=>i)
const signed=(n:number)=>(n>0?'+':'')+fmt(n).replace('-','−')
const blue='#2a5dbe',rust='#b05220',mint='#08745b',ink='#314f77',grid='#d4e0f2'
function Pick({label,names,value,set}:{label:string,names:string[],value:number,set:(i:number)=>void}){
  return <div className="mtr-picks" role="group" aria-label={label}>
    {names.map((name,i)=><button key={name} type="button" aria-pressed={i===value} onClick={()=>set(i)}>{name}</button>)}
  </div>
}
type KnobProps={name:string,min:number,max:number,step?:number,value:number,set:(n:number)=>void,read?:string}
function Knob({name,min,max,step=1,value,set,read=fmt(value)}:KnobProps){
  return <label className="mtr-knob"><span>{name}</span><b>{read}</b>
    <input type="range" min={min} max={max} step={step} value={value} aria-label={name} aria-valuetext={read}
      onChange={e=>set(e.target.valueAsNumber)}/>
  </label>
}
function Readings({rows}:{rows:[string,ReactNode][]}){
  return <div className="mtr-data">{rows.map(([label,value])=><div key={label}><small>{label}</small><b>{value}</b></div>)}</div>
}
function Explain({title,children,watch=false,quiet=false}:{title:string,children:ReactNode,watch?:boolean,quiet?:boolean}){
  return <div className="mtr-value" role="status" aria-atomic="true" aria-live={quiet?'off':'polite'} data-watch={watch}>
    <strong>{title}</strong>{children}
  </div>
}
function useMovie(initial=0){
  const [frame,setFrame]=useState(initial),[playing,run]=useState(false)
  const current=useRef(initial)
  function seek(n:number){run(false);current.current=n;setFrame(n)}
  function toggle(){
    if(current.current===100)seek(0)
    run(!playing)
  }
  useEffect(()=>{
    if(!playing)return
    const timer=window.setInterval(()=>{
      const next=Math.min(100,current.current+1)
      current.current=next
      setFrame(next)
      if(next===100)run(false)
    },40)
    return ()=>window.clearInterval(timer)
  },[playing])
  return {frame,seek,playing,toggle}
}
function Playhead({movie,name,read}:{movie:ReturnType<typeof useMovie>,name:string,read:string}){
  const {playing,toggle,frame,seek}=movie
  const Icon=playing?Pause:frame===100?RotateCcw:Play
  return <div className="mtr-play">
    <button type="button" className="mtr-primary" onClick={toggle}><Icon size={15} aria-hidden="true"/>{playing?'暂停':frame===100?'重放':'播放'}</button>
    <Knob name={name} min={0} max={100} value={frame} set={seek} read={read}/>
  </div>
}
function Upright({x,y,tip,color}:{x:number,y:number,tip:number,color:string}){
  const sign=tip<y?1:-1
  return <g stroke={color} strokeLinecap="round" strokeLinejoin="round" fill="none" strokeWidth="3">
    <path d={'M'+x+' '+y+'V'+tip+'m-4 '+5*sign+' 4 '+(-5*sign)+' 4 '+5*sign}/>
    <circle cx={x} cy={y} r="2" fill={color}/>
  </g>
}

// 焦距 10 厘米。每档物距都让像点落在同一画幅内，虚像只延长折射后的光线。
function Lens(){
  const [u,place]=useState(15),[screen,slide]=useState(20)
  const f=10,scale=3.55,x=144,y=99,h=17,ox=x-u*scale
  const v=u===f?null:f*u/(u-f),real=v!==null&&v>0
  const mark=x+screen*scale,ix=v===null?0:x+v*scale,iy=v===null?0:y+h*v/u
  const hit1=y-h+h*screen/f,hit2=y+h*screen/u,sharp=real&&Math.abs(v-screen)<.0051
  const type=!v?'出射光平行':!real?'正立放大的虚像':u===2*f?'倒立等大的实像':u>2*f?'倒立缩小的实像':'倒立放大的实像'
  const ray2End=Math.min(52,75*u/h)
  return <div className="mtr">
    <p>焦距 10 厘米。移动蓝箭头，再把灰色光屏挪到两条光线相交的地方。把物体推到焦点内，还能接到像吗？</p>
    <div className="mtr-panel">
      <svg className="mtr-paper" viewBox="0 0 340 200" role="img" aria-label={'物距 '+u+' 厘米，'+type+(v?'，像在透镜'+(real?'右':'左')+'侧 '+fmt(Math.abs(v))+' 厘米':'，有限远没有像点')}>
        <path d="M7 99H334" stroke="#9cb1ca" strokeWidth="1.5"/>
        {[-2,-1,1,2].map(k=><g key={k} transform={'translate('+(x+k*f*scale)+' 0)'}>
          <path d="M0 99V171" stroke={grid} strokeDasharray="3 4"/>
          <circle cy={y} r="2.7" fill="#506784"/>
          <text y="189" textAnchor="middle" fill={ink} fontSize="15">{Math.abs(k)===2?'2F':'F'}</text>
        </g>)}
        <path d="M144 22Q123 99 144 174Q165 99 144 22Z" fill="#ccedfb" stroke="#5797bd" strokeWidth="1.5"/>
        <path d={'M'+mark+' 19V175'} stroke="#8899b4" strokeWidth="6" strokeLinecap="round"/>
        <g fill="none" strokeWidth="2.1" strokeLinejoin="round">
          <path d={'M'+ox+' '+(y-h)+'H'+x+'L'+(x+scale*52)+' '+(y-h+52*h/f)} stroke={rust}/>
          <path d={'M'+ox+' '+(y-h)+'L'+x+' '+y+'L'+(x+scale*ray2End)+' '+(y+ray2End*h/u)} stroke={blue}/>
          {v!==null&&!real&&<path d={'M'+x+' '+(y-h)+'L'+ix+' '+iy+'L'+x+' '+y} stroke={mint} strokeDasharray="4 3"/>}
        </g>
        <Upright x={ox} y={y} tip={y-h} color={blue}/>
        {v!==null&&<Upright x={ix} y={y} tip={iy} color={mint}/>}
        <circle cx={mark} cy={hit1} r={sharp?5:3.7} stroke="white" fill={sharp?mint:rust}/>
        {!sharp&&hit2<=175&&<circle cx={mark} cy={hit2} r="3.7" stroke="white" fill={blue}/>}
      </svg>
      <div className="mtr-key"><span className="mtr-blue"><i/>物体</span><span className="mtr-green"><i/>像</span><span>灰线为光屏</span><span>F 为焦点</span></div>
      <Readings rows={[[real?'实像在右侧':v?'虚像在左侧':'像距',v?fmt(Math.abs(v))+' 厘米':'无穷远'],['像高与物高之比',v?fmt(Math.abs(v/u))+' 倍':'无有限像']]} />
    </div>
    <div className="mtr-duo">
      <Knob name="物距" min={5} max={35} step={2.5} value={u} read={u+' 厘米'} set={place}/>
      <Knob name="光屏距透镜" min={10} max={50} step={.01} value={screen} read={fmt(screen)+' 厘米'} set={slide}/>
    </div>
    <div className="mtr-picks">
      <button type="button" onClick={()=>place(u===7.5?15:7.5)}>{u===7.5?'移到焦点外':'移到焦点内'}</button>
      <button type="button" onClick={()=>place(10)}>放在焦点</button>
      <button type="button" onClick={()=>{if(v)slide(Number(v.toFixed(2)))}} disabled={!real||sharp}>光屏对焦</button>
    </div>
    <Explain title={type} watch={!sharp&&real}>
      {!v?'同一物点发出的两条光线经透镜后平行。把光屏放在有限距离的任何一处，都不能让它们重合。':
        !real?'右边的光线越走越分散。只有向左反向延长的虚线相交，右侧光屏接不到像。':
        sharp?'光屏正好穿过交点。'+(u===20?'物距和像距都是两倍焦距，物和像一样大。':'把物距调到 20 厘米，看看物和像能否一样大。'):
        '两条光线在光屏处还没有重合。把光屏向'+(screen<v?'右移，远离':'左移，靠近')+'透镜，观察两点间距。'}
    </Explain>
    <small>薄透镜示意图。为便于找交点，光屏按透明标尺画，光线延伸到屏后。{hit2>175?'一条光线已离开屏面范围。':''}</small>
  </div>
}

type Formula={name:string,x:number,y:number}
type Problem={units:Formula[],split:number}
const xAtom={name:'X',x:1,y:0},xx={name:'X₂',x:2,y:0},yy={name:'Y₂',x:0,y:2}
const compound={name:'X₂Y₃',x:2,y:3}
const puzzles:Problem[]=[
  {units:[xx,yy,compound],split:2},
  {units:[compound,xx,yy],split:1},
  {units:[xAtom,yy,compound],split:2},
  {units:[xx,{name:'Y₃',x:0,y:3},{name:'XY',x:1,y:1}],split:2},
]
function Shares({units,split}:Problem){
  const [n,change]=useState([1,1,1])
  const counts=(left:boolean,element:'x'|'y')=>units.reduce((sum,t,k)=>sum+((k<split)===left?t[element]*n[k]:0),0)
  const leftX=counts(true,'x'),leftY=counts(true,'y'),rightX=counts(false,'x'),rightY=counts(false,'y')
  const dx=leftX-rightX,dy=leftY-rightY
  const common=[6,5,4,3,2].find(t=>n.every(k=>k%t===0))
  const balanced=!dx&&!dy
  const element=dx?'x':'y'
  const perSide=units.filter(u=>u[element]>0).map(u=>u[element])
  function step(i:number,d:number){
    change(n.map((c,j)=>j===i?c+d:c))
  }
  const mismatch=(d:number,name:string)=>!d?name+' 已对齐':(d>0?'左':'右')+'边多 '+Math.abs(d)+' 个 '+name
  return <>
    <div className="mtr-panel">
      <div className="mtr-equation" role="group" aria-label="当前粒子式">
        {units.map((u,i)=><span key={i}>{i===0?'':i===split?' → ':' ＋ '}<b>{n[i]===1?'':n[i]}</b>{u.name}</span>)}
      </div>
      <div className="mtr-pan">
        {[true,false].map((left,side)=><div key={side}>
          <small>{left?'变化前':'变化后'}</small>
          <div className="mtr-atoms" aria-hidden="true">
            {units.flatMap((u,i)=>(i<split)===left?seq(n[i]).map(k=>
              <span className="mtr-unit" key={i+'-'+k}>{seq(u.x+u.y).map(j=><i key={j} data-y={j>=u.x}/>)}</span>):[])}
          </div>
        </div>)}
      </div>
      <div className="mtr-read">
        <b className="mtr-blue">● X 共 {leftX} 个</b><b className="mtr-blue">● X 共 {rightX} 个</b>
        <b className="mtr-warm">■ Y 共 {leftY} 个</b><b className="mtr-warm">■ Y 共 {rightY} 个</b>
      </div>
    </div>
    <div className="mtr-counts">
      {units.map((u,i)=><div className="mtr-count" key={i}>
        <button type="button" aria-label={u.name+' 减一份'} onClick={()=>step(i,-1)} disabled={n[i]<=1}><Minus size={16}/></button>
        <b>{u.name} × {n[i]}</b>
        <button type="button" aria-label={u.name+' 加一份'} onClick={()=>step(i,1)} disabled={n[i]>=6}><Plus size={16}/></button>
      </div>)}
    </div>
    <Explain title={balanced?common?'两边相等，还能化简':'原子守恒，系数也已最简':mismatch(dx,'X')+'，'+mismatch(dy,'Y')} watch={!balanced||!!common}>
      {balanced?(common?'每个系数都能除以 '+common+'。把三项一起缩小，原子的个数比还会保持。':
        '系数依次为 '+n.join('、')+'。两侧各有 '+leftX+' 个 X、'+leftY+' 个 Y。只改整份的数量，粒子内部的组成始终没变。'):
        dx&&dy?'先把一种原子配齐。改一份含两种原子的粒子时，两行都会变。':
        '只看 '+(dx?'X':'Y')+'，左边每份有 '+perSide[0]+' 个，右边每份有 '+perSide[1]+' 个。先找这两个数的最小公倍数，再检查另一种原子。'}
    </Explain>
    <div className="mtr-line">
      <button type="button" onClick={()=>change([1,1,1])}><RotateCcw size={15}/>重置份数</button>
      {balanced&&common&&<button type="button" onClick={()=>change(n.map(c=>c/common))}>一同约分</button>}
    </div>
  </>
}
function Balance(){
  const [task,set]=useState(0)
  return <div className="mtr">
    <p>一个灰框是一份粒子。用加减号调整份数，让箭头两边的蓝圆点、橙方块分别一样多，再找最简整数比。</p>
    <Pick label="粒子式" names={['合成','分解','单原子','新粒子']} value={task} set={set}/>
    <Shares key={task} {...puzzles[task]}/>
    <small>X、Y 是虚构的原子代号。小图只表示组成，不表示真实空间位置或反应条件。系数 1 在式中省略。</small>
  </div>
}

// 速度为线性函数。先在过零点拆段，每段用有向梯形面积积分。
function sweep(v0:number,v6:number,time:number){
  const v=(t:number)=>v0+(v6-v0)*t/6
  const zero=v0*v6<0?6*v0/(v0-v6):null
  const cuts=zero!==null&&time>zero?[0,zero,time]:[0,time]
  const pieces=cuts.slice(1).map((b,i)=>{
    const a=cuts[i]
    return {a,b,va:v(a),vb:v(b),area:(v(a)+v(b))*(b-a)/2}
  })
  const right=pieces.reduce((s,p)=>s+Math.max(0,p.area),0)
  const left=pieces.reduce((s,p)=>s+Math.max(0,-p.area),0)
  return {v,zero,pieces,right,left}
}
function Graph(){
  const [v0,start]=useState(4),[v6,end]=useState(-4),[fold,view]=useState(0)
  const movie=useMovie(75),time=movie.frame*.06
  const {v,zero,pieces,right,left}=sweep(v0,v6,time)
  const x=(t:number)=>42+45*t,y=(s:number)=>89-(fold?Math.abs(s):s)*11
  const path=[0,...(zero===null?[]:[zero]),6].map(t=>x(t)+','+y(v(t))).join(' ')
  const mark=(d:number)=>145+d*4.55,origin=mark(0),tip=mark(right-left)
  const turn=zero===null?null:v0*zero/2
  const complete=Math.abs(right-left)<1e-6&&right>.0001
  const split=Math.min(right,left)>1e-8
  const equalSign=[right,left].every(d=>Math.abs(d-Number(fmt(d)))<1e-8)?'＝':'≈'
  return <div className="mtr">
    <p>沿直线向右为正。拖动时刻，看小车走过的米数怎样累积。切换到速率图，观察原来位于横轴下方的面积。</p>
    <Pick label="图中纵轴" names={['速度与位移','速率与路程']} value={fold} set={view}/>
    <div className="mtr-panel">
      <svg viewBox="0 0 340 240" className="mtr-paper" role="img"
        aria-label={fmt(time)+' 秒，速度 '+signed(v(time))+' 米每秒，向右走了 '+fmt(right)+' 米，向左走了 '+fmt(left)+' 米'}>
        {[-6,-3,0,3,6].map(s=><g key={s}>
          <path d={'M42 '+(89-s*11)+'H312'} stroke={grid} strokeDasharray="3 4"/>
          {(!fold||s>=0)&&<text x="30" y={94-s*11} fontSize="15" textAnchor="end" fill={ink}>{s}</text>}
        </g>)}
        {seq(7).map(i=><g key={i}>
          <path d={'M'+x(i)+' 23V155'} stroke={grid}/>
          <text x={x(i)} y="174" fontSize="14" textAnchor="middle" fill={ink}>{i}</text>
        </g>)}
        {pieces.map(p=><path key={p.a} d={'M'+x(p.a)+' 89V'+y(p.va)+'L'+x(p.b)+' '+y(p.vb)+'V89Z'} fill={p.area<0?'#f6bc8b':'#a9cafc'} fillOpacity=".86"/>)}
        <path d="M42 16V158M36 89H322" stroke="#6c81a2" strokeWidth="1.5"/>
        <polyline points={path} fill="none" stroke={ink} strokeWidth="2.7" strokeLinejoin="round"/>
        <path d={'M'+x(time)+' 19V155'} stroke="#08755e" strokeWidth="1.6" strokeDasharray="5 3"/>
        <circle cx={x(time)} cy={y(v(time))} r="5" fill={mint} stroke="white" strokeWidth="1.5"/>
        <text x="44" y="15" fill={ink} fontSize="13">{fold?'速率':'速度'}（米/秒）</text>
        <text x="329" y="174" fill={ink} fontSize="13">秒</text>
        <path d="M27 208H322" stroke="#b6c8db" strokeWidth="3" strokeLinecap="round"/>
        <path d={'M'+origin+' 198V219'} stroke={ink} strokeWidth="2"/>
        <text x={origin} y="234" fill={ink} fontSize="13" textAnchor="middle">起点</text>
        <path d={'M'+origin+' 208H'+mark(right)} stroke={blue} strokeWidth="4"/>
        <path d={'M'+mark(right)+' 213H'+tip} stroke={rust} strokeWidth="4"/>
        {turn!==null&&zero!==null&&time>=zero&&<circle cx={mark(turn)} cy="208" r="4" fill={blue}/>}
        <g transform={'translate('+tip+' 203)'}>
          <path d="M-10 -9 -6 -15H5L9 -9" fill="#abdccd" stroke={mint} strokeWidth="1.5"/>
          <rect x="-13" y="-10" width="26" height="11" rx="3" fill={mint}/>
          <circle cx="-7" cy="1" r="3.5" fill={ink}/><circle cx="7" cy="1" r="3.5" fill={ink}/>
        </g>
      </svg>
      <div className="mtr-key"><span className="mtr-blue"><i/>向右 {fmt(right)} 米</span><span className="mtr-warm"><i/>向左 {fmt(left)} 米</span></div>
      <Readings rows={[[ '累计位移',signed(right-left)+' 米'],['累计路程',fmt(right+left)+' 米']]}/>
    </div>
    <Playhead movie={movie} name="时刻" read={fmt(time)+' 秒'}/>
    <div className="mtr-duo">
      <Knob name="初速度" min={0} max={6} value={v0} read={signed(v0)+' 米/秒'} set={start}/>
      <Knob name="第 6 秒的速度" min={-6} max={6} value={v6} read={signed(v6)+' 米/秒'} set={end}/>
    </div>
    <Explain quiet={movie.playing} title={complete?'回到起点，路程仍在':zero===null?'这段时间没有中途换向':'第 '+fmt(zero)+' 秒换向'}>
      {fold?'把负速度取绝对值，橙色面积也算进路程。':'横轴下的面积对应向左走的距离，要从向右的距离中扣掉。'}
      {complete?'右行和左行各 '+fmt(right)+' 米，恰好抵消。':time===0?'刚出发，累计面积为零。':
        '当前速度 '+signed(v(time))+' 米/秒。'+(split?'折返前后有一段路走了两遍。':'还没折返，路程和位移的大小相等。')}
    </Explain>
    <div className="mtr-read"><span>位移 {fmt(right)}−{fmt(left)}{equalSign}{fmt(right-left)} 米</span><span>路程 {fmt(right)}＋{fmt(left)}{equalSign}{fmt(right+left)} 米</span></div>
    <small>模型取恒定加速度。每段两端速度的平均值乘用时就是位移，跨过零点时先分段。用未舍入的面积计算总数。</small>
  </div>
}

function Cart({edge,right,m,v}:{edge:number,right:boolean,m:number,v:number}){
  const color=right?rust:blue,cx=edge+(right?22:-22),arrowX=v*10
  return <g transform={'translate('+cx+' 0)'}>
    <path d="M-22 75H22" stroke={ink} strokeWidth="5"/>
    <rect x="-20" y="54" width="40" height="26" rx="5" fill={color}/>
    <text y="73" fill="white" fontSize="15" textAnchor="middle" fontWeight="bold">{right?'乙':'甲'}</text>
    {seq(m).map(i=><rect key={i} x={-m*4+1+i*8} y="43" width="6" height="10" fill={color} rx="1"/>)}
    {[-12,12].map(x=><circle key={x} cx={x} cy="82" r="5" stroke={ink} fill="white" strokeWidth="3"/>)}
    {v!==0&&<path d={'M0 '+(right?31:16)+'H'+arrowX+'m'+(-Math.sign(v)*5)+' -4  '+Math.sign(v)*5+' 4 '+(-Math.sign(v)*5)+' 4'} stroke={color} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>}
  </g>
}
const collisionCases=[[2,3,1,-2],[1,4,2,-2],[1,3,3,-4]]
function Collision(){
  const [values,put]=useState(collisionCases[0])
  const [ma,va,mb,vb]=values,movie=useMovie()
  const t=movie.frame/50-1,joined=t>=0,p=ma*va+mb*vb,v=p/(ma+mb)
  const before=(ma*va*va+mb*vb*vb)/2,after=(ma+mb)*v*v/2
  const at=(speed:number)=>170+22*t*(joined?v:speed)
  const shared=at(va)
  function set(next:number[]){movie.seek(0);put(next)}
  const wording=v===0?'粘合后静止':v>0?'粘合后向右':'粘合后向左'
  return <div className="mtr">
    <p>向右记正。车上的小块每块代表 1 千克，箭头表示速度。调质量或速度，试着让两辆车粘合后停在碰撞点。</p>
    <Pick label="碰撞初始条件" names={['甲更重','动量相抵','乙更重']} value={collisionCases.findIndex(v=>v.join()===values.join())} set={i=>set(collisionCases[i])}/>
    <div className="mtr-panel">
      <svg className="mtr-paper" viewBox="0 0 340 121" role="img" aria-label={joined?wording+'，共同速度 '+signed(v)+' 米每秒':'甲车向右，乙车'+(vb?'向左':'静止')+'，尚未碰撞'}>
        <path d="M12 89H328" stroke="#859bbc" strokeWidth="3.5" strokeLinecap="round"/>
        {seq(15).map(i=><path key={i} d={'M'+(16+i*22)+' 91v5'} stroke="#859bbc" strokeWidth="2"/>)}
        <path d="M170 14V94" stroke="#b4c4db" strokeWidth="1.5" strokeDasharray="4 4"/>

        <Cart edge={at(va)} right={false} m={ma} v={joined?0:va}/>
        <Cart edge={at(vb)} right m={mb} v={joined?0:vb}/>
        {joined&&v!==0&&<path d={'M'+shared+' 29h'+v*10+'m'+(-Math.sign(v)*5)+' -4  '+Math.sign(v)*5+' 4 '+(-Math.sign(v)*5)+' 4'} stroke={mint} strokeWidth="3" strokeLinecap="round" fill="none"/>}
        {joined&&<rect x={shared-3} y="65" width="6" height="14" rx="2" fill={mint}/>}
        <text x="170" y="114" fontSize="14" textAnchor="middle" fill={ink}>碰撞点</text>
      </svg>
      <div className="mtr-track"><span>碰前动能</span><div><i style={{width:'100%'}}/></div><b>{fmt(before)} 焦</b></div>
      <div className="mtr-track"><span>碰后动能</span><div><i style={{width:100*after/before+'%',background:mint}}/></div><b>{fmt(after)} 焦</b></div>
      <Readings rows={[[ '总动量（千克·米/秒）',signed(p)],['共同速度',signed(v)+' 米/秒']]}/>
    </div>
    <Playhead movie={movie} name="慢镜头" read={t===0?'刚粘合':(t<0?'碰前 ':'碰后 ')+fmt(Math.abs(t))+' 秒'}/>
    <div className="mtr-duo">
      {values.map((n,i)=><Knob key={i} name={['甲质量','甲速度','乙质量','乙速度'][i]} min={i===3?-5:1} max={i===1?5:i===3?0:4} value={n}
        read={i%2===0?n+' 千克':signed(n)+' 米/秒'} set={z=>set(values.map((q,k)=>i===k?z:q))}/>)}
    </div>
    <Explain title={wording+'，'+(Number.isInteger((before-after)*100)?'':'约 ')+fmt(before-after)+' 焦动能转为其他形式'}>
      甲的动量为 {ma}×{va}＝{ma*va}，乙为 {mb}×({signed(vb)})＝{signed(mb*vb)}。合计 {signed(p)} 千克·米/秒。
      粘合后总质量 {ma+mb} 千克，共同速度为 {signed(p)}÷{ma+mb}{Number.isInteger(v)?'＝':'≈'}{signed(v)} 米/秒。
    </Explain>
    <small>只看水平运动，忽略外力冲量。两车粘合会形变、发热，动量守恒时动能仍能减少。调整参数后，从碰前一秒重新开始。</small>
  </div>
}

// 以一半固有周期内的光程为竖边。地面系每半程横向位移 βγ，斜边 γ。
function LightClock(){
  const [beta,speed]=useState(.6),[duration,select]=useState(1)
  const proper=(duration+1)*2,gamma=1/Math.sqrt(1-beta**2),lab=proper*gamma
  const movie=useMovie(50),portion=movie.frame/100,h=50
  const run=h*beta*gamma,base=108,xx=base+2*run*portion,yy=98-2*h*Math.min(portion,1-portion)
  const label=portion===0?'出发':portion<.5?'飞向上镜':portion===.5?'上镜反射':portion<1?'返回下镜':'回到下镜'
  return <div className="mtr">
    <p>船上两面镜子上下相对。光走一个来回，钟就响一次。改变飞船的巡航速率，对照同一次滴答的两条光路。</p>
    <div className="mtr-panel">
      <svg className="mtr-paper" viewBox="0 0 340 149" role="img"
        aria-label={'同一次滴答，船上光路竖直，地面系'+(beta?'光路倾斜，两次响铃时位置不同':'和船相对静止，光路一样长')+'。'+label}>
        <rect width="80" height="149" fill="#edf4ff"/>
        <g textAnchor="middle" fontSize="15" fontWeight="600" fill={ink}>
          <text x="40" y="23">船上系</text><text x="210" y="23">地面系</text>
        </g>
        <path d="M40 48V98M94 48H330M94 98H330" stroke="#bfd0e6" strokeDasharray="4 4" strokeWidth="1.5"/>
        <g fill="none" strokeWidth="2.5">
          <path d={'M'+base+' 98l'+run+' -50 '+run+' 50'} stroke="#ccdfd9" strokeDasharray="4 4"/>
          <path d={'M'+base+' 98'+(portion>.5?'l'+run+' -50':'')+'L'+xx+' '+yy} stroke={mint}/>
          <path d={'M40 98V'+(portion<.5?yy:48)} stroke={blue}/>
          {beta>0&&<path d={'M'+base+' 98h'+run+'V48'} stroke="#ac7145" strokeWidth="1.5" strokeDasharray="3 4"/>}
        </g>
        {[40,xx].map((cx,i)=><g key={i} fill={i?mint:blue}>
          <rect x={cx-17} y="42" width="34" height="6" rx="2"/>
          <rect x={cx-17} y="98" width="34" height="6" rx="2"/>
          <circle cx={cx} cy={yy} r="5.4" fill="#ffa72e" stroke="#984516" strokeWidth="1.5"/>
        </g>)}
        <g fill={ink} fontSize="15" textAnchor="middle">
          <text x="40" y="132">{fmt(proper*portion)} 秒</text><text x="210" y="132">{fmt(lab*portion)} 秒</text>
        </g>
      </svg>
      <div className="mtr-key">两图中的光点走到同一进度时，各自经过了几秒？下表比较完整的一轮往返。</div>
      <Readings rows={[['船上往返',proper+' 秒'],['地面时间',fmt(lab)+' 秒'],['时间之比',fmt(gamma,3)]]}/>
    </div>
    <Playhead movie={movie} name="来回进度" read={label+' '+movie.frame+'%'}/>
    <Knob name="匀速飞行的速率" min={0} max={.9} step={.05} value={beta} set={speed} read={'光速的 '+fmt(beta*100)+'%'}/>
    <Pick label="船上往返时间" names={['船上 2 秒','船上 4 秒','船上 6 秒']} value={duration} set={select}/>
    <Explain title={beta?'同样的光速，地面系中光路更长':'飞船与地面相对静止，两个间隔相同'}>
      每半程，地面系里光走的斜边是 cΔt/2，水平边是 vΔt/2，竖边是 cΔτ/2。勾股定理给出 Δt＝Δτ÷√(1−v²/c²)。
      代入得 {proper}÷√(1−{fmt(beta)}²){Math.abs(lab-Number(fmt(lab)))<1e-8?'＝':'≈'}{fmt(lab)} 秒。
    </Explain>
    <small>c 表示真空光速。每次只比较匀速直线飞行的两个惯性系，图高按镜间距归一化。地面系用同步钟记录两次事件，另行接收信号还会有传播延迟。</small>
  </div>
}

type Inventory={a:number[],b:number[],turn:number,change:number}
function fill(amount:number):Inventory{
  return {a:seq(amount).map(k=>k+1),b:seq(16-amount).map(k=>k+amount+1),turn:0,change:0}
}
// 每轮同时取走两列前若干张，转过来的卡放在另一列末尾，不能在本轮再次转回。
function exchange(stock:Inventory,rate:number){
  const {a,b,turn}=stock
  const forward=a.length*rate/4,back=b.length*(4-rate)/4
  return {forward,back,next:{
    a:[...a.slice(forward),...b.slice(0,back)],b:[...b.slice(back),...a.slice(0,forward)],
    turn:turn+1,change:back-forward,
  }}
}
function DynamicBalance(){
  const [initial,choose]=useState(8),[rate,rateOf]=useState(1)
  const [stock,update]=useState(()=>fill(8))
  const {a,b,turn,change}=stock,{forward,back,next}=exchange(stock,rate)
  const quiet=forward===back
  return <div className="mtr">
    <p>16 张编号卡模拟 A ⇌ B。深色卡会在下一轮换边。盯住一个编号，看看两栏数量稳定后，它还会不会移动。</p>
    <div className="mtr-panel">
      <div className="mtr-exchange">
        {[a,b].map((list,side)=><div key={side}>
          <b className={side?'mtr-warm':'mtr-blue'}>{side?'B':'A'} · {list.length} 份</b>
          <div className="mtr-tokens">
            {list.map((id,j)=><span role="img" key={id} aria-label={id+' 号'+(j<(side?back:forward)?'，下轮换边':'，下轮保留')} data-out={j<(side?back:forward)}>{id}</span>)}
          </div>
          <small>{side?'B → A':'A → B'} 共 {side?back:forward} 份</small>
          <small>{list.length} × {side?4-rate:rate}/4</small>
        </div>)}
      </div>
      <Readings rows={[['当前',turn?'第 '+turn+' 轮':'初态'],['下轮 A 净变化',signed(back-forward)+' 份']]}/>
    </div>
    <div className="mtr-picks">
      <button type="button" className="mtr-primary" onClick={()=>update(next)}><ArrowLeftRight size={16} aria-hidden="true"/>同时交换一轮</button>
      <button type="button" disabled={!turn} onClick={()=>update(fill(initial))}><RotateCcw size={15}/>重来</button>
    </div>
    <Knob name="最初 A 的份数" min={4} max={12} step={4} value={initial} set={n=>{choose(n);update(fill(n))}} read={initial+' 份'}/>
    <div>
      <small>每轮转化比例，依次为 A 转 B、B 转 A</small>
      <Pick label="每轮转化比例" names={['¼ 和 ¾','½ 和 ½','¾ 和 ¼']} value={rate-1} set={i=>{rateOf(i+1);update(fill(initial))}}/>
    </div>
    <Explain title={quiet?'两边每轮都转出 '+forward+' 份，已平衡':'两边转出的数量不同，仍有净变化'} watch={!quiet}>
      {turn>0&&'上轮 A 从 '+(a.length-change)+' 份变为 '+a.length+' 份。'}
      下一轮 A 有 {a.length}−{forward}＋{back}＝{next.a.length} 份。
      {quiet?(a.length===b.length?'试试两端不同的转化比例，数量不相等也能平衡。':'A、B 份数不相等，两个方向的转化量却相等。再交换一次，比较编号。'):
        (forward>back?'A 转出的多，B 会增加。':'B 转出的多，A 会增加。')}
    </Explain>
    <small>按等长时间分轮。这里特选互补比例，让一轮后就能平衡。编号只为追踪去向，真实反应中粒子随机转化，达到平衡通常需要更长时间。</small>
  </div>
}

type Vec=[number,number,number]
const directions:Vec[][]=[
  [[1,0,0],[-1,0,0]],
  [[0,-1,0],[Math.sqrt(3)/2,.5,0],[-Math.sqrt(3)/2,.5,0]],
  [[0,-1,0],[Math.sqrt(8)/3,1/3,0],[-Math.sqrt(2)/3,1/3,Math.sqrt(2/3)],[-Math.sqrt(2)/3,1/3,-Math.sqrt(2/3)]],
]
const shapeNames=[['直线形'],['平面三角形','折线形'],['四面体形','三角锥形','折线形']]
const angles=[180,120,109.5]
function rotate([x,y,z]:Vec,yaw:number,tilt:number):Vec{
  const a=yaw*Math.PI/180,b=tilt*Math.PI/180
  const right=x*Math.cos(a)+z*Math.sin(a),depth=z*Math.cos(a)-x*Math.sin(a)
  return [right,y*Math.cos(b)-depth*Math.sin(b),depth*Math.cos(b)+y*Math.sin(b)]
}
function Shape(){
  const [n,arrange]=useState(4),[pairs,setPairs]=useState(1),[show,display]=useState(true)
  const [yaw,spin]=useState(20),[tilt,tick]=useState(-20)
  const atomCount=n-pairs,shape=shapeNames[n-2][pairs],regions=shapeNames[n-2][0]
  const dots=directions[n-2].map((p,i)=>{
    const [x,y,z]=rotate(p,yaw,tilt)
    return {x:x*82,y:y*82,z,lone:i>=atomCount,id:i}
  }).filter(p=>show||!p.lone).sort((a,b)=>a.z-b.z)
  function draw({x,y,z,lone,id}:typeof dots[number]){
    const radius=15+z*3
    const length=Math.hypot(x,y),offset=z<0?0:Math.min(1,18/Math.max(length,1))
    return lone?<g key={id} transform={'translate('+x+' '+y+') rotate('+Math.atan2(y,x)*180/Math.PI+')'}>
      <ellipse rx="28" ry="16" cx="-10" stroke="#ac6224" fill="#ffdfaf" strokeWidth="1.6" strokeDasharray="4 2"/>
      <circle cy="6" r="3.8" fill="#96430f"/><circle cy="-6" r="3.8" fill="#96430f"/>
    </g>:<g key={id}>
      <path d={'M'+(x*offset)+' '+(y*offset)+'L'+x+' '+y} stroke={z<0?'#9bb3d6':'#7397c9'} strokeWidth={8+z*2} strokeLinecap="round"/>
      <circle cx={x} cy={y} r={radius} fill={z<0?'#5685c3':blue} stroke="#1d4d96" strokeWidth="1.6"/>
      <text x={x} y={y+5} fontSize="15" fontWeight="600" textAnchor="middle" fill="white">X</text>
    </g>
  }
  const flat=dots.some((d,i)=>Math.hypot(d.x,d.y)<32||dots.some((p,j)=>i!==j&&Math.hypot(p.x-d.x,p.y-d.y)<33))
  return <div className="mtr">
    <p>中心原子 A 周围的每个方向可以放一个邻居 X 或一对孤电子。把一个 X 换成孤电子对，转动模型，再隐藏孤电子对看原子排列。</p>
    <Pick label="电子区域数" names={['2 个区域','3 个区域','4 个区域']} value={n-2} set={i=>{arrange(i+2);setPairs(Math.min(pairs,i));display(true)}}/>
    <Pick label="孤电子对数" names={seq(n-1).map(i=>i+' 对孤电子')} value={pairs} set={i=>{setPairs(i);display(true)}}/>
    <div className="mtr-panel">
      <svg className="mtr-paper" viewBox="0 0 300 224" role="img" aria-label={n+' 个电子区域，'+atomCount+' 个邻接原子，'+pairs+' 对孤电子，'+shape+(show?'':'，孤电子对已隐藏')}>
        <g transform="translate(150 112)">
          <circle r="97" fill="#f4f8fd" stroke={grid} strokeDasharray="3 4"/>
          <ellipse rx="97" ry="33" fill="none" stroke={grid}/>
          {show&&dots.map(p=>p.lone&&<path key={p.id} d={'M0 0L'+p.x+' '+p.y} stroke="#c58d53" strokeWidth="2" strokeDasharray="4 3"/>)}
          {dots.filter(p=>p.z<0).map(draw)}
          <circle r="19" fill={mint} stroke="#195f52" strokeWidth="2"/>
          <text y="6" fill="white" fontSize="18" fontWeight="bold" textAnchor="middle">A</text>
          {dots.filter(p=>p.z>=0).map(draw)}
        </g>
      </svg>
      <div className="mtr-key"><span className="mtr-green"><i/>中心 A</span><span className="mtr-blue"><i/>邻居 X × {atomCount}</span><span className="mtr-warm"><i/>孤电子对 × {pairs}{show?'':'（隐藏）'}</span></div>
      <Readings rows={[[ '电子区域排列',regions],['分子形状',shape]]}/>
    </div>
    <div className="mtr-duo">
      <Knob name="水平转动" min={-180} max={180} step={5} value={yaw} read={yaw+'°'} set={spin}/>
      <Knob name="上下翻转" min={-90} max={90} step={5} value={tilt} read={tilt+'°'} set={tick}/>
    </div>
    <div className="mtr-picks">
      <button type="button" onClick={()=>display(!show)} disabled={!pairs}>{show?'隐藏':'显示'}孤电子对</button>
      <button type="button" onClick={()=>{spin(yaw===20?-40:20);tick(tilt===-20?35:-20)}}>换个视角</button>
    </div>
    <Explain title={flat?'投影发生重叠，转个角度再看':n+' 个区域中有 '+atomCount+' 个成键区域'} watch={flat}>
      {pairs?'孤电子对也要占方向。只把 '+atomCount+' 个 X 和中心 A 连起来，得到'+shape+'。':'每个方向都有一个邻接原子，分子形状与电子区域排列一致。'}
      {n===4?'保持四个区域，从 0 对依次换到 2 对，比较原子所在的位置。':'双键也只朝一个邻接原子伸出，只占一个方向。'}
    </Explain>
    <small>理想模型中，相邻方向的夹角为 {angles[n-2]}°{n===4?' 左右':''}。实际键角还受孤电子对等影响。图中用大小和深浅提示远近，不能从平面截图直接量键角。</small>
  </div>
}

// 第 i 位为 1 表示编号 i+1 的在左格，只有左右之分。按左侧粒子数把全部分配分组。
function distribute(n:number){
  const groups=seq(n+1).map(()=>[] as number[])
  for(let mask=0;mask<2**n;mask++){
    const left=seq(n).filter(i=>mask&(1<<i)).length
    groups[left].push(mask)
  }
  return groups
}
function Entropy(){
  const [n,size]=useState(4),[mask,move]=useState(3)
  const destination=useRef(-1)
  const tokens=useRef<(HTMLButtonElement|null)[]>([])
  useEffect(()=>{
    if(destination.current<0)return
    tokens.current[destination.current]?.focus({preventScroll:true})
    destination.current=-1
  },[mask])
  const groups=distribute(n),left=groups.findIndex(group=>group.includes(mask)),cases=groups[left]
  const count=cases.length,index=cases.indexOf(mask),total=2**n,peak=Math.max(...groups.map(g=>g.length))
  const modal=groups.flatMap((g,i)=>g.length===peak?[i]:[])
  return <div className="mtr">
    <p>每个编号只有左右两种去处。点一个粒子让它换边，再点“下一种分配”，只换编号、不换两侧的总数。</p>
    <Pick label="粒子总数" names={['3 个','4 个','5 个','6 个']} value={n-3} set={i=>{size(i+3);move((1<<Math.floor((i+3)/2))-1)}}/>
    <div className="mtr-panel">
      <div className="mtr-states">
        {[true,false].map((side,k)=><div key={k}>
          <b>{side?'左':'右'}格 · {side?left:n-left} 个</b>
          <div>{seq(n).filter(i=>!!(mask&(1<<i))===side).map(i=>
            <button type="button" key={i} aria-label={'把 '+(i+1)+' 号移到'+(side?'右':'左')+'格'} ref={el=>{tokens.current[i]=el}}
              onClick={e=>{if(!e.detail)destination.current=i;move(mask^(1<<i))}}>{i+1}</button>)}</div>
        </div>)}
      </div>
      <Readings rows={[['该组概率',count+'/'+total],['熵 S/k',fmt(Math.log(count),3)]]}/>
    </div>
    <div className="mtr-line">
      <button type="button" disabled={count===1} onClick={()=>move(cases[(index+1)%count])}><StepForward size={16} aria-hidden="true"/>下一种分配</button>
      <span>第 {index+1} / {count} 种</span>
    </div>
    <div>
      <small className="mtr-top">上方数字为分配种数，下方是左格粒子数。点柱子切换。</small>
      <small className="mtr-side">左列为左格粒子数，右列为分配种数。点行切换。</small>
      <div className="mtr-hist" role="group" aria-label="按左格粒子数选取宏观状态">
        {groups.map((g,i)=><button type="button" key={i} aria-pressed={left===i} onClick={()=>move(g[0])}
          aria-label={'左格 '+i+' 个，右格 '+(n-i)+' 个，共 '+g.length+' 种分配'}>
          <b>{g.length}</b><i style={{'--mt-rate':g.length/peak} as CSSProperties}/><span>{i}</span>
        </button>)}
      </div>
    </div>
    <Explain title={'左 '+left+' 右 '+(n-left)+'，Ω＝'+count+'，S/k＝ln '+count}>
      {count===1?'所有粒子都在一侧，只有这一种编号分配。':count===peak?'这组数量对应的编号分配最多。同组内切换编号，熵和概率都不变。':
        '选定左边的编号，右边就自动确定。右格里的先后顺序不会多算一种。'}
      全部 {total} 种等概率分配中，左格有 {modal.join(' 或 ')} 个粒子时最常见，占 {peak}/{total}{modal.length===2?'（各自）':''}。
    </Explain>
    <small>只考察有编号的粒子独立、等概率地选择左右两格。S＝k ln Ω，k 是玻尔兹曼常量。模型忽略格内位置、速度等自由度。</small>
  </div>
}

export const activities={
  'physics-lens':Lens,
  'chemistry-balance':Balance,
  'physics-graph':Graph,
  'physics-momentum':Collision,
  'chemistry-equilibrium':DynamicBalance,
  'chemistry-shape':Shape,
  'physics-clock-motion':LightClock,
  'chemistry-entropy':Entropy,
}
