import {useState} from 'react'
import {CarFront,Footprints,Hand,RotateCw,Shuffle} from 'lucide-react'
import {Shape, type ColorName,type ShapeName} from '../Shapes'
import './earlyMath.css'

type Card=[ColorName,ShapeName]
const cards:Card[][]=[
  [['红','圆形'],['红','三角形'],['蓝','圆形']],
  [['蓝','正方形'],['绿','正方形'],['蓝','三角形']],
  [['黄','三角形'],['黄','圆形'],['红','三角形']],
  [['绿','圆形'],['黄','圆形'],['绿','正方形']],
]
const name=([color,kind]:Card)=>color+'色'+kind
function House(){
  return <svg viewBox="0 0 150 123" aria-hidden="true" className="cottage">
    <rect x="14" y="39" width="122" height="81" rx="10" fill="#fffefa" stroke="#dcc090" strokeWidth="2.4"/>
    <path d="M15 49H135V58H15Z" fill="#f8e8c9"/>
    <rect x="106" y="12" width="16" height="24" rx="3" stroke="#997455" fill="#e9b475" strokeWidth="2"/>
    <path d="M6 42Q3 46 7 50H143Q147 46 144 42L81 6Q75 2 69 6Z" fill="#ffb85c" stroke="#d78637" strokeWidth="2.4"/>
    <path d="m20 40 52-29" fill="none" stroke="#ffda91" strokeWidth="4" strokeLinecap="round"/>
    <circle cx="75" cy="30" r="10" fill="#fcf9ee" stroke="#bb783b" strokeWidth="2"/>
    <path d="M66 30H84M75 21V39" stroke="#bd8349" strokeWidth="2"/>
  </svg>
}

function Match(){
  const [round,draw]=useState(0)
  const [rule,focus]=useState(0)
  const [picked,pick]=useState(0)
  const [found,setFound]=useState<number[]>([])
  const deck=cards[round]
  const pin=deck[0]
  const right=picked>0&&deck[picked][rule]===pin[rule]
  function send(i:number){
    pick(i)
    if(deck[i][rule]===pin[rule]&&!found.includes(rule))setFound([...found,rule])
  }
  function toggle(k:number){focus(k);pick(0)}
  function next(){draw((round+1)%cards.length);setFound([]);toggle(0)}
  const what=rule?'形状':'颜色'
  return <div className="em-lab">
    <div className="em-top"><strong>帮{name(pin)}找朋友</strong>
      <div className="em-switch" role="group" aria-label="分类规则">
        {['按颜色','按形状'].map((item,i)=><button type="button" key={item} aria-pressed={i===rule} onClick={()=>toggle(i)}>{item}</button>)}
      </div>
    </div>
    <div className={'village'+(right?' moved-to-'+picked:'')}>
      <svg className="village-land" viewBox="0 0 480 164" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 95Q120 41 314 101Q421 134 480 83V164H0Z" fill="#d8f0d4"/>
        <path d="M0 103Q116 145 295 98Q408 65 480 80V164H0Z" fill="#bde4bf"/>
        <path d="M183 164Q203 124 258 110Q243 131 288 164Z" fill="#fff0c5"/>
        <g fill="#fff" opacity=".95"><path d="M5 27Q4 18 17 18Q30 0 44 17Q62 14 62 27ZM297 26Q298 15 309 16Q316 2 330 16Q343 14 344 26Z"/></g>
      </svg>
      {[1,2].map(i=><button type="button" key={i} className={'village-home house-'+i+(right&&i===picked?' together':'')}
        onClick={()=>send(i)} aria-label={'和'+name(deck[i])+'一起住'} aria-pressed={right&&i===picked}>
        <span className="roof"><House/><span className="resident"><Shape color={deck[i][0]} kind={deck[i][1]} face/></span></span>
        <span className="house-label">{name(deck[i])}</span>
      </button>)}
      <div className="visitor" aria-hidden="true"><Shape color={pin[0]} kind={pin[1]} face/></div>
    </div>
    <div className="em-bottom">
      <p role="status" className={right?'em-ok':''}>{right?
        (rule?'找到了！虽然颜色不同，但它们都是'+pin[1]+'。':'找到了！虽然形状不同，但它们都是'+pin[0]+'色。'):
        picked?(rule?'它们颜色相同，边的样子也一样吗？用手指描一圈。':'它们长得像，可一个是'+pin[0]+'色，一个是'+deck[picked][0]+'色。这回要找同色的。'):
          '这次只看'+what+'。点一座小屋，让它们住在一起。'}</p>
      {right&&found.length<2?<button className="em-action" type="button" onClick={()=>toggle(1-rule)}>改按{rule?'颜色':'形状'}</button>:
        <button type="button" className="em-action" onClick={next}><Shuffle size={15}/>换一组</button>}
    </div>
  </div>
}

const parking=[[2,3],[4,3],[3,3],[3,4]]
function Pairs(){
  const [index,change]=useState(0)
  const [spots,useSpots]=useState<number[]>([])
  const [cars,slots]=parking[index]
  const left=cars-spots.length
  const empty=slots-spots.length
  const finished=!left||!empty
  return <div className="em-lab">
    <strong>一辆车，找一个空位</strong>
    <div className="em-lot">
      <div className="em-cars" aria-label={'还有 '+left+' 辆车要停车'}>{Array.from({length:left},(_,i)=><CarFront key={i} aria-hidden="true"/>)}</div>
      <div>{Array.from({length:slots},(_,i)=>{
        const have=spots.includes(i)
        return <button key={i} type="button" disabled={!left&&!have} aria-label={'车位 '+(i+1)+(have?'，开出来':'，停进去')}
          aria-pressed={have} onClick={()=>useSpots(have?spots.filter(v=>v!==i):[...spots,i])}>{have?<CarFront/>:'+'}</button>})}</div>
    </div>
    <div className="em-bottom">
      <p role="status" className={finished?'em-ok':''}>{finished?left?'还有 '+left+' 辆车没地方停，车更多。':empty?'车都停好了，还有 '+empty+' 个空位，车位更多。':'一辆车占一格，都没有剩。车和车位一样多。':'点空位停进去。点停好的车，可以开出来。'}</p>
      <button type="button" className="em-action" onClick={()=>{useSpots([]);change((index+1)%parking.length)}}>换个车场</button>
    </div>
  </div>
}

const sequences=[[0,0,1],[1,0],[1,0,1],[0,1,1]]
const moves=['拍手','跺脚']
function Repeat(){
  const [index,change]=useState(0)
  const [added,set]=useState(0)
  const [miss,wrong]=useState(false)
  const pattern=sequences[index]
  const size=pattern.length
  const done=added===size
  function append(i:number){
    const correct=pattern[added]===i
    wrong(!correct)
    if(correct)set(added+1)
  }
  return <div className="em-lab">
    <strong>看第一组，接着做一组</strong>
    <div className="em-beat">
      {[false,true].map(part=><div key={String(part)}>{pattern.map((action,i)=>{
        const show=!part||added>i
        return <span key={i} className={show?'move-'+action:added===i?'upcoming':''} aria-label={show?moves[action]:'空位'}>
          {show?<> {action?<Footprints/>:<Hand/>}<small>{moves[action]}</small></>:'？'}
        </span>
      })}</div>)}
    </div>
    <div className="em-switch">{moves.map((m,i)=><button type="button" key={m} disabled={done} onClick={()=>append(i)}>{i?<Footprints size={18}/>:<Hand size={18}/>} {m}</button>)}</div>
    <div className="em-bottom">
      <p role="status" className={done?'em-ok':''}>{done?'两组一样了。试着不看屏幕，再接一遍。':miss?'用手指点点第一组的第 '+(added+1)+' 格。这一格要做哪个动作？':'看清第一组的顺序，点下面的动作填进问号里。'}</p>
      <button type="button" className="em-action" onClick={()=>{change((index+1)%sequences.length);set(0);wrong(false)}}>换个规律</button>
    </div>
  </div>
}

const corners=[[[50,12],[91,80],[9,80]],[[18,18],[82,18],[82,82],[18,82]],[]]
const figures=['三角形','正方形','圆形']
function Corners(){
  const [index,choose]=useState(0)
  const [angle,turn]=useState(0)
  const [seen,count]=useState<number[]>([])
  const [again,repeated]=useState(false)
  const points=corners[index]
  const done=seen.length===points.length
  return <div className="em-lab">
    <div className="em-top"><strong>点一遍所有的角</strong><button type="button" className="em-action" onClick={()=>turn(angle+45)}><RotateCw size={15}/>转一转</button></div>
    <div className="em-corners-wrap">
      <div className="em-corners" style={{transform:'rotate('+angle+'deg)'}}>
        <svg aria-hidden="true" viewBox="0 0 100 100" fill="#ffdf9f" stroke="#cd8828" strokeWidth="2" strokeLinejoin="round">
          {points.length?<polygon points={points.map(p=>p.join(',')).join(' ')}/>:<circle cx="50" cy="50" r="40"/>}
        </svg>
        {points.map(([x,y],i)=><button type="button" key={i} style={{left:x+'%',top:y+'%'}} aria-pressed={seen.includes(i)}
          aria-label={seen.includes(i)?'数过的角 '+(seen.indexOf(i)+1):'还没数过的角'} onClick={()=>{
            repeated(seen.includes(i))
            if(!seen.includes(i))count([...seen,i])
          }}><span style={{transform:'rotate(-'+angle+'deg)'}}>{seen.includes(i)?seen.indexOf(i)+1:'+'}</span></button>)}
      </div>
    </div>
    <div className="em-switch" role="group" aria-label="图形">{figures.map((v,i)=><button type="button" key={i} onClick={()=>{choose(i);turn(0);count([]);repeated(false)}} aria-pressed={index===i}>{v}</button>)}</div>
    <p role="status" className={done?'em-ok':''}>{again?'这个角已经有号码了。':''}
      {done?points.length?figures[index]+'有 '+points.length+' 个角。转一转，数目会变吗？':'圆的边一直是弯的，一圈也摸不到角。':seen.length?'找到了 '+seen.length+' 个，再找找没有点过的角。':'找到两条直边碰在一起的地方，点一下加号。'}</p>
  </div>
}

const locations=[
  ['盒子里面','桌面上方',148,69],
  ['盒子左边','桌面上方',64,68],
  ['盒子右边','桌面上方',231,68],
  ['盒子下方','桌面下方',148,141],
] as const
function Position(){
  const [slot,move]=useState(0)
  const [ref,compare]=useState(0)
  const [,,x,y]=locations[slot]
  return <div className="em-lab">
    <strong>换个位置说一说</strong>
    <svg className="em-table" viewBox="0 0 300 170" role="img" aria-label={'球在'+locations[slot][0]+'，也在'+locations[slot][1]}>
      <ellipse cx="150" cy="159" rx="132" ry="8" fill="#e2eaf2"/>
      <path d="M41 95H57V158H41ZM243 95H259V158H243Z" fill="#c08a5c"/>
      <rect x="22" y="87" width="256" height="15" fill="#f6c992" stroke={ref?'#3459c9':'#ac7140'} strokeWidth={ref?3:1.6} rx="4"/>
      <path d="M101 62 119 40H181L199 62Z" fill="#4f8890"/>
      <path d="M101 86V62H199V86Z" fill="#c3ecdf"/>
      <g style={{transform:'translate('+x+'px,'+y+'px)'}}>
        <circle r="18" fill="#ff8162" stroke="#d75932" strokeWidth="1.5"/>
        <path d="M-13 11Q-7-5 10-14M-12-11Q-1-4 14 9" stroke="#fffaf0" strokeWidth="3" fill="none"/>
      </g>
      <path d="M101 86V62H199V86Z" fill="#83d3c0" fillOpacity=".46" stroke={ref?'#539b93':'#3459c9'} strokeWidth={ref?1.6:3}/>
    </svg>
    <div className="em-switch" role="group" aria-label="移动小球">
      {['放进盒子','放在左边','放在右边','放到桌下'].map((v,i)=><button key={v} type="button" aria-pressed={i===slot} onClick={()=>move(i)}>{v}</button>)}
    </div>
    <div className="em-bottom">
      <p role="status">小球在<b>{locations[slot][ref]}</b>。</p>
      <button type="button" className="em-action" onClick={()=>compare(1-ref)}>和{ref?'盒子':'桌子'}比一比</button>
    </div>
  </div>
}

export const activities={
  'math-classify':Match,
  'math-pair':Pairs,
  'math-shape':Corners,
  'math-pattern':Repeat,
  'math-position':Position,
}
