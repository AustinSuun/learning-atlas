import {useId, useRef, useState, type ComponentType, type PointerEvent, type ReactNode} from 'react'
import {CheckCircle2, ClipboardCheck, Info, Minus, Plus, Shuffle, TriangleAlert, Undo2} from 'lucide-react'
import './prototypeLab.css'

type Trial={n:number}
const seq=(k:number)=>Array.from({length:k},(_,i)=>i)
const sum=(v:number[])=>v.reduce((a,b)=>a+b,0)
const limit=(v:number,min:number,max:number)=>Math.min(max,Math.max(min,v))
const fixed=(v:number)=>Number(v.toFixed(2)).toString().replace('-','−')
const mm=(tenths:number)=>fixed(tenths/10)+' 毫米'
const sign=(value:number)=>(value>0?'＋':'')+fixed(value)

function Bench({title,swap,Widget}:{title:string;swap:string;Widget:ComponentType<Trial>}){
  const [n,choose]=useState(0)
  return <div className="ptlab">
    <div className="ptl-top"><strong>{title}</strong>
      <button type="button" className="ptl-next" onClick={()=>choose(1-n)}><Shuffle size={16} aria-hidden/>{swap} {n+1}/2</button>
    </div>
    <Widget n={n} key={n}/>
  </div>
}

function Dial({label,value,min,max,move,display,step=1}:{label:string;value:number;min:number;max:number;move:(v:number)=>void;display:string;step?:number}){
  const id=useId()
  return <div className="ptl-range">
    <label className="ptl-read" htmlFor={id}><span>{label}</span><b>{display}</b></label>
    <div className="ptl-range-track">
      <button type="button" aria-label={'减小'+label} disabled={value<=min} onClick={()=>move(Math.max(min,value-step))}><Minus size={17} aria-hidden/></button>
      <input type="range" id={id} min={min} max={max} value={value} step={step} aria-valuetext={display} onChange={e=>move(e.currentTarget.valueAsNumber)}/>
      <button type="button" aria-label={'增大'+label} disabled={value>=max} onClick={()=>move(Math.min(max,value+step))}><Plus size={17} aria-hidden/></button>
    </div>
  </div>
}

function Result({pass,warn,children}:{pass?:boolean;warn?:boolean;children:ReactNode}){
  const Mark=pass?CheckCircle2:warn?TriangleAlert:Info
  return <div className="ptl-status" role="status" aria-atomic="true" data-pass={!!pass} data-warn={!pass&&!!warn}>
    <Mark size={18} aria-hidden/><div>{children}</div>
  </div>
}

function Readings({values}:{values:[string,ReactNode][]}){
  return <div className="ptl-stats" data-four={values.length===4}>
    {values.map(([key,v])=><div key={key}>{key}<b>{v}</b></div>)}
  </div>
}

// A returned inspection report removes only that hold. Reservations stay on the same numbered item.
const manifests=[
  {name:'展板',reserved:[1,4,7],inspect:[4,3,8],damaged:[8],need:5},
  {name:'图夹',reserved:[2,5],inspect:[2,3,5,6],damaged:[] as number[],need:7},
]
function StockBoard({n}:Trial){
  const {name,reserved,inspect,damaged,need}=manifests[n]
  const [loaded,pack]=useState<number[]>([])
  const [checked,stamp]=useState<number[]>([])
  const [message,say]=useState('')
  const pending=inspect.filter(k=>!checked.includes(k))
  const held=inspect.filter(k=>!checked.includes(k)||damaged.includes(k))
  const same=held.filter(k=>reserved.includes(k))
  const available=9-new Set([...held,...reserved]).size
  const ready=!pending.length&&loaded.length===need
  function report(k:number){
    stamp([...checked,k])
    say(damaged.includes(k)?k+' 号有裂口，转为待修，仍不能发。':reserved.includes(k)?
      k+' 号验过了，但还留给别组。可发数量没有增加。':k+' 号完好且未预留，可以多装一件。')
  }
  function handle(k:number){
    if(loaded.includes(k)){pack(loaded.filter(x=>x!==k));say(k+' 号已放回架上。');return}
    if(reserved.includes(k)||held.includes(k)){
      say(k+' 号'+(reserved.includes(k)?'已预留':'')+(reserved.includes(k)&&held.includes(k)?'，又':'')+
        (held.includes(k)?pending.includes(k)?'待查':'待修':'')+'，先留在架上。'+(same.includes(k)?'两个标记只占一件。':''));return
    }
    pack([...loaded,k])
    say(k+' 号已移到发货箱。')
  }
  return <>
    <div className="ptl-sub">库里有 9 件{name}。先核对查验单，再点编号装出 {need} 件。留给别组的不能拿，点已装的可放回。</div>
    <div className="ptl-rack">
      {seq(9).map(i=>{
        const k=i+1,on=loaded.includes(k),hold=reserved.includes(k)
        const flags=[hold?'预留':'',pending.includes(k)?'待查':damaged.includes(k)?'待修':''].filter(Boolean)
        const label=on?'已装箱':flags.join('·')||'在架'
        return <button type="button" key={k} aria-pressed={on} aria-label={k+' 号，'+label} data-held={!!flags.length} onClick={()=>handle(k)}>
          <span className="ptl-tag">{String(k).padStart(2,'0')}</span><span>{label}</span>
        </button>
      })}
    </div>
    <div className="ptl-caption">查验单 · 点编号看库管的复核结果</div>
    <div className="ptl-actions">{inspect.map(k=><button type="button" key={k} disabled={checked.includes(k)} onClick={()=>report(k)}>
      {checked.includes(k)&&<ClipboardCheck size={17} aria-hidden/>}{k} 号{checked.includes(k)?damaged.includes(k)?'待修':'完好':'复核'}
    </button>)}</div>
    <div className="ptl-box" aria-label="发货箱">
      {seq(need).map(i=><span key={i} data-filled={i<loaded.length}>{loaded[i]??'·'}</span>)}
    </div>
    <div className="ptl-eq">本批可发 {available} 件，已装 {loaded.length} 件<br/>9 − 预留 {reserved.length} − 待查或待修 {held.length} ＋ 重复 {same.length} ＝ {available}</div>
    <Result pass={ready} warn={available<need}>{ready?
      '查验已完成，箱里没有预留、待查或待修件。共装 '+need+' 件，架上还留 '+(9-need)+' 件。':
      <>{message||'同一件挂着两种标记时，只扣一次。'}{pending.length?' 还有 '+pending.length+' 份查验单。':' 还需装 '+(need-loaded.length)+' 件。'}</>}</Result>
  </>
}
function Stock(){return <Bench title="理货架上有两种标记" swap="换批货" Widget={StockBoard}/>}

// Two pin-jointed sides of length h. Shifting the top by x changes its height to √(h²−x²).
function BraceBoard({n}:Trial){
  const [w,h]=n?[5,4]:[4,3]
  const [aim,push]=useState(n?-14:12)
  const [lock,fasten]=useState<number|null>(null)
  const live=lock??aim
  const dx=live/10,trial=aim/10
  const height=(x:number)=>Math.sqrt(h*h-x*x)
  const diagonal=(x:number)=>Math.hypot(w+x,height(x))
  const d=diagonal(dx),wanted=diagonal(trial)
  const scale=30,left=164-w*scale/2,right=164+w*scale/2,base=158
  const points=(x:number)=>[left+','+base,(left+scale*x)+','+(base-scale*height(x)),(right+scale*x)+','+(base-scale*height(x)),right+','+base].join(' ')
  const y=base-scale*height(dx),x=scale*dx
  const shifted=aim!==live,pass=shifted&&live===0
  function release(){fasten(null);push(live)}
  return <>
    <div className="ptl-sub">四角能转，横杆长 {w}，侧杆长 {h}。先左右推上边，再装定长斜撑。试着让方框保持直立，推它也不歪。</div>
    <div className="ptl-workbench">
      <div className="ptl-panel">
        <svg className="ptl-figure" viewBox="-4 0 336 181" role="img" aria-label={'方框上边水平偏移 '+fixed(dx)+'，当前高度 '+fixed(height(dx))+'，左下到右上距离 '+fixed(d)}>
          <rect width="328" height="181" rx="10" fill="#f5f8fe"/>
          {seq(11).map(i=><path key={i} d={'M'+(14+30*i)+' 12V163'} stroke="#e0e8f6"/>)}
          {seq(5).map(i=><path key={i} d={'M7 '+(base-30*i)+'H321'} stroke="#dce8f8"/>)}
          <path d={'M'+left+' '+base+'V'+(base-h*scale)+'H'+right+'V'+base} stroke="#95adca" strokeWidth="2" fill="none" strokeDasharray="4 5"/>
          <polygon points={points(dx)} fill="#b5d6fa" fillOpacity=".3" stroke="#26568c" strokeWidth="9" strokeLinejoin="round"/>
          <polygon points={points(dx)} fill="none" stroke="#85b7ed" strokeWidth="4" strokeLinejoin="round"/>
          <line x1={left} y1={base} x2={right+x} y2={y} stroke={lock===null?'#657d99':'#12765b'} strokeWidth={lock===null?2:7} strokeDasharray={lock===null?'5 4':undefined}/>
          {shifted&&<g stroke="#b55320" fill="none" strokeDasharray="6 4" strokeWidth="2.4">
            <polygon points={points(trial)}/>
            <line x1={left} y1={base} x2={right+scale*trial} y2={base-scale*height(trial)}/>
          </g>}
          {[[left,base],[left+x,y],[right+x,y],[right,base]].map(([cx,cy],i)=>
            <g key={i}><circle cx={cx} cy={cy} r="7" fill="#fff" stroke="#174570" strokeWidth="2"/><circle cx={cx} cy={cy} r="2.5" fill="#174570"/></g>)}
          <path d={'M'+(left-11)+' 169h22m'+(w*scale-22)+' 0h22'} stroke="#686e80" strokeWidth="4" strokeLinecap="round"/>
        </svg>
        <div className="ptl-caption">蓝框是实际位置。{lock===null?'虚线量对角距离，四角可转。':'绿色实杆锁定两角，试推后的橙色虚框是假想位置。'}</div>
        <Readings values={[[lock===null?'对角距离':'斜撑长度',fixed(d)],['框的高度',fixed(height(dx))]]}/>
      </div>
      <div>
        <Dial label="试推上边" value={aim} min={-7*h} max={7*h} display={aim?(aim>0?'右移 ':'左移 ')+fixed(Math.abs(trial)):'正上方'} move={push}/>
        <div className="ptl-actions">
          {lock===null?<><button type="button" onClick={()=>push(0)}>摆正上边</button>
            <button className="ptl-main" type="button" onClick={()=>fasten(aim)}>按当前长度装斜撑</button></>:
            <button type="button" onClick={release}>拆下斜撑</button>}
        </div>
        <Result pass={pass}>{lock===null?
          '杆长未变，四角转动就能改变形状。摆正时对角线长 '+fixed(diagonal(0))+'，现在是 '+fixed(d)+'。':
          !shifted?'现在两端都固定了。再移动上面的滑杆，看看四角能不能跟过去。':
          <>若移到虚框，对角距离要变成 {fixed(wanted)}，定长杆却是 {fixed(d)}。{pass?'两个三角形的边长都没变，框在平面内保持直立。':'斜撑也能把歪框锁住。先拆杆、摆正，再固定。'}</>}</Result>
      </div>
    </div>
    <div className="ptl-caption">这里只看理想平面内的形状，不估算承重。长度保留到小数点后两位以内。</div>
  </>
}
function Brace(){return <Bench title="推一推四边框" swap="换框架" Widget={BraceBoard}/>}

const spreads=[
  {paper:210,count:3,edge:15,gap:6,minInk:54,start:[18,6,60]},
  {paper:176,count:2,edge:13,gap:8,minInk:68,start:[16,10,62]},
]
function GridBoard({n}:Trial){
  const {paper,count,edge,gap,minInk,start}=spreads[n]
  const [m,margin]=useState(start[0])
  const [g,gutter]=useState(start[1])
  const [w,width]=useState(start[2])
  const target=paper-2*m,space=(count-1)*g,used=w*count+space,slack=target-used
  const ok=!slack&&m>=edge&&g>=gap&&w>=minInk
  const unit=285/Math.max(paper,m+used+5),x0=11+m*unit,x1=11+(paper-m)*unit,end=x0+used*unit
  const colors=['#78bfb3','#ecae78','#8db7ef']
  return <>
    <div className="ptl-sub">印一页 {paper} 毫米宽的刊物，排 {count} 个等宽栏目。左右页边各至少 {edge}，栏间至少 {gap}，每栏至少 {minInk} 毫米。用整毫米把版心恰好排满。</div>
    <div className="ptl-workbench">
      <div className="ptl-panel">
        <svg className="ptl-figure" viewBox="0 0 310 158" role="img" aria-label={'两道虚线相距 '+target+' 毫米，排版用了 '+used+' 毫米'}>
          <rect x="11" y="7" width={paper*unit} height="144" rx="4" fill="#f2f5fd" stroke="#b8cde8"/>
          <rect x={x0} width={target*unit} y="8" height="142" fill="#fff"/>
          <rect x={x0} y="17" width={target*unit*.42} height="8" fill="#254d78" rx="2"/>
          <rect x={x0} y="31" width={target*unit} height="2" fill="#7b96bd"/>
          {seq(count).map(i=>{
            const x=x0+i*(w+g)*unit,span=w*unit
            return <g key={i} transform={'translate('+x+' 43)'}>
              <rect width={span} height="36" rx="3" fill={colors[i]}/>
              <circle cx={span*.72} cy="12" r="7" fill="#fff" fillOpacity=".82"/>
              <path d={'M0 36L'+span*.35+' 11L'+span*.6+' 29L'+span*.8+' 20L'+span+' 36Z'} fill="#1b4562" opacity=".42"/>
              {seq(6).map(k=><rect key={k} x="0" y={45+k*8} width={span*(k===5 ? .58 : k===0 ? .8 : 1)} height={k?3:4} rx="1.5" fill={k?'#a1b3cb':'#425e7d'}/>)}
            </g>
          })}
          {!!slack&&<rect x={Math.min(x1,end)} width={Math.abs(slack*unit)} y="39" height="99" fill={slack<0?'#c94223':'#167e6c'} opacity=".29"/>}
          {[x0,x1].map(x=><line key={x} x1={x} x2={x} y1="7" y2="151" stroke="#3266c5" strokeWidth="1.7" strokeDasharray="4 3"/>)}
          <line x1={end} x2={end} y1="39" y2="138" stroke={!slack?'#07805f':'#b94124'} strokeWidth="2.6"/>
        </svg>
        <div className="ptl-caption">两道虚线夹着版心，末栏实线要对齐右侧虚线。</div>
        <div className="ptl-eq">版心 {paper} − 2 × {m} ＝ {target} 毫米<br/>实排 {count} × {w} ＋ {count-1} × {g} ＝ {used} 毫米</div>
      </div>
      <div>
        <Dial label="每侧页边" value={m} min={10} max={22} display={m+' 毫米'} move={margin}/>
        <Dial label="每道栏间" value={g} min={2} max={12} display={g+' 毫米'} move={gutter}/>
        <Dial label="每栏宽度" value={w} min={minInk-8} max={minInk+10} display={w+' 毫米'} move={width}/>
      </div>
    </div>
    <Result pass={ok} warn={slack<0}>
      {slack>0?'右侧还空 '+slack+' 毫米。':slack<0?'末栏超出 '+(-slack)+' 毫米。':'末栏恰好对齐。'}
      {m<edge?'页边还差 '+(edge-m)+' 毫米，左右两边都要留足。':
        g<gap?'每道栏间还差 '+(gap-g)+' 毫米，不能靠挤掉间隙来排满。':
        w<minInk?'每栏还差 '+(minInk-w)+' 毫米才能容下原稿。':
        ok?'把两侧页边加回去，'+used+' ＋ '+m+' ＋ '+m+' ＝ '+paper+'，核对无误。':
        (target-space)<count*minInk?'此时版心容不下规定的最小栏宽。先缩小页边或栏间，别低于下限。':
        (target-space)%count?'扣掉 '+(count-1)+' 道栏间后剩 '+(target-space)+' 毫米，没法用整毫米平分。试调页边或栏间。':
        '去掉 '+(count-1)+' 道栏间后，'+(target-space)+' 毫米要让 '+count+' 栏平分。'}
    </Result>
  </>
}
function Grid(){return <Bench title="给刊物试排等宽栏" swap="换版式" Widget={GridBoard}/>}

const gauges=[
  {card:200,ct:2,st:1,need:4},
  {card:320,ct:3,st:2,need:5},
]
function Offset({name,tolerance,value,pick}:{name:string;tolerance:number;value:number;pick:(v:number)=>void}){
  return <div className="ptl-offset">
    <span>{name}</span>
    <div className="ptl-actions" role="group" aria-label={name}>
      {[-tolerance,0,tolerance].map(k=><button type="button" key={k} aria-pressed={k===value} onClick={()=>pick(k)}>{sign(k/10)}</button>)}
    </div>
  </div>
}

// Internal measurements are integer tenths of a millimetre, including the pass/fail boundary.
function FitBoard({n}:Trial){
  const {card,ct,st,need}=gauges[n]
  const [slot,resize]=useState(card+need)
  const [dc,cardOffset]=useState(0)
  const [ds,slotOffset]=useState(0)
  const gap=slot+ds-card-dc,min=slot-st-(card+ct)
  const toughest=ds===-st&&dc===ct
  const cardX=130+dc*9,slotX=130+(slot+ds-card)*9
  const goal=cardX+need*9
  return <>
    <div className="ptl-sub">卡宽 {card/10} ± {ct/10} 毫米，槽宽允许偏差 ±{st/10} 毫米。把标称槽宽调到尽可能小，仍能保证总间隙至少 {mm(need)}，再拿最紧的一对试装。</div>
    <div className="ptl-workbench">
      <div className="ptl-panel">
        <svg className="ptl-figure" viewBox="0 0 320 144" role="img" aria-label={'卡片靠左，槽内宽 '+mm(slot+ds)+'，卡片宽 '+mm(card+dc)+'，实际总间隙 '+mm(gap)}>
          <rect x="5" y="6" width="310" height="132" rx="9" fill="#f2f6fc"/>
          <path d={'M12 48H34V113H'+slotX+'V48H308V129H12Z'} fill="#627991"/>
          <rect x={slotX} y="48" width={308-slotX} height="11" fill="#a0b7cf"/>
          <rect x="12" y="48" width="22" height="11" fill="#a0b7cf"/>
          <rect x="34" y={gap<0?12:67} width={cardX-34} height={gap<0?34:46} rx="3" fill="#8cb5f6" stroke="#2559ab" strokeWidth="1.5"/>
          <text x="45" y={gap<0?35:97}>卡</text>
          <path d="M81 6l-6 18 8 18-8 18 8 18-8 18 8 18-8 21" fill="none" stroke="#fff" strokeWidth="5"/>
          <rect x={Math.min(cardX,slotX)} y="61" width={Math.abs(slotX-cardX)} height="52" fill={gap<0?'#dd633d':gap<need?'#f0ad49':'#53be99'} opacity=".82"/>
          <line x1={cardX} y1="16" x2={cardX} y2="118" stroke="#20447d" strokeWidth="1.8"/>
          <line x1={slotX} y1="46" x2={slotX} y2="118" stroke="#293955" strokeWidth="1.5"/>
          <path d={'M'+cardX+' 16h'+need*9+'v107'} stroke="#096749" strokeWidth="2.4" strokeDasharray="5 3" fill="none"/>
          <text x={goal+6} y="28">目标</text>
        </svg>
        <div className="ptl-caption">右边缘放大示意。卡靠左，右槽壁至少要到虚线。{gap<0?'卡片比槽宽，停在槽口。':!gap?'两边恰好贴紧。':'两边的空隙合在右侧。'}</div>
        <div className="ptl-eq">实测槽宽 {fixed((slot+ds)/10)} − 片宽 {fixed((card+dc)/10)} ＝ {mm(gap)}</div>
      </div>
      <div>
        <Dial label="标称槽宽" value={slot} min={card} max={card+14} display={mm(slot)} move={resize}/>
        <Offset name="卡片偏差（毫米）" tolerance={ct} value={dc} pick={cardOffset}/>
        <Offset name="插槽偏差（毫米）" tolerance={st} value={ds} pick={slotOffset}/>
      </div>
    </div>
    <Result pass={toughest&&min===need} warn={gap<need}>{gap<0?'这对卡比槽宽 '+mm(-gap)+'。':gap<need?'这对还差 '+mm(need-gap)+' 间隙。':'这对间隙够了。'}
      {!toughest?'要检验能否保证每一对都够，把卡换到最宽，槽换到最窄。':
        min===need?'最窄槽减最宽片恰好达标。标称槽宽再减 0.1 毫米就会少 0.1 毫米。':
        min<need?'这是最紧的组合。标称槽宽至少还需增加 '+mm(need-min)+'。':
        '最紧组合还有 '+mm(min-need)+' 富余，可以再收窄。'}</Result>
    <div className="ptl-caption">模型假定槽和卡笔直、方向对正，只检验宽度。</div>
  </>
}
function Fit(){return <Bench title="给卡片配一道直槽" swap="换卡片" Widget={FitBoard}/>}

const lanes=['甲','乙','丙']
const jobs=[{times:[2,5,2],count:6},{times:[4,2,6],count:5}]
function schedule(times:number[],count:number){
  const free=times.map(()=>0)
  return seq(count).map(()=>{
    let arrived=0
    return times.map((cost,j)=>{
      const start=Math.max(free[j],arrived),wait=start-arrived
      arrived=start+cost
      free[j]=arrived
      return {start,end:arrived,wait}
    })
  })
}
function LineBoard({n}:Trial){
  const {times,count}=jobs[n]
  const [work,set]=useState(times)
  const [item,trace]=useState(2)
  const goal=sum(times)+(count-1)*sum(times)/3
  const flow=schedule(work,count),finish=flow[count-1][2].end
  const slow=Math.max(...work),first=flow[0][2].end
  const inspect=flow[item-1]
  const unit=268/finish
  function share(a:number,b:number){
    if(work[a]<=1)return
    set(work.map((v,j)=>v-Number(j===a)+Number(j===b)))
  }
  return <>
    <div className="ptl-sub">{count} 件展卡在第 0 分钟一起到达，依次经过甲、乙、丙。把交界处 1 分钟的活转给邻站。每站至少留 1 分钟，能在 {goal} 分钟内全部交付吗？</div>
    <div className="ptl-workbench">
      <div className="ptl-panel">
        <div className="ptl-tasks">{work.map((t,i)=><div key={i}>{lanes[i]}站 <b>{t} 分</b></div>)}</div>
        <svg className="ptl-figure" viewBox="0 0 320 136" role="img" aria-label={'流水时间线。交付时刻依次为 '+flow.map(row=>row[2].end).join('、')+' 分钟'}>
          {[0,.25,.5,.75,1].map(f=><path key={f} stroke="#d0dceb" d={'M'+(35+268*f)+' 9v98'}/>)}
          {lanes.map((name,j)=><g key={j}>
            <text x="6" y={28+j*33}>{name}</text>
            {flow.map((row,k)=>{
              const {start,end}=row[j],current=k===item-1
              return <rect key={k} x={35+unit*start+.5} y={10+j*33} width={unit*(end-start)-1} height="22" rx="2"
                fill={current?'#1755ae':k%2?'#87c7bb':'#c3e6de'} stroke={current?'#0a376d':'#47796f'} strokeWidth={current?1.7:.8}/>
            })}
          </g>)}
          {inspect[0].wait>0&&<path d={'M35 6h'+unit*inspect[0].wait+'v5'} stroke="#97411a" strokeWidth="2" fill="none"/>}
          {inspect.slice(1).map(({start,wait},j)=><path key={j} d={'M'+(35+unit*(start-wait))+' '+(32+j*33)+'v5h'+(unit*wait)+'v6'} stroke="#97411a" strokeWidth="2" fill="none"/>)}
          <path d="M35 107H303" stroke="#7993af"/>
          <text x="35" y="129">0</text><text textAnchor="end" x="303" y="129">{finish} 分钟</text>
        </svg>
        <div className="ptl-caption">每块是一件的加工段。深蓝追踪第 {item} 件，细横线是它等工位空出来的时间。</div>
        <Dial label="沿线追踪" value={item} min={1} max={count} display={'第 '+item+' 件'} move={trace}/>
        <div className="ptl-times">{inspect.map(({start,end,wait},j)=><div key={j}>
          <strong>{lanes[j]}站</strong><span>{start} – {end} 分</span><span data-neg={wait>0}>{wait?'等 '+wait+' 分':'未等'}</span>
        </div>)}</div>
      </div>
      <div>
        <div className="ptl-caption">把 1 分钟的工作交给相邻工位</div>
        <div className="ptl-matrix">{[[0,1],[1,0],[1,2],[2,1]].map(([a,b])=>
          <button type="button" key={a+'-'+b} disabled={work[a]<=1} onClick={()=>share(a,b)}>{lanes[a]}站交给{lanes[b]}站</button>)}</div>
        <Readings values={[['首件交付',first+' 分钟'],['之后每隔',slow+' 分钟'],['整批用时',finish+' 分钟'],['持续产量',fixed(60/slow)+' 件/时']]}/>
        <Result pass={finish<=goal}>{first} ＋ {count-1} × {slow} ＝ {finish} 分钟。
          {finish<=goal?'三站工时相同，首件后不再因某一站更慢而排队。':
            '首件仍要依次做完三段。之后的间隔受最慢的 '+lanes.filter((_,i)=>work[i]===slow).join('、')+' 站限制。试把它的工作分给邻站。'}</Result>
      </div>
    </div>
    <div className="ptl-caption">假设各段可按分钟拆分、工位独立、供料充足，忽略交接耗时。持续产量按连续作业折算。</div>
  </>
}
function Capacity(){return <Bench title="重排三站的工时" swap="换批次" Widget={LineBoard}/>}

// Drawing units are 5 original pixels. Both previews render the very same artwork.
function Harbor(){
  return <>
    <rect width="360" height="240" fill="#bce6f6"/>
    <circle cx="283" cy="54" r="30" fill="#ffedac"/>
    <g fill="#fff" opacity=".88">
      <path d="M-9 41q16-25 37-10c4-18 34-21 38 1q14-3 21 9Z"/>
      <path d="M172 79q8-16 25-12c9-20 31-19 41-1q13-2 18 13Z"/>
    </g>
    <path d="M0 112 46 91 95 108 149 101 188 118 220 104 263 119 322 87 360 102V175H0Z" fill="#8dbdc9"/>
    <path d="M0 122 43 115 77 125 131 109 181 129 208 120 246 133 285 121 334 101 360 125V166H0Z" fill="#699da8"/>
    <path d="M0 139H360V240H0Z" fill="#32909f"/>
    <path d="M0 169Q92 161 163 180T360 159V240H0Z" fill="#58b8bc"/>
    <path d="M0 213Q89 185 175 212T360 192V240H0Z" fill="#82d0ca"/>
    <g stroke="#d8fff4" fill="none" strokeWidth="2.5" strokeLinecap="round">
      <path d="M208 156h21m6 0h12m48-7h36m-20 18h21M60 207h18m12 0h35m88-8h17m-80-13h35M295 215h29"/>
      <path d="M11 220q16-6 32 0m90 3q19-6 36 0m27-32q12-4 26 0"/>
    </g>
    <path d="M0 125Q41 121 72 136L124 135 174 151 194 165 75 186 0 198Z" fill="#579574"/>
    <path d="M0 159 68 162 90 151 150 153 194 165 161 170 124 182 47 196 0 212Z" fill="#465c75"/>
    <path d="M0 169 35 186 67 173 114 174 156 158 188 164 115 190 39 200 0 218Z" fill="#667d8a"/>
    <g fill="#fff7df">
      <path d="M29 123h41v25H29Z"/><path d="M68 130h25v18H68Z"/>
    </g>
    <path d="M20 125 49 106 78 125ZM62 131l18-13 17 13Z" fill="#c05241"/>
    <path d="M43 132h9v16h-9zm33 3h7v6h-7z" fill="#324865"/>
    <g>
      <path d="M110 79 136 79 145 158 101 158Z" fill="#fff9e5"/>
      <path d="M108 98H138L140 115H106ZM104 135H142L144 151H102Z" fill="#d64c39"/>
      <path d="M130 80 136 80 145 158H136Z" fill="#253959" opacity=".16"/>
      <rect x="106" y="64" width="34" height="20" fill="#224867"/>
      <rect x="111" y="66" width="10" height="13" rx="1" fill="#ffe295"/>
      <rect x="125" y="66" width="10" height="13" rx="1" fill="#ffe295"/>
      <path d="M100 65 123 46 146 65Z" fill="#c34731"/>
      <path d="M100 83H146V88H100ZM100 154H146V160H100Z" fill="#223e5a"/>
      <rect x="119" y="119" width="8" height="12" rx="3" fill="#2c5877"/>
      <path d="M117 158v-12a6 6 0 0 1 12 0v12Z" fill="#293f5b"/>
    </g>
    <g>
      <path d="M275 116h3v73h-3Z" fill="#33455d"/>
      <path d="M272 128 254 177H272Z" fill="#ffe199"/>
      <path d="M281 127 305 177H281Z" fill="#fff8e7"/>
      <path d="M278 116l16 6-16 5Z" fill="#dd5335"/>
      <path d="M252 182H308L297 198H264Z" fill="#203e5a"/>
      <path d="M257 188H304L301 193H261Z" fill="#f6a257"/>
    </g>
    <path d="M249 201q18-4 32 0t36-2" fill="none" stroke="#f1fffa" strokeWidth="3" strokeLinecap="round"/>
    <g fill="none" stroke="#336280" strokeLinecap="round" strokeWidth="2.5">
      <path d="M165 39q6-1 10 6q4-7 11-6M189 28q4 0 7 4q4-5 8-4"/>
    </g>
  </>
}
function CropBoard({n}:Trial){
  const [start,slide]=useState(n?55:20)
  const capture=useRef<{id:number;at:number;start:number}|null>(null)
  const w=n?360:240,h=n?180:240,x=n?0:start,y=n?start:0
  const maximum=n?240-h:360-w
  const before=n?46-y:100-x,after=n?y+h-198:x+w-308
  const ok=before>=10&&after>=10
  const pointer=(event:PointerEvent<SVGSVGElement>)=>{
    const box=event.currentTarget.getBoundingClientRect()
    return n?(event.clientY-box.top)*240/box.height:(event.clientX-box.left)*360/box.width
  }
  function grab(e:PointerEvent<SVGSVGElement>){
    if(!e.isPrimary||e.button!==0)return
    e.currentTarget.setPointerCapture(e.pointerId)
    const at=pointer(e),span=n?h:w
    const v=at<start||at>start+span?limit(Math.round(at-span/2),0,maximum):start
    capture.current={id:e.pointerId,at,start:v};slide(v)
  }
  function drag(e:PointerEvent<SVGSVGElement>){
    const p=capture.current
    if(p&&e.pointerId===p.id)slide(limit(Math.round(p.start+pointer(e)-p.at),0,maximum))
  }
  const directions=n?['上','下']:['左','右']
  return <>
    <div className="ptl-sub">原图 1800 × 1200 像素。{n?'保留全宽，裁成 2∶1 横幅':'保留全高，裁成正方形'}。拖动白框或调滑杆，让灯塔和帆船离裁边至少 50 像素。</div>
    <div className="ptl-harbor">
      <div>
        <div className="ptl-caption">取景框 · 虚线内留给主体</div>
        <svg viewBox="0 0 360 240" className="ptl-pan" data-vertical={!!n} role="img" aria-label={'原图从'+directions[0]+'边裁去 '+start*5+' 像素，'+directions[1]+'边裁去 '+(maximum-start)*5+' 像素'}
          onPointerDown={grab} onPointerMove={drag} onLostPointerCapture={()=>{capture.current=null}}>
          <Harbor/>
          <path d={'M0 0H360V240H0Z M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z'} fillRule="evenodd" fill="#001c31" opacity=".64"/>
          <rect x={x+1.5} y={y+1.5} width={w-3} height={h-3} fill="none" stroke="#fff" strokeWidth="3"/>
          <rect x={x+10} y={y+10} width={w-20} height={h-20} fill="none" stroke="#133653" strokeWidth="2.3" strokeDasharray="5 4"/>
        </svg>
      </div>
      <div>
        <div className="ptl-caption">成品 · {w*5} × {h*5}</div>
        <svg role="img" aria-label={'取景预览，灯塔'+(before<0?'有裁切':'完整')+'，帆船'+(after<0?'有裁切':'完整')} viewBox={[x,y,w,h].join(' ')}><Harbor/></svg>
      </div>
    </div>
    <Dial label={'从'+directions[0]+'边裁去'} value={start} min={0} max={maximum} move={slide} display={start*5+' 像素'}/>
    <div className="ptl-eq">{n?'原高 1200 − 保留 900 ＝ 300':'原宽 1800 − 保留 1200 ＝ 600'} 像素<br/>{directions[0]}边裁 {start*5}，{directions[1]}边裁 {(maximum-start)*5}</div>
    <Readings values={[[directions[0]+'边到灯塔',before<0?'切掉 '+(-before*5)+' 像素':before*5+' 像素'],[directions[1]+'边到帆船',after<0?'切掉 '+(-after*5)+' 像素':after*5+' 像素']]}/>
    <Result pass={ok} warn={Math.min(before,after)<0}>{ok?'两处都留足了空间。框移动时，两侧裁去的总量没变，主体的形状也没变。':
      <>把框往{before<10?directions[0]:directions[1]}移至少 {(10-Math.min(before,after))*5} 像素，再检查另一边。{Math.min(before,after)>=0?'两处虽已入画，边上仍太紧。':'被遮暗的部分不会出现在成品里。'}</>}</Result>
  </>
}
function Crop(){return <Bench title="给海港画一张封面" swap="换画幅" Widget={CropBoard}/>}

const receipts=[
  {paid:[100,18,22],refund:[20,0,0]},
  {paid:[8,80,48],refund:[0,16,0]},
]
type Entry={from:number;to:number;amount:number}
function settle(paid:number[],refund:number[],entries:Entry[]){
  const net=paid.map((v,k)=>v-refund[k])
  const share=sum(net)/net.length
  const out=net.map((_,k)=>sum(entries.filter(x=>x.from===k).map(x=>x.amount)))
  const back=net.map((_,k)=>sum(entries.filter(x=>x.to===k).map(x=>x.amount)))
  const cost=net.map((v,i)=>v+out[i]-back[i])
  return {net,share,cost,out,back,balance:cost.map(v=>v-share)}
}
function SplitBoard({n}:Trial){
  const {paid,refund}=receipts[n]
  const [entries,write]=useState<Entry[]>([])
  const [from,payer]=useState(0),[to,payee]=useState(1)
  const [amount,edit]=useState(12)
  const {net,share,cost,out,back,balance}=settle(paid,refund,entries)
  const paidBack=refund.findIndex(r=>r>0)
  const done=balance.every(b=>b===0)
  const max=Math.min(-balance[from],balance[to])
  const valid=max>=amount
  function describe(b:number){
    return b===0?'已平':b>0?'应收 '+b:'应补 '+(-b)
  }
  function choose(k:number,who:number){
    if(!k){if(who===to)payee(from);payer(who)}
    else{if(who===from)payer(to);payee(who)}
  }
  function enter(){
    if(!valid)return
    write([...entries,{from,to,amount}])
  }
  return <>
    <div className="ptl-sub">三人均摊展览用品。{lanes.map((a,i)=>a+'垫 '+paid[i]).join('、')} 元，商家退给{lanes[paidBack]} {refund[paidBack]} 元。用模拟账让三人最后负担一样多。</div>
    <div className="ptl-eq">净支出 {sum(paid)} − {sum(refund)} ＝ {sum(net)} 元<br/>每人应担 {sum(net)} ÷ 3 ＝ {share} 元</div>
    <div className="ptl-workbench">
      <div className="ptl-panel">
        <div className="ptl-caption">现负担 ＝ 实垫 ＋ 补付 − 收回（元）</div>
        {lanes.map((name,i)=><div key={name} className="ptl-person">
          <div className="ptl-read"><strong>{name}　{net[i]} ＋ {out[i]} − {back[i]} ＝ {cost[i]}</strong><b data-neg={balance[i]<0}>{describe(balance[i])}</b></div>
          <div className="ptl-balance" aria-hidden>
            <span style={{width:cost[i]*100/(share*2)+'%'}}/>
          </div>
        </div>)}
        <div className="ptl-caption">黑线是每人应担的金额。补付让条变长，收回让条变短。</div>
      </div>
      <div>
        {!done&&<>
          {['谁补付','谁收回'].map((title,k)=><div className="ptl-pair" key={title}>
            <span>{title}</span>
            <div role="group" aria-label={title}>
              {lanes.map((name,i)=><button type="button" key={name} aria-pressed={i===(k?to:from)} onClick={()=>choose(k,i)}>{name}</button>)}
            </div>
          </div>)}
          <Dial label="这笔金额" value={amount} min={1} max={share} display={amount+' 元'} move={edit}/>
          <div className="ptl-eq">若{lanes[from]}给{lanes[to]} {amount} 元<br/>
            {lanes[from]}负担 {cost[from]} → {cost[from]+amount}，{lanes[to]}负担 {cost[to]} → {cost[to]-amount} 元</div>
        </>}
        <div className="ptl-actions">
          {!done&&<button type="button" className="ptl-main" disabled={!valid} onClick={enter}>记入模拟账</button>}
          <button type="button" disabled={!entries.length} onClick={()=>write(entries.slice(0,-1))}><Undo2 size={16} aria-hidden/>撤销上笔</button>
        </div>
        {entries.length>0&&<div className="ptl-caption">已记 {entries.length} 笔{entries.length>3?'，最近三笔':''} · {entries.slice(-3).map(t=>lanes[t.from]+'给'+lanes[t.to]+' '+t.amount+' 元').join('，')}</div>}
      </div>
    </div>
    <Result pass={done} warn={!valid}>{done?
      '三人各担 '+share+' 元，合计 '+sum(cost)+' 元。分摊只改变个人负担，合计仍是扣过退款的采购支出。':
      balance[from]>=0?lanes[from]+'已经'+(balance[from]?'多垫了钱':'付足份额')+'，再补付会超过应担。改选负担还没到黑线的人。':
      balance[to]<=0?lanes[to]+'没有多垫。收回后反而还得补付，试找负担超过黑线的人。':
      valid?'方向和金额都可行。记账后再看两条离黑线各差多少。':
      '这笔会结过头。'+lanes[from]+'还需补 '+(-balance[from])+' 元，'+lanes[to]+'只需收 '+balance[to]+' 元，先取较小的数。'}</Result>
    <div className="ptl-caption">只在这张练习表里改数，不涉及实际付款。</div>
  </>
}
function Split(){return <Bench title="核退款，结清三人垫款" swap="换账单" Widget={SplitBoard}/>}

// These are measurements on two sample booklets, not a conversion formula for paper thickness.
const proofs=[
  {goal:60,over:[0,4,9,16]},
  {goal:55,over:[0,2,6,12,18]},
]
function CreepBoard({n}:Trial){
  const {goal,over}=proofs[n]
  const [layer,select]=useState(over.length-1)
  const [shift,change]=useState(over.map(()=>0))
  const [cut,trim]=useState(false)
  const margins=over.map((extra,i)=>goal-extra+shift[i])
  const good=margins.every(m=>m===goal),diff=goal-margins[layer]
  const edge=268,ideal=edge-goal*2
  const amount=shift[layer]
  const guide=layer===over.length-1?'最内张':'第 '+(layer+1)+' 张'
  return <>
    <div className="ptl-sub">{over.length} 张折纸由外向内套好，以第 1 张前口为准裁齐。按实测伸出量逐层挪页码，让每层裁后都留 {mm(goal)}。</div>
    <div className="ptl-workbench">
      <div className="ptl-panel">
        <div className="ptl-caption">左边朝书脊，右侧红线为裁线。小方块右边应贴着绿虚线。</div>
        <svg className="ptl-figure" viewBox={'0 0 324 '+(over.length*35+13)} role="img" aria-label={(cut?'裁后':'裁前')+'各层页码到前口的距离，依次为 '+over.map((_,i)=>fixed((cut?margins[i]:goal+shift[i])/10)).join('、')+' 毫米'}>
          {over.map((extra,i)=>{
            const right=edge+extra*2,x=edge-margins[i]*2
            return <g key={i} transform={'translate(0 '+(i*35+6)+')'}>
              <text x="15" y="21" textAnchor="middle">{i+1}</text>
              <rect x="29" y="1" width={(cut?edge:right)-29} height="29" rx="2" fill={layer===i?'#e1edff':'#f4f6fb'} stroke={layer===i?'#245ab8':'#a1b8d2'} strokeWidth={layer===i?2:1}/>
              <path d="M40 8h37M40 15h45M40 22h31" stroke="#a1b4c9" strokeWidth="2.5"/>
              <rect x={x-17} y="7" width="17" height="16" rx="2" fill={margins[i]===goal?'#11745c':'#284e80'}/>
              <path d={'M'+x+' 15H'+(cut?edge:right)} stroke="#3c679e" strokeWidth="1.7"/>
              {extra>0&&<rect x={edge} y="1" width={extra*2} height="29" fill={cut?'none':'#ffdaab'} stroke="#b75521" strokeDasharray={cut?'3 4':undefined} opacity={cut ? .5 : .85}/>}
            </g>
          })}
          <path d={'M'+ideal+' 2v'+(over.length*35+8)} stroke="#097653" strokeWidth="2.4" strokeDasharray="5 4"/>
          <path d={'M'+edge+' 2v'+(over.length*35+8)} stroke="#b63c22" strokeWidth="2.4"/>
        </svg>
        <div className="ptl-actions" role="group" aria-label="裁齐预览">
          <button type="button" aria-pressed={!cut} onClick={()=>trim(false)}>看伸出量</button>
          <button type="button" aria-pressed={cut} onClick={()=>trim(true)}>模拟裁齐</button>
        </div>
        <div className="ptl-caption">{cut?'虚框是刚去掉的纸边。':'橙色部分将被裁掉。'}第 1 张是基准。按加号向书脊移，减号向前口移。</div>
      </div>
      <div>
        <div className="ptl-layers" role="group" aria-label="选择内层">
          {over.slice(1).map((extra,j)=><button type="button" key={j} aria-pressed={layer===j+1} onClick={()=>select(j+1)}>
            <span>第 {j+2} 张</span>
            <span>伸出 {fixed(extra/10)} 毫米</span>
            <span>{margins[j+1]===goal?'已对齐':'裁后 '+fixed(margins[j+1]/10)+' 毫米'}</span>
          </button>)}
        </div>
        <Dial label={guide+'移位'} min={-10} max={25} value={amount} display={!amount?'原位':(amount>0?'向书脊 ':'向前口 ')+mm(Math.abs(amount))}
          move={v=>change(shift.map((s,i)=>i===layer?v:s))}/>
        <div className="ptl-actions">
          <button type="button" onClick={()=>change(shift.map((_,i)=>i?amount:0))}>试把这次移位用在各内层</button>
        </div>
        <div className="ptl-eq">裁后边距 ＝ 原边距 − 伸出量 ＋ 向书脊移动量<br/>
          {fixed(goal/10)} − {fixed(over[layer]/10)} {amount<0?'−':'＋'} {fixed(Math.abs(amount)/10)} ＝ {mm(margins[layer])}</div>
      </div>
    </div>
    <Result pass={good&&cut}>{good?cut?'各层裁后都对齐了。外张没移动，内层的补偿要跟着各自伸出量变化。':'各层已调好，模拟裁齐再看页码到新前口的距离。':
      !diff?'这张对齐了。换到另一张，注意它的伸出量可能不同。':
      <>这张的边距{diff>0?'还差':'多了'} {mm(Math.abs(diff))}，把页码再往{diff>0?'书脊':'前口'}移。{amount<0?'往前口移会让页码更贴近裁线。':''}</>}</Result>
    <div className="ptl-caption">图中只放大前口区域。换纸或改页数要重新量样，实际移位还需核查书脊侧空间。</div>
  </>
}
function Creep(){return <Bench title="把内页页码移回安全位置" swap="换样册" Widget={CreepBoard}/>}

export const activities={
  'labor-stock':Stock,
  'technology-brace':Brace,
  'design-grid':Grid,
  'technology-fit-limit':Fit,
  'technology-capacity':Capacity,
  'design-crop':Crop,
  'labor-shared-budget':Split,
  'design-creep':Creep,
}
