import {useState, type ComponentType, type ReactNode} from 'react'
import './studio.css'

function Exercise({name, count, render}: {name: string, count: number, render: (i: number) => ReactNode}) {
  const [round, change] = useState(0)
  return <div className="studio">
    <div className="studio-head">
      <strong>{name}</strong>
      <span aria-live="polite" aria-atomic="true">第 {round + 1} / {count} 题</span>
      <button type="button" onClick={() => change((round + 1) % count)}>换一题</button>
    </div>
    <div key={round}>{render(round)}</div>
  </div>
}

function Feedback({done, children}: {done: boolean, children: ReactNode}) {
  return <div className="studio-note" data-done={done} role="status" aria-atomic="true">
    {done && <strong>完成了！</strong>}{children}
  </div>
}

// 每格只表示相同的时长。起点把一个完整小节切成若干段，没有发声或音高信息。
const meters = [
  {name: '3/4', group: 2, initial: [1], bpm: 60},
  {name: '6/8', group: 3, initial: [1], bpm: 80},
  {name: '3/4', group: 2, initial: [1, 4], bpm: 120},
  {name: '6/8', group: 3, initial: [1, 3, 5], bpm: 60},
]

function GroupBeats({index, timing}: {index: number, timing: boolean}) {
  const {name, group, initial, bpm} = meters[index]
  const [starts, mark] = useState(initial)
  const [estimate, choose] = useState<number>()
  const beats = 6 / group
  const unit = group === 2 ? '四分音符' : '附点四分音符'
  const sizes = starts.map((n, i) => (starts[i + 1] ?? 7) - n)
  const firstError = sizes.findIndex(n => n !== group)
  const grouped = firstError === -1
  const complete = grouped && (!timing || estimate === beats)
  function toggle(n: number) {
    mark(starts.includes(n) ? starts.filter(v => v !== n) : [...starts, n].sort((a, b) => a - b))
    choose(undefined)
  }
  function message() {
    if (!grouped) {
      if (sizes.every(n => n === beats)) {
        return '你分成了 ' + sizes.join(' ＋ ') + '，更像 ' + (group === 2 ? '6/8' : '3/4') + ' 的常用分组。单看六格的总量还分不清两者。'
      }
      if (starts.length === 1) return '目前六格连成一组。试着从第 1 格起，每数满 ' + group + ' 格就另起一拍。'
      return '第 ' + (firstError + 1) + ' 组有 ' + sizes[firstError] + ' 格，' +
        (sizes[firstError] > group ? '太长了。试着在这组中间加一个起点。' : '还没满一拍。把下一个起点往后移，或取消多余的起点。')
    }
    if (!timing) return '第 ' + starts.join('、') + ' 格是起点。' + name + ' 在这里按 ' + beats + ' 拍来数，每拍含 ' + group + ' 个八分时值。'
    if (estimate === undefined) return '分组正确。用 60 秒除以每分钟的拍数，再乘这里的大拍数。'
    if (estimate === 6) return '你把每个小格都算成了一拍。这里每 ' + group + ' 格才走完一个' + unit + '拍。'
    if (estimate !== beats) return '这个时间对应 ' + estimate + ' 拍。数一数上面标出几个起点，再乘每拍用时。'
    return '每拍用 60 ÷ ' + bpm + ' ＝ ' + (60 / bpm) + ' 秒。一小节 ' + beats + ' 拍，共 ' + (beats * 60 / bpm) + ' 秒。'
  }
  return <>
    <p>把六个等长的八分时值按 <strong>{name}</strong> 的常用方式分组。第 1 格固定，点其他格标记每拍起点，再点可取消。</p>
    <div className="studio-beats" role="group" aria-label={name + ' 拍头位置'}>
      <span className="studio-first">1<small>起点</small></span>
      {[2, 3, 4, 5, 6].map(n => <button key={n} type="button" aria-label={'第 ' + n + ' 格作为起点'}
        aria-pressed={starts.includes(n)} onClick={() => toggle(n)}>
        {n}<small>{starts.includes(n) ? '起点' : '＋'}</small>
      </button>)}
      {sizes.map((n, i) => <span className="studio-span" key={starts[i]} style={{gridColumn: 'span ' + n}}>{n} 格</span>)}
    </div>
    {timing && <p>以<strong>{unit}</strong>为一拍，每分钟 <strong>{bpm}</strong> 拍。{grouped ? '一个完整小节用多久？' : '完成分组后，再算一小节用时。'}</p>}
    {timing && grouped && <div className="studio-answers" role="group" aria-label="一个完整小节用时">
      {[2, 3, 6].map(n => <button type="button" key={n} aria-pressed={estimate === n} onClick={() => choose(n)}>{n * 60 / bpm} 秒</button>)}
    </div>}
    <Feedback done={complete}>{message()}</Feedback>
  </>
}

function MeterLab() {
  return <Exercise name="找出每拍的起点" count={meters.length} render={i => <GroupBeats index={i} timing={false}/>}/>
}

function TimingLab() {
  return <Exercise name="一小节用几秒" count={meters.length} render={i => <GroupBeats index={(i + 1) % meters.length} timing/>}/>
}

const sheets = [
  {total: 8, layer: 1, order: [1, 0, 2, 3]},
  {total: 8, layer: 2, order: [0, 2, 3, 1]},
  {total: 12, layer: 1, order: [2, 3, 0, 1]},
  {total: 16, layer: 3, order: [3, 2, 0, 1]},
]
const places = ['外侧左页', '外侧右页', '内侧左页', '内侧右页']

function PageArt({page}: {page: number}) {
  const warm = page % 2 === 0
  const sun = 17 + (page * 13) % 64
  return <svg viewBox="-20 0 140 50" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect x="-36" width="172" height="50" fill={warm ? '#fff0d8' : '#e2efff'}/>
    <circle cx={sun} cy="15" r="9" fill={warm ? '#ffaf4b' : '#8eaff9'}/>
    <path d={'M-36 14L0 36L27 ' + (12 + page % 4 * 4) + 'L55 31L77 15L100 34L136 19V50H-36Z'} fill={warm ? '#e8ad77' : '#99bcde'}/>
    <path d="M-36 29L0 37Q20 22 46 36T100 32L136 37V50H-36Z" fill={warm ? '#bd664e' : '#4773a5'}/>
    <path d="M-36 45L0 41Q23 51 48 40T100 44L136 37V50H-36Z" fill={warm ? '#85453f' : '#28476c'}/>
  </svg>
}

function Reorder({index, beginner}: {index: number, beginner: boolean}) {
  const {total, layer, order} = sheets[index]
  // 左订套帖。按外左、外右、内左、内右列出这一张纸上应有的页码。
  const first = 2 * layer - 1
  const last = total + 1 - first
  const correct = [last, first, first + 1, last - 1]
  const [pages, setPages] = useState(() => order.map(i => correct[i]))
  const [picked, pick] = useState<number>()
  const folded = [pages[1], pages[2], pages[3], pages[0]]
  const done = pages.every((n, i) => n === correct[i])
  function swap(i: number) {
    if (picked === undefined) return pick(i)
    const next = pages.slice()
    next[i] = pages[picked]
    next[picked] = pages[i]
    setPages(next)
    pick(undefined)
  }
  function explain() {
    if (picked !== undefined) return '已选' + places[picked] + '的第 ' + pages[picked] + ' 页。再点另一页交换，点原页取消。'
    if (done) return '折起来后，' + folded.join('、') + ' 的先后顺序正确。' +
      (beginner ? '把两张纸套起来，就能从封面一直翻到封底。' : '两个印刷面的页码和都是 ' + (total + 1) + '，左右方向也对了。')
    if (!beginner && pages[0] + pages[1] !== total + 1) {
      return '外侧两页合计 ' + (pages[0] + pages[1]) + '，应是总页数加一。先找合计 ' + (total + 1) + ' 的一对。'
    }
    if (pages[1] !== first) return '这张纸折好后，从外侧右页开始读。把这张纸上最小的页码放在那里。'
    if (pages[0] !== last) return '外侧右页放对了。合起来看，外侧左页会翻到这张纸的最后。'
    return '外侧已经对了。掀开这一张，从内侧左页接着读，看看两个内页的顺序。'
  }
  return <>
    <p><strong>{total} 页左订小书 · 从外往里第 {layer} 张</strong>。先点一页，再点另一页交换。把这张纸折起后，页码应从小到大。</p>
    <div className="studio-sheets">
      {['外侧', '内侧'].map((side, face) => <div key={side} role="group" aria-label={side}>
        <div className="studio-face"><strong>{side}</strong><span>字头朝上 ↑</span></div>
        <div className="studio-paper">
          {[face * 2, face * 2 + 1].map(i => <button key={i} type="button" aria-pressed={picked === i}
            aria-label={places[i] + '，第 ' + pages[i] + ' 页'} onClick={() => swap(i)}>
            <span>{pages[i]}</span>
            <PageArt page={pages[i]}/>
            {picked === i && <b aria-hidden="true">✓</b>}
          </button>)}
        </div>
      </div>)}
    </div>
    <div className="studio-read" aria-live="polite">只看这张纸，折后依次读 <strong>{folded.join(' → ')}</strong></div>
    <Feedback done={done && picked === undefined}>{explain()}</Feedback>
  </>
}

function BookletLab() {
  return <Exercise name="把八页纸样折对" count={2} render={i => <Reorder index={i} beginner/>}/>
}

function ImpositionLab() {
  return <Exercise name="换页校对拼版" count={sheets.length} render={i => <Reorder index={(i + 2) % sheets.length} beginner={false}/>}/>
}

const halls = [
  {x: 5, y: 3, startX: 7, startY: 1},
  {x: 3, y: 4, startX: 5, startY: 5},
  {x: 7, y: 2, startX: 4, startY: 4},
]
const horizontal = (n: number) => 240 + (n - 5) * 24
const vertical = (n: number) => 115 - (n - 3) * 16

// 在同一个投影中心上缩放门、窗和各排地砖。只有两条待修正的线使用学习者的坐标。
function Hall({vx, vy, x, y, reveal}: {vx: number, vy: number, x: number, y: number, reveal: boolean}) {
  const at = (a: number, b: number, k: number) => (vx + (a - vx) * k) + ',' + (vy + (b - vy) * k)
  const far = .31
  const floor = vy + (230 - vy) * far
  const fraction = Math.min(1, (230 - floor) / (230 - y))
  const corners = [[0, 0], [480, 0], [0, 230], [480, 230]]
  return <svg className="studio-hall" role="img" aria-label="走廊透视图。深蓝色墙角线固定，橙色地砖线跟随圆点移动。" viewBox="0 0 480 230">
    <rect width="480" height="230" fill="#eef2fa"/>
    <polygon points={'0,0 480,0 ' + at(480, 0, far) + ' ' + at(0, 0, far)} fill="#d1dfef"/>
    <polygon points={'0,0 0,230 ' + at(0, 230, far) + ' ' + at(0, 0, far)} fill="#96b5ce"/>
    <polygon points={'480,0 480,230 ' + at(480, 230, far) + ' ' + at(480, 0, far)} fill="#f7e9d3"/>
    <polygon points={'0,230 480,230 ' + at(480, 230, far) + ' ' + at(0, 230, far)} fill="#e1e9f3"/>
    <g stroke="#a7bbd1" strokeWidth="1.2">
      {[.41, .54, .72, .94].map(k => <line key={k} x1={vx * (1 - k)} y1={vy + (230 - vy) * k}
        x2={vx + (480 - vx) * k} y2={vy + (230 - vy) * k}/>)}
      {[65, 415].map(n => <polyline key={n} points={n + ',230 ' + at(n, 230, far)}/>)}
    </g>
    {[[.95, .74], [.68, .52], [.47, .36]].map(([front, back]) => {
      const side = (wall: number, top: number, bottom: number) =>
        [at(wall, top, front), at(wall, top, back), at(wall, bottom, back), at(wall, bottom, front)].join(' ')
      return <g key={front}>
        <polygon points={side(0, 34, 158)} fill="#d4f3fb" stroke="#fff" strokeWidth="3"/>
        <polygon points={side(0, 130, 158)} fill="#79b598"/>
        <polyline points={at(0, 80, front) + ' ' + at(0, 80, back)} stroke="white" strokeWidth="2"/>
        <polygon points={side(480, 48, 159)} fill="#fff" stroke="#bb9066" strokeWidth="2"/>
        <polygon points={side(480, 60, 111)} fill="#6e92b6"/>
        <polygon points={side(480, 123, 144)} fill="#e4b06d"/>
        <polygon points={[at(188, 0, front), at(292, 0, front), at(292, 0, front - .06), at(188, 0, front - .06)].join(' ')} fill="white"/>
      </g>
    })}
    <g transform={'translate(' + (vx - 18) + ' ' + (vy + (230 - vy) * far - 57) + ')'}>
      <rect width="36" height="57" fill="#6685a2" rx="1"/>
      <rect x="5" y="5" width="26" height="25" fill="#c4deef"/>
      <circle cx="28" cy="37" r="2" fill="white"/>
    </g>
    {corners.map(([a, b]) => <g key={a + '-' + b}>
      <polyline points={a + ',' + b + ' ' + at(a, b, far)} stroke="#264c80" strokeWidth="2.6"/>
      {reveal && <line x1={vx + (a - vx) * far} y1={vy + (b - vy) * far}
        x2={vx} y2={vy} stroke="#254fc3" strokeDasharray="5 3" strokeWidth="2"/>}
    </g>)}
    {reveal && <path d={'M0 ' + vy + 'H480'} stroke="#254fc3" strokeWidth="1.5" strokeDasharray="3 5"/>}
    {[142, 338].map(n => {
      const end = n + (x - n) * fraction
      return <g key={n} stroke="#bc461a">
        <line x1={n} y1="230" x2={end} y2={Math.max(y, floor)} strokeWidth="3.2"/>
        <line x1={end} y1={Math.max(y, floor)} x2={x} y2={y} strokeDasharray="4 3" strokeWidth="2"/>
      </g>
    })}
    <circle cx={x} cy={y} r="7.5" fill="white" stroke="#bc461a" strokeWidth="3"/>
    <circle cx={x} cy={y} r="2.7" fill="#bc461a"/>
  </svg>
}

function AxisControl({label, value, max, directions, change}: {
  label: string, value: number, max: number, directions: [string, string], change: (n: number) => void
}) {
  return <div className="studio-axis">
    <span>{label} <b>{value}</b></span>
    <button type="button" disabled={value === 1} onClick={() => change(value - 1)}>{directions[0]}</button>
    <input type="range" min="1" max={max} value={value} aria-label={label} onChange={e => change(e.target.valueAsNumber)}/>
    <button type="button" disabled={value === max} onClick={() => change(value + 1)}>{directions[1]}</button>
  </div>
}

function VanishingPoint({index}: {index: number}) {
  const hall = halls[index]
  const [x, setX] = useState(hall.startX)
  const [y, setY] = useState(hall.startY)
  const [guides, show] = useState(false)
  const done = x === hall.x && y === hall.y
  return <>
    <p>移动橙色圆点，让两条地砖线和四条深蓝色墙角线延长后汇到同一个点。</p>
    <Hall vx={horizontal(hall.x)} vy={vertical(hall.y)} x={horizontal(x)} y={vertical(y)} reveal={guides}/>
    <div className="studio-tools">
      <span>橙色圆点 · 地砖线交点</span>
      <button type="button" aria-pressed={guides} onClick={() => show(!guides)}>延长墙角线</button>
    </div>
    <AxisControl label="左右" value={x} max={9} directions={['左移', '右移']} change={setX}/>
    <AxisControl label="高低" value={y} max={5} directions={['降低', '升高']} change={setY}/>
    <Feedback done={done}>
      {done ? <>同向的纵深线指向同一消失点。{guides ? '水平虚线经过这个点，表示视平线。' : '打开“延长墙角线”可查看经过这个点的视平线。'}正对你的门框仍然横平竖直。</>
        : <>圆点{x === hall.x ? '左右已对齐' : x > hall.x ? '偏右' : '偏左'}，{y === hall.y ? '高度已对齐' : y > hall.y ? '位置偏高' : '位置偏低'}。{guides ? '让圆点落在蓝色虚线的交点上。' : '顺着墙角线看向远处，或打开辅助线核对。'}</>}
    </Feedback>
  </>
}

function PerspectiveLab() {
  return <Exercise name="修正走廊透视" count={halls.length} render={i => <VanishingPoint index={i}/>}/>
}

export const activities: Record<string, ComponentType> = {
  'music-time': MeterLab,
  'music-tempo-unit': TimingLab,
  'design-booklet': BookletLab,
  'design-impose': ImpositionLab,
  'arts-onepoint': PerspectiveLab,
}
