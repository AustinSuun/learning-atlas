import {useId, useState, type ReactNode} from 'react'
import {
  AlertTriangle, Armchair, BookOpen, CalendarDays, Check, CheckCircle2, Coins, Info,
  RotateCcw, ScrollText, Search, Table2, Users, X, type LucideIcon,
} from 'lucide-react'
import './archiveLab.css'

type Tone='info'|'warn'|'good'
const seq=(n:number)=>Array.from({length:n},(_,i)=>i)
const show=(n:number)=>Number(n.toFixed(1)).toString()

function Frame({icon:Icon,title,lead,children}:{icon:LucideIcon;title:string;lead:string;children:ReactNode}){
  return <div className="arc6">
    <div className="arc6-title"><Icon size={19} aria-hidden/>{title}</div>
    <p className="arc6-lead">{lead}</p>
    {children}
  </div>
}
function Hint({title,tone='info',children}:{title:string;tone?:Tone;children:ReactNode}){
  const Icon=tone==='warn'?AlertTriangle:tone==='good'?CheckCircle2:Info
  return <div className="arc6-hint" role="status" aria-atomic="true" data-tone={tone}>
    <Icon size={18} aria-hidden/><span><b>{title}</b>{children}</span>
  </div>
}
function Options({label,items,value,set}:{label:string;items:string[];value:number;set:(v:number)=>void}){
  return <div className="arc6-options" role="group" aria-label={label}>
    {items.map((name,i)=><button key={name} type="button" aria-pressed={i===value} onClick={()=>set(i)}>{name}</button>)}
  </div>
}
function Scale({label,value,set,min,max,step=1,unit='年'}:{label:string;value:number;set:(n:number)=>void;min:number;max:number;step?:number;unit?:string}){
  const id=useId()
  return <label className="arc6-scale" htmlFor={id}>
    <span>{label}</span><output htmlFor={id}>{value} {unit}</output>
    <input id={id} type="range" aria-label={label} aria-valuetext={value+unit} min={min} max={max} step={step} value={value} onChange={e=>set(+e.target.value)}/>
  </label>
}

function StaffChart(){
  const [women,setWomen]=useState(180)
  const [total,setTotal]=useState(375)
  const [share,measure]=useState(0)
  const difference=women*100/total-40
  const direction=women*100-total*40
  const reversal=(women-120)*direction<0
  const explain=women===120?'女工人数没变。':('女工'+(women>120?'增加':'减少')+Math.abs(women-120)+'人。')
  return <>
    <div className="arc6-board">
      <Options label="比较尺度" items={['比较人数','比较占比']} value={share} set={measure}/>
      <div className="arc6-bar"><small><i className="arc6-swatch"/>女工　<i className="arc6-swatch arc6-swatch-alt"/>其他工人</small>
        <small>全宽 {share?'100%':'650 人'}</small>
      </div>
      {[[120,300],[women,total]].map(([part,all],i)=><div key={i}>
        <div className="arc6-bar"><b>{i?'战时':'战前'}</b><span>{part} ÷ {all} {part*1000%all===0?'＝':'≈'} {show(part*100/all)}%</span></div>
        <div className="arc6-track" aria-hidden>
          <div style={{width:(share?100:all*100/650)+'%'}}><span style={{width:part*100/all+'%'}}/></div>
          <i style={{left:(share?40:120*100/650)+'%'}}/>
        </div>
      </div>)}
      <small>虚线标出战前的{share?'女工占比 40%':'女工人数 120 人'}。切换尺度，比较绿色条的长短。</small>
    </div>
    <div>
      <Scale label="战时女工" unit="人" min={60} max={240} step={10} value={women} set={setWomen}/>
      <Scale label="战时全厂" unit="人" min={250} max={650} step={25} value={total} set={setTotal}/>
    </div>
    <Hint title={explain+(direction===0?'占比仍是 40%。':'占比'+(direction>0?'上升':'下降')+show(Math.abs(difference))+' 个百分点。')} tone={reversal?'good':'info'}>
      现在全厂 {total} 人，维持原来的 40% 需要 {total*0.4} 名女工。实际{women===total*0.4?'正好够。':(women>total*0.4?'多':'少')+'了 '+Math.abs(women-total*0.4)+' 人。'}
      {reversal?'两期名册能显示构成变化，变化原因还要另查。':'试着固定女工人数，只改变全厂人数。'}
    </Hint>
    <small>模拟同一座工厂前后两期的在岗名册。名单上的人数与招工海报上的目标要分开看。</small>
  </>
}
function Homefront(){
  return <Frame icon={Users} title="工厂的两期名册" lead="让战时女工人数比战前多，占比却更低。先调全厂人数，再切换到占比。"><StaffChart/></Frame>
}

const stems='甲乙丙丁戊己庚辛壬癸'
const branches='子丑寅卯辰巳午未申酉戌亥'
const yearName=(y:number)=>stems[(y-4)%10]+branches[(y-4)%12]
function Dial({letters,offset,label,ink}:{letters:string;offset:number;label:string;ink:string}){
  const at=offset%letters.length
  return <svg viewBox="0 0 148 148" role="img" aria-label={label+'走了'+offset+'步，停在'+letters[at]}>
    <circle cx={74} cy={74} r={70} fill="#f3f7fc"/>
    <circle cx={74} cy={74} r={57} stroke="#c2d4e9" strokeWidth={2} fill="none"/>
    {[...letters].map((letter,i)=>{
      const angle=i/letters.length*2*Math.PI
      const x=74+57*Math.sin(angle),y=74-57*Math.cos(angle)
      return <g key={letter}>
        {i===at&&<path d={'M74 74L'+x+' '+y} strokeWidth={3} stroke={ink}/>}
        <circle cx={x} cy={y} r={13.5} fill={i===at?ink:'#fff'} stroke={i===0?ink:'#d4e1ec'} strokeWidth={i===0?2:1}/>
        <text textAnchor="middle" x={x} y={y+6} fill={i===at?'white':'#2e455e'} fontSize={17.5} fontWeight="600">{letter}</text>
      </g>
    })}
    <circle cx={74} cy={74} r={29} fill="white" stroke="#cbddee"/>
    <text textAnchor="middle" x={74} y={70} fill={ink} fontWeight="600" fontSize={17}>{label}</text>
    <text textAnchor="middle" x={74} y={89} fill="#37506b" fontSize={15}>{letters.length}年</text>
  </svg>
}
function DateTask(){
  const [offset,move]=useState(0)
  const [start,open]=useState(1890)
  const stamp=yearName(1924+offset)
  const years=seq(146).map(i=>i+1860).filter(y=>yearName(y)===stamp)
  const left=years.filter(y=>y>=start)
  return <>
    <div className="arc6-board">
      <div className="arc6-bar"><b>从 1924 甲子年走起</b><b>{1924+offset} · {stamp}</b></div>
      <div className="arc6-dials">
        <Dial letters={stems} offset={offset} label="天干" ink="#18599b"/>
        <Dial letters={branches} offset={offset} label="地支" ink="#176354"/>
      </div>
      <Scale label="往后走" value={offset} min={0} max={60} set={move}/>
      <div className="arc6-options">
        {[10,12].map(n=><button key={n} type="button" onClick={()=>move(offset+n)} disabled={offset+n>60}>再走 {n} 年</button>)}
      </div>
      <small>天干走了 {Math.floor(offset/10)} 圈余 {offset%10} 步，地支走了 {Math.floor(offset/12)} 圈余 {offset%12} 步。{offset===60?'两圈指针首次一起回到甲、子。':'余数都为 0 时，两个指针才一起回到起点。'}</small>
    </div>
    <div className="arc6-board">
      <b>照片落款 · {stamp}年七月</b>
      <small>模拟相馆档案，范围为 1860 至 2005 年。相馆在开业当年农历七月前开始接单，2005 年末停业。</small>
      <Scale label="相馆开业" min={1860} max={2005} value={start} set={open}/>
      <div className="arc6-years">{years.map(y=><span key={y}>
        {y<start?<del>{y}年</del>:y+'年'}<b>{y<start?'未开业':'可保留'}</b>
      </span>)}</div>
    </div>
    <Hint title={!left.length?'没有相符的候选年':left.length===1?'目前只剩 '+left[0]+' 年':'还剩 '+left.length+' 个候选年'} tone={!left.length?'warn':left.length===1?'good':'info'}>
      {!left.length?'年名和相馆营业期对不上。先复核落款、开业年份或是否后来翻印。':left.length===1?'这是年名和营业期共同限定的结果。还可以查照片里建筑的落成年份。':'同名年份每隔 60 年出现一次。把开业时间往后推，看看先排掉哪一年。'}
    </Hint>
  </>
}
function Cycles(){
  return <Frame icon={CalendarDays} title="干支年轮断代" lead="先让甲和子再次同时回到顶端。再用相馆的营业时间，缩小同名年份的范围。"><DateTask/></Frame>
}

const names=['甲','乙','丙','丁']
function Lineage(){
  const [second,linkSecond]=useState(0)
  const [third,linkThird]=useState(0)
  const [reversed,swap]=useState(false)
  // All links point back to earlier witnesses. Dependent copies carry the whole reading.
  const parents=[-1,second===0?0:-1,[1,0,-1][third],-1]
  const roots:number[]=[],depth:number[]=[]
  parents.forEach((source,i)=>{
    roots.push(source===-1?i:roots[source])
    depth.push(source===-1?0:depth[source]+1)
  })
  const figures=[reversed?50:15,15,15,50]
  const readings=roots.map(r=>figures[r])
  const origins=figures.filter((_,i)=>roots[i]===i)
  const copies=roots.flatMap((r,i)=>r===0&&i!==0?[names[i]]:[])
  const ink=['#225290','#7b4527','#624c9c','#166454']
  const pos=depth.map((d,i)=>({x:42+i*78,y:34+74*d}))
  const desc=readings.map((n,i)=>names[i]+'本'+(parents[i]<0?'独立':'据'+names[parents[i]]+'抄')+'，作'+n).join('。')
  return <>
    <div className="arc6-board">
      <div className="arc6-bar"><b>模拟账簿 · 同一笔支出</b><small>底本 → 抄本</small></div>
      <svg className="arc6-lineage" viewBox="0 0 318 218" role="img" aria-label={desc}>
        {[0,1,2].map(i=><path key={i} d={'M6 '+(34+74*i)+'H312'} stroke="#d6e1ef" strokeDasharray="4 4"/>)}
        {parents.map((parent,i)=>{
          if(parent<0)return null
          const a=pos[parent],b=pos[i]
          return <g key={i} stroke={ink[roots[i]]} strokeWidth="2.5" strokeLinejoin="round">
            <path d={'M'+a.x+' '+(a.y+24)+'v12 H'+b.x+'V'+(b.y-27)} fill="none"/>
            <path d={'M'+(b.x-4)+' '+(b.y-32)+'l4 6 4-6Z'} fill={ink[roots[i]]}/>
          </g>
        })}
        {pos.map(({x,y},i)=><g key={i} transform={'translate('+x+' '+y+')'} textAnchor="middle">
          <rect x={-31} y={-25} width={62} height={50} rx={6} fill={parents[i]<0?ink[i]:'#fff'} stroke={ink[roots[i]]} strokeWidth={2}/>
          <text y={-5} fill={parents[i]<0?'#fff':ink[roots[i]]} fontSize={16}>{names[i]}本</text>
          <text y={17} fill={parents[i]<0?'#fff':ink[roots[i]]} fontWeight="650" fontSize={18}>{readings[i]===15?'十五':'五十'}</text>
        </g>)}
      </svg>
      <small>上排实底为独立来源。下排照抄，沿箭头反查它们取自哪一本。</small>
      <div className="arc6-scores">
        {[readings,origins].map((row,i)=><div key={i}>
          <b>{i?'按来源':'按册数'} · {row.length}{i?' 路':' 册'}</b>
          <span>十五 × {row.filter(n=>n===15).length}</span>
          <span>五十 × {row.filter(n=>n===50).length}</span>
        </div>)}
      </div>
    </div>
    <div className="arc6-controls"><span>乙本来源</span>
      <Options label="乙本来源" items={['抄甲','独立']} value={second} set={linkSecond}/>
      <span>丙本来源</span>
      <Options label="丙本来源" items={['抄乙','抄甲','独立']} value={third} set={linkThird}/>
    </div>
    <button type="button" onClick={()=>swap(!reversed)}><RotateCcw aria-hidden/>把甲本改成“{reversed?'十五':'五十'}”</button>
    <Hint title={copies.length?'甲本改字会传到'+copies.join('、')+'本。':'甲本改字不再影响其他抄本。'}>
      {origins.includes(15)?'独立来源仍有两种读数。可查同一笔支出的分项合计，不能单凭册数定夺。':'目前只有“五十”一种读数。独立记录也可能共同出错，还要查原始账目。'}
    </Hint>
    <small>为便于追踪，假设每个抄本完全照录一个底本。实际传抄还可能参校多本或自行改字。</small>
  </>
}
function Stemma(){
  return <Frame icon={ScrollText} title="顺着抄本追源" lead="三个“十五”算几路证据？先改甲本的数字，再让乙本独立，比较丙本跟着谁变。"><Lineage/></Frame>
}

function Coin({x,y,sign}:{x:number;y:number;sign:string}){
  return <g transform={'translate('+x+' '+y+')'}>
    <circle r="17" fill="#f6d885" stroke="#755323" strokeWidth={2}/>
    <circle r="13.5" fill="none" stroke="#b28639" strokeWidth={1.25}/>
    <text y="6" fontSize="18" fontWeight="bold" textAnchor="middle" fill="#604221">{sign}</text>
  </g>
}
function Deposit(){
  const [other,place]=useState(0)
  const [mint,cast]=useState(1070)
  const [cap,seal]=useState(1090)
  const [trial,date]=useState(1055)
  const earliest=other?1040:mint
  const conflict=earliest>cap
  const fits=trial>=earliest&&trial<=cap
  const range=earliest===cap?cap+' 年内':earliest+' 至 '+cap+' 年'
  const pct=(n:number)=>(n-1030)*100/90+'%'
  const clue=other?'乙钱在旁沟，早界由坑内甲钱限定。':'乙钱铸得较晚，它把回填的早界推到 '+mint+' 年。'
  return <>
    <div className="arc6-board">
      <div className="arc6-bar"><b>模拟发掘剖面</b><small>旧坑与旁沟互不相通</small></div>
      <svg className="arc6-pit" viewBox="0 0 320 161" role="img" aria-label={'地面封住旧坑，甲钱铸于1040年，乙钱铸于'+mint+'年，出自'+(other?'旁沟':'旧坑')+'。'}>
        <path d="M0 0H320V53H0Z" fill="#e8f3f1"/>
        <path d="M0 48Q72 43 155 49T320 47V161H0Z" fill="#d4aa76"/>
        <path d="M0 114Q67 99 162 112T320 114V161H0Z" fill="#be8e64"/>
        <path d="M19 51H190L177 126Q107 153 39 127Z" fill="#8a6450" stroke="#704c37" strokeWidth="2"/>
        <path d="M218 45H307L291 128Q258 143 234 128Z" fill="#d6bba0" stroke="#845b43" strokeWidth="2"/>
        <path d="M2 42H206V55H2Z" fill="#527674"/>
        {[15,44,76,105,130,158,188].map(x=><path d={'M'+x+' 42v13'} key={x} stroke="#b3d5cb" strokeWidth={2}/>)}
        <g textAnchor="middle" fontSize="18" fontWeight="600">
          <text x="103" y="28" fill="#234d4a">{cap} 年铺地</text>
          <text x="106" y="78" fill="#fff">旧坑填土</text>
          <text x="262" y="29" fill="#624427">旁沟</text>
        </g>
        <Coin sign="甲" x={69} y={108}/><Coin sign="乙" x={other?263:140} y={104}/>
      </svg>
      <div className="arc6-bar"><b>甲钱 · 1040 年</b><b>乙钱 · {mint} 年</b></div>
      <Options label="乙钱出土位置" items={['乙在旧坑','乙在旁沟']} value={other} set={place}/>
    </div>
    <div>
      <Scale label="乙钱铸于" min={1050} max={1110} step={10} value={mint} set={cast}/>
      <Scale label="铺地封坑" min={1050} max={1100} step={10} value={cap} set={seal}/>
    </div>
    <div className="arc6-board">
      <b>{conflict?'铸币比封坑还晚':'可能的回填时间 · '+range}</b>
      <div className="arc6-strip" aria-hidden>
        <i data-warning={conflict} style={{left:pct(Math.min(earliest,cap)),width:Math.abs(cap-earliest)*100/90+'%'}}/>
        <b style={{left:pct(trial)}}/>
      </div>
      <div className="arc6-bar"><small>1030 年</small><small>蓝线为试填年份</small><small>1120 年</small></div>
      <Scale label="试填年份" min={1030} max={1120} step={5} value={trial} set={date}/>
    </div>
    <Hint title={conflict?'两条限制互相冲突':trial+' 年'+(fits?'符合已知限制':'不符合已知限制')} tone={conflict||!fits?'warn':'good'}>
      {conflict?'旧坑如果在 '+cap+' 年已封好，'+mint+' 年才铸的钱就进不去。复查钱的层位、铸年或封闭面。':
        trial<earliest?trial+' 年时，坑内的'+(other?'甲':'乙')+'钱还未铸成。'+clue:
        trial>cap?'那时旧坑已被地面封住。回填须在封坑之前或同年。':
        clue+(earliest===cap?'同年内也要先铸钱、再回填、后铺地。':'旧钱可能流通多年，范围内还有别的年份也说得通。')}
    </Hint>
    <small>假设封闭面完整、原填土没有扰动。按年计时保留两个端点，只有年内先后次序合适才成立。</small>
  </>
}
function Limits(){
  return <Frame icon={Coins} title="给旧坑断代" lead="移动乙钱，再试着填入一个年份。把铸年调到封坑之后，看看哪些材料不能同时成立。"><Deposit/></Frame>
}

function Answers({value}:{value:boolean}){
  return <span className="arc6-value" data-tone={value?'good':'warn'}>{value?'真':'假'}</span>
}

function SeatTask(){
  const [seats,change]=useState(seq(6).map(()=>true))
  const [mode,choose]=useState(0)
  const n=seats.filter(Boolean).length
  const rules=mode===0?[
    {name:'每座都有人',test:(k:number)=>k===6},
    {name:'至少一座空着',test:(k:number)=>k<6},
    {name:'每座都空着',test:(k:number)=>k===0},
  ]:[
    {name:'至少一座有人',test:(k:number)=>k>0},
    {name:'每座都空着',test:(k:number)=>k===0},
    {name:'至少一座空着',test:(k:number)=>k<6},
  ]
  const split=rules[2].test(n)===rules[0].test(n)
  return <>
    <Options label="要否定的原句" items={['每座都有人','至少一座有人']} value={mode} set={choose}/>
    <div className="arc6-pair">
    <div className="arc6-board">
      <div className="arc6-stage">舞台</div>
      <div className="arc6-seats">{seats.map((taken,i)=><button key={i} type="button" aria-pressed={taken}
        aria-label={(i+1)+'号座'+(taken?'有人，点击让人离开':'空着，点击安排入座')}
        onClick={()=>change(seats.map((s,j)=>j===i?!s:s))}>
        <Armchair aria-hidden/>{i+1} · {taken?'有人':'空座'}
      </button>)}</div>
      <div className="arc6-options"><button type="button" onClick={()=>change(seats.map(()=>false))}>全体离席</button>
        <button type="button" onClick={()=>change(seats.map(()=>true))}>坐满六座</button></div>
    </div>
    <div className="arc6-board">
      <div className="arc6-bar"><b>按入座人数对照</b><small>蓝框内为当前 {n} 人</small></div>
      <div className="arc6-dist" aria-hidden>{seq(7).map(k=><span key={k} data-current={n===k}>{k}人</span>)}</div>
      {rules.map(({name,test},i)=><div key={i}>
        <div className="arc6-bar"><b>{['原句','否定','另试'][i]} · {name}</b><Answers value={test(n)}/></div>
        <div className="arc6-dist" role="img" aria-label={seq(7).map(k=>k+'人时为'+(test(k)?'真':'假')).join('，')}>
          {seq(7).map(k=><span key={k} data-current={n===k} data-tone={test(k)?'good':'warn'}>{test(k)?'真':'假'}</span>)}
        </div>
      </div>)}
    </div>
    </div>
    <Hint title={split?'找到了“'+rules[2].name+'”的反例。':'两种改写在这里碰巧一致。'} tone={split?'good':'info'}>
      {split?'有 '+n+' 人入座，空着 '+(6-n)+' 座。原句和“'+rules[2].name+'”同时为'+(mode?'真':'假')+'，所以这两句不能互为否定。':
        '试着让部分座位有人、部分空着。比较哪两行在七种人数下都一真一假。'}
    </Hint>
    <small>这些句子只关心有没有空座或有人入座。同样多的人换个座位，判断不变。</small>
  </>
}
function Negation(){
  return <Frame icon={Armchair} title="座位与否定" lead="点座位让人入座或离开。先让原句和“另试”同时为假，再换原句，让它们同时为真。"><SeatTask/></Frame>
}

// Each row gives the observations predicted by one explanation.
// The first and last lights agree across rows, so observing them alone cannot discriminate.
const faults=[
  {name:'仅甲灯坏',lit:[false,true,true,true]},
  {name:'一组停电',lit:[false,false,true,true]},
  {name:'全层停电',lit:[false,false,false,true]},
]
const lamps=['甲灯','乙灯','丙灯','电池灯']
function Lamp({state}:{state:'yes'|'no'|'unknown'}){
  return <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden>
    <path d="M14 26Q14 24 10 20C4 13 10 5 18 5S32 13 26 20Q22 24 22 26Z" fill={state==='yes'?'#f6cf50':'none'}/>
    <path d="M14 29h8m-6 3h4"/>
    {state==='yes'?<path d="M2 14h3m26 0h3M5 4l3 3m23-3-3 3M18 1v2M14 14l4 4 4-4"/>:
     state==='no'?<path d="M13 11l10 10M13 21l10-10"/>:
     <path d="M14 13a4 4 0 1 1 6 3.4Q18 17 18 19m0 3h.1"/>}
  </svg>
}
function Observation(){
  const [round,next]=useState(0)
  const [seen,note]=useState([0])
  const situation=faults[[1,0,2][round]]
  const match=(i:number,j:number)=>faults[i].lit[j]===situation.lit[j]
  const active=faults.map((_,i)=>seen.every(j=>match(i,j)))
  const left=faults.filter((_,i)=>active[i])
  const helpful=lamps.filter((_,j)=>!seen.includes(j)&&left.some(f=>f.lit[j]!==left[0].lit[j]))
  const last=seen[seen.length-1]
  const ruled=faults.filter((_,i)=>seen.slice(0,-1).every(j=>match(i,j))&&!match(i,last))
  return <>
    <div className="arc6-bar">
      <b>模拟阅览室 · 第{round+1}天</b>
      <button type="button" onClick={()=>{next((round+1)%3);note([0])}}><CalendarDays aria-hidden/>换一天</button>
    </div>
    <small>甲、乙同属第一组，丙接另一组，电池灯独立。四盏灯都已打开，假定只有表里列出的三种情况。</small>
    <div className="arc6-sight">
      {[[0,1],[2,3]].map((pair,k)=><div key={k}>
        <small>{k?'其他照明':'第一组'}</small>
        {pair.map(j=>{
          const checked=seen.includes(j),lit=situation.lit[j]
          const state=checked?lit?'yes':'no':'unknown'
          return <button type="button" key={j} data-lit={state} aria-pressed={checked} disabled={j===0}
            aria-label={lamps[j]+(checked?(lit?'已亮':'没亮')+(j?'，取消观察':'，已知记录'):'，查看亮灭')}
            onClick={()=>note(checked?seen.filter(i=>i!==j):[...seen,j])}>
            <Lamp state={state}/>{lamps[j]}{checked?(lit?'亮':'灭'):'？'}
          </button>
        })}
      </div>)}
    </div>
    <div className="arc6-board">
      <div className="arc6-prediction"><span>预测</span><span>乙灯</span><span>丙灯</span><span>核对</span></div>
      {faults.map(({name,lit},i)=><div className="arc6-prediction" key={name}>
        <span className={active[i]?'':'arc6-rejected'}>{name}</span>
        {[1,2].map(j=><span key={j} data-tone={seen.includes(j)?match(i,j)?'good':'warn':undefined}>
          {lit[j]?'亮':'灭'}{seen.includes(j)?match(i,j)?' ✓':' ×':''}
        </span>)}
        <span data-tone={active[i]?'good':'warn'}>{active[i]?'保留':'排除'}</span>
      </div>)}
      <small>三种解释都预期甲灯灭、电池灯亮。甲灯是已知记录，其他灯可以再次点击撤回观察。</small>
    </div>
    <Hint tone={left.length===1?'good':'info'} title={left.length===1?'表中只剩“'+left[0].name+'”':'还剩 '+left.length+' 种解释'}>
      {ruled.length?lamps[last]+(situation.lit[last]?'亮着':'没亮')+'，与“'+ruled.map(f=>f.name).join('”“')+'”的预测冲突。':
        lamps[last]+'的情况符合此前保留的每一种解释。'}
      {left.length===1?'这只是在给定的三种解释内作比较，还没有排除其他故障。':'再看'+helpful.join('或')+'，保留的解释对它有不同预测。'}
    </Hint>
  </>
}
function Abduction(){
  return <Frame icon={Search} title="检验三种解释" lead="已知甲灯不亮。先看表里各自预测的亮灭，再点其他灯取证。试着少看几盏灯就找出唯一相符的解释。"><Observation/></Frame>
}

const phrases=['甲','非甲','乙','非乙']
const bool=(flag:boolean)=>flag?'真':'假'
const noun=(a:boolean,b:boolean)=>'甲'+bool(a)+'、乙'+bool(b)
const cases=[[true,true],[true,false],[false,true],[false,false]]
function TruthTask(){
  const [known,assume]=useState(2)
  const [goal,conclude]=useState(0)
  const [scan,inspect]=useState(0)
  const rows=cases.map(([a,b])=>{
    const facts=[a,!a,b,!b]
    const cells=[a,b,!a||b,facts[known],facts[goal]]
    const survives=cells[2]&&cells[3]
    return {cells,survives,witness:survives&&!cells[4],label:noun(a,b)}
  })
  const kept=rows.filter(r=>r.survives)
  const counter=rows.filter(r=>r.witness)
  const focused=rows[scan]
  const headers=['甲','乙','甲→乙',phrases[known],phrases[goal]]
  return <>
    <div className="arc6-logic"><b>甲 → 乙</b>且<b>{phrases[known]}</b>，所以<b>{phrases[goal]}</b></div>
    <div className="arc6-controls">
      <span>第二前提</span><Options label="第二前提" items={phrases} value={known} set={assume}/>
      <span>结论</span><Options label="结论" items={phrases} value={goal} set={conclude}/>
    </div>
    <div className="arc6-board">
      <small>每行给甲、乙各取一个真值。两项前提都真才保留。点任意一行，逐格核对。</small>
      <div className="arc6-truth" aria-hidden>{headers.map((s,i)=><span key={i}>{i>1?<>{i===4?'结论':'前提'+(i-1)}<br/></>:null}<b>{s}</b></span>)}</div>
      {rows.map(({label,cells,survives,witness},i)=><button type="button" key={label} className="arc6-truth"
        data-state={witness?'witness':survives?'kept':'void'} aria-pressed={i===scan} onClick={()=>inspect(i)}
        aria-label={label+'，前提一'+bool(cells[2])+'，前提二'+bool(cells[3])+'，结论'+bool(cells[4])}>
        {cells.map((v,k)=><span key={k} className={k>=2&&!v&&(k<4||survives)?'arc6-bad':''}>{bool(v)}</span>)}
      </button>)}
      <div><b>{focused.label}</b> · {focused.survives?
        '两个前提都真。'+(focused.witness?'结论“'+phrases[goal]+'”为假，这一行是反例。':'结论也为真，因此这一行不能反驳推理。'):
        (!focused.cells[2]?'甲真、乙假使“甲→乙”为假。':'已知的“'+phrases[known]+'”为假。')+'这行先排除。'}
      </div>
    </div>
    <Hint title={'保留 '+kept.length+' 行，找到 '+counter.length+' 个反例'} tone={counter.length?'warn':'good'}>
      {counter.length?'在'+counter.map(r=>'“'+r.label+'”').join('和')+'时，前提全真，结论却为假。改动第二前提或结论再检验。':
        known===goal?'推理有效，但结论重复了第二前提。试着让它谈另一个命题。':
        '四种情形都已查过。前提全真的每一行都保住了结论，所以这种推理形式有效。'}
    </Hint>
    <small>按经典命题逻辑处理。“甲 → 乙”只在甲真、乙假时为假。形式有效不保证现实中的前提确实为真。</small>
  </>
}
function TruthTable(){
  return <Frame icon={Table2} title="自己造一个反例" lead="检查“若甲则乙，乙，所以甲”。先找出两个前提真、结论假的那一行，再调换第二前提和结论。"><TruthTask/></Frame>
}

const books=['诗集','画册','童话']
function Readers(){
  const [grid,setGrid]=useState([[true,false,false],[false,true,false],[false,false,true]])
  const [plan,cycle]=useState(0)
  const selections=grid.map(row=>books.filter((_,j)=>row[j]))
  const missing=selections.flatMap((row,i)=>row.length===0?[names[i]]:[])
  const shared=books.map((_,j)=>grid.every(row=>row[j]))
  const common=books.filter((_,j)=>shared[j])
  const variants=selections[0].flatMap(a=>selections[1].flatMap(b=>selections[2].map(c=>[a,b,c])))
  const selected=variants[plan]??[]
  function toggle(i:number,j:number){
    setGrid(grid.map((row,k)=>i===k?row.map((v,t)=>j===t?!v:v):row))
    cycle(0)
  }
  return <>
    <div className="arc6-pair">
    <div className="arc6-board">
      <div className="arc6-matrix" role="group" aria-label="点格子改变喜欢的书">
        <small>读者</small>{books.map((book,j)=><b key={book} data-tone={shared[j]?'good':undefined}>{book}</b>)}
        {grid.map((row,i)=>[
          <b key={'name'+i} data-tone={row.some(Boolean)?'good':'warn'}>{names[i]}</b>,
          ...row.map((liked,j)=><button type="button" key={i+'-'+j} aria-pressed={liked} data-shared={shared[j]}
            aria-label={names[i]+'喜欢'+books[j]} onClick={()=>toggle(i,j)}>
              {liked?<Check aria-hidden/>:<X aria-hidden/>}
          </button>),
        ])}
        <small>喜欢</small>
        {books.map((book,j)=><span key={book} data-tone={shared[j]?'good':undefined}>{grid.filter(row=>row[j]).length} 人</span>)}
      </div>
      <small>勾表示喜欢，叉表示不喜欢。每人选一本，可以多人同选。</small>
    </div>
    <div className="arc6-board">
      <div className="arc6-bar"><b>每人都有喜欢的书</b><Answers value={variants.length>0}/></div>
      <small>先逐人找。三人分别有 {selections.map(row=>row.length).join('、')} 种选择，相乘共 {variants.length} 种搭配。</small>
      {variants.length>0?<div className="arc6-picks">
        {selected.map((book,i)=><b key={i}>{names[i]}选{book}</b>)}
        {variants.length>1&&<button type="button" onClick={()=>cycle((plan+1)%variants.length)}>换种搭配 · {plan+1}/{variants.length}</button>}
      </div>:<span>{missing.join('、')}没有可选的书。</span>}
      <div className="arc6-bar"><b>有一本书人人喜欢</b><Answers value={common.length>0}/></div>
      <small>再逐书找。{common.length?'三人都喜欢的书有'+common.join('、')+'。':'每一列都缺勾，找不到三人都喜欢的书。'}</small>
    </div>
    </div>
    <Hint tone={missing.length?'warn':common.length?'good':'info'} title={missing.length?'有空行，两句都假。':common.length?'有一列全勾，两句都真。':'每行有勾，但没有一列全勾。'}>
      {missing.length?'先帮没有选择的人添一个勾。若真有一本共同喜欢的书，每个人应该都能选它。':
        common.length?'固定“'+common[0]+'”，让三人都选它就行。试着去掉一个勾，能否只改变后一句的真假？':
        '人选定以后，书可以随人变。若把书先固定下来，就得让三人都同意。试着补齐一列。'}
    </Hint>
    <small>假设每种书的份数都足够。前一句是 ∀人 ∃书，后一句是 ∃书 ∀人。</small>
  </>
}
function Quantifier(){
  return <Frame icon={BookOpen} title="找一本共同的书" lead="点格子改变三人的书单。试着让三个人喜欢同一本书，再清空一人的书单。"><Readers/></Frame>
}

export const activities={
  'history-homefront':Homefront,
  'history-cycles':Cycles,
  'history-stemma':Stemma,
  'history-limits':Limits,
  'philosophy-negation':Negation,
  'philosophy-abduction':Abduction,
  'philosophy-truth-table':TruthTable,
  'philosophy-quantifier':Quantifier,
}
