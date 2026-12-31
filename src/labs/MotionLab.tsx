import {useState, type ReactNode} from 'react'
import {ArrowLeft,ArrowRight,ArrowUpDown,Shuffle} from 'lucide-react'
import './motionLab.css'

const seq=(n:number)=>Array.from({length:n},(_,i)=>i)
const fmt=(n:number,places=2)=>String(+n.toFixed(places)).replace('-','−')
const signed=(n:number)=>n>0?'＋'+fmt(n):fmt(n)
const ink='#284663',blue='#295eae',sea='#147458',ochre='#9a5113'

function Range({label,value,min=0,max,step=1,show,change}:{
  label:string,value:number,min?:number,max:number,step?:number,show:string,change:(n:number)=>void
}){
  return <label className="mtn-range">
    <span className="mtn-between">{label}<b>{show}</b></span>
    <input type="range" aria-label={label} aria-valuetext={show} min={min} max={max} step={step}
      value={value} onChange={e=>change(e.currentTarget.valueAsNumber)}/>
  </label>
}
function Picks({label,items,selected,choose}:{
  label:string,items:readonly string[],selected:number,choose:(n:number)=>void
}){
  return <div className="mtn-picks" role="group" aria-label={label}>
    {items.map((s,i)=><button type="button" key={s} aria-pressed={selected===i} onClick={()=>choose(i)}>{s}</button>)}
  </div>
}
function Data({label,value,warm=false,children}:{label:string,value:string,warm?:boolean,children?:ReactNode}){
  return <div className="mtn-data" data-warm={warm}>
    <span>{label}</span><strong>{value}</strong>{children&&<em>{children}</em>}
  </div>
}
function Note({children,warn=false}:{children:ReactNode,warn?:boolean}){
  return <div className="mtn-note" role="status" aria-atomic="true" data-warn={warn}>{children}</div>
}

// One tile is 100 kJ. Rows give tile count, protein and fibre per whole portion.
const snacks=[
  [[8,8,8],[4,6,2]],
  [[5,10,2.5],[3,6,3]],
  [[6,9,6],[8,10,4]],
] as const

function Density(){
  const [index,swap]=useState(0)
  const [nutrient,select]=useState(0)
  const [equal,setEqual]=useState(0)
  const [take,setTake]=useState(4)
  const pair=snacks[index],names=['蛋白质','膳食纤维']
  const max=Math.min(pair[0][0],pair[1][0])
  const tiles=Math.min(max,take)
  const rows=pair.map(r=>{
    const count=r[0],total=r[nutrient+1],unit=total/count
    const size=equal?tiles:count
    return {count,total,unit,size,amount:unit*size}
  })
  const diff=rows[0].amount-rows[1].amount
  return <div className="mtn">
    <div>每格代表 100 千焦。先看整份，再把两排取成一样长，看哪边的{names[nutrient]}更多。</div>
    <div className="mtn-between">
      <Picks label="比较的营养素" items={names} selected={nutrient} choose={select}/>
      <button type="button" onClick={()=>swap((index+1)%snacks.length)}><Shuffle size={17} aria-hidden/>换两张标签</button>
    </div>
    <div className="mtn-board">
      {rows.map(({count,total,unit,size,amount},i)=><div key={i}>
        <div className="mtn-between mtn-tile-label" data-b={i===1}>
          <span>{i?'乙':'甲'} · 取 {size*100} 千焦</span><strong>{fmt(amount)} 克</strong>
        </div>
        <div className="mtn-tile" data-b={i===1} aria-hidden>
          {seq(count).map(j=><span key={j} data-dim={j>=size}><i style={{height:unit*45+'%'}}/></span>)}
        </div>
        <div className="mtn-caption">整份 {total} 克 ÷ {count} 格 ＝ 每格 {fmt(unit)} 克</div>
      </div>)}
      <div className="mtn-caption">柱越高，每格的克数越多。淡色格不计入这次比较。</div>
    </div>
    <Picks label="取多少来比" items={['各取整份','取相同能量']} selected={equal} choose={setEqual}/>
    <Range label="等能量时各取" min={1} max={max} value={tiles} show={tiles*100+' 千焦'} change={n=>{setEqual(1);setTake(n)}}/>
    <Note warn={!equal}>
      {equal?'同为 '+tiles*100+' 千焦，':'整份能量不同，'}
      {diff===0?'两边的'+names[nutrient]+'一样多。':(diff>0?'甲':'乙')+'多 '+fmt(Math.abs(diff))+' 克'+names[nutrient]+'。'}
      {equal?(diff===0?'每格相等，换成相同的任意格数也相等。':'两边格数相同，决定高低的就是每格含量。'):'总克数会受份量影响。把格数拉齐再看。'}
    </Note>
    <div className="mtn-rule">标签为虚构数据。一次只比一种营养素，换一个指标，排序可能改变。</div>
  </div>
}

function Valves(){
  const [ventricle,adjust]=useState(6)
  const choices=[6,9,20,85,100]
  const pressures=[9,ventricle,85]
  const delta=[9-ventricle,ventricle-85]
  const names=['二尖瓣','主动脉瓣']
  const explain=(d:number)=>d>0?'顺向，开':d<0?'逆向，关':'等压，按关闭画'
  return <div className="mtn">
    <div>固定左心房和主动脉的压力。把左心室的压力从 6 调到 100，看看有没有两道门都关闭的时候。</div>
    <div className="mtn-board">
      <strong>允许方向　左心房 → 左心室 → 主动脉</strong>
      <svg className="mtn-figure" viewBox="0 0 300 140" role="img"
        aria-label={'三处示意压力依次为 '+pressures.join('、')+'。'+names.map((n,i)=>n+explain(delta[i])).join('，')}>
        <rect x="2" y="33" width="296" height="66" rx="19" fill="#dcecf9" stroke="#93b6d6" strokeWidth="2"/>
        {['左心房','左心室','主动脉'].map((n,i)=><g key={n} textAnchor="middle" transform={'translate('+(50+i*100)+' 0)'}>
          <text y="22" fontSize="17" fill={ink}>{n}</text>
          <rect x="-23" y="44" width="46" height="44" rx="10" fill="white"/>
          <text y="74" fontSize="22" fill={i===1?blue:ink}>{pressures[i]}</text>
        </g>)}
        {delta.map((d,i)=><g key={i} transform={'translate('+(100+i*100)+' 66)'} strokeLinecap="round">
          <path d="M0 -32V-20 M0 20V32" stroke="#476581" strokeWidth="5"/>
          <path d={d>0?'M0 -20L17 -14 M0 20L17 14':'M0 -20V0 M0 20V0'} stroke={d>0?sea:ochre} strokeWidth="5"/>
          {d>0&&<path d="M-17 0H17L10 -6 M17 0L10 6" fill="none" stroke={sea} strokeWidth="3.5"/>}
          {d===0&&<circle cy="0" r="4" fill="white" stroke={ochre} strokeWidth="2"/>}
          <text y="59" fontSize="16" textAnchor="middle" fill={d>0?sea:ochre}>{i?'主动脉瓣':'二尖瓣'} · {d>0?'开':'关'}</text>
        </g>)}
      </svg>
      <div className="mtn-caption">按门的允许方向，用上游压力减去下游压力。</div>
      <div className="mtn-pair">
        {delta.map((d,i)=><Data key={names[i]} warm={d<=0} label={names[i]+' · '+explain(d)} value={pressures[i]+' − '+pressures[i+1]+' ＝ '+fmt(d)}/>)}
      </div>
    </div>
    <Range label="左心室示意压力" max={120} value={ventricle} show={String(ventricle)} change={adjust}/>
    <Picks label="直接移到一个读数" items={choices.map(String)} selected={choices.indexOf(ventricle)} choose={i=>adjust(choices[i])}/>
    <Note>{delta[0]>0?'左心房压力更高，血可以从左心房流进左心室。':
      delta[1]>0?'室压已超过主动脉压力，血可以向主动脉流出。二尖瓣挡住回流。':
      delta.includes(0)?'有一道门两边等压，缺少使它打开的正压差。模型把两道门都画成关闭。':
      '室压超过房压，仍低于主动脉压力。两道门都受到逆向压差，暂时都关着。'}
      推动血流的是压差，门只限制方向。</Note>
    <div className="mtn-rule">同单位的虚构读数。这里忽略惯性和开启门槛，正压差即开。真实的三处压力都会随时间变化。</div>
  </div>
}

function share(n:number,den:number){
  const pct=n*100/den
  return n+' ÷ '+den+(n*1000%den===0?' ＝ ':' ≈ ')+fmt(pct,1)+'%'
}
function Frequency(){
  const [point,setPoint]=useState(4)
  const [past,setPast]=useState(6)
  const [first,setFirst]=useState(3)
  const [period,setPeriod]=useState(1)
  const total=40,excluded=period?point+past:0,risk=total-point-past
  const numerator=period?first:point
  const rest=total-excluded-numerator
  return <div className="mtn">
    <div>虚构队伍共 40 人，全程无人退出。只改变“过去符合过”的人数，看哪一个比例跟着变。</div>
    <Picks label="卡片按什么口径着色" items={['期初现患','本期首次发生']} selected={period} choose={setPeriod}/>
    <div className="mtn-board">
      <div className="mtn-cohort" role="img" aria-label={'40 张卡片。排除 '+excluded+' 人。分母含 '+numerator+' 名符合者和 '+rest+' 名其余成员。'}>
        {seq(total).map(i=><i key={i} data-kind={i<excluded?'out':i<excluded+numerator?'yes':'in'}/>)}
      </div>
      <div className="mtn-row mtn-caption">
        <b className="mtn-green">实心计入分子 {numerator}</b><span>空框 {rest}</span>
        <b className="mtn-warm">打叉排除 {excluded}</b>
      </div>
      <div>分母 ＝ 实心 ＋ 空框 ＝ {numerator} ＋ {rest} ＝ <b>{total-excluded}</b> 人</div>
      <div className="mtn-pair">
        <Data label="期初现患比例" value={share(point,total)}>分母为期初全队</Data>
        <Data label="本期首次发生比例" value={share(first,risk)}>分母为 40 − {point} − {past} ＝ {risk}</Data>
      </div>
    </div>
    <div className="mtn-controls">
      <Range label="期初符合" max={10} value={point} show={point+' 人'} change={setPoint}/>
      <Range label="过去符合过，期初已不符合" max={20} value={past} show={past+' 人'} change={setPast}/>
      <Range label="本期首次符合" max={10} value={first} show={first+' 人'} change={setFirst}/>
    </div>
    <Note>{point*risk===first*total&&point!==first?'两种比例恰好相同，分子和分母却都不同。':''}
      {period?(excluded?
      '先排除期初符合的 '+point+' 人和过去符合过的另 '+past+' 人。剩余 '+risk+' 人才可能首次符合。':
      '期初无人符合，也无人有过记录，所有人都可能首次符合。'):
      '只看期初那一刻，分母是全部 40 人。过去符合但当时已不符合的人仍在分母里。'}
      {first?'首次人数固定时，能首次发生的人越少，首次发生比例越高。':'本期无人首次符合，分母仍大于零，所以首次发生比例为零。'}</Note>
    <div className="mtn-rule">两类既往记录互不重叠。假设其余人期初都可能首次符合，卡片数量只代表这支模拟队伍。</div>
  </div>
}

const radiusAt=(z:number)=>Math.sqrt(Math.max(0,25-z*z))
const sectionAt=(z:number)=>Math.abs(z)>5?'球外':Math.abs(z)===5?'切点':'直径 '+fmt(2*radiusAt(z))+' 厘米'

function Slices(){
  const [height,move]=useState(3)
  const [spacing,setSpacing]=useState(1)
  const radius=radiusAt(height),offset=11*height
  const layers=seq(5).map(i=>height+(i-2)*spacing)
  const chord=11*radius,inside=Math.abs(height)<5
  return <div className="mtn">
    <div>半径 5 厘米的实心球固定不动。上下移动橙色切面，试着在另一层找到同样大的截面。</div>
    <div className="mtn-board">
      <svg className="mtn-figure" viewBox="0 0 300 188" role="img" aria-label={'左图显示切面高度 '+signed(height)+' 厘米。右图为对应截面，'+sectionAt(height)}>
        <g textAnchor="middle" fill={ink} fontSize="17">
          <text x="74" y="18">侧面看</text><text x="226" y="18">沿竖轴俯视</text>
          <text x="74" y="181" fill={ochre}>{signed(height)} 厘米</text>
          <text x="226" y="181" fill={blue}>{sectionAt(height)}</text>
        </g>
        <g transform="translate(74 94)">
          <circle r="55" fill="#e0eefb" stroke="#89acd4" strokeWidth="2"/>
          <path d="M0 -66V66 M-61 0H61" stroke="#527a9e" strokeDasharray="4 4" fill="none" strokeWidth="1.4"/>
          {layers.filter(z=>z!==height&&Math.abs(z)<=6).map(z=>
            <path key={z} d={'M-63 '+(-11*z)+'h126'} stroke="#9aafc3" strokeWidth="1.4" strokeDasharray="3 4"/>)}
          {inside&&<path d={'M0 0V'+(-offset)+'H'+chord+'Z'} fill="#90b9ef" stroke={blue} strokeWidth="2"/>}
          <path d={'M-69 '+(-offset)+'h138'} stroke="#c66c17" strokeWidth="2"/>
          {inside&&<path d={'M'+(-chord)+' '+(-offset)+'H'+chord} stroke="#ba5807" strokeWidth="5" strokeLinecap="round"/>}
          {Math.abs(height)===5&&<circle cy={-offset} r="3.1" fill="#ba5807"/>}
          <circle r="3.5" fill={ink}/>
        </g>
        <g transform="translate(226 94)">
          <circle r="55" fill="none" stroke="#93afcd" strokeDasharray="4 4" strokeWidth="1.6"/>
          {inside?<><circle r={chord} fill="#aed3ff" stroke={blue} strokeWidth="2"/>
            <path d={'M'+(-chord)+' 0H'+chord} stroke="#ba5807" strokeWidth="3"/></>:
            Math.abs(height)===5?<circle r="3.1" fill="#ba5807"/>:
            <text y="6" textAnchor="middle" fontSize="17" fill={ink}>无交点</text>}
        </g>
      </svg>
      <div className="mtn-caption">球心为 0，向上为正。下排从低到高排五层，数字为高度（厘米）。</div>
      <div className="mtn-slices">
        {layers.map((z,i)=><span key={i} data-current={i===2}>
          <svg viewBox="0 0 48 48" role="img" aria-label={sectionAt(z)}>
            {Math.abs(z)>5?<path d="M17 24H31" stroke="#7792a8" strokeWidth="2.5"/>:
              <circle cx="24" cy="24" r={Math.max(1.8,radiusAt(z)*4.1)} fill={Math.abs(z)===5?ochre:i===2?blue:'#78a5d9'}/>}
          </svg>
          {signed(z)}
        </span>)}
      </div>
    </div>
    <Range label="中间层高度" min={-6} max={6} value={height} show={signed(height)+' 厘米'} change={move}/>
    <div className="mtn-picks">
      <button type="button" onClick={()=>move(-height)} disabled={height===0}><ArrowUpDown size={17} aria-hidden/>移到对称层</button>
      <button type="button" onClick={()=>move(0)}>穿过球心</button>
    </div>
    <div className="mtn-between">层间距<Picks label="相邻切面的间隔" items={['1 厘米','2 厘米','3 厘米']} selected={spacing-1} choose={i=>setSpacing(i+1)}/></div>
    <Note>{inside?<>截面半径的平方是 5² − {Math.abs(height)}² ＝ {25-height*height}，所以直径{Number.isInteger(radius)?'为':'约为'} {fmt(2*radius)} 厘米。
      {height===0?'球心层最大，往上或往下都会变小。':'到球心的距离相同，上下两层的截面就一样大。'}</>:
      Math.abs(height)===5?'切面恰好碰到球顶或球底，只留下一个点。':'这层离球心超过 5 厘米，整层都在球外，不能把空白当作一个小圆。'}
      改层间距只改变邻层位置。</Note>
    <div className="mtn-rule">虚线圆表示球心层大小，短横表示球外。模型只演示理想薄层的几何关系，不模拟 CT 成像和判读。</div>
  </div>
}

// Time is in tenths of a second. Positions are integer centimetres so a
// 15 cm end overhang is never lost to rounding at a zone boundary.
const handovers=[[80,1],[82,120],[78,120],[88,239]]
function RelayZoom({first,last}:{first:number,last:number}){
  const start=first<=3000-last
  const centre=start?first:last
  const edge=150+((start?0:3000)-centre)*2.5
  const border=Math.max(25,Math.min(275,edge))
  const line=start?'起线':'终线'
  const label=edge<25?line+'在左侧图外':edge>275?line+'在右侧图外':line
  const inside=start?first>=15:last<=2985
  const instant=start?'首次触棒':'独自持棒'
  return <div className="mtn-detail">
    <div className="mtn-between mtn-caption"><b>{instant}时放大</b><span>每小格 10 厘米</span></div>
    <svg className="mtn-figure" viewBox="0 -6 300 98" role="img" aria-label={instant+'时棒心在 '+fmt(centre/100)+' 米。'+line+'距棒心 '+Math.abs((start?0:3000)-centre)+' 厘米。'}>
      <rect x="25" y="25" width="250" height="32" fill="#fce7d3" rx="3"/>
      <rect x={start?border:25} y="25" width={start?275-border:border-25} height="32" fill="#c2ecde"/>
      {seq(11).map(i=><path key={i} d={'M'+(25+i*25)+' 25v36'} stroke="#86a4ac" strokeWidth="1"/>)}
      <rect x="112.5" y="33" width="75" height="16" rx="2" fill={inside?sea:ochre}/>
      <circle cx="150" cy="41" r="4" fill="white"/>
      {edge>=25&&edge<=275&&<path d={'M'+edge+' 20V59'} stroke={ink} strokeWidth="2.4"/>}
      <text x={edge<25||edge>275?150:edge} y="16" fill={ink} textAnchor="middle" fontSize="16">{label}</text>
      {[-40,0,40].map(delta=><text key={delta} x={150+delta*2.5} y="81" textAnchor="middle" fill={delta?ink:blue} fontSize="15">{fmt((centre+delta)/100)} 米</text>)}
    </svg>
  </div>
}
function Relay(){
  const [touch,setTouch]=useState(80)
  const [anchor,setAnchor]=useState(1)
  const end=touch+4
  const startCentre=anchor*10+(touch-80)*50,endCentre=startCentre+200
  const tail=startCentre-15,tip=endCentre+15
  const onTime=touch>=80&&end<=90,inZone=tail>=0&&tip<=3000
  const centreOnly=startCentre>=0&&endCentre<=3000
  const time=(t:number)=>fmt(t/10),metres=(cm:number)=>fmt(cm/100)
  const clockX=(t:number)=>39+(t-60)*4.8
  const laneX=(cm:number)=>40+cm*.061
  const example=handovers.findIndex(([a,b])=>touch===a&&anchor===b)
  const margin=Math.min(tail,3000-tip)
  const offending=tail<0?'棒尾还差 '+metres(-tail)+' 米才进区':'棒头超出终线 '+metres(tip-3000)+' 米'
  return <div className="mtn">
    <div>纸上回放一场 4 × 100 米接力。两人同时就位的时段有多长？交接期间，棒的两端也都在区内吗？</div>
    <Picks label="纸上回放" items={['靠近起线','区间中部','提早触棒','靠近终线']} selected={example}
      choose={i=>{setTouch(handovers[i][0]);setAnchor(handovers[i][1])}}/>
    <div className="mtn-board">
      <b>共同就位　8 至 9 秒</b>
      <svg className="mtn-figure" viewBox="0 0 300 190" role="img"
        aria-label={'来棒者 6 至 9 秒、接棒者 8 至 11 秒就位。交接从 '+time(touch)+' 到 '+time(end)+' 秒，整棒扫过 '+metres(tail)+' 到 '+metres(tip)+' 米。'}>
        <rect x={clockX(80)} y="24" width="48" height="82" rx="5" fill="#c2ecde"/>
        {[60,80,90,110].map(t=><g key={t} fill={ink} textAnchor="middle" fontSize="16">
          <text x={clockX(t)} y="17">{t/10}</text>
          <path d={'M'+clockX(t)+' 23V105'} stroke="#83a1bf" strokeDasharray="3 4"/>
        </g>)}
        {[[60,90],[80,110],[touch,end]].map(([a,b],i)=><g key={i}>
          <text x="14" y={45+27*i} fill={ink} textAnchor="middle" fontSize="16">{['来','接','交'][i]}</text>
          <rect x={clockX(a)} y={32+27*i} width={clockX(b)-clockX(a)} height="14" rx="4" fill={i===2?(onTime?sea:ochre):i===1?'#6099cc':blue}/>
        </g>)}
        <g transform="translate(0 133)">
          <rect x="7" y="-9" width="286" height="35" fill="#f4e7d9" rx="5"/>
          <rect x={laneX(0)} y="-9" width={laneX(3000)-laneX(0)} height="35" fill="#c2ecde"/>
          {[0,3000].map(cm=><g key={cm}>
            <path d={'M'+laneX(cm)+' -14V29'} stroke={ink} strokeWidth="2"/>
            <text x={laneX(cm)} y="49" fontSize="16" textAnchor="middle" fill={ink}>{cm/100} 米</text>
          </g>)}
          <rect x={laneX(tail)} width={laneX(tip)-laneX(tail)} height="17" fill={inZone?sea:ochre} rx="2"/>
          <path d={'M'+laneX(startCentre)+' 8.5H'+laneX(endCentre)} stroke="white" strokeWidth="2.4"/>
          {[startCentre,endCentre].map(c=><circle key={c} cx={laneX(c)} cy="8.5" r="2.1" fill="white"/>)}
        </g>
      </svg>
      <div className="mtn-caption">上图依次是来棒人、接棒人的就位时间和交接时间（秒）。下图深色块是整根棒扫过的范围，白线是棒心轨迹。</div>
      <RelayZoom first={startCentre} last={endCentre}/>
      <div className="mtn-pair">
        <Data label="首次触棒 → 独自持棒" value={time(touch)+' 至 '+time(end)+' 秒'} warm={!onTime}>{onTime?'全程共同就位':'超出共同时间'}</Data>
        <Data label="棒尾起点 → 棒头终点" value={metres(tail)+' 至 '+metres(tip)+' 米'} warm={!inZone}>{inZone?'整棒在区内':offending}</Data>
      </div>
    </div>
    <div className="mtn-controls">
      <Range label="首次触棒时间" value={touch} min={76} max={92} show={time(touch)+' 秒'} change={setTouch}/>
      <Range label="第 8 秒的棒心位置" value={anchor} max={300} show={metres(10*anchor)+' 米'} change={setAnchor}/>
    </div>
    <Note warn={!inZone||!onTime}>
      {touch<80?'接棒人尚未就位。':end>90?'交接结束时已过了共同就位时段。':'0.4 秒的交接完整落在共同时间里。'}
      {inZone?'整棒离最近边界还剩 '+metres(margin)+' 米。':(centreOnly?'棒心虽在区内，':'')+offending+'。'}
      时间和位置要分开核对。</Note>
    <div className="mtn-rule">纸上假设棒长 0.30 米，沿跑道每秒匀速前进 5 米。0.4 秒前进 2 米，棒心起止为 {metres(startCentre)}、{metres(endCentre)} 米，两端各伸出 0.15 米。此图只核对两项条件。</div>
  </div>
}

const weekdays=['一','二','三','四','五','六','日']
const initialWeek=[20,40,30,0,0,0,0]
function dayGaps(week:number[]){
  const on=seq(7).filter(i=>week[i])
  return on.slice(1).map((day,i)=>day-on[i]-1)
}
function longestRun(week:number[]){
  let longest=0,run=0
  for(const minutes of week){
    run=minutes?run+1:0
    longest=Math.max(longest,run)
  }
  return longest
}
function Week({week,mine=false}:{week:number[],mine?:boolean}){
  return <div className="mtn-stack">
    <div className="mtn-between">
      <b>{mine?'乙 · 可移动':'甲 · 原记录'}</b>
      <span className="mtn-caption">间隔 {dayGaps(week).join('、')} 天</span>
    </div>
    <div className="mtn-week" data-mine={mine}>
      {week.map((n,i)=><span key={i} aria-label={'周'+weekdays[i]+(n?' '+n+' 分钟':'无安排')}>
        <i><b style={{height:n*2.5+'%'}}/></i>
        {weekdays[i]}<strong>{n||'–'}</strong>
      </span>)}
    </div>
  </div>
}
function Recovery(){
  const [week,setWeek]=useState([20,0,40,0,30,0,0])
  const [source,choose]=useState<number|null>(null)
  const gaps=dayGaps(week),longest=longestRun(week)
  function move(to:number){
    if(source===null){
      if(week[to])choose(to)
    }else {
      const next=week.slice()
      next[to]=week[source]
      next[source]=week[to]
      setWeek(next)
      choose(null)
    }
  }
  return <div className="mtn">
    <div>两张虚构周历都有三次活动，共 90 分钟。试着移动乙的三次活动，让两段空档都恰好有两个整天。</div>
    <div className="mtn-board">
      <Week week={initialWeek}/><Week week={week} mine/>
      <div className="mtn-caption">从周一到周日，柱高表示分钟数。空档只数两次活动之间没有安排的整天。</div>
    </div>
    <div className="mtn-stack">
      <b>{source===null?'先选乙的一次活动，再选它要去的日期。':'已选周'+weekdays[source]+'的 '+week[source]+' 分钟。选空日移动，选有活动的日期互换。'}</b>
      <div className="mtn-days" role="group" aria-label="移动乙的活动">
        {week.map((n,i)=><button type="button" key={i} data-filled={n>0} aria-pressed={source===i}
          aria-label={'周'+weekdays[i]+(n?' '+n+' 分钟':' 空日')} disabled={!n&&source===null} onClick={()=>move(i)}>
          <span>周{weekdays[i]}</span><span>{n?n+'分':'空'}</span>
        </button>)}
      </div>
      <div className="mtn-picks">
        <button type="button" onClick={()=>{setWeek([0,0,0,0,20,40,30]);choose(null)}}>移到周五至周日</button>
        <button type="button" disabled={source===null} onClick={()=>choose(null)}>取消选择</button>
      </div>
    </div>
    <Note>甲乙的总时长仍相同。甲最长连续 3 天，乙最长连续 {longest} 天。
      {gaps.every(n=>n===2)?'周一、周四、周日之间各空出两整天。从周一到周日共有七天，扣掉三次活动，正好空出四天。':
        gaps.every(n=>n===0)?'两段间隔都是零。即使整个日程平移，连续天数也可以不变。':
        '乙两次间隔共 '+(gaps[0]+gaps[1])+' 天。'+(gaps[0]+gaps[1]<4?'试把首次和末次拉得更远。':'再移中间那次，让两段间隔一样长。')}</Note>
    <div className="mtn-rule">只读这一周的日期与时长。缺少强度、睡眠和感受，不能据此判断个人是否恢复充分。</div>
  </div>
}

// Both idealised force profiles have the same area. The triangular profile
// integrates to 2u² on its first half, and 1 − 2(1 − u)² on its second half.
function Buffer(){
  const [duration,setDuration]=useState(100)
  const [shape,setShape]=useState(0)
  const [progress,setProgress]=useState(50)
  const u=progress/100,seconds=duration/1000
  const average=4/seconds,peak=shape?2*average:average
  const fraction=shape?(u<=.5?2*u*u:1-2*(1-u)**2):u
  const until=4*fraction
  const x=(ms:number)=>44+ms*.92
  const y=(force:number)=>172-force*.87
  const profile=(part:number)=>{
    const right=x(duration*part)
    const last=shape?peak*2*Math.min(part,1-part):peak
    return 'M44 172 '+(shape?(part>=.5?'L'+x(duration/2)+' '+y(peak):''):'V'+y(peak))+'L'+right+' '+y(last)+'V172Z'
  }
  const clip=x(duration*u)
  return <div className="mtn">
    <div>球的初始水平动量为 ＋4 千克·米每秒，恰好停下。把时间加倍，再把方顶换成尖顶，图下面积变了吗？</div>
    <Picks label="水平合力大小随时间的形状" items={['方顶 · 恒定','尖顶 · 先升后降']} selected={shape} choose={setShape}/>
    <div className="mtn-board">
      <svg className="mtn-figure" viewBox="0 0 300 205" role="img"
        aria-label={'合力大小与时间关系。'+fmt(seconds)+' 秒内平均 '+fmt(average)+' 牛，峰值 '+fmt(peak)+' 牛，深色面积 '+fmt(until)+' 牛秒。'}>
        <text x="5" y="19" fontSize="16" fill={ink}>合力大小（牛）</text>
        {[0,40,80,120,160].map(f=><g key={f}>
          <path d={'M44 '+y(f)+'H275'} stroke="#cfdfed" strokeWidth="1.2"/>
          <text x="36" y={y(f)+5} fill={ink} fontSize="15" textAnchor="end">{f}</text>
        </g>)}
        <path d={profile(1)} fill="#b9dafb" stroke={blue} strokeWidth="2" strokeLinejoin="round"/>
        <path d={profile(u)} fill="#3374b8"/>
        <path d={'M44 172V'+y(40)+'H'+x(100)+'V172'} fill="none" stroke={ochre} strokeDasharray="5 4" strokeWidth="2.2"/>
        <path d={'M'+clip+' 32V172'} stroke={sea} strokeWidth="2"/>
        <circle cx={clip} cy="32" r="4" fill={sea}/>
        <path d="M44 27V172H282" fill="none" stroke={ink} strokeWidth="1.6"/>
        {[0,100,200].map(t=><g key={t}>
          <path d={'M'+x(t)+' 172v5'} stroke={ink} strokeWidth="1.5"/>
          <text x={x(t)} y="195" fontSize="16" fill={ink} textAnchor="middle">{t/1000}</text>
        </g>)}
        <text x="278" y="195" textAnchor="middle" fill={ink} fontSize="16">秒</text>
      </svg>
      <div className="mtn-caption">橙色虚线是 0.1 秒、40 牛的对照。深蓝面积是绿线之前已积累的冲量大小，整块蓝色面积始终为 4 牛秒。</div>
      <div className="mtn-pair">
        <Data label="全程平均合力大小" value={(duration===150?'约 ':'')+fmt(average)+' 牛'}>4 ÷ {fmt(seconds)}{duration===150?' ≈ ':' ＝ '}{fmt(average)}</Data>
        <Data label="这个模型的峰值" value={(duration===150?'约 ':'')+fmt(peak)+' 牛'} warm>{shape?'三角形面积为底乘高的一半':'长方形的高等于平均值'}</Data>
      </div>
    </div>
    <div className="mtn-controls">
      <Range label="接停所用时间" min={50} max={250} step={50} value={duration} show={fmt(seconds)+' 秒'} change={setDuration}/>
      <Range label="沿时间轴读到" max={100} step={10} value={progress} show={fmt(seconds*u,3)+' 秒'} change={setProgress}/>
    </div>
    <Note>取来球方向为正。到绿线处，水平冲量为 {fmt(-until)} 牛秒，球的水平动量从 ＋4 变为 {signed(4-until)} 千克·米每秒。
      {duration===100?'用时与对照相同，平均合力同为 −40 牛。':duration>100?'接停用时更长，平均合力的大小小于 40 牛。':'接停用时更短，平均合力的大小大于 40 牛。'}
      {shape?'尖顶峰值是平均大小的两倍。':'切换到尖顶，比较同样时间内的峰值。'}</Note>
    <div className="mtn-rule">只看水平方向，球不反弹。曲线是两种理想假设，平均值相同也无法确定实际峰值。</div>
  </div>
}

function Arc(){
  const [vx,setVx]=useState(6)
  const [up,setUp]=useState(6)
  const [frame,go]=useState(6)
  const time=frame/10,vy=up-frame
  const total=2*up
  const distance=(f:number)=>vx*f/10
  const altitude=(f:number)=>f*(2*up-f)/20
  const x=(f:number)=>32+distance(f)*19
  const y=(f:number)=>129-altitude(f)*30
  const peak=frame===up
  function lift(n:number){
    setUp(n)
    go(peak?n:Math.min(frame,2*n))
  }
  return <div className="mtn">
    <div>把模拟球停在最高点，只调水平初速。最高点的高度、到达时间和水平位置，哪些跟着变？</div>
    <div className="mtn-board">
      <svg className="mtn-figure" viewBox="0 0 300 252" role="img"
        aria-label={'第 '+fmt(time)+' 秒，水平 '+fmt(distance(frame))+' 米，相对高度 '+fmt(altitude(frame))+' 米。水平速度 '+vx+'，竖直速度 '+signed(vy)+'，单位均为米每秒。'}>
        <text x="5" y="17" fontSize="15" fill={ink}>相对高度（米）</text>
        {[0,1,2,3].map(m=><g key={m}>
          <path d={'M32 '+(129-30*m)+'H280'} stroke="#c7d9eb" strokeWidth="1.2"/>
          <text x="16" y={134-30*m} textAnchor="middle" fontSize="15" fill={ink}>{m}</text>
        </g>)}
        <path d="M32 23V129H285" stroke="#4e6e91" strokeWidth="1.7" fill="none"/>
        {[0,4,8,12].map(m=><g key={m}>
          <path d={'M'+(32+19*m)+' 129v5'} stroke={ink} strokeWidth="1.6"/>
          <text x={32+19*m} y="150" fill={ink} fontSize="15" textAnchor="middle">{m}</text>
        </g>)}
        <text x="275" y="170" fill={ink} fontSize="15" textAnchor="end">水平距离（米）</text>
        <path d={'M32 129 Q'+x(up)+' '+(129-60*altitude(up))+' '+x(total)+' 129'} stroke={blue} strokeWidth="2.5" fill="none"/>
        {seq(up+1).map(i=><circle key={i} cx={x(2*i)} cy={y(2*i)} r="3.1" fill="white" stroke={blue} strokeWidth="1.7"/>)}
        <path d={'M32 '+y(frame)+'H'+x(frame)+'V129'} stroke={ochre} strokeDasharray="4 3" fill="none" strokeWidth="1.8"/>
        <circle cx={x(frame)} cy={y(frame)} r="6.6" fill="#f6ac45" stroke="#824300" strokeWidth="1.8"/>
        <g transform="translate(37 210)" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-12 0H51 M0 -36V36" stroke="#b6cbdd" strokeWidth="1.7"/>
          {vx>0&&<path d={'M0 0H'+(4.5*vx)+'l-4 -3m4 3l-4 3'} stroke={sea} strokeWidth="3.1" fill="none"/>}
          {vy!==0&&<path d={'M0 0V'+(-4.5*vy)+'l-3 '+(3*Math.sign(vy))+'m3 '+(-3*Math.sign(vy))+'l3 '+(3*Math.sign(vy))} stroke={ochre} strokeWidth="3.1" fill="none"/>}
          <circle r="2.5" fill={ink}/>
          <text x="68" y="-9" fontSize="16" fill={sea}>水平速度　{signed(vx)} 米/秒</text>
          <text x="68" y="20" fontSize="16" fill={ochre}>竖直速度　{signed(vy)} 米/秒</text>
        </g>
      </svg>
      <div className="mtn-caption">每隔 0.2 秒标一个白点。橙球是当前时刻，下方箭头表示速度分量，向右、向上为正。</div>
      <div className="mtn-pair">
        <Data label="水平距离" value={fmt(distance(frame))+' 米'}>{vx} × {fmt(time)}</Data>
        <Data label="相对高度" value={fmt(altitude(frame))+' 米'} warm>{up} × {fmt(time)} − 5 × {fmt(time)}²</Data>
      </div>
    </div>
    <div className="mtn-picks">
      <button type="button" disabled={frame===0} onClick={()=>go(frame-1)}><ArrowLeft size={16} aria-hidden/>前一帧</button>
      <button type="button" className="mtn-accent" onClick={()=>go(up)}>到最高点</button>
      <button type="button" disabled={frame===total} onClick={()=>go(frame+1)}>后一帧<ArrowRight size={16} aria-hidden/></button>
    </div>
    <div className="mtn-controls">
      <Range label="飞行时间" value={frame} max={total} show={fmt(time)+' 秒'} change={go}/>
      <Range label="水平初速" value={vx} max={8} step={2} show={vx+' 米/秒'} change={setVx}/>
      <Range label="竖直初速" value={up} min={4} max={8} step={2} show={up+' 米/秒'} change={lift}/>
    </div>
    <Note>{peak?(vx?'到达最高点，竖直速度为零，球仍向右运动。':'球被竖直抛起。最高点时，两个速度分量恰好都为零。'):
      vy>0?'竖直速度为正，球还在上升。':'竖直速度为负，球正向下运动。'}
      重力始终向下。到顶用时 {up} ÷ 10 ＝ {fmt(up/10)} 秒，只由竖直初速和重力加速度决定。</Note>
    <div className="mtn-rule">取重力加速度 10 米/秒²，忽略空气阻力与旋转，只追踪到球返回原高度。每帧 0.1 秒，两轴绘图比例不同。</div>
  </div>
}

export const activities={
  'medicine-density':Density,
  'medicine-valves':Valves,
  'medicine-frequency':Frequency,
  'medicine-ct':Slices,
  'sports-relay':Relay,
  'sports-recovery':Recovery,
  'sports-buffer':Buffer,
  'sports-arc':Arc,
}
