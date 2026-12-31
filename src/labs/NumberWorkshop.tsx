import {useState, type ComponentType, type ReactNode} from 'react'
import {Check, ChevronLeft, ChevronRight, Shuffle, Undo2} from 'lucide-react'
import './numberWorkshop.css'

const range = (n:number) => Array.from({length:n}, (_,i)=>i)
const signed = (n:number) => String(n).replace('-', '−')
type Round = {index:number}

function Workshop({title, count, Task}:{title:string,count:number,Task:ComponentType<Round>}) {
  const [index,select] = useState(0)
  return <div className="nw-lab">
    <div className="nw-heading">
      <strong>{title}</strong>
      <button className="nw-next" type="button" onClick={()=>select(i=>(i+1)%count)}>
        <Shuffle size={16} aria-hidden="true"/> 换一组 <span>{index+1}/{count}</span>
      </button>
    </div>
    <Task index={index} key={index}/>
  </div>
}

function Status({solved,children}:{solved:boolean,children:ReactNode}) {
  return <div className="nw-note" role="status" aria-atomic="true" data-solved={solved}>
    {solved&&<Check aria-hidden="true" size={19}/>}<div>{children}</div>
  </div>
}

function Stepper({label,amount,min,max,update,unit=''}:{
  label:string,amount:number,min:number,max:number,unit?:string,update:(n:number)=>void
}) {
  return <div className="nw-step" role="group" aria-label={label}>
    <span>{label}</span>
    <button type="button" aria-label={label+'减少 1'+unit} disabled={amount<=min} onClick={()=>update(amount-1)}>−</button>
    <b>{amount}{unit}</b>
    <button type="button" aria-label={label+'增加 1'+unit} disabled={amount>=max} onClick={()=>update(amount+1)}>＋</button>
  </div>
}

function Stick({loose=false}:{loose?:boolean}) {
  return <svg viewBox="0 0 15 60" aria-hidden="true" className="nw-stick">
    <rect x="2" y="1" width="11" height="58" rx="5" fill={loose?'#ffc166':'#6f9aec'} stroke={loose?'#b76112':'#345bba'} strokeWidth="1.5"/>
    <path d="M5 8v40" stroke="#fff" opacity=".62" strokeLinecap="round" strokeWidth="2"/>
  </svg>
}

const subtractions = [[13,8],[15,7],[12,9],[16,8]]
function BorrowTask({index}:Round) {
  const [total,take] = subtractions[index]
  const [open,unpack] = useState(false)
  const [taken,choose] = useState<number[]>([])
  const left = 10-taken.length, extra = total-10
  const solved = taken.length===take
  return <>
    <p>有 {total} 根小棒，要拿走 {take} 根。先拆开一捆，只从这捆里拿。</p>
    <div className="nw-trays">
      <div className="nw-ten">
        <b>{open?'捆里还剩 '+left+' 根':'一捆 10 根'}</b>
        {open?<div className="nw-sticks">{range(10).map(i=>{
          const out=taken.includes(i)
          return <button type="button" key={i} aria-pressed={out}
            aria-label={(out?'放回':'拿走')+'第 '+(i+1)+' 根小棒'}
            onClick={()=>choose(out?taken.filter(k=>k!==i):[...taken,i])}>
            <Stick/>{out&&<span>×</span>}
          </button>
        })}</div>:<button type="button" className="nw-bundle" onClick={()=>unpack(true)}>
          <span>{range(10).map(i=><Stick key={i}/>)}</span><strong>解开这捆</strong>
        </button>}
      </div>
      <div className="nw-loose"><b>散着的 {extra} 根</b>
        <div>{range(extra).map(i=><Stick loose key={i}/>)}</div>
      </div>
    </div>
    <Status solved={solved}>
      {!open?'橙色小棒不够拿。点蓝色的一捆，把它拆成十根。'
        :solved?<>10−{take}＝{left}，再和散棒合起来。<b>{left}＋{extra}＝{total-take} 根</b>，加回拿走的 {take} 根正好是 {total} 根。</>
        :taken.length>take?'拿走了 '+taken.length+' 根，多拿了 '+(taken.length-take)+' 根。点有叉号的位置放回去。'
        :<>已经拿走 <b>{taken.length}</b> 根，还要拿 {take-taken.length} 根。点蓝棒拿走，点叉号放回。</>}
    </Status>
  </>
}

function Borrow(){
  return <Workshop title="拆十根，算减法" count={subtractions.length} Task={BorrowTask}/>
}

function Cookie() {
  return <svg className="nw-cookie" viewBox="0 0 36 36" aria-hidden="true">
    <circle cx="18" cy="19" r="15" fill="#a8632b"/>
    <circle cx="18" cy="17" r="15" fill="#ffc878" stroke="#ab6324" strokeWidth="1.4"/>
    <path d="M6 15Q8 7 16 6" stroke="#ffe7ad" fill="none" strokeWidth="2.7" strokeLinecap="round"/>
    <g fill="#874528"><circle cx="12" cy="14" r="2"/><circle cx="21" cy="9" r="2.2"/>
      <circle cx="24" cy="20" r="2.6"/><circle cx="14" cy="24" r="2.2"/></g>
    <path d="M8 20l1 1M18 17l1 1M21 26h1" stroke="#c57c30" strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
}

const divisions = [[12,3],[10,2],[12,4],[15,5]]
function DivisionTask({index}:Round) {
  const [total,n]=divisions[index]
  const [mode,switchTo]=useState(0)
  const [rounds,setRounds]=useState([0,0])
  const q=total/n, step=rounds[mode], done=step===q
  const plates=mode?q:n, per=mode?n:q
  const remaining=total-n*step
  function move(by:number) {setRounds(rounds.map((v,i)=>mode===i?v+by:v))}
  return <>
    <p>同样是 {total}÷{n}，把 {n} 当作盘数，再当作每盘的块数。两种都分一分。</p>
    <div className="nw-actions" role="group" aria-label="饼干的分法">
      {['平分到 '+n+' 盘','每盘放 '+n+' 块'].map((text,i)=>
        <button type="button" key={i} aria-pressed={mode===i} onClick={()=>switchTo(i)}>
          {rounds[i]===q&&<Check size={16} aria-hidden="true"/>}{text}
        </button>)}
    </div>
    <div className="nw-kitchen">
      <div className="nw-stock">
        <b>待分 {remaining} 块</b><div aria-hidden="true">{range(total).map(i=><span key={i}>{i<remaining&&<Cookie/>}</span>)}</div>
      </div>
      <div className="nw-plates">{range(plates).map(i=>{
        const count=mode?(i<step?n:0):step
        return <div key={i} className="nw-plate" role="img" data-full={count===per} aria-label={'第 '+(i+1)+' 盘装了 '+count+' 块'}>
          {range(count).map(j=><Cookie key={j}/>)}
        </div>
      })}</div>
    </div>
    <div className="nw-actions">
      <button type="button" className="nw-primary" onClick={()=>done?switchTo(1-mode):move(1)}>
        {done?'换个分法看':mode?'装满一盘':'每盘添一块'}
      </button>
      <button type="button" disabled={!step} onClick={()=>move(-1)}><Undo2 size={16} aria-hidden="true"/>撤一步</button>
    </div>
    <Status solved={done}>
      {done?<>分完了。<b>{total}÷{n}＝{q}</b>，{mode?'装满 '+q+' 盘。':'每盘有 '+q+' 块。'}
        {rounds[1-mode]===q?'两个商相同，一个数盘，一个数块。用 '+plates+' 盘 × 每盘 '+per+' 块验算，正好 '+total+' 块。':'试试另一种分法，看商的单位变不变。'}</>
        :mode?'每次从架上取 '+n+' 块装满一盘。已经装满 '+step+' 盘。'
        :'轮流给每盘各添一块。这 '+n+' 盘现在每盘有 '+step+' 块。'}
    </Status>
  </>
}

function Division() {
  return <Workshop title="饼干可以怎样分" count={divisions.length} Task={DivisionTask}/>
}

function Bus({capacity,seated}:{capacity:number,seated:number}) {
  return <svg viewBox="0 0 160 86" aria-hidden="true">
    <ellipse cx="80" cy="75" rx="74" ry="5" fill="#d8e3f8"/>
    <path d="M10 59V21Q10 9 23 9H124Q140 9 144 24L152 47V61H10Z" fill="#ffcb62" stroke="#b36419" strokeWidth="2"/>
    <path d="M128 19h9l9 24h-18Z" fill="#e9f9ff" stroke="#ae6b27" strokeWidth="1.5"/>
    <path d="M12 52H150V61H12Z" fill="#ef9146"/>
    {range(capacity).map(i=><g key={i} transform={'translate('+(17+i*108/capacity)+' 18)'}>
      <rect width={108/capacity-3} height="26" rx="5" fill="#f4fcff" stroke="#a26624" strokeWidth="1.6"/>
      {i<seated?<g transform={'translate('+(54/capacity-1.5)+' 13)'}>
        <path d="M-7 12Q-6 1 0 1Q6 1 7 12Z" fill="#436bcd"/>
        <circle cy="-1" r="7" fill="#f7bc88"/><path d="M-7-1Q-8-10 0-9Q8-9 7-3L2-6Q0-3-7-1" fill="#5e4137"/>
        <path d="M-3 0h.2M3 0h.2" stroke="#3e3844" strokeLinecap="round" strokeWidth="1.8"/>
      </g>:<path d={'M'+(54/capacity-6)+' 18h9'} stroke="#8ba2c2" strokeWidth="2.2" strokeLinecap="round"/>}
    </g>)}
    <path d="M145 54h5" stroke="#fff8dd" strokeWidth="5" strokeLinecap="round"/>
    {[38,120].map(cx=><g key={cx}><circle cx={cx} cy="63" r="12" fill="#364b68"/><circle cx={cx} cy="63" r="6" fill="#c7d8ed"/></g>)}
  </svg>
}

const guests=[17,12,19,14]
function BusTask({index}:Round) {
  const total=guests[index]
  const [capacity,seat]=useState(4)
  const [buses,park]=useState(2)
  const full=Math.floor(total/capacity), left=total%capacity
  const minimum=Math.ceil(total/capacity), waiting=Math.max(0,total-capacity*buses)
  return <>
    <p>{total} 位乘客都要出发。试着增减车辆，找出刚好能接走所有人的最少车数。</p>
    <div className="nw-actions" role="group" aria-label="每车乘客座位数">
      {[3,4,5].map(n=><button type="button" key={n} aria-pressed={capacity===n}
        onClick={()=>{seat(n);park(Math.min(buses,Math.ceil(total/n)+1))}}>{n} 人座</button>)}
    </div>
    <div className="nw-station">
      <div className="nw-queue"><b>{waiting?'等车 '+waiting+' 人':'全员上车'}</b>
        {waiting?<div aria-hidden="true">{range(waiting).map(i=><i key={i}/>)}</div>:<span>空座 {capacity*buses-total} 个</span>}
      </div>
      <div className="nw-buses">{range(buses).map(i=>{
        const seated=Math.max(0,Math.min(capacity,total-i*capacity))
        return <div key={i}><Bus capacity={capacity} seated={seated}/><span>{seated} / {capacity} 人</span></div>
      })}</div>
    </div>
    <Stepper label="车辆" amount={buses} unit="辆" min={1} max={minimum+1} update={park}/>
    <Status solved={buses===minimum}>
      {waiting?'这 '+buses+' 辆能坐 '+capacity*buses+' 人。站台上还剩 '+waiting+' 人，能把他们都接走吗？'
        :buses>minimum?'看看最后一辆车。让空车开走，其他人还能坐得下吗？'
        :<>{left?<>{full} 辆坐满还有 {left} 人，需要再来 1 辆。</>:<>{full} 辆恰好坐满，没人留下。</>}<b>最少 {minimum} 辆</b>。换个座位数再试。</>}
    </Status>
  </>
}

function Remainder(){
  return <Workshop title="调小巴，接走所有人" count={guests.length} Task={BusTask}/>
}

// Minutes are kept as a single running value so both hands move continuously across 12.
const clocks=[[7*60,7*60+22],[8*60+55,9*60+7],[11*60+45,12*60+3],[3*60+10,2*60+55]]
const timeLabel=(t:number)=>(Math.floor(t/60)%12||12)+' 时 '+String(t%60).padStart(2,'0')+' 分'
function ClockTask({index}:Round) {
  const [start,target]=clocks[index]
  const [time,dial]=useState(start)
  const [show,reveal]=useState(false)
  const elapsed=time-start
  const minute=time%60, solved=time===target
  return <>
    <p>把钟从 {timeLabel(start)} 拨到 <b>{timeLabel(target)}</b>。长针走一小格，短针也会跟着动。</p>
    <div className="nw-time">
      <svg viewBox="0 0 260 260" className="nw-dial" role="img" aria-label={'钟面，分针走过 '+Math.floor(minute/5)+' 大格和 '+(minute%5)+' 小格，时针最近经过 '+(Math.floor(time/60)%12||12)}>
        <circle cx="130" cy="133" r="123" fill="#c2d6f4"/>
        <circle cx="130" cy="129" r="122" fill="#fff" stroke="#345f9b" strokeWidth="5"/>
        <circle cx="130" cy="129" r="66" fill="#f2f7fe"/>
        {range(60).map(i=><path key={i} d={i%5?'M130 18v5':'M130 16v11'} transform={'rotate('+6*i+' 130 129)'} stroke={i%5?'#99aec9':'#304f7f'} strokeWidth={i%5?1.6:3.2} strokeLinecap="round"/>)}
        {range(12).map(i=><text key={i} x={130+85*Math.sin(i*Math.PI/6)} y={136-85*Math.cos(i*Math.PI/6)} textAnchor="middle" fontSize="21" fontWeight="650" fill="#233f73">{i||12}</text>)}
        <path className="nw-hand" d="M130 139V69" stroke="#204779" strokeWidth="9" strokeLinecap="round" style={{transform:'rotate('+time*.5+'deg)'}}/>
        <path className="nw-hand" d="M130 145V31" stroke="#cc5a16" strokeWidth="5" strokeLinecap="round" style={{transform:'rotate('+time*6+'deg)'}}/>
        <circle cx="130" cy="129" r="7" fill="#ffce63" stroke="#954313" strokeWidth="2.5"/>
      </svg>
      <div className="nw-time-info">
        <span>长针从 12 走过</span>
        <b>{Math.floor(minute/5)} 大格 ＋ {minute%5} 小格</b>
        <button type="button" aria-pressed={show} onClick={()=>reveal(!show)}>{show?timeLabel(time):'看数字钟'}</button>
      </div>
    </div>
    <div className="nw-actions nw-ticks">
      {[-5,-1,1,5].map(by=><button key={by} type="button" disabled={Math.abs(elapsed+by)>60} onClick={()=>dial(time+by)}>
        {by>0?'＋':'−'}{Math.abs(by)} 分
      </button>)}
    </div>
    <Status solved={solved}>
      {solved?<><b>{timeLabel(time)}</b>。分针从 12 走了 {Math.floor(minute/5)} 大格和 {minute%5} 小格，共 {minute} 分。短针{minute>=50?'快到 '+((Math.floor(time/60)+1)%12||12):'已经过了 '+(Math.floor(time/60)%12||12)}。</>
        :Math.abs(target-time)>=5?(target>time?'还没到，往前拨。':'已经过了，往回拨。')+'用 5 分走一大格，经过 12 时留意短针。'
        :target>time?'还差不到一大格。用 ＋1 分慢慢对齐。':'多走了几小格，试试 −1 分。'}
    </Status>
  </>
}

function Minutes(){
  return <Workshop title="拨一拨，读出几时几分" count={clocks.length} Task={ClockTask}/>
}

const pencils=[[5,3],[4,5],[7,2],[6,4]]
function RulerTask({index}:Round) {
  const [length,initial]=pencils[index]
  const [start,place]=useState(initial)
  const [count,measure]=useState(0)
  const x=(mark:number)=>26+(mark-2)*36
  const end=start+length
  const tip=x(end), solved=count===length
  function move(delta:number) {
    const next=start+delta
    place(next)
    measure(Math.min(count,12-next))
  }
  return <>
    <p>尺的零刻度坏了。让蓝线从笔尾出发，每次量一段，直到它刚好碰到笔尖。</p>
    <div className="nw-ruler">
      <svg viewBox="0 0 412 190" role="img" aria-label={'笔尾在 '+start+' 厘米，笔尖在 '+end+' 厘米。蓝线量了 '+count+' 厘米'}>
        <path d="M4 90L14 76L3 63L12 57H400Q408 57 408 65V123Q408 130 400 130H12L3 117L14 103Z" fill="#ffdf99" stroke="#b78431" strokeWidth="2"/>
        <path d="M13 119H406V127H13Z" fill="#f3c570"/>
        {range(101).map(i=><path key={i} d={'M'+(26+i*3.6)+' 58v'+(i%10===0?22:i%5===0?15:8)} stroke="#735024" strokeWidth={i%10===0?2:1}/>)}
        {range(11).map(i=><text key={i} x={x(i+2)} y="109" fill="#67441f" textAnchor="middle" fontSize="21" fontWeight="650">{i+2}</text>)}
        <g transform={'translate('+x(start)+' 13)'}>
          <rect width={length*36-31} height="29" rx="6" fill="#e08082"/>
          <rect x="18" width={length*36-49} height="29" fill="#25a583"/>
          <rect x="18" y="7" width={length*36-49} height="12" fill="#85dabe"/>
          <rect x="16" width="13" height="29" fill="#95a9c7"/>
          <path d={'M'+(length*36-31)+' 0l31 14.5-31 14.5z'} fill="#e6bd84"/>
          <path d={'M'+(length*36-12)+' 9l12 5.5-12 5.5z'} fill="#333f55"/>
        </g>
        {[x(start),tip].map(v=><path key={v} d={'M'+v+' 31V164'} stroke="#994723" strokeDasharray="4 4" strokeWidth="2.5"/>)}
        <g fill="none" stroke="#315bd3" strokeWidth="4" strokeLinecap="round">
          {range(count).map(i=><path key={i} d={'M'+x(start+i)+' 164q18 -30 36 0'}/>)}
        </g>
        {range(count+1).map(i=><circle key={i} cx={x(start+i)} cy="164" r="5" fill="#264bab"/>)}
      </svg>
      <div className="nw-actions">
        <button type="button" disabled={start<=2} aria-label="向左移笔一厘米" onClick={()=>move(-1)}><ChevronLeft size={20}/></button>
        <span>笔尾 {start}，笔尖 {end}</span>
        <button type="button" disabled={end>=12} aria-label="向右移笔一厘米" onClick={()=>move(1)}><ChevronRight size={20}/></button>
      </div>
    </div>
    <Stepper label="蓝线" amount={count} min={0} max={12-start} update={measure} unit="厘米"/>
    <Status solved={solved}>
      {solved?<><b>{end}−{start}＝{length} 厘米。</b>点箭头平移彩笔，看看两端读数和长度分别怎么变。</>
        :count>length?'蓝线越过了笔尖。退回几段，让最后一个蓝点落在笔尖下面。'
        :count?'每一小拱跨过 1 厘米。蓝线走到了刻度 '+(start+count)+'，还未到笔尖。'
        :'笔尾是起点，还没走出一段。点加号，跨过第一个 1 厘米。'}
    </Status>
  </>
}

function Length(){
  return <Workshop title="用断尺量彩笔" count={pencils.length} Task={RulerTask}/>
}

const patios=[12,16,24]
function PatioTask({index}:Round){
  const target=patios[index]
  const [width,widen]=useState(4)
  const [height,raise]=useState(2)
  const [plans,save]=useState<number[]>([])
  const area=width*height, short=Math.min(width,height)
  const good=area===target
  const known=plans.includes(short)
  const solved=plans.length===2
  const x=180-20*width, y=125-20*height
  return <>
    <p>用 {target} 块 1 平方米的砖铺满长方形小院。找出两种铺法，把小院转个方向算同一种。</p>
    <div className="nw-yard">
      <svg viewBox="0 0 360 258" role="img" aria-label={'地面长方形有 '+height+' 行，每行 '+width+' 块，共 '+area+' 平方米'}>
        {range(9).map(i=><path key={i} d={'M'+(20+i*40)+' 25v200'} stroke="#c1decf" strokeDasharray="3 4"/>)}
        {range(6).map(i=><path key={i} d={'M20 '+(25+i*40)+'h320'} stroke="#c1decf" strokeDasharray="3 4"/>)}
        <rect x={x-3} y={y-3} width={width*40+6} height={height*40+6} rx="5" fill="#407762"/>
        {range(area).map(i=>{
          const col=i%width,row=Math.floor(i/width)
          return <g key={i} transform={'translate('+(x+40*col)+' '+(y+40*row)+')'}>
            <rect x="1" y="1" width="38" height="38" rx="3" fill={(col+row)%2?'#ffdc97':'#ffedbf'}/>
            <path d="M5 24V5H28" stroke="#fffaf0" strokeWidth="2.5" fill="none"/>
            <path d="M20 12l8 8-8 8-8-8Z" fill="none" stroke="#d9a358" strokeWidth="1.2"/>
          </g>
        })}
        <path d={'M'+x+' '+(y+height*40+9)+'v4h'+40*width+'v-4'} fill="none" stroke="#245644" strokeWidth="2"/>
        <text x="180" y={y+height*40+29} fontSize="15" textAnchor="middle" fill="#245644">{width} 米</text>
      </svg>
      <b>{width} × {height} ＝ {area} 平方米</b>
    </div>
    <div className="nw-step-row">
      <Stepper label="每行" unit="块" amount={width} min={1} max={8} update={widen}/>
      <Stepper label="行数" unit="行" amount={height} min={1} max={5} update={raise}/>
    </div>
    <div className="nw-actions">
      <button type="button" className="nw-primary" disabled={!good||known} onClick={()=>save([...plans,short])}>收下铺法 {plans.length}/2</button>
      {plans.map(k=><b className="nw-chip" key={k}>{target/k} × {k}</b>)}
    </div>
    <Status solved={solved}>
      {solved?<>两种铺法面积都是 <b>{target} 平方米</b>，周长却分别是 {plans.map(k=>2*(k+target/k)).join(' 米和 ')} 米。砖一样多，围一圈的长度可以不同。</>
        :good?known?'转个方向仍是原来的铺法。改变每行的块数，也试着改变行数。':'砖刚好用完。点“收下铺法”留住这一种，再试另一种。'
        :area>target?'这块地还缺 '+(area-target)+' 块砖。试着把每行缩短，或少铺一行。'
        :'手里还有 '+(target-area)+' 块砖。加一行需要 '+width+' 块，给每行加一块需要 '+height+' 块。'}
    </Status>
  </>
}

function Area(){
  return <Workshop title="用同一批砖铺两座小院" count={patios.length} Task={PatioTask}/>
}

function HundredGrid({value,tenths}:{value:number,tenths?:boolean}) {
  return <div className="nw-hundred">
    <b>{(value/100).toFixed(tenths?1:2)}</b>
    <svg viewBox="0 0 202 202" role="img" aria-label={tenths?'十等份里涂了 '+value/10+' 份':'一百格中涂了 '+value+' 格'}>
      <rect x="1" y="1" width="200" height="200" fill="white"/>
      <rect x="1" y="1" width="200" height={Math.floor(value/10)*20} fill={tenths?'#72b4ee':'#53c8aa'}/>
      <rect x="1" y={1+Math.floor(value/10)*20} width={value%10*20} height="20" fill="#53c8aa"/>
      {range(11).map(i=><g key={i}>
        <path d={'M1 '+(i*20+1)+'h200'} stroke="#3b5278" strokeWidth="1.8"/>
        <path d={'M'+(i*20+1)+' 1v200'} stroke="#3b5278" strokeWidth={tenths&&i!==0&&i!==10?0:1.6}/>
      </g>)}
    </svg>
    <span>{tenths?value/10+' 个十分之一':value+' 个百分之一'}</span>
  </div>
}

const comparisons=[[60,58],[80,75],[40,54],[90,69]]
function DecimalTask({index}:Round){
  const [target,from]=comparisons[index]
  const [value,paint]=useState(from)
  const difference=value-target
  const left=(target/100).toFixed(1),right=(value/100).toFixed(2)
  return <>
    <p>两张方纸一样大。给右边添格或擦格，让涂色和左边一样多。每整行是 10 格。</p>
    <div className="nw-grids">
      <HundredGrid value={target} tenths/>
      <strong aria-label={difference>0?'左边小':difference?'左边大':'一样大'}>{difference>0?'＜':difference<0?'＞':'＝'}</strong>
      <HundredGrid value={value}/>
    </div>
    <div className="nw-actions nw-ticks">
      {[-10,-1,1,10].map(by=><button type="button" key={by} disabled={value+by<0||value+by>100}
        onClick={()=>paint(value+by)} aria-label={(by>0?'添':'擦')+Math.abs(by)+'格'}>
        {by>0?'＋':'−'}{Math.abs(by)} 格
      </button>)}
    </div>
    <Status solved={!difference}>
      {!difference?<><b>{left}＝{right}</b>。左边的 {target/10} 条横带每条分成 10 格，就是右边的 {value} 格。末尾补 0，涂色量没变。</>
        :<>左边相当于 {target} 小格，右边{difference>0?'多了':'少了'} {Math.abs(difference)} 格。<b>{left}{difference>0?'＜':'＞'}{right}</b>。</>}
    </Status>
  </>
}

function Decimal(){
  return <Workshop title="把十分格和百分格涂得一样多" count={comparisons.length} Task={DecimalTask}/>
}

const mirrorPatterns=[
  ['0110','1111','1001'],
  ['1000','1100','0111'],
  ['0010','1011','0101'],
  ['1001','0110','0100'],
]
function MirrorTask({index}:Round) {
  const pattern=mirrorPatterns[index].join('')
  const [marked,toggle]=useState<number[]>([])
  const [check,compare]=useState(false)
  const mirror=(cell:number)=>(2-Math.floor(cell/4))*4+cell%4
  const required=(cell:number)=>pattern[mirror(cell)]==='1'
  const extra=marked.filter(i=>!required(i)).length
  const missing=range(12).filter(i=>required(i)&&!marked.includes(i)).length
  const solved=!extra&&!missing
  const error=range(12).find(i=>required(i)!==marked.includes(i))??0
  return <>
    <p>沿横线对折时，让上下图案重合。点下半张纸给方格上色，再点一次可擦掉。</p>
    <div className="nw-mirror">
      <div className="nw-pixels" role="img" aria-label={'上半张纸从上往下。'+mirrorPatterns[index].map(row=>'涂色列为 '+range(4).filter(i=>row[i]==='1').map(i=>i+1).join('、')).join('。')}>
        {range(12).map(i=><span key={i} data-filled={pattern[i]==='1'}/>)}
      </div>
      <div className="nw-fold">折痕</div>
      <div className="nw-pixels" role="group" aria-label="下半张纸">
        {range(12).map(i=>{
          const active=marked.includes(i), mismatch=check&&active!==required(i)
          return <button key={i} type="button" aria-pressed={active} data-filled={active} data-error={mismatch}
            aria-label={'折痕下第 '+(Math.floor(i/4)+1)+' 行第 '+(i%4+1)+' 列'+(mismatch?active?'，多涂':'，漏涂':'')}
            onClick={()=>{toggle(active?marked.filter(k=>k!==i):[...marked,i]);compare(false)}}>
            {mismatch?(active?'×':'＋'):''}
          </button>
        })}
      </div>
    </div>
    <div className="nw-actions">
      <button type="button" aria-pressed={check} disabled={solved} onClick={()=>compare(!check)}>{solved?'正好重合':check?'收起标记':'对折检查'}</button>
      <span>下方已涂 {marked.length} 格</span>
    </div>
    <Status solved={solved}>
      {solved?'上下两半对上了。每一对涂色格都在同一列，离折痕一样远。'
        :check?'折痕下第 '+(1+Math.floor(error/4))+' 行第 '+(error%4+1)+' 列，'+(required(error)?'还要涂一格。':'多涂了一格。')+'加号要补，叉号要擦。'
        :'从紧挨折痕的一行开始。同一列向上数几格，下面也数几格。'}
    </Status>
  </>
}

function Symmetry(){
  return <Workshop title="给花纹补上另一半" count={mirrorPatterns.length} Task={MirrorTask}/>
}

const boards=[[6,4],[5,3],[7,3],[6,2]]
function BoardTask({index}:Round){
  const [base,height]=boards[index]
  const [lean,tilt]=useState(2)
  const [offset,slide]=useState(0)
  const done=offset===base
  const left=182-15*(base+lean), right=left+30*base, cut=left+30*lean, top=188-30*height
  const lift=Math.round(42*Math.sin(offset*Math.PI/base))
  return <>
    <p>每格边长 1 厘米。沿虚线剪下左角，向右平移，试着补成长方形。再改一改斜度，观察面积。</p>
    <div className="nw-board">
      <svg viewBox="0 0 364 233" role="img" aria-label={'底 '+base+' 厘米，高 '+height+' 厘米。上边向右错开 '+lean+' 格，左角右移 '+offset+' 格'}>
        <path d={'M'+left+' 188L'+cut+' '+top+'h'+base*30+'l-'+lean*30+' '+height*30+'Z'} fill="#e3edff" stroke="#9cb4dd" strokeWidth="2" strokeDasharray="4 4"/>
        <path d={'M'+cut+' '+top+'H'+(right+30*lean)+'L'+right+' 188H'+cut+'Z'} fill="#9ddacc" stroke="#237a69" strokeWidth="2"/>
        <path d={'M'+cut+' '+top+'H'+(right+30*lean)+'V188H'+cut+'Z'} fill="none" stroke="#395c96" strokeWidth="2" strokeDasharray="6 4"/>
        {range(base+lean+1).map(i=><path key={i} d={'M'+(left+i*30)+' '+top+'V188'} stroke="#426c86" opacity=".35"/>)}
        {range(height+1).map(i=><path key={i} d={'M'+left+' '+(top+30*i)+'H'+(right+30*lean)} stroke="#426c86" opacity=".35"/>)}
        <path className="nw-piece" d={'M'+left+' 188H'+cut+'V'+top+'Z'} fill="#ffc264" fillOpacity=".9" stroke="#af591e" strokeWidth="2"
          style={{transform:'translate('+offset*30+'px, -'+lift+'px)'}}/>
        <path d={'M'+cut+' '+top+'V188h13v-13h-13'} fill="none" stroke="#1a406a" strokeWidth="2"/>
        <path d={'M'+cut+' '+top+'V188'} stroke="white" strokeWidth="2" strokeDasharray="4 5"/>
        <path d={'M'+(done?cut:left)+' 196v6h'+base*30+'v-6'} stroke="#284977" strokeWidth="2" fill="none"/>
        <g fontSize="17" textAnchor="middle" fontWeight="600" fill="#183b6b">
          <text x={(done?cut:left)+base*15} y="224">底 {base}</text>
          <text x={cut+22} y={top+height*15+5}>高 {height}</text>
        </g>
      </svg>
    </div>
    <div className="nw-step-row">
      <Stepper label="上边错开" unit="格" amount={lean} min={1} max={3} update={tilt}/>
      <Stepper label="左角右移" unit="格" amount={offset} min={0} max={base} update={slide}/>
    </div>
    <Status solved={done}>
      {done?<>拼成了长方形。面积是 <b>{base} × {height} ＝ {base*height} 平方厘米</b>。让上边再错开几格，斜边会变，底和高仍一样长。</>
        :offset?'左角已移了 '+offset+' 格。让它的斜边和右边的斜边贴合，再看两条竖边相距几格。'
        :'直角符号指着底边上的垂线。先点“左角右移”的加号，让三角片离开原位。'}
    </Status>
  </>
}

function Parallelogram(){
  return <Workshop title="移动三角片补成长方形" count={boards.length} Task={BoardTask}/>
}

const scales=[[2,5,3],[3,4,2],[2,7,4],[3,3,1]]
function BalanceTask({index}:Round) {
  const [boxes,each,plus]=scales[index]
  const total=boxes*each+plus
  const [left,takeLeft]=useState(0)
  const [right,takeRight]=useState(0)
  const [split,share]=useState(false)
  const level=left===right
  const ready=level&&left===plus
  const tilt=split?0:Math.sign(right-left)*17
  const current=split?1:boxes, grams=split?each:total-right
  const formula=current+' 个盒子'+(plus>left?' ＋ '+(plus-left)+' 克':'')+(level?' ＝ ':tilt>0?' ＞ ':' ＜ ')+grams+' 克'
  return <>
    <p>左盘有 {boxes} 个同样重的盒子和 {plus} 克砝码。让左盘只剩盒子，右盘也取些砝码，使两盘平衡，再平分。</p>
    <div className="nw-scale">
      <svg viewBox="0 0 380 211" role="img" aria-label={formula}>
        <path d="M171 189L184 89Q190 80 196 89L209 189Z" fill="#93aecf" stroke="#4e6a96" strokeWidth="2"/>
        <rect x="139" y="185" width="102" height="15" rx="7" fill="#475e89"/>
        <path d={'M90 '+(114+tilt)+'L290 '+(114-tilt)} stroke="#294c7e" strokeWidth="9" strokeLinecap="round"/>
        <circle cx="190" cy="114" r="10" fill="#ffca65" stroke="#294c7e" strokeWidth="3"/>
        {[90,290].map((x,i)=><g key={x} className="nw-pan" style={{transform:'translate('+x+'px,'+(100+(i?-tilt:tilt))+'px)'}}>
          <path d="M-81 0H81L63 15H-63Z" fill="#7f9ee6" stroke="#254d91" strokeWidth="2"/>
          {i?<g>
            <rect x="-18" y="-61" width="36" height="18" rx="8" fill="#c78024"/>
            <path d="M-36-50H36L48-1H-48Z" fill="#ffd071" stroke="#a8631e" strokeWidth="2"/>
            <text textAnchor="middle" y="-16" fontSize="21" fontWeight="650" fill="#75441e">{grams} 克</text>
          </g>:<>
            {range(current).map(j=><g key={j} transform={'translate('+((j-current/2)*39-(plus>left?17:0))+' -45)'}>
              <rect x="2" y="3" width="35" height="40" rx="5" fill="#ade4d3" stroke="#1b7763" strokeWidth="2"/>
              <rect width="39" height="10" rx="3" fill="#54bca2" stroke="#1b7763" strokeWidth="1.7"/>
              <text x="19.5" y="33" textAnchor="middle" fontWeight="650" fontSize="21" fill="#145949">?</text>
            </g>)}
            {range(plus-left).map(j=><rect key={j} x="46" y={-10*(j+1)} width="27" height="9" rx="3" fill="#ffca65" stroke="#ae651e"/>)}
          </>}
        </g>)}
      </svg>
      <b>{formula}</b>
    </div>
    <div className="nw-step-row">
      <Stepper label="左盘取下" unit="克" amount={left} min={0} max={plus} update={n=>{takeLeft(n);share(false)}}/>
      <Stepper label="右盘取下" unit="克" amount={right} min={0} max={plus+2} update={n=>{takeRight(n);share(false)}}/>
    </div>
    <div className="nw-actions">
      <button type="button" className="nw-primary" disabled={!ready} onClick={()=>share(!split)}>
        {split?'合起来检验':'两边都分成 '+boxes+' 份'}
      </button>
    </div>
    <Status solved={split}>
      {split?<><b>{total-plus}÷{boxes}＝{each} 克</b>。把 {boxes} 个盒子和原来的砝码放回左盘，{boxes} × {each} ＋ {plus} ＝ {total} 克。</>
        :ready?'两边各取下 '+plus+' 克，天平还是平的。把两边都平均分，一个盒子对应几克？'
        :!level?(tilt>0?'右':'左')+'盘取下的更多，升得更高。让两边取下的克数相同。'
        :'天平保持平衡。左盘还多着 '+(plus-left)+' 克砝码，试着把它们取下。'}
    </Status>
  </>
}

function Balance(){
  return <Workshop title="在天平上称出一盒有多重" count={scales.length} Task={BalanceTask}/>
}

const recipes=[[2,3,10],[1,2,12],[3,2,15],[3,1,12]]
function JuiceTask({index}:Round) {
  const [a,b,total]=recipes[index]
  const [juice,mix]=useState(Math.floor(total/2))
  const water=total-juice, portions=a+b, size=total/portions
  const match=juice===a*size
  return <>
    <p>配方是橙汁和水 {a}∶{b}。用一样大的量杯量出共 {total} 杯，交换两种材料，配出原来的浓度。</p>
    <div className="nw-juice" role="img" aria-label={'材料分成 '+portions+' 份，每份 '+size+' 杯。现在有橙汁 '+juice+' 杯，水 '+water+' 杯'}>
      {range(portions).map(i=><div key={i} className="nw-portion">
        <b>{i<a?'橙汁':'水'}</b>
        <div>{range(size).map(j=>{
          const orange=i*size+j<juice
          return <svg key={j} viewBox="0 0 50 49" aria-hidden="true">
            <path d="M5 5H45L40 40Q40 45 35 45H15Q10 45 10 40Z" fill="white" stroke="#637c98" strokeWidth="2"/>
            <path d="M8 13Q17 9 25 13T42 13L38 40Q38 43 35 43H15Q12 43 12 40Z" fill={orange?'#ffba4e':'#9ddbfb'}/>
            <path d="M7 7H43M12 18h6M13 24h4" stroke="#47617c" strokeWidth="1.7" strokeLinecap="round"/>
            <text x="26" y="36" textAnchor="middle" fontWeight="600" fontSize="16" fill={orange?'#783a12':'#15457c'}>{orange?'橙':'水'}</text>
          </svg>
        })}</div>
      </div>)}
    </div>
    <div className="nw-actions">
      <span className="nw-chip">橙汁 {juice} 杯</span>
      <b>∶</b>
      <span className="nw-chip">水 {water} 杯</span>
    </div>
    <div className="nw-actions">
      <button type="button" disabled={!juice} onClick={()=>mix(juice-1)}>1 杯橙汁换水</button>
      <button type="button" disabled={!water} onClick={()=>mix(juice+1)}>1 杯水换橙汁</button>
    </div>
    <Status solved={match}>
      {match?<>正好配齐。每份 <b>{total}÷{portions}＝{size} 杯</b>。把 {juice}∶{water} 的两项都除以 {size}，得到 {a}∶{b}。</>
        :<>现在{juice>a*size?'太浓':'太淡'}了。每列为一份，看杯上的字和上面的配方是否对应。前 {a} 列要装满橙汁，后 {b} 列全是水。</>}
    </Status>
  </>
}

function Ratio(){
  return <Workshop title="按配方交换橙汁和水" count={recipes.length} Task={JuiceTask}/>
}

const forecasts=[[-4,7],[5,-8],[-7,5],[-2,-4],[2,-2]]
function ThermometerTask({index}:Round) {
  const [start,by]=forecasts[index]
  const [temp,change]=useState(start)
  const delta=temp-start, crossed=start*temp<0, solved=delta===by
  const y=(degree:number)=>153-degree*16
  const direction=(n:number)=>n>0?'升高':'降低'
  const route=(crossed?[start,0,temp]:[start,temp])
  return <>
    <p>起初是 {signed(start)}℃。让温度{direction(by)} {Math.abs(by)}℃，在温度计上找出最后的读数。</p>
    <div className="nw-weather">
      <svg viewBox="0 0 228 326" role="img" aria-label={'起点 '+signed(start)+'℃，现在 '+signed(temp)+'℃'}>
        <rect x="16" y="6" width="195" height="309" fill="#f0f7ff" rx="16"/>
        <path d="M16 153V22Q16 6 32 6H195Q211 6 211 22V153Z" fill="#fff1d6"/>
        <path d="M16 153H42M65 153H132" stroke="#3a527a" strokeDasharray="4 4" strokeWidth="2"/>
        <rect x="87" y="15" width="26" height="281" rx="13" fill="white" stroke="#5e7c9c" strokeWidth="2.5"/>
        <circle cx="100" cy="296" r="22" fill="#fff" stroke="#5e7c9c" strokeWidth="2.5"/>
        <circle cx="100" cy="296" r="16" fill="#ce492c"/>
        <rect x="93" y={y(temp)} width="14" height={296-y(temp)} fill="#ce492c"/>
        {range(17).map(i=><g key={i}>
          <path d={'M'+(i%2?76:69)+' '+y(i-8)+'H86'} stroke="#355378" strokeWidth="2"/>
          <text x="61" y={y(i-8)+5} fill="#254573" fontWeight={i===8?'700':'500'} textAnchor="end" fontSize="14">{signed(i-8)}</text>
        </g>)}
        {route.slice(1).map((end,i)=>{
          const from=route[i], sign=Math.sign(end-from)
          return <g key={i}>
            <path d={'M132 '+y(from)+'V'+y(end)} stroke={i?'#00846f':'#345dbf'} strokeWidth="4" strokeLinecap="round"/>
            {sign!==0&&<path d={'M126 '+(y(end)+sign*8)+'L132 '+y(end)+'L138 '+(y(end)+sign*8)} stroke={i?'#00846f':'#345dbf'} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>}
          </g>
        })}
        <circle cx="132" cy={y(start)} r="4" fill="white" stroke="#395caa" strokeWidth="2"/>
        <text x="147" y={y(start)+5} fill="#395caa" fontSize="14">{temp===start?'起点':'从 '+signed(start)+'℃'}</text>
        {temp!==start&&<text x="147" y={y(temp)+5} fill="#963615" fontWeight="600" fontSize="14">到 {signed(temp)}℃</text>}
      </svg>
      <div className="nw-weather-controls">
        <button type="button" onClick={()=>change(temp+1)} disabled={temp===8}>升高 1℃</button>
        <b>{signed(temp)}℃</b>
        <button type="button" onClick={()=>change(temp-1)} disabled={temp===-8}>降低 1℃</button>
      </div>
    </div>
    <Status solved={solved}>
      {solved?<><b>现在是 {signed(temp)}℃。</b>{crossed?'到 0℃ 走 '+Math.abs(start)+' 格，再走 '+Math.abs(temp)+' 格，一共'+direction(by)+'了 '+Math.abs(by)+'℃。'
        :!temp?'正好到 0℃。零度也是一个温度，能用来比较冷暖。'
        :'两次读数都在零下。沿刻度越往下，离零越远，温度越低。'}</>
        :<>{delta?'比开始'+direction(delta)+'了 '+Math.abs(delta)+'℃。':'从起点出发，每小格是 1℃。'}
          {by>delta?'还要往上走。':'还要往下走。'}{crossed?'用 0℃ 分成两段，数数一共走了几格。':temp===0?'正好经过 0℃，记下刚才走的格数。':''}</>}
    </Status>
  </>
}

function Temperature(){
  return <Workshop title="在温度计上跨过零度" count={forecasts.length} Task={ThermometerTask}/>
}

export const activities={
  'math-borrow':Borrow,
  'math-multiply':Division,
  'math-remainder':Remainder,
  'math-minutes':Minutes,
  'math-length':Length,
  'math-area':Area,
  'math-decimal':Decimal,
  'math-symmetry':Symmetry,
  'math-parallelogram':Parallelogram,
  'math-balance':Balance,
  'math-ratio':Ratio,
  'math-temperature':Temperature,
}
