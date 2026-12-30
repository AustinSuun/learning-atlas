// 三节首推动手课示意。珠数、开关和像素位置与各自第一题一致。
function Beads(){
  const dots=(n:number,x:number,color:string)=>Array.from({length:n},(_,i)=>
    <g key={i} transform={'translate('+(x+i%5*24)+' '+(46+Math.floor(i/5)*25)+')'}>
      <circle r="9.4" cy="1.6" fill="#284073" opacity=".15"/>
      <circle r="9.4" fill={color}/><circle r="2.4" cx="-2.9" cy="-3.2" fill="white" opacity=".7"/>
    </g>)
  return <>
    <rect x="19" y="26" width="134" height="65" fill="#fff" rx="14"/>
    <rect x="191" y="26" width="134" height="65" fill="#fff" rx="14"/>
    {dots(8,38,'#486cea')}{dots(5,210,'#f39947')}
    {[110,134].map(x=><circle key={x} cx={x} cy="71" r="9" stroke="#93a7e4" strokeWidth="1.7" strokeDasharray="3 2" fill="#f1f5ff"/>)}
    <path d="M165 58h14M172 51v14" stroke="#4d659d" strokeWidth="3.3" strokeLinecap="round"/>
    <g className="cover-beads">{[210,234].map(x=><g key={x}><circle cx={x} cy="71" r="9.4" fill="#f39947"/><circle cx={x-3} cy="68" r="2.4" fill="white" opacity=".7"/></g>)}</g>
  </>
}
function Circuit(){
  return <g fill="none" stroke="#45548b" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M149 85H52Q36 85 36 70V49Q36 35 52 35H85M130 35H156M188 35H215M257 35H292Q308 35 308 51V69Q308 85 292 85H195"/>
    <path d="M215 35h42" stroke="#279674" strokeWidth="5"/>
    <path className="cover-switch" d="M85 35h45" stroke="#d37739" strokeWidth="5"/>
    {[85,130,215,257].map(x=><circle key={x} cx={x} cy="35" r="4.5" fill="white"/>)}
    <rect x="149" y="72" width="46" height="26" rx="6" strokeWidth="0" fill="#5265bb"/>
    <path d="M155 72h17v26h-17Q149 98 149 92v-14Q149 72 155 72Z" fill="#e88842" stroke="none"/>
    <path d="M156 85h9M160.5 80.5v9M179 85h9" stroke="#fff" strokeWidth="2.5"/>
    <circle cx="172" cy="35" r="17" fill="white" className="cover-lamp"/>
    <path d="M165 28l14 14m0-14l-14 14" strokeWidth="2.6"/>
    <g className="cover-rays" stroke="#eea63f"><path d="M172 6v4m-22 5 4 4m36 0 4-4m-44 40 4-4m36 0 4 4"/></g>
  </g>
}
function Pixels(){
  const colors=['#7cceff','#ffd741','#ff653f','#1a4d9c']
  return <>
    <rect x="44" y="13" width="118" height="92" fill="white" rx="10"/>
    {[0,1,0,0, 0,2,2,0, 3,3,3,3].map((v,i)=><rect key={i}
      x={52+i%4*26} y={21+Math.floor(i/4)*26} width="24" height="24" rx="3" fill={colors[v]}
      className={[1,6,8].includes(i)?'cover-pixel':''}/>)}
    <path d="M211 33h82M211 59h82M211 85h82" stroke="white" strokeWidth="7" strokeLinecap="round"/>
    {[255,215,65].map((v,i)=>{
      const color=['#e26055','#2aaa84','#4b78d9'][i]
      return <g key={v} transform={'translate(0 '+(33+i*26)+')'}>
        <text x="184" y="5" fontFamily="system-ui" fontSize="14" fontWeight="700" fill={color}>{'RGB'[i]}</text>
        <path d={'M211 0h'+82*v/255} stroke={color} strokeWidth="7" strokeLinecap="round"/>
        <circle cx={211+82*v/255} r="7.5" fill="white" stroke={color} strokeWidth="2.6"/>
      </g>
    })}
  </>
}

const illustrations = {'math-carry':Beads,'physics-loop':Circuit,'cs-pixels':Pixels}
export function LabCover({id}:{id:string}){
  const Figure=illustrations[id as keyof typeof illustrations]
  return Figure?<div className={'lab-cover cover-'+id}><svg viewBox="0 0 344 118" aria-hidden="true"><Figure/></svg></div>:null
}
