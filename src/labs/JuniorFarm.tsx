import {useState,type ComponentType,type ReactNode} from 'react'
import {ArrowRight,Check,ClipboardList,Minus,Plus,ShoppingBasket,Shuffle,Trash2,Truck,Undo2} from 'lucide-react'
import './juniorFarm.css'

const range=(n:number)=>Array.from({length:n},(_,i)=>i)
type Sample={round:number}
function Lesson({title,count,Task}:{title:string,count:number,Task:ComponentType<Sample>}){
  const [round,set]=useState(0)
  return <div className="jf">
    <div className="jf-title"><strong>{title}</strong>
      <button type="button" onClick={()=>set((round+1)%count)}><Shuffle size={16} aria-hidden="true"/>换一组</button>
    </div>
    <Task round={round} key={round}/>
  </div>
}
function Note({done,children}:{done:boolean,children:ReactNode}){
  return <div className="jf-note" role="status" aria-atomic="true" data-done={done}>
    {done&&<Check size={19} aria-hidden="true"/>}<div>{children}</div>
  </div>
}
const names=['甲','乙','丙']
const labels=[['长窄','宽圆'],['光滑','小齿'],['两对','三对']]
type LeafCode=[width:number,edge:number,veins:number]
function describe(code:LeafCode){return labels[0][code[0]]+'、叶边'+(code[1]?'有小齿':'光滑')+'、'+labels[2][code[2]]+'侧脉'}
function widthAt(y:number,wide:number){
  return (wide?36:22)*Math.pow(Math.max(0,Math.sin(Math.PI*y/100)),wide ? .57 : 1.04)*(.91+y*.0018)
}
function Blade({code,side,ink=false}:{code:LeafCode,side:number,ink?:boolean}){
  const [wide,teeth,veins]=code
  const pen=ink?'#344e72':'#287653',vein=ink?'#344e72':'#dbf4ad'
  const steps=teeth===1?20:50
  const points=range(steps+1).map(i=>{
    const y=i*100/steps,tip=teeth===1&&i%2===1&&i>1&&i<19
    return (widthAt(y,wide)+(tip?5:0)).toFixed(1)+','+(y-(tip?4:0))
  })
  return <g transform={'scale('+side+' 1)'} strokeLinecap="round" strokeLinejoin="round">
    <path d={'M'+points.join('L')+'Z'} stroke={pen} fill={ink?'#fffefa':side===1?'#62bd78':'#7acc8b'} strokeWidth="2" strokeDasharray={teeth<0?'4 4':undefined}/>
    {veins>=0&&range(2+veins).map(i=>{
      const y=41+i*(44/(veins+1)),x=widthAt(y-16,wide)*.82
      return <path key={i} d={'M0 '+y+'Q'+x*.62+' '+(y-4)+' '+x+' '+(y-16)} stroke={vein} strokeWidth="2.4" fill="none"/>
    })}
  </g>
}
function Leaf({left,right,ink=false}:{left?:LeafCode,right?:LeafCode,ink?:boolean}){
  return <svg viewBox={left?'-48 -5 96 130':'-5 -5 53 111'} aria-hidden="true">
    {left&&<path d="M0 96Q0 111-6 120" fill="none" stroke={ink?'#395478':'#528b44'} strokeWidth="4" strokeLinecap="round"/>}
    {left&&<Blade code={left} side={-1} ink={ink}/>}
    {right&&<Blade code={right} side={1} ink={ink}/>}
    {left&&!right&&<path d={'M'+range(26).map(i=>widthAt(i*4,left[0]).toFixed(1)+','+(i*4)).join('L')}
      fill="none" stroke="#9ab1c9" strokeDasharray="4 5" strokeWidth="2"/>}
    <path d="M0 1V99" stroke={ink?'#344e72':'#236f4c'} strokeWidth="3"/>
  </svg>
}
const pairs:LeafCode[][]=[[[1,1,1],[1,0,1]],[[0,0,0],[1,0,0]],[[0,0,1],[0,1,1]]]
function Cutouts({round}:Sample){
  const left=pairs[round],right=round===1?left:[...left].reverse()
  const [chosen,choose]=useState(-1)
  const [slots,put]=useState([-1,-1])
  const [hint,tell]=useState('')
  const correct=slots.map((s,i)=>right[s]===left[i])
  const done=correct.every(Boolean)
  function join(i:number){
    if(chosen<0){
      if(slots[i]<0){tell('先点下排的右半片，再把它送到这个位置。');return}
      put(slots.map((s,k)=>i===k?-1:s));tell('右半片取回来了。再看看对应的叶边和宽窄。');return
    }
    const piece=right[chosen]
    put(slots.map((s,k)=>i===k?chosen:s))
    tell(left[i]===piece?'两半的宽窄和叶边都相同。再比一比另一张。':
      left[i][0]!==piece[0]?'一边宽，一边窄。点这张卡取下右半片，再换一块。':'顺着叶边走一圈，一边光滑，一边有齿。点这张卡取下右半片。')
    choose(-1)
  }
  return <>
    <p className="jf-prompt">两张叶卡左右对称。先点下排的右半片，再点上排的左半片拼起来。</p>
    <div className="jf-grid jf-puzzle jf-board">
      {left.map((leaf,i)=><button type="button" key={i} onClick={()=>join(i)} className={slots[i]<0?'':correct[i]?'jf-ok':'jf-alert'}
        aria-label={names[i]+'叶左半片，'+describe(leaf)+(slots[i]<0?'，待拼':'，已拼右片 '+(slots[i]+1)+'，点按可取下或换片')}>
        <Leaf left={leaf} right={right[slots[i]]}/>
        {slots[i]>=0&&<span className="jf-flag" aria-hidden="true">{correct[i]?<Check size={16}/>:'?'}</span>}
        {names[i]}叶
      </button>)}
      {right.map((piece,j)=>{
        const where=slots.indexOf(j)
        return <button type="button" key={'r'+j} className="jf-piece" aria-label={'右片 '+(j+1)+'，'+describe(piece)+(where<0?'':'，已在'+names[where]+'叶')}
          disabled={where>=0} aria-pressed={chosen===j} onClick={()=>{choose(chosen===j?-1:j);tell('')}}>
          <Leaf right={piece}/><span>{where<0?'右片 '+(j+1):'在'+names[where]+'叶'}</span>
        </button>
      })}
    </div>
    <Note done={done}>{done?'两张都拼好了！'+(round===1?'两片的边都光滑，宽窄帮你认出了它们。':'两片一样宽，有没有小齿是分清它们的线索。'):
      chosen>=0?'选中了右片 '+(chosen+1)+'。看看它的叶边和宽窄，应该放到哪一张？':hint||'沿着中间的叶脉看，左边有什么特点，右边也要有。'}</Note>
  </>
}
function Parts(){return <Lesson title="拼回两片叶子" count={pairs.length} Task={Cutouts}/>}

const sessions=[
  {months:[3,6,10,12],order:[2,4,3,0,1],badge:0},
  {months:[2,5,9,11],order:[4,3,0,2,1],badge:1},
  {months:[4,7,10,11],order:[3,0,4,1,2],badge:0},
]
const tags=['星形','菱形'],stages=['小芽','绿叶','黄叶','光枝']
function Snapshot({phase,badge}:{phase:number,badge:number}){
  const leaves=badge?[[23,42,-39],[57,24,13],[76,45,51],[100,28,29]]:[[27,45,-40],[48,27,-16],[78,22,38],[103,44,38]]
  return <svg viewBox="0 0 120 94" aria-hidden="true" strokeLinecap="round">
    <path d="M0 77Q30 62 60 78T120 71V94H0Z" fill={phase===3?'#fff':'#c8e7ba'}/>
    <path d={badge?'M53 96L49 61 24 43M49 61L59 25M53 75L79 45 100 28':'M54 96L60 62 48 27M60 62L78 22M55 77L28 46M60 62L102 44'} stroke="#8a5539" strokeWidth="5" fill="none"/>
    {phase!==3&&leaves.map(([x,y,angle],i)=><g key={i} transform={'translate('+x+' '+y+') rotate('+angle+')'}>
      {!phase?<path d="M0 2Q-11-4 0-15Q10-6 0 2" fill="#b4d670" stroke="#558440" strokeWidth="2"/>:
      <g fill={phase===1?'#6cbb6d':'#ffc256'} stroke={phase===1?'#357449':'#ba7729'} strokeWidth="1.5">
        <path d="M0 2Q-17-8 0-23Q18-8 0 2M0 1V-13"/>
        <path d="M1 1Q6-13 21-8Q16 5 1 1M1 1L13-5"/>
      </g>}
    </g>)}
    <path d="M55 72L78 78" stroke="#65584d" strokeWidth="2"/>
    <g transform="translate(84 75)" strokeWidth="2" strokeLinejoin="round">
      {badge?<path d="M0-15 15 0 0 15-15 0Z" fill="#4981d6" stroke="#214f99"/>:
        <path d="M0-16 5-6 16-5 8 3 10 14 0 9-10 14-8 3-16-5-5-6Z" fill="#ffb82d" stroke="#9d5e14"/>}
    </g>
  </svg>
}
function Album({round}:Sample){
  const {months,order,badge}=sessions[round]
  const [layout,arrange]=useState(order)
  const [pick,select]=useState(-1)
  const [changed,mark]=useState(false)
  const misplaced=layout.indexOf(4)
  const reversed=layout.slice(0,3).findIndex((n,i)=>n>layout[i+1])
  const done=misplaced===4&&reversed===-1
  function exchange(i:number){
    if(pick===-1){select(i);return}
    if(i!==pick){
      arrange(layout.map((n,k)=>k===i?layout[pick]:k===pick?layout[i]:n))
      mark(true)
    }
    select(-1)
  }
  const label=(i:number)=>i<4?'第 '+(i+1)+' 张':'备用'
  return <>
    <p className="jf-prompt">给挂<b>{tags[badge]}牌</b>的枝条排同一年里的四张照片。点两张互换，多的一张放到备用。</p>
    <div className="jf-album">
      {layout.map((n,i)=>{
        const step=n===4?1:n,tag=n===4?1-badge:badge
        return <button type="button" key={i} aria-label={label(i)+'，'+tags[tag]+'牌，'+months[step]+' 月，'+stages[step]}
          aria-pressed={pick===i} onClick={()=>exchange(i)}>
          <small>{label(i)}</small>
          <Snapshot badge={tag} phase={step}/>
          {months[step]} 月
        </button>
      })}
    </div>
    <Note done={done&&pick<0}>{pick>=0?'选中'+label(pick)+'。再点一张交换位置，点原图取消。':
      done?'同一根枝条从小芽到绿叶，再黄叶、落叶。只记录了这棵树，别的树也会一样吗？':
      !changed?'注意有两张都是 '+months[1]+' 月。先看枝条上挂的牌，再看月份。':
      misplaced!==4?label(misplaced)+'的牌和要找的不同。把这根枝条换到备用。':
      label(reversed)+'的月份晚于下一张。把月份小的放到前面。'}</Note>
  </>
}
function Seasons(){return <Lesson title="整理树枝相册" count={sessions.length} Task={Album}/>}

const notes:{leaves:LeafCode[],target:number}[]=[
  {leaves:[[1,1,0],[1,0,0],[0,1,0]],target:0},
  {leaves:[[0,1,0],[0,1,1],[1,1,1]],target:1},
  {leaves:[[1,1,1],[0,0,0],[1,0,1]],target:2},
]
function PenMark({part,value}:{part:number,value:number}){
  return <svg viewBox="0 0 26 26" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
    {part===0?<ellipse cx="13" cy="13" rx={value?10:5} ry="11"/>:part===1?<path d={value?'M6 24l7-6-5-1 8-6-5-1 8-7':'M6 24Q15 18 19 3'}/>:
      <><path d="M13 2V24"/>{range(value+2).map(i=><path key={i} d={'M5 '+(3+i*7)+'l8 6 8-6'}/>)}</>}
  </svg>
}
function Notebook({round}:Sample){
  const {leaves,target}=notes[round]
  const [pen,draw]=useState<LeafCode>([-1,-1,-1])
  const features=['外形','叶边','侧脉']
  const wrong=pen.findIndex((v,i)=>v!==-1&&v!==leaves[target][i])
  const matches=leaves.map((code,i)=>pen.every((v,j)=>v===-1||v===code[j])?names[i]:'').filter(Boolean)
  const done=pen[0]>=0&&wrong<0&&matches.length===1
  function paint(i:number,value:number){
    const line:LeafCode=[...pen]
    line[i]=line[i]===value?-1:value
    draw(line[0]<0?[-1,-1,-1]:line)
  }
  return <>
    <p className="jf-prompt">照着<b>{names[target]}叶</b>画。先描外形，再补能分清它的细节。点另一笔可以改画。</p>
    <div className="jf-record">
      {leaves.map((leaf,i)=><div key={i} role="img" aria-label={names[i]+'叶，'+describe(leaf)} className={i===target?'jf-target':''}>
        <Leaf left={leaf} right={leaf}/>{names[i]}叶{i===target?' · 照着画':''}
      </div>)}
      <div className="jf-paper" role="img" aria-label={'我的图，'+(pen[0]<0?'未画':pen.map((v,i)=>features[i]+(v<0?'未画':labels[i][v])).join('，'))}>
        {pen[0]<0?<svg viewBox="0 0 100 120" aria-hidden="true"><path d="M25 90L30 72 74 19Q85 14 88 29L44 82Z" fill="#ffce75" stroke="#ad691b" strokeWidth="2"/><path d="M30 72L44 82M68 27L82 37" stroke="#ad691b" strokeWidth="2"/><path d="M25 90L28 80 35 86Z" fill="#4a6b99"/></svg>:
          <Leaf left={pen} right={pen} ink/>}
        我的图
      </div>
    </div>
    <div className="jf-pen" role="group" aria-label="给记录图添细节">
      {features.map((name,i)=><div key={name} className="jf-pen-row"><b>{name}</b>
        {labels[i].map((v,j)=><button key={j} type="button" aria-pressed={pen[i]===j} aria-label={name+v}
          disabled={i>0&&pen[0]<0} onClick={()=>paint(i,j)}><PenMark part={i} value={j}/>{v}</button>)}
      </div>)}
    </div>
    <Note done={done}>{pen[0]<0?'看看标着“照着画”的叶卡。先让图里的叶片和它一样宽。':
      wrong>=0?'再看'+names[target]+'叶的'+features[wrong]+'。'+['叶片中间的宽窄相同吗？','从叶尖沿边走一圈，手指要拐几次？','只数主脉一边伸出几条细线。'][wrong]:
      done?'按图只找到'+names[target]+'叶。请把画上的线索说给伙伴听，再试着擦掉一处，看还能不能认出它。':
      '伙伴还会想到'+matches.join('、')+'。'+(pen[1]<0?'虚线还没画完，比较叶边或侧脉吧。':'再比比两边各有几条侧脉。')}</Note>
  </>
}
function RecordLeaf(){return <Lesson title="画一张寻叶图" count={notes.length} Task={Notebook}/>}

type Kind='peach'|'apple'|'pear'
function Fruit({kind='peach'}:{kind?:Kind}){
  return <svg viewBox="0 0 48 50" aria-hidden="true" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
    <path d="M24 18q0-10 4-15" stroke="#8f633a" strokeWidth="3" fill="none"/>
    <path d="M24 12Q19 1 7 5Q10 17 24 12" fill="#79bd51" stroke="#427e40"/>
    {kind==='peach'?<>
      <path d="M24 14C5 4-5 36 15 43Q22 45 24 48Q27 45 34 43C54 33 41 3 24 14" fill="#ff9e80" stroke="#bd533b"/>
      <path d="M24 14Q33 27 24 42" stroke="#e46b50" fill="none"/>
    </>:kind==='pear'?<path d="M24 11C13 11 19 21 10 28C-5 48 48 56 40 32C38 24 31 25 31 17Q30 11 24 11Z" fill="#f3d669" stroke="#a67725"/>:
      <path d="M24 15Q4 6 4 26C4 34 12 52 24 45C33 52 43 37 44 26Q44 6 24 15Z" fill="#fa8161" stroke="#bc4630"/>}
    <path d={kind==='pear'?'M14 34q0-3 4-6':'M12 26q0-6 5-7'} stroke="#fff6cd" fill="none" strokeWidth="3"/>
  </svg>
}
function Shop(){
  return <div className="jf-shop" role="img" aria-label="装好两箱桃的货车到了水果店">
    <svg viewBox="0 0 320 104" aria-hidden="true" strokeLinejoin="round" strokeLinecap="round">
      <path d="M0 90H320" stroke="#74a063" strokeWidth="4"/>
      <rect x="150" y="20" width="158" height="70" rx="3" fill="#fff3cb" stroke="#a57340" strokeWidth="2"/>
      <rect x="165" y="41" width="79" height="33" rx="4" fill="#e4f8fa" stroke="#699cb0" strokeWidth="2"/>
      <text x="204" y="64" textAnchor="middle" fontSize="19" fontWeight="700" fill="#2b577f">水果店</text>
      <path d="M258 89V42H292V89Z" fill="#89d4bf" stroke="#33866e" strokeWidth="2"/>
      <circle cx="267" cy="67" r="3" fill="#205f50"/>
      {range(9).map(i=><path key={i} transform={'translate('+(140+i*19)+' 5)'} d="M0 0H19V18a9.5 9.5 0 0 1-19 0Z" fill={i%2?'#fff6d6':'#fc8562'} stroke="#b56442" strokeWidth="1.5"/>)}
      <g className="jf-truck" stroke="#345886" strokeWidth="2">
        <rect x="10" y="30" width="79" height="50" rx="5" fill="#fff9ec"/>
        <path d="M89 43H110L128 65V80H89Z" fill="#69a4ec"/>
        <path d="M96 50H107L117 64H96Z" fill="#e0f4ff"/>
        {[30,68].map((x,i)=><g key={x} transform={'translate('+x+' 55)'}>
          <circle r={i?15:11} fill="#ff9e80" stroke="#bc5337"/>
          <path d="M0-10q-14-2-12-10Q0-21 0-10" fill="#8ec66c" stroke="#4e8940"/>
        </g>)}
        {[32,105].map(x=><g key={x}><circle cx={x} cy="81" r="11" fill="#345886"/><circle cx={x} cy="81" r="6" fill="#dae8fa"/></g>)}
      </g>
    </svg>
  </div>
}
const peachRows=[[1,0,1,0],[0,1,1,0],[1,0,0,1]]
function Orchard({round}:Sample){
  const sizes=peachRows[round]
  const [picked,take]=useState(-1)
  const [crates,pack]=useState<number[]>([])
  const [padded,pad]=useState(false)
  const [sent,send]=useState(false)
  const [note,tell]=useState('点树上的一颗桃，把它放进中间的小筐。')
  const title=(n:number)=>n?'大桃':'小桃'
  const ask=(n:number)=>'筐里是'+title(n)+'，点与它大小相配的木箱。'
  function harvest(i:number){
    if(picked>=0){tell('筐里已经有一颗。先送它进箱，就有空位装下一颗了。');return}
    take(i);tell('看筐里这颗桃的大小。大桃和小桃要分开放。')
  }
  function sort(size:number){
    if(picked<0){tell('先采一颗桃放进小筐，再看看和哪个箱子上的圆圈更像。');return}
    if(sizes[picked]!==size){tell(ask(sizes[picked])+'同箱的桃要差不多大。');return}
    pack([...crates,picked]);take(-1)
    tell(crates.length===3?'两箱都分好了。路上会颠，给桃子加一层软垫吧。':'这颗进了'+title(size)+'箱。树上还有 '+(3-crates.length)+' 颗，接着采。')
  }
  function dispatch(){
    if(crates.length<4){tell(picked>=0?'还有桃子留在小筐里。先分到箱子，再运走。':'树上还有没收的桃子。把它们都分好，再安排运送。');return}
    if(!padded){tell('箱里还没有软垫。先给桃子添点保护，减少路上的碰伤。');return}
    send(true)
  }
  return <>
    <p className="jf-prompt">这家店要两箱桃，同箱的桃大小要接近。点桃子，再点木箱。</p>
    <div className="jf-orchard jf-board">
      {sent?<Shop/>:<div className="jf-tree">
        <svg viewBox="0 0 320 96" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0H320V46Q291 83 239 59Q198 89 165 65Q121 92 84 58Q44 86 0 58Z" fill="#b1e2ab"/>
          <path d="M0 34Q37 12 87 24T196 19T320 17" fill="none" stroke="#9e683c" strokeWidth="8"/>
          <path d="M20 26q-3-19 23-19Q45 22 20 26M110 30q26-29 37-12Q135 37 110 30M203 21q4 28 31 18Q224 18 203 21M286 21q6 31-21 25Q263 21 286 21" fill="#519756"/>
        </svg>
        {sizes.map((n,i)=>{
          const removed=picked===i||crates.includes(i)
          return <button key={i} type="button" disabled={removed} className={'jf-fruit-'+n}
            aria-label={(removed?'已采':'采')+'第 '+(i+1)+' 颗'+title(n)} onClick={()=>harvest(i)}>
            {removed?<Check aria-hidden="true" size={18}/>:<Fruit/>}
          </button>
        })}
      </div>}
      <div className={'jf-load'+(sent?' jf-sent':'')}>
        {[0,1].map(n=>{
          const count=crates.filter(i=>sizes[i]===n).length
          return <button type="button" key={n} className={'jf-box jf-fruit-'+n} disabled={crates.length===4}
            onClick={()=>sort(n)} aria-label={title(n)+'箱，已有 '+count+' 颗'}>
            <span className={padded?'jf-pad':''}>{range(2).map(i=>i<count?<Fruit key={i}/>:<i key={i}/>)}</span>
            {title(n)}箱 · {count}
          </button>
        })}
        <div className={'jf-basket jf-fruit-'+sizes[picked]} role="img" aria-label={sent?'两箱桃到店':picked<0?'小筐空着':'筐里有一颗'+title(sizes[picked])}>
          {sent?<Truck size={38}/>:picked<0?<ShoppingBasket size={29}/>:<Fruit/>}
          <b>{sent?'到店':'小筐'}</b>
        </div>
      </div>
    </div>
    <div className="jf-tools">
      <button type="button" aria-pressed={padded} disabled={sent} onClick={()=>{
        if(crates.length<4){tell('先让每颗桃子都有合适的木箱，再给两箱桃加软垫。');return}
        pad(!padded);tell(padded?'取掉软垫了。路上会颠，怎样减少碰伤？':'每颗桃都有软垫保护了。现在可以请司机送到店里。')
      }}>{padded?'取下软垫':'加上软垫'}</button>
      <button type="button" className="jf-primary" disabled={sent} onClick={dispatch}><Truck size={19} aria-hidden="true"/>{sent?'已经送到':'送到店里'}</button>
    </div>
    <Note done={sent}>{sent?'两箱都送到了！按大小分选让同箱的桃差不多大，软垫则能减少碰伤。':note}</Note>
  </>
}
function Journey(){return <Lesson title="两箱桃送到店" count={peachRows.length} Task={Orchard}/>}

const shopping=[
  {people:3,times:2,stock:2},
  {people:2,times:2,stock:5},
  {people:3,times:1,stock:1},
  {people:4,times:2,stock:3},
]
function ListTask({round}:Sample){
  const {people,times,stock}=shopping[round]
  const count=people*times
  const [home,fill]=useState<number[]>([])
  const [buy,add]=useState(0)
  const [warn,tell]=useState('')
  const free=range(count).filter(i=>!home.includes(i))
  const left=stock-home.length,empty=Math.max(0,free.length-buy)
  const extra=Math.max(0,buy-free.length)
  const done=!extra&&!empty&&(!left||!free.length)
  function plate(i:number){
    tell('')
    if(home.includes(i)){fill(home.filter(j=>j!==i));return}
    if(!left){tell('家里的都用上了。要改清单请点购物篮旁的加减号。');return}
    fill([...home,i])
  }
  return <>
    <p className="jf-prompt">{times} 次点心，每次 {people} 人各吃一份苹果。家里已有 {stock} 份，点盘子分进去，再调整购物篮。</p>
    <div className="jf-board jf-table">
      <div className="jf-stock">
        <b>家里还剩 {left} 份</b>
        <span>{range(stock).map(i=><i key={i}>{i<left&&<Fruit kind="apple"/>}</i>)}</span>
      </div>
      {range(times).map(t=><div key={t} className="jf-meal" role="group" aria-label={'第 '+(t+1)+' 次点心'}>
        {range(people).map(j=>{
          const id=t*people+j,from=home.includes(id)?'家里':free.indexOf(id)<buy?'买的':'空盘'
          return <button key={j} type="button" onClick={()=>plate(id)} aria-pressed={from==='家里'} aria-label={'第 '+(t+1)+' 次，第 '+(j+1)+' 盘，'+from} data-source={from}>
            <i>{from==='空盘'?'+':<Fruit kind="apple"/>}</i>{from}
          </button>
        })}
      </div>)}
    </div>
    <div className="jf-tools jf-buy" role="group" aria-label="购物清单">
      <ShoppingBasket size={21} aria-hidden="true"/><b>再买</b>
      <button type="button" aria-label="少买一份" disabled={!buy} onClick={()=>{tell('');add(buy-1)}}><Minus size={20}/></button>
      <b>{buy} 份</b>
      <button type="button" aria-label="多买一份" disabled={buy===count} onClick={()=>{tell('');add(buy+1)}}><Plus size={20}/></button>
    </div>
    <Note done={done}>{done?buy?'家里 '+home.length+' 份，加上买的 '+buy+' 份，刚好够 '+count+' 个盘子。':'家里的已经够分，清单写 0 份。多出的 '+left+' 份留在家里。':
      warn|| (extra?'购物篮里还有 '+extra+' 份放不进盘。试试少买一点。':
      left&&free.length?'家里还有 '+left+' 份，先点盘子分。若点了“买的”，家里的会替换它。':
      '还空着 '+empty+' 个盘子。点加号，每次往购物篮添一份。')}</Note>
  </>
}
function Shopping(){return <Lesson title="苹果还要买几份" count={shopping.length} Task={ListTask}/>}

const records=[
  {total:8,here:4,next:2,trash:1},
  {total:9,here:6,next:2,trash:1},
  {total:10,here:7,next:1,trash:0},
]
const bins=['本班','二班','丢弃','待查']
function Tally({round}:Sample){
  const {total,here,next,trash}=records[round]
  const limits=[here,next,trash,total-here-next-trash]
  const [moves,note]=useState<number[]>([])
  const [warning,warn]=useState('')
  const left=total-moves.length
  const values=bins.map((_,i)=>moves.filter(m=>m===i).length)
  function file(i:number){
    if(values[i]>=limits[i]){
      warn(i===3?'还有写明去向的份数没记上。把单上的三项和框里的数逐一核对。':
        i===2?'单上写明丢弃的只有 '+trash+' 份。剩下的梨可能给了二班，也可能还要查。':
        bins[i]+'领到的 '+limits[i]+' 份已经记齐了。剩下的梨还去了哪里？')
      return
    }
    warn('');note([...moves,i])
  }
  return <>
    <p className="jf-prompt">车上有 {total} 份梨。照着单子点去处，每次移一份。找不到记录的放进“待查”。</p>
    <div className="jf-board">
      <div className="jf-receipt"><ClipboardList aria-hidden="true" size={21}/>本班 {here} 份，二班 {next} 份，丢弃 {trash} 份</div>
      <div className="jf-van" role="img" aria-label={'车上还有 '+left+' 份梨'}>
        <span>{range(total).map(i=><i key={i}>{i<left&&<Fruit kind="pear"/>}</i>)}</span>
        <Truck size={32} aria-hidden="true"/>
      </div>
      <div className="jf-grid jf-bins">
        {bins.map((name,i)=><button key={name} type="button" disabled={!left} onClick={()=>file(i)}
          aria-label={name+'，已记 '+values[i]+' 份'}>
          <b>{i===1?<ArrowRight size={17}/>:i===2?<Trash2 size={17}/>:i===3?'？':null}{name} {values[i]}</b>
          <span>{range(values[i]).map(k=><Fruit kind="pear" key={k}/>)}</span>
        </button>)}
      </div>
    </div>
    <div className="jf-tools">
      <b>车上 {left} 份</b>
      <button type="button" disabled={!moves.length} onClick={()=>{warn('');note(moves.slice(0,-1))}}><Undo2 size={17} aria-hidden="true"/>退回一份</button>
    </div>
    <Note done={!left}>{!left?'四处合计 '+values.join('＋')+'＝'+total+'。'+(limits[3]?'待查的 '+limits[3]+' 份不能算成丢弃。':'每份都有记录，给二班的也有去处。'):
      warning|| (values.slice(0,3).every((v,i)=>v===limits[i])?'写明去处的都记下来了，车上剩的该先放到哪里？':
      '把每个框的数字和单子比一比。没发给本班的梨，都要算作丢弃吗？')}</Note>
  </>
}
function Portions(){return <Lesson title="梨都去了哪里" count={records.length} Task={Tally}/>}

const shifts=['早上','中午','傍晚'],poses=['在吃草','在喝水','卧着休息']
const herds=[
  [[2,0,1],[1,2,0],[2,1,0]],
  [[1,2,2],[0,1,2],[1,2,0]],
  [[0,1,0],[2,0,1],[1,0,2]],
]
function Cow({pose,number}:{pose:number,number:number}){
  const rest=pose===2
  const coat=['#75432e','#3b5065','#bd7643'][number]
  return <svg viewBox="0 0 126 114" aria-hidden="true" stroke="#573d35" strokeWidth="2.2" fill="#fffbec" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="64" cy="99" rx="51" ry="7" stroke="none" fill="#337444" opacity=".18"/>
    {rest?<path d="M5 103L15 87 104 83 121 103Z" fill="#ffe099" stroke="#bf8137"/>:
      <g>{[49,64,88,101].map((x,i)=><g key={x}>
        <rect x={x} y="56" width="10" height={i%2?41:38} rx="4"/>
        <path d={'M'+x+' '+(i%2?95:92)+'h10'} strokeWidth="6"/>
      </g>)}</g>}
    <g transform={'translate(0 '+(rest?26:0)+')'}>
      <path d="M104 33Q120 34 118 61" fill="none" strokeWidth="3"/>
      <path d="M118 55Q127 61 117 66Q111 61 118 55" fill={coat}/>
      <rect x="29" y="23" width="83" height="45" rx="21"/>
      <path d={['M52 24Q75 21 71 34Q65 45 54 42Q44 39 52 24M85 67Q70 55 80 49Q98 37 101 63Q95 68 85 67',
        'M81 24Q106 22 102 39Q95 55 83 42Q76 37 81 24M55 67Q71 67 65 54Q53 45 50 65',
        'M61 23H83Q87 43 72 43Q61 45 61 23M91 65Q87 42 104 49Q115 55 91 65'][number]} fill={coat} stroke="none"/>
      <circle cx="70" cy="47" r="12" stroke="#76511a" fill="#ffdc74"/>
      <text x="70" y="53.5" fontSize="19" fill="#51391e" textAnchor="middle" fontWeight="750" stroke="none">{number+1}</text>
      {rest&&<path d="M54 62Q67 54 75 65L93 64Q102 64 98 71H52Q45 70 54 62" fill="#fbeddd"/>}
      <g transform={'translate(30 '+(rest?40:57)+') rotate('+(rest?0:-15)+')'}>
        <path d="M-11-15Q-20-24-14-30L-4-17M11-15Q20-24 14-30L4-17" fill="#f8d8a7"/>
        <path d="M-13-9Q-28-2-26-19Q-12-23-8-14M13-9Q28-2 26-19Q12-23 8-14" fill={coat}/>
        <rect x="-17" y="-20" width="34" height="37" rx="13"/>
        <path d="M-7-19Q4-21 10-17Q9-10 1-10T-7-19" fill={coat} stroke="none"/>
        <ellipse cy="12" rx="18" ry="10" fill="#ffb6a1"/>
        {[-1,1].map(side=><g key={side}>
          {rest?<path d={'M'+(8*side-3)+' -3q3 4 6 0'} fill="none"/>:<circle cx={8*side} cy="-4" r="1.6" fill="#593b2c"/>}
          <ellipse cx={6*side} cy="12" rx="1.4" ry="2" fill="#593b2c"/>
        </g>)}
      </g>
    </g>
    {!rest&&<g>
      <path d="M5 87H51L46 101H10Z" fill={pose?'#8cd8ef':'#e9b661'} stroke={pose?'#3378a5':'#ac7029'}/>
      {pose?<path d="M7 87q5-5 10 0t10 0 10 0 11 0" stroke="#367da4" fill="#dcfaff"/>:
        <path d="M8 87L3 77 16 83 15 74 25 82 31 73 34 84 46 75 43 83 52 79 49 87Z" fill="#78bb53" stroke="#498341"/>}
    </g>}
  </svg>
}
function Watch({round}:Sample){
  const herd=herds[round]
  const [time,visit]=useState(0)
  const [seen,log]=useState<number[]>([])
  const [note,tell]=useState('')
  const recorded=(t:number)=>herd[t].every((pose,n)=>pose!==2||seen.includes(t*3+n))
  const done=shifts.every((_,t)=>recorded(t))
  const absent=names.findIndex((_,n)=>herd.every(frame=>frame[n]!==2))+1
  const order=range(3).map(i=>(i+time+round)%3)
  function track(n:number){
    const key=time*3+n
    if(herd[time][n]!==2){tell((n+1)+' 号'+poses[herd[time][n]]+'，四条腿还站着。找找腿收在身下的牛。');return}
    if(seen.includes(key)){tell('这个时段的 '+(n+1)+' 号已记过。换个时段，看看它还卧着吗？');return}
    log([...seen,key]);tell('')
  }
  return <>
    <p className="jf-prompt">看同一天的三张图。每个时段都点一点卧着的牛，按它身上的号码记下来。</p>
    <div className="jf-board">
      <div className="jf-tools jf-times" role="group" aria-label="观察时段">
        {shifts.map((s,i)=><button type="button" key={s} aria-pressed={i===time} onClick={()=>{visit(i);tell('')}}>{s}</button>)}
      </div>
      <div className={'jf-herd jf-sky-'+time}>
        <svg viewBox="0 0 360 156" preserveAspectRatio="none" aria-hidden="true">
          <circle cx={[37,180,318][time]} cy={[36,20,43][time]} r="15" fill="#ffbd53"/>
          <path d="M0 89Q90 37 187 78Q288 47 360 68V156H0Z" fill="#a5dab2"/>
          <path d="M0 92Q72 72 157 98Q274 80 360 91V156H0Z" fill="#cde8a8"/>
          <path d="M0 73H360M0 92H360" stroke="#fffdf3" strokeWidth="5"/>
          {range(11).map(i=><path key={i} d={'M'+(10+34*i)+' 105V62'} stroke="#fff8e6" strokeWidth="6"/>)}
        </svg>
        {order.map(n=>{
          const active=seen.includes(time*3+n)
          return <button key={n} type="button" aria-label={shifts[time]+' '+(n+1)+' 号，'+poses[herd[time][n]]+(active?'，已记':'')} onClick={()=>track(n)}>
            <Cow pose={herd[time][n]} number={n}/>
            <span className="jf-id">{n+1} 号</span>
            {active&&<span className="jf-flag"><Check size={16}/></span>}
          </button>
        })}
      </div>
      <div className="jf-chart">
        {names.map((_,n)=>{
          const times=shifts.filter((_,i)=>seen.includes(i*3+n))
          return <span key={n}><b>{n+1} 号卧下</b>{times.length?times.join('、'):'未记到'}</span>
        })}
      </div>
    </div>
    <Note done={done}>{done?'图里卧着的都记下了。没看到 '+absent+' 号卧着，只能说这三次没拍到，不能断定它从不休息。':
      note||(!herd[time].includes(2)?'这张图没有牛卧下，记录留空。换个时段看看。':
      recorded(time)?'这一时段记好了。换个时段，看牛身上的号码，别只记它站在哪边。':
      '把腿收起来、身体伏在草垫上的牛记到表里。食槽和水槽能告诉你谁卧下了吗？')}</Note>
  </>
}
function Comfort(){return <Lesson title="谁卧下休息了" count={herds.length} Task={Watch}/>}

export const activities={
  'biology-parts':Parts,
  'biology-seasons':Seasons,
  'biology-leaf-record':RecordLeaf,
  'agriculture-journey':Journey,
  'agriculture-shopping':Shopping,
  'agriculture-comfort':Comfort,
  'agriculture-portions':Portions,
}
