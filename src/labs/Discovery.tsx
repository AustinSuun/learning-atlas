import { useId, useState, type ComponentType, type PointerEvent, type ReactNode } from 'react'
import './discovery.css'

const steps = (n: number) => Array.from({ length: n }, (_, i) => i)
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value))
const radians = (angle: number) => angle * Math.PI / 180

// The drawing and the native range input control the same value.
// Use the SVG transform, including any scaling applied by the surrounding lesson.
function dragDrawing(set: (x: number, y: number) => void) {
  function move(event: PointerEvent<SVGSVGElement>) {
    const svg = event.currentTarget
    const matrix = svg.getScreenCTM()
    if (!matrix) return
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse())
    set(point.x, point.y)
  }
  return {
    onPointerDown(event: PointerEvent<SVGSVGElement>) {
      if (!event.isPrimary || event.button !== 0) return
      event.currentTarget.setPointerCapture(event.pointerId)
      move(event)
    },
    onPointerMove(event: PointerEvent<SVGSVGElement>) {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) move(event)
    },
  }
}

function Dial({ name, value, min, max, step, label, onChange }: {
  name: string, value: number, min: number, max: number, step: number,
  label: string, onChange: (next: number) => void
}) {
  return <label className="discovery-dial">
    <span>{name}</span>
    <input type="range" aria-label={name} aria-valuetext={label}
      value={value} min={min} max={max} step={step}
      onChange={event => onChange(event.currentTarget.valueAsNumber)} />
    <strong>{label}</strong>
  </label>
}

function Observation({ done = false, children }: { done?: boolean, children: ReactNode }) {
  return <div className="discovery-note" data-success={done} role="status" aria-atomic="true">
    {children}
  </div>
}

const radius = 40
const startX = 210 - Math.PI * radius
const course = 2 * Math.PI * radius
const markRadius = radius - 4
function wheelAt(progress: number) {
  const angle = progress / 100 * 2 * Math.PI
  const x = startX + radius * angle
  return {
    x,
    rotation: progress * 3.6,
    markX: x + markRadius * Math.sin(angle),
    markY: 55 - markRadius * Math.cos(angle),
  }
}

function Rolling() {
  const [progress, setProgress] = useState(25)
  const [traces, showTraces] = useState(true)
  const { x, rotation, markX, markY } = wheelAt(progress)
  const direction = ['上面', '右上方', '右边', '右下方', '下面', '左下方', '左边', '左上方'][Math.round(progress / 12.5) % 8]
  const track = steps(progress + 1).map(i => {
    const point = wheelAt(i)
    return point.markX + ',' + point.markY
  }).join(' ')
  const move = (px: number) => setProgress(clamp(Math.round(100 * (px - startX) / course), 0, 100))
  const label = progress === 0 ? '起点' : progress % 25 === 0 ? '第 ' + progress / 25 + ' 格' : '第 ' + Math.ceil(progress / 25) + ' 格内'
  return <div className="discovery">
    <strong>两个红点，谁会跑到下面？</strong>
    <p>车轮向右滚，积木向右滑。拖动画面或点“走一格”，看它们走过相同的路。</p>
    <svg className="discovery-board discovery-drag" viewBox="0 0 420 209" role="img"
      aria-label={'车轮的红点在' + direction + '，积木的红点始终在上面。'} {...dragDrawing(move)}>
      <rect width="420" height="209" fill="#f2f8ff" />
      <rect y="108" width="420" height="101" fill="#fff8ed" />
      {[95, 190].map(y => <g key={y}>
        <path d={'M22 ' + y + 'H398'} stroke="#a5b7ce" strokeWidth="2.5" strokeLinecap="round" />
        {steps(5).map(i => <path key={i} d={'M' + (startX + i * course / 4) + ' ' + y + 'v7'} stroke="#6481a9" strokeWidth="2.5" />)}
      </g>)}
      <g transform={'translate(' + x + ' 55) rotate(' + rotation + ')'}>
        <circle r="40" fill="#22406e" />
        <circle r="31" fill="#e4efff" stroke="#5481d7" strokeWidth="3" />
        {steps(6).map(i => <path key={i} d="M0 0V-29" transform={'rotate(' + (i * 60) + ')'} stroke="#6390df" strokeWidth="5" />)}
        <circle r="10" fill="#234880" /><circle r="4" fill="#fff" />
      </g>
      <g transform={'translate(' + x + ' 130)'}>
        <rect x="-40" width="80" height="60" rx="8" fill="#b7622c" />
        <rect x="-40" width="80" height="54" rx="8" fill="#eda357" />
        <path d="M-29 9H29M-29 43H29" stroke="#ffcd8d" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M-13 31-2 20 11 31M-2 21V39" stroke="#884119" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" fill="none" />
      </g>
      {traces && <g fill="none" stroke="#b72447" strokeWidth="3" strokeDasharray="3 6" strokeLinecap="round">
        <polyline points={track}/>
        <path d={'M' + startX + ' 130H' + x} />
      </g>}
      <g stroke="#fff" strokeWidth="2.6" fill="#db1748">
        <circle cx={markX} cy={markY} r="7.5" />
        <circle cx={x} cy="130" r="7.5" />
      </g>
    </svg>
    <Dial name="向右移动" min={0} max={100} step={1} value={progress} label={label} onChange={setProgress} />
    <div className="discovery-actions">
      <button type="button" disabled={!progress} onClick={() => setProgress((Math.ceil(progress / 25) - 1) * 25)}>退一格</button>
      <button type="button" className="discovery-main" disabled={progress === 100} onClick={() => setProgress((Math.floor(progress / 25) + 1) * 25)}>走一格</button>
      <button type="button" aria-pressed={traces} onClick={() => showTraces(!traces)}>画出轨迹</button>
    </div>
    <Observation done={progress === 50 || progress === 100}>
      <b>车轮上的红点在{direction}。</b>
      {progress === 100 ? '滚完一圈，它又回到轮子上方。积木一直没有转动。'
        : progress === 0 ? '两个点都在上面。猜猜走两格后，哪个点会来到下面？'
        : '积木上的红点一直朝上。' + (progress === 50 ? '车轮刚好滚了半圈。' : '再移动一格，看看红点会到哪里。')}
    </Observation>
  </div>
}

const wire = '#354f76'
function Circuit() {
  const [a, closeA] = useState(false)
  const [b, closeB] = useState(true)
  const lit = a && b
  const glowId = useId()
  const status = '甲开关' + (a ? '闭合' : '断开') + '，乙开关' + (b ? '闭合' : '断开')
  const switches = [
    { name: '甲', x: 101, closed: a, toggle: () => closeA(!a) },
    { name: '乙', x: 319, closed: b, toggle: () => closeB(!b) },
  ]
  return <div className="discovery">
    <strong>让电流绕一圈，点亮小灯泡</strong>
    <p>点图中的开关或下方按钮。试过只合上一个开关后，再把两个都合上。</p>
    <svg className="discovery-board" viewBox="0 0 420 216" role="img"
      aria-label={'串联电路，' + status + '。灯泡' + (lit ? '发光。' : '没亮。')}>
      <defs>
        <radialGradient id={glowId}>
          <stop offset="0" stopColor="#ffda62" stopOpacity=".94"/>
          <stop offset="1" stopColor="#ffdc79" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <rect width="420" height="216" fill={lit ? '#fff9ed' : '#f1f6fd'} />
      {lit && <circle cx="210" cy="57" r="77" fill={'url(#' + glowId + ')'} />}
      <path d="M177 146H131M71 146H44Q32 146 32 134V76Q32 64 44 64H184Q196 64 196 76V85H203M217 85H224V76Q224 64 236 64H376Q388 64 388 76V134Q388 146 376 146H349M289 146H243"
        fill="none" stroke={lit ? '#167661' : wire} strokeWidth="5" strokeLinecap="round" />
      {lit && <g fill="#167661">
        <path d="M119 56 133 64 119 72ZM280 56 294 64 280 72ZM24 107 32 93 40 107ZM380 93 388 107 396 93Z"/>
      </g>}
      <path d="M198 74C198 63 184 61 184 44A26 26 0 0 1 236 44C236 61 222 63 222 74Z"
        stroke={lit ? '#ba7213' : '#5476a3'} strokeWidth="3" fill={lit ? '#fff5a5' : 'white'}/>
      <path d="M203 85V66L199 46L205 52L210 44L215 52L221 46L217 66V85"
        fill="none" stroke={lit ? '#b66316' : wire} strokeWidth="3" strokeLinejoin="round"/>
      <rect x="197" y="71" width="26" height="17" rx="4" fill="#526885"/>
      <path d="M201 75H219M201 80H219" stroke="#d9e9fd" strokeWidth="2" strokeLinecap="round" />
      {lit && [-75, -40, 0, 40, 75].map(angle => <path key={angle} d="M210 10V5" stroke="#d37d13" strokeWidth="3.5"
        strokeLinecap="round" transform={'rotate(' + angle + ' 210 44)'}/>)}
      <g transform="translate(210 146)">
        <rect x="-37" y="-9" width="9" height="18" rx="2" fill="#8b9fb6"/>
        <rect x="-31" y="-18" width="65" height="36" rx="5" fill="#274675"/>
        <path d="M-26-18H-4V18H-26Q-31 18-31 13V-13Q-31-18-26-18Z" fill="#c5671f"/>
        <path d="M-24 0H-11M-17.5-6.5V6.5M9 0H22" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round"/>
      </g>
      {switches.map(sw => <g key={sw.name} transform={'translate(' + sw.x + ' 146)'} className="discovery-switch"
        onClick={sw.toggle}>
        <rect x="-46" y="-50" width="92" height="101" rx="13" fill="transparent"/>
        <rect x="-41" y="-8" width="82" height="21" rx="6" fill="#d6e1ef"/>
        <path d="M-30 0H30" stroke={sw.closed ? '#167661' : '#c1652e'} strokeWidth="7" strokeLinecap="round" transform={sw.closed ? '' : 'rotate(-33 -30 0)'}/>
        <g stroke={wire} fill="white" strokeWidth="3"><circle cx="-30" r="6"/><circle cx="30" r="6"/></g>
        <text y="41" fontSize="18" fontWeight="650" fill={wire} textAnchor="middle">{sw.name}</text>
      </g>)}
    </svg>
    <div className="discovery-actions">
      {switches.map(sw => <button key={sw.name} type="button" aria-pressed={sw.closed} onClick={sw.toggle}>
        {sw.name}开关 · {sw.closed ? '已闭合' : '已断开'}
      </button>)}
    </div>
    <Observation done={lit}>
      <b>{lit ? '灯亮了。' : '灯还没亮。'}</b>
      {lit ? '从电池正极出发，经过甲、灯泡和乙，能回到负极。再断开任意一个开关试试。'
        : (a || b ? (a ? '乙' : '甲') + '开关处还有缺口。' : '甲和乙两处都有缺口。') + '电流需要一条完整的路。'}
    </Observation>
    <small>只在图上操作，不用真实电池或电源。</small>
  </div>
}

const forces = [[6, 3], [2, 6], [5, 5], [4, 8], [7, 5]] as const

// Twelve 5 cm intervals, shown as 25 SVG units each. Products are measured
// at the horizontal start. The stopped, tilted preview indicates direction only.
function beamState(left: number, right: number, tick: number, released: boolean) {
  const leftArm = 5 * tick
  const rightArm = 60 - leftArm
  const leftMoment = left * leftArm
  const rightMoment = right * rightArm
  const difference = rightMoment - leftMoment
  const angle = released ? Math.sign(difference) * 8 : 0
  const pivot = 60 + 25 * tick
  const position = (offset: number) => ({
    x: pivot + offset * Math.cos(radians(angle)),
    y: 80 + offset * Math.sin(radians(angle)),
  })
  return { leftArm, rightArm, leftMoment, rightMoment, difference, angle, pivot,
    a: position(-5 * leftArm), b: position(5 * rightArm) }
}

function Lever() {
  const [index, setIndex] = useState(0)
  const [tick, setTick] = useState(6)
  const [released, setReleased] = useState(false)
  const [left, right] = forces[index]
  const { leftArm, rightArm, leftMoment, rightMoment, difference, angle, pivot, a, b } = beamState(left, right, tick, released)
  const side = difference < 0 ? '左' : '右'
  const balanced = difference === 0
  const move = (next: number) => { setReleased(false); setTick(next) }
  const sides = [
    { position: a, force: left, color: '#325cba', arm: leftArm, moment: leftMoment, name: '左' },
    { position: b, force: right, color: '#b55417', arm: rightArm, moment: rightMoment, name: '右' },
  ]
  return <div className="discovery">
    <strong>把支点移到哪里，横杆才会平衡？</strong>
    <p>两端的重物固定。拖动图中的支点，每格 5 厘米。先猜哪边会下沉，再松手观察。</p>
    <svg className="discovery-board discovery-drag" viewBox="0 0 420 210" role="img"
      aria-label={'左端 ' + left + ' 牛，右端 ' + right + ' 牛。支点离左端 ' + leftArm + ' 厘米。' +
        (angle ? side + '端下沉。' : '横杆水平。')}
      {...dragDrawing(x => move(clamp(Math.round((x - 60) / 25), 2, 10)))}>
      <rect width="420" height="210" fill="#f3f7fe"/>
      <rect x="18" y="188" width="384" height="8" rx="4" fill="#d6e2f2"/>
      <path d="M85 192H335" stroke="#7890b4" strokeDasharray="2 5" strokeWidth="2" />
      <g transform={'translate(' + pivot + ' 80)'}>
        <path d="M0-2-18 27H18Z" fill="#268676"/>
        <rect x="-8" y="25" width="16" height="85" rx="3" fill="#478782"/>
        <rect x="-23" y="99" width="46" height="18" rx="7" fill="#126b60"/>
        <path d="M-10 108H10M-7 104-12 108-7 112M7 104 12 108 7 112" stroke="#fff" strokeWidth="2" fill="none" strokeLinejoin="round"/>
      </g>
      <g transform={'rotate(' + angle + ' ' + pivot + ' 80)'}>
        <rect x="50" y="72" width="320" height="16" rx="6" fill="#233f68" />
        {steps(13).map(i => <circle key={i} cx={60 + 25 * i} cy="80" r={i % 2 === 0 ? 3.5 : 2.4} fill="#dbe6fa" />)}
      </g>
      {sides.map(({ position, color, force, name }) => <g key={name} transform={'translate(' + position.x + ' ' + position.y + ')'}>
        <path d="M0-28V36" stroke={color} strokeWidth="2.5" strokeDasharray="4 3" />
        <path d="M-6 14 0 22 6 14" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle r="5" fill="#fff" stroke={color} strokeWidth="3" />
        <rect x="-22" y="29" width="44" height="31" rx="6" fill={color} />
        <text y="51" fontSize="18" textAnchor="middle" fill="white" fontWeight="650">{force} N</text>
      </g>)}
      {!angle && <g fill="none" strokeWidth="1.8">
        <path d={'M60 46H' + pivot + 'V70M60 40V52'} stroke="#4169be" />
        <path d={'M' + pivot + ' 46H360M360 40V52'} stroke="#c96d31"/>
        <path d={'M' + pivot + ' 40V57'} stroke="#127067"/>
        <path d="M60 54H68V46M352 46V54H360" stroke="#7590b8"/>
      </g>}
      <circle cx={pivot} cy="80" r="8" fill="#edfff6" stroke="#187763" strokeWidth="3"/>
      <circle cx={pivot} cy="80" r="3.5" fill="#187763"/>
      {!angle && <text x={pivot} y="30" fill="#166b5f" fontWeight="650" textAnchor="middle" fontSize="17">支点</text>}
    </svg>
    <Dial name="支点距左端" min={2} max={10} step={1} value={tick} label={leftArm + ' 厘米'} onChange={move} />
    <div className="discovery-values">
      {sides.map(({ name, force, arm, moment }) => <div key={name}>
        {name}侧 {force} × {arm}<strong>{moment} 牛·厘米</strong>
      </div>)}
    </div>
    <div className="discovery-actions">
      <button type="button" className="discovery-main" onClick={() => setReleased(!released)}>{released ? '扶平横杆' : '松手观察'}</button>
      <button type="button" onClick={() => { setIndex((index + 1) % forces.length); setReleased(false) }}>换一组重物</button>
    </div>
    <Observation done={balanced && released}>
      <b>{released ? (balanced ? '横杆平衡了。' : side + '端下沉。') : '横杆暂时被扶住。'}</b>
      {balanced ? (released ? '两侧的力与力臂的乘积相等，能保持水平。' : '两边的乘积一样大。松手验证一下。')
        : released ? side + '侧的乘积较大。试着把支点向' + side + '移，缩短这一侧的力臂。'
        : '竖直虚线是力的作用线。比较支点到两条线的水平距离。'}
    </Observation>
    <small>忽略横杆自重。数值按横杆水平时计算，倾斜图只表示松手后的转动方向。</small>
  </div>
}

const targets = [55, 25, 70, 40, 15] as const
const mirrorX = 210
const mirrorY = 200
function rayPoint(angle: number, distance: number) {
  return { x: mirrorX + distance * Math.sin(radians(angle)), y: mirrorY - distance * Math.cos(radians(angle)) }
}
function pointerAngle(x: number, y: number) {
  const angle = Math.atan2(Math.abs(x - mirrorX), mirrorY - y) * 180 / Math.PI
  return clamp(Math.round(angle / 5) * 5, 0, 75)
}

function Reflection() {
  const [angle, setAngle] = useState(30)
  const [round, setRound] = useState(0)
  const target = targets[round]
  const hit = angle === target
  const glowId = useId()
  const aim = rayPoint(target, 155)
  const source = rayPoint(-angle, 155)
  const reflected = rayPoint(angle, 155)
  const turn = ' ' + mirrorX + ' ' + mirrorY + ')'
  const description = angle === 0 ? '垂直入射，沿原路返回。'
    : '入射角和反射角都是 ' + angle + '°。光线与镜面成 ' + (90 - angle) + '°。'
  return <div className="discovery">
    <strong>调节入射光，让反射光打中靶心</strong>
    <p>目标方向与镜面成 <b>{90 - target}°</b>。拖动光线或调节入射角。白色虚线是法线。</p>
    <svg className="discovery-board discovery-drag" viewBox="0 0 420 234" role="img"
      aria-label={'上方是光源与光靶，下方是水平镜面。' + description + (hit ? '已命中。' : '未命中。')}
      {...dragDrawing((x, y) => setAngle(pointerAngle(x, y)))}>
      <defs>
        <radialGradient id={glowId}>
          <stop offset="0" stopColor="#57f3cd" stopOpacity=".85" />
          <stop offset="1" stopColor="#57f3cd" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="420" height="234" fill="#152d4e"/>
      <path d="M55 200A155 155 0 0 1 365 200" stroke="#59779b" fill="none" strokeWidth="1.5" strokeDasharray="3 6" />
      <path d="M108 200A102 102 0 0 1 312 200" stroke="#496482" fill="none" strokeWidth="1.5" />
      {steps(37).map(i => <path key={i} transform={'rotate(' + (i * 5 - 90) + turn}
        d={i % 3 === 0 ? 'M210 98V85' : 'M210 98V92'} stroke={i % 3 === 0 ? '#a8bdd5' : '#6083a9'} strokeWidth="1.7" />)}
      <path d="M210 9V200" stroke="#e2ecff" strokeWidth="2" strokeDasharray="5 6" />
      <text x="229" y="24" fontSize="16" fill="#e2ecff">法线</text>
      {[-1, 1].map(sign => {
        const arc = rayPoint(sign * angle, 66)
        const tint = sign < 0 ? '#ffbe54' : '#66f1e6'
        return <g key={sign} fill={tint}>
          {angle !== 0 && <path d={'M210 200V134 A66 66 0 0 ' + (sign < 0 ? 0 : 1) + ' ' + arc.x + ' ' + arc.y + ' Z'}
            fillOpacity=".13" stroke={tint} strokeOpacity=".65" strokeWidth="1.7" />}
        </g>
      })}
      <path d="M20 200H400V212H20Z" fill="#7498ba" />
      <path d="M20 200H400" stroke="#e7f5ff" strokeWidth="4" />
      {steps(19).map(i => <path key={i} d={'M' + (24 + 20 * i) + ' 211l11-8'} stroke="#34587c" strokeWidth="2" />)}
      <text x="369" y="229" fill="#deedff" textAnchor="middle" fontSize="16">镜面</text>
      <g transform={'translate(' + aim.x + ' ' + aim.y + ')'}>
        {hit && <circle r="33" fill={'url(#' + glowId + ')'}/>}
        <circle r="15" fill="#173659" stroke={hit ? '#63f7cf' : 'white'} strokeWidth="2.8" />
        <circle r="9.5" fill="none" stroke="#e58d8d" strokeWidth="3" />
        <circle r="4" fill="#ffb8ac"/>
      </g>
      <path d={'M' + source.x + ' ' + source.y + 'L210 200'} stroke="#ffbe54" strokeWidth={angle === 0 ? 7 : 3.4} />
      <path d={'M210 200L' + reflected.x + ' ' + reflected.y} stroke="#5ae7db" strokeWidth="3.4"/>
      <path d="M203 81 210 95 217 81Z" transform={'rotate(' + -angle + turn} fill="#ffbe54"/>
      <path d="M203 128 210 114 217 128Z" transform={'rotate(' + angle + turn} fill="#5ae7db"/>
      <g transform={'translate(' + source.x + ' ' + source.y + ') rotate(' + -angle + ')'}>
        <rect x="-9" y="-22" width="18" height="23" rx="4" fill="#dceafa" />
        <path d="M-8-7H8L14 6V11H-14V6Z" fill="#f0a842" />
        <path d="M-12 9H12" stroke="#fff1bc" strokeWidth="4" strokeLinecap="round" />
        <path d="M-5-16H5M-5-12H5" stroke="#7893ad" strokeWidth="2"/>
      </g>
      <circle cx="210" cy="200" r="4.5" fill="white"/>
      {angle !== 0 && <circle cx={reflected.x} cy={reflected.y} r={hit ? 5 : 4} fill="#b1fff1" />}
    </svg>
    <Dial name="入射角" value={angle} min={0} max={75} step={5} label={angle + '°'} onChange={setAngle} />
    <div className="discovery-values discovery-angles">
      <div>反射角<strong>{angle}°</strong></div>
      <div>与镜面的夹角<strong>{90 - angle}°</strong></div>
    </div>
    <div className="discovery-actions">
      <button type="button" aria-pressed={angle === 0} onClick={() => setAngle(0)}>垂直入射</button>
      <button type="button" className="discovery-main" onClick={() => setRound((round + 1) % targets.length)}>换一个靶位</button>
    </div>
    <Observation done={hit}>
      <b>{hit ? '命中靶心！' : angle === 0 ? '光沿原路返回。' : angle < target ? '光点偏向法线。' : '光点偏向镜面。'}</b>
      {hit ? '入射角和反射角都是 ' + angle + '°。与镜面的夹角是 90° − ' + angle + '° = ' + (90 - angle) + '°。'
        : angle === 0 ? '这时入射角和反射角都是 0°。把光线向外移，观察两角怎样变化。'
        : '两个角都从法线量起。把入射角调' + (angle < target ? '大' : '小') + '，看看反射光往哪边走。'}
    </Observation>
  </div>
}

export const activities: Record<string, ComponentType> = {
  'physics-roll': Rolling,
  'physics-loop': Circuit,
  'physics-lever': Lever,
  'physics-reflection': Reflection,
}
