import {useState} from 'react'
import './history.css'

type Question = {
  prompt: string
  choices: string[]
  answer: number
  hint: string
  explanation: string
}

function FollowUp({question}: {question: Question}) {
  const [choice, setChoice] = useState<number>()
  const correct = choice === question.answer
  return <>
    <p><strong>{question.prompt}</strong></p>
    <div className="history-choices" role="group" aria-label={question.prompt}>
      {question.choices.map((label, index) =>
        <button type="button" key={label} aria-pressed={choice === index} onClick={() => setChoice(index)}>{label}</button>
      )}
    </div>
    <div role="status">{choice !== undefined &&
      <p className={correct ? 'result' : 'history-hint'}>{correct ? '答对了。' + question.explanation : question.hint}</p>
    }</div>
  </>
}

type Archive = {
  title: string
  task: string
  records: {title: string, text: string, issue?: string}[]
  link: string
  question: Question
}

const archives: Archive[] = [
  {
    title: '校园广播',
    task: '哪两份原始材料各自记录了 3 月 7 日的播音或收听情况？',
    records: [
      {title: '校方通知', text: '3 月 2 日发出，拟于 3 月 5 日午间开播。', issue: '通知写的是计划，单凭它无法确认节目播出了。'},
      {title: '机房值班簿', text: '3 月 7 日 12 时，向全校播送《春雨》。'},
      {title: '校刊摘录', text: '照录机房值班簿，3 月 7 日午间播送《春雨》。', issue: '校刊照录了机房值班簿，两者只能算一支来源。请找原件和另一份独立记录。'},
      {title: '学生日记', text: '3 月 7 日，午饭时听到校园喇叭里在读《春雨》。'},
    ],
    link: '值班员记录播出，学生记录收听。日期、时段和节目都对得上。',
    question: {
      prompt: '据此，哪句话可以写进校史？',
      choices: ['3 月 7 日是首次播音日', '至迟在 3 月 7 日已经播音'],
      answer: 1,
      hint: '两人都记录了 7 日的事。他们提到此前有没有播过吗？',
      explanation: '两份记录能证明当日播过。要确定首播日，还需查更早的播出日志等材料。',
    },
  },
  {
    title: '河湾夜渡',
    task: '选出两份独立形成、直接记录夜间载客渡河的原始材料。',
    records: [
      {title: '旅客家书', text: '8 月 9 日晚八点，我从河湾东岸乘渡船到了西岸。'},
      {title: '码头告示', text: '8 月 1 日贴出，计划 8 月 6 日起加开夜渡。', issue: '告示只说计划加开夜渡，实际开船还要另找记录。'},
      {title: '船长航行日志', text: '8 月 9 日 20 时自河湾东岸出发，载客 12 人抵西岸。'},
      {title: '镇报简讯', text: '全文转载码头告示，预告 8 月 6 日加开夜渡。', issue: '镇报和码头告示同源，转载预告也无法证实实际开船。'},
    ],
    link: '家书和航行日志分别出自乘客与船长，时间、出发地和目的地吻合。',
    question: {
      prompt: '哪些细节得到了两份材料的共同支持？',
      choices: ['8 月 9 日晚有乘客从东岸渡到西岸', '这班船一共载了 12 位乘客'],
      answer: 0,
      hint: '再找一遍，家书里有没有写乘客总数？',
      explanation: '家书和日志都记下了夜渡。只有日志写了人数，还可以用当晚的售票存根核对。',
    },
  },
]

function ArchiveExercise({first}: {first: number}) {
  const [round, setRound] = useState(first)
  const [picked, setPicked] = useState<number[]>([])
  const item = archives[round]
  const issue = picked.map(i => item.records[i].issue).find(Boolean)
  const ready = picked.length === 2
  function toggle(index: number) {
    setPicked(previous => previous.includes(index)
      ? previous.filter(i => i !== index)
      : [...previous.slice(-1), index])
  }
  return <div className="history-lab">
    <div className="history-head">
      <strong>虚构档案 · 练习情境</strong>
      <button type="button" className="plain-link" onClick={() => {
        setPicked([])
        setRound((round + 1) % archives.length)
      }}>换一组档案</button>
    </div>
    <p aria-live="polite"><strong>{item.title} · </strong>{item.task}</p>
    <div className="history-records" role="group" aria-label={item.title + '的四份材料'}>
      {item.records.map(({title, text}, index) =>
        <button type="button" key={title} aria-pressed={picked.includes(index)} onClick={() => toggle(index)}>
          <strong>{'甲乙丙丁'[index]} · {title}{picked.includes(index) && <span aria-hidden="true"> ✓</span>}</strong>
          {text}
        </button>
      )}
    </div>
    <div role="status" aria-atomic="true">
      {ready
        ? <p className={issue ? 'history-hint' : 'result'}>{issue || item.link}</p>
        : <p className="history-note">已选 {picked.length} / 2。再点可取消，多选时保留最近两份。</p>}
    </div>
    {ready && !issue && <FollowUp question={item.question}/>}
  </div>
}

export function EvidenceLab() { return <ArchiveExercise first={0}/> }
export function VerdictLab() { return <ArchiveExercise first={1}/> }

// 负数表示公元前。传统历史纪年中，公元前 1 年的下一年是公元 1 年。
const dateRounds = [
  {title: '跨公元前后', years: [1, -4, 3, -1]},
  {title: '公元世纪交界', years: [1901, 2000, 1900, 2001], boundary: 1900},
  {title: '公元前世纪交界', years: [-200, -101, -300, -201], boundary: -201},
]

function yearName(year: number) {
  return (year < 0 ? '公元前 ' : '公元 ') + Math.abs(year) + ' 年'
}

function dateQuestion(years: number[], boundary?: number): Question {
  if (boundary !== undefined) {
    const century = Math.ceil(Math.abs(boundary) / 100)
    const era = boundary < 0 ? '公元前 ' : '公元 '
    const first = boundary < 0 ? -century * 100 : century * 100 - 99
    const last = first + 99
    const choices = boundary < 0 ? [century, century + 1, century - 1] : [century - 1, century, century + 1]
    return {
      prompt: yearName(boundary) + '属于哪个世纪？',
      choices: choices.map(n => era + n + ' 世纪'),
      answer: choices.indexOf(century),
      hint: boundary < 0 ? '公元前 1 世纪从公元前 100 年到前 1 年。向更早处再数两个百年。' : '第 1 世纪从公元 1 年到 100 年。整百年是这个世纪的最后一年。',
      explanation: yearName(first) + '至' + yearName(last) + '属于' + era + century + ' 世纪。下一年才进入下一个世纪。',
    }
  }
  const start = Math.min(...years)
  const end = Math.max(...years)
  const gap = end - start - 1
  return {
    prompt: '从最早一年的年初到最晚一年的年初，隔了几年？',
    choices: [gap + 1, gap - 1, gap].map(n => n + ' 年'),
    answer: 2,
    hint: '公元前 1 年的下一年是公元 1 年。中间没有公元 0 年，两个年初只隔一年。',
    explanation: '跨公元前后，两个年份的数字相加再减一。' + (-start) + ' + ' + end + ' − 1 = ' + gap + ' 年。',
  }
}

function DateExercise({first}: {first: number}) {
  const [round, setRound] = useState(0)
  const [order, setOrder] = useState<number[]>([])
  const {title, years, boundary} = dateRounds[(round + first) % dateRounds.length]
  const mistake = order.findIndex((year, i) => i > 0 && year < order[i - 1])
  const complete = order.length === years.length
  const sorted = complete && mistake === -1
  function toggle(year: number) {
    setOrder(previous => previous.includes(year) ? previous.filter(y => y !== year) : [...previous, year])
  }
  return <div className="history-lab">
    <div className="history-head">
      <strong aria-live="polite">{title} · {round + 1} / {dateRounds.length}</strong>
      <button type="button" className="plain-link" onClick={() => {
        setOrder([])
        setRound((round + 1) % dateRounds.length)
      }}>换一组年份</button>
    </div>
    <p>从早到晚依次选出四个年份。再点一次可以移出。</p>
    <div className="history-years" role="group" aria-label="选择年份排成时间线">
      {years.map(year => {
        const position = order.indexOf(year) + 1
        return <button type="button" key={year} aria-pressed={position > 0} onClick={() => toggle(year)}>
          <span aria-hidden="true">{position || '＋'}</span>{yearName(year)}
        </button>
      })}
    </div>
    <div role="status" aria-atomic="true">
      {order.length > 0 && <p className="history-line">{order.map((year, index) =>
        <span key={year}>{index > 0 && '→ '}{yearName(year)}</span>
      )}</p>}
      {complete && (sorted
        ? <p className="result">排对了！{boundary === undefined ? '公元前 1 年之后直接进入公元 1 年。' : '再看看哪一年正好落在世纪交界处。'}</p>
        : <p className="history-hint">{yearName(order[mistake])}要排在{yearName(order[mistake - 1])}之前。{order[mistake - 1] < 0 ? '同为公元前，数字越大，年代越早。' : order[mistake] < 0 ? '先排公元前，再排公元。' : '同为公元，数字越小，年代越早。'}</p>)}
    </div>
    <div className="buttons">
      <button type="button" className="btn outline" disabled={!order.length} onClick={() => setOrder(order.slice(0, -1))}>移出末项</button>
      <button type="button" className="btn outline" disabled={!order.length} onClick={() => setOrder([])}>重新排序</button>
    </div>
    {sorted && <FollowUp question={dateQuestion(years, boundary)}/>}
  </div>
}

export function ChronologyLab() { return <DateExercise first={0}/> }
export function CenturyLab() { return <DateExercise first={1}/> }

export const activities = {
  'history-corroborate': EvidenceLab,
  'history-verdict': VerdictLab,
  'history-era': ChronologyLab,
  'history-century': CenturyLab,
}
