import { useState, type PointerEvent, type ReactNode } from 'react'
import { ArrowLeftRight, ChevronLeft, ChevronRight, CircleDashed, Move, Shuffle } from 'lucide-react'
import './geometryLab.css'

const blue = '#3165c7', orange = '#cf652a', mint = '#13816a', ink = '#28486b'
const list = (n: number) => Array.from({ length: n }, (_, i) => i)
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value))
const pretty = (value: number, digits = 2) => String(Number(value.toFixed(digits))).replace('-', '−')
const signed = (value: number) => (value < 0 ? ' − ' : ' + ') + pretty(Math.abs(value))
const rad = (angle: number) => angle * Math.PI / 180
type Point = [number, number]
type Mode = 'note' | 'warn' | 'exact'

function pathAt(steps: number, point: (t: number) => Point) {
  return list(steps + 1).map(i => {
    const [x, y] = point(i / steps)
    return (i ? 'L' : 'M') + x.toFixed(3) + ' ' + y.toFixed(3)
  }).join('')
}

function pointer(event: PointerEvent<SVGSVGElement>): Point {
  const svg = event.currentTarget
  const point = svg.createSVGPoint()
  point.x = event.clientX
  point.y = event.clientY
  const local = point.matrixTransform(svg.getScreenCTM()!.inverse())
  return [local.x, local.y]
}

function Lab({ title, lead, children, status, state = 'note' }: {
  title: string, lead: ReactNode, children: ReactNode, status: ReactNode, state?: Mode
}) {
  return <div className="glx">
    <h3>{title}</h3>
    <p>{lead}</p>
    {children}
    <div className="glx-status" data-state={state} role="status" aria-atomic="true">{status}</div>
  </div>
}

function Range({ name, value, min, max, step = 1, unit = '', on, read }: {
  name: string, value: number, min: number, max: number, step?: number, unit?: string, on: (v: number) => void, read?: string
}) {
  const shown = read ?? pretty(value) + unit
  return <label className="glx-range">
    <span>{name}</span>
    <input type="range" aria-label={name} min={min} max={max} step={step} value={value} aria-valuetext={shown}
      onChange={event => on(event.currentTarget.valueAsNumber)} />
    <b>{shown}</b>
  </label>
}

function Stats({ values }: { values: [string, ReactNode][] }) {
  return <div className="glx-stats">{values.map(([text, value]) => <div key={text} className="glx-stat">
    <span>{text}</span><b>{value}</b>
  </div>)}</div>
}

function Choices({ name, labels, current, on }: {
  name: string, labels: string[], current: number, on: (v: number) => void
}) {
  return <div className="glx-row" role="group" aria-label={name}>
    {labels.map((label, i) => <button type="button" key={label} aria-pressed={current === i} onClick={() => on(i)}>{label}</button>)}
  </div>
}

function Legend({ items }: { items: [string, string][] }) {
  return <div className="glx-legend">{items.map(([color, text]) =>
    <span key={text}><i style={{ color }} />{text}</span>)}</div>
}

function Pythagoras() {
  const [a, setA] = useState(3)
  const [b, setB] = useState(4)
  const [separate, setSeparate] = useState(false)
  const s = 246, u = s * a / (a + b), v = s - u
  const squares = a * a + b * b
  const c = Math.sqrt(squares)
  // 各片只平移，不缩放或旋转。两种排布的外框与三角形面积完全相同。
  const corners = separate ? [[0, u], [s, 0], [u, s], [u, u]] : [[0, 0], [s, 0], [s, s], [0, s]]
  const area = (a + b) ** 2, occupied = 2 * a * b
  return <Lab title="同样的四块，留下多少空地？"
    lead="四块直角三角形一样大。先看它们的斜边围出的正方形，再把四块移到两边。"
    state={separate ? 'exact' : 'note'}
    status={separate ? <>只平移了三角形，外框和四块的总面积都没变。两块空地 {a}²＋{b}²＝{squares}，和原来的 c² 一样大。换一组边长再拼。</>
      : <>四个直角贴着外框，斜边围在里面。外框面积 {area}，扣去四个三角形的 {occupied}，中间还剩 {squares}。怎样把这块面积分成两个正方形？</>}>
    <div className="glx-task">
      <svg className="glx-figure" role="img" viewBox="0 0 330 314"
        aria-label={'直角边 ' + a + ' 和 ' + b + '。' + (separate ? '两个正方形面积 ' + a * a + ' 和 ' + b * b : '中间正方形面积 ' + squares)}>
        <g transform="translate(42 35)">
          <rect width={s} height={s} fill="#ffffff" stroke={ink} strokeWidth="2.7" />
          {separate ? <>
            <rect width={u} height={u} fill="#d6f4e7" />
            <rect x={u} y={u} width={v} height={v} fill="#ffe6b8" />
            <text className="glx-mark" x={u / 2} y={u / 2 + 6} textAnchor="middle">a²</text>
            <text className="glx-mark" x={u + v / 2} y={u + v / 2 + 6} textAnchor="middle">b²</text>
          </> : <>
            <polygon points={[[u, 0], [s, u], [v, s], [0, v]].join(' ')} fill="#d6f4e7" />
            <text className="glx-mark" x={s / 2} y={s / 2 + 6} textAnchor="middle">c² = {squares}</text>
          </>}
          {corners.map(([x, y], i) => <g key={i} className="glx-piece"
            style={{ transform: 'translate(' + x + 'px,' + y + 'px) rotate(' + i * 90 + 'deg)' }}>
            <polygon points={'0,0 ' + u + ',0 0,' + v} fill={['#4375c5', '#4662ad', '#557cb0', '#3c84ae'][i]} stroke="#224979" strokeWidth="1.8" />
            <path d="M0 11H11V0" stroke="#e5f4ff" strokeWidth="1.8" fill="none" />
            <text className="glx-light" textAnchor="middle" transform={'translate(' + u / 3 + ' ' + v / 3 + ') rotate(' + (-90 * i) + ')'} y="5">{i + 1}</text>
          </g>)}
          <g textAnchor="middle">
            <text x={u / 2} y="-11">a = {a}</text><text x={u + v / 2} y="-11">b = {b}</text>
            <text x={s / 2} y={s + 23}>外框边长 {a + b}</text>
          </g>
        </g>
      </svg>
      <div className="glx-aside">
        <div className="glx-row">
          <button className="glx-action" type="button" onClick={() => setSeparate(!separate)}>
            <ArrowLeftRight size={18} aria-hidden />{separate ? '拼回斜边正方形' : '移成两块空地'}
          </button>
        </div>
        <div className="glx-settings">
          <Range name="直角边 a" min={2} max={8} value={a} on={setA} />
          <Range name="直角边 b" min={2} max={8} value={b} on={setB} />
        </div>
        <Stats values={[['a²', a * a], ['b²', b * b], ['c²', area - occupied]]} />
      </div>
    </div>
    <div className="glx-math">c² = {area} − 4 × {pretty(a * b / 2)} = {squares}<br />斜边 c {Number.isInteger(c) ? '=' : '≈'} {pretty(c)}</div>
  </Lab>
}

function QuadraticFormula() {
  const [a, setA] = useState(1)
  const [b, setB] = useState(4)
  const [c, setC] = useState(5)
  const d = b * b - 4 * a * c
  const vertex = -b / (2 * a)
  const height = -d / (4 * a)
  const root = (side: number) => (-b + side * Math.sqrt(d)) / (2 * a)
  const zeros = d < 0 ? [] : d === 0 ? [vertex] : [root(-a), root(a)]
  const X = (x: number) => 180 + x * 26
  const Y = (y: number) => 136 - y * 11.5
  const f = (x: number) => a * x * x + b * x + c
  const axis = X(vertex)
  const exact = Number.isInteger(Math.sqrt(d))
  const eq = (a === -1 ? '−' : '') + 'x²' + (!b ? '' : signed(b) + 'x') + (c ? signed(c) : '')
  const solved = zeros.length ? zeros.map(x => pretty(x, 3)).join('，') : '无实根'
  return <Lab title="移动抛物线，找实根"
    lead="改变常数项 c，让顶点靠近横轴。再换开口方向，观察交点个数和判别式的符号。"
    state={d === 0 ? 'exact' : d < 0 ? 'warn' : 'note'}
    status={d < 0 ? <>平方不可能等于 {d}，曲线与横轴分开。保持 a 和 b 不变，把 c {a > 0 ? '调小' : '调大'}，直到顶点碰到横轴。</>
      : d === 0 ? <>平方等于零，括号里只能是零。两根在 x = {pretty(vertex)} 重合，顶点正好落在横轴上。再把 c 调一格，看两侧有什么不同。</>
      : <>开平方有正负两种取值，2ax＋b = ±√{d}。减去 b，再除以 2a，就得到两个交点的横坐标。无论开口朝哪边，Δ 大于零时都有两个不同的实根。</>}>
    <div className="glx-math">y = {eq}</div>
    <div className="glx-task">
      <svg className="glx-figure" viewBox="0 0 360 272" role="img"
        aria-label={'抛物线 ' + eq + '，顶点横坐标 ' + pretty(vertex) + '，和横轴有 ' + zeros.length + ' 个交点'}>
        {list(13).map(i => <path key={i} stroke="#d8e4f2" d={'M' + X(i - 6) + ' 7V265'} />)}
        {list(11).map(i => <path key={i} stroke="#d8e4f2" d={'M9 ' + Y(2 * i - 10) + 'H351'} />)}
        <path d="M8 136H351M346 131L352 136L346 141M180 265V8M175 14L180 7L185 14" stroke={ink} strokeWidth="1.7" fill="none" />
        {[-6, -4, -2, 2, 4, 6].map(n => <text key={n} className="glx-tick glx-label" textAnchor="middle" x={X(n)} y="156">{pretty(n)}</text>)}
        {[-8, -4, 4, 8].map(n => <text className="glx-tick glx-label" key={n} x="173" textAnchor="end" y={Y(n) + 5}>{pretty(n)}</text>)}
        <text x="344" y="122">x</text><text x="190" y="19">y</text>
        <path d={'M' + axis + ' 8V264'} stroke={orange} strokeDasharray="4 6" strokeWidth="1.8" />
        <path d={pathAt(200, p => [X(14 * p - 7), Y(f(14 * p - 7))])} stroke={blue} strokeWidth="3.3" fill="none" />
        <circle cx={axis} cy={Y(height)} r={d === 0 ? 9 : 5.5} fill={orange} stroke="white" strokeWidth="1.4" />
        {zeros.map((x, i) => <circle key={i} cx={X(x)} cy={Y(0)} r="5.8" fill={mint} stroke="#fff" strokeWidth="1.6" />)}
      </svg>
      <div className="glx-aside">
        <Choices name="开口方向" current={a === 1 ? 0 : 1} labels={['向上 a=1', '向下 a=−1']} on={i => setA(i ? -1 : 1)} />
        <div className="glx-settings">
          <Range name="一次项 b" value={b} min={-4} max={4} step={2} on={setB} />
          <Range name="常数项 c" value={c} min={-6} max={6} on={setC} />
        </div>
        <Stats values={[['Δ = b² − 4ac', d], ['顶点', '(' + pretty(vertex) + ', ' + pretty(height) + ')'], ['交点个数', zeros.length]]} />
      </div>
    </div>
    <Legend items={[[blue, '抛物线'], [orange, '顶点与对称轴'], [mint, '横轴交点']]} />
    <div className="glx-math">({pretty(2 * a)}x{b ? signed(b) : ''})² = {pretty(d)}
      {d >= 0 && <><br />x = ({pretty(-b)} ± √{d}) / {productText(2 * a)}</>}
      <br />{zeros.length ? '实根 x ' + (exact ? '= ' : '≈ ') : ''}{solved}
    </div>
  </Lab>
}

function Wave() {
  const [time, setTime] = useState(5)
  const [radius, setRadius] = useState(10)
  const [period, setPeriod] = useState(40)
  const [reference, save] = useState<{ r: number, t: number }>()
  const cx = 87, cy = 102, scale = 6.4, r = radius * scale
  const angle = time * Math.PI * 2 / period
  const point = (q: number): Point => [cx + r * Math.cos(q), cy - r * Math.sin(q)]
  const [x, y] = point(angle)
  const X = (t: number) => 190 + t * 3
  const h = 12 + radius * Math.sin(angle)
  const trace = (r: number, t: number, end: number) =>
    pathAt(160, p => [X(end * p), cy - r * scale * Math.sin(2 * Math.PI * p * end / t)])
  const projected = X(time)
  const quarter = Math.abs(time % period - period / 4) < 1e-6
  return <Lab title="一只座舱描出一条波"
    lead="座舱从最右端向上转。拖动时刻，虚线把座舱的高度送到右图。留一条旧轨迹，再改半径或周期。"
    state={quarter ? 'exact' : 'note'}
    status={reference ? <>虚线保留半径 {reference.r} 米、周期 {reference.t} 秒的旧轨迹。{reference.r === radius && reference.t === period
      ? '现在两条曲线重合。只改一个条件，比较峰顶高度和相邻峰顶的时间差。'
      : '旧峰高 ' + (12 + reference.r) + ' 米，新峰高 ' + (12 + radius) + ' 米。' + (reference.t === period ? '转速没变，峰顶出现的时刻仍相同。' : '首个峰顶从第 ' + reference.t / 4 + ' 秒移到第 ' + period / 4 + ' 秒。')}</>
      : quarter ? <>转到最高处了。此时正弦为 1，最高点是轮心高度 12 加半径 {radius}，共 {12 + radius} 米。改变周期只会改变到达这里的时间。</>
      : <>圆心离地 12 米，振幅就是半径 {radius} 米。第 {period / 4} 秒第一次到顶，再过 {period} 秒会回到同样的位置。右图只记录前 60 秒。</>}>
    <svg className="glx-figure" viewBox="0 0 386 223" role="img"
      aria-label={'摩天轮和高度曲线。第 ' + time + ' 秒，座舱高约 ' + pretty(h) + ' 米。'}>
      <rect x="9" y={cy + 12 * scale} width="161" height="13" rx="6" fill="#aedecf" />
      <path d="M53 180L87 102 121 180M64 160H110" stroke="#879bb3" strokeWidth="7" fill="none" />
      <circle cx={cx} cy={cy} r={r} fill="#e0efff8a" stroke="#537fbb" strokeWidth="4" />
      {list(8).map(i => {
        const [u, v] = point(angle + Math.PI * i / 4)
        return <g key={i}>
          <line x1={cx} y1={cy} x2={u} y2={v} stroke={i ? '#799ec9' : orange} strokeWidth={i ? 1.8 : 3} />
          <rect x={u - 6} y={v - 5} width="12" height="11" rx="4" stroke="#fff" strokeWidth="1.3" fill={i ? '#5684bc' : orange} />
        </g>
      })}
      <circle cx={cx} cy={cy} r="6" stroke="#fff" strokeWidth="2" fill={ink} />
      {[0, 12, 24].map(n => <g key={n}>
        <path d={'M190 ' + (cy - (n - 12) * scale) + 'H370'} stroke={n === 0 ? ink : '#b6cfe6'} strokeWidth="1.5" strokeDasharray={n === 0 ? undefined : '4 4'} />
        <text className="glx-tick glx-label" x="184" y={cy - (n - 12) * scale + 5} textAnchor="end">{n}</text>
      </g>)}
      {[0, 20, 40, 60].map(t => <g key={t}>
        <path d={'M' + X(t) + ' 25V180'} stroke={t === 0 ? ink : '#d1deee'} strokeWidth="1.5" />
        <text className="glx-tick" x={X(t)} y="202" textAnchor="middle">{t}</text>
      </g>)}
      <text x="232" y="18" textAnchor="middle">高度 / 米</text>
      <text x="87" y="213" textAnchor="middle">第 {time} 秒</text>
      {reference && <path d={trace(reference.r, reference.t, 60)} stroke="#637484" strokeWidth="2.3" strokeDasharray="4 4" fill="none" />}
      <path d={trace(radius, period, 60)} fill="none" stroke="#91b2de" strokeWidth="2.8" />
      <path d={trace(radius, period, time)} fill="none" stroke={blue} strokeWidth="3.5" />
      <path d={'M' + x + ' ' + y + 'H' + projected + 'V179'} stroke={orange} strokeWidth="2.1" strokeDasharray="4 4" fill="none" />
      <circle cx={projected} cy={y} r="5" fill={orange} stroke="#fff" strokeWidth="1.5" />
      <circle cx={x} cy={y} r="7.5" fill={orange} stroke="#fff" strokeWidth="1.8" />
    </svg>
    <div className="glx-settings">
      <Range name="时刻 t" min={0} max={60} on={setTime} unit=" 秒" value={time} />
      <Range name="半径 A" min={4} max={10} on={setRadius} unit=" 米" value={radius} />
    </div>
    <Choices name="一圈所用秒数" labels={['一圈 20 秒', '一圈 40 秒', '一圈 60 秒']} current={period / 20 - 1} on={i => setPeriod((i + 1) * 20)} />
    <div className="glx-row">
      <button type="button" onClick={() => setTime(period / 4)}>移到首个峰顶</button>
      <button type="button" aria-pressed={!!reference} onClick={() => save(reference ? undefined : { r: radius, t: period })}>
        {reference ? '移除旧轨迹' : '留作对照'}
      </button>
    </div>
    <Stats values={[['转过角度', pretty(time * 360 / period) + '°'], ['此刻高度', pretty(h) + ' 米'], ['最低到最高', (12 - radius) + ' 至 ' + (12 + radius) + ' 米']]} />
    <div className="glx-math">h = 12 ＋ {radius} sin({pretty(time * 360 / period)}°)</div>
  </Lab>
}

function Ellipse() {
  const [gap, setGap] = useState(6)
  const [length, setLength] = useState(10)
  const [angle, setAngle] = useState(90)
  const [outline, show] = useState(true)
  const [dots, keep] = useState<number[]>([])
  const a = length / 2, c = gap / 2
  const b = Math.sqrt(Math.max(0, a * a - c * c))
  const valid = length >= gap
  const mark = b === 0 && angle > 180 ? 360 - angle : angle % 360
  const k = 18, cx = 170, cy = 147
  const point = (deg: number): Point => [cx + k * a * Math.cos(rad(deg)), cy - k * b * Math.sin(rad(deg))]
  const [x, y] = point(angle)
  const left = cx - k * c, right = cx + k * c
  const d1 = Math.hypot(x - left, y - cy) / k, d2 = Math.hypot(x - right, y - cy) / k
  const trace = (event: PointerEvent<SVGSVGElement>) => {
    if (!valid || event.buttons !== 1) return
    event.currentTarget.setPointerCapture(event.pointerId)
    const [px, py] = pointer(event)
    if (!b) return setAngle(Math.round(Math.acos(clamp((px - cx) / (k * a), -1, 1)) * 180 / Math.PI))
    const deg = Math.atan2((cy - py) / b, (px - cx) / a) * 180 / Math.PI
    setAngle(Math.round((deg + 360) % 360))
  }
  const change = (setter: (n: number) => void, value: number) => {
    setter(value)
    keep([])
  }
  const shape = !valid ? '绳子太短' : !gap ? '圆' : length === gap ? '线段' : '椭圆'
  return <Lab title="拉紧一根定长绳"
    lead="两端固定在图钉上。拖动笔尖或滑动位置，给不同位置留点。缩短绳子，轨迹什么时候会变成线段？"
    state={!valid ? 'warn' : length === gap || !gap ? 'exact' : 'note'}
    status={!valid ? <>绳长只有 {length}，两钉间距为 {gap}，直着拉都差 {gap - length}。任何绕道只会更长，没有符合条件的笔尖位置。</>
      : !gap ? <>两枚图钉重合，两段绳都从同一点出发，长度各为 {pretty(a)}。等距的笔尖画出一个圆。</>
      : length === gap ? <>没有多余的绳长向外拉。笔尖只能在两钉之间移动，两个端点也允许，轨迹是一条线段。</>
      : <>从笔尖到两钉的距离可以此长彼短，总和始终等于绳长 {length}。绳长大于钉距，且两钉不重合，轨迹是椭圆。距离读数取到小数点后两位。</>}>
    <div className="glx-task">
      <svg viewBox="0 0 340 294" className={'glx-figure' + (valid ? ' glx-drag' : '')} role="img"
        aria-label={shape + '，图钉相距 ' + gap + '，绳长 ' + length + (valid ? '，两段长约 ' + pretty(d1) + ' 和 ' + pretty(d2) : '')}
        onPointerDown={trace} onPointerMove={trace}>
        {list(15).map(i => <g key={i} stroke="#d8e4f1">
          <line x1="44" y1={21 + i * k} x2="296" y2={21 + k * i} />
          <line y1="21" x1={44 + i * k} y2="273" x2={44 + k * i} />
        </g>)}
        <path d={'M' + left + ' 147H' + right} stroke="#8b98ab" strokeWidth="2.5" strokeDasharray="4 4" />
        {valid && outline && (b > 0 ? <ellipse cx={cx} cy={cy} rx={a * k} ry={b * k} fill="#d9efea40" stroke={mint} strokeWidth="2.6" /> :
          <line x1={left} x2={right} y1={cy} y2={cy} stroke={mint} strokeWidth="5" />)}
        {valid && dots.map((deg, i) => {
          const [px, py] = point(deg)
          return <circle key={i} cx={px} cy={py} r="4" fill={mint} stroke="#fff" strokeWidth="1.1" />
        })}
        {valid ? <>
          <line x1={left} x2={x} y1={cy} y2={y} stroke={blue} strokeWidth={gap ? 3.5 : 7} />
          <line x1={right} x2={x} y1={cy} y2={y} stroke={orange} strokeWidth="3.5" strokeDasharray={gap ? undefined : '4 5'} />
        </> : <line x1={left} x2={left + length * k} y1={cy} y2={cy} stroke={blue} strokeWidth="4" />}
        {[left, right].map((px, i) => <g key={i}>
          <circle cx={px} cy={cy} r="6.8" fill={i ? orange : blue} stroke="#fff" strokeWidth="2" />
          {gap > 0 && <text className="glx-label" x={px} y={cy + 24} textAnchor="middle">{i ? '右' : '左'}</text>}
        </g>)}
        {valid && <g data-hand="true">
          <circle cx={x} cy={y} r="13" fill="#fef7d7a6" stroke={ink} strokeWidth="1.6" />
          <circle cx={x} cy={y} r="5" fill={ink} />
        </g>}
      </svg>
      <div className="glx-aside">
        <div className="glx-settings">
          <Range name="两钉间距" min={0} max={10} step={2} value={gap} on={n => change(setGap, n)} />
          <Range name="整根绳长" min={4} max={14} value={length} on={n => change(setLength, n)} />
          {valid && <Range name="笔尖位置" min={0} max={360} value={angle} on={setAngle} read={pretty(angle / 3.6, 1) + '%'} />}
        </div>
        <div className="glx-row">
          <button type="button" disabled={!valid || dots.includes(mark)} onClick={() => keep([...dots, mark])}>留点</button>
          <button type="button" disabled={!valid} aria-pressed={outline} onClick={() => show(!outline)}><CircleDashed size={17} aria-hidden />完整轨迹</button>
        </div>
      </div>
    </div>
    <Stats values={[[gap ? '到左钉' : '第一段', valid ? pretty(d1) : '—'], [gap ? '到右钉' : '第二段', valid ? pretty(d2) : '—'], ['轨迹', shape]]} />
    <div className="glx-math">{valid ? '两段长度和 = ' + length : '绳长 ' + length + ' ＜ 钉距 ' + gap}</div>
  </Lab>
}

const countBits = (n: number) => n.toString(2).split('1').length - 1

function BinomialTheorem() {
  const [n, setN] = useState(4)
  const [scale, setScale] = useState(2)
  const [mask, setMask] = useState(3)
  const groups = list(n + 1).map(k => list(2 ** n).filter(m => countBits(m) === k))
  const k = countBits(mask)
  const active = groups[k]
  const index = active.indexOf(mask)
  const each = scale ** k
  const total = each * active.length
  const term = scale === 1 ? 'x' : scale + 'x'
  const rows = Math.ceil(active.length / 3)
  const positions = list(n).filter(i => (mask & (1 << i)) !== 0).map(i => i + 1)
  const factor = (j: number) => j === 0 ? '常数' : j === 1 ? 'x' : <>x<sup>{j}</sup></>
  return <Lab title="同一项从哪些括号来？"
    lead={<>展开 (1＋{term})<sup>{n}</sup>。每个括号只取一个因子，点括号可在 1 和 {term} 之间切换。看看是谁贡献了同类项。</>}
    state={k > 0 && k < n ? 'note' : 'exact'}
    status={k === 0 ? '每个括号都取 1，只有一种方法，常数项就是 1。点任意一个括号，再观察一次项有几种来源。'
      : k === n ? <>每个括号都取 {term}，也只有一种选法。最高次项的系数为 {scale}<sup>{n}</sup>＝{total}。少选一个，看位置数怎样变。</>
      : <>每种选法都有 {k} 个 {term} 相乘，产生的系数是 {scale}<sup>{k}</sup>＝{each}。固定 {k} 个位置只算一种，合并全部 {active.length} 种，{factor(k)} 的系数才是 {total}。</>}>
    <div className="glx-settings">
      <Range name="括号个数" min={3} max={6} value={n} on={size => { setN(size); setMask(mask & (2 ** size - 1)) }} />
      <Range name="x 前的数" min={1} max={4} value={scale} on={setScale} />
    </div>
    <div className="glx-factor" role="group" aria-label="各括号取出的因子">
      {list(n).map(i => {
        const chosen = !!(mask & (1 << i))
        return <button type="button" key={i} aria-pressed={chosen}
          aria-label={'第 ' + (i + 1) + ' 个括号，当前取 ' + (chosen ? term : '1')}
          onClick={() => setMask(mask ^ (1 << i))}>
          <small>第 {i + 1} 个</small>
          <span>(<span className={chosen ? 'glx-faded' : ''}>1</span>＋<span className={chosen ? '' : 'glx-faded'}>{term}</span>)</span>
        </button>
      })}
    </div>
    <div className="glx-math">{positions.length ? '第 ' + positions.join('、') + ' 个取 ' + term : '全部取 1'}</div>
    <Legend items={[[orange, '取 ' + term], [blue, '取 1']]} />
    <svg className="glx-figure" role="img" viewBox={'0 0 342 ' + (rows * 35 + 18)}
      aria-label={'每一组圆点从左到右代表 ' + n + ' 个括号，共有 ' + active.length + ' 种取法，当前是第 ' + (index + 1) + ' 种。'}>
      {active.map((m, i) => {
        const cols = Math.min(3, active.length - Math.floor(i / 3) * 3)
        return <g key={m} transform={'translate(' + (171 + (i % 3 - (cols - 1) / 2) * 111) + ' ' + (26 + Math.floor(i / 3) * 35) + ')'}>
          <rect x="-52" y="-14.5" width="104" height="29" rx="7" stroke={m === mask ? ink : '#cad9ee'} strokeWidth={m === mask ? 2.8 : 1} fill={m === mask ? '#fff1d4' : 'white'} />
          {list(n).map(j => m & (1 << j)
            ? <rect key={j} x={(j - (n - 1) / 2) * 16 - 5.8} y="-5.8" width="11.6" height="11.6" rx="2" fill={orange} />
            : <circle key={j} cx={(j - (n - 1) / 2) * 16} r="5.5" fill={blue} />)}
        </g>
      })}
    </svg>
    <div className="glx-row">
      <button type="button" disabled={active.length === 1} onClick={() => setMask(active[(index + 1) % active.length])}>
        <Shuffle size={17} aria-hidden />换位置，次数不变
      </button>
    </div>
    <Stats values={[['位置选法', active.length + ' 种'], ['每种系数', each], ['合并系数', total]]} />
    <div className="glx-expansion" role="group" aria-label="按次数查看系数">
      {groups.map((g, j) => <button type="button" key={j} aria-pressed={j === k} aria-label={'查看 ' + j + ' 次项'} onClick={() => setMask(g[0])}>
        <span>{factor(j)}</span>
        <b>{g.length * scale ** j}</b>
      </button>)}
    </div>
  </Lab>
}

const tip = (x0: number, y0: number, x: number, y: number, color: string, label?: string) => {
  const theta = Math.atan2(y - y0, x - x0)
  return <g>
    <line x1={x0} y1={y0} x2={x} y2={y} stroke={color} strokeWidth="3.3" />
    {(x !== x0 || y !== y0) && <path d="M0 0L-11 -5V5Z" fill={color} transform={'translate(' + x + ' ' + y + ') rotate(' + (theta * 180 / Math.PI) + ')'} />}
    {label && <text className="glx-label" x={x + 15 * Math.cos(theta)} y={y + 15 * Math.sin(theta) + 5} textAnchor="middle">{label}</text>}
  </g>
}

const productText = (n: number) => n < 0 ? '(' + pretty(n) + ')' : String(n)
type Columns = [number, number, number, number]

function Determinant() {
  const [vectors, setVectors] = useState<Columns>([2, 1, -1, 2])
  const [previous, setPrevious] = useState<Columns>()
  const [dragging, setDragging] = useState<0 | 2>()
  const [altitude, measure] = useState(false)
  const [a, c, b, d] = vectors
  const det = a * d - b * c
  const [p, q, r, s] = previous ?? vectors
  const old = p * s - q * r
  const X = (x: number) => 170 + x * 24
  const Y = (y: number) => 170 - y * 24
  const base = Math.hypot(a, c)
  const t = base ? (a * b + c * d) / (a * a + c * c) : 0
  const foot: Point = [t * a, t * c]
  const high = Math.hypot(b - foot[0], d - foot[1])
  const shifted = previous && p === a && q === c && (r !== b || s !== d) && old === det
  const outline = ([x1, y1, x2, y2]: Columns) =>
    [[170, 170], [X(x1), Y(y1)], [X(x1 + x2), Y(y1 + y2)], [X(x2), Y(y2)]].join(' ')
  const move = (e: PointerEvent<SVGSVGElement>, start: boolean) => {
    if (e.buttons !== 1) return
    const [x, y] = pointer(e)
    const delta1 = Math.hypot(x - X(a), y - Y(c))
    const delta2 = Math.hypot(x - X(b), y - Y(d))
    const i = start ? (delta1 < delta2 ? 0 : 2) : dragging
    if (i === undefined) return
    if (start) {
      e.currentTarget.setPointerCapture(e.pointerId)
      setDragging(i)
      setPrevious(vectors)
    }
    const temp: Columns = [...vectors]
    temp[i] = clamp(Math.round((x - 170) / 24), -3, 3)
    temp[i + 1] = clamp(Math.round((170 - y) / 24), -3, 3)
    setVectors(temp)
  }
  const transform = (to: Columns) => {
    setPrevious(vectors)
    setVectors(to)
  }
  const shear = [1, -1].find(dir => Math.abs(b + dir * a) <= 3 && Math.abs(d + dir * c) <= 3)
  const explanation = det === 0
    ? '变换后的两条边落在同一条直线上，或有一条缩成零，单位方格被压扁。面积为零，不同输入可能落到同一点。'
    : '单位方格变成面积为 ' + Math.abs(det) + ' 的平行四边形。' + (det > 0 ? '从第一列转向第二列仍是逆时针，朝向保留。' : '从第一列转向第二列改为顺时针，朝向翻转。')
  return <Lab title="拉动两条边，看有向面积"
    lead="每格边长为 1。拖动两支箭头或调整分量，看看单位方格如何变形。试着把两列交换，再让它们重合。"
    state={!det ? 'warn' : 'note'}
    status={<>{explanation}{previous && old === -det && det !== 0 ? '与上次相比，面积相同，方向相反。'
      : shifted && det ? '第二列沿底边方向移动，底和高都没变。'
      : !base ? '把第一列移出原点才能选作底边。' : ''}</>}>
    <div className="glx-task">
      <svg viewBox="0 0 340 340" className="glx-figure glx-drag" role="img"
        aria-label={'第一列为 ' + a + '，' + c + '，第二列为 ' + b + '，' + d + '，行列式为 ' + det}
        onPointerDown={e => move(e, true)} onPointerMove={e => move(e, false)}
        onPointerUp={() => setDragging(undefined)} onPointerCancel={() => setDragging(undefined)}>
        {list(13).map(i => <path key={i} d={'M' + X(i - 6) + ' 10V330M10 ' + Y(i - 6) + 'H330'}
          stroke={i === 6 ? '#829abc' : '#d1deee'} strokeWidth={i === 6 ? 1.6 : 1} />)}
        <rect x={X(0)} y={Y(1)} width="24" height="24" fill="#adbed8" fillOpacity=".45" stroke={ink} strokeDasharray="3 3" />
        {previous && <polygon points={outline(previous)} stroke="#788da7" fill="none" strokeDasharray="5 6" strokeWidth="2.2" />}
        <polygon points={outline(vectors)} fill={det < 0 ? '#f6b45169' : '#6fd4b978'} stroke={det ? mint : orange} strokeWidth="2.2" />
        {altitude && base > 0 && det !== 0 && <g>
          <line x1={170} y1={170} x2={X(foot[0])} y2={Y(foot[1])} stroke={blue} strokeWidth="1.8" strokeDasharray="4 4" />
          <line x1={X(foot[0])} y1={Y(foot[1])} x2={X(b)} y2={Y(d)} stroke="#7547ac" strokeWidth="3" strokeDasharray="5 4" />
          <g transform={'translate(' + X(foot[0]) + ' ' + Y(foot[1]) + ') rotate(' + (Math.atan2(-c, a) * 180 / Math.PI) + ') scale(' + (t > .5 ? -1 : 1) + ' ' + (-Math.sign(det)) + ')'}>
            <path d="M0 7H7V0" fill="none" stroke="#7547ac" strokeWidth="1.6" />
          </g>
          <text className="glx-label" x={X((foot[0] + b) / 2) + 10} y={Y((foot[1] + d) / 2) - 7}>h</text>
        </g>}
        {tip(170, 170, X(a), Y(c), blue)}
        {tip(170, 170, X(b), Y(d), orange)}
        {[[a, c], [b, d]].map(([x, y], i) => <g key={i} data-hand="true">
          <circle cx={X(x)} cy={Y(y)} r={i === 0 ? 8.5 : 6} fill={i ? orange : blue} stroke="white" strokeWidth="1.7" />
          <text className="glx-label glx-mark" textAnchor="middle" x={X(x)} y={Y(y) + (i ? 25 : -14)}>{i ? 'v' : 'u'}</text>
        </g>)}
        <text x="318" y="163">x</text>
        <text x="177" y="25">y</text>
      </svg>
      <div className="glx-aside">
        <div className="glx-settings">
          {['u 横坐标 a', 'u 纵坐标 c', 'v 横坐标 b', 'v 纵坐标 d'].map((label, i) =>
            <Range key={label} name={label} min={-3} max={3} value={vectors[i]} on={n => {
              const next: Columns = [...vectors]
              next[i] = n
              transform(next)
            }} />)}
        </div>
        <div className="glx-row">
          <button type="button" onClick={() => transform([b, d, a, c])}><ArrowLeftRight size={16} aria-hidden />交换两列</button>
          <button type="button" disabled={a === b && c === d} onClick={() => transform([a, c, a, c])}>两列重合</button>
          <button type="button" disabled={!shear || (!a && !c)} onClick={() => {
            if (shear) transform([a, c, b + shear * a, d + shear * c])
          }}>沿底边错动</button>
          <button type="button" disabled={!base} aria-pressed={altitude && !!base} onClick={() => measure(!altitude)}>显示底高</button>
        </div>
      </div>
    </div>
    <Legend items={[[blue, '第 1 列 u'], [orange, '第 2 列 v'], ['#788da7', '灰虚线是原轮廓']]} />
    <Stats values={[['行列式', pretty(det)], ['当前面积', Math.abs(det)], ['上一次面积', previous ? Math.abs(old) : '—']]} />
    <div className="glx-math">ad − bc = {pretty(a)} × {productText(d)} − {productText(b)} × {productText(c)} = {pretty(det)}</div>
    {altitude && base > 0 && <p>取 u 为底，底长约 {pretty(base, 3)}。从 v 的端点向底边所在直线作垂线，高 h 约为 {pretty(high, 3)}。底和高相乘后再取近似值，得到面积 {pretty(base * high)}。</p>}
  </Lab>
}

const flows = [
  { name: '流入加快', rate: '2t', primitive: 't²', f: (t: number) => 2 * t, F: (t: number) => t * t },
  { name: '先流入', rate: '4 − 2t', primitive: '4t − t²', f: (t: number) => 4 - 2 * t, F: (t: number) => 4 * t - t * t },
  { name: '先流出', rate: '2t − 4', primitive: 't² − 4t', f: (t: number) => 2 * t - 4, F: (t: number) => t * t - 4 * t },
]

function Fundamental() {
  const [profile, select] = useState(0)
  const [start, setStart] = useState(1)
  const [stop, setStop] = useState(4)
  const [step, setStep] = useState(0)
  const [lifted, lift] = useState(false)
  const h = [1, .5, .25, .1, .05][step]
  const model = flows[profile]
  const f = model.f
  const F = (t: number) => model.F(t) + (lifted ? 5 : 0)
  const sum = F(stop) - F(start)
  const slope = (F(stop + h) - F(stop)) / h
  const X = (t: number) => 36 + t * 60
  const Y = (r: number) => profile === 0 ? 141 - 10 * r : 100 - 11 * r
  const Z = (s: number) => profile === 0 ? 332 - 4 * s : 289 - 6.8 * s
  const splits = profile > 0 && start < 2 && stop > 2 ? [start, 2, stop] : [start, stop]
  const segments = splits.slice(1).map((to, i) => ({ from: splits[i], to, amount: F(to) - F(splits[i]) }))
  const gained = segments.reduce((s, seg) => s + Math.max(0, seg.amount), 0)
  const lost = gained - sum
  const x0 = Math.max(0, stop - .7), x1 = Math.min(5, stop + 1)
  const slopeLine = (m: number) => pathAt(1, p => {
    const t = x0 + (x1 - x0) * p
    return [X(t), Z(F(stop) + m * (t - stop))]
  })
  return <Lab title="流率图和累计图怎样对应？"
    lead="从 a 秒累计到 t 秒。上图给每秒净流量，下图画一个原函数 F。缩短 t 后的小段 h，比较这段的平均流率和起点流率。"
    state={gained > 0 && lost > 0 ? 'exact' : 'note'}
    status={<>{lifted ? '两端读数都抬高 5，差值不变。' : ''}{start === stop ? '起点和终点重合，累计量为 0。'
      : '这段流入 ' + pretty(gained, 4) + ' 升，流出 ' + pretty(lost, 4) + ' 升，净变化 ' + pretty(sum, 4) + ' 升。'}
      当 h 缩向 0，右边短段的平均流率趋近 {pretty(f(stop))} 升每秒，正好是 F 在 t 处的切线斜率。</>}>
    <Choices name="流率模型" labels={flows.map(m => m.name)} current={profile} on={select} />
    <div className="glx-task">
      <div>
        <svg viewBox="0 0 360 368" className="glx-figure" role="img"
          aria-label={'上图流率为 ' + model.rate + '，起点 ' + start + '，终点 ' + stop + '，净变化 ' + pretty(sum, 4) + ' 升。下图平均斜率 ' + pretty(slope) + '，切线斜率 ' + pretty(f(stop))}>
          <text x="15" y="23">流率 f(t) = {model.rate}</text>
          <text x="15" y="195">原函数 F(t) = {model.primitive}{lifted ? ' ＋ 5' : ''}</text>
          {list(6).map(i => <g key={i}>
            <path d={'M' + X(i) + ' 31V155 M' + X(i) + ' 207V336'} stroke="#d5e3f2" />
            <text textAnchor="middle" x={X(i)} y="355" className="glx-tick">{i}</text>
          </g>)}
          {segments.map(({ from, to, amount }, i) => <polygon key={i}
            points={[[X(from), Y(0)], [X(from), Y(f(from))], [X(to), Y(f(to))], [X(to), Y(0)]].join(' ')}
            fill={amount >= 0 ? '#acdccc' : '#ffc8a2'} />)}
          <path d={'M36 30V155M36 ' + Y(0) + 'H342 M36 207V336M36 ' + Z(0) + 'H342'} fill="none" stroke="#8197b2" strokeWidth="1.6" />
          <text className="glx-tick" x="27" y={Y(0) + 5} textAnchor="end">0</text>
          <text className="glx-tick" x="27" y={Z(0) + 5} textAnchor="end">0</text>
          <path d={pathAt(1, p => [X(p * 5), Y(f(p * 5))])} fill="none" stroke={blue} strokeWidth="3" />
          <path d={pathAt(100, p => [X(p * 5), Z(F(p * 5))])} fill="none" stroke={blue} strokeWidth="3" />
          {[start, stop].map((t, i) => <g key={i}>
            <path d={'M' + X(t) + ' 32V153 M' + X(t) + ' 207V336'}
              stroke={i ? orange : mint} strokeDasharray="5 4" strokeWidth="1.9" />
            <circle cx={X(t)} cy={Y(f(t))} r="5" stroke="white" strokeWidth="1.3" fill={i ? orange : mint} />
            <text x={X(t) + (i ? 7 : -7)} y="169" textAnchor={i ? 'start' : 'end'}>{i ? 't' : 'a'}</text>
          </g>)}
          <path d={slopeLine(f(stop))} fill="none" stroke={mint} strokeWidth="2.8" />
          <path d={slopeLine(slope)} fill="none" stroke={orange} strokeDasharray="6 4" strokeWidth="2.5" />
          <circle cx={X(start)} cy={Z(F(start))} r="5" stroke="white" strokeWidth="1.3" fill={mint} />
          <circle cx={X(stop + h)} cy={Z(F(stop + h))} r="4.5" fill="white" stroke={orange} strokeWidth="2.3" />
          <circle cx={X(stop)} cy={Z(F(stop))} r="5.3" stroke="white" strokeWidth="1.3" fill={orange} />
          <text x="186" y="354" textAnchor="middle" className="glx-label glx-tick">秒</text>
        </svg>
        <Legend items={[[mint, '下图切线'], [orange, '短段割线']]} />
      </div>
      <div className="glx-aside">
        <div className="glx-settings">
          <Range name="起点 a" min={0} max={3.5} step={.5} value={start} unit=" 秒" on={n => {
            setStart(n)
            setStop(Math.max(stop, n))
          }} />
          <Range name="终点 t" min={start} max={4} step={.25} value={stop} unit=" 秒" on={setStop} />
          <Range name="缩短小段 h" min={0} max={4} value={step} read={pretty(h) + ' 秒'} on={setStep} />
        </div>
        <div className="glx-row">
          <button type="button" aria-pressed={lifted} onClick={() => lift(!lifted)}>{lifted ? '撤去常数 5' : '原函数加 5'}</button>
        </div>
        <Stats values={[['平均流率', pretty(slope)], ['t 时流率', pretty(f(stop))]]} />
      </div>
    </div>
    <div className="glx-math">净变化 = F(t) − F(a)<br />= {pretty(F(stop), 4)} − {productText(Number(F(start).toFixed(4)))} = {pretty(sum, 4)} 升</div>
  </Lab>
}

const budgets = [
  { a: 1, b: 1, c: 10, label: 'x＋y＝10' },
  { a: 2, b: 1, c: 12, label: '2x＋y＝12' },
  { a: 1, b: 3, c: 12, label: 'x＋3y＝12' },
]

function Lagrange() {
  const [choice, select] = useState(0)
  const [share, setShare] = useState(30)
  const [arrows, show] = useState(true)
  const { a, b, c, label } = budgets[choice]
  const xmax = c / a, ymax = c / b
  const x = xmax * share / 100, y = ymax * (1 - share / 100)
  const area = x * y
  const optimum = share === 50
  const side = 244 / c
  const X = (x: number) => 38 + x * side
  const Y = (y: number) => 300 - y * side
  const touch = (e: PointerEvent<SVGSVGElement>) => {
    if (e.buttons !== 1) return
    e.currentTarget.setPointerCapture(e.pointerId)
    const [px, py] = pointer(e)
    // 投影到约束线段，再取最近的百分格。指针在直线外也不会改变总预算。
    const s = ((px - X(0)) * xmax + (py - Y(ymax)) * ymax) / (side * (xmax ** 2 + ymax ** 2))
    setShare(clamp(Math.round(100 * s), 0, 100))
  }
  const lx = X(x), ly = Y(y)
  const fg = Math.hypot(y, x), gg = Math.hypot(a, b)
  const tx = b * y - a * x
  return <Lab title="限制不变，矩形能围多大？"
    lead="拖动直线上的角点，或调整横边占用的份额。蓝框表示面积，虚曲线上的矩形与当前矩形等面积。"
    state={optimum ? 'exact' : !area ? 'warn' : 'note'}
    status={optimum ? <>面积线和约束线刚好相切，两个梯度同向。此时 ax＝by＝{c / 2}，最大面积是 {pretty(area)}。{a === b ? '试试不等权的限制，最优的长宽还相等吗？' : '两边长度不同，但各占一半预算。'}</>
      : !area ? <>走到端点，一条边变成 0，面积也等于 0。沿约束线往中间走，看看有没有更大的矩形。</>
      : <>沿约束线向右走，横边每增长 1，纵边就要减少 {a === 1 && b === 3 ? '1/3' : pretty(a / b)}。当前往{tx > 0 ? '右' : '左'}微移能让面积增加。留意等面积曲线与直线的两个交点何时合成一个。</>}>
    <Choices name="预算约束" labels={budgets.map(v => v.label)} current={choice} on={select} />
    <div className="glx-task">
      <svg className="glx-figure glx-drag" viewBox="0 0 350 338" role="img"
        aria-label={'约束 ' + label + '，矩形宽 ' + pretty(x) + '，高 ' + pretty(y) + '，面积 ' + pretty(area, 4)}
        onPointerDown={touch} onPointerMove={touch}>
        {list(c + 1).map(i => <path key={i} d={'M' + X(i) + ' ' + Y(c) + 'V300M38 ' + Y(i) + 'H' + X(c)} stroke="#d4e0f0" />)}
        <path d="M38 34V300H316" fill="none" stroke="#8095b0" strokeWidth="1.8" />
        <text x="322" y="305">x</text><text x="31" y="24">y</text>
        <text x="31" y="319" className="glx-tick" textAnchor="end">0</text>
        <text x={X(xmax)} y="321" className="glx-label" textAnchor="middle">{xmax}</text>
        <text x="29" y={Y(ymax) + 6} className="glx-label" textAnchor="end">{ymax}</text>
        <rect x="38" y={ly} width={x * side} height={y * side} stroke={blue} strokeWidth="2" fill="#659de53d" />
        {area > 0 && <path d={pathAt(140, t => {
          const u = area / c + (c - area / c) * t
          return [X(u), Y(area / u)]
        })} fill="none" stroke={mint} strokeWidth="2.5" strokeDasharray="5 4" />}
        <line x1={X(0)} y1={Y(ymax)} x2={X(xmax)} y2={Y(0)} stroke={ink} strokeWidth="2.8" />
        {!optimum && area > 0 && <circle cx={X(xmax - x)} cy={Y(ymax - y)} r="5.7" fill="white" stroke={mint} strokeWidth="2.4" />}
        {arrows && <>
          {tip(lx, ly, lx + 51 * y / fg, ly - 51 * x / fg, orange)}
          {tip(lx, ly, lx + 34 * a / gg, ly - 34 * b / gg, blue)}
        </>}
        <circle data-hand="true" cx={lx} cy={ly} r="8" fill={optimum ? mint : orange} stroke="white" strokeWidth="2" />
      </svg>
      <div className="glx-aside">
        <Range name="横边占用 ax" min={0} max={100} value={share} unit="%" on={setShare} />
        <div className="glx-row">
          <button type="button" disabled={share === 0} onClick={() => setShare(Math.max(0, share - 5))}><ChevronLeft size={17} aria-hidden />左移</button>
          <button type="button" disabled={share === 100} onClick={() => setShare(Math.min(100, share + 5))}>右移<ChevronRight size={17} aria-hidden /></button>
          <button type="button" disabled={optimum} onClick={() => setShare(100 - share)}>交换份额</button>
          <button type="button" aria-pressed={arrows} onClick={() => show(!arrows)}><Move size={16} aria-hidden />梯度方向</button>
        </div>
        <Stats values={[['横边 x', pretty(x)], ['纵边 y', pretty(y)], ['面积 xy', pretty(area, 4)]]} />
      </div>
    </div>
    <div className="glx-math">{pretty(a * x)} ＋ {pretty(b * y)} = {c}</div>
    {arrows && <>
      <Legend items={[[orange, '面积梯度 (' + pretty(y) + ', ' + pretty(x) + ')'], [blue, '约束梯度 (' + a + ', ' + b + ')']]} />
      <p>箭头只比较方向。沿约束向右的方向向量为 ({b}, −{a})，与面积梯度的点积是 {pretty(tx)}。{optimum ? '点积为零，沿线的一阶变化为零。' : '点积为正表示向右能增加面积，为负时则相反。'}</p>
    </>}
  </Lab>
}

export const activities = {
  'math-pythagoras': Pythagoras,
  'math-quadratic-formula': QuadraticFormula,
  'math-ellipse': Ellipse,
  'math-wave': Wave,
  'math-binomial-theorem': BinomialTheorem,
  'math-determinant': Determinant,
  'math-fundamental': Fundamental,
  'math-lagrange': Lagrange,
}
