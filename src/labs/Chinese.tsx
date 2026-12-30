import {useEffect, useId, useRef, useState, type ComponentType, type ReactNode} from 'react'
import {ArrowRight, Check, CircleCheck, Lightbulb, RotateCcw} from 'lucide-react'
import './chinese.css'

type RoundProps = {index: number, miss: () => void, finish: () => void}

// 错题只在这一组练习里保留。作答不会替代课末自测，也不写入学习进度。
function PracticeSet({name, count, Round}: {name: string, count: number, Round: ComponentType<RoundProps>}) {
  const all = () => Array.from({length: count}, (_, i) => i)
  const [order, setOrder] = useState(all)
  const [step, setStep] = useState(0)
  const [run, setRun] = useState(0)
  const [revisiting, setRevisiting] = useState(false)
  const [review, setReview] = useState<number[]>([])
  const [solved, setSolved] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const progressId = useId()
  const proceed = useRef<HTMLButtonElement>(null)
  const index = order[step]
  const last = step === order.length - 1
  const completed = step + Number(solved)

  useEffect(() => {
    if (solved) proceed.current?.focus()
    else if (step || run) heading.current?.focus()
  }, [step, run, solved])

  function restart(items?: number[]) {
    setOrder(items ?? all())
    setRevisiting(!!items)
    setStep(0)
    setRun(run + 1)
    setReview([])
    setSolved(false)
  }

  return <div className="cn-lab">
    <div className="cn-heading">
      <h3 ref={heading} tabIndex={-1} aria-describedby={progressId}>{name}</h3>
      <span id={progressId}>{revisiting ? '重练 ' : ''}第 {step + 1} / {order.length} 题</span>
    </div>
    <div className="cn-track" aria-hidden="true">
      {order.map((id, i) => <i key={id} className={i < completed ? 'cn-complete' : i === step ? 'cn-current' : ''}/>)}
    </div>
    <Round key={run + '-' + step} index={index} finish={() => setSolved(true)}
      miss={() => setReview(old => old.includes(index) ? old : [...old, index])}/>
    {solved && <div className="cn-footer">
      {last ? <>
        <strong>本组 {order.length} 题已完成</strong>
        {!!review.length && <button type="button" className="cn-action" ref={proceed} onClick={() => restart(review)}>
          重练错题（{review.length}）
        </button>}
        <button type="button" ref={review.length ? undefined : proceed} className={review.length ? 'cn-other' : 'cn-action'}
          onClick={() => restart()}><RotateCcw size={16} aria-hidden="true"/>从头再练</button>
      </> : <button type="button" ref={proceed} className="cn-action" onClick={() => {
        setStep(step + 1)
        setSolved(false)
      }}>下一题<ArrowRight size={17} aria-hidden="true"/></button>}
    </div>}
  </div>
}

function Note({success, children}: {success?: boolean, children: ReactNode}) {
  const Icon = success ? CircleCheck : Lightbulb
  return <div className={'cn-note' + (success ? ' cn-good' : '')} role="status" aria-atomic="true">
    <Icon size={18} aria-hidden="true"/><div>{children}</div>
  </div>
}

// 题卡的首字是要拼的字。用一份带调拼音同时生成字母、调号位置和答案。
const symbols = [
  {name: '第一声', marks: 'āōēīūǖ', line: 'M5 12H35', shape: '平平的一横'},
  {name: '第二声', marks: 'áóéíúǘ', line: 'M8 21L32 5', shape: '从左下往右上扬'},
  {name: '第三声', marks: 'ǎǒěǐǔǚ', line: 'M5 6L20 21L35 6', shape: '先往下，再往上'},
  {name: '第四声', marks: 'àòèìùǜ', line: 'M8 5L32 21', shape: '从左上往右下落'},
]
const vowels = 'aoeiuü'
const syllables = [
  ['花朵', 'huā', 'ua 里有 a，调号就写在 a 上。'],
  ['果树', 'guǒ', 'uo 里没有 a，调号写在 o 上。'],
  ['雪人', 'xuě', 'ue 里没有 a 和 o，调号写在 e 上。'],
  ['球拍', 'qiú', 'iu 连在一起，调号写在后面的 u 上。'],
  ['会面', 'huì', 'ui 连在一起，调号写在后面的 i 上。写调号时，去掉 i 的小圆点。'],
  ['笔尖', 'bǐ', '给 i 写调号，先把 i 的小圆点去掉。'],
  ['绿叶', 'lǜ', '给 ü 写调号，两点要保留在调号下面。'],
  ['桥头', 'qiáo', 'iao 里有 a，先给 a 标调。'],
  ['飞鸟', 'fēi', 'ei 里调号写在 e 上。这里没有 ui 或 iu。'],
  ['柳树', 'liǔ', '再看一次 iu，排在后面的是 u。'],
]

function ToneRound({index, miss, finish}: RoundProps) {
  const [word, sound, rule] = syllables[index]
  const tone = symbols.find(item => [...sound].some(letter => item.marks.includes(letter)))!
  const target = [...sound].findIndex(letter => tone.marks.includes(letter))
  const letters = [...sound]
  letters[target] = vowels[tone.marks.indexOf(sound[target])]
  const [found, setFound] = useState(false)
  const [done, setDone] = useState(false)
  const [wrong, setWrong] = useState(-1)
  const [hint, setHint] = useState('')
  const firstMark = useRef<HTMLButtonElement>(null)
  const promptId = useId()

  useEffect(() => {
    if (found) firstMark.current?.focus()
  }, [found])

  function chooseLetter(i: number) {
    if (i === target) {
      setFound(true)
      setWrong(-1)
      setHint('')
    } else {
      miss()
      setWrong(i)
      setHint(vowels.includes(letters[i]) ? rule : letters[i] + ' 上不写调号。再找找 a、o、e、i、u、ü 里的字母。')
    }
  }

  function chooseTone(i: number) {
    if (symbols[i] === tone) {
      setWrong(-1)
      setDone(true)
      finish()
    } else {
      miss()
      setWrong(i)
      setHint('你点的是' + symbols[i].name + '。“' + word[0] + '”读' + tone.name + '，调号' + tone.shape + '。')
    }
  }

  return <>
    <div className="cn-word">
      <span className="cn-square" aria-hidden="true">{word[0]}</span>
      <div id={promptId}><strong>“{word}”的“{word[0]}”读{tone.name}。</strong>
        <p>{done ? '连起来读一读吧。' : found ? '再点一个调号，写到选好的字母上。' : '先点出要写调号的字母。'}</p>
      </div>
    </div>
    <div className="cn-spell">
      <div className="cn-letters" role="group" aria-label="选择标调字母" aria-describedby={promptId}>
        {letters.map((letter, i) => <button type="button" key={i} disabled={found}
          aria-label={'字母 ' + (done ? sound[i] : letter)} aria-pressed={found && i === target}
          className={!found && wrong === i ? 'cn-miss' : ''} onClick={() => chooseLetter(i)}>
          {done ? sound[i] : letter}
        </button>)}
      </div>
      <div className="cn-tones" role="group" aria-label="选择调号" aria-describedby={promptId}>
        {symbols.map((item, i) => <button key={item.name} type="button" ref={i === 0 ? firstMark : undefined}
          disabled={!found || done} aria-pressed={done && item === tone} aria-label={item.shape + '的调号'}
          className={found && wrong === i ? 'cn-miss' : ''} onClick={() => chooseTone(i)}>
          <svg viewBox="0 0 40 26" aria-hidden="true"><path d={item.line} fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>)}
      </div>
    </div>
    <Note success={done}>{done ? <><b>{word[0]}，{sound}。</b>{rule}</> : hint || (found
      ? <>找对了，写在 <b>{letters[target]}</b> 上。{tone.name}的调号是什么样？</>
      : '先找 a，再看 o、e。遇到 iu、ui，就看后一个。')}</Note>
  </>
}

function ToneLab() {
  return <PracticeSet name="给拼音戴上调号" count={syllables.length} Round={ToneRound}/>
}

type ReadingCase = {
  question: string
  // 只有能直接回答问题的两条材料没有排除理由。
  notes: [text: string, exclusion?: string][]
  claim: string
  supported: boolean
  redirect: string
  explain: string
}

const readings: ReadingCase[] = [
  {
    question: '周五在美术室借画笔，午休和放学后哪个时段的人数更多？',
    notes: [
      ['周五午休，有 18 人在美术室借了画笔。'],
      ['周五放学后，美术室借出了 26 支画笔。', '26 支是画笔数量，一个人可以借好几支。'],
      ['周四放学后，有 22 人来美术室借画笔。', '22 人是周四的记录，题目只问周五。'],
      ['周五放学后，来美术室借画笔的有 15 人。'],
    ],
    claim: '周五午休借画笔的比放学后多 3 人。',
    supported: true,
    redirect: '先看单位。两份记录都在数人，而且日期相同。试着把两个人数相减。',
    explain: '两条都记录周五在美术室借画笔的人数。18 减 15 等于 3，正好回答了问题。',
  },
  {
    question: '对照同一天的记录，小岚第一次发现钥匙不见时，是否已经上了公交车？',
    notes: [
      ['出门前，妈妈提醒小岚带好钥匙。', '提醒带钥匙没有交代何时发现钥匙不见了。'],
      ['小岚的乘车记录显示，她在早上 7 时 40 分上车。'],
      ['小岚说：“早上 7 时 45 分摸口袋时，我才发现钥匙不见了。”'],
      ['同桌昨天在车上捡到一串钥匙。', '同桌捡到的钥匙属于谁还不清楚，时间也对不上。'],
    ],
    claim: '小岚的钥匙一定是在公交车上丢的。',
    supported: false,
    redirect: '把“发现钥匙不见”和“钥匙丢了”分开想。她上车前检查过口袋吗？',
    explain: '上车在先，发现钥匙不见在后。她也可能上车前就丢了钥匙，只是当时没有察觉。还需要知道她最后一次拿到钥匙的时间和地点。',
  },
  {
    question: '给校刊选封面。只比较交回的选票，哪一班投给蓝色封面的比例更高？',
    notes: [
      ['二班班长喜欢蓝色封面。', '一个人的喜好无法代表全班交回的选票。'],
      ['一班交回 20 张选票，12 张选了蓝色。'],
      ['两个班共有 76 名同学。', '要用各班交回的选票作分母，不能用两个班的总人数。'],
      ['二班交回 30 张选票，15 张选了蓝色。'],
    ],
    claim: '二班投给蓝色的票数更多，蓝色在二班交回的选票中占比也更高。',
    supported: false,
    redirect: '先用各班蓝色票数除以各自交回的票数。票数多，比例也一定高吗？',
    explain: '一班是 12 ÷ 20，即 60%。二班是 15 ÷ 30，即 50%。二班的蓝色票数多，比例却低了 10 个百分点。',
  },
  {
    question: '班报要写“小禾在雨里帮同桌护住了画”。哪两处原文能分别说明她做了什么、画后来怎样？',
    notes: [
      ['雨刚落下，小禾就把同桌的画塞进自己的防水袋，扣紧了袋口。'],
      ['大家都说小禾平时很热心。', '这是大家对她的评价，没有写这次她具体做了什么。'],
      ['进教室后，同桌取出那幅画，纸面和四角都是干的。'],
      ['小禾自己的书包湿了一大片。', '书包湿了不能说明同桌那张画有没有淋湿。'],
    ],
    claim: '原文写到小禾用防水袋保护同桌的画，进教室后画仍是干的。',
    supported: true,
    redirect: '逐处对照这句话里的动作和结果。它有没有把一次经历说成一贯表现？',
    explain: '“塞进”“扣紧”写出保护的动作，“纸面和四角都是干的”写出结果。结论只谈眼前这一次，有直接依据。',
  },
]

function EvidenceRound({index, miss, finish}: RoundProps) {
  const item = readings[index]
  const [picked, setPicked] = useState<number[]>([])
  const [checked, setChecked] = useState(false)
  const [verdict, setVerdict] = useState<boolean>()
  const [full, setFull] = useState(false)
  const firstChoice = useRef<HTMLButtonElement>(null)
  const toRevise = useRef<HTMLButtonElement>(null)
  const questionId = useId()
  const claimId = useId()
  const incorrect = picked.find(i => item.notes[i][1])
  const matched = checked && picked.length === 2 && incorrect === undefined
  const done = verdict === item.supported

  useEffect(() => {
    if (matched) firstChoice.current?.focus()
    else if (checked) toRevise.current?.focus()
  }, [matched, checked])

  function pick(i: number) {
    if (picked.length === 2 && !picked.includes(i)) {
      setFull(true)
      return
    }
    setFull(false)
    setChecked(false)
    setPicked(picked.includes(i) ? picked.filter(n => n !== i) : [...picked, i])
  }

  function checkPair() {
    if (incorrect !== undefined) miss()
    setFull(false)
    setChecked(true)
  }

  function judge(value: boolean) {
    setVerdict(value)
    if (value === item.supported) finish()
    else miss()
  }

  return <>
    <p id={questionId} className="cn-question">{item.question}</p>
    <div className="cn-clues" role="group" aria-label="选出两条直接证据，再点一次可取消" aria-describedby={questionId}>
      {item.notes.map(([line, reason], i) => {
        const selected = picked.includes(i)
        const examined = selected && checked
        return <button key={line} type="button" aria-pressed={selected} disabled={matched}
          ref={examined && i === incorrect ? toRevise : undefined}
          className={examined ? reason ? 'cn-miss' : 'cn-valid' : ''} onClick={() => pick(i)}>
          <span className="cn-box" aria-hidden="true">{selected && <Check size={15} strokeWidth={3}/>}</span>
          <span>{line}{examined && !matched && <small>{reason ? '再想想 · ' + reason : '可以保留这条。'}</small>}</span>
        </button>
      })}
    </div>
    {!matched ? <div className="cn-check">
      <span>已选 {picked.length} / 2 条</span>
      <button type="button" className="cn-action" disabled={picked.length !== 2} onClick={checkPair}>核对证据</button>
    </div> : <div className="cn-judgment">
      <strong>证据找对了。下面这句话有足够的依据吗？</strong>
      <p id={claimId}>“{item.claim}”</p>
      <div role="group" aria-label="判断这句话是否有足够依据">
        {[true, false].map(value => <button type="button" key={String(value)} ref={value ? firstChoice : undefined}
          disabled={done} aria-pressed={verdict === value} aria-describedby={claimId}
          className={verdict === value ? done ? 'cn-valid' : 'cn-miss' : ''}
          onClick={() => judge(value)}>{value ? '证据足够' : '依据不足'}</button>)}
      </div>
    </div>}
    <Note success={done}>
      {done ? <><b>{item.supported ? '证据足够。' : '依据不足。'}</b>{item.explain}</>
        : matched ? verdict === undefined ? '回看勾选的两条。结论里的每个判断都要能找到依据。' : item.redirect
        : full ? '已经选了两条。想换一条，先点一下要取消的材料。'
        : checked ? '看看标出的原因，把不合适的材料换掉，再核对。'
        : '点选两条能直接回答问题的材料。再点一次可以取消。'}
    </Note>
  </>
}

function EvidenceLab() {
  return <PracticeSet name="从原文里找证据" count={readings.length} Round={EvidenceRound}/>
}

export const activities: Record<string, ComponentType> = {
  'language-mark-tone': ToneLab,
  'language-evidence': EvidenceLab,
}
