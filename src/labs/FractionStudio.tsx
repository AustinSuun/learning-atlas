import {useState, type ComponentType, type ReactNode} from 'react'
import {ArrowDown, ArrowUp, Check, Minus, Plus, Repeat2, Undo2} from 'lucide-react'
import './fractionStudio.css'

const items=(n:number)=>Array.from({length:n},(_,i)=>i)
const gcd=(a:number,b:number):number=>b?gcd(b,a%b):a
const label=(n:number,d:number)=>d===1?String(n):n+'/'+d
const simplest=(n:number,d:number)=>label(n/gcd(n,d),d/gcd(n,d))
const reduced=(n:number,d:number)=>gcd(n,d)>1?' ＝ '+simplest(n,d):''
type Run={index:number}
function activity(title:string,count:number,Task:ComponentType<Run>){
  return function Example(){
    const [index,set]=useState(0)
    return <div className="fst">
      <div className="fst-title"><strong>{title}</strong>
        <button type="button" onClick={()=>set((index+1)%count)}><Repeat2 size={16}/>换一组 <span>{index+1}/{count}</span></button>
      </div>
      <Task key={index} index={index}/>
    </div>
  }
}

function Help({ok,children}:{ok:boolean,children:ReactNode}){
  return <div className="fst-help" role="status" aria-atomic="true" data-ok={ok}>
    {ok&&<Check size={18} aria-hidden/>}<div>{children}</div>
  </div>
}

function Step({name,value,on,min,max}:{name:string,value:number,on:(next:number)=>void,min:number,max:number}){
  return <div className="fst-step" role="group" aria-label={name}>
    <span>{name}</span>
    <div>
      <button type="button" aria-label={name+'减一'} disabled={value===min} onClick={()=>on(value-1)}><Minus size={16}/></button>
      <strong>{value}</strong>
      <button type="button" aria-label={name+'加一'} disabled={value===max} onClick={()=>on(value+1)}><Plus size={16}/></button>
    </div>
  </div>
}

const pours=[
  // 一杯里的初始份量、变化的份量、新刻度的试选值
  [1,2,-1,3,[3,5,6,12]],
  [1,2,1,3,[2,5,6,12]],
  [3,4,-1,6,[6,8,10,12]],
  [1,3,1,4,[4,6,7,12]],
] as const

function Water({index}:Run){
  const [a,b,c,d,scales]=pours[index]
  const [scale,change]=useState<number>(scales[0])
  const [step,transfer]=useState(0)
  const drain=c<0
  const [sign,word]=drain?['−','倒出']:['＋','倒入']
  const start=a*scale/b,delta=Math.abs(c)*scale/d
  const aligned=Number.isInteger(start)&&Number.isInteger(delta)
  const current=start+(drain?-step:step)
  const done=aligned&&step===delta
  const amount=label(Math.abs(c),d)
  const explain=(units:number)=>Number.isInteger(units)?units+' 格':Math.floor(units)+' 到 '+Math.ceil(units)+' 格之间'
  function vessel(left:boolean){
    const n=left?current:delta
    const low=left?Math.min(n,start):0
    const high=left?Math.max(n,start):n
    return <div className="fst-measure">
      <span>{left?'杯里的水':'要'+word+'的量'}</span>
      <div className="fst-beaker" aria-hidden="true">
        {left&&<i className="fst-water" style={{height:(low/scale*100)+'%'}}/>}
        <i className="fst-change" data-removed={left&&drain} style={{bottom:low/scale*100+'%',height:(high-low)/scale*100+'%'}}/>
        <div className="fst-grad">{items(scale).map(i=><i key={i}/>)}</div>
        {left&&<i className="fst-start" style={{bottom:start/scale*100+'%'}}/>}
      </div>
      <b>{explain(n)}</b>
    </div>
  }
  return <>
    <p>杯中有 <b>{a}/{b}</b> 杯水，要{word} <b>{amount}</b> 杯。两个杯子一样大，选一种刻度，让两边的水量都刚好是整格。</p>
    <div className="fst-board">
      <div className="fst-row" role="group" aria-label="一杯分几格">
        {scales.map(k=><button key={k} type="button" aria-pressed={scale===k} onClick={()=>{
          if(k!==scale){change(k);transfer(0)}
        }}>{k} 格</button>)}
      </div>
      <div className="fst-cups">{vessel(true)}{vessel(false)}</div>
      <span className="fst-muted">左杯虚线是原水位，斜纹标出{word}的量。右杯只作参照。换刻度时从原水位重新量。</span>
      <div className="fst-row">
        <button className="fst-act" type="button" disabled={!aligned||step===delta} onClick={()=>transfer(step+1)}>
          {drain?<ArrowDown size={17}/>:<ArrowUp size={17}/>}{word}一格
        </button>
        <button type="button" disabled={!step} onClick={()=>transfer(step-1)}><Undo2 size={16}/>退一格</button>
      </div>
    </div>
    <Help ok={done}>
      {!aligned?<>看{Number.isInteger(start)?'右':'左'}杯，水面落在格子里了。再试一个 {b} 和 {d} 都能整除的格数。</>:
        done?<><b>{a}/{b} {sign} {amount} ＝ {start}/{scale} {sign} {delta}/{scale} ＝ {current}/{scale}{reduced(current,scale)} 杯</b>
          <p>每格一直是 1/{scale} 杯。{drain?'倒出':'加入'} {delta} 格后，水位从 {start} 格变成 {current} 格。{index<2?'换另一种也能对齐的刻度，水量会变吗？':'反过来做，水位能回到虚线吗？'}</p></>:
          <>每格是 1/{scale} 杯。{amount} 杯刚好是 {delta} 格，已经{word} {step} 格。{step?'还差几格？':'先猜猜水位会到哪条线，再试试。'}</>}
    </Help>
  </>
}

const houses=[[8,3,2],[8,5,-2],[6,1,4],[9,8,-5]]
function Lights({index}:Run){
  const [all,start,delta]=houses[index]
  const [lit,change]=useState(()=>items(all).map(i=>i<start))
  const now=lit.filter(Boolean).length
  const correct=now===start+delta
  const action=delta<0?'关掉':'点亮'
  return <>
    <p>楼里有 {all} 扇一样大的窗，已经亮了 {start} 扇。点窗户，试着再{action} {Math.abs(delta)} 扇。亮窗占全部窗户的几分之几？</p>
    <div className="fst-building" role="group" aria-label="公寓窗户">
      {lit.map((on,i)=><button type="button" key={i} aria-label={'第'+(i+1)+'扇窗，'+(on?'亮':'暗')} aria-pressed={on}
        onClick={()=>change(lit.map((v,j)=>j===i?!v:v))}><span/></button>)}
    </div>
    <Help ok={correct}><b>现在亮着 {now} 扇，占 {now}/{all}。</b>
      <p>{correct?<>把原来的 {start}/{all} {delta<0?'减去':'加上'} {Math.abs(delta)}/{all}，就得到 {now}/{all}。灯亮了又灭，窗户的总数变了吗？</>:
        now===start?'试着指一下亮着的窗户，再把所有窗户都数一遍。':<>目标是从 {start} 扇开始{action} {Math.abs(delta)} 扇。现在要{now<start+delta?'再开':'关掉'}几盏灯？</>}</p>
    </Help>
  </>
}

const fold=[[2,3,9],[1,2,8],[3,5,10],[3,4,12]]
function Folds({index}:Run){
  const [n,d,target]=fold[index]
  const [blue,setBlue]=useState(1)
  const [white,setWhite]=useState(1)
  const total=blue*n+white*(d-n)
  const ok=blue===white&&total===target
  return <>
    <p>纸条原有 {d} 大格，蓝色占 {n} 格。只添线，不动颜色，把整条分成 {target} 个一样大的小格。</p>
    <div className="fst-board">
      <div className="fst-fold" role="img" aria-label={'每个蓝色大格分成 '+blue+' 份，每个空白大格分成 '+white+' 份'}>
        {items(d).map(i=><div key={i} data-blue={i<n}>{items(i<n?blue:white).map(j=><i key={j}/>)}</div>)}
      </div>
      <Step name="每个蓝格分几份" min={1} max={5} value={blue} on={setBlue}/>
      <Step name="每个白格分几份" min={1} max={5} value={white} on={setWhite}/>
    </div>
    <Help ok={ok}>
      {blue!==white?<>一共 {total} 格，可是蓝色和白色的小格宽度不同，还不能用总格数作分母。把两边的分法调成一样试试。</>:
        <><b>{n}/{d} ＝ {n*blue}/{total}</b><p>{ok?'每一大格都变成 '+blue+' 小格。蓝色变长了吗？用手指比一比。':'蓝色有 '+n*blue+' 小格。整条有 '+total+' 格，目标是 '+target+' 格。'}</p></>}
    </Help>
  </>
}

const pens=[[12,18],[8,20],[18,24],[15,25]]
function Bundles({index}:Run){
  const [blue,total]=pens[index]
  const [factors,keep]=useState<number[]>([])
  const [group,pick]=useState(2)
  const size=factors.reduce((k,v)=>k*v,1)
  const n=blue/size,d=total/size
  const all=d%group===0,solid=n%group===0
  const done=gcd(n,d)===1
  const factorOptions=items(Math.min(6,n)-1).map(i=>i+2)
  return <>
    <p>{total} 支笔里有 {blue} 支蓝笔。每捆要一样多，颜色不能混。能把表示蓝笔占比的分数约到最简吗？</p>
    <div className="fst-board">
      <div className="fst-pens" role="img" aria-label={'蓝色 '+n+' 份，橙色 '+(d-n)+' 份，每份 '+size+' 支'}>
        {items(Math.ceil(d/(done?1:group))).map(i=>{
          const k=done?1:group
          const from=i*k
          return <div key={i} data-error={!done&&((from<n&&from+k>n)||from+k>d)}>
            {items(Math.min(k,d-from)).map(j=><i key={j} data-blue={from+j<n}/>)}
          </div>
        })}
      </div>
      <span>现在每一小竖条代表 <b>{size}</b> 支笔。蓝色 {n} 条，共 {d} 条。</span>
      {!done&&<>
        <div className="fst-row" role="group" aria-label="把几条合成一捆">
          {factorOptions.map(i=><button type="button" key={i} aria-pressed={i===group} onClick={()=>pick(i)}>{i} 条</button>)}
        </div>
        <button type="button" className="fst-act" disabled={!all||!solid} onClick={()=>{keep([...factors,group]);pick(2)}}>把每 {group} 条捆成一条</button>
      </>}
      {factors.length>0&&<button type="button" onClick={()=>{pick(factors.at(-1)!);keep(factors.slice(0,-1))}}><Undo2 size={16}/>拆开上一次</button>}
    </div>
    <Help ok={done}><b>{[1,...factors.map((_,i)=>factors.slice(0,i+1).reduce((a,b)=>a*b,1))].map(k=>blue/k+'/'+(total/k)).join(' ＝ ')}</b>
      <p>{done?'现在分子、分母只有一个共同的正因数 1。拆开上一次，能换一种捆法到这里吗？':
        !solid?'蓝色到这里就用完了。每 '+group+' 条一捆，会有一捆混色。哪种分法能让两种颜色正好分开？':
        !all?'蓝笔刚好捆完，橙笔的最后一捆却不够。总条数也要是 '+group+' 的倍数。':
        '试着捆起来。蓝色和全部的条数都会除以 '+group+'，实际支数没变。'}</p>
    </Help>
  </>
}

const pancakes=[[4,11],[3,6],[5,4],[6,13]]
function Pies({index}:Run){
  const [d,n]=pancakes[index]
  const [count,move]=useState(0)
  const whole=Math.floor(count/d),rest=count%d
  const num=Math.ceil(n/d)
  const ok=count===n
  const describe=(v:number)=>v===0?'还没放饼':v===d?'整张饼':v+'/'+d+' 张饼'
  function wedge(i:number){
    const p=(k:number)=>[50+43*Math.sin(2*Math.PI*k/d),50-43*Math.cos(2*Math.PI*k/d)].join(' ')
    return 'M50 50L'+p(i)+'A43 43 0 0 1 '+p(i+1)+'Z'
  }
  return <>
    <p>每张饼平均切成 {d} 块，共有 {n} 小块。把它们一块一块放上盘，能拼出几张完整的饼？</p>
    <div className="fst-board">
      <div className="fst-pies">
        {items(num).map(k=>{
          const amount=Math.max(0,Math.min(d,count-d*k))
          return <svg key={k} role="img" aria-label={'第 '+(k+1)+' 盘，'+describe(amount)} viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="49" fill="#eff5ff" stroke="#b9cce9"/>
            {items(d).map(i=><path key={i} d={wedge(i)} fill={i<amount?'#ffca6f':'#fcfdff'} stroke={i<amount?'#a75c16':'#8ca4c6'} strokeWidth="1.4"/>)}
          </svg>
        })}
      </div>
      <div className="fst-row">
        <button type="button" disabled={!count} onClick={()=>move(count-1)}><Minus size={15}/>拿回一块</button>
        <button type="button" className="fst-act" disabled={ok} onClick={()=>move(count+1)}><Plus size={15}/>放一块</button>
      </div>
      <span>已摆 {count} 块，还剩 {n-count} 块没上盘。</span>
    </div>
    <Help ok={ok}>
      {ok?<><b>{n} ÷ {d} ＝ {whole}{rest>0?' 余 '+rest:''}</b>
        <p>{rest===0?'每盘都刚好放满，'+n+'/'+d+' 可以直接写成整数 '+whole+'。':
          whole===0?'还不到一整张。'+n+'/'+d+' 的分子比分母小，是真分数。':
          n+'/'+d+' ＝ '+whole+' 又 '+rest+'/'+d+'。每张饼的切法没变，所以剩下的小块还用 '+d+' 作分母。'}</p></>:
        <>现在拼好 {whole} 张，另外有 {rest} 块。{rest?'这盘再放 '+(d-rest)+' 块才够一张。':'把下一块放到空盘里。'}</>}
    </Help>
  </>
}

const fractionBeds=[[4,3,3,2],[3,2,4,1],[5,2,3,2],[2,1,2,1]]
function Garden({index}:Run){
  const [width,num,height,take]=fractionBeds[index]
  const [columns,plant]=useState<number[]>([])
  const [rows,grow]=useState<number[]>([])
  const toggle=(set:number[],value:number)=>set.includes(value)?set.filter(i=>i!==value):[...set,value]
  const sun=columns.length*rows.length
  const flowers=columns.length*height
  const area=width*height
  const ready=columns.length===num
  const ok=ready&&rows.length===take
  return <>
    <p>先点上方的列号，把整块地的 <b>{num}/{width}</b> 种上花。再点左侧的行号，把花地的 <b>{take}/{height}</b> 换成向日葵。</p>
    <div className="fst-board">
      <div className="fst-land" style={{gridTemplateColumns:'36px repeat('+width+', minmax(0,1fr))'}}>
        <span aria-hidden="true">列→</span>
        {items(width).map(i=><button type="button" key={i} aria-label={'第 '+(i+1)+' 列种花'} aria-pressed={columns.includes(i)}
          onClick={()=>{plant(toggle(columns,i));grow([])}}>{i+1}</button>)}
        {items(height).map(j=><div key={'row'+j} className="fst-land-row">
          <button type="button" disabled={!ready} aria-label={'第 '+(j+1)+' 行换向日葵'} aria-pressed={rows.includes(j)}
            onClick={()=>grow(toggle(rows,j))}>{j+1}</button>
          {items(width).map(i=><div key={i} aria-hidden="true" data-bed={columns.includes(i)?rows.includes(j)?'sun':'flower':'soil'}>
            {columns.includes(i)&&(rows.includes(j)?'✹':'✿')}
          </div>)}
        </div>)}
      </div>
      <div className="fst-key"><span>整块地 {area} 格</span><span>其中花地 {flowers} 格</span><span>其中向日葵 {sun} 格</span></div>
    </div>
    <Help ok={ok}>{!ready?<>先选中 {num} 列。{columns.length>num?'再点一次列号就可以少种一列。':'每列有 '+height+' 格。'}改变列数会重新开始第二步。</>:
      !ok?<>第二次要分的是这 {flowers} 格花地。选中 {take} 行，看看每行有几格能换成向日葵。已经选了 {rows.length} 行。</>:
        <><b>{num}/{width} × {take}/{height} ＝ {sun}/{area}{reduced(sun,area)}</b>
          <p>同样是 {sun} 格向日葵，对花地是 {sun}/{flowers}，对整块地是 {sun}/{area}。指一指这两个分母各数了哪些格子。</p></>}
    </Help>
  </>
}

const division=[[1,2,2,3],[3,4,1,4],[4,5,3,10],[5,6,1,3]]
function Juice({index}:Run){
  const [a,b,c,d]=division[index]
  const scale=b*d/gcd(b,d)
  const units=a*scale/b
  const cup=c*scale/d
  const [poured,fill]=useState(0)
  const [guess,setGuess]=useState<number>()
  const full=Math.floor(poured/cup),rest=poured%cup
  const count=Math.ceil(units/cup)
  const ok=poured===units
  return <>
    <p>果汁一共 <b>{a}/{b} 升</b>，杯子每个装满是 <b>{c}/{d} 升</b>。先猜一猜，最后一杯能刚好装满吗？</p>
    <div className="fst-board">
      <div className="fst-row" role="group" aria-label="猜最后一杯">
        {['刚好装满','还会有空'].map((text,i)=><button type="button" key={text} aria-pressed={guess===i} onClick={()=>setGuess(i)}>{text}</button>)}
      </div>
      <div>每一格都是 1/{scale} 升。一开始有 {units} 格果汁。<b>每杯装 {cup} 格。</b></div>
      <div className="fst-jug" role="img" aria-label={'壶里还剩 '+(units-poured)+' 格'}>
        {items(scale).map(i=><i key={i} data-fill={i<units-poured}/>)}
      </div>
      <div className="fst-glasses">
        {items(count).map(i=>{
          const amount=Math.min(Math.max(poured-i*cup,0),cup)
          return <div key={i}><div className="fst-glass" role="img" aria-label={'杯 '+(i+1)+' 已装 '+amount+' 格'}>
            {items(cup).map(j=><i key={j} data-fill={j<amount}/>)}
          </div><span>{amount}/{cup} 杯</span></div>
        })}
      </div>
      <div className="fst-row">
        <button type="button" disabled={poured===0} onClick={()=>fill(poured-1)}>倒回一格</button>
        <button className="fst-act" type="button" disabled={ok} onClick={()=>fill(poured+1)}>倒入一格</button>
      </div>
    </div>
    <Help ok={ok}>
      {ok?<><b>{a}/{b} ÷ {c}/{d} ＝ {units} ÷ {cup} ＝ {simplest(units,cup)} 杯</b>
        <p>{guess!==undefined&&(guess===Number(rest>0)?'和你的预测相同。':'再看最后一个杯子的刻度。')}{rest?
          <>{full>0&&'装满 '+full+' 杯后，'}最后一杯有 {rest} 格。它装了 {simplest(rest,scale)} 升，占一杯的 {simplest(rest,cup)}。为什么两个分母不同？</>:
          '刚好装满 '+full+' 杯。同样多的果汁，如果每杯容量再减半，会装满几杯？'}</p></>:
        <>已经倒入 {poured} 格，壶里还有 {units-poured} 格。{rest?'正在倒的杯子还差 '+(cup-rest)+' 格才满。':'先看一杯能放几格，再看看壶里还有多少。'}</>}
    </Help>
  </>
}

const scales=[[3,5],[2,1],[4,3],[0,1],[1,1]]
function UndoScale({index}:Run){
  const [a,b]=scales[index]
  const [n,setN]=useState(1)
  const [d,setD]=useState(index===4?2:1)
  const [none,choose]=useState(false)
  const ok=none?a===0:a*n===b*d
  const lengths=[1,a/b,a*n/(b*d)]
  const peak=Math.max(...lengths)
  const lengthsAsText=['1',label(a,b),simplest(a*n,b*d)]
  const match=a*n===b*d
  return <>
    <p>原纸条的长度看作 1，先乘 <b>{label(a,b)}</b>。调整第二个乘数，让最后一条和原纸条一样长。找不到也能说出原因。</p>
    <div className="fst-board">
      {['原长','第一次','第二次'].map((s,i)=><div key={s} className="fst-bar">
        <span>{s}</span><div aria-hidden="true"><i style={{width:100*lengths[i]/peak+'%'}}/><em style={{left:100/peak+'%'}}/></div><b>{lengthsAsText[i]}</b>
      </div>)}
      <span className="fst-muted">三条共用一把尺，虚线指向原长。尺子会随最长的一条变化。</span>
      <Step name="第二个数的分子" value={n} min={1} max={6} on={v=>{setN(v);choose(false)}}/>
      <Step name="第二个数的分母" value={d} min={1} max={6} on={v=>{setD(v);choose(false)}}/>
      <button type="button" aria-pressed={none} onClick={()=>choose(!none)}>我觉得乘什么都不能还原</button>
    </div>
    <Help ok={ok}>
      <b>{label(a,b)} × {n}/{d} ＝ {simplest(a*n,b*d)}</b>
      <p>{none?a===0?'从 0 出发，乘任何数仍是 0。要得到 1 做不到，所以 0 没有倒数。':'第一个数不为零。试着让上下两个乘积相等，看看最后一条能不能到达虚线。':
        match?'原长回来了。两个乘数的积恰好是 1，所以它们互为倒数。你能把第二个乘数写成最简形式吗？':
          a===0?'调整第二个乘数，看看长度会不会变。':'现在比原长'+(a*n<b*d?'短':'长')+'。试着让 '+a+' × '+n+' 和 '+b+' × '+d+' 相等。'}</p>
    </Help>
  </>
}

const quotients=[[3,8],[1,3],[7,20],[5,6]]
function Digits({index}:Run){
  const [n,d]=quotients[index]
  const [count,advance]=useState(0)
  const [guess,set]=useState<number>()
  const steps:{before:number,q:number,left:number}[]=[]
  let remain=n
  for(let i=0;i<count;i++){
    const before=remain
    remain=before*10%d
    steps.push({before,q:Math.floor(before*10/d),left:remain})
  }
  const repeat=steps.findIndex(x=>x.before===remain)
  const exact=remain===0
  const done=exact||repeat>=0
  const out=steps.map(s=>s.q).join('')
  const places=['十分位','百分位','千分位']
  const product=guess===undefined?0:guess*d
  const correct=guess!==undefined&&product<=remain*10&&product+d>remain*10
  return <>
    <p>用 <b>{n} ÷ {d}</b> 把 {n}/{d} 写成小数。每次余数乘 10，看看新的一位够放几个 {d}。</p>
    <div className="fst-board">
      <div className="fst-digit">{n}/{d} {done&&exact?'＝':'→'} 0.{out}{!done?'□':!exact?'…':''}</div>
      {steps.map(({before,q,left},i)=><div key={i} className="fst-division">
        <span>{places[i]}</span><b>{before} × 10 ＝ {d} × {q} ＋ {left}</b>
      </div>)}
      {!done&&<>
        <div>{places[count]}　{remain} × 10 ＝ {remain*10}。商的这一位写几？</div>
        <div className="fst-pad" role="group" aria-label="输入这一位">
          {items(10).map(k=><button type="button" key={k} aria-pressed={guess===k} onClick={()=>set(k)}>{k}</button>)}
        </div>
        <button className="fst-act" type="button" disabled={!correct} onClick={()=>{advance(count+1);set(undefined)}}>写上这一位</button>
      </>}
      {count>0&&<button type="button" onClick={()=>{advance(count-1);set(undefined)}}><Undo2 size={15}/>退回一位</button>}
    </div>
    <Help ok={done}>
      {done?exact?<>余数是 0，正好除尽。反过来把 0.{out} 写成 {Number(out)}/{10**count}{reduced(Number(out),10**count)}，能回到原分数。</>:
        <>余数 {remain} 又出现了。接下来会重复算出数字 {out.slice(repeat)}，所以小数是 0.{out+out.slice(repeat).repeat(3)}…，只写 0.{out} 会少一点。</>:
        guess===undefined?'试一个数字乘除数，积不能超过 '+remain*10+'，余数还要比 '+d+' 小。':
          <>{d} × {guess} ＝ {product}。{product>remain*10?'比 '+remain*10+' 大了，试小一点。':
            '还剩 '+(remain*10-product)+'。'+(correct?'余数比除数小，可以写下这一位了。':'还够再分一组，试大一点。')}</>}
    </Help>
  </>
}

const classes=[[12,30,15,50],[8,20,16,40],[6,25,10,50]]
function Rate({index}:Run){
  const [n,a,m,b]=classes[index]
  const [first,set]=useState(n)
  const [standard,show]=useState(false)
  const ratioA=100*first/a,ratioB=100*m/b
  const ties=first*b===m*a
  const winning=ties?'两个班一样普遍':first*b>m*a?'甲班骑车更普遍':'乙班骑车更普遍'
  const fmt=(r:number)=>Number.isInteger(r)?'＝ '+r+'%':'≈ '+r.toFixed(1)+'%'
  return <>
    <p>两个班人数不同。哪个班骑车的人多？哪个班骑车更普遍？先数蓝点，再把比例换算到相同的人数。</p>
    <div className="fst-board">
      {[[first,a,ratioA],[m,b,ratioB]].map(([v,total,percent],i)=><div className="fst-class" key={i}>
        <div><b>{i?'乙':'甲'}班</b>　{v} 人骑车，共 {total} 人</div>
        {standard?<><div className="fst-percent" aria-hidden="true"><i style={{width:percent+'%'}}/></div>
          <div>{v} ÷ {total} {fmt(percent)}</div></>:
          <div className="fst-students" aria-hidden="true">{items(total).map(j=><i key={j} data-on={j<v}/>)}</div>}
      </div>)}
      <button type="button" className="fst-act" aria-pressed={standard} onClick={()=>show(!standard)}>{standard?'回到实际人数':'都按每百人来比'}</button>
      <Step name="甲班骑车人数" min={0} max={a} value={first} on={set}/>
    </div>
    <Help ok={standard}>
      {standard?<><b>{first===m?'骑车的人数相同':first>m?'甲班骑车的人多':'乙班骑车的人多'}，{winning}。</b>
        <p>每条都代表本班的 100%，蓝色是骑车占比。{ties?'甲班再多一人骑车，两班占比就会不同。':'试着只改甲班，让两个班的百分数相同。'}</p></>:
        '一个点代表一个人。每班要用哪个数作分母？换成每百人的比例时，班里的实际人数不变。'}
    </Help>
  </>
}
export const activities={
  'math-same-denominator':activity('亮窗和暗窗',houses.length,Lights),
  'math-equivalent':activity('只添线，不添色',fold.length,Folds),
  'math-reduce':activity('给彩笔打捆',pens.length,Bundles),
  'math-improper':activity('把小块饼装盘',pancakes.length,Pies),
  'math-fraction-sum':activity('换刻度，量杯里的水',pours.length,Water),
  'math-convert-fraction':activity('追踪余数',quotients.length,Digits),
  'math-fraction-of':activity('花田里的向日葵',fractionBeds.length,Garden),
  'math-reciprocal':activity('让纸条恢复原长',scales.length,UndoScale),
  'math-fraction-product':activity('同一壶果汁能装几杯',division.length,Juice),
  'math-percent':activity('两个班的骑车人数',classes.length,Rate),
}
