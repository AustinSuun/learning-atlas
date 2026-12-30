import {useId, useState, type ComponentType} from 'react'
import {Check, Minus, Plus, RotateCcw} from 'lucide-react'
import './reason.css'

function ScenarioPicker({titles, current, solved, select}: {
  titles: string[], current: number, solved: boolean[], select: (index: number) => void
}) {
  return <div className="reason-scenes" role="group" aria-label="选择练习情境">
    {titles.map((title, i) => <button key={title} type="button"
      aria-pressed={current === i} onClick={() => select(i)}
      aria-label={title + (solved[i] ? '，已完成' : '')}>
      {solved[i] && <Check aria-hidden="true" size={15} strokeWidth={3}/>}{title}
    </button>)}
  </div>
}

function Restart({reset}: {reset: () => void}) {
  return <button type="button" className="reason-restart" onClick={reset}>
    <RotateCcw aria-hidden="true" size={14}/>还原本题
  </button>
}

const people = ['小舟', '阿宁', '小雨']
type Model = {
  title: string
  columns: string[]
  action: string
  corner: string
  premise: string
  conclusion: string
  minimum: number
  initial: number[]
  lesson: string
}

// Cells are numbered from 0 to 8 in row order. In the recommendation graph a person
// can only point to one of the other two people.
const models: Model[] = [
  {
    title: '读书会', columns: ['星图', '海风', '树屋'], action: '读过', corner: '书名',
    premise: '每个人都读过表里至少一本书。', conclusion: '有一本书三人都读过。',
    minimum: 1, initial: [0, 3, 6],
    lesson: '每个人读过的书可以不同。“人人都读过一本”推不出“同一本被人人读过”。',
  },
  {
    title: '互相推荐', columns: people, action: '推荐', corner: '被荐人',
    premise: '每个人都推荐了至少一名队友。', conclusion: '至少有两个人互相推荐。',
    minimum: 1, initial: [1, 3, 7],
    lesson: '推荐可以沿三个人绕一圈。每个人都发出了推荐，却没有哪一对是双向的。',
  },
  {
    title: '排班表', columns: ['周一', '周二', '周三'], action: '值班', corner: '日期',
    premise: '每个人都至少值班两天。', conclusion: '有一天三个人都值班。',
    minimum: 2, initial: [0, 1, 3, 4, 6, 8],
    lesson: '每个人都能值满两天，只要三人各自空出的那一天不同，就没有三人同时值班的日子。',
  },
]

function inspectModel(model: Model, cells: number[]) {
  const has = (row: number, col: number) => cells.includes(row * 3 + col)
  const rows = people.map((_, i) => model.columns.filter((_, j) => has(i, j)).length)
  const columns = model.columns.map((_, j) => people.filter((_, i) => has(i, j)).length)
  const missing = people.filter((_, i) => rows[i] < model.minimum)
  const common = model.columns.filter((_, j) => columns[j] === people.length)
  const mutual = people.flatMap((a, i) => people.flatMap((b, j) =>
    i < j && has(i, j) && has(j, i) ? [a + '和' + b] : []))
  const premise = missing.length === 0
  const conclusion = model.action === '推荐' ? mutual.length > 0 : common.length > 0
  const solved = premise && !conclusion
  let message = model.lesson
  if (!premise) {
    message = missing.join('、') + '的行还没勾够。每行至少要有 ' + model.minimum + ' 个勾。前提不成立，即使结论为假也无法反驳这条推论。'
  } else if (conclusion) {
    if (model.action === '推荐') {
      message = mutual.join('、') + '互相推荐了。试着改变推荐的方向，同时让每个人仍有推荐对象。'
    } else {
      const detail = model.action === '读过'
        ? '三人都读过' + common.map(book => '《' + book + '》').join('、') + '。'
        : common.join('、') + '三个人都值班。'
      message = detail + '试着让每列至少留一个空格，同时保住每一行要求的勾数。'
    }
  }
  return {rows, columns, premise, conclusion, solved, message}
}

function Countermodel() {
  const [index, select] = useState(0)
  const [boards, setBoards] = useState(() => models.map(m => m.initial))
  const model = models[index]
  const cells = boards[index]
  const results = models.map((m, i) => inspectModel(m, boards[i]))
  const result = results[index]
  const change = (next: number[]) => setBoards(old => old.map((v, i) => i === index ? next : v))
  const recommend = model.action === '推荐'
  const books = model.action === '读过'
  const goal = result.solved ? '反例成立' : result.premise ? '结论仍为真' : '先让前提为真'

  return <div className="reason-lab">
    <div className="reason-head"><h3>构造一个反例</h3><Restart reset={() => change(model.initial)}/></div>
    <ScenarioPicker titles={models.map(m => m.title)} current={index} select={select} solved={results.map(r => r.solved)}/>
    <p>逐行勾选，试着让<strong>前提为真、结论为假</strong>。再按一次可以取消。</p>
    <div className="reason-claims">
      <div><strong data-true={result.premise}>前提 · {result.premise ? '真' : '假'}</strong>{model.premise}</div>
      <div><strong data-true={result.conclusion}>结论 · {result.conclusion ? '真' : '假'}</strong>{model.conclusion}</div>
    </div>
    <table className="reason-matrix" aria-label={model.title + '关系表，行是人，列是' + model.corner}>
      <thead><tr><th scope="col">{model.corner}</th>
        {model.columns.map(name => <th scope="col" key={name}>{name}</th>)}
      </tr></thead>
      <tbody>{people.map((name, i) => <tr key={name}>
        <th scope="row">{name}<small>{result.rows[i]} {books ? '本' : recommend ? '人' : '天'}</small></th>
        {model.columns.map((col, j) => {
          const key = 3 * i + j
          const active = cells.includes(key)
          const label = books ? name + '读过《' + col + '》' : recommend ? name + '推荐' + col : name + '在' + col + '值班'
          return <td key={col}>
            {recommend && i === j ? <span className="reason-self">本人</span> :
              <button type="button" aria-label={label} aria-pressed={active}
                onClick={() => change(active ? cells.filter(k => k !== key) : [...cells, key])}>
                {active ? <Check aria-hidden="true" size={22} strokeWidth={3}/> : <span aria-hidden="true">＋</span>}
              </button>}
          </td>
        })}
      </tr>)}</tbody>
      <tfoot><tr><th scope="row">{recommend ? '获荐' : '人数'}</th>
        {result.columns.map((n, j) => <td key={j}>{n} {recommend ? '次' : '人'}</td>)}
      </tr></tfoot>
    </table>
    <div className="reason-answer" role="status" aria-atomic="true" data-success={result.solved}>
      <strong>{goal}</strong>。{result.message}
    </div>
  </div>
}

type Survey = {
  title: string
  proposal: string
  groups: [string, string]
  population: [number, number]
  rates: [number, number]
  initial: number
  challenge: string
  goal: 'match' | 'reverse' | 'missing'
}

const surveys: Survey[] = [
  {
    title: '晚间开放', proposal: '校图书馆延长开放到晚上九点',
    groups: ['走读生', '住校生'], population: [800, 200], rates: [30, 90], initial: 50,
    challenge: '调配名额，让直接合并和按总体加权的支持率相等。', goal: 'match',
  },
  {
    title: '场馆照明', proposal: '体育场延长夜间照明时间',
    groups: ['近邻', '远邻'], population: [300, 700], rates: [20, 80], initial: 30,
    challenge: '让直接合并的支持率低于一半，加权估计却超过一半。', goal: 'reverse',
  },
  {
    title: '阅读角', proposal: '在高一、高二共用的走廊增设阅读角',
    groups: ['高一', '高二'], population: [600, 400], rates: [60, 60], initial: 20,
    challenge: '改变两组人数，再让其中一组没人入样。还能用本次问卷估计两组的总体支持率吗？', goal: 'missing',
  },
]

// Each group has a fixed simulated rate. With ten-person steps the counts are exact.
// A group with no observations has no estimate, even if its rate is known to the simulator.
function inspectSurvey(survey: Survey, first: number) {
  const {groups, population, rates, goal} = survey
  const draws = [first, 100 - first]
  const yes = draws.map((n, i) => n * rates[i] / 100)
  const shares = population.map(n => n * 100 / (population[0] + population[1]))
  const raw = yes[0] + yes[1] // The denominator is exactly 100 people.
  const absent = draws.indexOf(0)
  const weighted = absent >= 0 ? null : (shares[0] * rates[0] + shares[1] * rates[1]) / 100
  const solved = weighted === null ? goal === 'missing'
    : goal === 'match' ? raw === weighted : goal === 'reverse' && raw < 50 && weighted > 50
  let message: string
  if (weighted === null) {
    message = groups[absent] + '在总体里占 ' + shares[absent] + '%，本次却一人也没抽到。不能把缺失的支持率填成零，也不能照搬另一组的比例。'
  } else if (goal === 'missing') {
    message = '这一次两组的支持率恰好相同，分配比例改变也不会改变合并结果。试着把滑块拉到一端，看看少了一组会怎样。'
  } else if (raw === weighted) {
    message = '两组在样本和总体中的份额一致，直接合并就给了各组相应的权重。'
      + (goal === 'reverse' ? '试着多抽一些支持率较低的' + groups[0] + '。' : '')
  } else {
    const extra = first > shares[0] ? 0 : 1
    message = groups[extra] + '在样本中占 ' + draws[extra] + '%，高于总体中的 ' + shares[extra] + '%。'
      + '这组的支持率较' + (raw > weighted ? '高，拉高' : '低，拉低') + '了直接合并的结果。'
    if (goal === 'match') message += '试着减少这一组的名额。'
    if (goal === 'reverse' && !solved) message += raw === 50 ? '现在刚好一半，还要再低一点。' : '再给近邻多分一些名额。'
    if (solved) message += '用哪种算法，会改变你对是否过半的判断。'
  }
  return {draws, yes, shares, raw, weighted, solved, message}
}

function SupportBar({label, value}: {label: string, value: number | null}) {
  return <div className="reason-bar">
    <span>{label}</span>
    <span className="reason-meter" aria-hidden="true" data-unknown={value === null}>
      {value !== null && <span style={{width: value + '%'}}/>}
    </span>
    <strong>{value === null ? '缺数据' : value + '%'}</strong>
  </div>
}

function SurveyWeights() {
  const slider = useId()
  const [index, select] = useState(0)
  const [samples, setSamples] = useState(() => surveys.map(s => s.initial))
  const survey = surveys[index]
  const {groups, population, rates} = survey
  const results = surveys.map((s, i) => inspectSurvey(s, samples[i]))
  const {draws, yes, shares, raw, weighted, solved, message} = results[index]
  const adjust = (value: number) => setSamples(old => old.map((n, i) =>
    i === index ? Math.min(100, Math.max(0, value)) : n))
  const allocations = groups.map((name, i) => name + ' ' + draws[i] + ' 人').join('，')
  return <div className="reason-lab">
    <div className="reason-head"><h3>分配 100 份问卷</h3><Restart reset={() => adjust(survey.initial)}/></div>
    <ScenarioPicker titles={surveys.map(s => s.title)} current={index} select={select} solved={results.map(r => r.solved)}/>
    <p><strong>谁支持{survey.proposal}？</strong>{survey.challenge}</p>
    <p className="reason-note">模拟问卷按组随机抽取，全部收回。为看清名额分配的影响，组内支持率预设不变。</p>
    <div className="reason-allocation">
      <label htmlFor={slider}>{allocations}</label>
      <div className="reason-slider">
        <button type="button" aria-label={'减少 10 名' + groups[0]} aria-disabled={draws[0] === 0}
          onClick={() => adjust(draws[0] - 10)}><Minus aria-hidden="true" size={19}/></button>
        <input id={slider} type="range" min={0} max={100} step={10} value={draws[0]}
          aria-label={'抽取的' + groups[0] + '人数'} aria-valuetext={allocations}
          onChange={event => adjust(event.currentTarget.valueAsNumber)}/>
        <button type="button" aria-label={'增加 10 名' + groups[0]} aria-disabled={draws[0] === 100}
          onClick={() => adjust(draws[0] + 10)}><Plus aria-hidden="true" size={19}/></button>
      </div>
    </div>
    <table className="reason-survey" aria-label="本次模拟调查">
      <thead><tr><th scope="col">分组</th><th scope="col">总人数</th><th scope="col">支持 / 抽到</th><th scope="col">支持率</th></tr></thead>
      <tbody>{groups.map((group, i) => <tr key={group}>
        <th scope="row">{group}</th><td>{population[i]}</td>
        <td>{draws[i] ? yes[i] + ' / ' + draws[i] : '未抽到'}</td>
        <td>{draws[i] ? rates[i] + '%' : '未知'}</td>
      </tr>)}</tbody>
    </table>
    <div className="reason-bars">
      <SupportBar label="直接合并" value={raw}/>
      <SupportBar label="总体加权" value={weighted}/>
    </div>
    <div className="reason-note">竖线表示 50%。{weighted !== null &&
      <>加权估计为 {shares[0]}% × {rates[0]}% ＋ {shares[1]}% × {rates[1]}% ＝ {weighted}%。</>}
    </div>
    <div className="reason-answer" role="status" aria-atomic="true" data-success={solved}>
      <strong>{solved ? '目标达成。' : ''}直接合并 {raw}%，{weighted === null ? '无法加权' : '加权估计 ' + weighted + '%'}。</strong>
      {message}
    </div>
    <p className="reason-note">加权能调整两组的份额。若组内只访问了支持者，这一步也无法消除偏差。</p>
  </div>
}

export const activities: Record<string, ComponentType> = {
  'philosophy-model': Countermodel,
  'society-weights': SurveyWeights,
}
