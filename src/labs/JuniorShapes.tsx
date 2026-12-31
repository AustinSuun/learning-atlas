import {useState, type ComponentType, type ReactNode} from 'react'
import {Check, ChevronLeft, ChevronRight, RotateCcw, RotateCw, Shuffle, Undo2} from 'lucide-react'
import './juniorShapes.css'

type Round={index:number}
const ids=(n:number)=>Array.from({length:n},(_,i)=>i)

function Bench({title,count,Task}:{title:string,count:number,Task:ComponentType<Round>}){
  const [index,next]=useState(0)
  return <div className="jsh-lab">
    <div className="jsh-title">
      <strong>{title}</strong>
      <button type="button" onClick={()=>next(i=>(i+1)%count)}><Shuffle size={16} aria-hidden="true"/>换一组 <span>{index+1}/{count}</span></button>
    </div>
    <Task key={index} index={index}/>
  </div>
}

function Hint({done,children}:{done:boolean,children:ReactNode}){
  return <div role="status" aria-atomic="true" className="jsh-hint" data-done={done}>
    {done&&<Check size={18} aria-hidden="true"/>}<div>{children}</div>
  </div>
}

const objects=['圆柱罐','小皮球','长方体纸盒','正方体积木']
function BodyArt({kind,pose,pushed}:{kind:number,pose:number,pushed:boolean}){
  if(kind===1||(!kind&&pose)){
    const ball=kind===1
    const r=ball?41:33
    return <g transform={'translate('+(ball?0:-19)+' '+(145-r)+')'}>
      {!ball&&<g fill="#4eb899" stroke="#1b7561" strokeWidth="2.5">
        <ellipse cx="43" cy="-15" rx={r} ry={r}/>
        <path d="M-10-31L34-47Q64-51 74-23Q79 6 52 17L10 32Z"/>
        <path d="M20-30L60-43M30-16L70-28" stroke="#bff9eb" strokeWidth="5" strokeLinecap="round"/>
      </g>}
      <g className="jsh-wheel" style={{transform:'rotate('+((pushed?210*180/(Math.PI*r):0)+(ball?pose*90:0))+'deg)'}}>
        <circle r={r} fill={ball?'#ffd46e':'#a3ecd8'} stroke={ball?'#b55a20':'#1b7561'} strokeWidth="2.5"/>
        {ball?<><path d="M0-40Q-25-14-1 0T0 40M-40 0Q-7-23 0 0T40 0" fill="none" stroke="#c14821" strokeWidth="5"/>
          <circle r="8" fill="#ffe2ac" stroke="#c14821" strokeWidth="2"/></>:<circle r="26" fill="#def8ed" stroke="#32977c" strokeWidth="2"/>}
        <circle cy={-r*.57} r="7" fill="#244e9c" stroke="white" strokeWidth="2"/>
      </g>
    </g>
  }
  if(kind===0)return <g stroke="#1b7561" strokeWidth="2.4">
    <path d="M-39 45V132a39 13 0 0 0 78 0V45" fill="#59bf9f"/>
    <path d="M-35 67Q0 84 35 67V111Q0 129-35 111Z" fill="#d5f4dc" stroke="none"/>
    <path d="M-2 108Q-18 85 12 82Q17 101-2 108Z" fill="#38a67e"/>
    <path d="M-5 113L6 90" strokeLinecap="round"/>
    <ellipse cy="45" rx="39" ry="14" fill="#abead6"/>
    <ellipse cy="45" rx="30" ry="9" fill="#d8faf1" strokeWidth="1.5"/>
    <circle cy="52" r="6" fill="#244e9c" stroke="white" strokeWidth="2"/>
  </g>
  const cube=kind===3
  const width=cube?72:pose?50:98, height=cube?72:pose?98:50
  return <g transform={'translate('+(-width/2-11)+' '+(145-height)+')'} stroke={cube?'#996224':'#315496'} strokeWidth="2.3" strokeLinejoin="round">
    <rect width={width} height={height} fill={cube?'#ffcf78':'#94c8ff'}/>
    <path d={'M0 0l24-18h'+width+'l-24 18Z'} fill={cube?'#ffeac4':'#cde7ff'}/>
    <path d={'M'+width+' 0l24-18v'+height+'l-24 18Z'} fill={cube?'#e7a14c':'#628fdb'}/>
    {cube?<g transform={'translate(36 36) rotate('+pose*90+')'}>
      <path d="M0-23L22 15H-22Z" fill="#fff1cc"/>
    </g>:<path d={'M'+(width*.5-9)+' 0l24-18h18L'+(width*.5+9)+' 0v'+height+'h-18Z'} stroke="none" fill="#ffebbc"/>}
    <circle cx={width/2} cy={height*.26} r="6" fill="#244e9c" stroke="white" strokeWidth="2"/>
  </g>
}

function SolidTask({index}:Round){
  const [pose,turn]=useState(0)
  const [pushed,push]=useState(false)
  const [seen,mark]=useState([false,false])
  const rolls=index===1||(!index&&pose===1)
  const done=seen.every(Boolean)
  const poses=index===0?['立起来','横着放']:index===1?['蓝点朝上','蓝点朝右']:['原来的面','换一面']
  const report=index===0?'圆柱有两个平平的圆面，还有一个弯弯的侧面。立着能站稳，横着能连续滚。'
    :index===1?'球朝哪边放，贴桌的部分都弯弯的，换个方向也能滚。'
    :index===2?'长方体纸盒的六个面都是平的。换个面，仍能平放。':'正方体的六个面都是一样大的正方形。换一面也能平放。'
  function test(){
    push(!pushed)
    mark(seen.map((v,i)=>v||pose===i))
  }
  return <>
    <p>轻推<b>{objects[index]}</b>，盯着蓝点看。换个方向摆，再推一次。哪次能连续滚起来？</p>
    <div className="jsh-stage">
      <svg viewBox="0 0 370 179" role="img" aria-label={objects[index]+'，'+poses[pose]+(pushed?(rolls?'，沿着弯面滚到右边':'，平底贴着桌往右滑'):'，在左边准备')}>
        <rect x="3" y="3" width="364" height="170" rx="14" fill="#f0f7ff"/>
        <path d="M3 132H367V160Q367 173 354 173H16Q3 173 3 160Z" fill="#ffdfaa"/>
        <path d="M9 146H361" stroke="#b77734" strokeWidth="2.5"/>
        {ids(10).map(i=><path key={i} d={'M'+(25+i*35)+' 154v9'} stroke="#b97e3e" strokeWidth="2" strokeLinecap="round"/>)}
        <path d={pushed?'M206 93h-42m12-12-12 12 12 12':'M164 93h42m-12-12 12 12-12 12'} stroke="#658dcb" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <g key={pose}><g className="jsh-path" style={{transform:'translateX('+(pushed?290:80)+'px)'}}>
          <ellipse cy="145" rx="58" ry="5" fill="#885f3533"/>
          <BodyArt kind={index} pose={pose} pushed={pushed}/>
        </g></g>
      </svg>
      <div className="jsh-tags">{poses.map((label,i)=><span key={label} data-done={seen[i]}>
        {label} · {seen[i]?(index===1||(!index&&i)?'滚':'滑'):'待试'}
      </span>)}</div>
    </div>
    <div className="jsh-actions">
      <button type="button" className="jsh-primary" onClick={test}>{pushed?'往回推':'轻轻推'}</button>
      <button type="button" onClick={()=>{turn(1-pose);push(false)}}><RotateCw size={17} aria-hidden="true"/>{index===0?poses[1-pose]:'转个身'}</button>
    </div>
    <Hint done={done}>
      {done?report:seen[pose]?(rolls?'蓝点跟着转了一圈左右，物体沿弯面滚动。':'蓝点一直朝同一边，物体贴着平面滑动。')+'换个方向摆好再推一推。'
        :'看贴桌处是平的还是弯的。这次只轻推，不推倒物体。滚动时蓝点会绕着中心转。'}
    </Hint>
  </>
}

function Solid(){
  return <Bench title="轻推积木和小球" count={objects.length} Task={SolidTask}/>
}

const flatRounds=[
  {name:'三棱柱积木',target:1,faces:[2,1],site:['长侧面','三角底面']},
  {name:'三棱柱积木',target:2,faces:[1,2],site:['三角底面','长侧面']},
  {name:'圆柱罐',target:0,faces:[0,0],site:['上底面','下底面']},
  {name:'长方体积木',target:3,faces:[2,3],site:['长侧面','方形端面']},
]
const shapeNames=['圆形','三角形','长方形','正方形']
const outlines=[
  [[0,-47],[47,0],[0,47],[-47,0],[0,-47]],
  [[-52,40],[0,-50],[52,40],[-52,40]],
  [[-61,-34],[61,-34],[61,34],[-61,34],[-61,-34]],
  [[-43,-43],[43,-43],[43,43],[-43,43],[-43,-43]],
]
function Stamp({kind,prism}:{kind:number,prism:boolean}){
  const points=outlines[kind].map(p=>p.join(',')).join(' ')
  if(kind===0)return <g stroke="#1b7561" strokeWidth="2.2">
    <path d="M-32-34L-5-55A47 47 0 0 1 55 17L32 35Z" fill="#5bc5a4"/>
    <circle r="47" fill="#d2faef"/><circle r="39" fill="#9be0cc" stroke="none"/>
  </g>
  const height=kind===1?40:kind===2?34:43
  const width=kind===1?52:kind===2?61:43
  return <g stroke="#a45c20" strokeWidth="2.2" strokeLinejoin="round">
    {kind===1?<path d="M0-50L24-65L76 25L52 40Z" fill="#f5ab50"/>:<>
      <path d={'M-'+width+' -'+height+'l19-19h'+(2*width)+'l-19 19Z'} fill="#ffdc9e"/>
      <path d={'M'+width+' -'+height+'l19-19'+(prism?'L'+width+' '+height:'v'+height*2+'l-19 19')+'Z'} fill="#ed9644"/>
    </>}
    <polygon points={points} fill="#ffe7b9"/>
  </g>
}

function TraceTask({index}:Round){
  const {name,target,faces,site}=flatRounds[index]
  const [pose,flip]=useState(0)
  const [line,trace]=useState(0)
  const kind=faces[pose],points=outlines[kind]
  const finished=line===points.length-1, done=finished&&target===kind
  const segment=(n:number)=>'M'+points[n].join(' ')+(kind===0?'A47 47 0 0 1 ':'L')+points[n+1].join(' ')
  return <>
    <p>用<b>{name}</b>的一个平面描出<b>{target===2?'长长的':''}{shapeNames[target]}</b>。沿边描到底，看看该不该换个面。</p>
    <div className="jsh-stage">
      <svg viewBox="0 0 378 195" role="img" aria-label={name+'的'+site[pose]+'对着纸，已描 '+line+' 段'+(finished?'，画出'+shapeNames[kind]:'')}>
        <rect x="207" y="12" width="161" height="145" rx="10" fill="#dbe8fa"/>
        <rect x="203" y="8" width="161" height="145" rx="10" fill="#fbfdff" stroke="#9ebce4" strokeWidth="2"/>
        <g transform="translate(84 86)"><Stamp kind={kind} prism={index<2}/></g>
        <path d="M171 84h24m-9-9 9 9-9 9" fill="none" stroke="#799bd2" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <g transform="translate(283 80)">
          {ids(points.length-1).map(i=><path key={i} d={segment(i)} stroke="#8daac8" strokeWidth="2.5" fill="none" strokeDasharray="4 5"/>)}
          <g key={pose}>{ids(points.length-1).map(i=><path className="jsh-stroke" key={i} d={segment(i)} fill="none" stroke="#235ab9" strokeWidth="5" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={i<line?0:1}/>)}</g>
          {!finished&&<g className="jsh-pencil" style={{transform:'translate('+points[line][0]+'px,'+points[line][1]+'px)'}}>
            <circle r="5" fill="#183f81"/>
            <path d="M2-2L8-18L19-8Z" fill="#e6b879" stroke="#ad7035" strokeWidth="1.4"/>
            <path d="M8-18L28-38L39-28L19-8Z" fill="#e77c3a" stroke="#a94f1a" strokeWidth="1.6"/>
            <path d="M13-20l16-16" stroke="#ffc876" strokeWidth="3" strokeLinecap="round"/>
          </g>}
        </g>
        <g fill="#254b82" textAnchor="middle" fontSize="18" fontWeight="600">
          <text x="86" y="183">{site[pose]}</text>
          <text x="283" y="183">{finished?shapeNames[kind]:'已描 '+line+' 段'}</text>
        </g>
      </svg>
    </div>
    <div className="jsh-actions">
      <button type="button" className="jsh-primary" disabled={finished} onClick={()=>trace(line+1)}>{finished?'已合拢':kind===0?'描一段弧':'描一条边'}</button>
      <button type="button" disabled={!line} onClick={()=>trace(line-1)} aria-label="擦掉上一笔"><Undo2 size={18} aria-hidden="true"/></button>
      <button type="button" onClick={()=>{flip(1-pose);trace(0)}}>{line?'换面重描':'换个面'}</button>
    </div>
    <Hint done={done}>
      {done?kind===0?'四段弯线合成一个圆，没有尖角。换到圆柱另一头，还能描出一样大的圆。'
        :kind===1?'三条直边首尾相接，围成三角形。再把积木翻到长侧面，比一比。'
        :kind===3?'四条边一样长，四个角都是直角。这一面能描出正方形。'
        :'两条长边、两条短边，四个角都是直角。换到这块积木的底面再描，图形就变了。'
        :finished?'这一面描出的是'+shapeNames[kind]+'。再换个面，看看有几条边，哪几条一样长。'
        :line?'沿着虚线接着描，让笔尖回到出发的地方。':'左边浅色的面要贴住纸。右边虚线是它的边，点一下描一段。'}
    </Hint>
  </>
}

function Flat(){
  return <Bench title="换个面，沿边描一圈" count={flatRounds.length} Task={TraceTask}/>
}

const stories=['小鱼','小鸟','小兔']
function Story({kind}:{kind:number}){
  return <svg viewBox="0 0 48 48" aria-hidden="true">
    {kind===0?<g stroke="#1d6595" strokeWidth="2" strokeLinejoin="round">
      <path d="M33 24L44 13V35Z" fill="#74bce6"/>
      <path d="M18 14Q24 4 33 11L29 21M18 33Q24 44 31 36L28 30" fill="#4799e4"/>
      <ellipse cx="19" cy="24" rx="16" ry="12" fill="#abe5ff"/>
      <path d="M23 14Q32 24 23 34" fill="#489bd7" stroke="none"/>
      <circle cx="12" cy="21" r="2.7" fill="#193b59" stroke="none"/>
      <path d="M8 27Q11 31 14 27" fill="none" strokeLinecap="round"/>
    </g>:kind===1?<g stroke="#ad6325" strokeWidth="2" strokeLinejoin="round">
      <path d="M20 32v10m8-10v10" fill="none" strokeLinecap="round"/>
      <path d="M8 21L2 16V32L12 31Q22 43 34 34Q42 30 39 15Q37 5 26 7Q19 9 17 17Z" fill="#ffda75"/>
      <path d="M27 22Q17 17 10 27Q23 38 27 22Z" fill="#f0a342"/>
      <path d="M39 16L46 21L39 24Z" fill="#f57b27"/>
      <circle cx="32" cy="15" r="2.4" fill="#52371f" stroke="none"/>
    </g>:<g stroke="#855786" strokeWidth="2">
      <ellipse cx="16" cy="15" rx="6" ry="13" fill="#f9e9fa"/>
      <ellipse cx="31" cy="15" rx="6" ry="13" fill="#f9e9fa"/>
      <path d="M16 8v9m15-9v9" stroke="#ea9ab2" strokeWidth="4" strokeLinecap="round"/>
      <ellipse cx="24" cy="30" rx="18" ry="14" fill="#fff5fb"/>
      <circle cx="16" cy="29" r="2.3" fill="#3e375a" stroke="none"/>
      <circle cx="32" cy="29" r="2.3" fill="#3e375a" stroke="none"/>
      <path d="M20 33h8l-4 4Z" fill="#e88eae" stroke="none"/>
    </g>}
  </svg>
}

const ballots=[[0,1,1,0,1,0],[1,2,1,2,2,1,2],[2,0,1,0,2,1,2,2],[1,1,0,2,1,0,1]]
function TallyTask({index}:Round){
  const votes=ballots[index]
  const [focus,point]=useState(0)
  const [log,record]=useState(votes.map(()=>-1))
  const kinds=[...new Set(votes)].sort()
  const missing=log.filter(v=>v<0).length
  const wrong=log.findIndex((v,i)=>v>=0&&votes[i]!==v)
  const done=!missing&&wrong<0
  function mark(kind:number){
    const next=log.map((v,i)=>i===focus?kind:v)
    record(next)
    const gap=next.findIndex(v=>v<0)
    if(kind!==votes[focus])return
    const error=next.findIndex((v,i)=>v!==votes[i])
    if(gap>=0||error>=0)point(gap>=0?gap:error)
  }
  const summary=kinds.map(kind=>stories[kind]+' '+log.filter(v=>v===kind).length+' 票').join('，')
  return <>
    <p>每人举一张故事票。看选中的图，点下面对应的一行画一笔。记错了，点那张票就能改。</p>
    <div className="jsh-votes" role="group" aria-label="故事票">
      {votes.map((kind,i)=><button type="button" key={i} aria-pressed={focus===i} data-recorded={log[i]>=0}
        aria-label={'第 '+(i+1)+' 票选'+stories[kind]+(log[i]<0?'，未记':'，记在'+stories[log[i]]+'行')} onClick={()=>point(i)}>
        <Story kind={kind}/><span>{i+1} 号</span>
        {log[i]>=0&&<i aria-hidden="true" data-wrong={log[i]!==kind}>{log[i]===kind?'✓':'×'}</i>}
      </button>)}
    </div>
    <div className="jsh-poll" role="group" aria-label="按故事记票">
      {kinds.map(kind=>{
        const marked=log.map((v,i)=>v===kind?i:-1).filter(i=>i>=0)
        return <button type="button" key={kind} onClick={()=>mark(kind)} aria-label={'给'+stories[kind]+'记票，现有 '+marked.length+' 票'}>
          <Story kind={kind}/><b>{stories[kind]}</b>
          <span className="jsh-tallies" aria-hidden="true">{marked.map(i=><i key={i} data-wrong={votes[i]!==kind}/>)}</span>
          <span>{marked.length} 票</span>
        </button>
      })}
    </div>
    <Hint done={done}>
      {done?<><b>{summary}。</b>合起来 {votes.length} 笔，正好每张票一笔。再点同一张票改行，原来那一笔会跟着搬过去。</>
        :log[focus]>=0&&log[focus]!==votes[focus]?'第 '+(focus+1)+' 号记进了'+stories[log[focus]]+'行。看看票上的小动物，点和它相同的那行，把记号挪过去。'
        :wrong>=0?'第 '+(wrong+1)+' 号还打着叉。点它，再找长得一样的小动物。'
        :<>现在看 <b>{focus+1} 号</b>。{log[focus]>=0?'已经有一笔了，点另一行能改票。':'找出和票上一样的小动物。'}还有 {missing} 张没记。</>}
    </Hint>
  </>
}

function Tally(){
  return <Bench title="给故事票画记号" count={ballots.length} Task={TallyTask}/>
}

function Cup({count,number}:{count:number,number:number}){
  const colors=['#3c80cc','#df674b','#5ba85a','#a76fc9','#e6a51e']
  return <svg viewBox="0 0 86 110" aria-hidden="true">
    <ellipse cx="43" cy="103" rx="31" ry="4" fill="#c5dbeb"/>
    <ellipse cx="43" cy="55" rx="37" ry="8" fill="#458671" stroke="#186453" strokeWidth="2"/>
    {ids(count).map(i=><g key={i} transform={'translate('+(43+12*(i-(count-1)/2))+' '+(8+i%2*9)+')'}>
      <path d="M-5 12L0 1L5 12V67H-5Z" fill="#f5d5a6" stroke="#9e612c" strokeWidth="1.3"/>
      <path d="M-2 6L0 1L2 6Z" fill="#1f3c50"/>
      <rect x="-5" y="12" width="10" height="55" rx="2" fill={colors[i]}/>
      <path d="M-2 15v32" stroke="#fff" strokeWidth="2" opacity=".55"/>
    </g>)}
    <path d="M6 55Q43 70 80 55L74 93Q43 110 12 93Z" fill="#80d8be" stroke="#186453" strokeWidth="2"/>
    <path d="M11 70Q43 82 75 70" fill="none" stroke="#54b69a" strokeWidth="5"/>
    <circle cx="43" cy="82" r="15" fill="#f4fffb" stroke="#36886d" strokeWidth="1.6"/>
    <text x="43" y="89" textAnchor="middle" fontSize="20" fontWeight="700" fill="#155040">{number}</text>
  </svg>
}

const packs=[
  {target:3,initial:[2,4,3,2]},
  {target:4,initial:[5,2,3]},
  {target:2,initial:[3,3,1,1]},
  {target:5,initial:[4,3,3]},
]
function GroupTask({index}:Round){
  const {target,initial}=packs[index]
  const [cups,fill]=useState(initial)
  const [focus,choose]=useState(0)
  const total=cups.reduce((a,b)=>a+b,0)
  const equal=cups.every(n=>n===cups[0])
  const done=equal&&cups[0]===target
  const next=cups.findIndex(n=>n!==target)
  const active=cups[focus]!==target?focus:next
  function adjust(by:number){fill(cups.map((n,i)=>i===focus?n+by:n))}
  return <>
    <p>给 {cups.length} 个笔筒各装 <b>{target} 支</b>铅笔。点一个笔筒，再添笔或取笔。留意每筒对应哪个加数。</p>
    <div className="jsh-cups" role="group" aria-label="选择笔筒">
      {cups.map((n,i)=><button type="button" key={i} aria-pressed={focus===i}
        aria-label={'第 '+(i+1)+' 筒，有 '+n+' 支'} onClick={()=>choose(i)}>
        <Cup count={n} number={i+1}/><span>{n} 支</span>
      </button>)}
    </div>
    <div className="jsh-sums"><b>{cups.map((n,i)=><span key={i}>{i>0?'＋':''}<span style={focus===i?{textDecoration:'underline',textUnderlineOffset:'4px',color:'#ad3d13'}:{}}>{n}</span></span>)}＝{total}</b>
      {equal&&<b>{cups[0]} × {cups.length} ＝ {total}</b>}
    </div>
    <div className="jsh-actions">
      <button type="button" disabled={cups[focus]===0} onClick={()=>adjust(-1)}>取出 1 支</button>
      <button type="button" disabled={cups[focus]===5} onClick={()=>adjust(1)}>添上 1 支</button>
    </div>
    <Hint done={done}>
      {done?<><b>{cups.length} 个 {target} 相加</b>，可写成 {target} × {cups.length} ＝ {total}。取走一支，看看还能不能照原式算。</>
        :equal?'现在各筒一样多，可以写乘法。目标是每筒 '+target+' 支，再调一调。'
        :<>第 {active+1} 筒{cups[active]>target?'多了':'少了'} {Math.abs(cups[active]-target)} 支。{active!==focus?'先点这个筒。':''}
          {total===target*cups.length?'总数够了，还要让每个加数都一样。':'加数下的短线跟着选中的笔筒走。'}</>}
    </Hint>
  </>
}

function Groups(){
  return <Bench title="让每筒铅笔一样多" count={packs.length} Task={GroupTask}/>
}

const gardens=[[5,7,6],[5,8,6],[7,6,6],[4,9,6],[6,4,5]]
function chant(a:number,b:number){
  const digit='零一二三四五六七八九',n=a*b
  return digit[Math.min(a,b)]+digit[Math.max(a,b)]+digit[Math.floor(n/10)]+'十'+(n%10?digit[n%10]:'')
}
function TableTask({index}:Round){
  const [start,per,target]=gardens[index]
  const [rows,arrange]=useState(start)
  const [turned,turn]=useState(false)
  const done=rows===target
  const delta=rows-start
  const x=155-(turned?rows:per)*15, y=132-(turned?per:rows)*15
  const dims=(turned?[rows,per]:[per,rows])
  return <>
    <p>已有 {start} 排，每排 {per} 朵花。请变成<b> {target} 个 {per}</b>。转过花圃还能从另一个方向数。</p>
    <div className="jsh-stage">
      <div className="jsh-count">
        <svg viewBox="0 -14 310 292" role="img" aria-label={'花圃里有 '+dims[1]+' 排，每排 '+dims[0]+' 朵，共 '+rows*per+' 朵'}>
          <rect x="2" y="-12" width="306" height="288" rx="19" fill="#edfaf3"/>
          <g transform={'translate('+x+' '+y+')'}>
            {ids(rows).map(row=><g key={row} transform={'translate('+(turned?30*row:0)+' '+(turned?0:30*row)+')'}>
              <rect x=".7" y=".7" width={(turned?30:30*per)-1.4} height={(turned?30*per:30)-1.4} rx="8" fill={row>=start?'#ffddae':'#c8eee1'}/>
              {ids(per).map(col=><g key={col} transform={'translate('+(15+(turned?0:30*col))+' '+(15+(turned?30*col:0))+')'}>
                {ids(5).map(p=><ellipse key={p} cy="-6.7" rx="4.5" ry="5.2" transform={'rotate('+p*72+')'} fill={row>=start?'#f68d65':'#6796e3'} stroke={row>=start?'#b74a29':'#265ca8'} strokeWidth=".9"/>)}
                <circle r="4.8" fill="#ffdc68" stroke="#815330" strokeWidth=".9"/>
              </g>)}
            </g>)}
          </g>
        </svg>
      </div>
      <b className="jsh-flower-sum"><span>{dims[1]} 排，每排 {dims[0]} 朵</span><span>{dims[1]} × {dims[0]} ＝ {rows*per}</span></b>
    </div>
    <div className="jsh-actions">
      <button type="button" disabled={rows<=2} onClick={()=>arrange(rows-1)}>减{turned?'一列':'一排'}</button>
      <button type="button" disabled={rows>=8} onClick={()=>arrange(rows+1)}>添{turned?'一列':'一排'}</button>
      <button type="button" aria-pressed={turned} onClick={()=>turn(!turned)}><RotateCw size={16} aria-hidden="true"/>转花圃</button>
    </div>
    <Hint done={done}>
      {done?<>从“{chant(start,per)}”{delta>0?'添':'减'} {Math.abs(delta)} 组，每组 {per} 朵。<b>{start*per}{delta>0?'＋':'−'}{Math.abs(delta)*per}＝{rows*per}</b>，就是“{chant(rows,per)}”。转过来再数，总数不变。</>
        :<>从 {start*per} 朵出发，每次改变 {per} 朵。现在{rows>target?'多了':'还差'} {Math.abs(rows-target)} {turned?'列':'排'}。{turned?'转过来后，原先的一整排成了一整列。':''}</>}
    </Hint>
  </>
}

function Tables(){
  return <Bench title="添一排花，找相邻的口诀" count={gardens.length} Task={TableTask}/>
}

const stampNames=['星','月','云','花']
function Bead({kind}:{kind:number}){
  return <svg viewBox="0 0 40 40" aria-hidden="true">
    {kind===0?<path d="M20 3L25 14L37 16L28 25L30 37L20 31L9 37L12 25L3 16L15 14Z" fill="#ffc250" stroke="#b16723" strokeWidth="2" strokeLinejoin="round"/>
      :kind===1?<path d="M23 3A17 17 0 1 0 37 25Q16 29 23 3Z" fill="#bda4f0" stroke="#67419d" strokeWidth="2"/>
      :kind===2?<path d="M9 31A8 8 0 0 1 9 15A11 11 0 0 1 30 17A7 7 0 0 1 31 31Z" fill="#a6dafa" stroke="#3b6eaa" strokeWidth="2"/>
      :<>{ids(5).map(i=><circle key={i} cx="20" cy="10" r="7.5" transform={'rotate('+72*i+' 20 20)'} fill="#ff9b90" stroke="#ad4841" strokeWidth="1.4"/>)}
        <circle cx="20" cy="20" r="6" fill="#ffdc67" stroke="#ae5b28" strokeWidth="2"/></>}
  </svg>
}

const ribbons=[
  {group:[0,1,2],target:14},
  {group:[2,1,3,0],target:16},
  {group:[3,0,3,2],target:13},
  {group:[1,3],target:11},
]
function CycleTask({index}:Round){
  const {group,target}=ribbons[index]
  const [n,stamp]=useState(0)
  const unit=group.length, sets=Math.floor(n/unit), left=n%unit
  const total=Math.ceil(target/unit)*unit+unit, done=n===target
  return <>
    <p>做一条花边。按这组花纹反复印，停在<b>第 {target} 个</b>，看看最后印出什么。</p>
    <div className="jsh-legend">每组{group.map((kind,i)=><Bead key={i} kind={kind}/>)}
      <b>{group.map(i=>stampNames[i]).join('、')}</b>
    </div>
    <div className="jsh-stage">
      <div className="jsh-beads" role="img" aria-label={n?'印到第 '+n+' 个，是'+stampNames[group[(n-1)%unit]]+'。完成 '+sets+' 组，余 '+left+' 个':'还没有印图案'}>
        {ids(total/unit).map(k=><div key={k} className="jsh-run" data-filled={(k+1)*unit<=n}>
          {group.map((kind,i)=>{
            const pos=k*unit+i+1
            return <span key={i} className="jsh-token" data-ghost={pos>n} data-next={pos===n+1} data-target={pos===target}>
              {pos<=n?<Bead kind={kind}/>:<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="12" stroke="#4775b4" strokeWidth="3" fill="white" strokeDasharray="4 3"/></svg>}
              {pos}
            </span>
          })}
        </div>)}
      </div>
      <b>印了 {n} 个 · {sets} 组余 {left} 个</b>
    </div>
    <div className="jsh-actions">
      <button type="button" onClick={()=>stamp(n+unit)} disabled={n+unit>total||left!==0}>印一整组</button>
      <button type="button" onClick={()=>stamp(n+1)} disabled={n===total}>印一个</button>
      <button type="button" onClick={()=>stamp(n-1)} disabled={!n} aria-label="擦掉最后一个"><Undo2 size={18} aria-hidden="true"/></button>
    </div>
    <Hint done={done}>
      {done?<><b>{n}÷{unit}＝{sets}{left?' 余 '+left:''}</b>。{left?'数完 '+sets+' 整组，再找下一组的第 '+left+' 个。':'正好印完一整组，位置就在这一组末尾。'}第 {target} 个是<b>{stampNames[group[(target-1)%unit]]}</b>。</>
        :n>target?'越过了 '+(n-target)+' 格。点回退箭头，把多印的擦去。'
        :left?'这一组已经印了 '+left+' 个。接着一个个印，印满就能再用整组。'
        :target-n>=unit?'每个框里有 '+unit+' 个位置。先按整组往前跳，看看能跳几组。'
        :'离目标不够整组了。改用“印一个”，每印一次看一次序号。'}
    </Hint>
  </>
}

function Cycle(){
  return <Bench title="盖印章，找第几个" count={ribbons.length} Task={CycleTask}/>
}

const cardinal=['北','东','南','西']
const places=['小山','校门','花园','松树']
const around=(n:number)=>(n%4+4)%4
const walks=[[0,-1,1],[0,1,2],[2,1,0],[3,-1,3],[1,1,1],[2,-1,2]]
function Place({index}:{index:number}){
  if(index===0)return <g strokeLinejoin="round" strokeWidth="2">
    <path d="M-29 17L-7-18L15 17Z" fill="#829ed0" stroke="#48678c"/>
    <path d="M-9 17L10-14L29 17Z" fill="#80c6bf" stroke="#35776d"/>
    <path d="M-17-2L-7-18L3-2L-5-5L-9-1L-12-4Z" fill="#fff" stroke="#48678c"/>
  </g>
  if(index===1)return <g strokeLinejoin="round" strokeWidth="2" stroke="#854b2b">
    <rect x="-23" y="-13" width="46" height="32" rx="2" fill="#ffd896"/>
    <path d="M-28-11L0-23L28-11Z" fill="#e37850"/>
    <path d="M-11 19V-3H11V19M0-3V19" fill="#8abbf0"/>
    <circle cy="-13" r="5" fill="white"/>
  </g>
  if(index===2)return <g>
    <path d="M-17 16V0M1 16V-9M17 16V0" stroke="#24785e" strokeWidth="3"/>
    <rect x="-26" y="13" width="52" height="8" rx="4" fill="#5abc82"/>
    {[-17,0,17].map(x=><g key={x} transform={'translate('+x+' '+(x===0?-10:0)+')'}>
      <circle r="9" fill={x===0?'#ffc663':'#fc988c'} stroke="#ae5945" strokeWidth="2"/>
      <circle r="3" fill="#fff8bf"/>
    </g>)}
  </g>
  return <g strokeWidth="2" strokeLinejoin="round">
    <rect x="-5" y="9" width="10" height="14" fill="#bb7e45" stroke="#864e22"/>
    <path d="M0-24L-15-3H-9L-21 14H21L9-3H15Z" fill="#69c596" stroke="#217b55"/>
    <path d="M0-17V9M-7 2L0 9L7 2" fill="none" stroke="#d5ffcf" strokeLinecap="round"/>
  </g>
}

function DirectionTask({index}:Round){
  const [start,side,goal]=walks[index]
  const [heading,rotate]=useState(start)
  const [reach,show]=useState(false)
  const facing=around(heading), hand=around(heading+side), label=side===1?'右手':'左手'
  const done=reach&&hand===goal
  const step=(by:number)=>{rotate(heading+by);show(false)}
  const coords=[[164,48],[280,164],[164,279],[48,164]]
  return <>
    <p>让小向导用<b>{label}</b>指向{cardinal[goal]}边的<b>{places[goal]}</b>。先转身，再伸手。帽尖朝着前方。</p>
    <div className="jsh-stage jsh-map">
      <svg viewBox="0 0 328 328" role="img" aria-label={'小向导面朝'+cardinal[facing]+'，'+label+(reach?'伸向':'朝着')+cardinal[hand]+'边的'+places[hand]+'。北有小山，东有校门，南有花园，西有松树'}>
        <rect x="2" y="2" width="324" height="324" rx="23" fill="#eef8ed"/>
        <path d="M164 43V285M43 164H285" stroke="#f3dfaf" strokeWidth="57"/>
        <circle cx="164" cy="164" r="71" fill="#f8efd5" stroke="#d3b781" strokeWidth="2" strokeDasharray="5 5"/>
        {coords.map(([x,y],i)=><g key={i} transform={'translate('+x+' '+y+')'}>
          <rect x="-41" y="-40" width="82" height="82" rx="13" fill={goal===i?'#fff3d8':'#fff'} stroke={goal===i?'#b45e1c':'#a5c6bb'} strokeWidth={goal===i?3:1.6}/>
          <g transform="translate(0 -9)"><Place index={i}/></g>
          <text y="31" fill={goal===i?'#883e12':'#264f48'} textAnchor="middle" fontSize="17" fontWeight="600">{cardinal[i]} · {places[i]}</text>
        </g>)}
        <g transform="translate(164 164)">
          <g className="jsh-stencil" style={{transform:'rotate('+heading*90+'deg)'}}>
            <rect x="-28" y="1" width="20" height="37" rx="9" fill="#365777"/>
            <rect x="8" y="1" width="20" height="37" rx="9" fill="#365777"/>
            <path d="M-42 4Q0-3 42 4" stroke="#3972cf" strokeWidth="18" strokeLinecap="round"/>
            <circle cx={-side*45} cy="4" r="10" fill="#f9bc8d" stroke="#b86534" strokeWidth="2"/>
            <path d={'M'+side*29+' 4H'+side*(reach?61:36)} stroke="#e57d2e" strokeWidth="18" strokeLinecap="round"/>
            <circle cx={side*(reach?65:45)} cy="4" r="11" fill="#ffcb96" stroke="#a5582d" strokeWidth="2"/>
            <path d={'M'+side*(reach?67:47)+' 4h'+side*10} stroke="#a5582d" strokeWidth="5.5" strokeLinecap="round"/>
            <path d={'M'+side*(reach?67:47)+' 4h'+side*10} stroke="#ffcb96" strokeWidth="3" strokeLinecap="round"/>
            <ellipse cy="1" rx="31" ry="28" fill="#774332" stroke="#713b26" strokeWidth="2"/>
            <path d="M-29-5Q-39-39 0-48Q39-39 29-5Z" fill="#f19c41" stroke="#a85119" strokeWidth="2"/>
            <circle r="28" fill="#ffce62" stroke="#b16621" strokeWidth="2"/>
            <path d="M0-19L-13-3H-5V12H5V-3H13Z" fill="#183f76"/>
          </g>
        </g>
      </svg>
      <b>面朝{cardinal[facing]} · 左{cardinal[around(facing-1)]} · 右{cardinal[around(facing+1)]}</b>
    </div>
    <div className="jsh-actions">
      <button type="button" onClick={()=>step(-1)}><RotateCcw size={16} aria-hidden="true"/>左转</button>
      <button type="button" onClick={()=>step(1)}><RotateCw size={16} aria-hidden="true"/>右转</button>
      <button type="button" className="jsh-primary" onClick={()=>show(!reach)}>{reach?'收回手':'伸'+label}</button>
    </div>
    <Hint done={done}>
      {done?<><b>{label}指到{places[goal]}了。</b>小向导从朝{cardinal[start]}转到朝{cardinal[facing]}，{places[goal]}一直在{cardinal[goal]}边。转半圈，看看哪只手会指向它。</>
        :reach?label+'指着'+cardinal[hand]+'边的'+places[hand]+'。转动小向导，看看橙色袖子能不能对准'+places[goal]+'。'
        :'跟着帽子的箭头想象自己站在路口。转身时两只手跟着转，四周的景物留在原处。'}
    </Hint>
  </>
}

function Direction(){
  return <Bench title="转身找方向" count={walks.length} Task={DirectionTask}/>
}

const angles=[[0,60,-30],[30,120,60],[-15,90,15],[45,75,0],[15,105,45]]
function CornerTask({index}:Round){
  const [first,opening,initial]=angles[index]
  const [joined,meet]=useState(false)
  const [paper,turn]=useState(initial)
  const [angle,bend]=useState(opening)
  const [long,stretch]=useState(false)
  const aligned=joined&&paper===first
  const done=aligned&&angle===90
  return <>
    <p>把蓝纸角贴到橙色角上，先让两个顶点碰在一起，再把有圆点的两条边对齐。试着调出直角。</p>
    <div className="jsh-stage jsh-corner">
      <svg viewBox="0 0 340 280" role="img" aria-label={'纸角和橙色角'+(joined?'顶点已重合':'顶点还没重合')+(aligned?'，圆点边已贴齐。橙色角'+(angle===90?'和直角一样大':angle>90?'比直角大':'比直角小'):'')}>
        <rect x="2" y="2" width="336" height="276" rx="16" fill="#f6faff"/>
        {ids(10).map(i=><path key={i} d={'M'+(35+30*i)+' 10v260'} stroke="#e3edf9"/>)}
        {ids(8).map(i=><path key={i} d={'M17 '+(35+30*i)+'h306'} stroke="#e3edf9"/>)}
        <g className="jsh-stencil" style={{transform:'translate('+(joined?'170px,141px':'99px,156px')+') rotate('+paper+'deg)'}}>
          <path d="M0 0H89V-89H0Z" fill="#b3d8ff" fillOpacity=".65" stroke="#749ccf" strokeWidth="2"/>
          <path d="M0-89V0H89" fill="none" stroke="#2669c6" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M0-17H17V0" fill="none" stroke="#2669c6" strokeWidth="3"/>
          <circle cx="65" r="9" fill="white" stroke="#245fb6" strokeWidth="4"/>
          <circle r="7" stroke="#245fb6" strokeWidth="4" fill="#fff"/>
        </g>
        <g transform={'translate(170 141) rotate('+first+')'} stroke="#c75b20" strokeWidth="4" strokeLinecap="round">
          <path d={'M0 0H'+(long?101:123)} strokeDasharray="8 5"/>
          <circle cx="65" r="5" fill="#ffa441" strokeWidth="2"/>
          <g className="jsh-ray" style={{transform:'rotate(-'+angle+'deg)'}}>
            <path d={'M0 0H'+(long?123:101)} strokeDasharray="8 5"/>
            <circle cx={long?123:101} r="3" fill="#ffad51"/>
          </g>
          <circle r="5" fill="#ffae59" strokeWidth="2"/>
        </g>
      </svg>
      <div className="jsh-tags">
        <span data-done={joined}>顶点{joined?'已重合':'分开'}</span>
        <span data-done={aligned}>圆点{aligned?'已对齐':'待对齐'}</span>
      </div>
    </div>
    <div className="jsh-actions jsh-fold-actions">
      <button type="button" className={joined?'':'jsh-primary'} disabled={joined} onClick={()=>meet(true)}>顶点重合</button>
      <button type="button" aria-label="纸角向左转" disabled={!joined||paper<=-45} onClick={()=>turn(paper-15)}><ChevronLeft size={17} aria-hidden="true"/>转纸</button>
      <button type="button" aria-label="纸角向右转" disabled={!joined||paper>=75} onClick={()=>turn(paper+15)}>转纸<ChevronRight size={17} aria-hidden="true"/></button>
    </div>
    <div className="jsh-actions">
      <button type="button" disabled={!joined||angle<=45} onClick={()=>bend(angle-15)}>收小角</button>
      <button type="button" disabled={!joined||angle>=135} onClick={()=>bend(angle+15)}>张大角</button>
      <button type="button" onClick={()=>stretch(!long)}>换边长</button>
    </div>
    <Hint done={done}>
      {done?'两条橙色虚线都贴住纸边，是直角！点“换边长”，看边变长或变短时，张口会不会改变。'
        :!joined?'先找两条边相遇的顶点。点“顶点重合”，把蓝纸的角挪到橙色顶点。'
        :!aligned?'蓝圈还没套住橙点。把纸角向'+(paper<first?'右':'左')+'转，让两个圆点叠在一起。'
        :angle<90?'另一条橙边落在纸里面，张口比纸角小。把橙色角张大一点。':'另一条橙边跑到纸外面，张口比纸角大。把橙色角收小一点。'}
    </Hint>
  </>
}

function Corner(){
  return <Bench title="用纸角贴出直角" count={angles.length} Task={CornerTask}/>
}

export const activities={
  'math-solid':Solid,
  'math-flat':Flat,
  'math-tally':Tally,
  'math-groups':Groups,
  'math-tables':Tables,
  'math-cycle':Cycle,
  'math-direction':Direction,
  'math-corner':Corner,
}
