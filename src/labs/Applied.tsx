import {useState} from 'react'
import {Bars,Slider,fmt} from './controls'
import {battery,contrast,profit,step} from './models'

export function Tokens(){
  const [history,change]=useState<{context:string,n:number,token:string}[]>([])
  const [n,pick]=useState(.74)
  const context='清晨的'+history.map(r=>r.token).join('')
  const result=step(context,n)
  return <>
    <p>这个小模型只有两轮，概率预先给定。拖动抽样值，试试同一个开头能接出几种句子。</p>
    <div className="token-tape">清晨的{history.map(({token},i)=><b key={i}>{token}</b>)}{result&&<em>？</em>}</div>
    {result?<><div className="token-track">
      {result.choices.map(([word,p])=><span key={word} style={{width:(p*100)+'%'}}>{word} {fmt(p*100)}%</span>)}
      <i style={{left:n*100+'%'}}/></div>
      <Slider name="抽样值" value={n} on={pick} max={.99} step={.01}/>
      <p className="result">{fmt(n)} {n<result.choices[0][1]?'小于':'不小于'} {result.choices[0][1]}，所以会选「{result.token}」。</p>
      <div className="buttons"><button className="btn primary" onClick={()=>{change([...history,{context,n,token:result.token}]);pick(.12)}}>接上「{result.token}」</button><button className="btn outline" onClick={()=>pick(Math.floor(Math.random()*100)/100)}>随机抽一个值</button></div>
    </>:<><p>把第一轮的输出接到输入后面，第二轮用到了新的上下文。</p>
      {history.map(({context,token,n})=><p key={context}>「{context}」抽到 {fmt(n)}，接上「{token}」。</p>)}
      <button className="btn primary" onClick={()=>{change([]);pick(.3)}}>换一条分支试试</button></>}
  </>
}
export function BreakEven(){
  const [cost,fixed]=useState(1200)
  const [price,sell]=useState(10)
  const [unit,buy]=useState(4)
  const [qty,volume]=useState(200)
  const {margin,limit,net}=profit(cost,price,unit,qty)
  return <>
    <p>试试提高材料成本，或把售价调到与每杯成本相同。每月要卖多少杯？</p>
    <Bars numbers={[[ '总收入',qty*price,'元','#219d77'],['总成本',cost+qty*unit,'元','#ed9240']]}/>
    <Slider name="月固定成本" value={cost} min={300} max={3600} step={100} on={fixed} unit="元"/>
    <Slider name="每杯售价" value={price} min={2} max={20} on={sell} unit="元"/>
    <Slider name="每杯变动成本" value={unit} min={1} max={12} on={buy} unit="元"/>
    <Slider name="月销量" value={qty} max={600} on={volume} unit="杯"/>
    <p className="result">单杯贡献 {margin} 元。{limit===null?'每卖一杯都无法分摊固定成本，无法靠增加销量保本。':'保本至少卖 '+limit+' 杯。'}本月{net===0?'正好保本':net<0?'亏损 '+(-net)+' 元':'盈利 '+net+' 元'}。</p>
  </>
}
export function PowerBank(){
  const [mah,set]=useState(10000)
  const [eff,adjust]=useState(80)
  const [w,draw]=useState(4)
  const {nominal,usable,hours}=battery(mah,3.7,eff,w)
  return <>
    <p>电芯标称电压固定为 3.7 伏。先换算能量，再算平均能用多久。</p>
    <Bars numbers={[['标称能量',nominal,'Wh'],['可用能量',usable,'Wh','#179a78']]}/>
    <Slider name="标称容量" min={2000} max={30000} value={mah} on={set} step={1000} unit="mAh"/>
    <Slider name="总效率" min={50} max={100} value={eff} on={adjust} unit="%"/>
    <Slider name="平均功率" min={1} max={25} value={w} on={draw} unit="W"/>
    <p className="result">{fmt(usable)} Wh ÷ {w} W ≈ <strong>{fmt(hours)} 小时</strong>。如果平均功率翻倍，时间就会减半。</p>
  </>
}
export function Stop(){
  const [v,speed]=useState(10)
  const [t,react]=useState(1)
  const [a,brake]=useState(5)
  const distance=(v:number)=>v*t+v*v/(2*a)
  return <>
    <p>假设制动期间减速度恒定，比较速度加倍前后的总距离。这里只比较模型，不用作实际跟车依据。</p>
    <Bars numbers={[[v+' m/s',distance(v),'米'],[2*v+' m/s',distance(v*2),'米','#dc8034']]}/>
    <Slider name="起始速度" value={v} min={1} max={20} on={speed} unit="m/s"/>
    <Slider name="反应时间" value={t} min={.5} max={2} step={.1} on={react} unit="秒"/>
    <Slider name="减速度大小" value={a} min={2} max={8} step={.5} on={brake} unit="m/s²"/>
    <p className="result">起始速度下，反应距离 {fmt(v*t)} 米，制动距离 {fmt(v*v/(2*a))} 米。速度翻倍后，制动距离变成 4 倍，总距离约为原来的 {fmt(distance(2*v)/distance(v))} 倍。</p>
  </>
}
export function Mix(){
  const [s,sugar]=useState(10)
  const [h,water]=useState(90)
  return <>
    <p>假设糖能完全溶解，没有损失。保持糖的质量不变，逐步加水。</p>
    <Bars numbers={[['糖',s,'克','#dc923e'],['水',h,'克'],['糖水',s+h,'克','#15966c']]}/>
    <Slider name="糖" value={s} on={sugar} min={1} max={50} unit="克"/>
    <Slider name="水" value={h} on={water} min={50} max={350} step={5} unit="克"/>
    <p className="result">糖的质量分数 = {s} ÷ ({s} + {h}) × 100% ≈ {fmt(100*s/(s+h))}%。分母是整杯糖水的质量。</p>
  </>
}
export function Chain(){
  const [a,first]=useState(15)
  const [b,second]=useState(10)
  return <>
    <p>生产者在这段时间新增的生物量含 10,000 个能量单位。下面的传递效率可以调整。</p>
    <Bars numbers={[['生产者',10000,''],['初级消费者',100*a,''],['次级消费者',a*b,'','#168461']]}/>
    <Slider name="第一次传递" value={a} min={5} max={30} unit="%" on={first}/>
    <Slider name="第二次传递" value={b} min={5} max={30} unit="%" on={second}/>
    <p className="result">逐级乘两次，剩下 {a*b} 个单位，占最初的 {fmt(a*b/100)}%。</p>
  </>
}
export function Moment(){
  const [left,a]=useState(2)
  const [right,b]=useState(3)
  const [load,adjust]=useState(6)
  const diff=left*load-right*4
  return <>
    <p>忽略横杆自重，两个力都竖直向下。移动作用点，怎样才能让左右力矩相等？</p>
    <svg className="plot" viewBox="0 0 400 122" role="img" aria-label="可调力臂的水平杠杆示意图">
      <path d="M200 67L184 96H216Z" fill="#abc0eb"/><path d="M29 64H371" stroke="#21479e" strokeWidth={6} strokeLinecap="round"/>
      {[-4,-3,-2,-1,0,1,2,3,4].map(i=><circle key={i} cx={200+40*i} cy={64} r="2" fill="white"/>)}
      {[[200-40*left,load],[200+40*right,4]].map(([x,v])=><g key={x} transform={'translate('+x+' 0)'}><text x={0} y={20} textAnchor="middle" fontSize={14} fill="#814604">{v} N</text><path d="M0 26V53 M-6 47L0 54L6 47" stroke="#d4872f" strokeWidth={3} fill="none"/></g>)}
      <text x="200" y="111" fill="#58719c" fontSize="12" textAnchor="middle">每格 1 米</text>
    </svg>
    <Slider name="左侧力" value={load} on={adjust} min={1} max={8} unit="N"/>
    <Slider name="左侧力臂" value={left} on={a} min={1} max={4} unit="米"/>
    <Slider name="右侧力臂" value={right} on={b} min={1} max={4} unit="米"/>
    <p className="result">左侧 {left*load} 牛·米，右侧 {right*4} 牛·米。{diff===0?'两边力矩平衡。':diff>0?'左边有向下转的趋势。':'右边有向下转的趋势。'}</p>
  </>
}

export function Palette(){
  const [sky,setSky]=useState('#436cd3')
  const [sail,setSail]=useState('#fba343')
  const [mono,gray]=useState(false)
  const ratio=contrast(sky,sail)
  return <>
    <p>修改一对颜色。切到灰度，看看船帆与背景的边界是否还清楚。</p>
    <svg className="plot" viewBox="0 0 400 164" aria-label="对比帆船与天空的颜色" style={{filter:mono?'grayscale(1)':''}} role="img">
      <rect width="400" height="164" fill={sky}/>
      <path fill="#fff" opacity=".24" d="M0 115Q85 105 165 115T323 115T439 115V164H0Z"/>
      <path d="M193 17V103H124Z M201 41V103H248Z" fill={sail}/>
      <path d="M111 111H260L242 128H135Z" fill="#192743"/>
      <circle cx="330" cy="39" r="15" fill="#fffbe6" opacity=".9"/>
    </svg>
    <div className="pick-hues">
      <label>背景 <input type="color" aria-label="背景色" value={sky} onChange={e=>setSky(e.target.value)}/></label>
      <label>船帆 <input type="color" aria-label="船帆颜色" value={sail} onChange={e=>setSail(e.target.value)}/></label>
      <label><input type="checkbox" checked={mono} onChange={e=>gray(e.target.checked)}/> 灰度</label>
    </div>
    <p className="result">彩色原图两色的相对亮度对比度约为 {fmt(ratio)}∶1。{ratio<2?'两种颜色的亮度比较接近。试着加深背景。':'再选一个更接近背景亮度的颜色比较。'}</p>
  </>
}

export const activities = {
  'cs-next-token': Tokens,
  'economics-break-even': BreakEven,
  'physics-battery': PowerBank,
  'physics-stopping': Stop,
  'chemistry-concentration': Mix,
  'biology-efficiency': Chain,
  'engineering-moment': Moment,
  'arts-contrast': Palette,
  'arts-scheme': Palette,
  'design-contrast': Palette,
}
