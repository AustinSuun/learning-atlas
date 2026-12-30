import {useId,type ReactNode} from 'react'
export const fmt=(n:number,k=2)=>String(Number(n.toFixed(k)))
export function Slider({name,value,on,min=0,max=10,step=1,unit=''}:{name:string,value:number,on:(newValue:number)=>void,min?:number,max?:number,step?:number,unit?:string}) {
  return <label className="slider"><span>{name}</span><input aria-label={name} type="range" min={min} max={max} step={step} value={value} onChange={e=>on(e.target.valueAsNumber)}/><output>{fmt(value,3)} {unit}</output></label>
}
export function Bars({numbers}:{numbers:[string,number,string,string?][]}){
  const peak=Math.max(...numbers.map(v=>v[1]),.01)
  return <div className="lab-bars">{numbers.map(([label,n,unit,color])=><div key={label}>
    <span>{label}</span><i><b style={{width:Math.max(0,n/peak)*100+'%',background:color??'#5b80ed'}}/></i><strong>{fmt(n)} {unit}</strong>
  </div>)}</div>
}
export function Plot({minX,maxX,minY,maxY,prepare,caption}:{minX:number,maxX:number,minY:number,maxY:number,prepare:(x:(v:number)=>number,y:(v:number)=>number,path:(fn:(x:number)=>number)=>string)=>ReactNode,caption:string}){
  const key=useId()
  const x=(v:number)=>32+376*(v-minX)/(maxX-minX)
  const y=(v:number)=>189-173*(v-minY)/(maxY-minY)
  const path=(fn:(x:number)=>number)=>Array.from({length:121},(_,i)=>{
    const z=minX+(maxX-minX)*i/120
    return (i?'L':'M')+x(z)+' '+y(fn(z))
  }).join(' ')
  return <svg className="plot" viewBox="0 0 428 220" role="img" aria-label={caption}>
    <defs><clipPath id={key}><rect x={31} y={10} width={381} height={185}/></clipPath></defs>
    {[0,1,2,3,4].map(i=><g key={i} fontSize="11" fill="#687994">
      <line x1={32} x2={408} y1={189-i*43.25} y2={189-i*43.25} stroke="#e5eaf5"/>
      <line y1={16} y2={189} x1={32+i*94} x2={32+i*94} stroke="#e5eaf5"/>
      <text x={26} y={193-i*43.25} textAnchor="end">{fmt(minY+(maxY-minY)*i/4)}</text>
      <text y={207} x={32+i*94} textAnchor="middle">{fmt(minX+(maxX-minX)*i/4)}</text>
    </g>)}
    <line x1={32} x2={408} y1={y(Math.max(minY,0))} y2={y(Math.max(minY,0))} stroke="#acbbd3"/>
    <line y1={16} y2={189} x1={x(Math.max(minX,0))} x2={x(Math.max(minX,0))} stroke="#acbbd3"/>
    <g clipPath={'url(#'+key+')'}>{prepare(x,y,path)}</g>
  </svg>
}
