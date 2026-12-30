import {useState, type ComponentType, type ReactNode} from 'react'
import {fmt, Slider} from './controls'
import './numbers.css'

function Note({done,children}:{done:boolean, children:ReactNode}) {
  return <div className="nl-note" data-done={done} role="status" aria-atomic="true">{children}</div>
}

function Rounds({title,count,Task}:{title:string,count:number,Task:ComponentType<{index:number}>}) {
  const [index,setIndex]=useState(0)
  return <div className="num-lab">
    <div className="nl-heading">
      <strong>{title}</strong>
      <span>{index+1} / {count}</span>
      <button type="button" onClick={()=>setIndex((index+1)%count)}>换一题</button>
    </div>
    <Task key={index} index={index}/>
  </div>
}

const ribbons=[
  [[1,2],[2,3]], [[3,4],[2,3]], [[2,3],[4,6]], [[3,5],[1,2]],
]

function RibbonRound({index}:{index:number}) {
  const pair=ribbons[index]
  const [cuts,setCuts]=useState([1,1])
  const [answer,choose]=useState<number>()
  const [a,b]=pair.map(([n,d],i)=>({n:n*cuts[i],d:d*cuts[i]}))
  const aligned=a.d===b.d
  const correct=Math.sign(a.n-b.n)
  const choices=['乙更长','一样长','甲更长']
  const solved=aligned&&answer===correct
  return <>
    <p>两条彩带原来一样长。把每一大格再平分，直到两条带的总格数相同。哪条带涂色更多？</p>
    <div className="nl-board">
      {pair.map(([n,d],i)=>{
        const name=i?'乙':'甲'
        const k=cuts[i]
        function adjust(change:number) {
          setCuts(cuts.map((v,j)=>i===j?v+change:v))
          choose(undefined)
        }
        return <div className="nl-ribbon" key={name}>
          <div className="nl-row">
            <b>{name}　{n}/{d}{k!==1&&<> ＝ {n*k}/{d*k}</>}</b>
            <span>涂了 {n*k} 格，共 {d*k} 格</span>
          </div>
          <div className="nl-tape" aria-hidden="true">
            {Array.from({length:d*k},(_,j)=>
              <i key={j} data-on={j<n*k} data-edge={j>0&&j%k===0}/>)}
          </div>
          <div className="nl-cuts">
            <span>每大格分成 <b>{k}</b> 份</span>
            <button type="button" aria-label={name+'带每大格少分一份'} disabled={k===1} onClick={()=>adjust(-1)}>−</button>
            <button type="button" aria-label={name+'带每大格多分一份'} disabled={d*(k+1)>24} onClick={()=>adjust(1)}>＋</button>
          </div>
        </div>
      })}
    </div>
    <div className="nl-options" role="group" aria-label="比较涂色长度">
      {choices.map((label,i)=><button type="button" key={label} aria-pressed={answer===i-1}
        disabled={!aligned} onClick={()=>choose(i-1)}>{label}</button>)}
    </div>
    <Note done={solved}>
      {!aligned?<>甲有 {a.d} 格，乙有 {b.d} 格。用加减键调到每一小格一样长，再选答案。粗线保留了原来的分法。</>
        :solved?<>答对了！每小格占整条的 1/{a.d}。{a.n===b.n?'两条都涂了 '+a.n+' 格，所以这两个分数相等。':choices[correct+1]+'，多涂了 '+Math.abs(a.n-b.n)+' 格。'}</>
        :<>{answer===undefined?'刻度对齐了！':'再数一数。'}现在每一格都占整条的 1/{a.d}，比较涂色的 {a.n} 格和 {b.n} 格就行。</>}
    </Note>
  </>
}

function CommonUnit() {
  return <Rounds title="把彩带的刻度对齐" count={ribbons.length} Task={RibbonRound}/>
}

const cups=[[7,2,0,3],[1,5,4,6],[3,8,5,4],[5,0,2,1]]

function PourRound({index}:{index:number}) {
  const [history,setHistory]=useState([cups[index]])
  const [from,select]=useState<number>()
  const [line,showLine]=useState(false)
  const [notice,say]=useState('')
  const levels=history[history.length-1]
  const total=levels.reduce((sum,n)=>sum+n,0)
  const mean=total/levels.length
  const done=levels.every(n=>n===mean)
  function pour(i:number) {
    say('')
    if (from===undefined) {
      if (!levels[i]) say('这是空杯，试着从有水的杯子里倒出一格。')
      else select(i)
    } else if (i===from) {
      select(undefined)
    } else if (levels[i]===8) {
      say('这杯已经满了，换一只杯子接水。')
    } else {
      const next=levels.map((n,j)=>n+(j===i?1:j===from?-1:0))
      setHistory([...history,next])
      say('从 '+(from+1)+' 号倒到 '+(i+1)+' 号。')
      select(undefined)
    }
  }
  return <>
    <p>让四杯水一样多。先选一杯倒水，再选另一杯接水。每次只能倒一格。</p>
    <div className="nl-board">
      <div className="nl-row"><b>水量合计 {total} 格</b><span>已倒 {history.length-1} 次</span></div>
      <div className="nl-cups" role="group" aria-label="四只量杯，每杯最多装八格水">
        {levels.map((v,i)=>
          <button type="button" key={i} aria-pressed={from===i}
            aria-label={(i+1)+' 号杯，'+v+' 格水，'+(i===from?'取消选择':from===undefined?'从这里倒水':'倒入一格')}
            onClick={()=>pour(i)}>
            <span>{i===from?'倒出':(i+1)+' 号'}</span>
            <svg aria-hidden="true" viewBox="0 0 68 116">
              <rect x="7" y="6" width="54" height="105" rx="8" fill="#eef5fd"/>
              {v>0&&<path className="nl-water" d={`M8 ${108-v*12} h52 V103 q0 7 -7 7 H15 q-7 0 -7 -7Z`}/>}
              {Array.from({length:8},(_,j)=>
                <path key={j} d={`M8 ${96-j*12} h${j%2?15:9}`} stroke="#385d86" strokeWidth="1.5"/>)}
              <path d="M7 5V103Q7 111 15 111H53Q61 111 61 103V5M4 5H64" fill="none" stroke="#487399" strokeWidth="2" strokeLinecap="round"/>
              {line&&<path d={`M0 ${108-mean*12}H68`} stroke="#106046" strokeWidth="3" strokeDasharray="5 3"/>}
            </svg>
            <b>{v} 格</b>
          </button>)}
      </div>
    </div>
    <div className="nl-options">
      <button type="button" disabled={history.length===1} onClick={()=>{
        setHistory(history.slice(0,-1));select(undefined);say('已撤回上一步。')
      }}>撤回一步</button>
      <button type="button" aria-pressed={line} onClick={()=>showLine(!line)}>{line?'隐藏平均线':'显示平均线'}</button>
    </div>
    <Note done={done&&from===undefined}>
      {notice}{from!==undefined?<>选中 {from+1} 号杯。点另一只杯子接水，再点原杯可以取消。</>
        :done?<>四杯一样多了！{total} ÷ 4 ＝ {mean}，这就是每杯的平均水量。</>
        :line?<>虚线是平均水位。{total} ÷ 4 ＝ {mean}，把高出线的水分给没到线的杯子。</>
        :<>水量一直是 {total} 格。{levels.includes(0)?'空杯也要算进去，一共四杯。':'找一只水多的杯子，给水少的杯子倒一格。'}</>}
    </Note>
  </>
}

function Mean() {
  return <Rounds title="四杯水，分一分" count={cups.length} Task={PourRound}/>
}

const months=[[90,100],[48,52],[75,90]]

function BaselineRound({index}:{index:number}) {
  const [first,last]=months[index]
  const twice=2*first-last
  const [start,set]=useState(twice)
  const height=last-start
  const visual=height/(first-start)
  const percent=100*(last-first)/first
  const zero=start===0
  return <>
    <p>借阅量从 {first} 册变成 {last} 册。移动纵轴起点，让柱高看起来翻倍，再试试从零画起。</p>
    <div className="nl-board">
      <div className="nl-chart" role="img" aria-label={'起点 '+start+' 册，上月 '+first+' 册，本月 '+last+' 册。两柱可见高度分别代表 '+(first-start)+' 和 '+height+' 册。'}>
        {[0,.5,1].map(r=><div className="nl-gridline" key={r} style={{bottom:r*100+'%'}}><span>{start+r*height}</span></div>)}
        {[first,last].map((n,i)=><div key={i} className="nl-bar" style={{height:(n-start)/height*100+'%'}}>
          <b>{n} 册</b><span>{i?'本月':'上月'}</span>
        </div>)}
      </div>
      <div className="nl-metrics">
        <div>可见柱高比<b>{fmt(visual)} 倍</b></div>
        <div>实际增长率<b>{fmt(percent,1)}%</b></div>
      </div>
    </div>
    <Slider name="纵轴起点" min={0} max={first-1} value={start} on={set} unit="册"/>
    <div className="nl-options">
      <button type="button" aria-pressed={zero} onClick={()=>set(0)}>从零画起</button>
      <button type="button" aria-pressed={start===twice} onClick={()=>set(twice)}>让柱高翻倍</button>
    </div>
    <Note done={zero}>
      {zero?'从零开始，柱高比就是实际册数之比。':<>起点截去了 {start} 册。两柱只剩 {first-start} 和 {height} 册的高度，{height} ÷ {first-start} {height*100%(first-start)===0?'＝':'≈'} {fmt(visual)}。</>}
      实际多借了 {last-first} 册，增长率始终是 {last-first} ÷ {first} {(last-first)*1000%first===0?'＝':'≈'} {fmt(percent,1)}%。
    </Note>
  </>
}

function Baseline() {
  return <Rounds title="起点能让柱高翻倍吗" count={months.length} Task={BaselineRound}/>
}

function Simpson() {
  const [mix,setMix]=useState([10,90])
  const [linked,link]=useState(false)
  const stations=mix.map((near,i)=>{
    const nearRate=i?90:100
    const farRate=i?40:50
    const short=near*nearRate/100
    const long=(100-near)*farRate/100
    return {name:i?'乙':'甲',near,nearRate,farRate,short,long,onTime:short+long}
  })
  const diff=stations[0].onTime-stations[1].onTime
  function change(index:number,value:number) {
    setMix(mix.map((n,i)=>linked||i===index?value:n))
  }
  return <div className="num-lab">
    <div className="nl-heading"><strong>配送站的排名为什么反转？</strong></div>
    <p>两站各接 100 单。甲在近单和远单中都比乙准时。只改变近单占比，哪一站合计更准时？</p>
    <div className="nl-board">
      <div className="nl-key">
        <span>近单准时</span><span>远单准时</span><span>超时</span>
      </div>
      {stations.map(({name,near,nearRate,farRate,short,long,onTime})=>
        <div key={name} className="nl-station">
          <div className="nl-row"><b>{name}站</b><b>总准时率 {onTime}%</b></div>
          <div className="nl-stack" role="img" aria-label={name+'站近单准时 '+short+' 单，远单准时 '+long+' 单，超时 '+(100-onTime)+' 单'}>
            {[short,long,100-onTime].map((n,i)=><i key={i} style={{width:n+'%'}}>{n>=13?n:''}</i>)}
          </div>
          <div className="nl-rate"><span>近单 {near} × {nearRate}%</span> ＋ <span>远单 {100-near} × {farRate}%</span> <span>＝ {onTime} 单准时</span></div>
        </div>)}
    </div>
    <div className="nl-options" role="group" aria-label="选择订单构成">
      <button type="button" aria-pressed={!linked} onClick={()=>{link(false);setMix([10,90])}}>各自调整</button>
      <button type="button" aria-pressed={linked} onClick={()=>{link(true);setMix([50,50])}}>相同构成</button>
    </div>
    {mix.slice(0,linked?1:2).map((value,i)=><Slider key={i} name={linked?'两站近单':i?'乙站近单':'甲站近单'}
      min={10} max={90} step={10} unit="%" value={value} on={n=>change(i,n)}/>)}
    <Note done={mix[0]===mix[1]}>
      {diff===0?'两站总准时率相同。':(diff>0?'甲':'乙')+'站合计领先 '+Math.abs(diff)+' 个百分点。'}
      {mix[0]===mix[1]?'两站用相同的比例混合订单，甲始终高出 10 个百分点。'+(linked?'试试同时改变近单占比。':'选“相同构成”，可以同时调整两站。')
        :diff<0?'乙站接了更多容易准时的近单。选“相同构成”，把两站放到同一种订单组合下再比。'
        :'两类订单各自的准时率都没变。让甲站接 30% 近单，乙站接 60% 近单，看看谁会领先。'}
    </Note>
  </div>
}

export const activities:Record<string,ComponentType>={
  'math-common-unit':CommonUnit,
  'math-mean':Mean,
  'data-baseline':Baseline,
  'data-simpson':Simpson,
}
