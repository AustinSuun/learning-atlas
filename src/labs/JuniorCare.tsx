import {useState, type ComponentType, type ReactNode} from 'react'
import {ArrowLeft, ArrowRight, Check, Circle, Footprints, Hand, Megaphone, RotateCw, Shuffle, Triangle} from 'lucide-react'
import './juniorCare.css'

type Round = {n:number}
const seq = (count:number)=>Array.from({length:count},(_,i)=>i)
function Station({title,versions,swap,Board}:{title:string;versions:number;swap:string;Board:ComponentType<Round>}){
  const [n,change]=useState(0)
  return <div className="jcare">
    <div className="jcare-head"><strong>{title}</strong>
      <button type="button" className="jcare-switch" onClick={()=>change((n+1)%versions)}>
        <Shuffle size={16} aria-hidden/>{swap}<span>{n+1}/{versions}</span>
      </button>
    </div>
    <Board key={n} n={n}/>
  </div>
}

function Note({done,children}:{done?:boolean;children:ReactNode}){
  return <div className="jcare-note" role="status" aria-atomic="true" data-done={!!done}>
    {done&&<Check size={20} aria-hidden/>}<div>{children}</div>
  </div>
}

// Pack each physical item once. A check mark belongs to a packed item, never to a plan alone.
const supplies=['语文书','数学书','画本','跳绳','作业本','水壶']
const timetables=[
  {day:'周一',items:[0,2,3,4],inside:[5,0]},
  {day:'周二',items:[1,3,5,4],inside:[2,0]},
  {day:'周三',items:[0,1,2,4],inside:[1,5]},
]
function Supply({item}:{item:number}){
  const paints=['#629be3','#74c6a1','#f6c05f','','#ae99ec']
  return <svg viewBox="0 0 60 58" aria-hidden strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {item===3?<g fill="none">
      <path d="M12 37C1 27 9 6 26 7S47 29 34 33C19 38 11 12 32 10C52 7 57 28 48 38" stroke="#cb654b" strokeWidth="3"/>
      {[12,48].map((x,i)=><rect key={x} x={x-4} y="33" width="8" height="20" rx="4" transform={'rotate('+(i?16:-16)+' '+x+' 33)'} stroke="#34639a" fill="#75bdf7"/>)}
    </g>:item===5?<g stroke="#3d84a0">
      <path d="M23 5H37V17Q46 20 45 27V49Q45 54 40 54H20Q15 54 15 49V27Q14 20 23 17Z" fill="#dff9ff"/>
      <rect x="20" y="4" width="20" height="11" rx="3" fill="#64b8d9"/>
      <path d="M16 31Q23 26 31 31T44 31V49Q44 53 40 53H20Q16 53 16 49Z" fill="#76ceea" stroke="none"/>
      <path d="M22 24V41" stroke="#fff" strokeWidth="4"/>
    </g>:<g transform={'rotate('+(item%2?7:-6)+' 30 29)'} stroke="#41618d">
      <rect x="11" y="8" width="39" height="45" rx="4" fill="#fffcf3"/>
      <rect x="11" y="4" width="39" height="44" rx="4" fill={paints[item]}/>
      <path d="M18 6V46" opacity=".45"/>
      <rect x="23" y="13" width="22" height="23" rx="3" fill="#fff" stroke="none"/>
      {item===2?<><path d="M24 32 31 24 37 29 41 25 44 32Z" fill="#55a47d" stroke="none"/><circle cx="39" cy="19" r="3" fill="#ffbe38" stroke="none"/></>:
        item===4?<path d="M28 23 33 28 40 19" stroke="#278168" strokeWidth="3" fill="none"/>:
          item===1?<path d="M29 25H39M34 20V30" fill="none" strokeWidth="3"/>:
            <path d="M28 19H40M28 24H40M28 29H36" fill="none"/>}
    </g>}
  </svg>
}
function BagBoard({n}:Round){
  const {items,inside,day}=timetables[n]
  const [bag,pack]=useState(inside)
  const [marked,tick]=useState<number[]>([])
  const [message,say]=useState('')
  const more=bag.filter(i=>!items.includes(i))
  const done=!more.length&&marked.length===items.length
  function move(i:number){
    if(bag.includes(i)){
      pack(bag.filter(k=>k!==i))
      tick(marked.filter(k=>k!==i))
      say(supplies[i]+'放回桌上。'+(items.includes(i)?'清单还要它，装好才留勾。':'清单没写它，书包轻了一点。'))
    }else{
      pack([...bag,i])
      say(supplies[i]+'装进去了。'+(items.includes(i)?'现在可以在清单上打勾。':'清单里没有它，点书包里的图把它拿出来。'))
    }
  }
  function mark(i:number){
    if(!bag.includes(i)){say(supplies[i]+'还在桌上，先点它装进书包，再来打勾。');return}
    const remove=marked.includes(i)
    tick(remove?marked.filter(k=>k!==i):[...marked,i])
    say(remove?'记号擦掉了。'+supplies[i]+'还在书包，确认后可以再勾。':supplies[i]+'在包里，勾和实物对上了。')
  }
  return <>
    <div className="jcare-brief">{day}课前清单 · 点物品装进或拿出，再点清单打勾。</div>
    <div className="jcare-list" role="group" aria-label={day+'要带的东西'}>
      {items.map(i=><button type="button" key={i} aria-pressed={marked.includes(i)} onClick={()=>mark(i)}>
        <span aria-hidden>{marked.includes(i)&&<Check size={17}/>}</span>{i===4?'交作业':supplies[i]}
      </button>)}
    </div>
    <div className="jcare-pack">
      {['书桌','书包'].map((place,p)=>{
        const holding=seq(supplies.length).filter(i=>bag.includes(i)===!!p)
        return <div role="group" aria-label={place} key={place} className={p?'jcare-bag':'jcare-desk'}>
          <b>{place} · {holding.length} 件</b>
          <div>{holding.map(i=><button key={i} type="button" aria-label={(p?'拿出':'装入')+supplies[i]} onClick={()=>move(i)}>
            <Supply item={i}/>{supplies[i]}
          </button>)}</div>
        </div>
      })}
    </div>
    <Note done={done}>{done?'清单每一项都装好了，书包里也没有多带的。换一天，还要带这些吗？':
      marked.length===items.length?'清单勾满了。再从书包往回查，哪件东西没写在清单上？':
        message||'包里已经有东西了。先查一查，有哪件今天用不到？'}</Note>
  </>
}
function Bag(){return <Station title="照清单装好书包" swap="换一天" versions={timetables.length} Board={BagBoard}/>}

// Adjacent strip centres are two ticks apart. The odd tick is the seam that a second pass needs to cover.
const tableWidths=[{cols:10,rag:4,start:0},{cols:9,rag:3,start:6},{cols:13,rag:4,start:3}]
function WipeBoard({n}:Round){
  const {cols,rag,start}=tableWidths[n]
  const last=cols-rag,step=314/cols
  const [left,move]=useState(start)
  const [passes,wipe]=useState<number[]>([])
  const [uses,wear]=useState(0)
  const [done,finish]=useState(false)
  const [note,say]=useState('')
  const dots=seq(cols*2-1)
  const covered=(i:number,x:number)=>2*x<=i&&i<=2*(x+rag-1)
  const missed=dots.filter(i=>!passes.some(x=>covered(i,x)))
  const aiming=missed.filter(i=>covered(i,left))
  const complete=missed.length===0
  const at=(i:number)=>13+(1+i)*step/2
  const x=at(2*left)-5
  const width=step*(rag-1)+10
  function slide(by:number){
    move(left+by);say('')
  }
  function sweep(){
    if(uses===2){say('布上已经沾满灰。先翻出干净面，再擦下一条。');return}
    if(!aiming.length){say('这一条已经擦过。把布移到还有灰点的地方，压住一小段亮面。');return}
    wipe([...passes,left]);wear(uses+1);say('')
  }
  function edge(){
    if(!complete){say('前沿单独擦。先看桌面两次擦痕之间和两边，还有灰点吗？');return}
    if(uses){say('桌面擦完了。布上还带着灰，翻到干净面再擦前沿。');return}
    finish(true)
  }
  const both=missed.some(i=>i<2*left)&&missed.some(i=>i>2*(left+rag-1))
  const hint=complete?'桌面没有灰点了。'+(uses?'翻到干净面，再擦前沿。':'最后擦一遍桌子前沿。'):
    uses===2?'这面布脏了，先翻到干净面。':!passes.length?'点“擦一条”，再左右移布。让下一条压住一点擦过的边。':
      aiming.length?'虚线里还有灰点。擦一条，看看擦痕之间有没有细灰线。':
        both?'两边都还有灰点。移到一边，让虚线罩住灰点。':
          '剩下的灰点在'+(missed[0]<2*left?'左边':'右边')+'。移布时让虚线压住一点擦过的地方。'
  return <>
    <div className="jcare-brief">移布擦掉灰点，别漏掉夹在两条擦痕中间的细灰线。</div>
    <svg className="jcare-art" viewBox="0 0 340 182" role="img" aria-label={'抹布在从左数第'+(left+1)+'至'+(left+rag)+'格，'+(complete?'桌面已擦遍':'还有'+missed.length+'处灰，布下有'+aiming.length+'处')+'，'+(done?'前沿已擦':'前沿还没擦')}>
      <rect x="5" y="41" width="330" height="136" rx="10" fill="#b87c48"/>
      <rect x="5" y="33" width="330" height="121" rx="10" fill="#fed49c" stroke="#cb8f51" strokeWidth="2"/>
      {[58,83,109,132].map(y=><path d={'M14 '+y+'H326'} key={y} stroke="#ebbe86" strokeWidth="2"/>)}
      {passes.map(v=><rect x={at(2*v)-6} y="36" width={width+2} height="115" rx="4" key={v} fill="#fff2cb" fillOpacity=".87"/>)}
      {dots.map(i=>missed.includes(i)?<g key={i} transform={'translate('+at(i)+' 0)'} stroke="#93582e" strokeLinecap="round">
        <path d="M0 54V137" strokeDasharray="1 10" strokeWidth="3.2" opacity=".68"/>
        <path d={'M-1 '+(63+13*(i%5))+'l2 1'} strokeWidth="5"/>
      </g>:<path key={i} d={'M'+at(i)+' 58v75'} stroke="#f9e8bb" strokeWidth="2"/>)}
      <rect x="11" y="156" width="318" height="15" rx="5" fill={done?'#fff1cb':'#db9e63'}/>
      {!done&&<path d="M20 163H320" stroke="#835430" strokeWidth="4" strokeDasharray="1 14" strokeLinecap="round"/>}
      {done?<path d="M297 94l11 11 20-27" stroke="#19835d" strokeWidth="6" fill="none" strokeLinecap="round"/>:
        <g className="jcare-glide" style={{transform:'translateX('+x+'px)'}}>
          <rect x="0" y="30" width={width} height="121" rx="5" stroke="#2866b3" strokeWidth="2" strokeDasharray="5 4" fill="#fff" fillOpacity=".12"/>
          <g key={passes.length} className={passes.length?'jcare-sweep':''}>
            <rect x="0" y="3" width={width} height="32" rx="7" fill={uses===2?'#c4cbd0':'#7ccceb'} stroke="#376ba0" strokeWidth="2"/>
            <path d={'M5 11H'+(width-5)+'M5 28H'+(width-5)} stroke="#e3faff" strokeWidth="3"/>
            {seq(uses*3).map(i=><circle key={i} cx={10+(width-20)*i/5} cy={i%2?22:17} r="3" fill="#986340"/>)}
          </g>
        </g>}
    </svg>
    <div className="jcare-row jcare-wipe">
      <button type="button" aria-label="抹布向左移一格" disabled={left===0||complete} onClick={()=>slide(-1)}><ArrowLeft aria-hidden/></button>
      <button type="button" className="jcare-primary" disabled={complete} onClick={sweep}>擦一条</button>
      <button type="button" aria-label="抹布向右移一格" disabled={left===last||complete} onClick={()=>slide(1)}><ArrowRight aria-hidden/></button>
    </div>
    <div className="jcare-row">
      <button type="button" disabled={done||!uses} onClick={()=>{wear(0);say('换好了，布面没有灰了。'+(complete?'可以擦前沿了。':'移到灰点上再擦。'))}}><RotateCw aria-hidden size={17}/>翻净面</button>
      <button type="button" disabled={done} onClick={edge}>擦前沿</button>
    </div>
    <Note done={done}>{done?'图上连前沿也擦到了。相邻两条压住一点，中间就不留灰线。实际擦完还要洗布、晾好、洗手。':note||hint}</Note>
  </>
}
function Wipe(){return <Station title="让两条擦痕搭上边" swap="换张桌" versions={tableWidths.length} Board={WipeBoard}/>}

const cardNames=['晾干的净纸盒','油渍纸盒','干净旧衣','干净布包','干净旧纸','破电池']
const signs=[
  [{label:'干净且干燥的纸盒',takes:[0]},{label:'干净旧衣',takes:[2]}],
  [{label:'干净布包',takes:[3]},{label:'干净旧纸',takes:[4]}],
  [{label:'干净旧衣和布包',takes:[2,3]},{label:'干净干燥的纸盒和旧纸',takes:[0,4]}],
]
function Waste({i}:{i:number}){
  return <svg aria-hidden viewBox="0 0 70 60" strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
    {i<2?<g stroke="#a36732" fill="#f5c388">
      <path d="M10 17 38 8 61 16 35 25Z" fill="#ffdba2"/>
      <path d="M10 17 35 25V53L10 43Z"/>
      <path d="M35 25 61 16V43L35 53Z" fill="#da9b57"/>
      <path d="M21 13 49 21V33" stroke="#fff2c8" strokeWidth="6"/>
      {i===1&&<path d="M15 24Q19 19 23 28C31 21 38 36 31 41Q28 49 23 41Q15 43 16 35Q10 31 15 24" fill="#88512e"/>}
    </g>:i===2?<g stroke="#3e7b6e">
      <path d="M26 7Q35 15 44 7L59 15 66 26 54 34 50 29V53H20V29L16 34 4 26 11 15Z" fill="#8bdbba"/>
      <path d="M26 7Q35 28 44 7M25 36H45" fill="none" stroke="#edfce9" strokeWidth="4"/>
    </g>:i===3?<g stroke="#725ba5">
      <path d="M23 21Q23-5 37 5Q47 6 47 21" fill="none" strokeWidth="5"/>
      <path d="M14 17H55L59 53H10Z" fill="#bfacec"/>
      <path d="M26 30H44V39Q36 48 26 39Z" fill="#efe7ff"/>
    </g>:i===4?<g fill="#eaf5ff" stroke="#5077a5">
      <path d="M10 12H53V54H10Z"/><path d="M17 6H48L60 17V48H17Z" fill="#fff"/>
      <path d="M48 6V17H60M26 25H49M26 33H49M26 41H38" fill="none"/>
    </g>:<g transform="rotate(28 35 30)" stroke="#4b5063">
      <rect x="29" y="3" width="12" height="7" rx="2" fill="#bdc6cf"/>
      <rect x="21" y="9" width="28" height="46" rx="4" fill="#56627b"/>
      <path d="M22 21V11H48V21Z" fill="#ffae65" stroke="none"/>
      <path d="M48 24 36 32 42 37 28 44" fill="none" stroke="#fff0ba" strokeWidth="4"/>
    </g>}
  </svg>
}
function SortBoard({n}:Round){
  const rules=signs[n]
  const [pen,select]=useState(0)
  const [stamps,stamp]=useState<number[]>(seq(cardNames.length).map(()=>-1))
  const [message,say]=useState('')
  const done=!stamps.includes(-1)
  const marks=['甲箱','乙箱','问大人']
  function stampCard(i:number){
    const box=rules.findIndex(r=>r.takes.includes(i))
    const required=box===-1?2:box
    if(required!==pen){
      say(i===5?'破电池不能捡。只在图上标记，请大人来处理。':
        i===1?'纸盒上有油印，这个投放点只收干净的东西。拿不准时请大人查指引。':
          pen===2?'再读两块牌子，有一块明确写着可以收'+cardNames[i]+'。':
            cardNames[i]+'和“'+rules[pen].label+'”对不上。另一个箱收吗？都没写就请大人查。')
      return
    }
    const after=stamps.map((k,j)=>j===i?pen:k)
    stamp(after)
    say(i===5?'只在卡上标记。真遇到破电池，远离并告诉大人。':
      pen===2?'这里没有合适的箱子，先让大人查本地指引。':
        cardNames[i]+'和'+marks[pen]+'的牌子对上了。还有哪张图也能盖这个章？')
  }
  return <>
    <div className="jcare-brief">只给图卡盖章。先点箱子或“问大人”，再点合适的卡。</div>
    <div className="jcare-signs" role="group" aria-label="本次投放点的图章">
      {marks.map((m,k)=><button type="button" key={m} aria-pressed={pen===k} disabled={done}
        onClick={()=>{select(k);say(k===2?'牌上没写、东西破损或不确定时，标给大人看。':'读一读，'+m+'只收'+rules[k].label+'。')}}>
        {k<2?<svg viewBox="0 0 66 55" aria-hidden>
          <path d="M8 12H58L54 52H12Z" fill="#74b8e9" stroke="#3370aa" strokeWidth="2"/>
          <rect x="3" y="5" width="60" height="10" rx="5" fill="#377ebd"/>
          <rect x="16" y="19" width="34" height="26" rx="4" fill="#fff"/>
          <text x="33" y="38" fontSize="19" fontWeight="700" fill="#264d89" textAnchor="middle">{k?'乙':'甲'}</text>
        </svg>:<Megaphone aria-hidden/>}
        <span>{m}</span><small>{k===2?'不动手，先问':rules[k].label}</small>
      </button>)}
    </div>
    <div className="jcare-cards" role="group" aria-label="物品图卡">
      {cardNames.map((label,i)=><button type="button" key={i} disabled={stamps[i]!==-1} onClick={()=>stampCard(i)}>
        <Waste i={i}/><span>{label}</span>
        {stamps[i]!==-1&&<b className="jcare-on"><Check size={13} aria-hidden/>{marks[stamps[i]]}</b>}
      </button>)}
    </div>
    <Note done={done}>{done?'图卡分好了。箱子都是蓝色，收的东西却不同。换个地方要重看标识，破电池交给大人处理。':message||'两个箱子颜色相同。先看看甲箱的牌子写了什么，别碰真实垃圾。'}</Note>
  </>
}
function Sort(){return <Station title="看牌子给图卡盖章" swap="换个地方" versions={signs.length} Board={SortBoard}/>}

const washingPlaces=['摸过垃圾桶盖','用手接过喷嚏','碰过用过的纸巾']
const handZones=[
  {label:'手心',x:136,y:153,bubbles:[[114,132],[171,157],[119,181]]},
  {label:'指缝',x:154,y:99,bubbles:[[100,100],[133,78],[165,89]]},
  {label:'指尖',x:114,y:39,bubbles:[[83,42],[117,19],[150,34],[180,55]]},
  {label:'拇指',x:48,y:121,bubbles:[[39,100],[53,130],[67,144]]},
  {label:'手背',x:100,y:153,bubbles:[[73,137],[122,165],[107,190]]},
]
function HandBoard({n}:Round){
  const [phase,setPhase]=useState(0)
  const [back,flip]=useState(false)
  const [rubbed,rub]=useState<number[]>([])
  const [message,say]=useState('')
  const [again,interrupt]=useState(false)
  const done=phase===4
  const steps=['湿手','抹皂','冲净','擦干']
  const missed=handZones.filter((_,i)=>!rubbed.includes(i))
  function scrub(i:number){
    if(phase!==2){
      say(['先用流动的清水打湿双手。','湿手后抹上肥皂，再搓各个地方。','','泡泡已经冲净，接着擦干。'][phase]);return
    }
    if(rubbed.includes(i)){say('这里已经搓过了。'+(missed.length?'再找找'+missed[0].label+'。':'现在可以冲净泡泡。'));return}
    rub([...rubbed,i])
    const more=missed.filter(z=>z!==handZones[i])
    say(handZones[i].label+'搓过了。'+(!more.length?'五处都搓到了，可以冲净。':
      more.every(z=>z.label===(back?'手心':'手背'))?'翻手，看另一面还有哪里没搓到。':'再找一处没打勾的地方。'))
  }
  function step(i:number){
    if(i!==phase){
      say(phase===0?'手还是干的，先用流动的清水湿手。':phase===1?'清水打湿以后还要抹肥皂。':
        phase===2?'手上还有泡泡，不能直接用毛巾擦。':'冲净之后，找干净的毛巾擦干。')
      return
    }
    if(i===2&&missed.length){say('还漏了'+missed.map(z=>z.label).join('、')+'。'+(missed.some(z=>z.label===(back?'手心':'手背'))?'翻手看看另一面。':'先搓到，再冲水。'));return}
    setPhase(phase+1);say(['双手打湿了，接着抹皂。','点手上的小圈搓一搓，别忘了翻手。','清水冲掉了泡泡，现在用干净的毛巾擦干。',''][i])
  }
  function startAgain(){
    interrupt(true);setPhase(0);flip(false);rub([]);say('图中的小禾又'+washingPlaces[(n+1)%washingPlaces.length]+'。先别分餐，得重新洗。')
  }
  return <>
    <div className="jcare-brief">小禾{washingPlaces[(n+Number(again))%washingPlaces.length]}。只在图上练，洗手时两只手都要搓。</div>
    <div className="jcare-hands">
      <div className="jcare-hand">
        <svg viewBox="0 0 230 230" role="img" aria-label={(back?'手背':'手心')+'朝上，'+['没湿手','有水珠','有肥皂泡','已冲净','已擦干'][phase]}>
          <rect width="230" height="230" rx="22" fill="#e4f4fd"/>
          <g transform={back?'translate(230 0) scale(-1 1)':undefined}>
            <path d="M96 228V208C82 199 72 180 59 163L20 118Q12 101 26 95Q35 91 47 103L71 126 69 47Q69 31 84 31Q98 31 98 48L100 97V24Q101 8 116 8Q130 8 130 25L132 91 134 36Q134 20 149 21Q163 21 163 37L165 100 168 62Q169 48 181 48Q195 48 195 63L197 146Q198 183 172 207V228" fill="#ffcf9f" stroke="#b6754c" strokeWidth="2.4" strokeLinejoin="round"/>
            {back?<g fill="#ffe5c8" stroke="#c68462" strokeWidth="1">
              {[[84,38],[116,15],[149,28],[182,55]].map(([x,y])=><rect key={x} x={x-8} y={y} width="16" height="18" rx="7"/>)}
              <rect x="22" y="100" width="15" height="18" rx="7" transform="rotate(-40 30 109)"/>
              <path d="M97 158 111 186M165 150 151 183" fill="none" strokeWidth="2"/>
            </g>:<path d="M84 123Q135 110 179 125M85 138Q124 147 117 192M149 175Q160 154 177 150" fill="none" stroke="#e2926c" strokeWidth="2.2" strokeLinecap="round"/>}
          </g>
          {(phase===1||phase===3)&&[[31,47],[59,184],[205,167],[159,184],[202,30]].map(([x,y])=>
            <path key={x} transform={'translate('+x+' '+y+')'} d="M0-8Q-11 5 0 8Q11 5 0-8Z" fill="#78c3ec" stroke="#489bcf"/>)}
          {phase===2&&<g stroke="#7ebbd8" strokeWidth="1.4" fill="#fff" fillOpacity=".89">
            <circle cx="146" cy="134" r="14"/><circle cx="115" cy="162" r="12"/><circle cx="134" cy="149" r="8"/>
            {rubbed.map(i=>handZones[i].bubbles.map(([x,y],k)=><circle key={i+'-'+k} cx={back&&i!==4?230-x:x} cy={y} r={k%2?7:10}/>))}
          </g>}
          {done&&<g stroke="#289072" strokeWidth="3" fill="none" strokeLinecap="round">
            <path d="m16 38 7 7 12-16M188 195l7 7 16-20"/>
          </g>}
        </svg>
        {handZones.map(({label,x,y},i)=>i===(back?0:4)?null:<button key={i} type="button"
          style={{left:(back&&i!==4?230-x:x)/2.3+'%',top:y/2.3+'%'}}
          disabled={phase>2} aria-pressed={rubbed.includes(i)} aria-label={'搓'+label} onClick={()=>scrub(i)}>
          {rubbed.includes(i)&&<Check size={13} aria-hidden/>}{label}
        </button>)}
      </div>
      <div className="jcare-soap">
        <button type="button" onClick={()=>flip(!back)}><RotateCw size={16} aria-hidden/>翻手</button>
        <b>已搓 {rubbed.length}/5</b>
      </div>
    </div>
    <div className="jcare-wash" role="group" aria-label="洗手动作">
      {steps.map((label,i)=><button type="button" key={label} disabled={phase>i} onClick={()=>step(i)}>
        {phase>i?<Check aria-hidden size={19}/>:<svg viewBox="0 0 44 34" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
          {i===1?<><rect x="5" y="10" width="32" height="20" rx="8" fill="#ffd5a3" stroke="#c68138"/><circle cx="31" cy="9" r="7" stroke="#5fa4cd" fill="#e3f8ff"/><circle cx="17" cy="6" r="4" stroke="#5fa4cd" fill="#e3f8ff"/></>:
            i===3?<><rect x="6" y="3" width="32" height="27" rx="3" fill="#c9eedd" stroke="#40957c"/><path d="M11 5V28M32 5V28" stroke="#fff" strokeWidth="3"/></>:
              <><path d="M6 7H29Q35 7 35 14V17H25V14H6ZM11 2H23M17 2V7" fill="#a1d6f4" stroke="#477796"/>
                <path d={i===2?'M26 21V32M30 21V31M34 21V32':'M30 21Q22 30 30 32Q38 30 30 21Z'} fill="#78cfef" stroke="#2e90c5"/></>}
        </svg>}{label}
      </button>)}
    </div>
    <Note done={done}>{done?'图上五处都搓到，冲净也擦干了。碰到脏东西后，还能直接分餐吗？':message||'先用流动的清水把手打湿，再抹皂。'}</Note>
    {done&&!again&&<div className="jcare-row"><button type="button" onClick={startAgain}>换个情境 · 又碰脏了</button></div>}
  </>
}
function Hands(){return <Station title="找全要搓的五处" swap="换个故事" versions={washingPlaces.length} Board={HandBoard}/>}

function Animal({kind}:{kind:number}){
  const fill=['#fffdf5','#ffcb70','#ffdf62'][kind]
  const stroke=['#ad7d71','#ad6a31','#b08332'][kind]
  return <g fill={fill} stroke={stroke} strokeWidth="1.75" strokeLinejoin="round">
    {[-1,1].map(d=><g key={d} transform={'scale('+d+' 1)'}>
      {kind===0?<><ellipse cx="12" cy="-23" rx="7" ry="17" transform="rotate(12 12 -23)"/><path d="M11-19 14-32" stroke="#ffa69c" strokeWidth="5" strokeLinecap="round"/></>:
        kind===1?<path d="M5-15 22-27 23-4Z"/>:<path d="M-1-16Q-6-27 3-28L7-15" fill="#ed9050"/>}
    </g>)}
    <rect x="-25" y="-19" width="50" height="39" rx="17"/>
    <g stroke="none">
      {kind===1&&<path d="M-11-19H-5L-6-10ZM-3-19H3L0-8ZM5-19H11L6-10Z" fill="#da9040"/>}
      {[-1,1].map(d=><g key={d}><ellipse cx={d*10} cy="-1" rx="2.5" ry="3" fill="#3c3540"/><ellipse cx={d*16} cy="6" rx="4.5" ry="2.6" fill="#fb947c"/></g>)}
      {kind===2?<path d="M-6 5Q0 0 6 5L0 11Z" fill="#d6752d"/>:<>
        <path d="M-4 2Q0 0 4 2L0 6Z" fill="#603e36"/>
        <path d="M-5 7Q-3 11 0 6Q3 11 5 7" fill="none" stroke="#603e36" strokeWidth="1.5"/>
      </>}
    </g>
  </g>
}
const animalNames=['小兔','小猫','小鸡']
const breakfasts=[
  {first:[1,2,1],who:0,extra:2},
  {first:[2,1,3],who:1,extra:1},
  {first:[3,1,1],who:2,extra:1},
]
const serving=['空盘','半片','一片','一片半','两片']
const breadTotal=['0 片','半片','1 片','1 片半','2 片','2 片半','3 片','3 片半','4 片']
function Toast({half}:{half:boolean}){
  return <svg viewBox="0 0 42 45" aria-hidden>
    <path d={half?'M21 4Q3 2 3 12Q3 19 7 19V39H21Z':'M21 4Q3 2 3 12Q3 19 7 19V39H35V19Q39 18 39 12Q39 2 21 4Z'} fill="#ffe5aa" stroke="#b76d2b" strokeWidth="3" strokeLinejoin="round"/>
    <path d={half?'M10 11H15M12 29H14':'M10 11H18M12 29H14M25 19H30'} stroke="#edb76a" strokeWidth="3" strokeLinecap="round"/>
  </svg>
}
function PortionsBoard({n}:Round){
  const {first,extra,who}=breakfasts[n]
  const [asked,ask]=useState<number[]>([])
  const [plates,fill]=useState([0,0,0])
  const [scoop,choose]=useState(1)
  const [message,say]=useState('')
  const ready=first.every((q,i)=>plates[i]>=q)
  const done=ready&&plates[who]===first[who]+extra
  const used=plates.reduce((a,b)=>a+b)
  function serve(i:number){
    const name=animalNames[i]
    if(!asked.includes(i)){
      ask([...asked,i]);say(name+'说想先吃'+serving[first[i]]+'。选好分量，再点盘子。');return
    }
    const need=first[i]+(ready&&who===i?extra:0)-plates[i]
    if(!need){say(name+'这一份已经够了。看看还没问过谁，谁还没分够。');return}
    if(need<scoop){say('夹子上有一片，'+name+'只差半片。先换小份，分到盘里的不倒回去。');return}
    const updated=plates.map((q,k)=>i===k?q+scoop:q)
    fill(updated)
    say(!ready&&first.every((q,k)=>updated[k]>=q)?'第一轮分完了。'+animalNames[who]+'想再添'+serving[extra]+'，只给它添。':
      '给'+name+'夹了'+serving[scoop]+'。'+(scoop<need?'这份还差'+serving[need-scoop]+'。':'这份刚刚好，看看其他客人。'))
  }
  return <>
    <div className="jcare-brief">先点小客人问一问，选好公用夹每次夹多少，再点盘子分纸面包。</div>
    <div className="jcare-guests">
      {plates.map((q,i)=>{
        const known=asked.includes(i),refill=ready&&i===who
        const rest=first[i]+(refill?extra:0)-q
        const request=!known?'问一问':!rest?'够了':refill?'再添'+serving[rest]:q?'还差'+serving[rest]:'要'+serving[first[i]]
        return <button type="button" key={i} onClick={()=>serve(i)} disabled={done}
          aria-label={animalNames[i]+'，'+request+'，'+serving[q]+(known?'，分给它'+serving[scoop]:'')}>
          <b>{request}</b>
          <svg className="jcare-face" aria-hidden viewBox="-30 -43 60 67"><Animal kind={i}/></svg>
          <span className="jcare-plate">{seq(Math.ceil(q/2)).map(k=><Toast key={k} half={k*2+1===q}/>)}</span>
          <span className="jcare-guesttext">{animalNames[i]}<b>{serving[q]}</b></span>
        </button>
      })}
    </div>
    <div className="jcare-row jcare-tongs" role="group" aria-label="公用夹每次夹取的量">
      {[1,2].map(k=><button type="button" key={k} disabled={done} aria-pressed={scoop===k} onClick={()=>{choose(k);say('夹子一次夹'+serving[k]+'。先看还差多少，再点盘子。')}}>
        <Toast half={k===1}/>{serving[k]}
      </button>)}
    </div>
    <div className="jcare-ledger">已经分出 {breadTotal[used]} · {done?'添好了':ready?'再添一次':'第一轮'}</div>
    <Note done={done}>{done?'初次分了 '+breadTotal[used-extra]+'，后来又添'+serving[extra]+'，共 '+breadTotal[used]+'。下次先问胃口，再参考今天的量。':message||'每个人要的可能不一样。可以先问完三位，再开始分。'}</Note>
  </>
}
function Portions(){return <Station title="用小夹子按需分餐" swap="换桌客人" versions={breakfasts.length} Board={PortionsBoard}/>}

const groups=['谷物','蔬菜','蛋类','豆类','水果']
const menu=[
  {name:'白米饭',food:'大米',types:[0]},
  {name:'小麦面',food:'小麦粉',types:[0]},
  {name:'白馒头',food:'小麦粉',types:[0]},
  {name:'鸡蛋饭',food:'鸡蛋、大米',types:[2,0]},
  {name:'菜豆腐',food:'青菜、豆腐',types:[1,3]},
  {name:'苹果块',food:'苹果',types:[4]},
  {name:'炒青菜',food:'青菜',types:[1]},
]
const lunches=[
  {on:[0,1,2],goal:[0,1,2]},
  {on:[3,0,6],goal:[1,3,4]},
  {on:[2,5,6],goal:[0,1,2,3,4]},
]
function Dish({i}:{i:number}){
  return <svg aria-hidden viewBox="0 0 90 69" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="45" cy="46" rx="41" ry="18" fill="#fff" stroke="#729fcb"/>
    <ellipse cx="45" cy="45" rx="33" ry="13" fill="#e5f5ff" stroke="#acd0e4"/>
    {i===0||i===3?<g>
      <path d="M16 41Q13 35 18 31Q16 23 23 23Q25 16 33 16Q39 8 47 13Q54 8 59 17Q68 15 69 24Q79 27 74 34Q83 43 72 45Q43 55 16 41Z" fill="#fffefa" stroke="#aca799"/>
      <path d="M23 35 27 32M33 24 37 26M46 38 51 36M56 22 61 23M56 41 61 43M32 40l3-2" fill="none" stroke="#d6cbb2"/>
      {i===3&&<g transform="rotate(-10 45 23)"><path d="M16 30Q12 19 24 18Q29 6 42 10C57 0 64 15 67 15Q84 20 71 30Q50 41 16 30Z" fill="#fffdf1" stroke="#dea255"/><ellipse cx="46" cy="20" rx="12" ry="8" fill="#ffbf35" stroke="#ce8417"/></g>}
    </g>:i===1?<g>
      <path d="M12 32Q10 20 21 19Q29 11 46 15Q75 12 77 32" fill="#ffe39c" stroke="#d6982c"/>
      {seq(5).map(k=><path key={k} d={'M'+(19+k*11)+' 29q-4-16 10-11q4 5 0 13'} fill="none" stroke="#dc9d39" strokeWidth="2.2"/>)}
      <path d="M9 29H81Q77 54 45 54T9 29Z" fill="#6aa8e0" stroke="#437ab1"/>
      <path d="M15 35Q45 43 75 35" stroke="white" strokeWidth="3" fill="none"/>
    </g>:i===2?<g fill="#fffdf4" stroke="#b8a383">
      <path d="M16 40C11 7 76-3 75 39C73 55 20 55 16 40Z"/>
      <path d="M30 26Q33 18 42 17" fill="none" stroke="#f2dbac" strokeWidth="4"/>
    </g>:i===5?<g stroke="#cc4c41" fill="#fff0be">
      {[0,1,2].map(k=><path key={k} transform={'translate('+(20*k)+' '+(k===1?-6:4)+')'} d="M14 16Q3 44 36 45Q24 29 14 16Z" strokeWidth="4"/>)}
    </g>:<>
      {[-45,-10,30,75].map((angle,k)=><g key={k} transform={'rotate('+angle+' 42 42)'}>
        <ellipse cx="44" cy="31" rx="12" ry="24" fill={k%2?'#92d168':'#71be75'} stroke="#408858"/>
        <path d="M43 49 44 20" stroke="#dcf6b6" strokeWidth="4"/>
      </g>)}
      {i===4&&[0,1,2].map(k=><rect key={k} x={14+19*k} y={k%2?22:33} width="18" height="16" rx="3" fill="#fff5ce" stroke="#c4a065"/>)}
    </>}
  </svg>
}
function VarietyBoard({n}:Round){
  const {on,goal}=lunches[n]
  const [plates,arrange]=useState(on)
  const [spot,select]=useState(0)
  const [message,say]=useState('')
  const pantry=seq(menu.length).filter(i=>!plates.includes(i))
  const present=new Set(plates.flatMap(i=>menu[i].types))
  const need=goal.filter(k=>!present.has(k))
  const done=need.length===0
  function exchange(i:number){
    const dish=menu[i]
    const next=plates.map((v,j)=>j===spot?i:v)
    const after=new Set(next.flatMap(k=>menu[k].types))
    const lost=[...present].filter(g=>!after.has(g))
    arrange(next)
    say(dish.name+'里有'+dish.food+'。'+(lost.length?'刚换走的那盘带走了'+lost.map(k=>groups[k]).join('、')+'。':
      after.size===present.size?'食材的类别和原先重复，种类没增加。':'这一换，多了'+(after.size-present.size)+'类。'))
  }
  return <>
    <div className="jcare-brief">点桌上的一盘，再点下面的菜替换它。只数写出的食材，凑齐{goal.map(k=>groups[k]).join('、')}。</div>
    <div className="jcare-plates" role="group" aria-label="桌上的三盘">
      {plates.map((i,j)=><button type="button" key={j} aria-pressed={j===spot} aria-label={'第'+(j+1)+'盘，'+menu[i].name+'，食材有'+menu[i].food}
        onClick={()=>{select(j);say(menu[i].food+'来自'+menu[i].types.map(g=>groups[g]).join('、')+'。点下面另一盘来换。')}}>
        <Dish i={i}/><b>{menu[i].name}</b><small>{menu[i].food}</small>
      </button>)}
    </div>
    <div className="jcare-strip" role="group" aria-label="桌上能找到的类别">
      {groups.map((g,i)=><span key={g} data-lit={present.has(i)}>{present.has(i)&&<Check aria-hidden/>}{g}</span>)}
    </div>
    <div className="jcare-pantry" role="group" aria-label="可换上桌的食物">
      {pantry.map((i,j)=><button type="button" key={j} aria-label={'用'+menu[i].name+'换下'+menu[plates[spot]].name}
        onClick={()=>exchange(i)}><Dish i={i}/>{menu[i].name}</button>)}
    </div>
    <Note done={done}>{done?'三盘里找到了'+present.size+'类。'+(present.size>3?'一盘可以有好几类食材。':'数量相同，食材可以不同。')+'要知道一天搭配得怎样，还得看每类吃了多少。':
      (message||(n===0?'米饭、面和馒头都来自谷物。':'看看盘子下方写了哪些食材。'))+'还要找'+need.map(i=>groups[i]).join('、')+'。'}</Note>
  </>
}
function Variety(){return <Station title="换一盘，数食材种类" swap="换份菜单" versions={lunches.length} Board={VarietyBoard}/>}

const teeth=[
  {name:'门牙',shape:'薄边',action:'切开',why:'像一道薄边，合拢时容易把一段切成两段。'},
  {name:'犬牙',shape:'尖头',action:'撕扯',why:'尖头先勾住一点，再拉开，能帮着撕扯。'},
  {name:'磨牙',shape:'宽面',action:'磨碎',why:'宽面上有几处凸起，一起压磨，把小块磨得更碎。'},
]
function ToothShape({type}:{type:number}){
  return <g fill="#fffdf5" stroke="#7792af" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path fill="#ffe6c5" d={type===2?'M-26 49Q-28 8-20 6Q-13 5-6 28Q0 35 6 28Q18 3 23 7Q29 11 26 49Z':'M-12 49Q-8 9 0 4Q10 8 13 49Z'}/>
    <path d={[
      'M-16 39Q0 35 16 39C23 45 24 57 24 72L23 89Q22 92 18 92H-18Q-22 92-23 89L-24 72Q-25 45-16 39Z',
      'M-22 41Q0 31 20 42Q29 54 14 70L-4 93-13 72Q-29 55-22 41Z',
      'M-30 39Q0 33 30 39C42 46 36 74 34 80Q27 98 14 82Q11 98 0 89Q-7 98-14 82Q-29 99-34 79Q-41 46-30 39Z',
    ][type]}/>
    {type===0&&<path d="M-22 86Q0 88 22 86" stroke="#7e98b3" strokeWidth="2" fill="none"/>}
    <path d={type===2?'M-14 82L-17 72M14 82 18 71M0 89V78':type===1?'M-13 50Q0 59-4 80':'M-14 47Q-19 68-14 80'} fill="none" stroke="#d2e3ef" strokeWidth="4"/>
  </g>
}
function FoodMark({type,pear}:{type:number;pear:boolean}){
  return <g fill={pear?'#ffe28d':'#ffd0b7'} stroke={pear?'#b08322':'#bb5c40'} strokeWidth="2" strokeLinejoin="round">
    {type===-1?<rect x="-72" y="0" width="144" height="30" rx="10"/>:
      type===0?<><path d="M-9 0V30H-73Q-84 30-84 15T-73 0Z"/><path d="M9 0V30H73Q84 30 84 15T73 0Z"/></>:
      type===1?<><path d="M-9 0-1 6-11 13-15 9-24 19-32 13-28 25-37 30H-74Q-84 30-84 15T-74 0Z"/>
        <path d="M13 0 20 7 10 14 6 10-3 20-11 14-7 26-16 30H74Q84 30 84 15T74 0Z"/></>:
        [-2,-1,0,1,2].map((j,k)=><g key={j} transform={'translate('+(j*34)+' '+(k%2?7:12)+')'}>
          <path d="M-14 0-7-9 9-10 14-2 5 6-12 8Z"/><path d="M-9 12 7 10 12 18-3 20Z"/>
        </g>)}
  </g>
}
function ToothBoard({n}:Round){
  const [current,pick]=useState(n)
  const [tried,record]=useState<number[]>([])
  const [stamp,press]=useState(0)
  const food=n?'梨条':'苹果条'
  const done=tried.length===3
  const tooth=teeth[current]
  function test(){
    press(stamp+1)
    if(!tried.includes(current))record([...tried,current])
  }
  return <>
    <div className="jcare-brief">这是牙齿模型。换一颗牙，点“动一动”，比较{food}上留下的痕迹。</div>
    <svg className="jcare-art" viewBox="0 0 340 165" role="img"
      aria-label={tooth.name+'的'+tooth.shape+(stamp?'让'+food+'出现'+tooth.action+'的痕迹':'在完整的'+food+'上方')}>
      <rect width="340" height="165" rx="16" fill="#e6f3ff"/>
      <path d="M27 138H313L302 155H38Z" fill="#afc5df" stroke="#7a9cbb" strokeWidth="2"/>
      <rect x="20" y="133" width="300" height="11" rx="6" fill="#fff" stroke="#7a9cbb" strokeWidth="2"/>
      <g transform="translate(170 104)">
        <g key={'mark'+stamp} className={stamp?'jcare-trace':''}><FoodMark type={stamp?current:-1} pear={!!n}/></g>
      </g>
      <g transform="translate(170 -1)">
        <g key={'tooth'+stamp} className={stamp?'jcare-bite jcare-bite-'+current:''}><ToothShape type={current}/></g>
      </g>
      <path d="M103 58H77M103 58 97 52M103 58 97 64" fill="none" stroke="#4d7ebd" strokeWidth="2.4" strokeLinecap="round"/>
      <text x="45" y="64" textAnchor="middle" fontSize="18" fill="#234e85" fontWeight="600">{tooth.shape}</text>
      {stamp>0&&<text x="282" y="64" textAnchor="middle" fontSize="18" fill="#156750" fontWeight="600">{tooth.action}</text>}
    </svg>
    <div className="jcare-tools" role="group" aria-label="三颗模型牙">
      {teeth.map((t,i)=><button type="button" key={t.name} aria-pressed={i===current} onClick={()=>{pick(i);press(0)}}>
        <svg viewBox="-44 0 88 98" aria-hidden><ToothShape type={i}/></svg>
        <b>{t.name}</b>
        <span>{tried.includes(i)?<><Check size={15} aria-hidden/>{t.action}</>:t.shape}</span>
      </button>)}
    </div>
    <div className="jcare-row"><button type="button" className="jcare-primary" onClick={test}>{tooth.name}动一动</button></div>
    <Note done={done}>{stamp?tooth.name+tooth.why+(done?'吃东西时，几类牙会一起帮忙。':tried.length===1?'再换一颗，比一比。':'还有一颗没试过。'):
      '现在是'+tooth.name+'。看看靠近'+food+'的地方，猜猜会留下什么痕迹。'}</Note>
  </>
}
function Tooth(){return <Station title="试试三颗模型牙" swap="换种水果" versions={2} Board={ToothBoard}/>}

function Ball(){
  return <g stroke="#a5482c" fill="#ff9057" strokeWidth="1.6" strokeLinecap="round">
    <circle r="12"/>
    <path d="M-12 0H12M0-12V12M-7-9Q1 0-7 9M7-9Q-1 0 7 9" fill="none"/>
  </g>
}
const moveNames=['原地伸展','换圈走','原地拍球','边走边拍']
const moveReadings=[
  '双脚还在原圈，手臂伸开了。这是原地的非移动动作。',
  '脚印从一个圈连到另一个圈，身体换了地方，属于移动。',
  '脚留在原圈，手让球落下又弹起，主要练的是操控。',
  '脚换了圈，手同时在拍球。一次动作里有移动，也有操控。',
]
function ActionBoard({n}:Round){
  const [ball,hold]=useState(false)
  const [place,stand]=useState(n%2)
  const [history,show]=useState<number[]>([])
  const [turn,animate]=useState(0)
  const [pending,prepare]=useState(true)
  const last=history.at(-1)
  const walk=!pending&&last!==undefined&&last%2===1
  const side=place?276:64
  const done=new Set(history).size===4
  const active=Number(ball)*2
  function act(move:boolean){
    if(move)stand(1-place)
    const key=active+Number(move)
    show([...history.filter(i=>i!==key),key]);animate(turn+1);prepare(false)
  }
  return <>
    <div className="jcare-brief">给{animalNames[n]}拿球或放下球，再让它留在原圈或走到另一个圈。试出四种动作。</div>
    <svg className="jcare-art" viewBox="0 0 340 168" role="img" aria-label={animalNames[n]+'在'+(place?'右':'左')+'圈，'+(pending?(ball?'拿着球':'手里没球'):moveNames[last!])}>
      <rect width="340" height="168" rx="15" fill="#dcefff"/>
      <path d="M0 100Q65 53 117 87Q183 33 246 79Q298 57 340 98V168H0Z" fill="#a8dfbd"/>
      <path d="M0 119Q70 100 174 113T340 111V168H0Z" fill="#c9efc4"/>
      <circle cx="173" cy="33" r="17" fill="#ffd378"/>
      <path d="M193 43Q184 32 201 29Q209 11 226 26Q240 26 242 43Z" fill="#fff"/>
      {[64,276].map((x,k)=><g key={x}>
        <ellipse cx={x} cy="142" rx="47" ry="16" fill={place===k?'#fff5d2':'#e8f9ed'} stroke={k?'#7952aa':'#245fa7'} strokeWidth="3" strokeDasharray={k?'7 3':undefined}/>
        {place!==k&&<ellipse cx={x} cy="142" rx="7" ry="3.6" fill={k?'#7952aa':'#245fa7'}/>}
      </g>)}
      {walk&&<g className="jcare-on" transform={place?undefined:'translate(340 0) scale(-1 1)'}>
        {seq(5).map(i=><g key={i} transform={'translate('+(121+i*22)+' '+(i%2?126:140)+')'} fill="#35745e">
          <ellipse rx="6.7" ry="3.7"/><circle cx="8" cy="-3" r="1.9"/><circle cx="9" cy="2" r="1.9"/>
        </g>)}
        <path d="M131 107H205L195 99M205 107 195 115" stroke="#275f9a" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </g>}
      <g className="jcare-travel" style={{transform:'translate('+side+'px,78px)'}}>
        <g transform={place?'scale(-1 1)':undefined} key={turn}>
          {[-1,1].map(d=><g key={d} transform={'scale('+d+' 1)'}>
            <g className={walk?'jcare-walking':''}>
              <path d="M10 43V60H17" fill="none" stroke="#465d8b" strokeWidth="10" strokeLinecap="round"/>
            </g>
            <g className={d===1&&ball&&!pending?'jcare-pat':''}>
              <path d={ball&&d===1?'M13 20 39 18':!pending&&!walk&&!ball?'M13 20 44 5':'M13 20 28 37'} stroke="#ae7750" strokeWidth="9" strokeLinecap="round"/>
              <circle cx={ball&&d===1?39:!pending&&!walk&&!ball?44:28} cy={ball&&d===1?18:!pending&&!walk&&!ball?5:37} r="6" fill="#ffdcad" stroke="#b37b56" strokeWidth="1.5"/>
            </g>
          </g>)}
          <rect x="-18" y="8" width="36" height="40" rx="11" fill="#457bd0" stroke="#325eab" strokeWidth="1.8"/>
          <path d="M-11 30H11M-11 38H11" stroke="#fff" strokeWidth="4"/>
          <g transform="translate(0 -2)"><Animal kind={n}/></g>
          {ball&&<g transform="translate(39 35)">
            {!pending&&<path d="M-6 11Q-15 23-5 28M6 11Q15 23 5 28" fill="none" stroke="#a34f2c" strokeDasharray="3 3" strokeWidth="2"/>}
            <g className={pending?'':'jcare-bounce'}><Ball/></g>
          </g>}
        </g>
      </g>
    </svg>
    <div className="jcare-row">
      <button type="button" aria-pressed={ball} onClick={()=>{hold(!ball);prepare(true)}}>
        <svg viewBox="-14 -14 28 28" width="24" height="24" aria-hidden><Ball/></svg>{ball?'放下球':'拿起球'}
      </button>
      <button type="button" onClick={()=>act(false)}><Hand size={17} aria-hidden/>{ball?'原地拍':'原地伸手'}</button>
      <button type="button" className="jcare-primary" onClick={()=>act(true)}><Footprints size={17} aria-hidden/>{ball?'边走边拍':'走到另一个圈'}</button>
    </div>
    <div className="jcare-strip" aria-label="试过的动作">{moveNames.map((m,i)=>
      <span key={m} data-lit={history.includes(i)}>{history.includes(i)&&<Check aria-hidden/>}{m}</span>)}</div>
    <Note done={done}>{pending?(ball?'拿着球。试试脚不换圈时拍球，再走着拍。':'手里没球。试试原地伸手，再让脚印走到另一个圈。'):
      moveReadings[last!]+(done?'四种都试过了，哪两种都要管住球？':'')}</Note>
  </>
}
function Action(){return <Station title="让小伙伴换圈、拍球" swap="换伙伴" versions={animalNames.length} Board={ActionBoard}/>}

const startingPositions=[[0,0],[1,0],[0,1]]
const teamNames=['三角队','圆圈队']
const inCrossing=(p:number)=>p===2||p===3
function TeamBoard({n}:Round){
  const [pos,step]=useState(startingPositions[n])
  const [warning,tell]=useState('')
  const now=pos.findIndex(inCrossing)
  const done=pos.every(p=>p===5)
  function advance(team:number){
    const next=pos.map((p,i)=>team===2||team===i?Math.min(p+1,5):p)
    // Keep the intersection clear for the entire step, including the departing tail.
    const clash=next.every(inCrossing)||(now>=0&&inCrossing(next[1-now]))
    if(clash){
      tell(now<0?'两位排头都要进路口，先停在圈外。只让一队先走。':
        teamNames[now]+(pos[now]===3?'的队尾还在路口。让它完全离开，另一队再走。':'的排头在中间，后面还跟着一位。让这队先走完路口。'))
      return
    }
    step(next);tell('')
  }
  const where=pos.map((p,i)=>teamNames[i]+['还在起点','在路口前','排头在路口','队尾在路口','全队已过路口','到了终点'][p])
  return <>
    <div className="jcare-brief">每队两人，点一次走一格。让两队都到小旗旁，路口一次只放一队。</div>
    <svg className="jcare-art jcare-field" viewBox="0 0 316 316" role="img" aria-label={where.join('。')}>
      <rect width="316" height="316" rx="18" fill="#d9f3df"/>
      <g fill="none" strokeLinecap="round">
        <path d="M14 158H302M158 14V302" stroke="#fff" strokeWidth="52"/>
        <path d="M14 158H302" stroke="#ffe1c6" strokeWidth="45"/>
        <path d="M158 14V302" stroke="#cde2ff" strokeWidth="45"/>
        <path d="M26 158H290" stroke="#aa5d2f" strokeWidth="2" strokeDasharray="4 7"/>
        <path d="M158 26V290" stroke="#3a70a8" strokeWidth="2" strokeDasharray="4 7"/>
        {seq(7).filter(i=>i!==3).map(i=><g key={i}>
          <circle cx={26+44*i} cy="158" r="15.5" stroke="#c9845b" fill="#ffeede"/>
          <circle cy={26+44*i} cx="158" r="15.5" stroke="#789dcf" fill="#ebf3fe"/>
        </g>)}
        <rect x="134" y="134" width="48" height="48" rx="8" stroke={warning?'#b44a1f':'#967125'} strokeWidth={warning?4:2} strokeDasharray={warning?undefined:'5 4'} fill={warning?'#ffd6ae':'#fff1aa'}/>
        <path d="M51 115H102L91 104M102 115 91 126" stroke="#b34c20" strokeWidth="5" strokeLinejoin="round"/>
        <path d="M202 269V206L191 217M202 206 213 217" stroke="#315fa7" strokeWidth="5" strokeLinejoin="round"/>
      </g>
      {[[283,102],[199,13]].map(([x,y],i)=><g key={i} transform={'translate('+x+' '+y+')'}>
        <path d="M0 0V29" stroke="#556985" strokeWidth="3" strokeLinecap="round"/>
        <path d="M2 0 23 7 2 15Z" fill={i?'#3872bf':'#dd6d3a'}/>
      </g>)}
      {pos.map((p,k)=><g key={k}>
        {[0,1].map(j=>{
          const x=158+(p-2-j)*44
          return <g key={j} className="jcare-glide" style={{transform:k?'translate(158px,'+(316-x)+'px)':'translate('+x+'px,158px)'}}>
            {k?<circle r="17" fill="#326fc0" stroke="#21509a" strokeWidth="2"/>:
              <path d="M0-18 18 13H-18Z" fill="#cb5224" stroke="#a13e18" strokeWidth="2" strokeLinejoin="round"/>}
            <text fontSize="17" fontWeight="700" fill="#fff" textAnchor="middle" y={k?6:9}>{j+1}</text>
          </g>
        })}
      </g>)}
      <g fontSize="15" fontWeight="600" textAnchor="middle">
        <text x="77" y="91" fill="#9c421c">三角队</text><text x="239" y="243" fill="#285396">圆圈队</text>
        <text x="78" y="232" fill="#266753">1 在前</text><text x="78" y="255" fill="#266753">2 断后</text>
      </g>
    </svg>
    <div className="jcare-row jcare-cross">
      {teamNames.map((team,i)=><button type="button" key={team} disabled={pos[i]===5} onClick={()=>advance(i)}>
        {i?<Circle size={18} aria-hidden/>:<Triangle size={18} aria-hidden/>}{team}走
      </button>)}
      <button type="button" disabled={pos.includes(5)} onClick={()=>advance(2)}>一起走</button>
    </div>
    <Note done={done}>{done?'两队都到了。要等队尾也离开，另一队才能进路口。实际活动听老师指挥。':
      warning||(now>=0?where[now]+'。等 2 号离开路口，另一队再进。':where.join('，')+'。看看下一步谁会进路口。')}</Note>
  </>
}
function Teams(){return <Station title="轮流通过十字路口" swap="换起点" versions={startingPositions.length} Board={TeamBoard}/>}

const fieldNames=['起跑处','跑道中段','终点前','左边架','中间架','右边架']
const fieldObjects=[
  {what:'有积水',risk:true,hint:'湿滑的地面可能让人滑倒。'},
  {what:'有滚来的球',risk:true,hint:'球在跑步的路上，不能冲进跑道捡。'},
  {what:'只有方向箭头',risk:false,hint:'箭头画在平地上，这一段没有积水或滚来的球。'},
  {what:'有断裂的圈',risk:true,hint:'圈上有断口，等老师检查，自己别拿。'},
  {what:'球收在筐里',risk:false,hint:'球在筐里，没有滚进跑步路线。'},
  {what:'有完整的圈',risk:false,hint:'这个圈的边缘连成整圈，没看到断口。'},
]
const grounds=[[0,2,1,4,3,5],[2,1,2,3,5,4],[1,0,2,5,4,3]]
function FieldIcon({item}:{item:number}){
  return <svg viewBox="0 0 90 69" aria-hidden strokeLinecap="round" strokeLinejoin="round">
    {item===0?<g>
      <path d="M12 31Q19 23 33 22Q35 10 55 15Q71 18 65 28C96 30 84 53 62 50Q52 63 32 52C7 59 0 42 12 31Z" fill="#7ecfee" stroke="#286d9d" strokeWidth="2.5"/>
      <path d="M23 34Q36 25 51 30M40 45Q49 51 65 40" fill="none" stroke="white" strokeWidth="4"/>
    </g>:item===1?<g><path d="M6 26H26M14 36H22M9 46H27" stroke="#af542c" strokeWidth="3"/>
      <g transform="translate(52 34) scale(1.73)"><Ball/></g>
    </g>:item===2?<path d="M16 33H72L55 17M72 33 55 49" fill="none" stroke="#fff" strokeWidth="7"/>:
      item===4?<g>
        {[[-16,0],[15,-3],[0,-14]].map(([x,y])=><g key={x} transform={'translate('+(45+x)+' '+(36+y)+') scale(1.03)'}><Ball/></g>)}
        <path d="M12 32H78L72 59H18Z" fill="#f0b352" stroke="#98571f" strokeWidth="2.6"/>
        <path d="M10 31H80M28 39V52M45 39V52M62 39V52" stroke="#98571f" strokeWidth="4"/>
      </g>:<g stroke="#3566ad" strokeWidth="8" fill="none" strokeLinecap="butt">
        {item===3?<><path d="M50 11A24 24 0 1 0 67 25"/>
          <path d="M58 4 55 20 72 14 64 28" stroke="#ae4923" strokeWidth="3.5"/></>:<circle cx="45" cy="35" r="24"/>}
      </g>}
  </svg>
}
function FieldBoard({n}:Round){
  const board=grounds[n]
  const [seen,mark]=useState<number[]>([])
  const [said,report]=useState(false)
  const [message,say]=useState('')
  const misses=board.map((k,i)=>fieldObjects[k].risk&&!seen.includes(i)?k:-1).filter(k=>k>=0)
  const done=said&&!misses.length
  const findings=seen.map(i=>fieldNames[i]+fieldObjects[board[i]].what)
  function inspect(i:number){
    const obj=fieldObjects[board[i]]
    if(obj.risk&&!seen.includes(i))mark([...seen,i])
    say(fieldNames[i]+obj.what+'。'+obj.hint)
    report(false)
  }
  function warn(){
    report(true)
    say(misses.includes(0)?'再看地面，哪里有一摊水？可以补报给老师。':misses.includes(1)?'沿跑道看一遍。有没有球离开了球筐，滚到大家要经过的地方？':
      '再看架子，哪个圈有断口？也告诉老师。')
  }
  return <>
    <div className="jcare-brief">大家在等候线外。只在图上点出问题，发现一处就能报一处。</div>
    <div className="jcare-ground" role="group" aria-label="上排是跑道，下排是器材架">
      {board.map((item,i)=><button type="button" key={i} aria-pressed={seen.includes(i)} disabled={done} onClick={()=>inspect(i)}
        aria-label={fieldNames[i]+'，'+fieldObjects[item].what+(seen.includes(i)?'，已标记':'')}>
        <FieldIcon item={item}/><span>{fieldNames[i]}</span>
        {seen.includes(i)&&<b aria-hidden className="jcare-on">{seen.indexOf(i)+1}</b>}
      </button>)}
    </div>
    <div className="jcare-wait">
      <svg viewBox="0 0 94 57" aria-hidden>{[0,1,2].map(i=><g key={i} transform={'translate('+(18+29*i)+' 36) scale(.62)'}><Animal kind={i}/></g>)}</svg>
      等候线外
    </div>
    <div className="jcare-row">
      <button type="button" className="jcare-primary" disabled={done} onClick={warn}><Megaphone aria-hidden size={18}/>练习报告 · 已标 {seen.length} 处</button>
    </div>
    <Note done={done}>{done?'老师，'+findings.join('，')+'。我们在等候线外，等您确认哪里可以活动。':
      said?(seen.length?'老师，'+findings.join('，')+'。我们在等候线外。':'老师还不知道去哪里看。')+message:
        (message||'顺着跑道看地面和路线，再看架子上的球和圈。')+(!misses.length?'标好了，试着报出地点和问题。':'')}</Note>
  </>
}
function Field(){return <Station title="圈出操场上的隐患" swap="换块场地" versions={grounds.length} Board={FieldBoard}/>}

export const activities={
  'labor-schoolbag':Bag,
  'labor-wipe':Wipe,
  'labor-sort':Sort,
  'labor-clean-hands':Hands,
  'labor-portions':Portions,
  'medicine-variety':Variety,
  'medicine-tooth':Tooth,
  'sports-action':Action,
  'sports-path':Teams,
  'sports-safe':Field,
}
