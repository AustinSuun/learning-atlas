import {useState,type ReactNode} from 'react'
import {ArrowLeftRight,ChevronRight,Shuffle,Undo2} from 'lucide-react'
import './thinkingLab.css'

const seq=(n:number)=>Array.from({length:n},(_,i)=>i)
const fmt=(n:number,k=3)=>Number(n.toFixed(k)).toString().replace('-','−')
const pct=(v:number)=>fmt(v*100,1)+'%'
type Mood='warn'|'good'|'normal'

function Scene({title,aim,children}:{title:string,aim:string,children:ReactNode}){
  return <div className="tl-lab">
    <div className="tl-heading"><strong>{title}</strong><div>{aim}</div></div>
    {children}
  </div>
}
function Status({mode='normal',children}:{mode?:Mood,children:ReactNode}){
  return <div role="status" aria-atomic="true" className="tl-status" data-mode={mode}>{children}</div>
}
function Options({label,items,selected,onPick}:{label:string,items:string[],selected:number,onPick:(n:number)=>void}){
  return <div className="tl-controls" aria-label={label} role="group">{items.map((x,i)=>
    <button type="button" key={x} aria-pressed={selected===i} onClick={()=>onPick(i)}>{x}</button>)}</div>
}
function Scale({label,value,min,max,onPick,display=String(value)}:{
  label:string,value:number,min:number,max:number,onPick:(n:number)=>void,display?:string
}){
  return <div>
    <div className="tl-linear"><b>{label}</b><strong className="tl-num">{display}</strong></div>
    <div className="tl-range">
      <button type="button" aria-label={'减小'+label} disabled={value<=min} onClick={()=>onPick(value-1)}>−</button>
      <input type="range" min={min} max={max} aria-label={label} aria-valuetext={display} value={value} step={1} onChange={e=>onPick(e.currentTarget.valueAsNumber)}/>
      <button type="button" aria-label={'增大'+label} disabled={value>=max} onClick={()=>onPick(value+1)}>＋</button>
    </div>
  </div>
}
function Bar({value,alt=false}:{value:number,alt?:boolean}){
  return <div className="tl-track" data-alt={alt} aria-hidden="true"><i style={{width:value*100+'%'}}/></div>
}

// 只模拟下列两条固定表达式，不执行文本。
function ShortCircuit(){
  const [people,change]=useState(0)
  const [operator,choose]=useState(0)
  const [reversed,flip]=useState(false)
  const [cursor,go]=useState(0)
  const isAnd=operator===0
  const name=isAnd?'and':'or'
  const guard={source:isAnd?'people > 0':'people == 0',value:isAnd?people>0:people===0,math:people+(isAnd?' > 0':' == 0')}
  const division={source:'9 / people >= 2',value:people?9/people>=2:null,math:people?'9 ÷ '+people+' = '+fmt(9/people):'9 ÷ 0'}
  const [first,second]=reversed?[division,guard]:[guard,division]
  const skip=first.value===null||(isAnd?!first.value:first.value)
  const finished=cursor>=(skip?1:2)
  const result=skip?first.value:second.value
  const literal=(v:boolean|null)=>v===null?'除零错误':v?'True':'False'
  return <Scene title="右边这次会执行吗？" aim="9 本书分给几个人？先试 0 人，走一步，再调换条件。改条件会回到判断前。">
    <div className="tl-split">
      <div className="tl-stack">
        <Scale label="人数 people" value={people} min={0} max={6} onPick={n=>{change(n);go(0)}}/>
        <Options label="逻辑运算" items={['and（与）','or（或）']} selected={operator} onPick={n=>{choose(n);go(0)}}/>
        <div className="tl-mid"><button type="button" onClick={()=>{flip(!reversed);go(0)}}><ArrowLeftRight size={16} aria-hidden="true"/>调换条件</button></div>
        <small>{isAnd?'判断人数为正且每人至少能分到两本。':'判断无人领书，或每人至少能分到两本。'}</small>
      </div>
      <div className="tl-scene">
        <div className="tl-info"><div className="tl-code">{first.source} <b>{name}</b> {second.source}</div></div>
        {[first,second].map((term,i)=>{
          const done=cursor>i
          const omit=i===1&&finished&&skip
          return <div key={i} className="tl-eval" data-done={done} data-skip={omit} data-err={done&&term.value===null}>
            <div className="tl-row"><small>{i===0?'左侧':'右侧'}</small><b>{done?literal(term.value):omit?'跳过':'待执行'}</b></div>
            <div className="tl-code">{done?term.math:term.source}</div>
          </div>
        })}
        <div className="tl-controls">
          <button type="button" aria-label="上一步" disabled={!cursor} onClick={()=>go(cursor-1)}><Undo2 size={16} aria-hidden="true"/></button>
          <button type="button" className="tl-primary" disabled={finished} onClick={()=>go(cursor+1)}>{finished?'判断结束':cursor?'执行右侧':'执行左侧'}<ChevronRight size={16} aria-hidden="true"/></button>
        </div>
      </div>
    </div>
    <Status mode={!finished?'normal':result===null?'warn':'good'}>{!cursor?'从左向右计算。'+(isAnd?'and 遇到假就停。':'or 遇到真就停。'):
      !finished?'左侧是 '+literal(first.value)+'，还不能决定整式的真假。继续看右侧。':
      result===null?'先算了 9 ÷ 0，程序在这里报错，后面的判断来不及保护它。把人数检查放回左边试试。':
      skip?'左侧的 '+literal(first.value)+' 已经决定 '+name+' 的结果，右侧没有执行。'+(!reversed?'因此没有发生除零。':'调低人数，观察先除法的风险。'):
      '两侧都算完了，整式为 '+literal(result)+'。每人能分到的平均本数'+(people<=4?'达到':'低于')+' 2。'}</Status>
  </Scene>
}

const packages=[[2,3,5,8],[1,4,6,9]]
const initialLabels=[[false,false,true,true],[false,true,false,true]]
function Threshold(){
  const [sample,switchData]=useState(0)
  const [cut,setCut]=useState(7)
  const [labels,mark]=useState(initialLabels[0])
  const sizes=packages[sample]
  const errors=seq(9).map(i=>sizes.filter((d,j)=>(d>=i+1)!==labels[j]).length)
  const low=Math.min(...errors)
  const winners=seq(9).filter(i=>errors[i]===low).map(i=>i+1)
  const misses=sizes.filter((d,j)=>(d>=cut)!==labels[j])
  return <Scene title="试出少分错的厚度门槛" aim="厚度达到门槛就进大箱。移动门槛看错误数，点卡片还能改真实标签。">
    <div className="tl-sample-cards">{sizes.map((d,i)=>{
      const predicted=d>=cut
      const bad=predicted!==labels[i]
      return <button type="button" key={d} data-miss={bad} aria-label={'厚度 '+d+'，标签'+(labels[i]?'大箱':'小箱')+'，点按更改'} onClick={()=>mark(labels.map((v,k)=>i===k?!v:v))}>
        <svg viewBox="0 0 68 52" aria-hidden="true" strokeLinejoin="round" stroke="#825534" strokeWidth="1.8">
          <path fill="#edac62" d={'M12 44h32l12-6v-'+d*3+'H12Z'}/>
          <path fill="#ffd893" d={'M12 44v-'+d*3+'l12-6h32l-12 6v'+d*3+'Z'}/>
          <path fill="none" d={'M12 '+(44-d*3)+'h32l12-6M44 44v-'+d*3}/>
          <path fill="none" stroke="#38699d" d={'M5 44v-'+d*3+'m-3 0h6M2 44h6'}/>
        </svg>
        <b>厚度 {d}</b><span>标签{labels[i]?'大':'小'} · 猜{predicted?'大':'小'}</span>
        <span className={bad?'tl-amber':'tl-green'}>{bad?'分错':'相符'}</span>
      </button>
    })}</div>
    <div className="tl-split">
      <div className="tl-stack">
        <Scale label="大箱门槛" min={1} max={9} value={cut} onPick={setCut}/>
        <div className="tl-mid"><button type="button" onClick={()=>{switchData(1-sample);mark(initialLabels[1-sample])}}><Shuffle size={16} aria-hidden="true"/>换一组包裹</button></div>
      </div>
      <div className="tl-scene">
        <strong>每种门槛分错几张？</strong>
        <div className="tl-graph" role="img" aria-label={errors.map((n,i)=>(i+1)+' 错 '+n+' 张').join('，')}>{errors.map((num,i)=>
          <div key={i} className={num===low?'tl-best':''} data-focus={i+1===cut}>
            <div className="tl-bar">{num}<i style={{height:num*14+3}}/></div>{i+1}
          </div>)}</div>
        <small>下排是门槛，上排是分错张数。柱越短越好。</small>
      </div>
    </div>
    <Status mode={misses.length===low?'good':'normal'}>门槛 {cut} 分错 {misses.length} 张{misses.length?'，厚度为 '+misses.join('、'):''}。最低是 {low} 张，门槛 {winners.join('、')} {winners.length>1?'都能':'能'}做到。{low?'在 1 到 9 里选一个门槛，无法全分对。':'训练卡全对后，还要用没见过的卡检查。'}</Status>
  </Scene>
}

const operations=['b[1] += 1','b[0][0] += 1','b[0] = [7]']
function References(){
  const [copy,select]=useState(0)
  const [history,write]=useState<number[]>([])
  const [a,b]=copy?[[0,2],[0,2]]:(()=>{const shared=[0,2];return [shared,shared]})()
  const inners=[1]
  for(const op of history){
    if(op===0)b[1]++
    if(op===1)inners[b[0]]++
    if(op===2)b[0]=inners.push(7)-1
  }
  const together=a===b
  const nested=a[0]===b[0]
  const show=(list:number[])=>'[['+inners[list[0]]+'], '+list[1]+']'
  const last=history.at(-1)
  const x=(i:number)=>i?207:70
  const group=(i:number,shared:boolean)=>shared?138:x(i)
  const conn=(from:number,to:number,y:number,k:string)=><g key={k}>
    <path d={'M'+from+' '+y+' C'+from+' '+(y+16)+' '+to+' '+(y+15)+' '+to+' '+(y+31)} fill="none" stroke="#4b74af" strokeWidth="2.5"/>
    <path d={'M'+to+' '+(y+35)+'l-5-8h10Z'} fill="#4b74af"/>
  </g>
  return <Scene title="名字指向哪一个列表？" aim="从嵌套列表开始，点语句改 b，再看 a。切换赋值方式会从初值重新画图。">
    <div className="tl-row"><strong className="tl-code">a = [[1], 2]</strong>
      <Options label="给 b 赋值" items={['b = a','b = a.copy()']} selected={copy} onPick={i=>{if(i!==copy){select(i);write([])}}}/>
    </div>
    <div className="tl-split">
      <div className="tl-scene">
        <svg viewBox="0 0 276 192" role="img" aria-label={'a、b '+(together?'指向同一外层列表':'各有自己的外层列表')+'，'+(nested?'内层共享':'内层分开')}>
          {[a,b].map((_,i)=><g key={i}>
            {conn(x(i),group(i,together),32,'name')}
            <rect x={x(i)-28} y="1" width="56" height="31" rx="10" fill={i?'#216f61':'#285aa7'}/>
            <text x={x(i)} y="23" textAnchor="middle" fontSize="21" fontWeight="600" fill="white">{i?'b':'a'}</text>
          </g>)}
          {(together?[a]:[a,b]).map((list,i)=>{
            const center=group(i,together)
            return <g key={i}>
              {conn(center-26,group(i,nested),111,'inner')}
              <rect x={center-54} y="68" width="108" height="43" rx="8" stroke="#6397d4" strokeWidth="2" fill="white"/>
              <path d={'M'+center+' 68v43'} stroke="#bfd2eb" strokeWidth="2"/>
              <circle cx={center-26} cy="90" r="6" fill="#527bb6"/>
              <text x={center+25} y="97" textAnchor="middle" fontSize="22" fill="#224481">{list[1]}</text>
            </g>
          })}
          {(nested?[a]:[a,b]).map((list,i)=><g key={i}>
            <rect x={group(i,nested)-42} y="147" width="84" height="40" rx="9" stroke="#be8346" strokeWidth="2" fill="#fff3da"/>
            <text x={group(i,nested)} y="174" fontSize="21" fill="#85440f" textAnchor="middle">[{inners[list[0]]}]</text>
          </g>)}
        </svg>
        <div className="tl-muted tl-mid">外层{together?'共用一份':'分成两份'} · 内层{nested?'仍共用':'也分开'}</div>
      </div>
      <div className="tl-stack">
        <div className="tl-info tl-code"><div>a → {show(a)}</div><div>b → {show(b)}</div></div>
        <div className="tl-assign">{operations.map((s,i)=><button type="button" key={s} onClick={()=>write([...history,i])}>{s}</button>)}</div>
        <div className="tl-row"><small>执行 {history.length} 步</small>
        <button type="button" disabled={!history.length} onClick={()=>write(history.slice(0,-1))}><Undo2 size={15} aria-hidden="true"/>撤回一步</button></div>
      </div>
    </div>
    <Status>{last===undefined?together?'两支箭头指向同一外层。先改 b 的第 2 项，再试复制后做相同修改。':'copy() 只复制了外层。跟着圆点向下看，两个外层还指着同一个小列表。':
      last===0?'执行 '+operations[last]+'，改的是外层的整数。'+(together?'共用外层，a 也读到新数。':'外层已分开，所以 a 的整数没变。'):
      last===1?'执行 '+operations[last]+'，沿箭头进入小列表。'+(nested?'这个小列表仍然共用，a 也会看到变化。':'两个小列表已经分开，只有 b 变了。'):
      '执行 '+operations[last]+'，把 b 的第 1 格改指到新小列表。'+(together?'a 和 b 共用这一格，都会跟过去。':'a 的外层没改，仍然指向旧小列表。')}</Status>
  </Scene>
}

const truthSets=[
  [true,true,false,true,false,false,true,false],
  [true,false,false,false,true,false,false,true],
]
const quadrants=['找对','误报','漏报','排除']
function Metric({name,top,bottom,alt=false}:{name:string,top:number,bottom:number,alt?:boolean}){
  return <div className="tl-info tl-metric">
    <div className="tl-linear"><b>{name}</b><strong className={alt?'tl-green':'tl-blue'}>{bottom?pct(top/bottom):'无定义'}</strong></div>
    <Bar value={bottom?top/bottom:0} alt={alt}/>
    <small>找对 {top} ÷ {alt?'真模糊':'已提醒'} {bottom}</small>
  </div>
}
function Precision(){
  const [cut,change]=useState(5)
  const [group,choose]=useState(0)
  const [target,mark]=useState(0)
  const items=truthSets[group].map((bad,i)=>{
    const score=9-i, alert=score>=cut
    return {score,alert,bad,type:(alert?0:2)+(bad?0:1)}
  })
  const [hit,falseAlarm,miss,clear]=seq(4).map(k=>items.filter(x=>x.type===k).length)
  const selected=items.filter(x=>x.type===target)
  const flagged=hit+falseAlarm, actual=hit+miss
  return <Scene title="同一批照片，两个分母" aim="分数达到门槛就提醒。调低门槛，点统计格，看看哪些照片进入了那一格。">
    <div className="tl-split">
      <div className="tl-stack">
        <Scale label="提醒门槛" value={cut} min={1} max={10} display={(cut/10).toFixed(1)} onPick={change}/>
        <div className="tl-strip">{items.map(x=><div key={x.score} data-active={x.type===target} data-flag={x.alert}>
          <b>{(x.score/10).toFixed(1)}</b><small>{x.bad?'模糊':'清晰'}</small><small>{x.alert?'提醒':'不报'}</small>
        </div>)}</div>
        <div className="tl-row"><small>框内是“{quadrants[target]}”</small><button type="button" onClick={()=>choose(1-group)}><Shuffle size={15} aria-hidden="true"/>换一批</button></div>
      </div>
      <div className="tl-scene">
        <div className="tl-matrix">
          <span>实况 →</span><span>模糊</span><span>清晰</span>
          {[hit,falseAlarm,miss,clear].flatMap((n,i)=>[
            ...(i%2?[]:[<span key={'row'+i}>{i?'未报':'提醒'}</span>]),
            <button type="button" data-miss={i===1||i===2} aria-pressed={target===i} key={i} onClick={()=>mark(i)}>
              {quadrants[i]}<b>{n}</b>
            </button>,
          ])}
        </div>
        <Metric name="精确率" top={hit} bottom={flagged}/>
        <Metric name="召回率" top={hit} bottom={actual} alt/>
      </div>
    </div>
    <Status mode={!flagged?'warn':'normal'}>{quadrants[target]}的照片{selected.length?'分数为 '+selected.map(s=>(s.score/10).toFixed(1)).join('、')+'。':'有 0 张。'}
      {!flagged?'没有提醒，精确率的分母为零，不能报成 100%。':miss===0?'全部找回，召回率为 100%。'+(falseAlarm?'还有 '+falseAlarm+' 张清晰照片被误报。':'这批恰好也没有误报。'):
        '提醒 '+flagged+' 张，其中误报 '+falseAlarm+' 张。实际有 '+actual+' 张模糊，漏了 '+miss+' 张。'}</Status>
  </Scene>
}
type Thread=0|1
function traceRace(schedule:Thread[],fullLock:boolean){
  let total=5,owner:Thread|undefined
  const stage=[0,0],local=[0,0]
  const history:{i:Thread,op:number,amount:number,after:number}[]=[]
  function run(i:Thread){
    if(stage[i]===3||(owner!==undefined&&owner!==i))return false
    const op=stage[i]
    if(op===0){if(fullLock)owner=i;local[i]=total}
    if(op===1)local[i]++
    if(op===2){total=local[i];owner=undefined}
    stage[i]++
    history.push({i,op,amount:local[i],after:total})
    return true
  }
  schedule.forEach(run)
  return {total,owner,stage,local,history}
}
const names=['甲','乙']
const acts=['读','加','写']
function Race(){
  const [mode,lock]=useState(0)
  const [order,plan]=useState<Thread[]>([])
  const [blocked,warn]=useState<Thread>()
  const state=traceRace(order,mode===1)
  const {total,owner,stage,history,local}=state
  const complete=history.length===6
  const last=history.at(-1)
  const sameRead=history.filter(e=>e.op===0&&e.amount===5).length===2
  function step(i:Thread){
    if(owner!==undefined&&owner!==i){warn(i);return}
    warn(undefined);plan([...order,i])
  }
  function alternating(){
    const next:Thread[]=[]
    for(let j=0;j<6;j++){
      const now=traceRace(next,mode===1)
      const preferred=(j%2) as Thread
      next.push(now.owner??(now.stage[preferred]<3?preferred:preferred?0:1))
    }
    plan(next);warn(undefined)
  }
  return <Scene title="两次加一，为什么只多一？" aim="初值为 5，甲乙各加一次。点两边的步骤安排先后，试试让两人都先读。切换锁的范围会清空时序。">
    <Options label="保护范围" items={['只锁写回','锁住读、加、写']} selected={mode} onPick={n=>{if(n!==mode){lock(n);plan([]);warn(undefined)}}}/>
    <div className="tl-scene">
      <div className="tl-row"><span>共享计数 <b className="tl-num">{total}</b></span><span className="tl-badge">{owner===undefined?'锁空闲':names[owner]+'持有锁'}</span></div>
      <div className="tl-lane">{([0,1] as const).map(i=>{
        const waiting=owner!==undefined&&owner!==i
        return <div key={i} className={'tl-info tl-mid'+(owner===i?' tl-lock':'')}>
          <b>线程{names[i]}</b>
          <div>手中 <b className="tl-num">{stage[i]?local[i]:'—'}</b></div>
          <small>{stage[i]===3?'完成':waiting?'需等锁':stage[i]===2?'准备写回':stage[i]===1?'已读副本':'未读取'}</small>
          <button type="button" className={waiting?'':'tl-primary'} disabled={stage[i]===3} onClick={()=>step(i)}>
            {stage[i]===3?names[i]+'已完成':names[i]+' · '+['读入','加 1','写回'][stage[i]]}
          </button>
        </div>
      })}</div>
      <div className="tl-steps" aria-label="执行记录">{seq(6).map(j=>{
        const h=history[j]
        return <span key={j} data-who={h?.i}>{h?names[h.i]+acts[h.op]:j+1}<small>{h?h.amount:'—'}</small></span>
      })}</div>
      <small>每格下方是该步结束时，线程手中的数。</small>
    </div>
    <div className="tl-controls">
      <button type="button" disabled={!order.length} onClick={()=>{plan(order.slice(0,-1));warn(undefined)}}><Undo2 size={15} aria-hidden="true"/>退一步</button>
      <button type="button" onClick={alternating}>从头尝试轮流走</button>
    </div>
    <Status mode={blocked!==undefined||sameRead?'warn':complete?'good':'normal'}>
      {blocked!==undefined?names[blocked]+'要等锁。先让'+names[owner!]+'完成写回，释放锁后再读。':
        complete?(total===6?'两次都写了 6，少了一次更新。写回即使排了队，也没有重新读数。':'先写回 6，另一个线程读到 6 后再加到 7。'+(mode?'同一把锁保护着整个读改写过程。':'这种时序碰巧正确。退几步让两个线程先后读到 5 试试。')):
        sameRead?'两个线程都读到了 5。即使接下来轮流写，准备写回的也都是 6。':
        last?names[last.i]+['拿到了共享值的副本','只改了自己的副本','把副本写回共享位置'][last.op]+'，共享计数当前是 '+last.after+'。':
        mode?'谁先读谁持锁，另一边要等它写完才能读。':'一次写回按一个完整步骤处理。读和加都在锁外，两个线程可以先后读同一个旧值。'}
    </Status>
  </Scene>
}
type Line={w:number,b:number}
const points=[[[2,5]],[[1,3],[2,5]]]
const rates=[0.05,0.1,0.2,0.3,0.5]
function measure(input:number[][],{w,b}:Line){
  const rows=input.map(([x,y])=>{const predicted=x*w+b;return {x,y,predicted,e:predicted-y}})
  const average=(values:number[])=>values.reduce((sum,n)=>sum+n,0)/values.length
  return {rows,loss:average(rows.map(r=>r.e*r.e)),dw:average(rows.map(r=>2*r.e*r.x)),db:average(rows.map(r=>2*r.e))}
}
const near=(n:number)=>Math.abs(n)<1e-9
const rounded=(n:number)=>near(n)?'0':Math.abs(n)<0.001?n.toExponential(1):fmt(n)
function Surface({input,path,candidate}:{input:number[][],path:Line[],candidate?:Line}){
  const walking=candidate?[...path,candidate]:path
  const lo=Math.floor(Math.min(0,...walking.flatMap(p=>[p.w,p.b]))-.12)
  const hi=Math.ceil(Math.max(2,...walking.flatMap(p=>[p.w,p.b]))+.12)
  const coord=(n:number)=>206*(n-lo)/(hi-lo)
  const x=(n:number)=>42+coord(n),y=(n:number)=>225-coord(n)
  const size=16
  const field=seq(size*size).map(n=>{
    const u=n%size,v=Math.floor(n/size)
    const pos={w:lo+(u+.5)*(hi-lo)/size,b:lo+(v+.5)*(hi-lo)/size}
    return {u,v,loss:measure(input,pos).loss}
  })
  const max=Math.max(...field.map(p=>p.loss))
  const current=path[path.length-1]
  const marks=[lo,0,hi]
  return <div className="tl-plot">
    <svg viewBox="0 0 282 260" aria-hidden="true">
      <rect x="42" y="19" width="206" height="206" fill="#f6fcfa"/>
      {field.map(({u,v,loss})=><rect key={u*size+v} x={42+206*u/size} y={225-206*(v+1)/size} width={206/size+.25} height={206/size+.25}
        fill="#336fa9" fillOpacity={.03+.8*Math.sqrt(loss/max)}/>)}
      <path d={'M42 '+y(0)+'H248M'+x(0)+' 19V225'} stroke="#395172" strokeWidth="1.3" fill="none"/>
      {marks.map(m=><g fontSize="15" fill="#274269" key={m}>
        <text x={x(m)} y="244" textAnchor="middle">{fmt(m)}</text>
        <text x="35" y={y(m)+5} textAnchor="end">{fmt(m)}</text>
      </g>)}
      <g fontSize="16" fill="#163e75" fontWeight="600"><text x="261" y="244">w</text><text x="8" y="15">b</text></g>
      <polyline points={path.map(p=>x(p.w)+','+y(p.b)).join(' ')} fill="none" stroke="#0e6455" strokeWidth="3.5"/>
      {path.slice(0,-1).map((p,i)=><circle key={i} cx={x(p.w)} cy={y(p.b)} r="3.2" fill="#0e6455" stroke="#fff"/>)}
      {candidate&&<g fill="none" stroke="#9c4400" strokeWidth="2.6">
        <line x1={x(current.w)} y1={y(current.b)} x2={x(candidate.w)} y2={y(candidate.b)} strokeDasharray="5 4"/>
        <circle cx={x(candidate.w)} cy={y(candidate.b)} r="7"/>
      </g>}
      <circle cx={x(current.w)} cy={y(current.b)} r="6" fill="#1045af" stroke="#fff" strokeWidth="2"/>
    </svg>
    <div className="tl-muted tl-mid">横轴 w，纵轴 b。浅色处误差小。实心是当前值，空心是下一步。</div>
  </div>
}
function Descent(){
  const [data,pick]=useState(0)
  const [rate,setRate]=useState(1)
  const [path,walk]=useState<Line[]>([{w:1,b:1}])
  const {w,b}=path[path.length-1]
  const input=points[data]
  const {rows,dw,db,loss}=measure(input,{w,b})
  const alpha=rates[rate],next={w:w-alpha*dw,b:b-alpha*db}
  const future=measure(input,next).loss
  const solved=near(dw)&&near(db)
  const tooFar=Math.abs(next.w)>20||Math.abs(next.b)>20
  const rising=future>loss+1e-9
  const flat=near(future-loss)&&loss>1e-6
  return <Scene title="从同一个起点更新两个参数" aim="预测值是 wx＋b。换学习率，先看下一步落在哪里，再决定是否更新。换样本会从 (1,1) 重新出发。">
    <Options label="训练样本" items={['只用 (2,5)','加上 (1,3)']} selected={data} onPick={i=>{if(data!==i){pick(i);walk([{w:1,b:1}])}}}/>
    <div className="tl-split">
      <div className="tl-scene">
        <div className="tl-row"><b>第 {path.length-1} 步</b><span className="tl-badge">均方误差 {rounded(loss)}</span></div>
        <Surface input={input} path={path} candidate={solved||tooFar?undefined:next}/>
      </div>
      <div className="tl-stack tl-math">
        <div className="tl-info">
          <b>w = {rounded(w)}　b = {rounded(b)}</b>
          {rows.map(r=><div key={r.x}>x = {r.x}，预测 {rounded(r.predicted)}<br/>差 e = {rounded(r.predicted)} − {r.y} = {rounded(r.e)}</div>)}
          <div><b>斜率梯度</b>　{data?'平均 ':''}2ex = {rounded(dw)}</div>
          <div><b>截距梯度</b>　{data?'平均 ':''}2e = {rounded(db)}</div>
        </div>
        <Scale label="学习率" min={0} max={rates.length-1} value={rate} display={String(alpha)} onPick={setRate}/>
        <div className="tl-info" data-mode={rising?'warn':'normal'}>
          <span>新 w = {rounded(w)} − {alpha} × ({rounded(dw)})</span>
          <span>新 b = {rounded(b)} − {alpha} × ({rounded(db)})</span>
          <b>下一步 ({rounded(next.w)}, {rounded(next.b)})</b>
          <span>均方误差将为 {rounded(future)}</span>
        </div>
      </div>
    </div>
    <div className="tl-controls">
      <button type="button" disabled={path.length===1} onClick={()=>walk(path.slice(0,-1))}><Undo2 size={16} aria-hidden="true"/>退一步</button>
      <button type="button" className="tl-primary" disabled={tooFar||solved} onClick={()=>walk([...path,next])}>同步更新</button>
    </div>
    <Status mode={rising||tooFar?'warn':solved?'good':'normal'}>
      {solved?'两个梯度都接近 0。'+(data?'这两个训练点都能拟合。':'一个点可以落在许多直线上。加一个样本，再找能同时穿过两点的参数。'):
        tooFar?'下一步有参数超出图示范围 ±20。退一步或降低学习率。':
        rising?'这一步会使误差变大，步子跨过了误差低的区域。试着调低学习率。':
        flat?'新旧误差相同，但参数变了。再更新一次，观察是否在两点间来回走。':
        '两个梯度都由当前参数算出。先同时减去各自的“学习率 × 梯度”，再用新参数核对误差。'} 图的范围随路径调整，数值按需取近似。
    </Status>
  </Scene>
}
function softmax(scores:number[]){
  const peak=Math.max(...scores)
  const exps=scores.map(x=>Math.exp(x-peak))
  const sum=exps.reduce((n,t)=>n+t,0)
  return exps.map(x=>x/sum)
}
function Attention(){
  const [q,ask]=useState(1)
  const [swapped,swap]=useState(false)
  const [reduced,reduce]=useState(false)
  const [reverse,flip]=useState(false)
  const keys=reverse?[0,Math.log(3)]:[Math.log(3),0]
  const scores=keys.map(k=>k*q),weights=softmax(scores)
  const values=[[4,0],[0,reduced?4:8]]
  if(swapped)values.reverse()
  const contributions=values.map((v,i)=>v.map(n=>weights[i]*n))
  const output=contributions[0].map((n,j)=>n+contributions[1][j])
  const vector=(v:number[])=>'('+v.map(n=>fmt(n,2)).join(', ')+')'
  return <Scene title="键管匹配，值带来内容" aim="两处材料都有一个键和一个值向量。拖动一维查询 q，或只交换键、只交换值，对照权重和输出。">
    <div className="tl-split">
      <div className="tl-stack">
        <Scale label="查询 q" value={q} min={-2} max={2} display={fmt(q)} onPick={ask}/>
        <div className="tl-controls">
          <button type="button" aria-pressed={reverse} onClick={()=>flip(!reverse)}>交换键</button>
          <button type="button" aria-pressed={swapped} onClick={()=>swap(!swapped)}>交换值</button>
          <button type="button" aria-pressed={reduced} onClick={()=>reduce(!reduced)}>{reduced?'恢复第二分量':'第二分量减半'}</button>
        </div>
        <div className="tl-info tl-math">
          <strong>分数 = q × 键</strong>
          <div>键是一维，缩放因子为 1。</div>
          <div>取指数约为 {scores.map(x=>fmt(Math.exp(x))).join('、')}。</div>
          <div>各自除以总和，得到左右权重。</div>
        </div>
      </div>
      <div className="tl-scene">
        <div className="tl-attn">{keys.map((k,i)=>
          <div className="tl-info" key={i}>
            <b className={i?'tl-green':'tl-blue'}>位置 {i+1}</b>
            <small>键 {k?'ln 3':'0'}</small>
            <small>分数 {fmt(scores[i])}</small>
            <strong className="tl-num">{pct(weights[i])}</strong>
            <span>值 {vector(values[i])}</span>
          </div>)}</div>
        <div className="tl-track" aria-hidden="true"><i style={{width:pct(weights[0])}}/><i style={{width:pct(weights[1])}}/></div>
        <svg viewBox="0 0 280 59" aria-hidden="true">
          {[0,1].map(i=><path key={i} d={'M'+(i?210:70)+' 4Q'+(i?210:70)+' 30 '+(i?156:124)+' 52'}
            fill="none" stroke={i?'#2b8a73':'#366ec3'} strokeWidth={3+23*weights[i]} strokeLinecap="round"/>)}
        </svg>
        <div className="tl-info tl-mid">
          <small>两处的值分别乘上自己的权重</small>
          <div className="tl-controls tl-equation"><span className="tl-blue">{vector(contributions[0])}</span>＋<span className="tl-green">{vector(contributions[1])}</span></div>
          <strong className="tl-num">输出 {vector(output)}</strong>
        </div>
      </div>
    </div>
    <Status>{q===0?'查询为 0，两个点积分数相同，权重各占一半。交换两个值也不会改变平均值。':
      '位置 '+(weights[0]>weights[1]?1:2)+' 的分数更高，占 '+pct(Math.max(...weights))+'。只改值时权重不变，但加权后的内容会变。'} 这里演示单个查询，显示值有取整。</Status>
  </Scene>
}

const vocab=['我','在','读','书','结束']
function Causal(){
  const [row,select]=useState(1)
  const [method,mode]=useState(0)
  const [biased,toggle]=useState(false)
  const matrix=seq(4).map(i=>{
    const scores=seq(4).map(j=>biased?j===i+1?2:j===i?1:-1:0)
    const altered=scores.map((s,j)=>j<=i||method===2?s:method===1?0:-Infinity)
    return {scores,altered,weights:softmax(altered)}
  })
  const current=matrix[row]
  const hidden=current.weights.slice(row+1).reduce((a,b)=>a+b,0)
  const visible=vocab.slice(0,row+1).join('、')
  const show=(v:number[])=>v.map(x=>x===-Infinity?'遮':fmt(x,1)).join('，')
  return <Scene title="预测下一词时，答案藏住了吗？" aim="每行是一处预测，列是可读取的输入位置。点一行查看权重，再切换处理未来分数的方式。">
    <Options label="未来位置" items={['归一化前屏蔽','仅把分数写 0','允许看未来']} selected={method} onPick={mode}/>
    <div className="tl-split">
      <div className="tl-scene">
        <div className="tl-mgrid">
          <div className="tl-tokens"><span>看 →</span>{vocab.slice(0,4).map(s=><span key={s}>{s}</span>)}</div>
          {matrix.map((r,i)=><button type="button" key={i} data-active={i===row} aria-pressed={i===row}
            aria-label={'在“'+vocab[i]+'”预测“'+vocab[i+1]+'”，权重 '+r.weights.map(v=>pct(v)).join('、')} onClick={()=>select(i)}>
            <span className="tl-mhead">{vocab[i]}</span>
            {r.weights.map((p,j)=>{
              const leak=j>i&&p>0
              return <span key={j} data-off={!p} data-leak={leak}
                style={p?{backgroundColor:leak?'#ffebc8':'rgba(50,104,202,'+(.05+.27*p)+')'}:undefined}>
                {p?Math.round(p*100)+'%':'×'}
              </span>
            })}
          </button>)}
        </div>
        <small>× 表示已屏蔽。带框的橙格读到了未来。权重按整百分数显示。</small>
        <div className="tl-controls"><button type="button" aria-pressed={biased} onClick={()=>toggle(!biased)}>{biased?'改回相同分数':'试试不同分数'}</button></div>
      </div>
      <div className="tl-stack">
        <div className="tl-info">
          <b>输入到“{vocab[row]}” → 猜“{vocab[row+1]}”</b>
          <div>应当可见　{visible}</div>
          <div>原始分数　{show(current.scores)}</div>
          <div>处理之后　{show(current.altered)}</div>
          <small>保留的每个分数先取指数，再按这一行的总和分配权重。屏蔽处贡献 0。</small>
        </div>
        <div className="tl-info" data-mode={hidden?'warn':'good'}>
          <strong>分给未来的权重　{pct(hidden)}</strong>
          <Bar value={hidden}/>
          <small>{row<3?'其中答案“'+vocab[row+1]+'”得到 '+pct(current.weights[row+1])+'。':'结束标记只作标签，不在输入中。'}</small>
        </div>
      </div>
    </div>
    <Status mode={row===3?'normal':hidden?'warn':'good'}>{row===3?'这行已经是输入末尾，没有后续位置可遮。点“在”那一行更容易比较。':
      method===1?'分数写 0 后，指数仍是 1。未来的词元还能参与加权，答案没有藏住。':
      method===2?'直接读到了本来该猜的“'+vocab[row+1]+'”。自由生成时这个词还没出现，训练时这样看会泄露答案。':
      '这行只能读到 '+visible+'。未来位置不进入分母。多行一起计算，仍能让每一行只看自己和过去。'}</Status>
  </Scene>
}

export const activities={
  'cs-py-bool':ShortCircuit,
  'cs-threshold-fit':Threshold,
  'cs-py-share':References,
  'cs-precision':Precision,
  'cs-race':Race,
  'cs-gradient-fit':Descent,
  'cs-attention':Attention,
  'cs-mask':Causal,
}
