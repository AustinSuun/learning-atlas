const paint={
  红:['#f3766b','#d94d4d'],蓝:['#699dff','#3d73d4'],
  黄:['#ffcf54','#db911e'],绿:['#50c4a1','#189676'],
}
export type ColorName=keyof typeof paint
export type ShapeName='圆形'|'三角形'|'正方形'
export function Shape({color,kind,face=false}:{color:ColorName,kind:ShapeName,face?:boolean}){
  const [fill,edge]=paint[color]
  return <svg viewBox="0 0 60 60" width="56" height="56" aria-hidden="true">
    <g fill={fill} stroke={edge} strokeWidth="2.2" strokeLinejoin="round">
      {kind==='三角形'?<path d="M30 6 56 52H4Z"/>:kind==='正方形'?<rect x="8" y="8" width="44" height="44" rx="1.5"/>:<circle cx="30" cy="30" r="24"/>}
    </g>
    {face&&<g transform={kind==='三角形'?'translate(0 7)':undefined} stroke="#293856" strokeLinecap="round" fill="none">
      <path d="M22 26v3m16-3v3" strokeWidth="3.5"/>
      <path d="M26 34q4 5 8 0" strokeWidth="2.3"/>
      <path d="M17 33h3m20 0h3" stroke="#fff" opacity=".6" strokeWidth="3"/>
    </g>}
  </svg>
}

function Toy({name}:{name:string}){
  return <svg viewBox="0 0 64 60" width="56" height="54" aria-hidden="true">
    {name==='蓝色小车'?
      <g strokeLinejoin="round">
        <path d="M13 29 21 15Q23 12 27 12H39Q43 12 45 16L52 28 58 31Q61 32 61 37V42H4V35Q4 30 13 29Z" fill="#639afa" stroke="#3668c7" strokeWidth="2"/>
        <path d="M18 27 25 16H30V27ZM34 16H40L47 27H34Z" fill="#eaf8ff"/>
        {[17,47].map(x=><circle key={x} cx={x} cy="43" r="5.6" fill="#ddedff" stroke="#2f436e" strokeWidth="4"/>)}
        <rect x="54" y="33" width="6" height="4" rx="1.6" fill="#ffda70"/>
      </g>:<>
        <circle cx="32" cy="30" r="23" fill={paint[name[0] as ColorName][0]} stroke={paint[name[0] as ColorName][1]} strokeWidth="2"/>
        <path d="M13 42Q36 36 42 10M20 11Q24 29 52 39" fill="none" stroke="white" opacity=".8" strokeWidth="3"/>
        <ellipse cx="20" cy="23" rx="3.2" ry="5.2" fill="white" opacity=".7" transform="rotate(27 20 23)"/>
      </>}
  </svg>
}

// 只给与文字精确对应的教材内自绘小图，读屏仍使用原文。
export function Picture({name}:{name:string}){
  const match=/^([红蓝黄绿])色(正方形|圆形|三角形)$/.exec(name)
  if(match)return <Shape color={match[1] as ColorName} kind={match[2] as ShapeName}/>
  if(['三角形','正方形','圆形'].includes(name))return <Shape color="蓝" kind={name as ShapeName}/>
  if(['蓝色小车','红色皮球','黄色皮球','蓝皮球'].includes(name))return <Toy name={name}/>
  return null
}
