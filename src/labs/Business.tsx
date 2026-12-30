import { useId, useState, type ComponentType, type ReactNode } from 'react'
import './business.css'

function Cases({ names, selected, onSelect }: {
  names: string[], selected: number, onSelect: (n: number) => void
}) {
  return <div className="biz-cases" role="group" aria-label="切换情境">
    {names.map((name, i) => <button key={name} type="button" aria-pressed={i === selected}
      onClick={() => onSelect(i)}>{name}</button>)}
  </div>
}

function Check({ solved, title, children }: { solved: boolean, title: string, children: ReactNode }) {
  return <div className="biz-check" data-solved={solved} role="status" aria-atomic="true">
    <strong>{title}</strong>{children}
  </div>
}

type Entry = { day: number, name: string, change: number }
type Budget = {
  name: string, opening: number, purchase: string, price: number,
  earliest: number, latest: number, fixed: Entry[]
}

const budgets: Budget[] = [
  {
    name: '添置书架', opening: 300, purchase: '书架', price: 400, earliest: 5, latest: 20,
    fixed: [{ day: 10, name: '补贴', change: 500 }, { day: 20, name: '餐费', change: -200 }],
  },
  {
    name: '社团布展', opening: 700, purchase: '展板', price: 600, earliest: 8, latest: 18,
    fixed: [{ day: 1, name: '定金', change: -500 }, { day: 14, name: '赞助', change: 1300 },
      { day: 18, name: '尾款', change: -1100 }],
  },
  {
    name: '研学出行', opening: 250, purchase: '背包', price: 180, earliest: 2, latest: 18,
    fixed: [{ day: 5, name: '车票', change: -360 }, { day: 9, name: '补贴', change: 350 },
      { day: 16, name: '住宿', change: -100 }],
  },
]

// 同日先付固定支出，再付可调的采购款，最后入账。逐笔结转才能发现日内缺口。
function ledger(b: Budget, day: number, reserve: number) {
  const entries = [
    { day: 0, name: '可用', change: b.opening + reserve },
    ...b.fixed, { day, name: b.purchase, change: -b.price },
  ].sort((a, b) => a.day - b.day || Number(a.change > 0) - Number(b.change > 0))
  let balance = 0
  return entries.map(entry => {
    balance += entry.change
    return { ...entry, balance }
  })
}

function bestPlan(b: Budget) {
  const choices = Array.from({ length: b.latest - b.earliest + 1 }, (_, i) => {
    const day = b.earliest + i
    const minimum = Math.min(...ledger(b, day, 0).map(r => r.balance))
    return { day, reserve: Math.max(0, -minimum) }
  })
  return choices.reduce((best, next) => next.reserve < best.reserve ? next : best)
}

function Dial({ name, unit, min, max, step, value, set }: {
  name: string, unit: string, min: number, max: number, step: number, value: number, set: (n: number) => void
}) {
  const id = useId()
  return <div className="biz-dial">
    <label htmlFor={id}>{name} <b>{value} {unit}</b></label>
    <div>
      <button type="button" aria-label={name + (unit === '日' ? '提前一天' : '减少' + step + unit)} disabled={value <= min}
        onClick={() => set(value - step)}>−</button>
      <input id={id} type="range" min={min} max={max} step={step} value={value}
        aria-valuetext={value + unit} onChange={e => set(e.currentTarget.valueAsNumber)}/>
      <button type="button" aria-label={name + (unit === '日' ? '推迟一天' : '增加' + step + unit)} disabled={value >= max}
        onClick={() => set(value + step)}>＋</button>
    </div>
  </div>
}

const signed = (n: number) => n < 0 ? '−' + Math.abs(n) : '+' + n

function CashRound({ budget: b }: { budget: Budget }) {
  const [day, setDay] = useState(b.earliest)
  const [reserve, setReserve] = useState(0)
  const best = bestPlan(b)
  const rows = ledger(b, day, reserve)
  const first = rows.find(r => r.balance < 0)
  const lowest = Math.min(...rows.map(r => r.balance))
  const end = rows[rows.length - 1].balance
  const peak = Math.max(...rows.map(r => Math.abs(r.balance)))
  const solved = !first && reserve === best.reserve && day === best.day
  const hint = first
    ? day < best.day
      ? '试试等钱到账后再买' + b.purchase + '。同日的收入要到晚上才可用。'
      : '再换付款日也填不上这个缺口。月初还需调入 ' + (-lowest) + ' 元，才能让最低余额回到零。'
    : reserve > best.reserve
      ? '都付得起了。再试着少用一些备用金，必要时把采购往后挪。'
      : day > best.day
        ? '备用金已经最少了。试把付款日再提前，直到找到最早可行的一天。'
        : '用最少的备用金，最早可在 ' + day + ' 日买' + b.purchase + '。' +
          (reserve ? '若再少留 10 元，途中就会缺钱。' : '只改日期也能过关，月末余额不变。')
  return <>
    <p>月初有 {b.opening} 元，可在 {b.earliest} 日至 {b.latest} 日花 {b.price} 元买{b.purchase}。
      在每笔都付得起的前提下，先让备用金用得最少，再找最早付款日。</p>
    <div className="biz-dials">
      <Dial name={b.purchase + '付款日'} unit="日" min={b.earliest} max={b.latest} step={1} value={day} set={setDay}/>
      <Dial name="备用金" unit="元" min={0} max={500} step={10} value={reserve} set={setReserve}/>
    </div>
    <div className="biz-paper">
      <table className="biz-ledger" aria-label="逐笔结转的收支和计划余额，单位元">
        <thead><tr><th scope="col"><span>日期</span>项目</th><th scope="col">收支</th><th scope="col">计划余额（元）</th></tr></thead>
        <tbody>{rows.map(r =>
          <tr key={r.name} data-move={r.name === b.purchase} data-gap={r === first}>
            <th scope="row"><span>{r.day ? r.day + ' 日' : '月初'}</span>{r.name}</th>
            <td>{r.day ? signed(r.change) : '—'}</td>
            <td><div className="biz-amount" data-negative={r.balance < 0}>
              <span aria-hidden="true">
                <i style={{ left: Math.min(50, 50 + 50 * r.balance / peak) + '%', width: 50 * Math.abs(r.balance) / peak + '%' }}/>
              </span>
              <b>{r.balance < 0 ? signed(r.balance) : r.balance}</b>
            </div></td>
          </tr>)}</tbody>
      </table>
      <div className="biz-totals"><span>最低余额 <b>{lowest} 元</b></span><span>月末余额 <b>{end} 元</b></span></div>
    </div>
    <Check solved={solved} title={first
      ? first.day + ' 日付' + first.name + '时首次缺 ' + (-first.balance) + ' 元'
      : solved ? '找到最早的可行日期了' : '每笔都有钱付'}>
      {first && <span>余额 {first.balance - first.change} − {-first.change} ＝ {signed(first.balance)} 元。</span>}
      {hint}
    </Check>
    <p className="biz-note">同日先付固定款，再付采购款，晚上收入到账。余额含月初调入的备用金，负数只标记计划缺口，不代表能透支。</p>
  </>
}

function CashCalendar() {
  const [index, setIndex] = useState(0)
  return <div className="biz-lab">
    <Cases names={budgets.map(b => b.name)} selected={index} onSelect={setIndex}/>
    <CashRound key={index} budget={budgets[index]}/>
  </div>
}

const workdays = ['5 日', '6 日', '9 日', '10 日', '11 日']
const weekdays = ['周四', '周五', '周一', '周二', '周三']
type Job = { name: string, days: number, start: number, available?: number }
type Project = { name: string, resource?: string, due: number, jobs: [Job, Job, Job] }

// 日程下标只计算工作日，任务完成后的下一个工作日才可接续。
const projects: Project[] = [
  {
    name: '校园短片', resource: '相机', due: 3,
    jobs: [{ name: '外景', days: 2, start: 0 }, { name: '采访', days: 1, start: 1 },
      { name: '剪辑', days: 1, start: 2 }],
  },
  {
    name: '班级校刊', due: 3,
    jobs: [{ name: '编稿', days: 2, start: 0 }, { name: '封面', days: 2, start: 1 },
      { name: '排版', days: 2, start: 3 }],
  },
  {
    name: '画展印刷', resource: '印刷机', due: 4,
    jobs: [{ name: '印海报', days: 2, start: 2, available: 2 }, { name: '印图册', days: 2, start: 1 },
      { name: '打包', days: 1, start: 3 }],
  },
]

function ScheduleRound({ project }: { project: Project }) {
  const group = useId()
  const { jobs, due, resource } = project
  const [starts, setStarts] = useState(() => jobs.map(j => j.start))
  const ends = jobs.map((j, i) => starts[i] + j.days - 1)
  const occupied = (row: number, day: number) => starts[row] <= day && day <= ends[row]
  const clash = (day: number) => Boolean(resource) && occupied(0, day) && occupied(1, day)
  const collision = workdays.findIndex((_, day) => clash(day))
  const ready = Math.max(ends[0], ends[1]) + 1
  const early = starts[2] < ready
  const late = ends[2] > due
  const solved = collision < 0 && !early && !late
  const final = jobs[2].name
  const latest = due - jobs[2].days + 1
  const hint = collision >= 0
    ? workdays[collision] + '两项都要用' + resource + '，请先把前两行错开，再检查' + final + '能否按时开始。'
    : early
      ? '前两项到 ' + workdays[ready - 1] + '结束。' + (ready > latest
        ? '要赶上截止日，得先把前面的任务往前挪。'
        : final + '最早只能从 ' + workdays[ready] + '开始。')
      : late
        ? final + '需要 ' + jobs[2].days + ' 天，最迟要在 ' + workdays[latest] + '开始。' +
          (ready > latest ? '前两组能同时开工吗？' : '前两项已完成，可以提前开始。')
        : (resource ? '共用一台' + resource + '，前两项需要错开。' : '人员和设备独立，前两项可以同时进行。') +
          '从 ' + workdays[starts[2]] + '开始' + final + '，周末没有算进工期。'
  return <>
    <p>点格子选开工日，争取在 <b>{workdays[due]}</b>结束前交付。{jobs[0].name}和{jobs[1].name}
      {resource ? '共用一台' + resource + '，每天只能做一项。' : '由两组独立完成，可以并行。'}
      {jobs[0].available !== undefined && '海报文件 9 日早上才到。'}两项都完成后，最早下一个工作日开始{final}。</p>
    <div className="biz-paper biz-calendar">
      <div className="biz-line biz-dates" aria-hidden="true">
        <b>任务与工期</b>
        <div className="biz-grid">{workdays.map((date, j) =>
          <span key={date} data-due={due === j}><small>{weekdays[j]}</small>{date}</span>)}
        </div>
      </div>
      {jobs.map((job, i) =>
        <div key={job.name} className="biz-line" role="radiogroup" aria-label={job.name + '开工日，需' + job.days + '个工作日'}>
          <div className="biz-job"><b>{job.name}</b><span>{job.days} 天</span>
            <small>{workdays[starts[i]]}{job.days > 1 && '至 ' + workdays[ends[i]]}</small>
          </div>
          <div className="biz-grid">{workdays.map((date, j) => {
            const active = occupied(i, j)
            const blocked = j < (job.available ?? 0) || j + job.days > workdays.length
            const conflict = active && (i < 2 ? clash(j) : j < ready || j > due)
            return <label key={date} data-filled={active} data-conflict={conflict}>
              <input type="radio" name={group + '-' + i} checked={starts[i] === j} disabled={blocked}
                aria-label={job.name + '从' + date + weekdays[j] + '开始'}
                onChange={() => setStarts(starts.map((d, row) => row === i ? j : d))}/>
              <span aria-hidden="true">{active ? starts[i] === j ? '始' : '续' : blocked ? '—' : '·'}</span>
            </label>
          })}</div>
        </div>)}
      <div className="biz-tests">
        <span data-ok={collision < 0}>{collision < 0 ? '✓ 资源够用' : '！设备冲突'}</span>
        <span data-ok={!early}>{early ? '！前序未完' : '✓ 顺序正确'}</span>
        <span data-ok={!late}>{late ? '！超过期限' : '✓ 未超期'}</span>
      </div>
    </div>
    <Check solved={solved} title={solved ? '排期可行，' + workdays[ends[2]] + '交付'
      : collision >= 0 ? '设备被重复安排' : early ? final + '开工太早' : '交付晚了 ' + (ends[2] - due) + ' 个工作日'}>
      {hint}
    </Check>
    <p className="biz-note">一格为一个工作日，7、8 日是周末。斜纹表示冲突或超期，横线表示这天无法开工。也可用 Tab 换行、方向键改日期。</p>
  </>
}

function Schedule() {
  const [index, setIndex] = useState(0)
  return <div className="biz-lab">
    <Cases names={projects.map(p => p.name)} selected={index} onSelect={setIndex}/>
    <ScheduleRound key={index} project={projects[index]}/>
  </div>
}

export const activities: Record<string, ComponentType> = {
  'economics-calendar': CashCalendar,
  'management-gantt': Schedule,
}
