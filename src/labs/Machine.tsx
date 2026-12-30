import { useState, type ComponentType } from 'react'
import { fmt } from './controls'
import './machine.css'

type RangeProps = {
  label: string
  unit: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
}

function Adjust({ label, unit, value, min, max, step = 1, onChange }: RangeProps) {
  return <label className="machine-adjust">
    <span>{label}</span><b>{value} {unit}</b>
    <input type="range" aria-label={label} aria-valuetext={value + ' ' + unit}
      min={min} max={max} step={step} value={value}
      onChange={event => onChange(event.currentTarget.valueAsNumber)} />
  </label>
}

// 两轮共用模数和 25° 压力角。沿基圆渐开线取样，在齿侧留出少许绘图间隙。
const tau = 2 * Math.PI
function gearOutline(n: number) {
  const pitch = n / 2, root = pitch - 1.25, tip = pitch + 1
  const angle = 25 * tau / 360, base = pitch * Math.cos(angle)
  const half = (radius: number) => {
    const a = Math.acos(Math.min(1, base / radius))
    return (Math.PI / 2 - .07) / n + Math.tan(angle) - angle - (Math.tan(a) - a)
  }
  const points: string[] = []
  const point = (r: number, a: number) => points.push(fmt(r * Math.cos(a), 3) + ',' + fmt(r * Math.sin(a), 3))
  for (let i = 0; i < n; i++) {
    const center = tau * i / n
    point(root, center - Math.PI / n)
    point(root, center - half(root))
    for (let j = 0; j <= 12; j++) {
      const start = Math.max(base, root)
      const r = start + (tip - start) * Math.min(j, 12 - j) / 6
      point(r, center + (j <= 6 ? -1 : 1) * half(r))
      if (j === 6) point(tip, center + half(tip))
    }
    point(root, center + half(root))
  }
  return points.join(' ')
}
const outlines = new Map([12, 18, 24, 30, 36].map(n => [n, gearOutline(n)]))

function Wheel({ teeth, x, scale, turns, driven = false }: {
  teeth: number, x: number, scale: number, turns: number, driven?: boolean
}) {
  const radius = scale * teeth / 2
  const hub = Math.min(15.5, radius * .38)
  const color = driven ? '#087f71' : '#345ecb'
  return <g transform={'translate(' + x + ' 111)'}>
    <g className="machine-wheel" style={{ transform: 'rotate(' + (360 * turns) + 'deg)' }}>
      <polygon points={outlines.get(teeth)} fill={color} transform={'scale(' + scale + ') rotate(' + (driven ? 180 / teeth : 0) + ')'} />
      <circle r={radius * .68} fill="none" stroke="#fff" strokeOpacity=".21" strokeWidth={radius * .25} />
      {[60, 120, 180, 240, 300].map(a => <circle key={a} transform={'rotate(' + a + ')'}
        cy={-radius * .68} r={radius * .085} fill="#f8fbff" />)}
      <path d={'M0 0V-' + radius * .7} stroke="#ffdf73" strokeWidth="4" strokeLinecap="round" />
      <circle cy={-radius * .7} r={radius * .105} fill="#ffdf73" />
    </g>
    <circle r={hub} fill="white" stroke={color} strokeWidth="1.5" />
    <text y="6" fill={color} textAnchor="middle" fontSize="17" fontWeight="700">{teeth}</text>
  </g>
}

function Gears() {
  const [driven, setDriven] = useState(36)
  const [turns, setTurns] = useState(0)
  const passed = Math.abs(turns) * 12
  const output = passed / driven
  const scale = Math.min(308 / (14 + driven), 202 / (driven + 2))
  const left = 170 - driven * scale / 2
  const right = 170 + 6 * scale
  const exact = passed * 100 % driven === 0
  const success = turns === 2 && output === 1
  return <div className="machine-lab">
    <p>左轮有 12 齿。要让左轮顺时针转 2 圈时，右轮反向转 1 圈，右轮该选多少齿？</p>
    <div className="machine-board">
      <svg key={driven} className="machine-gears" viewBox="0 0 340 222" role="img"
        aria-label={'左侧主动轮 12 齿，右侧从动轮 ' + driven + ' 齿，黄色标记指示转角'}>
        <Wheel teeth={12} x={left} scale={scale} turns={turns} />
        <Wheel teeth={driven} x={right} scale={scale} turns={-turns * 12 / driven} driven />
      </svg>
      <div className="machine-pair">
        <div>主动轮<strong>{turns ? (turns > 0 ? '顺时针 ' : '逆时针 ') : ''}{Math.abs(turns)} 圈</strong></div>
        <div>从动轮<strong>{turns ? (turns > 0 ? '逆时针 ' : '顺时针 ') : ''}<span>{!exact && '约 '}{fmt(output)} 圈</span></strong></div>
      </div>
    </div>
    <Adjust label="从动轮齿数" unit="齿" value={driven} min={12} max={36} step={6}
      onChange={n => { setDriven(n); setTurns(0) }} />
    <div className="machine-buttons">
      <button type="button" onClick={() => setTurns(t => t - 1)}>逆转一圈</button>
      <button type="button" className="machine-emphasis" onClick={() => setTurns(t => t + 1)}>顺转一圈</button>
    </div>
    <div className="machine-report" role="status" data-done={success}>
      {turns === 0 ? '转动左轮，观察两根黄针。换轮后从零计圈。' : <>
        <b>{success ? '正好！' : ''}两轮都转过 {passed} 齿。</b>
        右轮{turns > 0 ? '逆时针' : '顺时针'}转 {passed} ÷ {driven} {exact ? '＝' : '≈'} <span>{fmt(output)} 圈。</span>
        {turns < 0 && '试试让左轮从起点顺时针转。'}
        {turns === 2 && !success && (output > 1 ? '换个齿数更多的右轮试试。' : '试着减少右轮齿数。')}
      </>}
    </div>
  </div>
}

function Divider() {
  const [upper, setUpper] = useState(1)
  const [lower, setLower] = useState(1)
  const sum = upper + lower
  const current = 6 / sum
  const voltage = 6 * lower / sum
  const y = 174 - voltage * 26
  return <div className="machine-lab">
    <p>电源固定为 6 伏，中点不取电。调节两只串联电阻，让中点相对负端恰好为 2 伏。</p>
    <div className="machine-board">
      <svg className="machine-circuit" viewBox="0 0 338 192" role="img"
        aria-label={'上方电阻分得 ' + fmt(6 - voltage) + ' 伏，下方分得 ' + fmt(voltage) + ' 伏'}>
        <path d="M46 70V18H149V174H46V122" fill="none" stroke="#465d83" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="46" cy="96" r="26" fill="white" stroke="#465d83" strokeWidth="2.5" />
        <path d="M41 80h10m-5 -5v10M41 112h10" fill="none" stroke="#465d83" strokeWidth="2" />
        <text x="46" y="102" textAnchor="middle" fontSize="16" fill="#283f66">6 V</text>
        <rect x="138" y="35" width="22" height="45" rx="2" stroke="#345ecb" fill="#dfe8ff" strokeWidth="2.5" />
        <rect x="138" y="112" width="22" height="45" rx="2" stroke="#087f71" fill="#d6f4ed" strokeWidth="2.5" />
        <g fontSize="16" fontWeight="600">
          <text x="126" y="63" textAnchor="end" fill="#254eae">{upper} kΩ</text>
          <text x="126" y="140" textAnchor="end" fill="#09695f">{lower} kΩ</text>
        </g>
        <path d={'M149 96H187L242 ' + y} fill="none" stroke="#596987" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="149" cy="96" r="5" fill="#253655" />
        <g strokeWidth="1.8" stroke="#9daec9">
          <path d="M155 18H275M155 174H275" />
        </g>
        <path d={'M252 18V' + y} stroke="#345ecb" strokeWidth="17" />
        <path d={'M252 ' + y + 'V174'} stroke="#087f71" strokeWidth="17" />
        <path d={'M239 ' + y + 'H271'} stroke="#1d2e4f" strokeWidth="3" />
        <g fill="#354965" fontSize="16">
          <text x="279" y="23">6 V</text><text x="279" y="179">0 V</text>
          <text x="277" y={y + 5} fontWeight="700" fill="#056355">{fmt(voltage)} V</text>
        </g>
      </svg>
      <div className="machine-pair">
        <div>上方压降<strong>{fmt(6 - voltage)} 伏</strong></div>
        <div>下方压降<strong>{fmt(voltage)} 伏</strong></div>
      </div>
    </div>
    <div className="machine-resistors">
      <Adjust label="上方电阻" unit="千欧" value={upper} min={1} max={6} onChange={setUpper} />
      <Adjust label="下方电阻" unit="千欧" value={lower} min={1} max={6} onChange={setLower} />
    </div>
    <button type="button" className="machine-swap" disabled={upper === lower}
      onClick={() => { setUpper(lower); setLower(upper) }}>互换上下电阻</button>
    <div className="machine-report" role="status" data-done={voltage === 2}>
      <b>中点电压 6 × {lower} ÷ {sum} {(6 * lower * 100) % sum === 0 ? '＝' : '≈'} {fmt(voltage)} 伏。</b>
      {voltage === 2 ? '达标！下方电阻占总阻值的三分之一。' : voltage > 2 ? '偏高，增大上方或减小下方电阻试试。' : '偏低，增大下方或减小上方电阻试试。'}
      串联电流{600 % sum === 0 ? '为' : '约为'} <span>{fmt(current)} 毫安。</span>
    </div>
  </div>
}

const capacity = 12
function Basin({ label, volume, spill = 0 }: { label: string, volume: number, spill?: number }) {
  return <div className="machine-basin">
    <span>{label}</span>
    <div className="machine-pool" aria-hidden="true">
      <i style={{ height: volume / capacity * 100 + '%' }} />
      {spill > 0 && <span>溢 {spill}</span>}
    </div>
    <strong>{volume} m³</strong>
  </div>
}

function Overflow() {
  const [earlyRain, setEarlyRain] = useState(true)
  const [earlyDrain, setEarlyDrain] = useState(2)
  const lateDrain = 8 - earlyDrain
  // 两段各自均匀进、出水，固定总排水量不超过初始存量。
  const first = 8 + (earlyRain ? 10 : 0) - earlyDrain
  const spill = Math.max(0, first - capacity)
  const stored = Math.min(first, capacity)
  const final = stored + (earlyRain ? 0 : 10) - lateDrain
  return <div className="machine-lab">
    <p>池容量 12 立方米，原有 8 立方米。雨水共 10 立方米，两段合计排水 8 立方米。各段进出水均匀，第一段最少排多少才不溢流？</p>
    <div className="machine-buttons" role="group" aria-label="降雨时段">
      <button type="button" aria-pressed={earlyRain} onClick={() => setEarlyRain(true)}>第一段下雨</button>
      <button type="button" aria-pressed={!earlyRain} onClick={() => setEarlyRain(false)}>第二段下雨</button>
    </div>
    <div className="machine-board machine-pools" role="group" aria-label="各时刻存水量">
      <Basin label="起始" volume={8} />
      <Basin label="第一段末" volume={stored} spill={spill} />
      <Basin label="第二段末" volume={final} />
    </div>
    <Adjust label="第一段排水" value={earlyDrain} min={0} max={8} onChange={setEarlyDrain} unit="立方米" />
    <div className="machine-drain">第二段排水 <b>{lateDrain} 立方米</b></div>
    <div className="machine-report" role="status" data-done={earlyDrain === (earlyRain ? 6 : 0)}>
      <b>溢出 {spill} m³，最后存水 {final} m³。</b>
      {spill ? <>第一段 8 ＋ 10 − {earlyDrain} ＝ {first}，超过池容的 <span>{spill} m³</span> 已流走。试试提前多排一点。</>
        : earlyDrain === (earlyRain ? 6 : 0) ? (earlyRain ? '正好装满！再少排 1 立方米就会溢流。换到第二段下雨再试。' : '找到了！雨来得晚，两段都没超过池容，第一段可以不排水。')
          : '没有溢流。试着减少第一段排水量，找出最小值。'}
    </div>
  </div>
}

export const activities: Record<string, ComponentType> = {
  'engineering-gears': Gears,
  'engineering-divider': Divider,
  'engineering-overflow': Overflow,
}
