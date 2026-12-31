import {useState, type ReactNode} from 'react'
import {ArrowDown, ArrowLeft, ArrowRight, ArrowUp, CarFront, Check, Hand, MessageCircle, Minus, Plus, Shuffle, Undo2} from 'lucide-react'
import './youngBuild.css'

function Game({title,action,children,good,message}:{title:string,action?:ReactNode,children:ReactNode,good:boolean,message:string}){
  return <div className="yb">
    <div className="yb-head"><strong>{title}</strong>{action}</div>
    {children}
    <div role="status" className={good?'yb-done':''}>{good&&<Check aria-hidden="true" size={20}/>}{message}</div>
  </div>
}
function Scene({label,children,height=158,paper=false}:{label:string,children:ReactNode,height?:number,paper?:boolean}){
  return <div className={paper?'yb-stage yb-paper':'yb-stage'}><svg viewBox={'0 0 320 '+height} role="img" aria-label={label} strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg></div>
}
function Swap({label,onClick}:{label:string,onClick:()=>void}){
  return <button type="button" onClick={onClick}><Shuffle size={16} aria-hidden="true"/>{label}</button>
}
function Desk({top=116}:{top?:number}){
  return <>
    <path d={'M0 '+top+'H320V200H0Z'} fill="#ffe9c8"/>
    <path d={'M0 '+top+'H320'} stroke="#e4bd8b" strokeWidth="2"/>
    <path d={'M14 '+(top+12)+'h46m-10 14h35m148-13h39m7 0h15m-23 15h35'} stroke="#f1cf9d" strokeWidth="2"/>
  </>
}
function Friend({rabbit=false,happy=false}:{rabbit?:boolean,happy?:boolean}){
  const fur=rabbit?'#fffcf4':'#edb071',edge=rabbit?'#a98870':'#ae6839'
  return <g stroke={edge} strokeWidth="2" fill={fur}>
    {[-1,1].map(side=><g key={side} transform={'scale('+side+' 1)'}>
      <ellipse cx={rabbit?15:25} cy={rabbit?-27:-18} rx={rabbit?9:12} ry={rabbit?24:12} transform={rabbit?'rotate(9 15 -27)':undefined}/>
      <ellipse cx={rabbit?15:25} cy={rabbit?-31:-18} rx={rabbit?4:6} ry={rabbit?14:6} transform={rabbit?'rotate(9 15 -27)':undefined} fill="#f4af93" stroke="none"/>
    </g>)}
    <rect x="-29" y="15" width="58" height="46" rx="19" fill="#67c6ac" stroke="#338878"/>
    <path d="M-14 19L0 39 14 19" stroke="#338878" fill="#fff9eb"/>
    <ellipse rx="33" ry="27"/>
    <ellipse cx="0" cy="8" rx="15" ry="11" fill="#fff4df" stroke="none"/>
    <g fill="#633d32" stroke="none">
      <ellipse rx="4" ry="3" cy="4"/>
      <ellipse cx="-13" cy="-2" rx="2.5" ry="3"/><ellipse cx="13" cy="-2" rx="2.5" ry="3"/>
      <path d={happy?'M-6 9Q0 20 6 9Z':'M-4 13Q0 9 4 13'} fill={happy?'#c76450':'none'} stroke="#633d32"/>
    </g>
    <path d="M-24 6h5M19 6h5" stroke="#f0937f" strokeWidth="4"/>
  </g>
}
function Cargo({basket}:{basket:boolean}){
  return basket?<g>
    <path d="M-51 0H51V-27H-51Z" fill="#ffe6af" stroke="#a96931" strokeWidth="2"/>
    <path d="M-36-24C-35-55 35-55 36-24" stroke="#bb733a" fill="none" strokeWidth="6"/>
  </g>:<path d="M-55-2H52L58 2H-53Z" fill="#fff" stroke="#758eb8" strokeWidth="2"/>
}
function Plank({x,y,w,h,blue=false}:{x:number,y:number,w:number,h:number,blue?:boolean}){
  return <g fill={blue?'#77b6f6':'#ffbb59'} stroke={blue?'#3169ac':'#ba6c23'} strokeWidth="2">
    <rect x={x} y={y} width={w} height={h} rx="4"/>
    <path d={'M'+(x+6)+' '+(y+6)+'h'+(w-12)} stroke={blue?'#bce3ff':'#ffdc8b'} strokeWidth="3"/>
  </g>
}

function Carry(){
  const [basket,pick]=useState(false)
  const [sent,send]=useState(false)
  const done=basket&&sent
  return <Game title="一次送去三块积木" good={done} message={sent?done?
    '三块都到了！指一指，哪里托住了积木，哪里挡住了它们？':
    '纸一动，有一块滑下来了。换个有边的试试。':'点平纸或篮子，再把积木送到小兔面前。'}>
    <Scene label={(basket?'篮子':'平纸')+(sent?(done?'把三块积木都送到了小兔面前':'只送到两块，左边还留着一块'):'上有三块积木，小兔在右边等着')}>
      <g transform="translate(236 57)"><Friend rabbit happy={done}/></g>
      <Desk/>
      <ellipse cx="235" cy="129" rx="69" ry="11" stroke="#b47234" strokeDasharray="4 6" strokeWidth="2" fill="#fff5df"/>
      {!sent&&<path d="M140 89h38m-9-9 9 9-9 9" stroke="#3769bf" strokeWidth="5" fill="none"/>}
      <g className="yb-move" style={{transform:'translate('+(sent?235:72)+'px,128px)'}}><Cargo basket={basket}/></g>
      {[-1,0,1].map((i,j)=><g key={i} className="yb-move" style={{transform:'translate('+((sent&&(basket||j>0)?235:72)+i*30)+'px,'+(sent&&!basket&&!j?136:125)+'px)'}}>
        {i===0?<path d="M-14 0L0-30 14 0Z" fill="#60c8a5" stroke="#258771" strokeWidth="2"/>:<Plank x={-13} y={-27} w={26} h={27} blue={i===1}/>}
      </g>)}
      {basket&&<g className="yb-move" style={{transform:'translate('+(sent?235:72)+'px,128px)'}}>
        <path d="M-52-27H-45V-12H45V-27H52V1H-52Z" fill="#ffc478" stroke="#a66528" strokeWidth="2"/>
        <path d="M-41-6h82" stroke="#e39243" strokeWidth="5" strokeDasharray="8 7"/>
      </g>}
    </Scene>
    <div className="yb-row" role="group" aria-label="用什么运积木">
      {[false,true].map((b,i)=><button type="button" key={i} aria-pressed={basket===b} onClick={()=>{pick(b);send(false)}}>
        <svg width="32" height="23" viewBox="-64 -77 128 87" aria-hidden="true">
          {b?<Cargo basket/>:<path d="M-57-41H29L57-9H-29Z" fill="white" stroke="#4269ac" strokeWidth="6"/>}
        </svg>{b?'篮子':'平纸'}</button>)}
      <button type="button" className="yb-primary" onClick={()=>send(!sent)}>{sent?<ArrowLeft/>:<ArrowRight/>}{sent?'运回来':'送过去'}</button>
    </div>
  </Game>
}

const lids=[
  {w:80,h:63,fill:'#ff9884',edge:'#b44138',name:'小红盖'},
  {w:128,h:103,fill:'#ffd778',edge:'#ae6517',name:'大黄盖'},
]
function Fit(){
  const [box,chooseBox]=useState(1)
  const [lid,chooseLid]=useState(0)
  const [step,move]=useState(-1)
  const {w,h}=lids[box],cover=lids[lid]
  const x=160-w/2,y=26,dx=step*40
  const done=box===lid&&!step
  const note=step?'把盖子往'+(step<0?'右':'左')+'推，让左上角先碰到一起。':lid<box?'左上角碰到了，可右边和下面还露着。换个盖子吧。':lid>box?'盖子伸出盒子一大截。试试另一只盖子。':'四角都对齐了！换个盒子，还用这只盖子吗？'
  return <Game title="推到四角对齐" action={<Swap label="换个盒" onClick={()=>{chooseBox(1-box);chooseLid(box);move(1)}}/>} good={done} message={note}>
    <Scene label={(box?'大':'小')+'红盒子和'+cover.name+'。'+note}>
      <rect x={x-2} y={y+5} width={w+4} height={h+5} rx="8" fill="#b25043" opacity=".35"/>
      <rect x={x} y={y} width={w} height={h} rx="6" fill="#c74f47" stroke="#a53632" strokeWidth="3"/>
      <rect x={x+8} y={y+8} width={w-16} height={h-16} rx="4" fill="#ffbcb0"/>
      <g className="yb-move" style={{transform:'translate('+(x+dx)+'px,'+y+'px)'}}>
        <rect width={cover.w} height={cover.h} rx="6" stroke={cover.edge} strokeWidth="3" fill={cover.fill} fillOpacity=".88"/>
        <rect x="7" y="7" width={cover.w-14} height={cover.h-14} rx="4" stroke="#fff7e4" strokeWidth="2" fill="none"/>
        <path transform={'translate('+cover.w/2+' '+cover.h/2+')'} d="M0-19 6-7 19-6 10 4 12 17 0 11-12 17-10 4-19-6-6-7Z" stroke={cover.edge} strokeWidth="1.8" fill="#fff5d5"/>
      </g>
      <rect x={x} y={y} width={w} height={h} rx="5" stroke={done?'#158066':'#77382b'} strokeDasharray={done?undefined:'5 5'} strokeWidth="2" fill="none"/>
      {[[x,y],[x+w,y],[x,y+h],[x+w,y+h]].map(([a,b],i)=>{
        const match=done||(!step&&!i)
        return <g key={i} transform={'translate('+a+' '+b+')'}>
          <circle r="8" stroke={match?'#0f7357':'#903e2c'} fill={match?'#168464':'white'} strokeWidth="2"/>
          {match?<path d="M-4 0l3 3 5-6" stroke="white" strokeWidth="2.5" fill="none"/>:<circle r="2.5" fill="#b9443e"/>}
        </g>
      })}
    </Scene>
    <div className="yb-row" role="group" aria-label="换盖子或移动盖子">
      <button type="button" aria-label="往左推盖子" disabled={step===-1} onClick={()=>move(step-1)}><ArrowLeft/></button>
      {lids.map(({name,fill,edge},i)=><button key={name} type="button" aria-pressed={i===lid} onClick={()=>chooseLid(i)}>
        <svg width="30" height="22" viewBox="0 0 30 22" aria-hidden="true"><rect x={i?2:6} y={i?2:5} width={i?26:18} height={i?18:12} fill={fill} stroke={edge} strokeWidth="1.5" rx="3"/></svg>{name}
      </button>)}
      <button type="button" aria-label="往右推盖子" disabled={step===1} onClick={()=>move(step+1)}><ArrowRight/></button>
    </div>
  </Game>
}

function Prop(){
  const [step,spread]=useState(0)
  const [loose,release]=useState(false)
  const distance=[0,26,51,76][step]
  const fell=loose&&!step,done=loose&&!fell
  // The two paper faces have fixed length. A wider base lowers their common fold.
  const left=112-distance,right=112+distance,tip=fell?206:112
  const rise=fell?0:Math.sqrt(94**2-distance**2),top=136-rise
  const note=fell?'两只脚挤在一条线上，纸倒了。把它们张开一点再试。':done?'站住了！沿着桌上的两条底边指一指。再合拢，松手看看。':!step?'两只脚合在一起。松开手，看看纸会怎样。':'两只脚分开了。松开手，还会倒吗？'
  function adjust(i:number){spread(i);release(false)}
  return <Game title="让纸帐篷自己站住" good={done} message={note}>
    <Scene label={fell?'纸片倒在桌面上。':(loose?'松开了手，':'手扶着纸，')+(step?'两只脚分开，纸顶离桌面有一段距离。':'两条底边重合。')}>
      <Desk top={91}/>
      <path d={'M'+left+' 136l85-22H'+(right+85)+'L'+right+' 136Z'} fill="#a57444" opacity=".16"/>
      <path d={'M'+left+' 136l85-22L'+(tip+85)+' '+(top-22)+'L'+tip+' '+top+'Z'} stroke="#295faa" strokeWidth="2.2" fill="#9cc8ff"/>
      <g transform={'matrix(1 -0.25882 '+(right-tip)/94+' '+rise/94+' '+tip+' '+top+')'}>
        <rect width="85" height="94" fill="#fdd17b"/>
        <circle cx="45" cy="43" r="18" fill="#ff9258"/>
        <path d="M45 16v-6M45 70v6M18 43h-6M72 43h6M26 24l-5-5M64 24l5-5M26 62l-5 5M64 62l5 5" stroke="#e88842" strokeWidth="3"/>
        <circle cx="39" cy="39" r="2" fill="#88412a"/><circle cx="51" cy="39" r="2" fill="#88412a"/>
        <path d="M40 48Q45 53 50 48" fill="none" stroke="#88412a" strokeWidth="2"/>
        <path d="M0 83Q15 61 29 84Q49 53 64 81Q74 62 85 72V94H0Z" fill="#87cf9e"/>
      </g>
      <path d={'M'+right+' 136l85-22L'+(tip+85)+' '+(top-22)+'L'+tip+' '+top+'Z'} stroke="#aa642a" strokeWidth="2.2" fill="none"/>
      {[left,right].map((v,i)=><g key={i}>
        <path d={'M'+v+' 136l85-22'} stroke="#1a745f" strokeWidth="4" strokeDasharray="6 5"/>
        <circle cx={v} cy="136" r="6.5" stroke="white" strokeWidth="2" fill="#0e725f"/>
      </g>)}
      {step>0&&<path d={'M'+left+' 147H'+right+'m-6-5 6 5-6 5M'+left+' 147l6-5m-6 5 6 5'} fill="none" stroke="#895326" strokeWidth="2"/>}
      {!loose&&<Hand x={tip+19} y={top-38} size={37} stroke="#9a5931" fill="#ffe0c1" strokeWidth={1.6} transform={'rotate(161 '+(tip+38)+' '+(top-19)+')'}/>}
    </Scene>
    <div className="yb-row" role="group" aria-label="改变纸帐篷两只脚的距离">
      <button type="button" disabled={!step} onClick={()=>adjust(step-1)}><Minus/>合一点</button>
      <button type="button" disabled={step===3} onClick={()=>adjust(step+1)}><Plus/>张一点</button>
      <button type="button" className="yb-primary" onClick={()=>release(!loose)}><Hand/>{loose?'扶起来':'松手'}</button>
    </div>
  </Game>
}

function Gate({open,flat}:{open:boolean,flat:boolean}){
  const offset=open?37:14
  return <>
    {[-1,1].map(side=><Plank x={offset*side-13} y={103} w={26} h={45} key={side} blue/>)}
    {flat?<Plank x={-53} y={82} w={106} h={20}/>:<Plank x={offset-10} y={-3} w={20} h={106}/>}
  </>
}
const patterns=[[true,true],[false,false],[false,true],[true,false]]
function Share(){
  const [round,change]=useState(0)
  const [gate,set]=useState([false,false])
  const [touched,touch]=useState(false)
  const target=patterns[round]
  const done=gate[0]===target[0]&&gate[1]===target[1]
  const describe=([open,flat]:boolean[])=>'蓝块'+(open?'分开':'靠在一起')+'，长块'+(flat?'横放':'竖放')
  const note=done?'两边一样了！请你从下面两块开始，把搭法连起来说一遍。':
    !touched?'先说给伙伴听，再点下面的口令，让右边跟着搭。':
    gate[0]!==target[0]?'看看底下的两块，中间的空隙一样大吗？':'再看看上面的长块，哪头朝上？'
  function next(){
    const index=(round+1)%patterns.length
    change(index);set(patterns[index].map(x=>!x));touch(false)
  }
  return <Game title="让伙伴照样搭" action={<Swap label="换搭法" onClick={next}/>} good={done} message={note}>
    <div className="yb-roles" aria-hidden="true"><span>我的样子</span><span>伙伴搭的</span></div>
    <Scene height={171} label={'我的样子是'+describe(target)+'。伙伴搭的是'+describe(gate)+'。'}>
      <Desk top={142}/>
      <path d="M160 10V155" stroke="#92adcd" strokeWidth="2" strokeDasharray="5 6"/>
      {[target,gate].map(([open,flat],i)=><g transform={'translate('+(80+160*i)+' 10)'} key={i}>
        <ellipse cy="149" rx="58" ry="6" fill="#e4bb83" opacity=".45"/>
        <Gate open={open} flat={flat}/>
      </g>)}
    </Scene>
    <div className="yb-pairs" role="group" aria-label="告诉伙伴怎样摆">
      {['两块靠拢','两块分开','长块竖放','长块横放'].map((label,i)=>{
        const group=i<2?0:1,value=!!(i%2)
        return <button type="button" key={label} aria-pressed={gate[group]===value} onClick={()=>{touch(true);set(gate.map((v,k)=>k===group?value:v))}}>
          <svg width="26" height="23" viewBox="0 0 28 25" aria-hidden="true">
            {group?<Plank x={value?1:10} y={value?9:1} w={value?26:8} h={value?8:23}/>:
              <><Plank x={value?1:5} y={5} w={8} h={16} blue/><Plank x={value?19:15} y={5} w={8} h={16} blue/></>}
          </svg>
          {label}
        </button>
      })}
    </div>
  </Game>
}

const trays=['平桌','高盒','矮盒']
function Need(){
  const [phase,enter]=useState(0)
  const [tray,pick]=useState(0)
  const asked=phase>0,rolled=phase>1,reach=phase===3
  const blocked=tray===1,away=(!asked||rolled)&&!tray
  const done=reach&&tray===2
  const wall=[0,64,16][tray],x=away?26:rolled?124:161,y=away?170:done?97:131
  const pawX=reach?(blocked?209:away?147:132):237,pawY=reach?(blocked?72:away?115:82):90
  const note=!asked?'小熊停下了，笔掉在桌边。先问问它，哪里不方便？':
    !rolled?'小熊说“笔一碰就滚走。我还得拿得到它。”选个地方放笔，再碰一碰。':
    !reach?(away?'笔滚下去了。小熊坐着还能拿到吗？':'盒边挡住了笔。小熊能伸手拿到吗？'):
    done?'笔留在盒里，小熊也能拿起来！它刚才提了哪两个愿望？':
    away?'笔滚远了，小熊够不着。换个有边的盒子试试。':'笔留住了，盒边却挡住了小熊的手。试试矮一点的边。'
  return <Game title="小熊画画，哪里不方便？" good={done} message={note}>
    <Scene height={184} label={(asked?'试用'+trays[tray]+'。':'小熊看着掉下来的笔。')+(away?'笔滚到了左边的地上。':done?'小熊从矮盒中拿起了笔。':blocked&&reach?'高盒挡住了小熊伸出的手。':'小熊坐在桌前。')}>
      <path d="M0 154H320V184H0Z" fill="#cbe8e1"/>
      <g transform="translate(263 46)"><Friend happy={done}/></g>
      <path d="M79 118h18v54H79zm195 0h18v54h-18z" fill="#c8874e" stroke="#995a30" strokeWidth="2"/>
      <path d="M59 139H320V151H59Z" fill="#e8aa6b" stroke="#ac6b37" strokeWidth="2"/>
      <path d="M59 139 82 93H320V139Z" fill="#ffdfad" stroke="#b77b43" strokeWidth="2"/>
      <path d="M222 100H301L287 132H207Z" fill="#fffdf8" stroke="#c6a585" strokeWidth="1.5"/>
      <path d="M223 123q19-20 21-7t26-8" stroke="#7599e3" fill="none" strokeWidth="3"/>
      {tray>0&&<g fill="#bcece1" stroke="#297861" strokeWidth="2">
        <path d={'M111 134l16-35H217l-16 35Z'}/>
        <path d={'M127 99v-'+wall+'H217v'+wall+'Z'}/>
        <path d={'M111 134v-'+wall+'l16-35v'+wall+'Z'}/>
      </g>}
      <g className="yb-move" style={{transform:'translate('+x+'px,'+y+'px) rotate('+(done?-18:23)+'deg)'}}>
        <rect x="-10" y="-42" width="20" height="43" rx="4" fill="#ff8860" stroke="#ad4624" strokeWidth="2"/>
        <path d="M-8-41-4-51H4L8-41Z" fill="#e95637" stroke="#a63e27" strokeWidth="2"/>
        <rect x="-10" y="-31" width="20" height="19" fill="#fff1ba" stroke="#ae592e" strokeWidth="1.5"/>
        <path d="M-4-22h8" stroke="#ef804c" strokeWidth="4"/>
      </g>
      {tray>0&&<g fill="#64bda3" fillOpacity=".42" stroke="#297861" strokeWidth="2.2">
        <path d={'M201 134v-'+wall+'l16-35v'+wall+'Z'}/>
        <rect x="111" y={134-wall} width="90" height={wall}/>
        <path d={'M112 '+(134-wall)+'h88'} strokeWidth="4"/>
      </g>}
      {away&&<path d="M80 113Q43 110 35 132" stroke="#ac5c31" strokeDasharray="5 5" strokeWidth="2" fill="none"/>}
      <path d={'M249 83Q235 59 '+pawX+' '+pawY} fill="none" stroke="#a86534" strokeWidth="20"/>
      <path d={'M249 83Q235 59 '+pawX+' '+pawY} fill="none" stroke="#efb579" strokeWidth="16"/>
      <ellipse cx={pawX} cy={pawY} rx="13" ry="12" stroke="#a86534" strokeWidth="2" fill="#f5c48a"/>
      {!asked&&<g>
        <path d="M151 14h41a12 12 0 0 1 12 12v13l12 12h-65a12 12 0 0 1-12-12V26a12 12 0 0 1 12-12" fill="white" stroke="#82a9d7" strokeWidth="2"/>
        <text x="171" y="42" textAnchor="middle" fontSize="26" fill="#355486" fontWeight="700">?</text>
      </g>}
    </Scene>
    <div className="yb-row yb-tools" role="group" aria-label="放笔的地方">
      {trays.map((label,i)=><button key={label} type="button" aria-pressed={asked&&tray===i} disabled={!asked} onClick={()=>{pick(i);enter(1)}}>
        <svg width="29" height="22" viewBox="0 0 32 23" aria-hidden="true">
          <path d={'M3 '+[19,3,13][i]+'V20H29V'+[19,3,13][i]} fill="#bcece1" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/>
          <circle cx="15" cy="13" r="5" fill="#ff9867" stroke="#9f4226" strokeWidth="1.5"/>
        </svg>{label}
      </button>)}
      <button className="yb-primary" type="button" onClick={()=>enter(reach?1:phase+1)}>
        {!asked?<MessageCircle/>:reach?<Undo2/>:<Hand/>}{['问小熊','碰一碰','拿笔','再试试'][phase]}
      </button>
    </div>
  </Game>
}

const doors=[3,8,11,0]
const steps=[[-1,0,'左',ArrowLeft],[0,-1,'上',ArrowUp],[0,1,'下',ArrowDown],[1,0,'右',ArrowRight]] as const
const column=(i:number)=>i%4
const row=(i:number)=>Math.floor(i/4)
const px=(i:number)=>38+81*column(i)
const py=(i:number)=>34+61*row(i)
function Sketch(){
  const [round,swap]=useState(0)
  const [path,draw]=useState<number[]>([])
  const [driving,drive]=useState(false)
  const [warning,warn]=useState('')
  const door=doors[round],right=column(door)===3,start=right?4:7
  const route=[start,...path],tip=route[route.length-1]
  const parked=tip===door,done=parked&&driving
  const note=warning||(done?'开进去了！用手指从车库往回走，箭头还朝同一边吗？':
    parked?'箭头穿过了缺口。请伙伴照着图试开一次。':
    driving?'小车停在最后一个箭头处。接着添箭头，或退一笔改路。':
    path.length?'从箭头尖接着画。小车要从车库没画墙的那一边进去。':'点方向，画一笔路。箭头从小车出发，要穿过车库的缺口。')
  function update(next:number[]){draw(next);drive(false);warn('')}
  function add(dx:number,dy:number){
    const x=column(tip)+dx,y=row(tip)+dy,next=y*4+x
    if(x<0||x>3||y<0||y>2){warn('这边到纸边了。换个方向，或退一笔。');return}
    if(next===door&&dy){warn('这里画了墙。退回去，找一找车库哪边留了缺口。');return}
    if(route.includes(next)){warn('这条路已经画过。想往回走，可以退一笔。');return}
    update([...path,next])
  }
  let car:ReactNode=<g transform={'scale('+(right?1:-1)+' 1)'}>
    <path d="M-22 6V-4L-16-6-11-16H6L13-6 21-4Q24-3 24 6Z" fill="#ff9762" stroke="#a84226" strokeWidth="2"/>
    <path d="M-9-12H4L9-5H-12Z" fill="#fff5db"/><path d="M-3-13V-5" stroke="#bd5534" strokeWidth="2"/>
    {[-13,14].map(i=><g key={i}><circle cx={i} cy="6" r="6.5" fill="#374c68"/><circle cx={i} cy="6" r="2.5" fill="#fff"/></g>)}
  </g>
  // Nested translations let the car follow the exact arrows in sequence without a timer.
  path.forEach((p,i)=>{
    const dx=px(p)-px(route[i]),dy=py(p)-py(route[i])
    car=<g key={i} className={driving?'yb-driving':''} style={{transform:driving?'translate('+dx+'px,'+dy+'px)':'none',transitionDelay:driving?i*.25+'s':'0s'}}>{car}</g>
  })
  const side=right?'右':'左',place=side+(row(door)===0?'上':'下')
  const description=path.map((p,i)=>px(p)>px(route[i])?'右':px(p)<px(route[i])?'左':py(p)>py(route[i])?'下':'上').join('、')
  return <Game title="画箭头进车库" action={<Swap label="换车库" onClick={()=>{swap((round+1)%doors.length);update([])}}/>} good={done} message={note}>
    <Scene paper height={190} label={'车库在'+place+'角，入口朝'+(right?'左':'右')+'。小车从'+(right?'左':'右')+'边中间出发。'+(path.length?'已画，'+description:'还没画箭头。')}>
      {[0,1,2].map(r=><path key={r} d={'M12 '+py(r*4)+'H308'} stroke="#c7dced" strokeWidth="1.8" strokeDasharray="3 6"/>)}
      {[0,1,2,3].map(c=><path key={c} d={'M'+px(c)+' 11V179'} stroke="#c7dced" strokeWidth="1.8" strokeDasharray="3 6"/>)}
      {Array.from({length:12},(_,i)=><circle key={i} cx={px(i)} cy={py(i)} r="4" fill="#7c9ac0"/>)}
      <g transform={'translate('+px(door)+' '+py(door)+') scale('+(right?1:-1)+' 1)'}>
        <path d="M-33-25H30V25H-33" fill="#c8f2de" stroke="#218264" strokeWidth="6"/>
        <path d="M-35-25v8m0 34v8" stroke="#218264" strokeWidth="6"/>
        {!done&&<path d="M-7 10V-10H3a7 7 0 0 1 0 14H-7" stroke="#267a61" strokeWidth="4.5" fill="none" transform={'scale('+(right?1:-1)+' 1)'}/>}
      </g>
      {path.map((p,i)=>{
        const prev=route[i],dx=px(p)-px(prev),dy=py(p)-py(prev)
        const length=Math.abs(dx||dy)-(p===door?18:6)
        return <g key={i} transform={'translate('+px(prev)+' '+py(prev)+') rotate('+Math.atan2(dy,dx)*180/Math.PI+')'}>
          <path d={'M7 0H'+length+'m-10-8 10 8-10 8'} fill="none" stroke="#315ac9" strokeWidth="4.5"/>
        </g>
      })}
      {!parked&&<circle cx={px(tip)} cy={py(tip)} r={path.length?11:27} fill="none" stroke="#305ad0" strokeDasharray="4 4" strokeWidth="2"/>}
      <g transform={'translate('+px(start)+' '+py(start)+')'}>{car}</g>
    </Scene>
    <div className="yb-path" role="group" aria-label="给小车画路线">
      {steps.map(([dx,dy,label,Icon])=><button key={label} type="button" disabled={parked} aria-label={'向'+label+'画一笔'} onClick={()=>add(dx,dy)}><Icon/></button>)}
      <button type="button" disabled={!path.length} onClick={()=>update(path.slice(0,-1))}><Undo2/>退一笔</button>
      <button type="button" disabled={!path.length} className="yb-primary" onClick={()=>{warn('');drive(!driving)}}><CarFront/>{driving?'回起点':'试开'}</button>
    </div>
  </Game>
}

export const activities={
  'technology-purpose':Carry,
  'technology-fit':Fit,
  'technology-prop':Prop,
  'technology-share':Share,
  'engineering-need':Need,
  'engineering-sketch':Sketch,
}
