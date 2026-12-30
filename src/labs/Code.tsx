import {useId, useState, type ComponentType, type KeyboardEvent, type ReactNode} from 'react'
import {ArrowLeft, ArrowRight, Check, FastForward, RotateCcw} from 'lucide-react'
import './code.css'

function Switch({label, choices, index, select}: {
  label: string, choices: string[], index: number, select: (i: number) => void
}) {
  return <div className="cl-switch" role="group" aria-label={label}>
    {choices.map((name, i) => <button type="button" key={name} aria-pressed={index === i}
      onClick={() => select(i)}>{name}</button>)}
  </div>
}

function Walk({position, last, go, label, end}: {
  position: number, last: number, go: (i: number) => void, label: string, end?: string
}) {
  const finished = position === last
  return <div className="cl-walk">
    <button type="button" disabled={!position} onClick={() => go(position - 1)}>
      <ArrowLeft size={16} aria-hidden="true"/>退一步
    </button>
    <button type="button" className="cl-next" onClick={() => go(finished ? 0 : position + 1)}>
      {finished ? <><RotateCcw size={15} aria-hidden="true"/>从头试</> : <>{label}<ArrowRight size={16} aria-hidden="true"/></>}
    </button>
    {end && <button type="button" disabled={finished} onClick={() => go(last)}>
      <FastForward size={15} aria-hidden="true"/>{end}
    </button>}
  </div>
}

function Note({children, success = false}: {children: ReactNode, success?: boolean}) {
  return <div className="cl-note" role="status" aria-atomic="true" data-success={success}>{children}</div>
}

function Boat({step}: {step: number}) {
  const sky = useId()
  return <svg className="cl-boat" viewBox="0 0 460 148" role="img" aria-label={'小船已捡到 ' + step + ' 颗星，还剩 ' + (3 - step) + ' 颗'}>
    <defs><linearGradient id={sky} x1="0" x2="0" y1="0" y2="1">
      <stop stopColor="#e1edff"/><stop offset="1" stopColor="#fff8df"/>
    </linearGradient></defs>
    <path d="M0 0H460V148H0Z" fill={'url(#' + sky + ')'}/>
    <circle cx="415" cy="34" r="20" fill="#ffe8a7"/>
    <path d="M35 35q3-11 13-9a14 14 0 0 1 26 3q9-1 9 6Z M213 23q4-10 14-7q11-20 25 0q9-1 11 7Z" fill="#fff"/>
    <path d="M0 86L51 57L102 79L149 66L193 88L275 70L307 80L370 45L460 87V105H0Z" fill="#b6dadc"/>
    <path d="M0 81Q49 72 88 86T181 86T274 86T367 86T460 86V148H0Z" fill="#70b6d8"/>
    <path d="M0 101Q55 112 113 103T229 103T345 103T461 103V148H0Z" fill="#387bb7"/>
    <path d="M21 115h26m13 15h46m93-11h34m73 12h50m67-12h17" stroke="#8fc4ee" strokeWidth="3" strokeLinecap="round"/>
    {[1, 2, 3].map(i => <g key={i} transform={'translate(' + (48 + i * 118) + ', 62)'}>
      {i <= step ? <g transform="translate(0 -39)">
        <circle r="13" fill="#19755e"/>
        <path d="M-6 0l4 5 8-10" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </g> : <path d="M0-20L6-7L21-5L10 5L13 20L0 13L-13 20L-10 5L-21-5L-6-7Z"
        stroke="#bc641a" strokeWidth="2.4" fill="#ffca44" strokeLinejoin="round"/>}
    </g>)}
    <g className="cl-vessel" style={{transform: 'translate(' + (48 + step * 118) + 'px, 94px)'}}>
      <path d="M0-51V0" stroke="#193365" strokeWidth="4" strokeLinecap="round"/>
      <path d="M-4-46L-31-8H-4Z" fill="#ffffff"/>
      <path d="M4-40L28-8H4Z" fill="#f06b4f"/>
      <path d="M-34-3H35L23 12H-22Z" fill="#193365"/>
      <path d="M-32 1H31" stroke="#f9ae42" strokeWidth="4"/>
    </g>
  </svg>
}

function Scoreboard() {
  const [step, go] = useState(0)
  const [clear, setClear] = useState(0)
  const old = Math.max(0, step - 1)
  const before = clear ? Math.min(old, 1) : old
  const score = clear ? Math.min(step, 1) : step
  return <div className="code-lab">
    <p>每捡一颗星加 1 分。让小船走完三站，再切换清零时间，看看分数还能不能记住。</p>
    <Switch label="计分牌清零时间" choices={['只在开局清零', '每次捡星前清零']} index={clear} select={setClear}/>
    <div className="cl-ocean">
      <Boat step={step}/>
      <div className="cl-ledger">
        <div>捡到的星<b>{step} 颗</b></div>
        <div>分数变量<b>{score} 分</b></div>
      </div>
    </div>
    <Walk position={step} last={3} go={go} label="捡一颗星"/>
    <Note success={step === 3 && !clear}>
      {!step ? '开局把分数设为 0。捡到第一颗星后，应该写回几分？'
        : <>{clear ? <>上次是 {before} 分，先清零，再算 <b>0 ＋ 1 ＝ 1</b>。</>
          : <>读出 {before} 分，加 1，写回 <b>{score} 分</b>。</>}
          {step === 3 ? clear ? '捡了 3 颗却只有 1 分。试试只在开局清零。' : '三颗星都记上了。换一种清零时间再比较。'
            : '下一站会从几分开始加？'}</>}
    </Note>
  </div>
}

function Fan({running}: {running: boolean}) {
  return <svg className="cl-fan" viewBox="0 0 124 140" aria-hidden="true">
    <path d="M54 105H70L73 128H51Z" fill="#688ab3"/>
    <path d="M34 127H90Q99 127 100 136H24Q25 127 34 127Z" fill="#254374"/>
    <circle cx="62" cy="60" r="55" stroke="#5072a1" strokeWidth="5" fill="#f4f9ff"/>
    <g className="cl-rotor" data-running={running}>
      {[0, 90, 180, 270].map(a => <path key={a} transform={'rotate(' + a + ' 62 60)'}
        d="M63 58C36 49 34 31 50 21C65 12 78 17 72 29Q65 39 63 58Z" fill={running ? '#078377' : '#8fa6c6'}/>)}
    </g>
    <circle cx="62" cy="60" r="10" stroke="white" strokeWidth="3" fill="#254374"/>
  </svg>
}

function Thermostat() {
  const [strict, switchRule] = useState(0)
  const [minute, go] = useState(0)
  const on = (t: number) => strict ? t > 28 : t >= 28
  const readings = [27]
  for (let i = 0; i < minute; i++) {
    const t = readings[i]
    readings.push(t + (on(t) ? -2 : 1))
  }
  const now = readings[minute]
  const running = on(now)
  return <div className="code-lab">
    <p>电路板每分钟测一次温度。模型里，风扇关着时升 <span className="cl-unit">1 ℃</span>，开着时降 <span className="cl-unit">2 ℃</span>。</p>
    <Switch label="风扇开启条件" choices={['达到 28 ℃ 就开', '超过 28 ℃ 才开']} index={strict} select={switchRule}/>
    <div className="cl-monitor">
      <Fan running={running}/>
      <div><span>第 {minute} 分钟</span>
        <strong>{now} ℃</strong>
        <b data-on={running}>{running ? '风扇开启' : '风扇关闭'}</b>
      </div>
    </div>
    <div className="cl-readings" role="group" aria-label="每分钟的温度和开关记录">
      {[0,1,2,3,4,5].map(i => <div key={i} aria-current={i === minute ? 'step' : undefined}>
        <small>{i} 分</small>
        <b>{i <= minute ? readings[i] + '°' : '·'}</b>
        <span>{i <= minute ? (on(readings[i]) ? '开' : '关') : '—'}</span>
      </div>)}
    </div>
    <Walk position={minute} last={5} go={go} label="过 1 分钟"/>
    <Note success={now === 28 && !strict}>
      当前 {now} ℃，{now === 28 ? strict ? '刚好等于 28，还没超过，风扇关着。' : '刚好达到 28，风扇开启。' : running ? '高于 28，风扇开启。' : '低于 28，风扇关闭。'}
      下一次会读到 <b>{now + (running ? -2 : 1)} ℃</b>。
      {minute ? '切换规则会从 27 ℃ 重新推算到这一刻。' : '先走一分钟，再比较两条规则。'}
    </Note>
  </div>
}

type RGB = readonly [number, number, number]
const swatches: [string, RGB][] = [
  ['天蓝', [124, 206, 255]], ['金黄', [255, 215, 65]], ['橙红', [255, 101, 63]],
  ['深蓝', [26, 77, 156]], ['白色', [255, 255, 255]],
]
const sunset = [0,1,0,0, 0,2,2,0, 3,3,3,3].map(i => swatches[i][1])
const same = (a: RGB, b: RGB) => a.every((n,i) => n === b[i])
const tint = (color: RGB) => 'rgb(' + color.join(',') + ')'
const coordinate = (i: number) => '第 ' + (Math.floor(i / 4) + 1) + ' 行第 ' + (i % 4 + 1) + ' 列'

function Mosaic() {
  const [picture, setPicture] = useState(() => sunset.map((c,i) => [1,6,8].includes(i) ? swatches[4][1] : c))
  const [index, select] = useState(1)
  const [zoom, enlarge] = useState(false)
  const current = picture[index]
  const left = picture.reduce((n,c,i) => n + Number(!same(c, sunset[i])), 0)
  function paint(color: RGB) {
    setPicture(old => old.map((c,i) => i === index ? color : c))
  }
  function move(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return
    e.preventDefault()
    let next = i
    if (e.key === 'ArrowLeft' && i % 4 > 0) next--
    else if (e.key === 'ArrowRight' && i % 4 < 3) next++
    else if (e.key === 'ArrowUp' && i >= 4) next -= 4
    else if (e.key === 'ArrowDown' && i < 8) next += 4
    else return
    select(next)
    e.currentTarget.parentElement?.querySelectorAll('button')[next]?.focus()
  }
  return <div className="code-lab">
    <p>照着海上日落的图样补好 3 格。点选像素或用方向键换格，再点色卡或调节红、绿、蓝。</p>
    <div className="cl-paint">
      <div className="cl-pixels" role="group" aria-label="像素画，四列三行">
        {picture.map((c,i) => <button key={i} type="button" aria-pressed={index === i}
          aria-label={coordinate(i) + '，RGB ' + c.join('，') + (same(c,sunset[i]) ? '，颜色正确' : '，待修改')}
          tabIndex={index === i ? 0 : -1} onKeyDown={e => move(e,i)}
          style={{backgroundColor: tint(c)}} onClick={() => select(i)}>
          {!same(c,sunset[i]) && <span aria-hidden="true">?</span>}
        </button>)}
      </div>
      <div className="cl-model">
        <b>目标图样</b>
        <div className="cl-sunset" data-large={zoom} role="img" aria-label="金黄的太阳、橙红的霞光、深蓝的海">
          {sunset.map((c,i) => <span key={i} style={{backgroundColor: tint(c)}}/>)}
        </div>
        <button type="button" aria-pressed={zoom} onClick={() => enlarge(!zoom)}>{zoom ? '缩回原样' : '放大图样'}</button>
      </div>
    </div>
    <div className="cl-coords">
      <b>{coordinate(index)}</b>
      <span>目标 RGB ({sunset[index].join(', ')})</span>
    </div>
    <div className="cl-chips" role="group" aria-label="选择当前像素的颜色">
      {swatches.map(([name,c]) => <button key={name} type="button" aria-pressed={same(current,c)}
        onClick={() => paint(c)}><i style={{backgroundColor: tint(c)}}/>{name}</button>)}
    </div>
    {['红 R', '绿 G', '蓝 B'].map((name, i) => <label key={name} className="cl-channel">
      <span>{name}</span>
      <input type="range" min="0" max="255" step="1" value={current[i]} aria-label={name}
        style={{accentColor: ['#c53c40','#13845a','#3159d4'][i]}} onChange={e => {
          const value: [number, number, number] = [...current]
          value[i] = e.target.valueAsNumber
          paint(value)
        }}/>
      <span>{current[i]}</span>
    </label>)}
    <Note success={left === 0}>
      {left ? <>还差 <b>{left} 格</b>。{same(current, sunset[index]) ? '这格已填对，去找问号。' : '对照目标和三个通道的读数。'}</>
        : <><Check size={16} aria-hidden="true"/> 全部 12 格都对了！</>}
      {zoom ? '放大图样后仍是 12 个像素。' : '每格 3 个通道各占 1 字节。'}
      只算 RGB 数据，一共 <b>4 × 3 × 3 ＝ 36 字节</b>。
    </Note>
  </div>
}

const samples = [[3,5,7], [8,5,2,5], [5], []]
const repr = (values: number[]) => '[' + values.join(', ') + ']'
type Frame = {line: number, item: number, total: number, explanation: string}

// 只为下方五行固定程序构建状态快照。循环外的 x 保留末值，空列表时没有绑定。
function trace(values: number[], strict: boolean, count: boolean): Frame[] {
  let total = 0
  const frames: Frame[] = [{line: 1, item: -1, total, explanation: '先把 total 设为 0。这行在循环外，只执行一次。'}]
  values.forEach((x,item) => {
    frames.push({line: 2, item, total, explanation: '读到第 ' + (item + 1) + ' 项。现在 x 的值是 ' + x + '。'})
    const yes = strict ? x > 5 : x >= 5
    frames.push({line: 3, item, total, explanation: x + (strict ? ' > 5' : ' >= 5') +
      (yes ? ' 成立。接下来执行第 4 行。' : ' 不成立。跳过第 4 行，total 保持 ' + total + '。')})
    if (yes) {
      const n = count ? 1 : x
      const explanation = '把 ' + total + ' 加上 ' + n + '，将 ' + (total + n) + ' 写回 total。'
      total += n
      frames.push({line: 4, item, total, explanation})
    }
  })
  const item = values.length - 1
  frames.push({line: 2, item, total, explanation: item < 0 ? '列表是空的。循环体一次都不执行，直接去第 5 行。'
    : '没有下一项了。退出循环，x 仍保留最后读到的值 ' + values[item] + '。'})
  frames.push({line: 5, item, total, explanation: '循环结束后只打印一次。' +
    (count ? '符合条件的有 ' + total + ' 项。' : '符合条件的数加起来是 ' + total + '。')})
  return frames
}

function ReadPython() {
  const [sample, setSample] = useState(0)
  const [strict, setStrict] = useState(0)
  const [count, setCount] = useState(0)
  const [step, go] = useState(0)
  const values = samples[sample]
  const frames = trace(values, !!strict, !!count)
  const last = frames.length - 1
  const cursor = Math.min(step, last)
  const {line, item, total, explanation} = frames[cursor]
  const done = cursor === last
  const lines = ['total = 0', 'for x in ' + repr(values) + ':',
    '    if x ' + (strict ? '>' : '>=') + ' 5:', '        total = total + ' + (count ? '1' : 'x'), 'print(total)']
  function change(set: (value: number) => void, value: number) {
    set(value)
    // 已看到输出时直接比较新结果，逐步阅读时从第一行重新开始。
    go(done ? Number.POSITIVE_INFINITY : 0)
  }
  return <div className="code-lab">
    <p>先猜最后会打印什么。逐步运行，箭头标出刚执行的行。改动条件，看看刚好等于 5 的数会走哪条路。</p>
    <div className="cl-settings">
      <label>输入列表
        <select aria-label="输入列表" value={sample} onChange={e => change(setSample, Number(e.target.value))}>
          {samples.map((a,i) => <option key={i} value={i}>{repr(a)}{!a.length && ' 空列表'}</option>)}
        </select>
      </label>
      <Switch label="判断条件" choices={['至少 5', '超过 5']} index={strict}
        select={i => i !== strict && change(setStrict,i)}/>
      <Switch label="累加方式" choices={['求总和', '数个数']} index={count}
        select={i => i !== count && change(setCount,i)}/>
    </div>
    <div className="cl-execution">
      <div className="cl-code" role="group" aria-label="Python 示例代码">
        {lines.map((source,i) => <div key={i} aria-current={line === i + 1 ? 'step' : undefined}>
          <span aria-hidden="true">{line === i + 1 ? '›' : ''}{i + 1}</span><code>{source}</code>
        </div>)}
      </div>
      <div className="cl-state">
        <div>读到 x<b>{item < 0 ? '—' : values[item]}</b></div>
        <div>累计 total<b>{total}</b></div>
        <div data-output={done}>输出<b>{done ? total : '—'}</b></div>
      </div>
    </div>
    <div className="cl-progress">
      <span>第 {cursor + 1} / {frames.length} 步</span>
      <progress value={cursor + 1} max={frames.length} aria-label="运行进度"/>
    </div>
    <Walk position={cursor} last={last} go={go} label="下一步" end="看输出"/>
    <Note success={done}><b>第 {line} 行</b>　{explanation}{done && '可改列表或切换条件对照结果。'}</Note>
  </div>
}

export const activities: Record<string, ComponentType> = {
  'cs-variable': Scoreboard,
  'cs-feedback': Thermostat,
  'cs-pixels': Mosaic,
  'cs-py-total': ReadPython,
}
