import {useState,type ComponentType,type ReactNode} from 'react'
import {Check,RotateCcw,Shuffle} from 'lucide-react'
import './decisionsLab.css'

type Scenario={sample:number}
type Tone='ok'|'warn'|'info'
const number=(n:number)=>String(Number(n.toFixed(2)))
const signed=(n:number)=>(n>0?'+':'')+number(n)
const total=(values:number[])=>values.reduce((sum,x)=>sum+x,0)
const percent=(n:number)=>Math.max(0,Math.min(100,n*100))+'%'

function Bench({names,Model}:{names:[string,string],Model:ComponentType<Scenario>}){
  const [sample,setSample]=useState(0)
  const [revision,reset]=useState(0)
  return <div className="dlab">
    <div className="dl-top">
      <strong className="dl-title">{names[sample]}</strong>
      <div>
        <button type="button" className="dl-change" onClick={()=>setSample(1-sample)}>
          <Shuffle size={15} aria-hidden="true"/>换情境 <span>{sample+1}/2</span>
        </button>
        <button type="button" aria-label="重置当前情境" title="重置当前情境" onClick={()=>reset(revision+1)}>
          <RotateCcw size={17} aria-hidden="true"/>
        </button>
      </div>
    </div>
    <Model key={sample+'-'+revision} sample={sample}/>
  </div>
}

function Note({title,tone='info',children}:{title:string,tone?:Tone,children:ReactNode}){
  return <div className="dl-status" role="status" aria-atomic="true" data-tone={tone}>
    <strong>{title}</strong>{children}
  </div>
}

function Range({label,value,min,max,step=1,set,unit}:{label:string,value:number,min:number,max:number,step?:number,set:(n:number)=>void,unit:string}){
  return <label className="dl-control">
    <span>{label}</span><b>{number(value)} {unit}</b>
    <input aria-label={label} aria-valuetext={number(value)+unit} type="range" min={min} max={max} step={step} value={value} onChange={e=>set(e.currentTarget.valueAsNumber)}/>
  </label>
}

function Metric({label,value,warn=false}:{label:string,value:string,warn?:boolean}){
  return <div data-tone={warn?'warn':undefined}><span>{label}</span><b>{value}</b></div>
}

function Bar({ratio,color='blue'}:{ratio:number,color?:'blue'|'amber'|'green'}){
  return <div aria-hidden="true" className="dl-track"><i data-tone={color} style={{left:0,width:percent(ratio)}}/></div>
}

const carts=[
  {base:79,post:6,free:95,threshold:95,discount:14,goods:['铅笔','便签','笔袋'],costs:[7,9,22]},
  {base:94,post:8,free:118,threshold:108,discount:16,goods:['胶带','彩纸','画夹'],costs:[8,6,24]},
]
function CartModel({sample}:Scenario){
  const [mask,choose]=useState(0)
  const {base,post,free,threshold,discount,goods,costs}=carts[sample]
  const quote=(bits:number)=>{
    const extra=total(costs.map((p,i)=>(bits&(1<<i))?p:0))
    const subtotal=base+extra
    const off=subtotal>=threshold?discount:0
    const shipping=subtotal>=free?0:post
    return {extra,subtotal,off,shipping,due:subtotal-off+shipping}
  }
  const original=quote(0),now=quote(mask)
  const best=Math.min(...Array.from({length:1<<goods.length},(_,i)=>quote(i).due))
  const change=now.due-original.due
  const saved=now.off+post-now.shipping
  return <>
    <div className="dl-prompt">原有商品 {base} 元。按优惠前货款满 {threshold} 元减 {discount} 元，满 {free} 元免 {post} 元运费，两项可同享。任选几件加购，试着让实付最低。</div>
    <div className="dl-choice">
      {goods.map((name,i)=>{
        const picked=!!(mask&(1<<i))
        return <button key={name} type="button" aria-pressed={picked} onClick={()=>choose(mask^(1<<i))}>
          <span>{picked&&<Check size={14} aria-hidden="true"/>} {name}</span><b>{costs[i]} 元</b>
        </button>
      })}
    </div>
    <div className="dl-box dl-receipt">
      <div className="dl-row"><b>货款 {now.subtotal} 元</b><span className="dl-small">{now.off?'已满减':'再添 '+(threshold-now.subtotal)+' 元可减'}</span></div>
      <Bar ratio={now.subtotal/threshold} color={now.off?'green':'blue'}/>
      {free!==threshold&&<>
        <div className="dl-small">{now.shipping?'距免邮还差 '+(free-now.subtotal)+' 元':'也已免邮'}</div>
        <Bar ratio={now.subtotal/free} color={now.shipping?'blue':'green'}/>
      </>}
      <table className="dl-table" aria-label="两张结账单，金额单位为元">
        <thead><tr><th>金额/元</th><th>不加购</th><th>现在</th></tr></thead>
        <tbody>
          <tr><td>货款</td><td>{base}</td><td>{now.subtotal}</td></tr>
          <tr><td>满减</td><td>0</td><td>{now.off?'−'+now.off:0}</td></tr>
          <tr><td>运费</td><td>{post}</td><td>{now.shipping}</td></tr>
          <tr><td>实付</td><td>{original.due}</td><td className="dl-blue">{now.due}</td></tr>
        </tbody>
      </table>
    </div>
    <Note title={mask===0?'先留住原来的小票':change===0?'实付没变':(change<0?'少付 ':'多付 ')+Math.abs(change)+' 元'} tone={now.due===best?'ok':change>0?'warn':'info'}>
      {!mask?'点商品加入，再点就能拿掉。只比较这次要拿出多少钱。':
        <>多拿 {now.extra} 元的货，满减和免邮共省 {now.off}＋{post-now.shipping}＝{saved} 元。
          {now.due===best?'这已经是这三件商品所有搭配中最低的付款额。还要想想加购的东西用不用得上。':
            saved<now.extra?'多拿的比优惠还贵。试把较贵的换成两件便宜的。':'再换一种搭配，看能不能少买点却仍够优惠。'}</>}
    </Note>
  </>
}
function Checkout(){return <Bench names={['文具店的小票','画材店的两道门槛']} Model={CartModel}/>}

const lines=[
  {stations:['接单','制作','打包'],minutes:[2,5,3],margin:4,wage:10,demand:27},
  {stations:['裁纸','装订','封装'],minutes:[4,3,4],margin:6,wage:12,demand:24},
]
function LineModel({sample}:Scenario){
  const {stations,minutes,margin,wage,demand}=lines[sample]
  const [crew,assign]=useState([-1,-1])
  const [orders,order]=useState(demand)
  const rates=(workers:number[])=>minutes.map((m,i)=>60/m*(1+workers.filter(s=>s===i).length))
  const capacities=rates(crew)
  const min=Math.min(...capacities),base=60/Math.max(...minutes)
  const narrow=stations.filter((_,i)=>capacities[i]===min)
  const hired=crew.filter(i=>i>=0).length
  const served=Math.min(min,orders)
  const more=served-Math.min(orders,base)
  const gain=more*margin-hired*wage
  const best=Math.max(...Array.from({length:16},(_,i)=>{
    const hires=[i%4-1,Math.floor(i/4)-1]
    const cap=Math.min(...rates(hires))
    return (Math.min(orders,cap)-Math.min(orders,base))*margin-hires.filter(s=>s>=0).length*wage
  }))
  return <>
    <div className="dl-prompt">每站原有 1 人。每请一位帮工，就在指定站另开一个同速工位。每交付一单留下 {margin} 元，每位帮工每小时花 {wage} 元。怎样派人能多赚？</div>
    <div className="dl-box">
      {crew.map((slot,k)=><div key={k} className="dl-stack" role="group" aria-label={'帮工'+(k?'乙':'甲')}>
        <strong>帮工{ k?'乙':'甲' }</strong>
        <div className="dl-chips">{['不请',...stations].map((s,j)=>
          <button type="button" key={s} aria-pressed={slot===j-1} onClick={()=>assign(crew.map((v,i)=>k===i?j-1:v))}>{s}</button>)}</div>
      </div>)}
      <Range label="每小时订单" value={orders} min={8} max={36} set={order} unit="单"/>
    </div>
    <div className="dl-box">
      <div className="dl-row"><strong>每小时产能</strong><span className="dl-small">原全线 {base} 单</span></div>
      <div className="dl-small">满条代表 {Math.max(...capacities)} 单。每站产能是 60 分钟除以单件用时，再乘本站人数。</div>
      {stations.map((s,i)=><div className="dl-bars" key={s}>
        <div className="dl-row"><span>{s} · {minutes[i]} 分/单</span><b className={capacities[i]===min?'dl-warn':''}>{capacities[i]===min?'瓶颈 ':''}{capacities[i]} 单</b></div>
        <Bar ratio={capacities[i]/Math.max(...capacities)} color={capacities[i]===min?'amber':'blue'}/>
      </div>)}
      <div className="dl-numbers">
        <Metric label="全线产能" value={min+' 单'}/><Metric label="实际交付" value={served+' 单'}/>
      </div>
    </div>
    <Note title={hired?'每小时利润变化 '+signed(gain)+' 元':'瓶颈在'+narrow.join('和')} tone={gain>0?'ok':gain<0?'warn':'info'}>
      {hired?'多交付 '+more+' 单，新增贡献 '+more*margin+' 元，减人工 '+hired*wage+' 元。':'看最短的条。'}
      {gain===best?'相同订单量下，其他安排都不会更赚钱。改变订单量，看看派人方法要不要跟着变。':
        orders<=min?'订单已能全部交付，再加人没有更多单可卖。试试少请一人。':
        narrow.length>1?'有两站同样慢。只帮其中一站，另一站仍会卡住。':
          '全线要等'+narrow[0]+'。试试把帮工调到这里，再看哪条最短。'}
    </Note>
    <div className="dl-small">按连续稳定生产计算，材料充足。各站能同时做不同单。加人让更多单并行，单独一单走完仍要 {minutes.join('＋')}＝{total(minutes)} 分钟，不含等待。</div>
  </>
}
function Bottleneck(){return <Bench names={['午市出餐线','装订车间']} Model={LineModel}/>}

function CeilingModel({sample}:Scenario){
  const [limit,setLimit]=useState(sample?8:15)
  const want=(p:number)=>sample?110-6*p:96-4*p
  const offer=(p:number)=>sample?20+3*p:4*p
  const balance=sample?10:12
  const price=Math.min(limit,balance)
  const buyers=want(price),sellers=offer(price)
  const short=buyers-sellers
  const x=(q:number)=>36+q*2.4,y=(p:number)=>175-10*(p-4)
  const line=(fn:(p:number)=>number,color:string)=>
    <line x1={x(fn(4))} y1={y(4)} x2={x(fn(18))} y2={y(18)} stroke={color} strokeWidth="3"/>
  return <>
    <div className="dl-prompt">试把最高限价往下调。先找卖家愿供和买家想买一样多的价格，再看哪一次调价让人买不到货。</div>
    <div className="dl-box">
      <Range label="最高限价" min={5} max={17} value={limit} set={setLimit} unit="元"/>
      <div className="dl-legend">
        <span className="dl-blue"><i/>需求</span><span className="dl-green"><i/>供给</span>
        <span className="dl-warn"><i className="dl-dashed"/>限价</span>
      </div>
      <svg className="dl-plot" viewBox="0 0 296 209" role="img" aria-label={'横轴为数量，纵轴为单价。供求交点在 '+balance+' 元、'+want(balance)+' 份。现价下短缺 '+short+' 份。'}>
        <text x="6" y="18">元</text>
        {[4,8,12,16].map(p=><g key={p}>
          <line x1="36" x2="276" y1={y(p)} y2={y(p)} stroke="#e1e8f2"/>
          <text x="29" y={y(p)+5} textAnchor="end">{p}</text>
        </g>)}
        <path d="M36 28V175H280" fill="none" stroke="#7589a8" strokeWidth="1.5"/>
        {[0,25,50,75,100].map(q=><text key={q} x={x(q)} y="198" textAnchor="middle">{q}</text>)}
        <text x="273" y="165">份</text>
        {line(want,'#2a57c1')}{line(offer,'#0e8268')}
        <line x1="36" y1={y(limit)} x2="276" y2={y(limit)} stroke="#b05a0a" strokeDasharray="6 4" strokeWidth="2.4"/>
        <circle cx={x(want(balance))} cy={y(balance)} r="5.5" fill="#fff" stroke="#192d4a" strokeWidth="3"/>
        {short>0&&<>
          <line x1={x(sellers)} y1={y(price)} x2={x(buyers)} y2={y(price)} stroke="#df8c36" strokeWidth="7"/>
          {[sellers,buyers].map((q,i)=><g key={q}>
            <line x1={x(q)} x2={x(q)} y1={y(price)} y2="175" stroke="#8f6931" strokeDasharray="3 2"/>
            <circle cx={x(q)} cy={y(price)} r="4" fill={i?'#2a57c1':'#0e8268'}/>
          </g>)}
        </>}
      </svg>
      <div className="dl-row"><span>黑圈 · 自由成交</span><b>{balance} 元 / {want(balance)} 份</b></div>
      <div className="dl-row"><span>现在按 {price} 元卖</span><b>最多成交 {sellers} 份</b></div>
      <div className="dl-numbers">
        <Metric label="想买" value={buyers+' 份'}/><Metric label="愿供" value={sellers+' 份'}/>
      </div>
    </div>
    <Note title={short?'短缺 '+short+' 份':limit===balance?'恰好允许均衡价成交':'限价未挡住均衡价'} tone={short?'warn':'ok'}>
      {short?'橙色线段就是 '+buyers+'−'+sellers+'＝'+short+' 份。与原均衡相比，买家多想买 '+(buyers-want(balance))+' 份，卖家却少供 '+(want(balance)-sellers)+' 份，两部分相加才是短缺。':
        '最高限价只规定不能超出多少钱。原先的 '+balance+' 元仍能成交，买卖双方都不必改数量。再降到 '+(balance-1)+' 元看看。'}
    </Note>
    <div className="dl-small">练习中每涨 1 元，需求少 {sample?6:4} 份，供给多 {sample?3:4} 份。假定其他条件不变，限价低于均衡价时都按上限卖，愿供的份数能全部售出。</div>
  </>
}
function Ceiling(){return <Bench names={['午餐限价','车票限价']} Model={CeilingModel}/>}

function CriticalModel({sample}:Scenario){
  const common=sample?2:1,finish=sample?2:1,print=sample?1:2
  const deadline=sample?9:8
  const [design,setDesign]=useState(sample?2:5)
  const [venue,setVenue]=useState(sample?7:3)
  const [shared,setShared]=useState(false)
  const names=sample?['写脚本','录音','搭舞台']:['做版面','印展板','布展厅']
  const a=design+print,b=venue,late=Math.max(a,b)
  const earliest=common+late+finish
  const end=shared?common+a+b+finish:earliest
  const branchStart=shared?common+a:common
  const phases=[
    {name:'准备',start:0,days:common},
    {name:names[0],start:common,days:design},
    {name:names[1],start:common+design,days:print,wait:shared?0:late-a},
    {name:names[2],start:branchStart,days:venue,wait:shared?0:late-b},
    {name:'联检',start:end-finish,days:finish},
  ]
  const pathName=a===b?'两条都是关键路径':a>b?'甲线决定完工日':'乙线决定完工日'
  return <>
    <div className="dl-prompt">准备 {common} 天后，甲线先{names[0]}再{names[1]}，乙线{names[2]}。两边都完成才能联检 {finish} 天。调整各项用时，最迟要在第 {deadline} 天末完成。</div>
    <div className="dl-box">
      <div className="dl-actions" role="group" aria-label="人员安排">
        <button type="button" aria-pressed={!shared} onClick={()=>setShared(false)}>两组并行</button>
        <button type="button" aria-pressed={shared} onClick={()=>setShared(true)}>同组轮做</button>
      </div>
      <Range label={'甲 · '+names[0]} min={1} max={7} value={design} set={setDesign} unit="天"/>
      <Range label={'乙 · '+names[2]} min={1} max={8} value={venue} set={setVenue} unit="天"/>
      <div className="dl-line"/>
      <div className="dl-row"><strong>从第 1 天起</strong><span className="dl-flag">每格 1 天</span></div>
      {phases.map(({name,start,days,wait},i)=>{
        const critical=shared||i===0||i===4||(i===3?b>=a:a>=b)
        return <div key={name} className="dl-bars">
          <div className="dl-row"><span>{name} · {days} 天</span><span className="dl-small">{wait?'余 '+wait+' 天 · ':''}第 {start+days} 天末完成</span></div>
          <div className="dl-track" aria-hidden="true">
            <i data-tone={critical?'blue':'green'} style={{left:percent(start/end),width:percent(days/end)}}/>
            {!!wait&&<i data-tone="slack" style={{left:percent((start+days)/end),width:percent(wait/end)}}/>}
            <i style={{left:0,width:'100%',background:'repeating-linear-gradient(to right, transparent 0 calc('+100/end+'% - 1px), #ffffffde calc('+100/end+'% - 1px) '+100/end+'%)'}}/>
          </div>
        </div>
      })}
      <div className="dl-small">{shared?'同组先做完甲线，再转去乙线。':'蓝条是关键任务，绿条较早做完，斜纹是这条支线余下的时间。'}</div>
    </div>
    <Note title={'共 '+end+' 天 · '+(end>deadline?'超期 '+(end-deadline)+' 天':end===deadline?'刚好按期':'提前 '+(deadline-end)+' 天')} tone={end>deadline?'warn':'ok'}>
      {shared?'同组要依次做完两线，'+common+'＋'+a+'＋'+b+'＋'+finish+'＝'+end+' 天。换两组能省 '+(end-earliest)+' 天。':
        pathName+'。甲要 '+design+'＋'+print+'＝'+a+' 天，乙要 '+b+' 天。并行取较长的 '+late+' 天，再加准备和联检。'+
        (a===b?'只缩短一条线，另一条仍要这么久。':'较短的线可以晚 '+Math.abs(a-b)+' 天，超过这段余量才会推迟联检。')}
    </Note>
  </>
}
function Critical(){return <Bench names={['赶上开幕日','赶上演出日']} Model={CriticalModel}/>}

const plans=[
  {first:[1100,900,400],second:[1100,100,1260],rate:5},
  {first:[1000,900,250],second:[1200,200,1200],rate:12},
]
function ValueModel({sample}:Scenario){
  const {first,second,rate}=plans[sample]
  const [interest,setInterest]=useState(rate)
  const [defer,setDefer]=useState(false)
  const [picked,select]=useState(0)
  const year=defer?3:2
  const factor=1+interest/100
  const quotes=[first,second].map(([cost,y1,end],i)=>{
    const n=i?year:2
    const present1=y1/factor,final=end/factor**n
    return {cost,y1,end,n,present1,final,npv:present1+final-cost}
  })
  const [a,b]=quotes
  const options=[a.npv,b.npv,0]
  const names=['方案甲','方案乙','不投资']
  const best=Math.max(...options)
  const delta=best-options[picked]
  const optimal=names.filter((_,i)=>Math.abs(options[i]-best)<1e-7).join('、')
  const present=(x:number)=>x.toFixed(2)
  return <>
    <div className="dl-prompt">两项设备方案只能选一个，也能都不买。今天付清设备款，以后只在年末净收款。先试选，再改变年折现率或乙的尾款日期，看看何时该改选。</div>
    <div className="dl-box">
      <Range label="年折现率" min={0} max={25} step={0.5} value={interest} set={setInterest} unit="%"/>
      <div className="dl-actions" role="group" aria-label="乙的尾款时间">
        <button type="button" aria-pressed={!defer} onClick={()=>setDefer(false)}>乙第 2 年收尾款</button>
        <button type="button" aria-pressed={defer} onClick={()=>setDefer(true)}>改到第 3 年</button>
      </div>
      <table className="dl-table" aria-label="设备投资现金流及现值，金额单位为元">
        <thead><tr><th>金额/元</th><th>甲</th><th>乙</th></tr></thead>
        <tbody>
          <tr><td>今天</td><td>−{a.cost}</td><td>−{b.cost}</td></tr>
          <tr><td>1 年末</td><td>{a.y1}</td><td>{b.y1}</td></tr>
          <tr><td>2 年末</td><td>{a.end}</td><td>{defer?0:b.end}</td></tr>
          {defer&&<tr><td>3 年末</td><td>0</td><td>{b.end}</td></tr>}
          <tr><td>首款现值</td><td>{present(a.present1)}</td><td>{present(b.present1)}</td></tr>
          <tr><td>尾款现值</td><td>{present(a.final)}</td><td>{present(b.final)}</td></tr>
          <tr data-mark="true"><td>净现值</td><td>{present(a.npv)}</td><td>{present(b.npv)}</td></tr>
        </tbody>
      </table>
      <div className="dl-small">乙的尾款 {b.end} 元，往回折 {b.n} 次，每次除以 {numberAtRate(factor)}。{[1,2,3].slice(0,b.n).map(n=>present(b.end/factor**n)).join(' → ')} 元。两笔现值相加再扣投入，最后按分显示。</div>
    </div>
    <div className="dl-chips" role="group" aria-label="设备投资决定">
      {names.map((name,i)=><button key={name} type="button" aria-pressed={picked===i} onClick={()=>select(i)}>{name}</button>)}
    </div>
    <Note title={delta<1e-7?'当前选择达到最高净现值':'改选'+optimal+'可多得 '+present(delta)+' 元现值'} tone={delta<1e-7?'ok':'info'}>
      {best<1e-7?'不投资的净现值为零。账面收回的钱即使更多，折回今天也未必够买设备。':
        optimal+'的净现值最高，为 '+present(best)+' 元。'+(interest===0?'折现率为零，只延后乙的回款不会改变结果。':'同一笔款越晚收到，折回今天越少。')}
      假定风险相同、资金够用，回款只是估计。
    </Note>
  </>
}
function numberAtRate(factor:number){return String(Number(factor.toFixed(3)))}
function NetValue(){return <Bench names={['设备更新 · 同价方案','设备更新 · 不同投入']} Model={ValueModel}/>}

type Payoff=[number,number]
const markets:{moves:[string,string],matrix:Payoff[][],story:string}[]=[
  {moves:['不投','投放'],matrix:[[[6,6],[2,8]],[[8,2],[4,4]]],
    story:'两家店各自决定是否投放广告。广告费已经扣过。试着让两家都不会仅靠自己改主意就多赚。'},
  {moves:['圆盒','方盒'],matrix:[[[8,5],[3,3]],[[2,2],[5,8]]],
    story:'两家店各自选包装。同款可分摊设备费，但两家擅长的款式不同。试着找出两种谁都不想单独更改的搭配。'},
]
function StrategyModel({sample}:Scenario){
  const {moves,matrix,story}=markets[sample]
  const [[row,col],choose]=useState<Payoff>(sample?[0,1]:[0,0])
  const [east,west]=matrix[row][col]
  const advantage=[matrix[1-row][col][0]-east,matrix[row][1-col][1]-west]
  const stable=advantage.every(d=>d<=0)
  const both=matrix[1-row][1-col]
  const alternatives:Payoff[]=[[1-row,col],[row,1-col]]
  const current=[row,col]
  return <>
    <div className="dl-prompt">{story}</div>
    <div className="dl-box">
      <div className="dl-row"><b className="dl-blue">东店选行</b><b className="dl-green">西店选列</b></div>
      <div className="dl-small">点格子摆出起局。每格左数为东店收益，右数为西店收益，单位为百元。</div>
      <div className="dl-matrix" role="group" aria-label="两店的收益表">
        <span aria-hidden="true">行/列</span>{moves.map(m=><span key={m}>{m}</span>)}
        {matrix.map((line,i)=>[
          <span key={moves[i]}>{moves[i]}</span>,
          ...line.map(([x,y],j)=><button type="button" key={i+'-'+j} aria-pressed={row===i&&col===j}
            aria-label={'东店'+moves[i]+'得'+x+'，西店'+moves[j]+'得'+y} onClick={()=>choose([i,j])}>
            <b className="dl-blue">{x}</b>，<b className="dl-green">{y}</b>
          </button>),
        ])}
      </div>
      <div className="dl-line"/>
      <div className="dl-row"><b>一次只改一家</b><span className="dl-small">另一家照旧</span></div>
      <div className="dl-shift">
        {['东店','西店'].map((s,k)=><button key={s} type="button" onClick={()=>choose(alternatives[k])}>
          {s}改为{moves[1-current[k]]}<span>{[east,west][k]} → {[east,west][k]+advantage[k]}（{signed(advantage[k])}）</span>
        </button>)}
      </div>
    </div>
    <Note title={stable?'找到了纯策略纳什均衡':'还有店能靠单独改选多赚'} tone={stable?'ok':'info'}>
      {stable?'对方不动时，东店改选会少得 '+(-advantage[0])+'，西店改选会少得 '+(-advantage[1])+'。':
        advantage.map((v,i)=>v>0?(i?'西':'东')+'店独自换招可多得 '+v+'。':'').join('')}
      {stable&&both[0]>east&&both[1]>west?'若两家一起改，双方反而都能多赚。均衡只检查单方改选。':
        stable?'再点对角的格子，检查另一组搭配。':'只比较改选那家店自己的收益。'}
    </Note>
    <div className="dl-small">只看这一次的收益，双方不能替对方作决定。若单独改选只能打平，也不破坏均衡。</div>
  </>
}
function Strategy(){return <Bench names={['街角的广告牌','共用包装设备']} Model={StrategyModel}/>}

function OrderModel({sample}:Scenario){
  const annual=sample?1800:1200,fee=sample?20:30,holding=sample?3.2:5
  const [quantity,order]=useState(sample?60:240)
  const [reference,pin]=useState(quantity)
  const [show,reveal]=useState(false)
  const setup=(q:number)=>annual/q*fee
  const stock=(q:number)=>q/2*holding
  const cost=(q:number)=>setup(q)+stock(q)
  const optimal=Math.round(Math.sqrt(2*annual*fee/holding))
  const delta=cost(quantity)-cost(reference)
  const x=(q:number)=>49+221*(q-30)/330,y=(amount:number)=>161-amount*0.103
  const curve=(fn:(n:number)=>number)=>Array.from({length:111},(_,i)=>x(30+3*i)+','+y(fn(30+3*i))).join(' ')
  const right=quantity>190
  return <>
    <div className="dl-prompt">一年用 {annual} 件，每次下单花 {fee} 元，每件保管一年花 {holding} 元。挑一个批量，把两项年费用之和压到最低。</div>
    <div className="dl-box">
      <Range label="每次订货" value={quantity} min={30} max={360} step={10} set={order} unit="件"/>
      <div className="dl-legend">
        <span className="dl-blue"><i/>订货费</span><span className="dl-green"><i className="dl-dashed"/>持有费</span><span className="dl-warn"><i/>合计</span>
      </div>
      <svg className="dl-plot" viewBox="0 0 297 197" role="img" aria-label={'横轴为每批件数，纵轴为年费用。订货费随批量下降，持有费随批量上升。当前合计 '+number(cost(quantity))+' 元。'}>
        <text x="6" y="18">元</text>
        {[0,600,1200].map(amount=><g key={amount}>
          <text x="43" y={y(amount)+5} textAnchor="end">{amount}</text>
          <line x1="49" x2="270" y1={y(amount)} y2={y(amount)} stroke="#dce5f1"/>
        </g>)}
        <path d="M49 18V161H272" fill="none" stroke="#7c8da9" strokeWidth="1.5"/>
        <polyline points={curve(setup)} fill="none" stroke="#2a57c1" strokeWidth="2.5"/>
        <polyline points={curve(stock)} fill="none" stroke="#13836d" strokeWidth="2.5" strokeDasharray="6 4"/>
        <polyline points={curve(cost)} fill="none" stroke="#ae5813" strokeWidth="3.2"/>
        {[30,120,240,360].map(q=><text key={q} x={x(q)} y="185" textAnchor="middle">{q}</text>)}
        <text x="277" y="158">件</text>
        {show&&<circle cx={x(optimal)} cy={y(cost(optimal))} r="9" fill="none" stroke="#0c6956" strokeWidth="2.5"/>}
        <line x1={x(quantity)} x2={x(quantity)} y1={y(cost(quantity))} y2={161} stroke="#233951" strokeDasharray="4 3" strokeWidth="1.7"/>
        <circle cx={x(quantity)} cy={y(cost(quantity))} r="5.4" fill="#293e5f" stroke="white" strokeWidth="1.5"/>
        <text x={x(quantity)+(right?-6:6)} y={y(cost(quantity))-9} textAnchor={right?'end':'start'}>{number(cost(quantity))}</text>
      </svg>
      <div className="dl-row"><span>年订货费</span><b className="dl-blue">{number(setup(quantity))} 元</b></div>
      <div className="dl-small">{annual} ÷ {quantity} × {fee}，平均每年订 {number(annual/quantity)} 次</div>
      <div className="dl-row"><span>年持有费</span><b className="dl-green">{number(stock(quantity))} 元</b></div>
      <div className="dl-small">每批从 {quantity} 件用到零，平均存 {quantity/2} 件，再乘 {holding} 元。</div>
      <div className="dl-line"/>
      <div className="dl-row"><strong>合计 {number(cost(quantity))} 元</strong><span className="dl-small">对比 {reference} 件/批 · {number(cost(reference))} 元</span></div>
      <div className="dl-actions">
        <button type="button" onClick={()=>pin(quantity)}>记下这批量</button>
        <button type="button" aria-pressed={show} onClick={()=>reveal(!show)}>{show?'隐藏最低点':'标出最低点'}</button>
      </div>
    </div>
    <Note title={quantity===optimal?'正好达到最低年费用':delta===0?'与记下的方案费用相同':(delta<0?'每年少花 ':'每年多花 ')+number(Math.abs(delta))+' 元'} tone={quantity===optimal?'ok':delta>0?'warn':'info'}>
      {show?'两项年费用相等时最低。2×'+annual+'×'+fee+'÷'+holding+'＝'+optimal**2+'，开平方得每批 '+optimal+' 件。':
        quantity===optimal?'这时两项费用正好相等。把批量加倍，少付的订货费能抵过多出的持有费吗？':
          quantity<optimal?'订货费较高。试往右移，少下几次单。':'持有费较高。试让每批少进一些，看看合计怎样变。'}
    </Note>
    <div className="dl-small">假设均匀用货、整批及时补到、无折扣、不缺货。次数按多年平均折算，允许小数。单价不变，全年购货款与批量无关。</div>
  </>
}
function Orders(){return <Bench names={['书店的书套','画室的颜料']} Model={OrderModel}/>}

type Point=[number,number]
function WorkshopModel({sample}:Scenario){
  const material=sample?8:6,hours=sample?11:8
  const b=sample?3:2
  const [[aQty,bQty],move]=useState<Point>(sample?[3,4]:[4,0])
  const [a,setA]=useState(sample?4:3)
  const vertices:Point[]=[[0,0],[hours/2,0],[hours-material,2*material-hours],[0,material]]
  const value=([x,y]:Point)=>a*x+b*y
  const best=Math.max(...vertices.map(value))
  const actual=value([aQty,bQty])
  const used=2*aQty+bQty,mass=aQty+bQty
  const legal=used<=hours&&mass<=material
  const tied=vertices.filter(v=>value(v)===best).length>1
  const x=(n:number)=>30+24*n,y=(n:number)=>226-24*n
  const point=([a,b]:Point)=>x(a)+','+y(b)
  const band=([m,n]:Point,c:string)=><line x1={x(m)} y1={y(0)} x2={x(0)} y2={y(n)} stroke={c} strokeWidth="2.5"/>
  const cap=9
  const left=Math.max((actual-b*cap)/a,0),right=Math.min(actual/a,cap)
  const tiedLabel=tied?'两处相邻角点都最好，连接它们的线段上也能达到同样贡献。':'试改甲的每吨贡献，看看最优点何时换到相邻角点。'
  return <>
    <div className="dl-prompt">甲、乙每吨各耗 1 吨原料，甲用机器 2 小时，乙用 1 小时。乙每吨贡献 {b} 千元。点角点或拖动产量，在 {material} 吨原料和 {hours} 小时内尽量多赚。</div>
    <div className="dl-box">
      <Range label="甲每吨贡献" min={1} max={7} step={0.5} value={a} set={setA} unit="千元"/>
      <div className="dl-legend">
        <span className="dl-blue"><i/>原料上限</span><span className="dl-warn"><i/>机时上限</span><span className="dl-green"><i className="dl-dashed"/>等贡献线</span>
      </div>
      <svg className="dl-plot" viewBox="0 0 270 263" role="img" aria-label={'横轴甲、纵轴乙，浅绿区域内可行。当前甲 '+aQty+' 吨、乙 '+bQty+' 吨，'+(legal?'可行':'超出资源上限')+'。'}>
        {Array.from({length:10},(_,i)=><g key={i}>
          <line x1={x(i)} x2={x(i)} y1={y(0)} y2={y(cap)} stroke="#e3ebf6"/>
          <line x1={x(0)} x2={x(cap)} y1={y(i)} y2={y(i)} stroke="#e3ebf6"/>
          {i%2===0&&<><text textAnchor="middle" x={x(i)} y="248">{i}</text>
            {i>0&&<text x="20" y={y(i)+5} textAnchor="end">{i}</text>}</>}
        </g>)}
        <polygon points={vertices.map(point).join(' ')} fill="#b3e9d5" fillOpacity="0.7"/>
        <path d="M30 10V226H248" fill="none" stroke="#7489a9" strokeWidth="1.5"/>
        <text x="5" y="23">乙</text><text x="247" y="248">甲</text>
        {band([material,material],'#2757be')}
        <line x1={x(hours/2)} y1={y(0)} x2={x(Math.max((hours-cap)/2,0))} y2={y(Math.min(cap,hours))} stroke="#b4601d" strokeWidth="2.6"/>
        <line x1={x(left)} y1={y((actual-a*left)/b)} x2={x(right)} y2={y((actual-a*right)/b)}
          stroke="#127161" strokeWidth="2.6" strokeDasharray="6 4"/>
        {vertices.map(point=><circle key={String(point)} cx={x(point[0])} cy={y(point[1])} r="4" fill="white" stroke="#27577d" strokeWidth="2"/>)}
        <circle cx={x(aQty)} cy={y(bQty)} r="7" fill={legal?'#125c4e':'#ae360c'} stroke="white" strokeWidth="2"/>
      </svg>
      <div className="dl-small">浅绿区域含边界，横轴甲、纵轴乙，单位为吨。虚线上的产量组合贡献相同。</div>
      <div className="dl-chips" role="group" aria-label="把生产点移到角点">
        {vertices.map(v=><button key={String(v)} type="button" aria-label={'角点，甲'+v[0]+'吨，乙'+v[1]+'吨'}
          aria-pressed={aQty===v[0]&&bQty===v[1]} onClick={()=>move(v)}>（{v.join('，')}）</button>)}
      </div>
      <Range label="甲产量" value={aQty} min={0} max={material} step={0.5} set={n=>move([n,bQty])} unit="吨"/>
      <Range label="乙产量" value={bQty} min={0} max={material} step={0.5} set={n=>move([aQty,n])} unit="吨"/>
      <div className="dl-numbers">
        <Metric label={'原料上限 '+material+' 吨'} value={mass+' 吨'} warn={mass>material}/>
        <Metric label={'机时上限 '+hours+' 小时'} value={used+' 小时'} warn={used>hours}/>
      </div>
    </div>
    <Note title={legal?'贡献 '+actual+' 千元'+(best===actual?' · 已达最高':''):'排产不可行'} tone={!legal?'warn':best===actual?'ok':'info'}>
      {legal?<>{a}×{aQty}＋{b}×{bQty}＝{actual}。{best===actual?tiedLabel:
        '可行角点中还有更高的，总贡献能再多 '+(best-actual)+' 千元。先比两条上限相交的角点和只做一种的角点。'}</>:
        <>{mass>material?'原料还缺 '+(mass-material)+' 吨。':''} {used>hours?'机时还缺 '+(used-hours)+' 小时。':''}这个方案做不出来，不能把 {actual} 千元当作可实现的贡献。</>}
    </Note>
    <div className="dl-small">假设可按连续吨数生产，每吨消耗和贡献不变，产出都能卖掉。滑杆每次移动半吨，这两题的角点都能取到。</div>
  </>
}
function Corners(){return <Bench names={['六吨原料怎么分','八吨原料与十一小时']} Model={WorkshopModel}/>}

export const activities={
  'economics-checkout':Checkout,
  'management-bottleneck':Bottleneck,
  'economics-ceiling':Ceiling,
  'management-critical':Critical,
  'economics-npv':NetValue,
  'economics-strategy':Strategy,
  'management-eoq':Orders,
  'management-corner':Corners,
}
