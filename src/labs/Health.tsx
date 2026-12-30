import {useState} from 'react'
import {fmt,Slider} from './controls'
import './health.css'

const lapMetres=400
const maxLapSeconds=200
const paceWidth=(secondsPerKm:number)=>100*secondsPerKm/(maxLapSeconds*1000/lapMetres)+'%'

function minutes(seconds:number){
  const rounded=Math.round(seconds)
  return Math.floor(rounded/60)+'分'+String(rounded%60).padStart(2,'0')+'秒'
}

export function PaceSplits(){
  const [long,setLong]=useState(false)
  const [laps,setLaps]=useState([120,112,120])
  const [focus,select]=useState(1)
  // 切换第二段的距离时，保持每 400 米用时不变。
  const legs=laps.map((lap,i)=>{
    const factor=long&&i===1?2:1
    return {factor,metres:lapMetres*factor,seconds:lap*factor,pace:lap*1000/lapMetres}
  })
  const elapsed=legs.map((_,i)=>legs.slice(0,i+1).reduce((sum,leg)=>sum+leg.seconds,0))
  const distance=legs.reduce((sum,leg)=>sum+leg.metres,0)/1000
  const average=elapsed[2]/distance
  const fastest=Math.min(...legs.map(leg=>leg.pace))
  const winners=legs.flatMap((leg,i)=>leg.pace===fastest?[i+1]:[])
  const current=legs[focus]
  return <div className="health-lab">
    <p>试着把第二段的距离和用时一起翻倍。哪段最快？这里只比较虚构记录，不设个人训练目标。</p>
    <div className="health-options" role="group" aria-label="分段距离">
      {['每段 400 米','第二段 800 米'].map((name,i)=>
        <button key={name} className="btn outline" type="button" aria-pressed={long===!!i}
          onClick={()=>{setLong(!!i);select(1)}}>{name}</button>)}
    </div>
    {legs.map(({seconds,factor},i)=><div key={i} onFocus={()=>select(i)}>
      <Slider name={'第'+(i+1)+'段用时'} min={80*factor} max={maxLapSeconds*factor} step={2*factor} value={seconds} unit="秒"
        on={value=>{select(i);setLaps(laps.map((lap,j)=>i===j?value/factor:lap))}}/>
    </div>)}
    <table aria-label="各段距离、累计时间与配速">
      <thead><tr><th scope="col">分段距离</th><th scope="col">累计用时</th><th scope="col">每公里用时</th></tr></thead>
      <tbody>{legs.map(({metres,pace},i)=><tr key={i}>
        <th scope="row">{i+1} · {metres} 米</th>
        <td>{elapsed[i]} 秒</td>
        <td className="health-pace">
          <div><span aria-hidden="true"><b style={{width:paceWidth(pace)}}/><i style={{left:paceWidth(average)}}/></span>
            {minutes(pace)}</div>
        </td>
      </tr>)}</tbody>
    </table>
    <p className="health-caption">横条越短，配速越快。虚线表示全程平均配速，用总时间除以总距离，四舍五入到秒。</p>
    <p className="result" aria-live="polite">
      <strong>{winners.length===3?'三段一样快':'第'+winners.join('、')+'段'+(winners.length===2?'并列':'')+'最快'}</strong>。
      全程 {distance} 公里，平均每公里 {minutes(average)}。<br/>
      第{focus+1}段用时为 {elapsed[focus]} − {elapsed[focus-1]??0} ＝ {current.seconds} 秒。
      换成每公里用时，{current.seconds} ÷ {current.metres/1000} ＝ {current.pace} 秒，即 {minutes(current.pace)}。
    </p>
  </div>
}

export function CardScreening(){
  const [share,setShare]=useState(10)
  const [sensitivity,setSensitivity]=useState(90)
  const [specificity,setSpecificity]=useState(90)
  const [mode,choose]=useState(0)
  // 用 10,000 张卡，两项百分数的整数部分相乘就是张数。
  const marked=share*100, plain=10000-marked
  const hits=share*sensitivity, correct=(100-share)*specificity
  const misses=marked-hits, alarms=plain-correct
  const lit=hits+alarms
  const measures=[
    {name:'阳性预测值',group:'亮灯',target:'有标记',part:hits,total:lit},
    {name:'灵敏度',group:'有标记',target:'亮灯',part:hits,total:marked},
    {name:'特异度',group:'无标记',target:'未亮灯',part:correct,total:plain},
  ]
  const {name,group,target,part,total}=measures[mode]
  const percent=total?part/total*100:null
  return <div className="health-lab">
    <p>用 10,000 张卡片模拟筛查，亮灯代表阳性。只把有标记卡的占比降到 1%，亮灯的卡里还有多少带标记？</p>
    <Slider name="有标记占比" value={share} min={1} max={99} on={setShare} unit="%"/>
    <Slider name="灵敏度" value={sensitivity} max={100} on={setSensitivity} unit="%"/>
    <Slider name="特异度" value={specificity} max={100} on={setSpecificity} unit="%"/>
    <div className="health-options" role="group" aria-label="选择指标，查看它的分母">
      {measures.map((m,i)=><button key={m.name} type="button" className="btn outline"
        aria-pressed={mode===i} onClick={()=>choose(i)}>{m.name}</button>)}
    </div>
    <table aria-label="模拟筛查的卡片张数">
      <thead><tr><th scope="col">卡片</th><th scope="col">亮灯</th><th scope="col">未亮灯</th><th scope="col">合计</th></tr></thead>
      <tbody>
        <tr><th scope="row">有标记</th><td data-part={mode!==2}>{hits}</td><td data-rest={mode===1}>{misses}</td><td>{marked}</td></tr>
        <tr><th scope="row">无标记</th><td data-rest={mode!==1}>{alarms}</td><td data-part={mode===2}>{correct}</td><td>{plain}</td></tr>
      </tbody>
      <tfoot><tr><th scope="row">合计</th><td>{lit}</td><td>{10000-lit}</td><td>10000</td></tr></tfoot>
    </table>
    <p className="health-caption">实色格是分子，加上斜纹格就是分母。切换指标，观察要数哪一组卡。</p>
    {percent!==null&&<div className="health-share" aria-hidden="true"><b style={{width:percent+'%'}}/></div>}
    <p className="result" aria-live="polite">{percent===null?
      <>没有卡片亮灯，分母为 0，<strong>无法计算阳性预测值</strong>。</>:
      <>{total} 张{group}的卡里，有 {part} 张{target}。<br/>
        {name} ＝ {part} ÷ {total} {(part*10000)%total?'≈':'＝'} <strong>{fmt(percent)}%</strong>。</>
    }</p>
    <p className="health-caption">本实验只演示卡片的条件概率，不能据此判断个人健康状况。</p>
  </div>
}

export const activities = {
  'sports-pace': PaceSplits,
  'sports-split': PaceSplits,
  'medicine-screen': CardScreening,
}
