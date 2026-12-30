import {useState, type ComponentType, type ReactNode} from 'react'
import {Check, RefreshCw, Ruler} from 'lucide-react'
import {fmt} from './controls'
import './field.css'

const plots = [
  {mu: 7.5, yieldPerHa: 4, target: 8},
  {mu: 3, yieldPerHa: 5, target: 3},
  {mu: 12, yieldPerHa: 7.5, target: 30},
]

const hills = [
  {base: 100, interval: 20, gaps: 4, metres: 200, west: 2},
  {base: 200, interval: 50, gaps: 3, metres: 250, west: 4},
  {base: 320, interval: 20, gaps: 4, metres: 100, west: 3},
]

type Round = {index: number}
const range = (n: number) => Array.from({length: n}, (_, i) => i)

function Exercise({title, count, Task}: {title: string, count: number, Task: ComponentType<Round>}) {
  const [index, change] = useState(0)
  return <div className="field-lab">
    <div className="field-head">
      <strong>{title}</strong><small>{index + 1} / {count}</small>
      <button type="button" onClick={() => change(i => (i + 1) % count)}><RefreshCw size={15} aria-hidden/>换一题</button>
    </div>
    <Task key={index} index={index}/>
  </div>
}

function Note({kind, children}: {kind: 'guide' | 'check' | 'again', children: ReactNode}) {
  return <div className="field-note" data-kind={kind} role="status" aria-atomic="true">{children}</div>
}

function Tree({x,y,size = 1}: {x: number,y: number,size?: number}) {
  return <g transform={'translate('+x+' '+y+') scale('+size+')'}>
    <ellipse cx="2" cy="3" rx="6" ry="5" fill="#435a38" opacity=".22"/>
    <circle r="5.6" fill="#3a795e"/>
    <circle cx="-1.6" cy="-1.8" r="4.2" fill="#65a578"/>
    <circle cx="-2.8" cy="-3" r="1.8" fill="#b6d480"/>
  </g>
}

function Farmland() {
  return <svg className="field-countryside" viewBox="0 0 420 202" preserveAspectRatio="none" aria-hidden>
    <rect width="420" height="202" fill="#dce8c6"/>
    <path d="M-6 10Q55 25 95 12T210 12T355 10T435 6" fill="none" stroke="#92cfd6" strokeWidth="20"/>
    <path d="M-6 10Q55 25 95 12T210 12T355 10T435 6" fill="none" stroke="#c5edef" strokeDasharray="23 12 11 30" strokeWidth="2"/>
    <path d="M0 105H420M145 24V202M275 24V202M0 187H420" stroke="#f9efcc" strokeWidth="10"/>
    <g transform="translate(326 169)">
      <path d="M0 9H29V23H0Z" fill="#fdfaed"/>
      <path d="M-3 10 3 0H26L32 10Z" fill="#c96c45"/>
      <path d="M8 13H15V23H8Z" fill="#80573e"/>
      <rect x="19" y="13" width="6" height="5" fill="#89b7be"/>
    </g>
    {[[10,32],[11,47],[70,26],[82,24],[143,16],[269,26],[282,24],[410,54],[409,65],[11,145],[10,158],[45,183],[56,187],[68,182],[297,184],[309,182],[376,178],[388,182],[410,159]].map(([x,y],i)=>
      <Tree key={i} x={x} y={y} size={.85+i%3*.18}/>)}
  </svg>
}

function Harvest({index}: Round) {
  const {mu, yieldPerHa, target} = plots[index]
  const [picked, setPicked] = useState<number[]>([])
  const [inHa, setInHa] = useState(false)
  const totalMu = picked.length * mu
  const ha = totalMu / 15
  const perPlot = mu * yieldPerHa / 15
  const tonnes = picked.length * perPlot
  const difference = target - tonnes
  const area = (n: number) => inHa ? fmt(n / 15) + ' 公顷' : fmt(n) + ' 亩'
  return <>
    <p>每公顷预计收麦子 <b>{yieldPerHa} 吨</b>。点选几块田，让总产量刚好达到 <b>{target} 吨</b>。再点一次可以取消。</p>
    <div className="field-tools">
      <span>每块 {area(mu)}</span>
      <button type="button" onClick={() => setInHa(v => !v)}><Ruler size={16} aria-hidden/>{inHa ? '换成亩' : '换成公顷'}</button>
    </div>
    <div className="field-map field-farm">
      <Farmland/>
      <div className="field-plots" role="group" aria-label="选择计入估产的麦田">
        {range(6).map(i => {
          const active = picked.includes(i)
          return <button key={i} type="button" aria-pressed={active}
            aria-label={i + 1 + ' 号田，' + area(mu)}
            onClick={() => setPicked(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i])}>
            <span>{active && <Check size={15} strokeWidth={3} aria-hidden/>}{i+1} 号田</span>
          </button>
        })}
      </div>
    </div>
    <div className="field-harvest">
      <span>已选 <b>{picked.length} 块</b>，共 {area(totalMu)}</span>
      <strong>预计 {fmt(tonnes)} 吨</strong>
    </div>
    <div className="field-track" aria-hidden>
      <span style={{width: picked.length / 6 * 100 + '%'}}/>
      <i style={{left: target / (6 * perPlot) * 100 + '%'}}/>
    </div>
    <Note kind={!difference ? 'check' : difference < 0 ? 'again' : 'guide'}>
      {!picked.length ? <>竖线标出目标 <b>{target} 吨</b>。15 亩合 1 公顷，试试每块田能收多少吨。</> :
        <><b>{!difference ? '正好达到目标。' : difference > 0 ? '还差 ' + fmt(difference) + ' 吨。' : '多了 ' + fmt(-difference) + ' 吨。'}</b>
          {fmt(totalMu)} 亩合 {fmt(ha)} 公顷，预计收 {fmt(ha)} × {yieldPerHa} ＝ {fmt(tonnes)} 吨。
          {!difference && <>反过来验算，{fmt(tonnes)} ÷ {fmt(ha)} ＝ {yieldPerHa} 吨/公顷。</>}
        </>}
    </Note>
  </>
}

// Both roads follow y = 120. Their combined length is six copies of the scale bar.
const scale = 52
const ends = [28, 388]
const names = ['甲路', '乙路']
const ink = ['#2447a8', '#984124']

function Slope({index}: Round) {
  const {base, interval, gaps, metres, west} = hills[index]
  const [shown, setShown] = useState([false, false])
  const [answer, setAnswer] = useState<number | null>(null)
  const lengths = [west, 6 - west]
  const top = base + gaps * interval
  const correct = lengths[0] === lengths[1] ? 2 : lengths[0] > lengths[1] ? 0 : 1
  const options = ['甲路更缓', '乙路更缓', '两路一样缓']
  const heights = range(gaps + 1).map(i => base + i * interval)
  const measurement = (i: number) => names[i] + '占 ' + lengths[i] + ' 个标尺长度，水平距离为 ' + lengths[i] + ' × ' + metres + ' ＝ ' + lengths[i] * metres + ' 米。'
  return <>
    <p>甲、乙两路都从最外圈上坡到最内圈。等高距为 <b>{interval} 米</b>，图下的标尺全长代表 <b>{metres} 米</b>。点图里的按钮量一量。</p>
    <div className="field-map field-hill">
      <svg viewBox="0 0 416 258" role="img"
        aria-label={'等高线图。由外到内的海拔依次为 ' + heights.join('、') + ' 米。下方标尺代表 ' + metres + ' 米。' + measurement(0) + measurement(1)}>
        <rect width="416" height="258" fill="#f7f4e6"/>
        <path d="M-5 4 Q25 48 9 76 T10 149 T7 224 T12 272" stroke="#a7d9df" strokeWidth="9" fill="none"/>
        {heights.map((h,i) => {
          const t = i / gaps
          const left = ends[0] + t * scale * lengths[0]
          const right = ends[1] - t * scale * lengths[1]
          const cx = (left + right) / 2
          const rx = (right - left) / 2
          const ry = 102 - 80 * t
          return <path key={h} d={
            'M' + left + ' 120' +
            'C' + left + ' ' + (120-.63*ry) + ' ' + (cx-.54*rx) + ' ' + (120-ry) + ' ' + cx + ' ' + (120-ry) +
            'S' + right + ' ' + (120-.5*ry) + ' ' + right + ' 120' +
            'C' + right + ' ' + (120+.65*ry) + ' ' + (cx+.33*rx) + ' ' + (120+ry) + ' ' + cx + ' ' + (120+ry) +
            'S' + left + ' ' + (120+.55*ry) + ' ' + left + ' 120Z'
          } fill={['#e6edce','#d4e6b4','#bddba0','#a8ce91','#93c386'][i]}
            stroke="#728a54" strokeWidth="1.35"/>
        })}
        {[[37,46],[48,38],[58,46],[52,58],[359,216],[371,221],[380,211],[46,219],[57,213]].map(([x,y],i)=>
          <Tree key={i} x={x} y={y} size={.85+i%3*.15}/>)}
        <g textAnchor="middle" fontSize="15" fontWeight="650" fill="#385631">
          {heights.map((h,i) => <text key={h} x={208 + i / gaps * (west - 3) * scale} y={23 + i / gaps * 80}
            stroke="#f7f9e9" strokeWidth="4" paintOrder="stroke">{h}</text>)}
        </g>
        {lengths.map((n,i) => {
          const x = (j: number) => ends[i] + (i ? -1 : 1) * j * scale
          const measured = shown[i]
          return <g key={i} stroke={ink[i]} strokeLinecap="round">
            <path d={'M'+x(0)+' 120H'+x(n)} strokeWidth="8" stroke="white"/>
            <path d={'M'+x(0)+' 120H'+x(n)} strokeWidth="4"/>
            {range(n+1).map(j => j===0 || j===n || measured ?
              <circle key={j} cx={x(j)} cy="120" r={j===0 || j===n ? 5.5 : 4} strokeWidth="3" fill="white"/> : null)}
          </g>
        })}
        <g fill="#3f4d49" textAnchor="middle" fontSize="16" fontWeight="600">
          <text x="385" y="26">北</text>
          <path d="M385 33 377 58 385 53 393 58Z"/>
          <path d="M182 229V236H234V229" fill="none" stroke="#3f4d49" strokeWidth="2.5"/>
          <text x="208" y="254">{metres} 米</text>
        </g>
      </svg>
      {names.map((name,i) => {
        const visible = shown[i]
        return <button type="button" key={name} className={'field-route field-route-'+i}
          aria-label={visible ? name+'水平距离 '+lengths[i]*metres+' 米，收起标尺' : '量'+name}
          aria-pressed={visible}
          onClick={() => {
            setAnswer(null)
            setShown(prev => prev.map((v,j) => i === j ? !v : v))
          }}>
          <span>{!visible && <Ruler size={16} aria-hidden/>}{visible ? name : '量'+name}</span>
          {visible && <strong>{lengths[i]*metres} 米</strong>}
        </button>
      })}
    </div>
    <p><b>哪条路的平均坡度更小？</b></p>
    <div className="field-options" role="group" aria-label="比较平均坡度">
      {options.map((text,i) => <button key={text} type="button" aria-pressed={answer === i}
        className={answer !== i ? '' : i === correct ? 'field-pass' : 'field-miss'}
        onClick={() => {setShown([true,true]); setAnswer(i)}}>{text}</button>)}
    </div>
    <Note kind={answer === null ? 'guide' : answer === correct ? 'check' : 'again'}>
      {answer === null ? <>
        {shown.some(Boolean) ? shown.map((v,i) => v ? measurement(i) : '').join('') : '图上数字是海拔，单位是米。'}
        先数 {base} 米到 {top} 米之间有几个间隔，再比较两边等高线的疏密。
      </> : <>
        <b>{answer === correct ? '答对了，' + options[correct] + '。' : '再比较一下两条路的水平距离。'}</b>
        {gaps+1} 条等高线之间有 {gaps} 个间隔，两路都升高 {gaps} × {interval} ＝ {top-base} 米。
        甲路水平距离 {lengths[0]*metres} 米，乙路 {lengths[1]*metres} 米。
        {correct === 2 ? '高差和水平距离都相同，平均坡度也相同。' : '同样的高差摊在更长的水平距离上，坡就更缓。'}
      </>}
    </Note>
  </>
}

export const activities: Record<string, ComponentType> = {
  'agriculture-yield': () => <Exercise title="给麦田估产" count={plots.length} Task={Harvest}/>,
  'earth-contour': () => <Exercise title="在等高线图上量路" count={hills.length} Task={Slope}/>,
}
