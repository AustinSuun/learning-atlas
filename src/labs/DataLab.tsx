import { Fragment, useEffect, useMemo, useRef, useState, type ComponentType, type ReactNode } from 'react'
import { ArrowDown, RefreshCw, Shuffle } from 'lucide-react'
import './dataLab.css'

type Trial = {round:number}
type Tone = 'warn' | 'good' | 'base'
const seq = (n:number)=>Array.from({length:n},(_,i)=>i)
const sum = (a:number[])=>a.reduce((n,x)=>n+x,0)
const pct = (a:number,b:number)=> b ? +(100*a/b).toFixed(1)+'%' : '无分母'
const signed = (x:number)=>x>0?'+'+x:x<0?'−'+Math.abs(x):'0'
const teal='#08725e',blue='#2657aa',rust='#b14921',grid='#dbe6ef'

function workshop(title:string,swap:string,count:number,Scene:ComponentType<Trial>){
  return function DataWorkshop(){
    const [round,setRound]=useState(0)
    return <div className="dax">
      <div className="da-top">
        <strong>{title}</strong>
        <button type="button" onClick={()=>setRound(i=>(i+1)%count)}><Shuffle size={16} aria-hidden/>{swap}</button>
      </div>
      <Scene key={round} round={round}/>
    </div>
  }
}

function Note({title,children,tone='base'}:{title:string;children:ReactNode;tone?:Tone}){
  return <div className="da-note" data-tone={tone} role="status" aria-atomic="true"><b>{title}</b>{children}</div>
}

function Range({name,low,high,val,set,unit='',label}:{name:string;low:number;high:number;val:number;set:(v:number)=>void;unit?:string;label?:string}){
  return <label className="da-range">
    <span>{name}<b>{label??val+unit}</b></span>
    <input type="range" value={val} min={low} max={high} step="1" disabled={low===high} aria-label={name} aria-valuetext={label??val+unit}
      onChange={e=>set(e.currentTarget.valueAsNumber)}/>
  </label>
}

function Modes({name,items,current,set}:{name:string;items:string[];current:number;set:(i:number)=>void}){
  return <div role="group" aria-label={name} className="da-row">{items.map((text,i)=><button type="button" key={text}
    aria-pressed={current===i} onClick={()=>set(i)}>{text}</button>)}</div>
}

function Pair({a,b,first,second,alert=false}:{a:string;b:string;first:ReactNode;second:ReactNode;alert?:boolean}){
  return <div className="da-metrics">
    <div>{a}<strong>{first}</strong></div>
    <div data-alert={alert}>{b}<strong>{second}</strong></div>
  </div>
}

function Rate({label,num,total,color=teal}:{label:string;num:number;total:number;color?:string}){
  return <div className="da-line">
    <div className="da-rate"><span>{label}</span><b>{total?num+' / '+total+' = '+pct(num,total):'没有可比记录'}</b></div>
    <div className="da-rail" aria-hidden><span style={{width:(total?num*100/total:0)+'%',background:color}}/></div>
  </div>
}

// Join by store id. Each right-hand match adds a row, including historical names.
const stores=[
  {values:[12,18,25,30],names:['东街','新桥','北岸','南山']},
  {values:[34,16,42,18],names:['松园','松林','白湖','西山']},
  {values:[18,32,40,50],names:['文华','文昌','新港','南楼']},
]
function Join({round}:Trial){
  const {values,names}=stores[round]
  const [current,limit]=useState(false),[fixed,repair]=useState(false),[only,inner]=useState(false)
  const orders=values.map((cash,i)=>({store:['甲','甲','乙','丙'][i],cash,id:i+1}))
  const files=[{key:'甲',name:names[0],old:true},{key:'甲',name:names[1],old:false},{key:'乙',name:names[2],old:false}]
  if(fixed)files.push({key:'丙',name:names[3],old:false})
  const rows=orders.flatMap(order=>{
    const hit=files.filter(info=>info.key===order.store&&(!current||!info.old))
    if(!hit.length)return only?[]:[{...order,shop:'未匹配',state:'none'}]
    return hit.map(f=>({...order,shop:f.name,state:hit.length>1?'more':'one'}))
  })
  const base=sum(values),after=sum(rows.map(r=>r.cash)),copy=current?0:values[0]+values[1],loss=only&&!fixed?values[3]:0
  return <>
    <div className="da-lead">本月 4 张订单要补上店名。甲店改过名，丙店的资料还没到。切换关联规则，看看每张单出现几次。</div>
    <div className="da-sheet">
      <div className="da-orders">{orders.map(o=><span key={o.id}>{o.id} · {o.store}<b>{o.cash} 元</b></span>)}</div>
      <div className="da-match">参与匹配的店名<br/>甲 <b>{!current&&names[0]+'、'}{names[1]}</b>　乙 <b>{names[2]}</b>　丙 <b>{fixed?names[3]:'缺'}</b></div>
      <div className="da-tight">甲店已从{names[0]}改名为{names[1]}。本月订单都在改名后。</div>
      <div className="da-row">
        <button type="button" aria-pressed={current} onClick={()=>limit(!current)}>只用本月店名</button>
        <button type="button" aria-pressed={fixed} onClick={()=>repair(!fixed)}>补齐丙店资料</button>
      </div>
      <Modes name="连接方式" items={['保留每张订单','只留匹配订单']} current={Number(only)} set={v=>inner(!!v)}/>
      <div className="da-flow"><ArrowDown size={17} aria-hidden/>按店号{only?'内连接':'左连接'} · 得到 {rows.length} 行</div>
      <table aria-label="关联后按单号核对">
        <thead><tr><th>单号</th><th>店号</th><th>店名</th><th>元</th></tr></thead>
        <tbody>{rows.map(r=><tr key={r.id+r.shop} data-state={r.state}><td>{r.id}</td><td>{r.store}</td><td>{r.shop}</td><td>{r.cash}</td></tr>)}</tbody>
      </table>
      <Pair a="原表合计" b="关联后合计" first={base+' 元'} second={after+' 元'} alert={!!(copy||loss)}/>
    </div>
    <Note tone={copy||loss?'warn':fixed?'good':'base'} title={base+' ＋ '+copy+' − '+loss+' ＝ '+after+' 元'}>
      {copy?'甲店两张单各匹配两个店名，多算 '+copy+' 元。':'甲店每张单都只匹配一次。'}
      {loss?'丙店少算 '+loss+' 元。':fixed?'丙店也已补齐。':'丙店虽缺店名，左连接仍保留这笔钱。'}
      {loss&&loss===copy?'两笔误差抵消了。合计相同，逐单核对仍会发现问题。':!copy&&fixed?'逐单核对，每张都正好一行。':copy?'试着只留匹配订单，再比较总额和单号。':loss?'改用左连接，看看丙店那一单会怎样。':'补齐丙店资料后，再检查店名。'}
    </Note>
  </>
}

const contexts=[
  {what:'跑道',unit:'米',tick:20,parts:[2,5,3,6,4]},
  {what:'一小时',unit:'分钟',tick:3,parts:[3,5,4,6,2]},
  {what:'纸条',unit:'厘米',tick:5,parts:[6,3,5,2,4]},
]
function Transfer({round}:Trial){
  const {what,unit,tick,parts}=contexts[round]
  const [w,resize]=useState(parts),[picked,mark]=useState([0,1]),[at,focus]=useState(1)
  const total=tick*20,k=picked.length,taken=sum(picked.map(i=>w[i])),equal=w.every(v=>v===4)
  function shift(next:number){
    const row=w.slice()
    row[at+1]+=row[at]-next
    row[at]=next
    resize(row)
  }
  return <>
    <div className="da-lead">把{what}分成五段。点段号选取几段，再挪动分界。取两段时，实际占比会是五分之二吗？</div>
    <div className="da-sheet">
      <div className="da-rate"><b>{what}共 {total} {unit}</b><span>每格 {tick} {unit}</span></div>
      <div className="da-ruler" role="img" aria-label={w.map((v,i)=>(i+1)+'段'+v*tick+unit+(picked.includes(i)?'已选':'')).join('，')}>
        {w.map((v,i)=><span data-use={picked.includes(i)} key={i} style={{width:v*5+'%'}}>{v>=2&&i+1}</span>)}
      </div>
      <div className="da-ticks" aria-hidden/>
      <div className="da-parts">{w.map((v,i)=><button key={i} type="button" aria-pressed={picked.includes(i)} aria-label={'第'+(i+1)+'段，'+v*tick+unit}
        onClick={()=>mark(picked.includes(i)?picked.filter(j=>j!==i):[...picked,i])}>第{i+1}段<b>{v*tick}</b></button>)}</div>
      <Modes name="选择要移动的分界" items={['1｜2','2｜3','3｜4','4｜5']} current={at} set={focus}/>
      <Range name={'第 '+(at+1)+' 段调到'} val={w[at]} low={1} high={w[at]+w[at+1]-1} set={shift} label={w[at]*tick+' '+unit}/>
      <div className="da-caption">{w[at]+w[at+1]===2?'这两段都只剩一格了。请先挪动相邻的另一条分界。':<>只挪动第 {at+1}、{at+2} 段之间的线，两段合计 {(w[at]+w[at+1])*tick} {unit}。</>}</div>
      <div className="da-actions">
        <button type="button" onClick={()=>resize([4,4,4,4,4])}>改成等分</button>
        <button type="button" onClick={()=>resize(parts)}>还原分界</button>
      </div>
    </div>
    <Rate label="按段数" num={k} total={5} color={blue}/>
    <Rate label={'按'+(round===1?'时间':'长度')} num={taken*tick} total={total}/>
    <Note tone={equal?'good':taken===k*4?'base':'warn'} title={!k?'先取几段试试':k===5?'五段合起来就是整体':equal?'等分后，每段都占 20%':taken===4*k?'这次相同，换段试试':'段数相同，分量会变'}>
      {k>0&&<>{picked.map(i=>w[i]*tick).join('＋')} 共 {taken*tick} {unit}。</>}
      {equal?'只要各段一样大，取几段就能直接算占比。':k===0||k===5?'只选其中两段，再看两个百分数。':
        taken===4*k?'这几段合起来碰巧占了 '+pct(k,5)+'。把其中一段换成长度不同的另一段，看比例还相等吗？':
          '改成等分后，选中的 '+k+' 段应占 '+(k*4*tick)+' '+unit+'。试试改动后能否对上。'}
    </Note>
  </>
}

// Draw one day per week. A fixed stride links every selection to the first weekday.
const week=['一','二','三','四','五','六','日']
const patterns=[
  {days:[5,6],busy:'满座',place:'剧场',when:'周六、周日'},
  {days:[2],busy:'晚点',place:'班车',when:'周三'},
  {days:[0,3,5],busy:'补货',place:'书店',when:'周一、周四、周六'},
]
function Systematic({round}:Trial){
  const {days,busy,place,when}=patterns[round]
  const [start,setStart]=useState(1),[method,change]=useState(0)
  const [draw,save]=useState([0,1,3,5,2,6])
  const selected=method?draw:seq(6).map(()=>start-1)
  const hit=selected.filter(i=>days.includes(i)).length
  function again(){
    const roll=()=>Math.floor(Math.random()*7)
    if(method)save(seq(6).map(roll))
    else setStart(roll()+1)
  }
  return <>
    <div className="da-lead">模拟{place}连续六周的记录，每周{when}{busy}。只抽六天来估计{busy}率，试试更换起点和抽法。</div>
    <Modes name="抽样方法" items={['每隔 7 天','每周各抽一次']} current={method} set={i=>{change(i);if(i)save(seq(6).map(()=>Math.floor(Math.random()*7)))}}/>
    <div className="da-sheet">
      <div className="da-key"><span>框内为样本</span><span><i className="da-sign da-square"/>{busy}日</span></div>
      <div className="da-days" role="img" aria-label={'每周'+when+busy+'，抽中星期'+selected.map(i=>week[i]).join('、')}>
        {week.map(w=><b key={w}>{w}</b>)}
        {seq(42).map(i=><span key={i} className={days.includes(i%7)?'da-busy':''}
          data-in={selected[Math.floor(i/7)]===i%7}>{i+1}</span>)}
      </div>
      {method===0?<Range name="第一周起点" low={1} high={7} val={start} set={setStart} label={'星期'+week[start-1]}/>:
        <div className="da-caption">每周重新抽一次，各天机会相同。相邻两次不必相隔七天。</div>}
      <div className="da-actions">
        <button type="button" onClick={again}><RefreshCw size={16} aria-hidden/>{method?'重新抽六天':'随机抽起点'}</button>
      </div>
      <div className="da-caption">抽中第 {selected.map((d,i)=>i*7+d+1).join('、')} 天。</div>
    </div>
    <Rate label={'全期'+busy+'率'} num={days.length*6} total={42} color={blue}/>
    <Rate label={'样本'+busy+'率'} num={hit} total={6}/>
    <Note title={method?'重新抽签，打破同步':'六次都落在星期'+week[start-1]} tone={method?'base':'warn'}>
      {method?'六次抽签落在一周中 '+new Set(selected).size+' 个不同的位置。每周独立抽签能打破固定周期，六天的估计仍会有随机波动。':
        '编号每次加 7，样本就在日历上沿同一列往下走。即使起点随机，一次抽样也可能把'+busy+'率估成 0% 或 100%。'}
    </Note>
  </>
}

// Use a reproducible stream for a whole experiment. Different n values share the
// beginning of each sample, so changing the level never draws a different mean.
function normalMeans(seed:number,n:number,size:number,mu:number,sd:number){
  let state=seed
  const uniform=()=>{
    state=(Math.imul(1664525,state)+1013904223)>>>0
    return (state+.5)/4294967296
  }
  const data:number[]=[]
  for(let r=0;r<size;r++){
    let acc=0
    for(let j=0;j<64;j+=2){
      const radius=Math.sqrt(-2*Math.log(uniform())),angle=2*Math.PI*uniform()
      if(j<n)acc+=radius*(Math.cos(angle)+Math.sin(angle))
    }
    data.push(mu+sd*acc/n)
  }
  return data
}
const ensembles=[
  {mu:50,sd:8,unit:'克',thing:'零件质量'},
  {mu:75,sd:12,unit:'分',thing:'模拟得分'},
  {mu:120,sd:10,unit:'厘米',thing:'纸带长度'},
]
const fmt=(x:number)=>x.toFixed(2)
function Coverage({round}:Trial){
  const {mu,sd,unit,thing}=ensembles[round]
  const [index,size]=useState(0),[level,choose]=useState(1),[batch,draw]=useState(0),[times,setTimes]=useState(24)
  const n=[4,16,64][index],z=[1.644853627,1.959963985,2.575829304][level],target=[90,95,99][level]
  const se=sd/Math.sqrt(n),half=z*se
  const means=useMemo(()=>normalMeans(4729+round*1717+batch*287,n,times,mu,sd),[round,batch,n,times,mu,sd])
  const recent=means.slice(-24),last=means[times-1]
  const hits=(x:number)=>Math.abs(x-mu)<=half
  const coverage=means.filter(hits).length
  const span=Math.max(sd*3,Math.ceil(Math.max(...recent.map(x=>Math.abs(x-mu)+half))))
  const px=(v:number)=>174+148*(v-mu)/span
  return <>
    <div className="da-lead">{thing}服从正态分布，总体均值 {mu} {unit}，已知标准差 {sd} {unit}。反复独立取样，看看区间有没有盖住真值。</div>
    <Modes name="每次抽取的样本量" items={['每次 4 个','每次 16 个','每次 64 个']} current={index} set={size}/>
    <Modes name="双侧置信水平" items={['90%','95%','99%']} current={level} set={choose}/>
    <div className="da-sheet">
      <div className="da-key"><span><i className="da-sign"/>覆盖</span><span><i className="da-sign da-square"/>未覆盖</span><span>竖线为真值</span></div>
      <svg viewBox="0 0 348 222" className="da-figure" role="img" aria-label={'最近 24 轮有 '+recent.filter(hits).length+' 个区间覆盖真值，最后一轮'+(hits(last)?'覆盖':'未覆盖')}>
        {[26,100,248,322].map(x=><path d={'M'+x+' 0V221'} stroke={grid} key={x}/>)}
        <rect x={15} y={210} width={318} height={12} fill="#e4efff" rx={5}/>
        <path d="M174 0V222" stroke={blue} strokeWidth="1.8"/>
        {recent.map((x,i)=><g key={i} transform={'translate(0 '+(i*9+8)+')'}>
          <path d={'M'+px(x-half)+' 0H'+px(x+half)} stroke={hits(x)?teal:rust}
            strokeLinecap="round" strokeWidth={i===23?4:2.5}/>
          {hits(x)?<circle cx={px(x)} r="3.4" fill={teal} stroke="#fff" strokeWidth="1"/>:
            <rect x={px(x)-3.4} y="-3.4" width="6.8" height="6.8" fill={rust} stroke="#fff" strokeWidth=".8"/>}
        </g>)}
      </svg>
      <div className="da-axis"><span>{mu-span}</span><b>{mu} {unit}</b><span>{mu+span}</span></div>
      <div className="da-caption">图中只画最近 24 次，点为样本均值。底行 {fmt(last)} ± {fmt(half)}，区间约为 {fmt(last-half)} 至 {fmt(last+half)} {unit}，{hits(last)?'盖住了':'没有盖住'} {mu}。</div>
      <Range name="累计抽样次数" val={times} low={24} high={1200} set={setTimes} unit=" 次"/>
      <div className="da-actions">
        <button type="button" onClick={()=>setTimes(times===1200?24:1200)}>{times===1200?'看最初 24 次':'扩到 1200 次'}</button>
        <button type="button" onClick={()=>draw(i=>i+1)}><RefreshCw size={16} aria-hidden/>重抽一批</button>
      </div>
    </div>
    <Rate label="累计覆盖" num={coverage} total={times}/>
    <Note title={times+' 次里有 '+(times-coverage)+' 次没盖住 '+mu}>
      半宽为临界值乘标准误，{z.toFixed(3)} × {sd} ÷ √{n} ≈ {fmt(half)} {unit}。固定样本改置信水平，中心不动。每次多抽，标准误变小。
    </Note>
    <div className="da-footnote">{target}% 描述这种方法的长期覆盖率，一批的次数会波动。区间估计的是总体均值，单次观测可以落在区间外。图中按未舍入数值判断覆盖。</div>
  </>
}

// A product table gives independent attributes before selection.
const selection=[
  {a:'成绩',b:'时长',event:'奖学金',context:'成绩、服务时长',x:2,y:3},
  {a:'速度',b:'耐力',event:'入围',context:'速度、耐力',x:3,y:1},
  {a:'笔试',b:'面试',event:'录取',context:'笔试、面试',x:4,y:2},
]
function Collider({round}:Trial){
  const {a,b,event,context,x,y}=selection[round]
  const [u,raise]=useState(x),[v,set]=useState(y),[rule,filter]=useState(1)
  const before=[[u*v,u*(5-v)],[(5-u)*v,(5-u)*(5-v)]]
  const include=(i:number,j:number)=>rule===0||rule===1&&(i===0||j===0)||rule===2&&i===0||rule===3&&i===0&&j===0
  const after=before.map((r,i)=>r.map((count,j)=>include(i,j)?count:0))
  const tot=after.map(r=>sum(r)),kept=sum(tot)
  return <>
    <div className="da-lead">模拟 25 名学生，{context}两项在全体中互相独立。改动{event}条件，试着让两项看起来有关。</div>
    <Modes name="筛选谁" items={['看全体','至少一项达标','只要求'+a+'达标','两项都达标']} current={rule} set={filter}/>
    <div className="da-sheet">
      <div className="da-cross">
        <span>每点 1 人</span><span>{b}<br/>达标</span><span>{b}<br/>未达</span>
        {before.map((r,i)=><Fragment key={i}>
          <span>{a}<br/>{i?'未达':'达标'}</span>
          {r.map((count,j)=><div key={j} className="da-pool" data-off={!include(i,j)}>
            <b>{count} 人</b>
            <div className="da-dots" aria-hidden>{seq(count).map(k=><i key={k}/>)}</div>
            {!include(i,j)&&<span className="da-tight">筛掉</span>}
          </div>)}
        </Fragment>)}
      </div>
      <div className="da-grid">
        <Range name={a+'达标'} low={1} high={4} val={u} set={raise} label={u*5+' 人'}/>
        <Range name={b+'达标'} low={1} high={4} val={v} set={set} label={v*5+' 人'}/>
      </div>
      <b>留下 {kept} 人，比较各组的{b}达标率</b>
      {after.map((r,i)=><Rate key={i} label={a+(i?'未达组':'达标组')} num={r[0]} total={tot[i]} color={i?teal:blue}/>)}
    </div>
    <Note tone={rule?'warn':'good'} title={'筛选前，两组都是 '+pct(v,5)}>
      {rule===0?'每一行中，第一格占本行的比例相同。改成“至少一项达标”，看哪一格从分母消失。':
        rule===1?a+'未达标又想入选，就得靠'+b+'达标。这一行里少了 '+before[1][1]+' 个人。能力没变，筛选却制造了关联。':
        a+'未达标的一行被筛空，分母为零。这一组的比例无法计算，不能记成 0%。'}
    </Note>
    <div className="da-footnote">{rule===2?'只看一项时，另一个指标没有参与筛选。':'当两项都影响入选时，入选就是它们的共同结果。'}只改变谁被计入，不能说明{a}影响了{b}。</div>
  </>
}

const signals=[
  {target:'问题票',other:'正常票',report:'拦下',yes:[3,4,5,5,6,7,7,8,8,9],no:[1,2,2,2,3,3,4,4,5,6,6,7]},
  {target:'错别字',other:'正确字',report:'标记',yes:[2,4,5,6,7,8,8,9],no:[1,1,2,2,3,4,5,6,7,8,8,9]},
  {target:'带星图',other:'无星图',report:'圈出',yes:[4,4,5,5,6,7,8,8,9,9],no:[1,1,2,2,2,3,3,3,4,5]},
]
function Detect({round}:Trial){
  const {target,other,report,yes,no}=signals[round]
  const [limit,move]=useState(6),[penalty,price]=useState(1)
  const loss=[1,3,5][penalty]
  const rows=seq(10).map(i=>{
    const value=i+1,hits=yes.filter(x=>x>=value).length,errors=no.filter(x=>x>=value).length
    return {value,hits,errors,cost:(yes.length-hits)*loss+errors}
  })
  const {hits,errors,cost}=rows[limit-1],minimum=Math.min(...rows.map(row=>row.cost))
  const point=(n:number)=>24+(n-1)*38
  return <>
    <div className="da-lead">每个符号是一条已核实的模拟记录。横轴是可疑程度，分数达到门槛就{report}。调低门槛，看看哪两类记录会一起增加。</div>
    <div className="da-sheet">
      <div className="da-key"><span><i className="da-sign"/>{target}</span><span><i className="da-sign da-square"/>{other}</span></div>
      <svg viewBox="0 0 352 176" className="da-figure" role="img"
        aria-label={'分数范围 1 到 9，门槛 '+limit+'，'+yes.length+' 条目标中命中 '+hits+' 条，'+no.length+' 条非目标中虚报 '+errors+' 条'}>
        <rect x="4" y="5" width="344" height="145" fill="#f2f6fa" rx="8"/>
        <rect x={point(limit)-19} y="5" height="145" width={(10-limit)*38} fill="#deebff" rx="5"/>
        <path d="M4 76H348" stroke="#b4c8da" strokeWidth="2"/>
        {seq(9).map(i=><g key={i} transform={'translate('+point(i+1)+' 0)'}>
          {yes.filter(v=>v===i+1).map((_,j)=><circle key={j} cy={63-j*19} r="7.7" stroke={teal} strokeWidth="2" fill={i+1>=limit?teal:'#fff'}/>)}
          {no.filter(v=>v===i+1).map((_,j)=><rect key={j} x="-7" y={83+j*19} width="14" height="14" rx="2" stroke={rust} strokeWidth="2" fill={i+1>=limit?rust:'#fff'}/>)}
          <text y="171" fontSize="21" fontWeight="600" fill="#33536c" textAnchor="middle">{i+1}</text>
        </g>)}
        <path d={'M'+(point(limit)-19)+' 4v146'} stroke={blue} strokeWidth="3"/>
      </svg>
      <Range name={report+'门槛'} val={limit} low={1} high={10} set={move} label={limit===10?'10 分起 · 全部放过':limit+' 分起'}/>
      <div className="da-tight">竖线右侧填实，共{report} {hits+errors} 条。空心符号未{report}。</div>
      <Rate label="命中率" num={hits} total={yes.length}/>
      <Rate label="虚报率" num={errors} total={no.length} color={rust}/>
    </div>
    <div className="da-caption">虚报一次损失 1 分。试着调整漏掉一次的损失，再找最低代价的门槛。</div>
    <Modes name="漏掉一次的代价" current={penalty} set={price} items={['漏掉扣 1 分','扣 3 分','扣 5 分']}/>
    <Note tone={cost===minimum?'good':'base'} title={'损失 '+cost+' 分 · 本批最低 '+minimum+' 分'}>
      漏掉 {yes.length-hits} 条 × {loss}，再加虚报 {errors} 条。
      {cost===minimum?'当前门槛达到了本批最低损失。换一批记录，最佳门槛可能改变。':
        limit===1?'命中率和虚报率都到了 100%。把门槛往右移，试着少错拦一些。':
        limit===10?'虚报是零，目标却全漏掉了。把门槛往左移，看看能找回多少。':'看竖线旁边是哪种符号，再移动一格，比较多抓到和多误报的代价。'}
    </Note>
  </>
}

// Row-wise changes must be compared in a single, fixed direction.
const comparisons=[
  {factors:['无提示','有提示'],groups:['新手','熟手'],values:[3,7,6,8]},
  {factors:['纯文字','配图解'],groups:['短文','长文'],values:[5,7,4,8]},
  {factors:['无范例','有范例'],groups:['叙述题','推理题'],values:[4,6,7,4]},
]
function Interaction({round}:Trial){
  const {factors,groups,values}=comparisons[round]
  const [scores,edit]=useState(values)
  const [a,b,c,d]=scores,x=b-a,y=d-c,contrast=x-y
  const top=(v:number)=>188-17*v
  function setCell(index:number,n:number){
    edit(scores.map((v,i)=>i===index?n:v))
  }
  return <>
    <div className="da-lead">调整四个模拟均分，满分 10 分。先让两组提高一样多，再试试让两条线相交。</div>
    <div className="da-sheet">
      <div className="da-key">
        <span><i className="da-sign"/>{groups[0]} · 实线</span>
        <span><i className="da-sign da-square"/>{groups[1]} · 虚线</span>
      </div>
      <svg viewBox="0 0 344 202" className="da-figure" role="img"
        aria-label={groups[0]+'从 '+a+' 到 '+b+'，'+groups[1]+'从 '+c+' 到 '+d+'，两组变化相差 '+contrast+' 分'}>
        {[0,2,4,6,8,10].map(t=><g key={t}>
          <path stroke={grid} d={'M36 '+top(t)+'H324'}/>
          <text x="27" y={top(t)+6} textAnchor="end" fontSize="19" fill="#526882">{t}</text>
        </g>)}
        <path d={'M64 '+top(a)+'L290 '+top(b)} fill="none" stroke={teal} strokeWidth="4.5"/>
        <path d={'M64 '+top(c)+'L290 '+top(d)} fill="none" stroke={rust} strokeWidth="3.5" strokeDasharray="9 5"/>
        {[c,d].map((v,i)=><rect key={i} x={54+i*226} y={top(v)-10} width="20" height="20" stroke={rust} strokeWidth="3" fill="white" rx="2"/>)}
        {[a,b].map((v,i)=><circle key={i} cx={64+i*226} cy={top(v)} r="6.7" fill={teal} stroke="white" strokeWidth="1"/>)}
      </svg>
      <div className="da-axis"><b>{factors[0]}</b><b>{factors[1]}</b></div>
      <div className="da-grid">
        {scores.map((v,i)=><Range key={i} name={groups[Math.floor(i/2)]+' · '+factors[i%2]} low={0} high={10}
          val={v} set={n=>setCell(i,n)} unit=" 分"/>)}
      </div>
      <div className="da-actions">
        <button type="button" onClick={()=>edit([2,5,6,9])}>两线平行</button>
        <button type="button" onClick={()=>edit([3,8,8,5])}>两线交叉</button>
        <button type="button" onClick={()=>edit(values)}>恢复</button>
      </div>
    </div>
    <div className="da-changes">
      <Pair a={groups[0]+'变化'} b={groups[1]+'变化'} first={b+' − '+a+' = '+signed(x)} second={d+' − '+c+' = '+signed(y)}/>
    </div>
    <Note tone={contrast===0?'good':'base'} title={'变化之差　'+signed(x)+' − ('+signed(y)+') = '+signed(contrast)+' 分'}>
      {contrast===0?'两组变化相同。即使起点有高低，样本中的交互差仍是零。':
        groups[contrast>0?0:1]+'的变化量比'+groups[contrast>0?1:0]+'高 '+Math.abs(contrast)+' 分。'+((a-c)*(b-d)<0?'两组顺序也反过来了。':'即使两线没有交叉，有方向的变化量也可以不同。')}
    </Note>
    <div className="da-footnote">只看右边两个分数会混入原有差距。这里是样本均分，判断总体中是否也有交互还需估计不确定性。</div>
  </>
}

// Original cue pairs. A second round reverses the practice order with new items.
// No answers or timing data are written outside this mounted exercise.
type Card = {cue:string;number:string}
const decks=[
  [['风筝','31'],['石桥','46'],['海螺','85'],['雨伞','53'],['松果','28'],['雪山','74']],
  [['木船','67'],['围巾','13'],['月牙','42'],['铅笔','26'],['灯塔','91'],['麦穗','58']],
  [['风车','27'],['树叶','54'],['白云','36'],['信封','62'],['茶壶','49'],['木马','73']],
  [['纸鹤','82'],['池塘','95'],['竹篮','37'],['贝壳','65'],['山谷','18'],['彩旗','23']],
].map(deck=>deck.map(([cue,number])=>({cue,number})))

function RecallFields({cards,answers,place,change}:{cards:Card[];answers:string[];place:number[];change:(i:number,s:string)=>void}){
  return <div className="da-entry">{place.map(i=><label key={cards[i].cue}>{cards[i].cue}
    <input type="text" inputMode="numeric" pattern="[0-9]*" autoComplete="off" maxLength={2}
      placeholder="··" aria-label={cards[i].cue+'的两位编号'} value={answers[i]}
      onChange={e=>change(i,e.currentTarget.value.replace(/[^0-9]/g,''))}/>
  </label>)}</div>
}
function Compare({round}:Trial){
  const cards=decks[round]
  const [step,go]=useState(0),[practice,tryCode]=useState<string[]>(Array(6).fill(''))
  const [test,fill]=useState<string[]>(Array(6).fill(''))
  const [time,setTime]=useState([0,0]),[stamp,save]=useState(0)
  const panel=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    if(step===0||!panel.current)return
    const first=panel.current.querySelector<HTMLInputElement>('input')??panel.current
    first.focus({preventScroll:true})
  },[step])
  const method=round%2===0?['看着读','先回忆']:['先回忆','看着读']
  const group=step>3?1:0,part=(step-1)%3,recall=method[group]==='先回忆'
  const subset=seq(3).map(i=>group*3+i)
  const scores=[0,1].map(g=>cards.slice(g*3,g*3+3).filter((c,i)=>test[i+3*g]===c.number).length)
  const entered=step===7?test:practice
  const put=(i:number,v:string)=>(step===7?fill:tryCode)(entered.map((s,k)=>k===i?v:s))
  function advance(){
    const now=performance.now()
    if(step===0||step===3)save(now)
    if(step===3||step===6)setTime(time.map((s,i)=>i===group?(now-stamp)/1000:s))
    go(step+1)
  }
  return <>
    <div className="da-lead">记住两组词的两位编号，比较“看着读”和“先回忆再核对”。只填练习编号，离开本课就不保留作答。</div>
    <div className="da-sheet" ref={panel} tabIndex={-1} role="group" aria-label="词卡练习">
      <div className="da-progress" aria-hidden>{seq(7).map(i=><i key={i} className={step>i+1?'da-fill':step===i+1?'da-now':''}/>)}</div>
      {step===0?<div>
        <b>甲组{method[0]}，乙组{method[1]}</b>
        <div className="da-lead">每组三张卡，都分初看、练习、核对三步。每步尽量用相同时间，例如默数十五秒。最后把六个词混在一起，凭记忆填编号。</div>
        <div className="da-caption">开始后会在本页计算两组用时，不限时。换一轮会换词、交换学法顺序，并清空本轮记录。</div>
      </div>:step<=6?<div key={step}>
        <b>{group?'乙':'甲'}组 · {method[group]} · {['初看','练习','核对'][part]}</b>
        <div className="da-caption">{part===0?'先把三个词和各自的编号一起读一遍。':
          part===1?recall?'只看词，自己填编号。想不起可留空。':'再对着卡片读一次，留意每个词配的数字。':
          recall?'对照下方的正确编号，重新读一遍没想起的词。':'最后再看一次配对，检查是否混淆了编号。'}</div>
        {part===1&&recall?<RecallFields cards={cards} place={subset} answers={practice} change={put}/>:
          <div className="da-entry">{subset.map(i=><div key={i}>{cards[i].cue}
            {part===2&&recall&&<span className="da-tight">填 {practice[i]||'空'}</span>}<b>{cards[i].number}</b>
          </div>)}</div>}
      </div>:step===7?<div>
        <b>混合检查 · 凭记忆填写</b>
        <div className="da-caption">每个词只留这次作答。想不起的可空着，交卷后再看两组结果。</div>
        <RecallFields cards={cards} place={[4,0,5,2,3,1]} answers={test} change={put}/>
      </div>:<>
        <b>本轮独立答对</b>
        <Pair a={method[0]+' · '+Math.round(time[0])+' 秒'} b={method[1]+' · '+Math.round(time[1])+' 秒'}
          first={scores[0]+' / 3'} second={scores[1]+' / 3'}/>
        <table aria-label="独立作答核对">
          <thead><tr><th>组别</th><th>词</th><th>末测</th><th>原号</th><th>练习</th></tr></thead>
          <tbody>{cards.map((card,i)=><tr key={i} data-state={test[i]===card.number?'one':'more'}>
            <td>{i<3?'甲':'乙'}</td><td>{card.cue}</td><td>{test[i]||'空'}</td><td>{card.number}</td>
            <td>{method[i<3?0:1]==='先回忆'?(practice[i]||'空'):'重读'}</td>
          </tr>)}</tbody>
        </table>
        <div className="da-caption">甲组{method[0]}，乙组{method[1]}。练习栏记下核对前的尝试，得分只看末测。</div>
      </>}
      {step<8&&<div className="da-actions">
        <button type="button" className="da-primary" onClick={advance}>{['开始本轮','开始练习','查看配对','进入乙组','开始练习','查看配对','开始混合检查','交卷核对'][step]}</button>
      </div>}
    </div>
    {step===8?<Note title={scores[0]===scores[1]?'这次两组答对数相同':method[scores[0]>scores[1]?0:1]+'这次多答对 '+Math.abs(scores[0]-scores[1])+' 个'}>
      {Math.abs(time[0]-time[1])>Math.max(3,Math.max(...time)*.25)?'两组练习用时相差较多。':'两组练习用时接近。'}
      先练的一组离检查更久，六个词的难度也未必相同。换一轮对调先后，看结果是否跟着变。
    </Note>:<div className="da-caption" role="status">{step===0?'本次只比较眼下能想起多少。':step===7?'第 7 步，共 7 步。独立填写，不计练习时的回答。':'第 '+step+' 步，共 7 步。'+method[group]+'这组，要和另一组尽量等时。'}</div>}
    <div className="da-footnote">这是一次个人练习。要比较隔天保持，还需另备难度接近的材料，给两种学法相同的等待时间，再独立复查。</div>
  </>
}

export const activities={
  'data-join':workshop('逐单追查多出来的钱','换订单',stores.length,Join),
  'education-migrate':workshop('分五段，取几段','换材料',contexts.length,Transfer),
  'data-systematic':workshop('在日历上抽六天','换记录',patterns.length,Systematic),
  'data-interval':workshop('真值固定，区间移动','换总体',ensembles.length,Coverage),
  'data-conditioning':workshop('筛选前后比一比','换规则',selection.length,Collider),
  'psychology-detect':workshop('门槛定在哪里','换任务',signals.length,Detect),
  'psychology-interaction':workshop('比一比两条线的升幅','换因素',comparisons.length,Interaction),
  'education-compare':workshop('六张卡，两种学法','换一轮',decks.length,Compare),
}
