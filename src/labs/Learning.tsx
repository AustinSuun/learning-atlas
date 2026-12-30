import {useEffect, useRef, useState, type ComponentType} from 'react'
import './learning.css'

// The two rounds share the initial predictions. Only the first answers count toward them.
const decks = [
  {title:'社团的柜号', items:['合唱社','摄影社','棋艺社','手工社'], values:['42','17','65','28']},
  {title:'展馆的门牌', items:['海洋馆','森林馆','星空馆','矿石馆'], values:['36','81','54','23']},
  {title:'步道的路标', items:['湖边','山顶','竹林','石桥'], values:['72','39','16','85']},
]
const blanks = ['', '', '', '']
const testOrder = [2, 0, 3, 1]
type Phase = 'predict' | 'recall' | 'check' | 'retry' | 'compare'
const titles: Record<Phase, string> = {
  predict:'看四张卡，预测自己能记住哪几张',
  recall:'数字已遮住，试着写回来',
  check:'对照预测和第一次回忆',
  retry:'再试一次，首答记录会保留',
  compare:'看看订正后有哪些变化',
}
function changeAt<T>(values:T[], index:number, value:T) {
  return values.map((old, i) => i === index ? value : old)
}

function Recall(){
  const [round, setRound] = useState(0)
  const [phase, setPhase] = useState<Phase>('predict')
  const [guess, setGuess] = useState<(boolean | null)[]>([null,null,null,null])
  const [first, setFirst] = useState(blanks)
  const [second, setSecond] = useState(blanks)
  const [example, setExample] = useState(false)
  const focus = useRef<HTMLHeadingElement>(null)
  const previous = useRef(phase)
  useEffect(() => {
    if (phase !== previous.current) focus.current?.focus()
    previous.current = phase
  }, [phase])

  const {title, items, values} = decks[round]
  const predicted = guess.filter(Boolean).length
  const remaining = guess.filter(x => x === null).length
  const right = values.map((n,i) => n === first[i])
  const actual = right.filter(Boolean).length
  const over = items.filter((_,i) => guess[i] && !right[i])
  const under = items.filter((_,i) => !guess[i] && right[i])
  const missed = items.filter((_,i) => !right[i])
  const corrected = items.filter((_,i) => !right[i] && second[i] === values[i])
  const lost = items.filter((_,i) => right[i] && second[i] !== values[i])
  const covered = phase === 'recall' || phase === 'retry'
  const compared = phase === 'compare'

  function startExample(){
    setExample(true)
    setGuess([true,true,false,true])
    setFirst([values[0], '', values[2], values[3]])
    setPhase('check')
  }

  function next(){
    setRound((round + 1) % decks.length)
    setGuess([null,null,null,null])
    setFirst(blanks)
    setSecond(blanks)
    setExample(false)
    setPhase('predict')
  }

  return <div className="learn-lab">
    <h3 tabIndex={-1} ref={focus}>{titles[phase]}</h3>
    {phase === 'predict' ? <>
      <p>记住{title}。每张都选一次，稍后换个顺序默写。</p>
      <div className="learn-deck">
        {items.map((name,i) =>
          <div className="learn-memory" key={name}>
            <div><span>{name}</span><strong>{values[i]}</strong></div>
            <div className="learn-options" role="group" aria-label={name + '的预测'}>
              {[true,false].map(v => <button type="button" key={String(v)} aria-pressed={guess[i] === v}
                onClick={() => setGuess(changeAt(guess,i,v))}>{v ? '能记住' : '会忘记'}</button>)}
            </div>
          </div>)}
      </div>
      <p className="learn-small" role="status">{remaining ? '还有 ' + remaining + ' 张待预测。' : '你预测能答对 ' + predicted + ' 张。准备好后就遮住数字。'}</p>
      <div className="learn-actions">
        <button type="button" className="btn primary" disabled={remaining > 0} onClick={() => setPhase('recall')}>遮住数字，开始回忆</button>
        <button type="button" className="plain-link" onClick={startExample}>看一份模拟记录</button>
      </div>
    </> : covered ? <>
      <p>{title}换了顺序。每格填两位数字，想不起来可以留空。核对时，空格按未答出记录。</p>
      <div className="learn-deck">
        {(phase === 'retry' ? [3,1,0,2] : testOrder).map(i =>
          <label className="learn-entry" key={items[i]}>
            <span>{items[i]}</span>
            <input type="text" inputMode="numeric" maxLength={2} autoComplete="off"
              value={phase === 'retry' ? second[i] : first[i]}
              onChange={e => {
                const digits = e.target.value.normalize('NFKC').replace(/[^0-9]/g,'')
                if (phase === 'retry') setSecond(changeAt(second,i,digits))
                else setFirst(changeAt(first,i,digits))
              }}/>
          </label>)}
      </div>
      <div className="learn-actions">
        <button type="button" className="btn primary" onClick={() => setPhase(phase === 'retry' ? 'compare' : 'check')}>
          {phase === 'retry' ? '核对第二次回答' : '核对第一次回答'}
        </button>
      </div>
    </> : <>
      <p className="learn-small">{example ? '模拟记录' : title} · 空白表示没有答出</p>
      <div className="learn-totals">
        <div>预计答对<strong>{predicted} 张</strong></div>
        <div>首答正确<strong>{actual} 张</strong></div>
        <div>{compared ? '再答正确' : '预测相符'}<strong>{compared
          ? values.filter((n,i) => n === second[i]).length
          : items.length - over.length - under.length} 张</strong></div>
      </div>
      <table className="learn-table" aria-label="逐张对照预测、作答和答案">
        <thead><tr><th scope="col">卡片</th><th scope="col">预测</th><th scope="col">首答</th>
          {compared && <th scope="col">再答</th>}<th scope="col">答案</th><th scope="col">预测核对</th></tr></thead>
        <tbody>{items.map((item,i) =>
          <tr key={item}>
            <th scope="row">{item}</th>
            <td>{guess[i] ? '能记' : '会忘'}</td><td>{first[i] || '空白'}</td>
            {compared && <td>{second[i] || '空白'}</td>}<td>{values[i]}</td>
            <td data-mark={guess[i] === right[i] ? 'same' : right[i] ? 'under' : 'over'}>
              {guess[i] === right[i] ? '相符' : right[i] ? '低估' : '高估'}
            </td>
          </tr>)}</tbody>
      </table>
      <div className="learn-note" role="status">
        {compared ? <>
          <strong>这次补对 {corrected.length} 张，原先答对、这次没答对 {lost.length} 张。</strong>
          首答仍记 {actual} 张。刚看过答案，再答可以检查订正，过一段时间还要单独试。
        </> : <>
          <strong>{predicted === actual
            ? over.length ? '总数猜准了，高估和低估正好抵消。' : '这次四张都判断对了。'
            : '总数' + (predicted > actual ? '高估' : '低估') + '了 ' + Math.abs(predicted - actual) + ' 张。'}</strong>
          {over.length > 0 && '先查' + over.join('、') + '，原以为能记住，遮住数字后却没答对。'}
          {under.length > 0 && under.join('、') + '答得比预计好，留到下次再确认。'}
          {!over.length && (missed.length
            ? '把' + missed.join('、') + '单独练一次，再把顺序打乱重试。'
            : '这次都答对了，隔一段时间再测才能检查保持。')}
        </>}
      </div>
      <div className="learn-actions">
        {!example && !compared && <button type="button" className="btn primary" onClick={() => setPhase('retry')}>再遮住，保留首答</button>}
        <button type="button" className="btn outline" onClick={next}>换一组卡片</button>
      </div>
    </>}
  </div>
}

const evidence = [
  {label:'答错或看提示才会', action:'补缺口', how:'合书试 1 分钟，查漏掉的条件 2 分钟，换题独立做 2 分钟。'},
  {label:'猜对，说不出理由', action:'核对理由', how:'先讲依据 2 分钟，核对 1 分钟，去掉选项再解释 2 分钟。'},
  {label:'隔天答对且能解释', action:'抽查', how:'换一个情境独立做 3 分钟，用 2 分钟核对适用条件。'},
]
const deadlines = ['明早用', '后天用', '下周用']
const followUp = ['明早使用前', '明晚', '下周使用前']
const topics = [
  {name:'地图方向', state:0, due:0},
  {name:'成语用法', state:1, due:1},
  {name:'分数比较', state:2, due:2},
]

function ReviewPlan(){
  const [work, setWork] = useState(topics)
  const [minutes, setMinutes] = useState(10)
  const index = (i:number) => '甲乙丙'[i]
  function edit(i:number, patch:Partial<typeof topics[number]>){
    setWork(changeAt(work, i, {...work[i], ...patch}))
  }

  // An explained answer repeated on another day only needs a spot check.
  // For the other items, check the earliest deadline first, then the weakest result.
  const tasks = work.map((row,i) => ({
    ...row,
    label:index(i) + ' · ' + (row.name.trim() || '任务' + index(i)),
  })).sort((a,b) =>
    Number(a.state === 2) - Number(b.state === 2) || a.due - b.due || a.state - b.state)
  const now = tasks.slice(0, minutes / 5)
  const later = tasks.slice(now.length)
  const urgent = later.filter(t => t.due === 0 && t.state !== 2)
  return <div className="learn-lab">
    <h3>今晚的时间先给哪几题？</h3>
    <p>把三项换成自己的任务，选上一次的表现和使用日期。每项先留 5 分钟试排。</p>
    <div className="learn-editor">
      <div className="learn-fields learn-fields-head" aria-hidden="true">
        <span>任务</span><span>上次怎么答的</span><span>何时用</span>
      </div>
      {work.map((row,i) => <div className="learn-fields" key={i}>
        <label>
          <strong>{index(i)}</strong>
          <input type="text" maxLength={12} value={row.name} placeholder="任务名称" autoComplete="off"
            aria-label={'任务' + index(i) + '名称'} onChange={e => edit(i,{name:e.target.value})}/>
        </label>
        <select value={row.state} aria-label={index(i) + '上次怎么答的'} onChange={e => edit(i,{state:Number(e.target.value)})}>
          {evidence.map((item,n) => <option value={n} key={item.label}>{item.label}</option>)}
        </select>
        <select value={row.due} aria-label={index(i) + '何时使用'} onChange={e => edit(i,{due:Number(e.target.value)})}>
          {deadlines.map((item,n) => <option value={n} key={item}>{item}</option>)}
        </select>
      </div>)}
    </div>
    <div className="learn-minutes">
      <strong>今晚能用多久</strong>
      <div className="learn-options" role="group" aria-label="今晚可用时间">
        {[0,5,10,15].map(n => <button key={n} type="button" aria-pressed={n === minutes} onClick={() => setMinutes(n)}>{n} 分钟</button>)}
      </div>
    </div>
    <p className="learn-small">已能隔天独立解释的，放到后面抽查。其余先排要早用的，同一天先补答错或靠提示的。</p>
    <div role="status" aria-atomic="true">
      {minutes === 0 ? <p>今晚没有空档。下一次先做一道小题，按结果补缺，不用把任务全都加倍。</p> : <div className="learn-agenda">
        {now.map((t,i) =>
          <div key={t.label}>
            <span>{i * 5}–{(i + 1) * 5} 分钟</span>
            <div><strong>{t.label}　{evidence[t.state].action}</strong><br/>{evidence[t.state].how}</div>
          </div>)}
      </div>}
      {urgent.length > 0 && <p className="learn-caution">
        <strong>明早前还有缺口。</strong>{urgent.map(t => t.label).join('、')} 还没排进来。{minutes ? '试着缩小每项范围，或另找一段使用前的空档。' : '先确认明早使用前能否留出时间。'}
      </p>}
      <div className="learn-note">
        <strong>下一次先遮住答案</strong>
        {tasks.map(t => <div key={t.label}>{t.label} · {followUp[t.due]}
          {now.includes(t) ? '再试一道新题' : t.state === 2 ? '抽查一次' : '先' + evidence[t.state].action + '，再独立试'}。</div>)}
      </div>
    </div>
    <p className="learn-small">只在本页试排，不会设置提醒。试完记下第一遍能做多少，再按实际进展改时间。</p>
  </div>
}

const week = ['周一','周二','周三','周四','周五','周六','周日']
const reference = [0,2,4,6]
const packed = [0,1,2,3]

function Spacing(){
  const [dates, setDates] = useState(packed)
  const gaps = dates.slice(1).map((day,i) => day - dates[i])
  const span = dates.at(-1)!
  const sameCount = dates.length === reference.length
  const sameDates = sameCount && dates.every((day,i) => day === reference[i])
  const solved = sameCount && span === 6 && !sameDates
  function toggle(day:number){
    setDates(dates.includes(day) ? dates.filter(n => n !== day) : [...dates,day].sort((a,b) => a-b))
  }
  return <div className="learn-lab">
    <h3>同样复习三次，日期怎么换？</h3>
    <p>周一初学。试着调整乙的复习日，让两份安排都跨 6 天、复习 3 次，至少有一段间隔不同。</p>
    <div className="learn-calendar" role="group" aria-label="选择乙的复习日，再点一次可取消">
      <span aria-hidden="true"/>
      {week.map(day => <span key={day}>{day}</span>)}
      <strong>甲</strong>
      {week.map((day,i) => <span className="learn-reference" key={day}>{i === 0 ? '初学' : reference.includes(i) ? '复习' : '·'}</span>)}
      <strong>乙</strong><span className="learn-start">初学</span>
      {week.slice(1).map((day,i) =>
        <button type="button" key={day} aria-label={day + '复习'} aria-pressed={dates.includes(i+1)} onClick={() => toggle(i+1)}>
          {dates.includes(i+1) ? '复习' : '＋'}
        </button>)}
    </div>
    <p className="learn-small">点乙这一行选日期，再点取消。周一到周二相隔 1 天。</p>
    <div className="learn-spans" aria-hidden="true">
      <div><strong>甲</strong>{[2,2,2].map((n,i) => <span key={i} style={{width: n / 6 * 100 + '%'}}>{n} 天</span>)}</div>
      <div><strong>乙</strong>{gaps.map((n,i) => <span key={i} style={{width: n / 6 * 100 + '%'}}>{n} 天</span>)}</div>
    </div>
    <div className="learn-note" data-solved={solved} role="status" aria-atomic="true">
      <strong>乙复习 {gaps.length} 次，{span ? '首尾相隔 ' + span + ' 天' : '只有初学'}。</strong>
      {gaps.length > 0 && '相邻间隔为 ' + gaps.join('、') + ' 天。'}
      <div>{!sameCount
        ? '先让复习次数相同。' + (gaps.length < 3 ? '还可以加 ' + (3 - gaps.length) + ' 次。' : '请少选 ' + (gaps.length - 3) + ' 次。')
        : span !== 6 ? '次数相同了。把较早的一次移到周日，再看总跨度。'
        : sameDates ? '两张表完全一样。保留周日，挪动中间的一次试试。'
        : '做到了。甲每隔 2 天复习，乙用了不同的间隔，次数和总跨度都没变。'}</div>
    </div>
    <p className="learn-small">{solved ? '要比较效果，还要固定材料难度、每次用时和最后测验日期。' : '甲每隔 2 天复习一次。'}日期只作示例，实际安排要看何时使用和独立作答的表现。</p>
  </div>
}

export const activities: Record<string,ComponentType> = {
  'psychology-confidence': Recall,
  'psychology-balance': Recall,
  'education-first': Recall,
  'education-sort': ReviewPlan,
  'education-recover': ReviewPlan,
  'education-budget': ReviewPlan,
  'education-space': Spacing,
  'psychology-interval': Spacing,
}
