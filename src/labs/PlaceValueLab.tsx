import { useState, type ComponentType, type ReactNode } from 'react'
import './placeValueLab.css'

type Sample = { index: number }
const range = (length: number) => Array.from({ length }, (_, i) => i)
const ink = '#2e62b3'
const orange = '#c06022'
const green = '#147e69'

// All decimal quantities are stored in the smallest displayed unit.
function decimal(n: number, places = 2) {
  const digits = String(n).padStart(places + 1, '0')
  const tail = digits.slice(-places).replace(/0+$/, '')
  return digits.slice(0, -places) + (tail ? '.' + tail : '')
}

function workshop(title: string, count: number, Task: ComponentType<Sample>) {
  return function Workshop() {
    const [index, setIndex] = useState(0)
    return <div className="pvl-kit">
      <div className="pvl-head">
        <strong>{title}</strong>
        <button type="button" onClick={() => setIndex((index + 1) % count)}>换一组</button>
      </div>
      <Task key={index} index={index} />
    </div>
  }
}

function Feedback({ done, children, ask }: { done: boolean, children: ReactNode, ask: ReactNode }) {
  return <>
    <p className="pvl-status" role="status" aria-atomic="true" data-done={done}>{children}</p>
    <p className="pvl-spoken"><b>说给家人听</b>{ask}</p>
  </>
}

function Counter({ title, amount, limit, change }: {
  title: string, amount: number, limit: number, change: (n: number) => void
}) {
  return <div className="pvl-count">
    <button type="button" disabled={!amount} aria-label={'拿走一包' + title} onClick={() => change(amount - 1)}>−</button>
    <b>{title} × {amount}</b>
    <button type="button" disabled={amount >= limit} aria-label={'加一包' + title} onClick={() => change(amount + 1)}>＋</button>
  </div>
}

const cargo = [
  ['茶叶', '千克', '克', 2, 70, 1, 3],
  ['面粉', '千克', '克', 1, 260, 1, 4],
  ['砂石', '吨', '千克', 1, 80, 1, 6],
  ['木材', '吨', '千克', 2, 320, 2, 5],
] as const

function Cargo({ index }: Sample) {
  const [item, big, unit, whole, extra, initialBars, initialDots] = cargo[index]
  const [crates, setCrates] = useState<number>(whole)
  const [bars, setBars] = useState<number>(initialBars)
  const [dots, setDots] = useState<number>(initialDots)
  const target = whole * 1000 + extra
  const mass = crates * 1000 + bars * 100 + dots * 10
  const diff = mass - target
  const done = !diff && !crates
  function exchange(n: number) {
    setCrates(crates - n)
    setBars(bars + n * 10)
  }
  return <>
    <p>备齐 <b>{whole} {big} {extra} {unit}</b>{item}，并把整箱都拆开。每箱 1 {big}，能拆出 10 个长包。每个长包 100 {unit}，每个圆包 10 {unit}。</p>
    <svg className="pvl-stage" viewBox="0 0 320 165" aria-hidden="true">
      <path d="M12 52H308M12 125H308" stroke="#aec6e3" strokeDasharray="4 4" />
      {range(3).map(i => <g key={i} transform={'translate(' + (19 + i * 99) + ' 9)'}>
        <rect width="83" height="34" rx="5" stroke={ink} strokeDasharray={i < crates ? undefined : '4 5'} fill={i < crates ? ink : 'none'} />
        {i < crates && <path d="M30 1H53V19L42 13L30 19Z" fill="#badbff" />}
      </g>)}
      {range(30).map(i => <rect key={i} x={15 + (i % 10) * 29.4} y={60 + Math.floor(i / 10) * 22} width="25" height="16" rx="4"
        fill={i < bars ? orange : '#deebfa'} />)}
      {range(10).map(i => <circle key={i} cx={27.5 + i * 29.4} cy="145" r="9.5" fill={i < dots ? green : '#deebfa'} />)}
    </svg>
    <div className="pvl-stats">
      <div><small>整箱</small><b>{crates} × 1 {big}</b></div>
      <div><small>现有</small><b>{mass} {unit}</b></div>
    </div>
    <div className="pvl-row pvl-twin">
      <button type="button" disabled={!crates || bars > 20} onClick={() => exchange(1)}>拆 1 {big}</button>
      <button type="button" disabled={crates >= 3 || bars < 10} onClick={() => exchange(-1)}>合 1 {big}</button>
    </div>
    <Counter title={'100 ' + unit} amount={bars} limit={30} change={setBars} />
    <Counter title={'10 ' + unit} amount={dots} limit={10} change={setDots} />
    <Feedback done={done} ask={done ? <>把 {target} {unit} 按每 1000 {unit} 一箱装回去，能装几箱？还剩多少{unit}？</>
      : <>拆一箱，长包增加几个？怎样用这些长包说明 1 {big} 等于多少{unit}？</>}>
      {done ? <>装好了！{whole} × 1000 ＋ {extra} ＝ {target}（{unit}）。拆箱前后总质量相同。</>
        : !diff ? <>总质量正好。把剩下的 {crates} 箱拆开，看总质量会变吗？</>
        : <>1 {big} ＝ 1000 {unit}。现在{diff > 0 ? '多了' : '还差'} {Math.abs(diff)} {unit}。{bars > 20 && crates ? '架上放不下 10 个长包了，先取走一些。' : '用两种小包增减。拆箱只换包装。'}</>}
    </Feedback>
  </>
}

const packets = [
  ['星空卡', 18, 4], ['照片', 21, 6], ['贴画', 22, 5], ['词语卡', 19, 5],
] as const

function Packets({ index }: Sample) {
  const [item, each, count] = packets[index]
  const [boxes, setBoxes] = useState(() => range(count).map(() => 20))
  const change = (i: number, delta: number) => setBoxes(boxes.map((n, j) => i === j ? n + delta : n))
  const total = boxes.reduce((a, b) => a + b, 0)
  const remaining = boxes.filter(n => n !== each).length
  const difference = total - 20 * count
  const adjust = Math.abs(each - 20)
  const sign = each < 20 ? '−' : '＋'
  return <>
    <p>每盒先放了 20 张{item}。请把 <b>{count} 盒</b>都改成<b>每盒 {each} 张</b>。每按一次，加或减一张。</p>
    <div className="pvl-sheet">
      {boxes.map((n, i) => <div className="pvl-box" key={i} data-okay={n === each}>
        <b aria-label={'第' + (i + 1) + '盒现有' + n + '张'}>{n}张</b>
        <svg aria-hidden="true" viewBox="0 0 178 32">
          {range(22).map(j => {
            const x = 8 + Math.floor(j / 2) * 16
            const y = j % 2 ? 24 : 8
            return <g key={j}>
              <circle cx={x} cy={y} r="6" stroke={j >= 20 ? green : ink} strokeWidth="1.5"
                fill={j < n ? j >= 20 ? green : ink : 'white'} />
              {j >= n && j < 20 && <path d={'M' + (x - 5) + ' ' + (y + 5) + 'l10 -10'} stroke={orange} strokeWidth="3" />}
            </g>
          })}
        </svg>
        <button type="button" aria-label={'第' + (i + 1) + '盒拿走一张'} disabled={n <= 18} onClick={() => change(i, -1)}>−</button>
        <button type="button" aria-label={'第' + (i + 1) + '盒加一张'} disabled={n >= 22} onClick={() => change(i, 1)}>＋</button>
      </div>)}
    </div>
    <p className="pvl-formula">20 × {count} {difference < 0 ? '−' : '＋'} {Math.abs(difference)} ＝ {total}（张）</p>
    <Feedback done={!remaining} ask={<>若只给第一盒{each < 20 ? '减' : '加'} {adjust} 张，其他盒子怎么办？{!remaining && <>为什么 20 和 {adjust} 都要乘 {count}？</>}</>}>
      {!remaining ? <>每盒都一样多了！（20 {sign} {adjust}）× {count} ＝ 20 × {count} {sign} {adjust} × {count} ＝ {total}（张）。</>
        : <>{total === count * each ? '总数对了，看看每盒装得一样多吗？' : '还有 ' + remaining + ' 盒要调。'}每盒都要在 20 张的基础上{each < 20 ? '拿走' : '加上'} {adjust} 张。
          {boxes.some(n => (n - 20) * (each - 20) < 0) && '有的盒子调反了，用相反的按钮退回来。'}</>}
    </Feedback>
  </>
}

type Cells = (string | number | null)[]
function Line({ cells, prefix, dot, focus, ghost, mode }: {
  cells: Cells, prefix?: string, dot?: number, focus?: number, ghost?: number[], mode?: 'cap' | 'answer'
}) {
  return <div className={'pvl-line' + (mode ? ' pvl-' + mode : '')} aria-hidden="true">
    {prefix !== undefined && <span>{prefix}</span>}
    {cells.map((cell, i) => <span key={i} data-dot={i === dot} data-focus={i === focus} data-ghost={ghost?.includes(i)}>{cell}</span>)}
  </div>
}

const digit = (n: number, power: number) => Math.floor(n / 10 ** power) % 10
function integerCells(n: number, places: number): Cells {
  return range(places).map(i => n < 10 ** (places - i - 1) ? null : digit(n, places - i - 1))
}

// Carries flow from smaller units to larger units. A borrow contributes −1 in the next column.
function walkColumns(a: number, b: number, sign: number, names: string[], step: number) {
  let transfer = 0
  let message = ''
  const cells: Cells = names.map(() => null)
  const op = sign === 1 ? '＋' : '−'
  for (let k = 0; k < step; k++) {
    const col = names.length - 1 - k
    const left = digit(a, k)
    const right = digit(b, k)
    const raw = left + sign * right + transfer
    const incoming = transfer === 1 ? ' ＋ 1' : transfer === -1 ? ' − 1' : ''
    transfer = raw >= 10 ? 1 : raw < 0 ? -1 : 0
    const value = raw - 10 * transfer
    cells[col] = value
    message = names[col] + '位，' + (transfer < 0 ? '向' + names[col - 1] + '位借 1 当 10。' : '')
      + left + incoming + (transfer < 0 ? ' ＋ 10' : '') + ' ' + op + ' ' + right + ' ＝ ' + (transfer > 0 ? raw : value) + '。'
      + (transfer > 0 ? '写 ' + value + '，向' + names[col - 1] + '位进 1。' : '')
  }
  return { cells, message }
}

function Steps({ names, count, step, setStep, ready }: {
  names: string[], count: number, step: number, setStep: (n: number) => void, ready: boolean
}) {
  return <div className="pvl-row pvl-twin">
    <button type="button" disabled={!step} onClick={() => setStep(step - 1)}>退一列</button>
    <button type="button" className="pvl-main" disabled={!ready || step >= count} onClick={() => setStep(step + 1)}>
      {step >= count ? '算完了' : '算' + names[names.length - 1 - step] + '位'}
    </button>
  </div>
}

const bundles = [
  ['明信片', 48, 16], ['邀请函', 29, 32], ['入场券', 49, 29], ['纪念照', 18, 46],
] as const

function Multiply({ index }: Sample) {
  const [item, per, count] = bundles[index]
  const [shift, setShift] = useState(0)
  const [step, setStep] = useState(0)
  const tens = Math.floor(count / 10)
  const ones = count % 10
  const first = per * ones
  const second = per * tens
  const value = second * 10 ** shift
  const places = ['千', '百', '十', '个']
  const columns = String(per * count).length
  const ready = shift === 1
  const done = ready && step === columns
  const { cells, message } = walkColumns(first, value, 1, places, step)
  function slide(direction: number) {
    setShift(shift + direction)
    setStep(0)
  }
  return <>
    <p>每袋装 {per} 张{item}，共 {count} 袋。蓝色每排 10 袋，橙色另有 {ones} 袋。移动第二行，再逐列相加。</p>
    <svg className="pvl-stage" viewBox={'0 0 320 ' + (18 + (tens + 1) * 24)} aria-hidden="true">
      {range(tens + 1).map(i => <g key={i} transform={'translate(10 ' + (10 + i * 24) + ')'}>
        {range(i < tens ? 10 : ones).map(j => <g key={j} transform={'translate(' + (j * 30) + ' 0)'}>
          <rect width="27" height="19" rx="3" fill={i < tens ? ink : orange} />
          <path d="M4 5L13.5 12L23 5" stroke="white" strokeWidth="2" fill="none" />
        </g>)}
      </g>)}
    </svg>
    <p>第一行算 {ones} 袋，{per} × {ones} ＝ {first}。第二行算 {tens} 排，每排有 {per} 个十。{per} × {tens} ＝ {second}，这里的 {second} 应当从哪一位写起？</p>
    <div className="pvl-sumboard">
      <Line mode="cap" prefix="" cells={places} />
      <Line prefix="" cells={integerCells(first, 4)} />
      <Line prefix="＋" cells={integerCells(value, 4)} focus={3 - shift} ghost={range(shift).map(i => 3 - i)} />
      <hr />
      <Line prefix="" mode="answer" cells={cells} />
    </div>
    <div className="pvl-row pvl-twin">
      <button type="button" disabled={shift === 2} onClick={() => slide(1)}>第二行左移</button>
      <button type="button" disabled={!shift} onClick={() => slide(-1)}>第二行右移</button>
    </div>
    <Steps names={places} count={columns} step={step} setStep={setStep} ready={ready} />
    <Feedback done={done} ask={<>用 {per} × {tens * 10} 加 {per} × {ones} 验算。为什么第二行的个位要留空或写 0？</>}>
      {!ready ? <>第二行试排成 {value}，把 {second} 当成了 {second} 个{shift === 0 ? '一，少算了。' : '百，多算了。'}把橙框里的数字放到十位。</>
        : <>{second} 个十就是 {value}。{message || '两行已经对齐，从个位开始加。'}{done && <>合计 {first} ＋ {value} ＝ {per * count}（张）。</>}</>}
    </Feedback>
  </>
}

const bags = [
  ['木珠', 175, 27], ['玻璃珠', 148, 23], ['棋子', 228, 38], ['松果', 169, 24],
] as const

function Trial({ index }: Sample) {
  const [item, total, capacity] = bags[index]
  const estimate = Math.round(capacity / 10) * 10
  const initial = Math.floor(total / estimate)
  const [guess, setGuess] = useState(initial)
  const required = guess * capacity
  const left = total - required
  const done = left >= 0 && left < capacity
  return <>
    <p>{total} 颗{item}，每袋装满 {capacity} 颗。最多能装几袋？先把 {capacity} 看成 {estimate} 试装 {initial} 袋，再用每袋的实际颗数调一调。</p>
    <div className="pvl-packs" aria-hidden="true">
      {range(10).map(i => {
        const open = i < guess
        const used = open ? Math.max(0, Math.min(capacity, total - i * capacity)) : 0
        const color = !open ? '#93a8c6' : used < capacity ? orange : green
        return <div key={i} className="pvl-bag">
          <svg viewBox="0 0 62 77">
            <path d="M6 12L10 4H52L56 12L60 63Q60 73 51 73H11Q2 73 2 63Z" stroke={color} strokeWidth="2.5"
              strokeDasharray={open ? undefined : '5 5'} fill={!open ? '#f3f7fd' : used < capacity ? '#fff3df' : '#e2f7ee'} />
            <path d="M7 14H55" stroke={color} strokeWidth="3.5" />
            {open && range(capacity).map(j => <circle key={j} cx={11 + (j % 6) * 8} cy={65 - Math.floor(j / 6) * 7.3} r="2.7"
              fill={j < used ? green : 'white'} stroke={j < used ? green : orange} />)}
          </svg>
          <b>{open ? used + '颗' : '—'}</b>
        </div>
      })}
    </div>
    <p className="pvl-formula">试装 {guess} 袋，需 {capacity} × {guess} ＝ {required}（颗）</p>
    <div className="pvl-row pvl-twin">
      <button type="button" disabled={!guess} onClick={() => setGuess(guess - 1)}>少装一袋</button>
      <button type="button" disabled={guess === 10} onClick={() => setGuess(guess + 1)}>多装一袋</button>
    </div>
    <Feedback done={done} ask={done ? <>把 {capacity} × {guess} 和余下的 {left} 颗相加，能回到 {total} 吗？为什么余下的要比 {capacity} 小？</>
      : <>要用 {estimate} 还是 {capacity} 乘回去？说说怎样判断袋数正好。</>}>
      {left < 0 ? <>商偏大，缺 {-left} 颗。空心圆是还没装上的位置。每少装一袋就少用 {capacity} 颗。</>
        : left >= capacity ? <>商偏小，还剩 {left} 颗。够再装 {capacity} 颗吗？</>
        : <>最多 {guess} 袋，{!left ? '正好装完。' : '余下 ' + left + ' 颗，不满一袋。'}{total} ÷ {capacity} ＝ {guess}{left > 0 && <> …… {left}</>}。</>}
    </Feedback>
  </>
}

const lengths = [
  ['彩带', 38, 46, 1], ['电线', 64, 79, -1], ['棉绳', 27, 185, 1], ['丝带', 81, 354, -1],
] as const

function Aligned({ index }: Sample) {
  const [item, tenths, bottom, sign] = lengths[index]
  const [offset, setOffset] = useState(0)
  const [padded, setPadded] = useState(false)
  const [step, setStep] = useState(0)
  const top = tenths * 10
  const a = decimal(top)
  const b = decimal(bottom)
  const result = decimal(top + sign * bottom)
  const places = ['十', '个', '十分', '百分', '千分']
  const ready = offset === 1 && padded
  const done = ready && step === 3
  const first: Cells = [null, digit(top, 2), digit(top, 1), padded ? 0 : null, null]
  const second: Cells = places.map((_, i) => i < offset || i > offset + 2 ? null : digit(bottom, 2 + offset - i))
  const { cells, message } = walkColumns(top, bottom, sign, places.slice(0, 4), step)
  function slide(delta: number) {
    setOffset(offset + delta)
    setStep(0)
  }
  return <>
    <p>{item}长 {a} 米，{sign > 0 ? '再接上' : '剪去'} {b} 米，现长多少米？移动第二行，把同一数位放到同一列，再给第一行末尾补 0。</p>
    <p className="pvl-formula">{a} {sign > 0 ? '＋' : '−'} {b} ＝ {done ? result : '？'}（米）</p>
    <div className="pvl-sumboard">
      <Line mode="cap" prefix="" cells={places} />
      <Line prefix="" cells={first} dot={1} focus={1} ghost={padded ? [3] : []} />
      <Line prefix={sign > 0 ? '＋' : '−'} cells={second} dot={offset} focus={offset} />
      <hr />
      <Line mode="answer" prefix="" cells={[...cells, null]} dot={ready ? 1 : undefined} />
    </div>
    <div className="pvl-row pvl-twin">
      <button type="button" disabled={!offset} onClick={() => slide(-1)}>第二行左移</button>
      <button type="button" disabled={offset === 2} onClick={() => slide(1)}>第二行右移</button>
    </div>
    <div className="pvl-row">
      <button type="button" aria-pressed={padded} onClick={() => { setPadded(!padded); setStep(0) }}>
        {padded ? '去掉末尾的 0' : '第一行末尾补 0'}
      </button>
    </div>
    <Steps names={places.slice(0, 4)} count={3} ready={ready} step={step} setStep={setStep} />
    <Feedback done={done} ask={done ? <>反过来算，{result} {sign > 0 ? '−' : '＋'} {b} 能回到 {a} 吗？说一说小数点对齐后，哪两位能一起算。</>
      : <>{a} 写作 {a}0，长度变了吗？说说补的 0 在哪一位。</>}>
      {offset !== 1 ? <>第二行的个位落在了{places[offset]}位。{offset === 0 && !padded && '虽然末位齐了，小数点还错开着。'}把两个橙框对齐。</>
        : !padded ? <>小数点对齐了。第一行还空着百分位，补上 0 方便计算。</>
        : <>{a} ＝ {a}0。{message || '两行单位一致，从百分位开始算。'}{done && <>结果是 {result} 米。</>}</>}
    </Feedback>
  </>
}

const shifts = [
  [620, 2], [46000, -3], [305, 1], [81000, -2],
] as const

function placeTokens(n: number) {
  const source = String(n)
  const start = 6 - source.length
  const end = start + source.replace(/0+$/, '').length - 1
  const cells: Cells = range(6).map(i =>
    i < Math.min(start, 2) || i > Math.max(end, 2) ? null : digit(n, 5 - i))
  const ghost = range(6).filter(i => i < start || i > end)
  return { start, cells, ghost, value: decimal(Number(source[0]) * 10 ** (5 - start), 3) }
}

function Shift({ index }: Sample) {
  const [source, targetSteps] = shifts[index]
  const [steps, setSteps] = useState(0)
  const amount = steps >= 0 ? source * 10 ** steps : source / 10 ** -steps
  const before = placeTokens(source)
  const after = placeTokens(amount)
  const tracked = String(source)[0]
  const names = ['百', '十', '个', '十分', '百分', '千分']
  const factor = 10 ** Math.abs(targetSteps)
  const done = steps === targetSteps
  const bigger = targetSteps > 0
  const initial = decimal(source, 3)
  const now = decimal(amount, 3)
  return <>
    <p>第一行留作对照。固定小数点，移动第二行的数字，完成下面的运算。盯住橙框里的 {tracked}。</p>
    <p className="pvl-formula">{initial} {bigger ? '×' : '÷'} {factor} ＝ {done ? now : '？'}</p>
    <div className="pvl-placeboard">
      <Line mode="cap" cells={names} />
      <Line cells={before.cells} dot={2} focus={before.start} ghost={before.ghost} />
      <Line cells={after.cells} dot={2} focus={after.start} ghost={after.ghost} />
    </div>
    <div className="pvl-stats">
      <div><small>起点</small><b>{initial}</b></div>
      <div><small>现在</small><b>{now}</b></div>
    </div>
    <div className="pvl-row pvl-twin">
      <button type="button" disabled={amount * 10 >= 1000000} onClick={() => setSteps(steps + 1)}>× 10</button>
      <button type="button" disabled={amount % 10 !== 0} onClick={() => setSteps(steps - 1)}>÷ 10</button>
    </div>
    <Feedback done={done} ask={done ? <>用 {now} {bigger ? '÷' : '×'} {factor} 倒推，能回到 {initial} 吗？数字不动时，小数点相当于往哪边移了几位？</>
      : <>要{bigger ? '乘' : '除以'}几次 10？移动时，什么时候需要补 0 占位？</>}>
      {tracked} 原在{names[before.start]}位，表示 {before.value}。现在在{names[after.start]}位，表示 {after.value}。
      {done ? <>数字向{bigger ? '左' : '右'}移了 {Math.abs(steps)} 位，相当于小数点向{bigger ? '右' : '左'}移了 {Math.abs(steps)} 位。</>
        : <>{steps * targetSteps < 0 ? '方向反了。' : Math.abs(steps) > Math.abs(targetSteps) ? '移过头了。' : ''}
          {targetSteps > steps ? '乘 10，数字向左移一位。' : '除以 10，数字向右移一位。'}</>}
    </Feedback>
  </>
}

const pours = [
  ['梨汁', 180, 30], ['豆浆', 125, 25], ['酸梅汤', 240, 20], ['牛奶', 135, 15],
] as const

function Reading({ title, original, power, move }: {
  title: string, original: number, power: number, move: (n: number) => void
}) {
  return <div className="pvl-rule">
    <small>{title} {decimal(original)} 升，改用 {decimal(100 / 10 ** power)} 升作单位</small>
    <div className="pvl-count">
      <button type="button" aria-label={title + '读数除以10'} disabled={!power} onClick={() => move(power - 1)}>÷10</button>
      <b>{decimal(original * 10 ** power)}</b>
      <button type="button" aria-label={title + '读数乘10'} disabled={power === 2} onClick={() => move(power + 1)}>×10</button>
    </div>
  </div>
}

function Pour({ index }: Sample) {
  const [drink, amount, perCup] = pours[index]
  const [a, setA] = useState(0)
  const [b, setB] = useState(0)
  const [filled, setFilled] = useState(0)
  const total = amount * 10 ** a
  const each = perCup * 10 ** b
  const ready = a === b && total % 100 === 0 && each % 100 === 0
  const left = amount - filled * perCup
  const done = ready && !left
  const factor = 10 ** Math.abs(a - b)
  const level = 96 * left / amount
  return <>
    <p>一壶{drink}有 {decimal(amount)} 升，每杯倒 {decimal(perCup)} 升。换用相同的计量单位，把两项读数都变成整数，再试倒。</p>
    <Reading title="整壶" original={amount} power={a} move={setA} />
    <Reading title="每杯" original={perCup} power={b} move={setB} />
    <p className="pvl-formula">当前读数相除<br />{decimal(total)} ÷ {decimal(each)}{ready ? done ? ' ＝ ' + filled + '（杯）' : ' ＝ ？（杯）' : '（待换算）'}</p>
    <div className="pvl-pour">
      <svg viewBox="0 0 106 132" aria-hidden="true">
        <path d="M74 26H88Q101 26 101 40V72Q101 85 88 85H74" stroke={ink} strokeWidth="6" fill="none" />
        <path d="M4 9H77V119Q77 126 70 126H24Q17 126 17 119V29Z" stroke={ink} strokeWidth="3" fill="#e5effe" />
        <rect x="20" y={122 - level} width="54" height={level} rx="3" fill="#f5b557" />
        {range(amount / perCup + 1).map(i => <path key={i} d={'M18 ' + (122 - i * 96 * perCup / amount) + 'h14'} stroke={ink} strokeWidth="2" />)}
      </svg>
      <div className="pvl-cups" aria-hidden="true">
        {range(12).map(i => <svg key={i} viewBox="0 0 36 43">
          <path d="M3 4H33L30 39H6Z" stroke={i < filled ? ink : '#889fc2'} strokeWidth="2.5" fill="#f0f6ff" />
          {i < filled && <path d="M6 10H30L27.5 36H8.5Z" fill="#f5b557" />}
        </svg>)}
      </div>
    </div>
    <p className="pvl-formula">已倒 {filled} 杯，壶里剩 {decimal(left)} 升</p>
    <div className="pvl-row pvl-twin">
      <button type="button" disabled={!filled} onClick={() => setFilled(filled - 1)}>倒回一杯</button>
      <button type="button" className="pvl-main" disabled={!ready || left < perCup} onClick={() => setFilled(filled + 1)}>倒出一杯</button>
    </div>
    <Feedback done={done} ask={done ? <>用每杯 {decimal(perCup)} 升乘 {filled} 杯验算。为什么两项读数一起乘 {10 ** a}，杯数会不变？</>
      : <>只改变整壶的读数，和两项一起换单位，算出的商有什么不同？</>}>
      {a !== b ? <>单位不同！整壶读数乘了 {10 ** a}，每杯读数乘了 {10 ** b}，算出的商相当于把原来的商{a > b ? '乘' : '除以'} {factor}。调到相同单位，实际饮料量不变。</>
        : !ready ? <>单位相同，商不变。两项读数还有小数，再把它们都乘 10。</>
        : done ? <>正好倒完！{decimal(amount)} ÷ {decimal(perCup)} ＝ {decimal(total)} ÷ {decimal(each)} ＝ {filled}（杯）。</>
        : <>两项同时乘 {10 ** a}，商不变。每倒出一杯，就从 {decimal(total)} 个单位里取走 {decimal(each)} 个，现在还剩 {decimal(left * 10 ** a)} 个单位。</>}
    </Feedback>
  </>
}

export const activities = {
  'math-mass': workshop('拆箱换单位', cargo.length, Cargo),
  'math-distribute': workshop('逐盒调整', packets.length, Packets),
  'math-long-times': workshop('第二行放哪里', bundles.length, Multiply),
  'math-long-divide': workshop('试装满袋', bags.length, Trial),
  'math-decimal-add': workshop('小数竖式对齐', lengths.length, Aligned),
  'math-decimal-shift': workshop('追踪一个数字', shifts.length, Shift),
  'math-decimal-divide': workshop('换刻度倒饮料', pours.length, Pour),
}
