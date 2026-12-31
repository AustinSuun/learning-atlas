import {useState, type ComponentType, type ReactNode} from 'react'
import {ArrowDown, ArrowUp, Check, Circle, Eye, EyeOff, Hand, Pencil, Plus, RotateCw, Shuffle, Stamp, Undo2, X} from 'lucide-react'
import './juniorArt.css'

type Trial = {round:number}
type XY = [number, number]
const seq = (n:number)=>Array.from({length:n},(_,i)=>i)
const center = (x:number,y:number)=>'translate('+x+' '+y+')'
const pin = ([x,y]:XY,h=256)=>({left:x/3.6+'%',top:100*y/h+'%'})

function lesson(title:string,swap:string,n:number,Scene:ComponentType<Trial>){
  return function ArtWorkshop(){
    const [round,choose]=useState(0)
    return <div className="jart">
      <div className="ja-title">
        <strong>{title}</strong>
        <button type="button" onClick={()=>choose(i=>(i+1)%n)}><Shuffle size={16} aria-hidden/>{swap}</button>
      </div>
      <Scene key={round} round={round}/>
    </div>
  }
}
function Note({done,children}:{done:boolean,children:ReactNode}){
  return <div className="ja-check" role="status" aria-atomic="true" data-done={done}>
    {done&&<Check size={19} strokeWidth={3} aria-hidden/>}<span>{children}</span>
  </div>
}
function Star({x,y,r=1}:{x:number,y:number,r?:number}){
  return <path transform={center(x,y)+' scale('+r+')'} d="M0-12Q1-1 10 0Q1 1 0 12Q-1 1-10 0Q-1-1 0-12" fill="#ffbb3e" stroke="#bb7017" strokeWidth="1.2"/>
}
function Daisy({x,y,r=1,color='#fff4cf'}:{x:number,y:number,r?:number,color?:string}){
  return <g transform={center(x,y)+' scale('+r+')'}>
    {seq(6).map(i=><ellipse key={i} transform={'rotate('+i*60+')'} cy="-9" rx="5" ry="8" fill={color}/>)}
    <circle r="6" fill="#ffb32e" stroke="#aa5a26" strokeWidth="1.2"/>
  </g>
}
function Cloud({x,y,r=1}:{x:number,y:number,r?:number}){
  return <path transform={center(x,y)+' scale('+r+')'} d="M-38 12Q-47-12-25-11C-18-37 18-35 21-12C44-20 52 14 33 14H-29Q-35 14-38 12Z" fill="#fffef8" stroke="#a5cce2" strokeWidth="1.6"/>
}

type Contour={name:string;points:string[];arc:string[];tip:string;fill:string}
const rim:XY[]=[[180,37],[308,112],[180,219],[52,131],[180,128]]
const figures:Contour[]=[
  {name:'小鸟',points:['头顶','嘴尖','肚皮底','尾尖','翅膀'],
    arc:['C238 33 255 63 261 94L308 112','L259 129C259 186 234 220 180 219',
      'C125 219 102 190 95 169L62 166 80 150 52 131','L108 136Q116 41 180 37'],
    tip:'嘴尖伸出去又折回来，翅膀上的花纹藏在轮廓里。',fill:'#ffc455'},
  {name:'茶壶',points:['盖顶','壶把','壶底','壶嘴','花心'],
    arc:['C197 37 200 51 191 59Q235 60 244 88C276 65 307 80 308 112',
      'C311 145 283 174 252 177Q242 203 218 204L217 219H180',
      'H140L138 204Q107 193 99 161Q66 150 52 131',
      'L71 109Q80 126 101 122Q105 101 118 88Q124 64 169 59C160 49 166 37 180 37'],
    tip:'从壶嘴绕到壶把，最外面这圈线保住了两边的弯。',fill:'#79ccbb'},
  {name:'小鱼',points:['背鳍尖','鱼嘴','腹鳍尖','尾巴尖','鱼鳞'],
    arc:['L211 67C256 69 285 87 308 112','L295 124 308 137C282 170 243 184 215 181L180 219',
      'L163 178Q130 173 101 153L58 185 70 143 52 131','L67 116 54 73 104 105Q129 77 157 70L180 37'],
    tip:'鱼鳍和尾巴让线拐弯。里面的鳞片藏起来，仍能看出鱼。',fill:'#ff9c7f'},
]
const moveTo=([x,y]:XY)=>'M'+x+' '+y
function Details({type}:{type:number}){
  return type===0?<g>
    <path d="M261 94L308 112 259 129Z" fill="#e77735"/>
    <path d="M115 141Q140 80 214 121Q207 193 115 141Z" fill="#e58339"/>
    <path d="M113 142Q152 147 163 131M138 152Q165 157 178 144" fill="none" stroke="#ffdaa2" strokeWidth="5" strokeLinecap="round"/>
    <circle cx="222" cy="87" r="10" fill="#3e455d"/><circle cx="225" cy="83" r="3.5" fill="white"/>
    <ellipse cx="227" cy="111" rx="9" ry="5" fill="#f58872"/>
  </g>:type===1?<g>
    <path d="M248 107C290 73 309 139 257 154Q258 126 248 107Z" stroke="#529185" strokeWidth="3" fill="#f2faff"/>
    <path d="M118 88Q181 96 244 88M139 203H218M165 59H193" fill="none" stroke="#317b74" strokeWidth="5"/>
    <path d="M165 63Q130 67 128 85L152 86Q154 70 165 63" fill="#ceefe1"/>
    <Daisy x={180} y={128} r={1.85}/><Daisy x={130} y={146} r={.72}/><Daisy x={230} y={146} r={.72}/>
  </g>:<g>
    <path d="M157 70L180 37 211 67ZM163 178L180 219 215 181ZM104 105L54 73 67 116 52 131 70 143 58 185 101 153Q114 131 104 105" fill="#df6750"/>
    <path d="M230 72Q190 125 230 178" fill="none" stroke="#d0604f" strokeWidth="4"/>
    {[125,151,177].map((x,i)=><path key={x} transform={center(x,118-i*5)} d="M0-13Q17 0 0 13Q17 26 0 39" stroke="#ffead2" strokeWidth="5" fill="none" strokeLinecap="round"/>)}
    <circle cx="255" cy="109" r="11" fill="#354354"/><circle cx="258" cy="105" r="4" fill="white"/>
  </g>
}
function Outline({round}:Trial){
  const [steps,trace]=useState([0]),[miss,warn]=useState(''),[clean,hide]=useState(false)
  const shape=figures[round], last=steps[steps.length-1], done=steps.length===5
  const direction=steps[1]===3?-1:1, next=(last+direction+4)%4
  function go(k:number){
    if(done)return
    if(k===4)return warn(shape.points[k]+'在里面。用手沿着纸和'+shape.name+'碰到的地方走。')
    if(k===last)return warn('铅笔已经在这里。沿着边找下一处空圈。')
    if(steps.length===1&&k===2)return warn('直接往下会穿过'+shape.name+'。先往左或往右走。')
    if(steps.length>1&&k!==next)return warn('别跳过转弯的地方。顺着铅笔往'+shape.points[next]+'走。')
    trace([...steps,k]);warn('')
  }
  const headline=done?'绕回起点了！'+shape.tip:
    miss||(steps.length===1?'铅笔在'+shape.name+'的'+shape.points[0]+'。点旁边的空圈，沿着外边绕一圈。':
      steps.length===4?'只差最后一笔，回到起点。':'画到'+shape.points[last]+'了。继续沿边走，留心下一个拐弯。')
  return <>
    <div className="ja-board ja-outline">
      <svg viewBox="0 0 360 256" role="img" aria-label={shape.name+'，从'+shape.points[0]+'出发，已连好'+(steps.length-1)+'段轮廓线'}>
        <path d={moveTo(rim[0])+shape.arc.join('')+'Z'} fill={clean?'white':shape.fill} stroke="#b38550" strokeWidth="1.6" strokeLinejoin="round"/>
        {!clean&&<Details type={round}/>}
        {steps.slice(1).map((n,i)=>{
          const arc=direction===1?steps[i]:n
          return <path key={i} d={moveTo(rim[arc])+shape.arc[arc]} fill="none" stroke="#16478d" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"
            pathLength="1" strokeDasharray="1 1"
            className={'ja-ink'+(direction===1?'':' ja-reverse')}/>
        })}
        {done&&<><Star x={69} y={52}/><Star x={290} y={193}/></>}
      </svg>
      {!done&&rim.map((p,k)=>k===4&&clean?null:<button key={k} type="button" style={pin(p)}
        className={'ja-hit ja-pin'+(last===k?' ja-last':steps.includes(k)?' ja-start':k===4?' ja-inside':'')}
        aria-label={shape.points[k]+(k===last?'，铅笔在这里':k===0?'，回到起点':steps.includes(k)?'，已画过':'，连到这里')} onClick={()=>go(k)}>
        <span>{last===k?<Pencil size={17} aria-hidden/>:steps.includes(k)?<Check size={15} aria-hidden/>:null}</span>
      </button>)}
    </div>
    <div className="ja-bar">
      <button type="button" disabled={steps.length===1} onClick={()=>{trace(steps.slice(0,-1));warn('');hide(false)}}><Undo2 size={18} aria-hidden/>退一笔</button>
      <button type="button" aria-pressed={clean} onClick={()=>{hide(!clean);warn('')}}>{clean?<Eye size={18} aria-hidden/>:<EyeOff size={18} aria-hidden/>}{clean?'看花纹':'藏花纹'}</button>
    </div>
    <Note done={done}>{headline}</Note>
  </>
}

const stamps=['叶子','红豆','小花','水滴']
const ribbons=[[0,1,1],[2,3,2],[3,0,2],[1,1,3]]
function Motif({id}:{id:number}){
  return <svg aria-hidden viewBox="0 0 62 62" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
    {id===0?<g stroke="#28795d">
      <path d="M13 48Q-1 17 50 7Q62 51 13 48Z" fill="#72c89a"/>
      <path d="M8 54L41 19M18 44L18 30M19 43L34 41M29 33V21M31 31L43 30" fill="none"/>
    </g>:id===1?<g stroke="#b14739">
      <path d="M18 15C-6 37 22 66 44 50C57 41 57 12 43 13C35 12 37 22 30 22C25 22 30 8 18 15Z" fill="#f17b62"/>
      <path d="M15 29Q12 39 25 46" stroke="#ffdac0" fill="none" strokeWidth="6"/>
    </g>:id===2?<g stroke="#bd7324">
      <Daisy x={31} y={31} r={1.48} color="#ffdb6f"/>
      <circle cx="31" cy="31" r="7" fill="#ce6352"/>
    </g>:<g stroke="#276aae">
      <path d="M31 5C25 14 12 25 12 37A19 19 0 0 0 50 37C50 25 37 13 31 5Z" fill="#71b7ee"/>
      <path d="M20 33Q17 40 25 46" fill="none" stroke="white" strokeWidth="5"/>
    </g>}
  </svg>
}
function Ribbon({round}:Trial){
  const unit=ribbons[round], [stamp,ink]=useState<number|null>(null),[marks,print]=useState<number[]>(Array(6).fill(-1))
  const [notice,tell]=useState(''), done=marks.every((x,i)=>x===unit[i%3])
  const count=marks.filter((x,i)=>x===unit[i%3]).length
  function place(i:number){
    if(stamp===null)return tell('先点一枚印章，再点花边上的小格。')
    print(marks.map((x,j)=>i===j?stamp:x))
    tell(stamp===unit[i%3]?'':(i===3?'这里是下一组的开头。':'这格盖上了'+stamps[stamp]+'。')+'对齐样子里的第'+(i%3+1)+'格，换枚印章再盖。')
  }
  return <>
    <div className="ja-board ja-ribbon">
      <div className="ja-template">样子
        <div className="ja-row" role="img" aria-label={'一组是'+unit.map(n=>stamps[n]).join('、')}>
          {unit.map((m,i)=><Motif key={i} id={m}/>)}
        </div>
      </div>
      <div className="ja-strip">{[0,3].map(start=><div key={start} className="ja-row">{seq(3).map(k=>{
        const i=start+k, m=marks[i], filled=m!==-1, correct=m===unit[k], Mark=correct?Check:X
        return <button type="button" key={k} className="ja-cell" aria-label={'第'+(start/3+1)+'组第'+(k+1)+'格，'+(filled?stamps[m]+(correct?'，已对齐':'，待修改'):'空格')}
          data-correct={filled?correct:undefined} onClick={()=>place(i)}>
          {filled?<><Motif id={m}/><Mark className="ja-tick" strokeWidth={3.2} aria-hidden/></>:<span>{k+1}</span>}
        </button>
      })}</div>)}</div>
    </div>
    <div className="ja-toolset" role="group" aria-label="花纹印章">{stamps.map((name,k)=>
      <button type="button" key={name} onClick={()=>{ink(k);tell('')}} aria-pressed={stamp===k}><Motif id={k}/>{name}</button>)}</div>
    <Note done={done}>{done?'两组都对上了！交界处是'+stamps[unit[2]]+'挨着'+stamps[unit[0]]+'。':
      notice||(stamp===null?'照着样子再排两组。先点印章，再点格子。':stamps[stamp]+'印章拿好了，点格子盖上去。'+(count?'已经对齐了'+count+'格。':'同一枚可以连着盖。'))}</Note>
  </>
}
const shells=[
  {from:0,to:3,base:'#8fcf7e',body:'#6bb9a1',rim:'#316e6c',print:'#3b895e'},
  {from:4,to:1,base:'#ffba76',body:'#f1d27e',rim:'#8c5741',print:'#c76546'},
  {from:1,to:4,base:'#95bfed',body:'#88c9da',rim:'#3c587e',print:'#5478bf'},
]
const cap=(x:number,r:number,b:number,h:number)=>'M'+(x-r)+' '+b+' A'+r+' '+h+' 0 0 1 '+(x+r)+' '+b
function Clay({round}:Trial){
  const turtle=shells[round],[height,shape]=useState(turtle.from),[view,turn]=useState(0),[flowers,press]=useState(false)
  const color=turtle.base, ink=turtle.rim, skin=turtle.body, mark=turtle.print
  const h=36+height*20, goal=36+turtle.to*20, done=height===turtle.to&&view===1
  const scenery=['上面','侧面','背面'][view], rear=view===2, x=rear?180:202,r=rear?83:101
  return <>
    <small className="ja-goal">把龟背捏到侧面的蓝虚线那么高。</small>
    <div className="ja-board ja-clay">
      <svg viewBox="0 0 360 226" role="img" aria-label={'从'+scenery+'看小泥龟，龟背'+(h===goal?'和目标一样高':h<goal?'比目标低':'比目标高')+(flowers?'，有压花':'')}>
        <ellipse cx="181" cy={view?190:165} rx={view?148:136} ry={view?22:44} fill="#364145" opacity=".1"/>
        {view===0?<g stroke={ink} strokeWidth="2.8">
          {[-1,1].map(a=><g key={a} transform={'translate(194 113) scale(1 '+a+')'}>
            <ellipse cx="-68" cy="63" rx="19" ry="32" transform="rotate(39 -68 63)" fill={skin}/>
            <ellipse cx="72" cy="55" rx="19" ry="33" transform="rotate(-44 72 55)" fill={skin}/>
          </g>)}
          <path d="M285 102L329 115 284 130Z" fill={skin}/>
          <ellipse cx="79" cy="114" rx="49" ry="38" fill={skin}/>
          {[-1,1].map(j=><g key={j}><circle cx="57" cy={114+j*24} r="6" fill="#fff"/><circle cx="55" cy={114+j*24} r="3" fill="#24455f" stroke="none"/></g>)}
          <ellipse cx="194" cy="114" rx="108" ry="84" fill={color}/>
          <ellipse cx="194" cy="114" rx="97" ry="74" fill="none" stroke={mark} strokeDasharray="6 5"/>
          <ellipse cx="178" cy="95" rx={45+height*5} ry={32+height*4} fill="#fff" opacity={.1+height*.05} stroke="none"/>
          {flowers&&[[148,84],[180,143],[227,91],[248,140]].map(([u,v])=>
            <g key={u}><Daisy x={u} y={v} r={1.05} color={mark}/></g>)}
        </g>:<g stroke={ink} strokeWidth="2.8" strokeLinejoin="round">
          {!rear&&<>
            <path d="M274 136Q300 142 334 129Q320 162 281 162" fill={skin}/>
            <path d="M128 160C108 144 77 174 52 148C20 113 58 73 90 94C107 105 99 129 129 129Z" fill={skin}/>
            <circle cx="68" cy="116" r="8" fill="#fff"/>
            <circle cx="66" cy="115" r="4.5" fill="#28394c" stroke="none"/>
            <circle cx="83" cy="135" r="6" fill="#ffb19d" stroke="none"/>
            <path d="M43 136Q56 147 64 136" fill="none" strokeLinecap="round"/>
          </>}
          {[-1,1].map(a=><path key={a} transform={center(x+a*r*.62,152)}
            d="M-16 0L-23 28Q-25 40-9 40H10Q26 40 21 25L15 0Z" fill={skin}/>)}
          <ellipse cx={x} cy="151" rx={r-4} ry="20" fill={skin}/>
          <path d={cap(x,r,148,h)+'Q'+x+' 168 '+(x-r)+' 148Z'} fill={color}/>
          <path d={cap(x,r-11,147,h-9)} stroke={mark} strokeDasharray="5 6" strokeWidth="2" fill="none"/>
          <ellipse cx={x-26} cy={148-h*.61} rx={r*.31} ry={h*.17} fill="#fff" stroke="none" opacity=".32" transform={'rotate(-12 '+(x-26)+' '+(148-h*.61)+')'}/>
          {flowers&&[-1,0,1].map(i=><Daisy key={i} x={x+i*r*.51} y={147-h*(i?.32:.55)} r={Math.min(1.15,h/52)} color={mark}/>)}
          {rear&&<path d="M169 163Q173 190 204 185Q190 177 188 161" fill={skin}/>}
          {view===1&&<path d={cap(x,r,148,goal)} strokeDasharray="7 6" strokeWidth="4.6" stroke={done?'#136846':'#285bc0'} fill="none" strokeLinecap="round"/>}
          {done&&<><Star x={104} y={42}/><Star x={311} y={68} r={1.3}/></>}
        </g>}
      </svg>
      <span className="ja-corner">{scenery}</span>
    </div>
    <div className="ja-clay-controls">
      <button type="button" onClick={()=>turn((view+1)%3)}><RotateCw size={18} aria-hidden/>转一转</button>
      <button type="button" disabled={height===4} onClick={()=>shape(height+1)}><Plus size={18} aria-hidden/>加团泥</button>
      <button type="button" disabled={height===0} onClick={()=>shape(height-1)}><Hand size={18} aria-hidden/>按低些</button>
      <button type="button" aria-pressed={flowers} onClick={()=>press(!flowers)}><Stamp size={18} aria-hidden/>{flowers?'抹平花':'印朵花'}</button>
    </div>
    <Note done={done}>{view===0?'从上面看，龟壳的大小差不多。转一转，看看龟背鼓起来多高。':
      rear?'从背面能看见小尾巴。再转到侧面，和蓝虚线比一比。':
      done?'龟背贴住了虚线。试着印花、抹花，外面这道弧线会移动吗？':
      (flowers?'花纹变了，背高没变。':'')+(h<goal?'龟背还在虚线下面，试着往上添泥。':'龟背越过了虚线，轻轻往下按一按。')}</Note>
  </>
}

const skies=[
  {object:'雨点',bg:false,goal:[0,3],start:[2,1]},
  {object:'星星',bg:true,goal:[3,0],start:[1,3]},
  {object:'雨点',bg:false,goal:[3,1],start:[0,3]},
]
const radius=(n:number)=>23+n*13
function Rain({round}:Trial){
  const sky=skies[round],[steps,scatter]=useState(sky.start)
  const done=steps.every((s,i)=>s===sky.goal[i]), dense=sky.goal.indexOf(Math.min(...sky.goal))
  const sides=['左','右'], next=steps.findIndex((s,i)=>s!==sky.goal[i])
  function change(i:number,amount:number){scatter(steps.map((v,k)=>i===k?v+amount:v))}
  return <>
    <small className="ja-goal">让中间一点不动，外圈六点站到虚线上。</small>
    <div className="ja-rain">{steps.map((step,i)=>{
      const hit=step===sky.goal[i], side=sides[i], word=side+'边的'+sky.object
      return <section key={i} aria-label={word}>
        <h4>{side}边{hit?' · 对齐了':''}</h4>
        <div className={'ja-sky'+(sky.bg?' ja-night':'')}>
          <svg viewBox="0 0 168 218" role="img" aria-label={word+'共七点，外圈'+(hit?'正好排在虚线上':step<sky.goal[i]?'在虚线里面':'在虚线外面')}>
            {sky.bg?<path fill="#ffdf88" d="M86 10A17 17 0 1 0 102 35Q78 36 86 10"/>:<Cloud x={84} y={37} r={.95}/>}
            <circle cx="84" cy="136" r={radius(sky.goal[i])} stroke={sky.bg?'#dbebff':hit?'#157957':'#7196b0'} strokeDasharray="5 4" strokeWidth="2.2" fill="none"/>
            {seq(7).map(j=>{
              const rad=j===0?0:radius(step), t=j*Math.PI/3-.15
              return <circle key={j} cx={84+rad*Math.cos(t)} cy={136+rad*Math.sin(t)} r="7" fill={sky.bg?'#ffda6b':'#286abb'} stroke={sky.bg?'#fff2c1':'#1d5397'} strokeWidth="1.5"/>
            })}
          </svg>
        </div>
        <div className="ja-duo">
          <button type="button" disabled={step===0} aria-label={word+'挤一挤'} onClick={()=>change(i,-1)}>挤拢</button>
          <button type="button" disabled={step===3} aria-label={word+'散开些'} onClick={()=>change(i,1)}>散开</button>
        </div>
      </section>
    })}</div>
    <Note done={done}>{done?'都是七个点，一样大。'+sides[dense]+'边的点挨得更近，空隙小，看着就更密。':
      sides[next]+'边的'+sky.object+(steps[next]<sky.goal[next]?'还在圈里，往外散开些。':'到了圈外，往里挤一挤。')+'点的大小和个数都不用变。'}</Note>
  </>
}
const wingPins:XY[]=[[52,73],[128,73],[52,173],[128,173]]
const wingColors=[['#f79972','#d26b45'],['#80cfc2','#287869'],['#afa7ec','#725bb2']]
const spotWord=(n:number)=>(n<2?'上排':'下排')+(n%2?'靠折线':'靠纸边')
function Fold({round}:Trial){
  const [paint,brush]=useState(-1),[guess,predict]=useState(-1), [stage,setStage]=useState<'open'|'folded'|'shown'>('open')
  const inFold=stage==='folded', shown=stage==='shown', done=shown&&guess===paint
  const [paper,ink]=wingColors[round]
  const pick=(right:boolean,i:number)=>{
    if(inFold)return
    if(right)predict(i)
    else {brush(i);predict(-1)}
    setStage('open')
  }
  return <>
    <small className="ja-goal">左翅点颜料，右翅猜印子，再合纸。</small>
    <div className="ja-board ja-butterfly">
      <svg viewBox="0 0 360 244" role="img" aria-label={inFold?'合纸轻压':paint<0?'左右两翅各有四个圆圈':
        '左翅'+spotWord(paint)+'有颜料'+(guess<0?'':'，猜在右翅'+spotWord(guess))+(shown?'，印在右翅'+spotWord(paint):'')}>
        {[0,1].map(i=><g key={i} transform={i?'translate(360 0) scale(-1 1)':undefined} stroke={ink} strokeWidth="2.6" opacity={i&&!shown?.34:1}>
          <path d="M180 113Q146 36 73 19C-2 6 8 103 45 119C8 127 7 217 64 223Q133 230 180 147Z" fill={paper}/>
          <path d="M178 131Q91 104 45 119M170 131Q124 119 85 141M30 99Q75 69 80 40" fill="none" strokeWidth="4" opacity=".58"/>
          <Daisy x={86} y={45} r={.82}/><Daisy x={83} y={204} r={.6}/>
          <path d="M39 153Q61 139 103 147M119 58Q104 44 99 43" fill="none" stroke="#fff6db" strokeWidth="5" strokeLinecap="round"/>
        </g>)}
        <path d="M180 0V244" stroke="#54728a" strokeWidth="2" strokeDasharray="5 5"/>
        {shown&&<path d={'M'+wingPins[paint][0]+' '+wingPins[paint][1]+'H'+(360-wingPins[paint][0])} stroke="#304970" strokeDasharray="5 4" strokeWidth="2" fill="none"/>}
        <g stroke="#38475e" strokeWidth="3" fill="#465979" strokeLinecap="round">
          <path d="M177 104Q176 68 161 61M183 104Q184 68 199 61" fill="none"/>
          <circle cx="160" cy="60" r="3"/><circle cx="200" cy="60" r="3"/>
          <ellipse cx="180" cy="139" rx="10" ry="40"/><circle cx="180" cy="101" r="13"/>
          <path d="M173 136H187M173 148H187M174 160H186" stroke="#f4dbb5" strokeWidth="5"/>
          <circle cx="175" cy="100" r="2.5" stroke="none" fill="#fff"/><circle cx="185" cy="100" r="2.5" stroke="none" fill="#fff"/>
        </g>
        {paint>=0&&[false,shown].map((copy,i)=>!i||copy?<g key={i} transform={center(copy?360-wingPins[paint][0]:wingPins[paint][0],wingPins[paint][1])}>
          <circle r="19" fill="#fff8e8" stroke="#c85c3a" strokeWidth="2"/>
          <circle r="14.5" fill="#ed642d"/>
        </g>:null)}
      </svg>
      {!inFold&&[false,true].map(right=>wingPins.map(([x,y],i)=>{
        const painted=i===paint&&(!right||shown), guessed=right&&guess===i
        return <button type="button" key={String(right)+i} className="ja-hit" style={pin([right?360-x:x,y],244)}
          disabled={right&&paint<0} aria-label={(right?'猜右翅':'涂左翅')+spotWord(i)+(painted?'，有颜料':'')+(guessed?'，已猜':'')}
          onClick={()=>pick(right,i)}>
          <span className={'ja-fold-dot '+(guessed?(shown?done?'ja-right':'ja-wrong':'ja-guess'):painted?'ja-silent':'')}>
            {guessed?(shown?done?<Check size={18} aria-hidden/>:<X size={18} aria-hidden/>:'?'):null}
          </span>
        </button>
      }))}
      {inFold&&<div className="ja-sheet" aria-hidden>
        <svg viewBox="0 0 180 244">
          <rect x="2" y="2" width="176" height="240" rx="11" fill="#fff9e9" stroke="#b8a47c" strokeWidth="2"/>
          <rect x="13" y="13" width="153" height="218" rx="8" fill="none" stroke="#e7d8b0" strokeDasharray="7 5" strokeWidth="2"/>
          <path d="M171 8V236" stroke="#dfc895" strokeWidth="4"/>
          <circle cx={wingPins[paint][0]} cy={wingPins[paint][1]} r="22" fill="#ffddbd" stroke="#d37936" strokeWidth="2.4" strokeDasharray="3 4"/>
          <g transform={center(wingPins[paint][0]-16,wingPins[paint][1]-17)}><Hand size={32} strokeWidth={1.7} fill="#fff9eb" stroke="#8e4a2b"/></g>
        </svg>
      </div>}
    </div>
    <div className="ja-bar ja-folding-actions">
      <button type="button" className="ja-primary" disabled={guess<0||shown}
        onClick={()=>setStage(inFold?'shown':'folded')}><Hand size={19} aria-hidden/>{inFold?'展开看印子':'合纸轻压'}</button>
    </div>
    <Note done={done}>{inFold?'纸的两条外边贴在一起了。展开，找找小点落在哪里。':
      done?'印子正好碰到你的记号！两点一样高，离折线一样远。再点左翅还能换个位置试。':
      shown?(Math.floor(paint/2)!==Math.floor(guess/2)?'记号和印子不在同一排。左右对折，上下没有换。再点右翅试试。':'记号与印子离折线不一样远。比一比哪颗点靠纸边，再点右翅。'):
      paint<0?'左边四个圈里，挑一处点上橙色颜料。':guess<0?'右翅哪一圈能碰到颜料？点一下，留下你的猜想。':'问号是你猜的位置。合上、压一压，再展开比一比。'}</Note>
  </>
}
type Rip = '直'|'弯'
const sheets=[
  {sky:'#c4e8ff',tree:'#6ba774',ground:'#a3cd73',first:'直' as Rip},
  {sky:'#ffdeba',tree:'#df834e',ground:'#c9bd76',first:'弯' as Rip},
  {sky:'#c1e7ed',tree:'#3a9785',ground:'#97cd9e',first:'弯' as Rip},
]
function ragged(k:Rip,j:number){
  const lifts=k==='弯'?[0,25,40,26]:[0,0,0,0]
  return seq(14).map(i=>{
    const f=(i+1)/14,grain=[0,1.2,-.9,.7,-1.6,1,.5,-1.3][(i+3*j)%8]
    return 'L'+(j*50+50*f).toFixed(1)+' '+(i===13?'0':(grain-lifts[j+1]*Math.sqrt(1-(2*f-1)**2)).toFixed(1))
  }).join('')
}
function tornEdge(parts:Rip[]){
  return 'M0 0'+parts.map((v,i)=>ragged(v,i)).join('')
}
function tornPaper(parts:Rip[],kind:Rip){
  return tornEdge(parts)+(parts.length<3?'L'+parts.length*50+' -50H150V0':'')+
    (kind==='直'?'V30H0Z':'Q163 19 139 26L99 27 95 26 81 28 69 27 56 29 45 26 17 27Q-7 25 0 0Z')
}
function RipPaper({round}:Trial){
  const cfg=sheets[round],[order,glue]=useState(0),[parts,tear]=useState<Rip[]>([]),[test,preview]=useState(false)
  const done=order===2, first=order===0
  const need:Rip=first?cfg.first:cfg.first==='直'?'弯':'直'
  const cloud=need==='弯', piece=cloud?'云朵':'树干', filled=parts.length===3
  const wrong=parts.findIndex(k=>k!==need), treeX=round===1?251:91, cloudX=round===1?34:175
  const pose=(k:Rip)=>k==='弯'?center(cloudX,63):center(treeX-15,209)+' rotate(-90) scale(.86 1)'
  function snip(kind:Rip){tear([...parts,kind]);preview(false)}
  function fit(){
    if(!test){preview(true);return}
    if(wrong<0){glue(order+1);tear([]);preview(false)}
  }
  return <>
    <small className="ja-goal">{done?'云朵和树干都贴好了。':piece+'的边'+(cloud?'要鼓出三个弯。':'要顺着折痕走直线。')+'分三小段撕。'}</small>
    <div className="ja-board ja-tear">
      <svg viewBox="0 0 360 239" role="img" aria-label={done?'撕纸画上有树和云':piece+'已撕'+parts.length+'段，'+(test?'正在试摆':parts.join('、'))}>
        <rect x="5" y="5" width="350" height="229" rx="16" fill={cfg.sky}/>
        <circle cx={treeX-12} cy="44" r="24" fill="#fac764"/>
        <path d="M5 186L29 181 34 182 62 174 83 179 91 175 162 182 207 174 220 177 268 158 287 161 333 149 355 154V216Q355 234 337 234H23Q5 234 5 216Z" fill={cfg.ground}/>
        <path d="M5 208Q36 178 106 204L156 215 203 211 289 185 355 200V218Q355 234 337 234H23Q5 234 5 216Z" fill="#397960" opacity=".38"/>
        <g transform={center(treeX,92)} fill={cfg.tree} stroke="#457b55" strokeWidth="1.4">
          <path d="M-63 7Q-69-16-49-19Q-50-51-16-47Q15-68 34-42Q68-40 60-10Q81 20 46 25Q24 51-8 36Q-31 48-45 29Q-68 28-63 7Z"/>
          <path d="M-44 11Q-48-8-35-16Q-20-46 10-32Q-13-22-15-6Q-34-8-44 11Z" fill="#fff" stroke="none" opacity=".19"/>
        </g>
        {[-1,1].map(j=><g key={j}><circle cx={treeX+32*j} cy={83+j*13} r="7" fill="#f55e42"/><path d={'M'+(treeX+32*j)+' '+(76+j*13)+'l3-6'} stroke="#87532b" strokeWidth="3"/></g>)}
        {(['直','弯'] as Rip[]).map(k=>{
          const stuck=done||(!first&&k===cfg.first)
          return <g key={k} transform={pose(k)}>
            <path d={tornPaper([k,k,k],k)} fill={stuck?(k==='弯'?'#fffdf8':'#a96844'):'#eff8ff89'}
              stroke={stuck?(k==='弯'?'#dce9f1':'#864d32'):'#365581'} strokeWidth="2" strokeDasharray={stuck?undefined:'5 5'}/>
            {stuck&&k==='直'&&<path d="M12 8H60M39 20H104" stroke="#dd966b" strokeWidth="4" strokeLinecap="round"/>}
          </g>
        })}
        {!done&&<g transform={test?pose(need):center(cloudX,166)}>
          <g key={String(test)} className="ja-move">
            {!test&&<rect x="-10" y="-61" rx="9" width="170" height="104" fill="#416782" opacity=".28"/>}
            <path d={tornPaper(parts,need)} fill={cloud?'#fffdfa':'#b97348'} stroke={cloud?'#7597af':'#965631'} strokeWidth="2"/>
            {!test&&<path d={tornEdge([need,need,need])} fill="none" stroke="#195687" strokeWidth="2.3" strokeDasharray="5 4"/>}
            {parts.length>0&&<path d={tornEdge(parts)} fill="none" stroke={wrong<0?'#10705e':'#b9462a'} strokeWidth="3" strokeLinejoin="round"/>}
            {!filled&&<circle cx={parts.length*50} r="6.5" fill="#184d99" stroke="white" strokeWidth="2"/>}
          </g>
        </g>}
        {done&&<><Daisy x={cloudX+46} y={189} r={1.2}/><Daisy x={cloudX+86} y={207} r={.78}/><Daisy x={cloudX+120} y={181} r={.88}/></>}
      </svg>
    </div>
    <div className="ja-actions">
      <button type="button" disabled={done||filled} onClick={()=>snip('直')}><svg width="25" height="20" aria-hidden><path d="M1 10H24" stroke="currentColor" strokeDasharray="4 2" strokeWidth="3"/></svg>沿折痕撕</button>
      <button type="button" disabled={done||filled} onClick={()=>snip('弯')}><RotateCw size={18} aria-hidden/>转着纸撕</button>
      <button type="button" disabled={!parts.length} onClick={()=>{tear(parts.slice(0,-1));preview(false)}}><Undo2 size={18} aria-hidden/>退一段</button>
      <button type="button" className="ja-primary" onClick={fit} disabled={!filled||test&&wrong>=0}>{test?'粘上去':'试摆一下'}</button>
    </div>
    <Note done={done}>{done?'沿折痕撕出了长直边。撕一小段就转转纸，云边就鼓起来了。':
      wrong>=0?'第'+(wrong+1)+'段'+(cloud?'太直，没碰到弧线。':'拐了弯，超出了折痕。')+'退回那一段，换个撕法。':
      test?'边对上了！看清'+piece+'的位置再粘住。':filled?'三段撕好了，试着摆到画里，看看外边贴不贴合。':
      '从蓝点起，跟着虚线撕'+piece+'。'+(parts.length?'已经撕好'+parts.length+'段。':'撕好再试摆。')}</Note>
  </>
}
const crayons=[{name:'蓝',wax:'#256bc0'},{name:'橙',wax:'#cd5623'},{name:'绿',wax:'#147560'}]
type Stroke = {vertical:boolean;offset:number}
function Grain({vertical,wax,offset=0}:{vertical:boolean,wax?:string,offset?:number}){
  return <g transform={vertical?'rotate(0)':'rotate(90)'}>
    {seq(8).map(i=>{
      const x=i*15-52.5+offset
      return wax?<g key={i} transform={center(x,0)} stroke={wax} strokeLinecap="round">
        {seq(5).map(j=><path key={j} d={'M'+(j-2)+' '+(-56+(5*i+3*j)%7)+'v'+(101+(i+5*j)%10)} fill="none"
          strokeWidth={j===2?2.8:1.6} opacity={j===2?.63:.42} strokeDasharray={(11+(i+j)%9)+' 1 5 1'}/>)}
      </g>:<g key={i} transform={center(x,0)}>
        <rect x="-6" y="-62" width="11" height="124" rx="4" fill="#a36738"/>
        <rect x="-5" y="-62" width="8" height="124" rx="4" fill="#ecc188"/>
        <path d="M-2-60V60" stroke="#ffe3a4" strokeWidth="2.6"/>
      </g>
    })}
  </g>
}
function Rubbing({round}:Trial){
  const pen=crayons[round], [vertical,rotate]=useState(round!==1), [fixed,hold]=useState(false)
  const [passes,rub]=useState<Stroke[]>([]),[kept,file]=useState<boolean[]>([]),[tip,say]=useState('')
  const messy=passes.some(p=>p.offset!==0||p.vertical!==vertical), done=kept.length===2
  const fresh=()=>{rub([]);hold(false);say('')}
  function moveCrayon(){
    const stroke={vertical,offset:fixed?0:passes.length%2?-3.5:3.5}
    rub([...passes,stroke]);say('')
    if(passes.length>=1&&fixed&&!messy&&!kept.includes(vertical))file([...kept,vertical])
  }
  function spin(){
    if(passes.length){say('这张纸上已经有印子。先换薄纸，再转动底板，别把两套线混在一起。');return}
    rotate(!vertical);say('')
  }
  const lines=(up:boolean)=>up?'竖纹':'横纹'
  const current=passes.length===0?(kept.includes(vertical)?'纸换好了，先转动底板，让凸棱换个方向。':fixed?'按住了。蜡笔放平，横着轻擦两遍。':'先按住薄纸一角，再横着擦两遍。'):
    messy?passes.length===1?'纸角滑动了。再擦一下，观察同一条棱会留下几道印。':'有两套错开的线。换一张薄纸，按住纸角再擦。':
    passes.length===1?'凸棱先显出淡淡的印子。按稳了，再横着擦一次。':
    '收下了'+lines(vertical)+'。换张薄纸，把底板转个方向，手还横着擦。'
  return <>
    <small className="ja-goal">只转底板，收集横纹和竖纹。</small>
    <div className="ja-board ja-worktop">
      <svg viewBox="0 0 360 217" role="img" aria-label={done?'两张拓印，左边'+lines(kept[0])+'，右边'+lines(kept[1]):'左边底板'+lines(vertical)+'，右边纸上擦了'+passes.length+'遍，'+(messy?'纸角已滑动，':'' )+'已收集'+(kept.map(lines).join('、')||'零张')}>
        <rect x="18" y="45" width="140" height="140" rx="10" fill={done?'#fffef9':'#bf804d'} stroke={done?'#c4ac8c':'#87542e'} strokeWidth="2"/>
        <g transform={center(88,115)}>{done?<Grain vertical={kept[0]} wax={pen.wax}/>:<Grain vertical={vertical}/>}</g>
        <path d="M166 115H193M184 106L193 115 184 124" fill="none" stroke="#855a37" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="200" y="45" width="141" height="141" rx="6" fill="#b87d47"/>
        <g transform={center(270,114)}>
          <rect x="-70" y="-70" width="140" height="140" rx="6" fill="#fffef9" stroke="#c4ac8c" strokeWidth="2"/>
          {passes.map((p,i)=><g key={i} className="ja-stroke" opacity=".74">
            <Grain {...p} wax={pen.wax}/>
          </g>)}
          {fixed&&<g transform="translate(-60 -64) rotate(-34)">
            <rect x="-20" y="-8" width="40" height="16" fill="#78c9a1" stroke="#2e7f61" strokeWidth="1.7"/>
            <path d="M-13-7V7M-4-7V7M5-7V7M14-7V7" stroke="white" strokeWidth="3"/>
          </g>}
        </g>
        <g transform={center(234,25)} stroke={pen.wax} strokeWidth="2.2">
          <path d="M-20 0L0-9H81V9H0Z" fill={pen.wax} strokeLinejoin="round"/>
          <rect x="5" y="-9" width="68" height="18" rx="3" fill="#fff3da"/>
          <path d="M13-8V8M64-8V8M19 0H59" fill="none"/>
        </g>
        {done&&<><Star x={178} y={63}/><Star x={185} y={173}/></>}
      </svg>
      <span className="ja-corner">{done?'两张拓印':'底板 · '+lines(vertical)}</span>
      <div className="ja-prints" aria-label="已收集的拓印">
        {[true,false].map(v=><span key={String(v)} data-have={kept.includes(v)}>{kept.includes(v)?<Check size={16} aria-hidden/>:<Circle size={13} aria-hidden/>}{lines(v)}</span>)}
      </div>
    </div>
    <div className="ja-actions">
      <button type="button" aria-pressed={fixed} disabled={done} onClick={()=>{hold(!fixed);say('')}}><Hand size={19} aria-hidden/>{fixed?'松开纸':'按住纸'}</button>
      <button type="button" disabled={done||passes.length>=2} onClick={moveCrayon}><Pencil size={18} aria-hidden/>横着擦</button>
      <button type="button" disabled={done} onClick={spin}><RotateCw size={18} aria-hidden/>转纸板</button>
      <button type="button" disabled={done||!passes.length} onClick={fresh}>换薄纸</button>
    </div>
    <Note done={done}>{done?'两张纸都横着擦，条纹方向却不同。底板凸起的地方更容易着色，条纹跟着底板转。':tip||current}</Note>
  </>
}
const hands=['手贴身体','手叉腰','举手挥一挥']
const feet=['并拢双脚','迈开一步','抬起一条腿']
const acts=[
  {arm:1,leg:1,start:0,coat:'#ee8359'},
  {arm:2,leg:0,start:1,coat:'#5797c7'},
  {arm:2,leg:2,start:0,coat:'#649f7f'},
]
function Doll({arm,leg,shade,coat,print}:{arm:number,leg:number,shade:boolean,coat:string,print:boolean}){
  const mask='#30394c', suit=shade?mask:coat,skin=shade?mask:'#ffbd6c',ink=shade?mask:'#834b35'
  const limb=(d:string,c:string,w:number)=>(
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={d} stroke={ink} strokeWidth={w+3.3}/>
      <path d={d} stroke={c} strokeWidth={w}/>
    </g>)
  const armPos=[[[16,7],[15,24]],[[50,1],[18,20]],[[47,-18],[57,-50]]][arm]
  const [elbow,finger]=armPos
  const shoe=[[10,64],[43,53],[51,31]][leg]
  return <g stroke={ink} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 40V87" stroke="#986c47" strokeWidth="5" visibility={shade?'hidden':'visible'}/>
    {limb(['M-7 21L-10 64','M-8 21L-36 58','M-7 21L-12 64'][leg],suit,15)}
    {limb(['M7 21L10 64','M7 21L43 53','M7 21L29 15 51 31'][leg],suit,15)}
    <path d={'M'+(leg===1?-43:-17)+' '+(leg===1?53:59)+'h13q10 1 9 10h-26Z'} fill={skin}/>
    <path d={'M'+(shoe[0]-7)+' '+(shoe[1]-5)+'h13q13 5 10 11h-23Z'} fill={skin}/>
    {limb('M-14 -8Q-19 3-16 21',skin,12)}
    <path d="M-13-19H13L22 29Q1 36-22 29Z" fill={suit}/>
    {print&&!shade&&<Daisy x={0} y={9} r={.88}/>}
    {limb('M13 -10L'+elbow.join(' '),suit,14)}
    {limb('M'+elbow.join(' ')+'L'+finger.join(' '),skin,12)}
    <circle cx={finger[0]} cy={finger[1]} r="8" fill={skin}/>
    <circle cx={elbow[0]} cy={elbow[1]} r="4" fill={shade?mask:'#ffdd8b'}/>
    <path d="M-26-45L-28-70 -10-59Q0-62 10-59L26-70 25-44C48-25 14-12 0-12S-48-25-26-45Z" fill={skin}/>
    {!shade&&<>
      <path d="M-23-60L-22-48 -14-54ZM20-60L14-54 21-49Z" fill="#d76b53" stroke="none"/>
      <path d="M-29-33Q-5-34 1-21Q12-35 29-33Q0 2-29-33Z" fill="#ffedd3" stroke="none"/>
      <path d="M-13-39q5-5 8 0m12 0q5-5 8 0" fill="none"/>
      <path d="M-4-30H5L1-26Z" fill={ink}/>
      <path d="M-4-23Q1-19 5-23" fill="none" strokeWidth="1.7"/>
    </>}
  </g>
}
function Theater({round}:Trial){
  const act=acts[round],[arm,raise]=useState(0),[leg,step]=useState(act.start),[print,decorate]=useState(false)
  const done=arm===act.arm&&leg===act.leg
  const armTip=['手臂和身体合成一片了。','肘和腰之间露出三角形。','手掌举到了耳朵旁。'][arm]
  const legTip=['脚下没有迈开的空隙。','两条腿之间透出了亮光。','一只脚已经离开了地面。'][leg]
  return <>
    <small className="ja-goal">让小狐狸{hands[act.arm]}，再{feet[act.leg]}。</small>
    <div className="ja-board ja-theater">
      <svg viewBox="0 0 360 231" role="img" aria-label={'左边纸偶，右边影子。'+hands[arm]+'，'+feet[leg]+'。'+armTip+legTip}>
        <rect x="12" y="10" width="336" height="203" rx="15" fill="#fffaf0" stroke="#ae663e" strokeWidth="3"/>
        <rect x="182" y="12" width="164" height="199" rx="12" fill="#fff0c1"/>
        <path d="M180 9V216" stroke="#d9b986" strokeDasharray="5 4" strokeWidth="2.5"/>
        <path d="M0 14Q0 0 18 0H342Q360 0 360 14Q339 37 315 17Q291 37 270 17Q246 37 225 17Q201 37 180 17Q159 37 135 17Q114 37 90 17Q67 37 45 17Q17 37 0 14Z" fill="#a94d48"/>
        <path d="M0 14H360" stroke="#f6bb60" strokeWidth="3.5" strokeDasharray="3 4"/>
        {[0,1].map(i=><g key={i} transform={center(i?266:86,120)}>
          <ellipse cy="70" rx="66" ry="8" fill="#774531" opacity=".13"/>
          <g className="ja-pose" key={arm*3+leg}><Doll arm={arm} leg={leg} shade={!!i} coat={act.coat} print={print}/></g>
        </g>)}
        <path d="M6 205H354V213Q354 231 334 231H26Q6 231 6 213Z" fill="#794144"/>
        <path d="M6 205H354" stroke="#dd8b49" strokeWidth="8"/>
        {done&&<><Star x={212} y={62}/><Star x={321} y={139}/></>}
      </svg>
    </div>
    <div className="ja-playbill"><span>纸偶</span><span>墙上的影子</span></div>
    <div className="ja-bar">
      <button type="button" onClick={()=>raise((arm+1)%3)}>转手臂</button>
      <button type="button" onClick={()=>step((leg+1)%3)}>摆双腿</button>
      <button type="button" aria-pressed={print} onClick={()=>decorate(!print)}>{print?'擦去花':'画朵花'}</button>
    </div>
    <Note done={done}>{done?armTip+legTip+(print?'花纹藏在黑影里。':'试试画朵花，影子也跟着变吗？'):
      (print?'花画在身上，影子没变。':'')+(arm!==act.arm?armTip+'继续转手臂，让它'+hands[act.arm]+'。':legTip+'再摆双腿，试着'+feet[act.leg]+'。')}</Note>
  </>
}
const heights=[43,87,131,178,225]
const sights=[
  {target:0,start:[2,4],name:'风筝',hint:'两人都在留意风筝。是谁放的，画里还没交代。'},
  {target:4,start:[0,2],name:'小船',hint:'手和眼睛都朝向小船。是谁做的船，还得找别的线索。'},
  {target:2,start:[4,0],name:'蝴蝶',hint:'两条线都落到蝴蝶上。画里没说它会飞到哪儿。'},
]
const shoulder:XY=[56,137], pupil:XY=[288,106]
function along(from:XY,height:number,length:number){
  const dx=180-from[0],dy=height-from[1],distance=Math.hypot(dx,dy)
  return [from[0]+dx*length/distance,from[1]+dy*length/distance] as XY
}
function angle(a:XY,b:XY){return Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI}
function RiverScene({level,paths,ready}:{level:number,paths:number[],ready:boolean}){
  const h=heights[level], finger=along(shoulder,h,65), start=along(pupil,h,27)
  return <>
    <Cloud x={65} y={47} r={.71}/><Cloud x={286} y={52} r={.74}/>
    <path d="M0 143Q39 103 108 136T236 129Q331 89 360 131V207H0Z" fill="#8ac7a3"/>
    <path d="M0 185Q72 157 143 176T297 164L360 171V211H0Z" fill="#66ac88"/>
    <path d="M0 204Q54 192 162 204T360 201V270H0Z" fill="#83cedd"/>
    <path d="M16 216q7 5 15 0t15 0m37 20q7 5 15 0t15 0m138 5q6 4 12 0t12 0m19-22q7 5 15 0t15 0" fill="none" stroke="#d4f4f5" strokeWidth="3" strokeLinecap="round"/>
    <g stroke="#924c3d" strokeWidth="2" strokeLinejoin="round">
      <path d="M180 14L207 37 180 70 153 37Z" fill="#f07855"/>
      <path d="M154 37H207L180 14V70Z" fill="#ffdd75"/>
      <path d="M180 70Q176 83 191 86" fill="none"/>
      <path d="M183 77L192 85 181 87Z" fill="#f07855"/>
    </g>
    <g transform="translate(180 131)">
      {[-1,1].map(i=><g key={i} transform={'scale('+i+' 1) rotate(-15)'}>
        <path d="M0 0Q-11-31-24-19Q-29-6-15 0Q-29 8-18 18Q-6 19 0 0Z" fill="#b282dc" stroke="#704199" strokeWidth="2.3"/>
        <circle cx="-16" cy="-10" r="4" fill="#ffe6f8"/>
        <path d="M0-4L-5-15" strokeWidth="2" stroke="#613e6f"/>
      </g>)}
      <ellipse rx="4" ry="11" fill="#5c3d7b"/>
    </g>
    <g stroke="#824d36" strokeWidth="2.2" strokeLinejoin="round">
      <path d="M149 232H211L200 246H160Z" fill="#e77857"/>
      <path d="M180 231V196L203 225H181" fill="#ffdc73"/><path d="M176 202L155 226H176Z" fill="#fffaf0"/>
    </g>
    <g stroke="#715044" strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.6">
      {[false,true].map((other,i)=><g key={i} transform={other?'translate(353 6) scale(-1 1)':'translate(0 3)'}>
        <path d="M24 193Q11 158 30 130Q44 120 62 132L75 193Z" fill={other?'#ffc34f':'#3886c4'}/>
        <path d="M23 162L67 154M23 177L70 169" stroke="#fff9d6" opacity=".75" strokeWidth="5"/>
        <g transform={'rotate('+((h-100)/5)+' 47 101)'}>
          <path d="M19 103Q18 77 42 76Q68 75 72 102L79 107 72 111Q64 136 39 126Q18 124 19 103Z" fill="#ffcf9a"/>
          <path d="M20 117Q-1 100 20 78Q43 57 71 87Q57 94 41 86Q42 105 31 108L31 119Z" fill={other?'#864e36':'#4a4150'}/>
          <circle cx="37" cy="111" r="6.6" fill="#ffcf9a"/>
          {!other&&<circle cx="61" cy="99" r="3.5" fill="#324159" stroke="none"/>}
          <circle cx="55" cy="112" r="4.9" fill="#f29773" stroke="none"/>
          <path d="M60 118Q62 122 68 119" fill="none"/>
        </g>
        <path d="M-10 183H94V196H-10" fill="#ecba77"/><path d="M36 196V220H50V196" fill="#a9653c"/>
      </g>)}
      <g transform={center(...shoulder)+' rotate('+angle(shoulder,finger)+')'}>
        <path d="M-2-8H42Q52-14 54-4H62Q71-3 62 4L55 5Q53 14 42 7H-2Z" fill="#ffcf9a"/>
        <path d="M-1-11H23V11H-1" fill="#3886c4"/>
      </g>
    </g>
    <ellipse cx={pupil[0]} cy={pupil[1]} rx="7.2" ry="7.7" fill="white" stroke="#644335" strokeWidth="1.6"/>
    <circle cx={along(pupil,h,3.5)[0]} cy={along(pupil,h,3.5)[1]} r="4.3" fill="#27344b"/>
    <path d={moveTo(along(pupil,h,10))+'L'+start.join(' ')} stroke="#47516c" strokeWidth="2.3" strokeLinecap="round" strokeDasharray="3 4"/>
    {[finger,start].map((origin,i)=>{
      const end:XY=[180,heights[paths[i]]], col=i?'#63357b':'#124c9a'
      const len=Math.hypot(end[0]-origin[0],end[1]-origin[1])-19
      return <g key={i} transform={center(...origin)+' rotate('+angle(origin,end)+')'}>
        <path d={'M0 0H'+len} stroke="white" strokeWidth="6" fill="none" opacity=".73"/>
        <path d={'M0 0H'+len} stroke={col} strokeWidth="3" fill="none" strokeDasharray={i?'5 5':undefined}/>
        <path d={'M'+(len-9)+'-5L'+len+' 0 '+(len-9)+' 5'} stroke={col} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      </g>
    })}
    {ready&&<circle cx="180" cy={h} r="36" stroke="#106f55" strokeWidth="2.8" strokeDasharray="5 4" fill="none"/>}
  </>
}
function Spot({round}:Trial){
  const task=sights[round],[paths,set]=useState(task.start), done=paths.every(n=>n===task.target)
  const labels=['手指','目光'],yNames=['风筝','风筝下方','蝴蝶','蝴蝶下方','小船']
  function move(i:number,d:number){set(paths.map((p,k)=>i===k?p+d:p))}
  const k=paths.findIndex(n=>n!==task.target)
  return <>
    <small className="ja-goal">调两条线，让它们顺着手指和目光走。</small>
    <div className="ja-board ja-story">
      <svg viewBox="0 0 360 270" role="img" aria-label={'左边的孩子'+['向斜上方指','平伸手','向斜下方指'][task.target/2]+'，右边的孩子朝同一处看。手指实线指向'+yNames[paths[0]]+'，目光虚线指向'+yNames[paths[1]]}>
        <RiverScene level={task.target} paths={paths} ready={done}/>
      </svg>
    </div>
    <div className="ja-stories">
      {labels.map((name,i)=><div key={name}>
        <b>{name}{i?'虚线':'实线'}</b>
        <span className="ja-arrow">{[-1,1].map(d=>{
          const Icon=d<0?ArrowUp:ArrowDown, word=d<0?'上':'下'
          return <button type="button" key={d} aria-label={name+'连线往'+word} disabled={paths[i]+d<0||paths[i]+d>=heights.length}
            onClick={()=>move(i,d)}><Icon size={21} aria-hidden/></button>
        })}</span>
      </div>)}
    </div>
    <Note done={done}>{done?task.hint:(k?'手指这条接好了。':'')+labels[k]+'的线现在朝着'+yNames[paths[k]]+'，比'+(k?'眼睛前的小虚线':'伸出的手臂')+(paths[k]<task.target?'高':'低')+'。挪一挪，让前后接直。'}</Note>
  </>
}

export const activities={
  'arts-outline':lesson('沿着外边绕一圈','换个形',figures.length,Outline),
  'arts-pattern':lesson('盖一条花边','换花样',ribbons.length,Ribbon),
  'arts-clay':lesson('捏出小龟的背','换团泥',shells.length,Clay),
  'arts-dot':lesson('让点点挤拢散开','换张纸',skies.length,Rain),
  'arts-fold':lesson('印出一对翅膀','换蝴蝶',wingColors.length,Fold),
  'arts-tear':lesson('撕纸拼幅画','换幅画',sheets.length,RipPaper),
  'arts-rub':lesson('擦出两种条纹','换蜡笔',crayons.length,Rubbing),
  'arts-puppet':lesson('小狐狸影子戏','换动作',acts.length,Theater),
  'arts-spot':lesson('他们在看什么','换场景',sights.length,Spot),
}
