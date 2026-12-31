import {useState} from 'react'
import {Plot,Slider,fmt} from './controls'
import {meanSquare,update} from './models'
const blue='#345be5',orange='#e27d22',green='#138365'

export function Fraction(){
  const [d,split]=useState(4)
  const [parts,take]=useState(3)
  return <>
    <p>把同一条纸带切成相等的份。看上下两行蓝色部分的长度。</p>
    {[1,2].map(k=><div key={k} className="strip">
      <span>{parts*k}/{d*k}</span>
      <div>{Array.from({length:d*k},(_,i)=><i key={i} style={{background:i<parts*k?blue:'#e0e8fc'}}/>)}</div>
    </div>)}
    <Slider name="平分成" min={2} max={12} value={d} on={n=>{split(n);take(Math.min(parts,n))}} unit="份"/>
    <Slider name="选中" max={d} value={parts} on={take} unit="份"/>
    <p className="result">每一份再分成两半，蓝色部分的长度不变，占整条的{1000*parts%d!==0?'约 ': ' '}{fmt(100*parts/d,1)}%。</p>
  </>
}
export function Tangent(){
  const [h,change]=useState(1.4)
  const t=3
  return <>
    <p>蓝线是位置 s = t²。缩短时间间隔，看看橙色割线怎样靠近绿色切线。</p>
    <Plot minX={0} maxX={5} minY={0} maxY={25} caption="位置随时间的曲线和第 3 秒处的割线与切线" prepare={(x,y,path)=><>
      <path d={path(x=>x*x)} fill="none" stroke={blue} strokeWidth={2.5}/>
      <path d={path(x=>9+6*(x-3))} fill="none" stroke={green} strokeWidth={2.5}/>
      <path d={path(x=>9+(6+h)*(x-3))} stroke={orange} strokeDasharray="7 4" fill="none" strokeWidth={2.5}/>
      <circle cx={x(t)} cy={y(9)} fill={green} r={5}/><circle cx={x(t+h)} cy={y((t+h)**2)} fill={orange} r={5}/>
    </>}/>
    <Slider name="时间间隔 h" value={h} on={change} min={.01} max={2} step={.01} unit="秒"/>
    <p className="result">平均速度为 6 + {fmt(h)} = {fmt(6+h)} 米/秒。让 h 趋近 0，瞬时速度趋向 6 米/秒。</p>
  </>
}
export function Descent(){
  const [start,move]=useState(3)
  const [eta,scale]=useState(.1)
  const {after,loss,next}=update(start,eta)
  return <>
    <p>在 y = x² 上走一步。蓝点是起点，橙点是更新后的位置。试试把学习率调到 1，再继续增大。</p>
    <Plot minX={-10} maxX={10} minY={0} maxY={Math.ceil(Math.max(12,loss,next)/4)*4} caption="梯度下降前后两个位置的目标函数值" prepare={(x,y,path)=><>
      <path d={path(x=>x*x)} fill="none" stroke={blue} strokeWidth={2.5}/>
      <line x1={x(start)} y1={y(loss)} x2={x(after)} y2={y(next)} stroke={orange} strokeWidth={2} strokeDasharray="5 4"/>
      <circle cx={x(start)} cy={y(loss)} r={6} fill={blue}/><circle cx={x(after)} cy={y(next)} r={4.8} fill={orange}/>
    </>}/>
    <Slider name="起点 x" min={-3} max={3} step={.5} value={start} on={move}/>
    <Slider name="学习率" min={0} max={2} step={.05} value={eta} on={scale}/>
    <p className="result">新位置为 {fmt(start)} − {fmt(eta)} × ({fmt(2*start)}) = {fmt(after)}。目标值 {next<loss?'下降':next>loss?'反而升高':'不变'}，{fmt(loss)} → {fmt(next)}。</p>
  </>
}
export function Fit(){
  const [m,rotate]=useState(2)
  const [b,shift]=useState(1)
  const error=meanSquare(m,b)
  return <>
    <p>试着让蓝线穿过两个观测点。虚线越短，预测偏差越小。</p>
    <Plot minX={0} maxX={3} minY={0} maxY={16} caption="横轴是路程，纵轴是费用。调整斜率和截距拟合两个点。" prepare={(x,y,path)=><>
      <path d={path(z=>m*z+b)} fill="none" stroke={blue} strokeWidth={2.5}/>
      {[[1,5],[2,7]].map(([u,v])=><g key={u}>
        <line x1={x(u)} x2={x(u)} y1={y(v)} y2={y(m*u+b)} stroke={orange} strokeWidth={2.5} strokeDasharray="3 3"/>
        <circle cx={x(u)} cy={y(v)} fill={error===0?green:orange} r={5}/>
        <text x={x(u)+9} y={y(v)-6} fill="#44568c" fontSize="12">({u}, {v})</text>
      </g>)}
    </>}/>
    <Slider name="斜率 w" min={0} max={4} step={.25} value={m} on={rotate}/>
    <Slider name="截距 b" min={0} max={6} step={.25} value={b} on={shift}/>
    <p className="result">预测值为 {fmt(m+b)}、{fmt(2*m+b)}，均方误差为 <strong>{fmt(error,4)}</strong>。{error===0?'两个点都在线上了。想想看，这是否足以预测所有新数据？':'调整参数，让均方误差降到 0。'}</p>
  </>
}
export function Linear(){
  const [m,price]=useState(3)
  const [b,base]=useState(5)
  return <>
    <p>把固定费用和每小时的价格分开，观察直线是整体平移，还是斜率改变。</p>
    <Plot minX={0} maxX={4} minY={0} maxY={32} caption="0 至 4 小时的总费用" prepare={(x,y,path)=><>
      <path d={path(t=>m*t+b)} fill="none" stroke={blue} strokeWidth={2.6}/>
      {[0,1,2,3,4].map(u=><circle key={u} cx={x(u)} cy={y(m*u+b)} r={4} fill={blue}/>)}
    </>}/>
    <Slider name="每小时" min={1} max={6} value={m} on={price} unit="元"/>
    <Slider name="固定费用" value={b} on={base} max={8} unit="元"/>
    <p className="result">总费用 y = {m}x + {b}。用 3 小时付 {3*m+b} 元，再用 1 小时多付 {m} 元。</p>
  </>
}

export const activities = {
  'math-fraction': Fraction,
  'math-derivative': Tangent,
  'math-descent': Descent,
  'math-linear': Linear,
  'cs-linear-fit': Fit,
}
