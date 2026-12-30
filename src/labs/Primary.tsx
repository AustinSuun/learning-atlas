import {useState, type ComponentType, type ReactNode} from 'react'
import './primary.css'

type RoundProps = {index: number}
const slots = (n: number) => Array.from({length: n}, (_, i) => i)

function Activity({name, rounds, Task}: {name: string, rounds: number, Task: ComponentType<RoundProps>}) {
  const [index, setIndex] = useState(0)
  return <div className="primary-lab">
    <div className="pl-head">
      <strong>{name}</strong>
      <span>{index + 1} / {rounds}</span>
      <button type="button" onClick={() => setIndex(i => (i + 1) % rounds)}>换一题</button>
    </div>
    <Task key={index} index={index}/>
  </div>
}

function Feedback({done, children}: {done?: boolean, children: ReactNode}) {
  return <div className={done ? 'pl-note pl-solved' : 'pl-note'} role="status" aria-atomic="true">{children}</div>
}

function Berry() {
  return <svg viewBox="0 0 52 56" aria-hidden="true">
    <path d="M6 24C4 12 18 10 26 13C35 9 48 13 46 25C45 36 35 50 26 51C17 50 7 36 6 24Z" fill="#d83e52"/>
    <path d="M7 22C8 11 18 12 26 14C33 12 41 13 42 23C40 33 34 44 26 46C18 45 9 33 7 22" fill="#f45762"/>
    <path d="M13 14Q18 9 23 11Q19 7 19 4Q25 4 28 10Q33 5 39 7L34 12Q41 12 44 17L32 16L27 22L22 16L10 18Z" fill="#208465"/>
    <path d="M25 12Q25 6 29 3" fill="none" stroke="#186544" strokeWidth="3" strokeLinecap="round"/>
    <path d="M14 23l1 2m5 5 1 2m-5 2 1 2m10-10v2m6 3-1 2m6-10-1 2M25 39l1 2m10-5-1 2" stroke="#ffe7ac" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
}

const berries = [4, 6, 3, 5]

function CountRound({index}: RoundProps) {
  const total = berries[index]
  const [order, setOrder] = useState<number[]>([])
  const [circle, setCircle] = useState(false)
  const [again, setAgain] = useState(false)
  const done = order.length === total
  function touch(i: number) {
    const seen = order.includes(i)
    setAgain(seen)
    if (!seen) setOrder([...order, i])
  }
  return <>
    <p>点一颗草莓，数一个数。每颗只数一次。</p>
    <div className="pl-plate">
      <div className={circle ? 'pl-ring' : 'pl-rows'} role="group" aria-label={circle ? '围成一圈的草莓' : '排成行的草莓'}>
        {slots(total).map(i => {
          const number = order.indexOf(i) + 1
          const angle = i * 2 * Math.PI / total
          return <button key={i} type="button" aria-pressed={!!number} onClick={() => touch(i)}
            aria-label={number ? '草莓，已经数到第 ' + number + ' 颗' : '还没数过的草莓'}
            style={circle ? {left: 50 + 34 * Math.sin(angle) + '%', top: 50 - 34 * Math.cos(angle) + '%'} : undefined}>
            <Berry/>{number > 0 && <b>{number}</b>}
          </button>
        })}
      </div>
    </div>
    <div className="pl-actions">
      <button type="button" onClick={() => {setCircle(!circle); setAgain(false)}}>{circle ? '排成行' : '摆成一圈'}</button>
      <button type="button" disabled={!order.length} onClick={() => {setOrder([]); setAgain(false)}}>重新数</button>
    </div>
    <Feedback done={done}>
      {again && '这颗有号码啦，不能再数一次。'}
      {done ? <>最后数到 <b>{total}</b>，一共 <b>{total} 颗</b>。{circle ? '换个排法，数量也没变。' : '摆成一圈，会变多吗？'}</>
        : order.length ? <>已数 <b>{order.length} 颗</b>。找找还没有号码的草莓。</> : '从哪一颗开始都可以。'}
    </Feedback>
  </>
}

export function CountLab() {
  return <Activity name="数一盘草莓" rounds={berries.length} Task={CountRound}/>
}

function Star() {
  return <svg viewBox="0 0 40 40" aria-hidden="true">
    <path d="M20 3L25 13L37 15L28 24L30 36L20 30L10 36L12 24L3 15L15 13Z"
      fill="currentColor" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round"/>
    <path d="M14 20h1m10 0h1m-9 4q3 3 6 0" stroke="white" strokeWidth="2.4" strokeLinecap="round" fill="none"/>
  </svg>
}

const starters = [7, 4, 8, 5]

function AddRound({index}: RoundProps) {
  const start = starters[index]
  const [filled, setFilled] = useState<number[]>([])
  const total = start + filled.length
  return <>
    <p>盒子有 {start} 颗蓝星。点空格放入橙星，刚好装满 10 格要添几颗？</p>
    <div className="pl-stars" role="group" aria-label={'十格盒，已有 ' + start + ' 颗蓝星'}>
      {slots(10).map(i => {
        if (i < start) return <span key={i} aria-hidden="true"><Star/></span>
        const selected = filled.includes(i)
        return <button key={i} type="button" aria-pressed={selected}
          aria-label={'第 ' + (i + 1) + ' 格，' + (selected ? '拿走橙星' : '放入橙星')}
          onClick={() => setFilled(selected ? filled.filter(n => n !== i) : [...filled, i])}>
          {selected ? <Star/> : '＋'}
        </button>
      })}
    </div>
    <div className="pl-equation">{start} ＋ <b>{filled.length}</b> ＝ {total}</div>
    <Feedback done={total === 10}>
      {total === 10 ? <>添了 <b>{filled.length} 颗</b>，正好装满。用减法也能找到它们，<b>10 － {start} ＝ {filled.length}</b>。点橙星，试着把它们拿走。</>
        : filled.length ? <>放进了 {filled.length} 颗，还有 {10 - total} 个空格。点橙星就能拿走它。</> : '先数数空格。一格放一颗，空几格就添几颗。'}
    </Feedback>
  </>
}

export function AddLab() {
  return <Activity name="装满星星盒" rounds={starters.length} Task={AddRound}/>
}

// 捆与散棒共用同一把刻度。每行最多十根，避免窄屏下看不清根数。
function Sticks({n, tied = false}: {n: number, tied?: boolean}) {
  return <span className={tied ? 'pl-sticks pl-tied' : 'pl-sticks'}>
    {slots(n).map(i => <i key={i}/>)}
  </span>
}

const bundles = [
  {total: 23, start: 1}, {total: 30, start: 2},
  {total: 14, start: 0}, {total: 32, start: 1},
]

function PlaceValueRound({index}: RoundProps) {
  const {total, start} = bundles[index]
  const [tens, setTens] = useState(start)
  const loose = total - 10 * tens
  const grouped = loose < 10
  return <>
    <p>每 10 根捆成 1 把。尽量捆，剩下的散棒要少于 10 根。</p>
    <div className="pl-station" data-max-tens={Math.floor(total / 10)} role="img" aria-label={tens + ' 把，每把十根，另有 ' + loose + ' 根散棒'}>
      <div>
        <strong>整把 · {tens} 把</strong>
        <div className="pl-wood" aria-hidden="true">{tens ? slots(tens).map(i => <Sticks key={i} n={10} tied/>) : '空'}</div>
      </div>
      <div>
        <strong>散棒 · {loose} 根</strong>
        <div className="pl-wood" aria-hidden="true">{loose ? slots(Math.ceil(loose / 10)).map(i =>
          <Sticks key={i} n={Math.min(10, loose - i * 10)}/>) : '空'}</div>
      </div>
    </div>
    <div className="pl-actions">
      <button type="button" disabled={grouped} onClick={() => setTens(tens + 1)}>捆起 10 根</button>
      <button type="button" disabled={!tens} onClick={() => setTens(tens - 1)}>拆开 1 把</button>
    </div>
    <div className="pl-equation">{tens * 10} ＋ {loose} ＝ {total}</div>
    <Feedback done={grouped}>
      {grouped ? <><b>十位写 {tens}，个位写 {loose}。</b>{tens} 把是 {tens * 10} 根。{loose ? '再加上 ' + loose + ' 根，共有 ' + total + ' 根。' : '没有散棒，个位也要写 0。'}</>
        : <>还有 {loose} 根散棒，够再捆 1 把。捆起来或拆开，总数都是 {total} 根。</>}
    </Feedback>
  </>
}

export function PlaceValueLab() {
  return <Activity name="十根捆成一把" rounds={bundles.length} Task={PlaceValueRound}/>
}

const sums = [[8, 7], [9, 4], [6, 4], [29, 6], [17, 8]]

function CarryRound({index}: RoundProps) {
  const [a, b] = sums[index]
  const [step, setStep] = useState(0)
  const ones = a % 10
  const gap = 10 - ones
  const moved = Math.min(step, gap)
  const carried = step > gap
  const tens = Math.floor(a / 10) + Number(carried)
  const rest = b - moved
  return <>
    <p>算一算 <b>{a} ＋ {b}</b>。从右边移珠子，给左边凑满 10 颗，再串成一个十。</p>
    <div className="pl-counter" role="img" aria-label={tens + ' 个十，左边 ' + (carried ? 0 : ones + moved) + ' 颗，右边 ' + rest + ' 颗'}>
      <div className="pl-strings">
        <strong>{tens} 个十</strong>
        {slots(tens).map(i => <span className="pl-string" key={i}>
          {slots(10).map(j => <i key={j} className={carried && i === tens - 1 && j >= ones ? 'pl-orange' : ''}/>)}
        </span>)}
        {!carried && <span className="pl-next-string" aria-hidden="true">满十放这里</span>}
      </div>
      <div className="pl-tray">
        <strong>{carried ? '已串好' : '已有 ' + (ones + moved) + ' 颗'}</strong>
        <div className="pl-beads">{slots(10).map(i => <i key={i}
          className={carried || i >= ones + moved ? 'pl-empty' : i >= ones ? 'pl-orange' : ''}/>)}</div>
      </div>
      <div className="pl-tray">
        <strong>还剩 {rest} 颗</strong>
        <div className="pl-beads">{slots(rest).map(i => <i className="pl-orange" key={i}/>)}</div>
      </div>
    </div>
    <div className="pl-actions">
      <button type="button" disabled={carried} onClick={() => setStep(step + 1)}>
        {carried ? '已进位' : moved === gap ? '满十进 1' : '向左移 1 颗'}
      </button>
      <button type="button" disabled={!step} onClick={() => setStep(step - 1)}>退一步</button>
    </div>
    <div className="pl-equation">{a + moved} ＋ {rest} ＝ {carried ? a + b : '？'}</div>
    <Feedback done={carried}>
      {carried ? <><b>{a} ＋ {b} ＝ {a + b}。</b>十位多了 1，现在有 {tens} 个十和 {rest} 个一。{!rest && '个位写 0。'}</>
        : moved === gap ? <>左边满 10 颗啦！把它们换成 <b>1 个十</b>。{b} 颗里已经移走 {gap} 颗，右边还剩 {rest} 颗。</>
          : <>左边还差 <b>{gap - moved} 颗</b>就满十。向左移一颗，右边就少一颗，珠子总数不变。</>}
    </Feedback>
  </>
}

export function CarryLab() {
  return <Activity name="串珠子，满十进一" rounds={sums.length} Task={CarryRound}/>
}

export const activities = {
  'math-count': CountLab,
  'math-add': AddLab,
  'math-place-value': PlaceValueLab,
  'math-carry': CarryLab,
}
