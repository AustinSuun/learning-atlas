import { useState, type ComponentType, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, Minus, Plus, RotateCw, Shuffle, Undo2 } from 'lucide-react'
import './juniorNumbers.css'

type Sample = { index: number }
const range = (length: number) => Array.from({ length }, (_, i) => i)
const colors = ['#3572cf', '#dc7242', '#188871', '#8660cc']

function Workshop({ title, count, Task }: { title: string, count: number, Task: ComponentType<Sample> }) {
  const [index, setIndex] = useState(0)
  return <div className="jn-tools">
    <div className="jn-heading">
      <strong>{title}</strong>
      <button type="button" onClick={() => setIndex((index + 1) % count)}><Shuffle size={16} aria-hidden />换一组</button>
    </div>
    <Task key={index} index={index} />
  </div>
}

function Note({ done, children }: { done: boolean, children: ReactNode }) {
  return <p className="jn-note" role="status" aria-atomic="true" data-done={done}>
    {done && <CheckCircle2 size={17} style={{ flexShrink: 0 }} aria-hidden />}<span>{children}</span>
  </p>
}

function Desk({ index }: Sample) {
  const total = [4, 2, 3, 1][index]
  const [left, setLeft] = useState(total)
  const [card, setCard] = useState(total)
  const [picked, setPicked] = useState(false)
  const done = !left && !card
  const move = (n: number) => {
    setLeft(left + n)
    setPicked(false)
  }
  return <>
    <p>把彩笔收进笔袋。每收一支，给桌上剩下的彩笔换张数字卡。</p>
    <div className="jn-trays">
      {['桌上', '笔袋里'].map((place, side) => {
        const n = side ? total - left : left
        return <button key={place} type="button" disabled={!n} onClick={() => move(side ? 1 : -1)}
          aria-label={side ? '放回一支' : '收一支'} aria-description={place + '有' + n + '支'}>
          <span>{place}</span>
          <svg aria-hidden viewBox="0 0 140 102">
            <rect x="4" y="6" width="132" height="90" rx="12" stroke={side ? '#73b8a3' : '#d9ac6b'} strokeWidth="2" fill={side ? '#bfe8d8' : '#ffdfaa'} />
            {side && <path d="M8 17H132" stroke="#3b8c76" strokeWidth="4" strokeDasharray="2 6" />}
            {range(n).map(i => {
              const ink = colors[side ? total - 1 - i : i]
              return <g key={i} transform={'translate(' + (70 + 27 * (i - (n - 1) / 2)) + ' 22)'}>
                <path d="M-8 17L0 0 8 17V61H-8Z" fill="#fff0d2" stroke="#82633d" />
                <path d="M-4 8L0 0 4 8Z" fill={ink} />
                <rect x="-8" y="16" width="16" height="48" rx="3" fill={ink} />
                <path d="M-3 20V51M-6 56H6" stroke="#ffffffab" strokeWidth="3" />
              </g>
            })}
          </svg>
          {n ? (side ? '放回一支' : '收一支') : '空了'}
        </button>
      })}
    </div>
    <div className="jn-row">桌上的数字卡 <strong>{card}</strong></div>
    <div className="jn-keyboard">
      {range(5).map(n => <button type="button" key={n} aria-pressed={card === n} onClick={() => {
        setCard(n)
        setPicked(true)
      }}>{n}</button>)}
    </div>
    <Note done={done}>{done ? '桌上一支也没有，用 0 来记。把一支放回去，看看卡片要怎么换。'
      : card === left ? (left === total ? '卡和桌上的支数一样了。点桌面收一支。' : '数对了。再收一支，桌上就会少一支。')
      : !picked ? '桌上的彩笔变了。看看左边，点一张新卡。'
      : !left ? '左边已经空了。哪张卡表示一支也没有？'
      : card === total - left ? '你数的是笔袋里装的彩笔。再从左到右数一遍桌上的。'
      : '卡上的数比桌上的支数' + (card > left ? '大' : '小') + '。一支数一次，最后数到几？'}</Note>
  </>
}

function Digits() {
  return <Workshop title="收好彩笔" count={4} Task={Desk} />
}

function Bird() {
  return <>
    <path d="M-14 -1L-25 -9 -22 3 -11 8" fill="#2b74b9" />
    <ellipse rx="17" ry="12" fill="#3884cc" />
    <circle cx="9" cy="-9" r="11" fill="#4c9ce3" />
    <path d="M-16 -1Q-7 -7 2 -2Q-1 11 -16 -1" fill="#9cdcff" />
    <circle cx="13" cy="-12" r="2.4" fill="#173653" />
    <path d="M19 -11L28 -7 19 -4Z" fill="#dc7925" />
  </>
}

function Nest() {
  return <>
    <ellipse cy="3" rx="25" ry="6" fill="#86552c" />
    <path d="M-25 3Q0 12 25 3Q22 21 0 21Q-22 21 -25 3" fill="#d08b39" stroke="#a2682d" />
    <path d="M-20 8L-6 14M-10 10L2 16M2 16L18 10" stroke="#fff0a1" strokeWidth="2.5" />
  </>
}

function BirdPairs({ index }: Sample) {
  const [birds, nests] = [[5, 3], [3, 4], [4, 4], [4, 2]][index]
  const [pairs, setPairs] = useState(0)
  const [turn, setTurn] = useState(0)
  const signs = ['？', '＞', '＝', '＜']
  const target = birds > nests ? 1 : birds === nests ? 2 : 3
  const matched = pairs === Math.min(birds, nests)
  const done = matched && turn === target
  const rest = birds === nests ? '每只鸟都有一个巢，一个空巢也没剩。'
    : birds > nests ? '还剩 ' + (birds - nests) + ' 只鸟，鸟多。' : '还剩 ' + (nests - birds) + ' 个空巢，巢多。'
  const label = birds + ' 只鸟，' + nests + ' 个巢，已有 ' + pairs + ' 只鸟回巢'
  return <>
    <p>一只鸟住一个巢。能配成几对？配完再转动中间的符号。</p>
    <svg className="jn-stage" viewBox="0 0 320 250" role="img" aria-label={label}>
      <path d="M240 243Q272 170 270 8" fill="none" stroke="#955e35" strokeWidth="12" />
      {range(nests).map(i => <g key={i} transform={'translate(222 ' + (29 + i * 48) + ')'}>
        <path d="M-31 19Q19 25 50 0" fill="none" stroke="#b78047" strokeWidth="7" />
        <path d="M35 8Q75 -16 65 6Q53 19 35 8Z" fill="#49a77f" />
        <Nest />
      </g>)}
      {range(birds).map(i => <g key={i} transform={'translate(70 ' + (29 + i * 48) + ')'}>
        {i < pairs && <>
          <path d="M24 0H115" fill="none" stroke="#608e9b" strokeDasharray="3 6" strokeWidth="2" />
          <g opacity=".18"><Bird /></g>
          <path d="M-5 0L0 6 11 -7" fill="none" stroke="#16654c" strokeWidth="4" />
        </>}
        <g className="jn-moving" style={{ transform: i < pairs ? 'translate(152px,-5px)' : 'translate(0,0)' }}><Bird /></g>
      </g>)}
    </svg>
    <div className="jn-row">
      <button type="button" className="jn-main" onClick={() => setPairs(pairs + 1)} disabled={matched}>飞回一只</button>
      <button type="button" onClick={() => setPairs(pairs - 1)} disabled={!pairs}>撤一对</button>
    </div>
    <div className="jn-equation"><span className="jn-side"><small>小鸟</small>{birds}</span>
      <button type="button" aria-label={'转符号，当前' + signs[turn]} onClick={() => setTurn(turn % 3 + 1)}>
        {signs[turn]}<RotateCw size={16} aria-hidden />
      </button><span className="jn-side"><small>鸟巢</small>{nests}</span>
    </div>
    <Note done={done}>{!matched ? '已配 ' + pairs + ' 对。还有鸟，也有空巢，试着再配一对。'
      : done ? rest + '所以 ' + birds + signs[turn] + nests + '。'
      : rest + (birds === nests ? '两边一样多，用两条一样长的横线。' : '让符号的大口朝多的那边。')}</Note>
  </>
}

function Compare() {
  return <Workshop title="小鸟回巢" count={4} Task={BirdPairs} />
}

function SharedBeads({ index }: Sample) {
  const [total, target] = [[10, 4], [9, 7], [8, 3], [10, 5]][index]
  const [left, setLeft] = useState(0)
  const [guess, setGuess] = useState(0)
  const [shown, setShown] = useState(false)
  const right = total - left
  const done = left === target && shown && guess === right
  const move = (inc: number) => {
    setLeft(left + inc)
    setShown(false)
  }
  const curtain = 34 + left * 26
  return <>
    <p>一共 {total} 颗。往左拨 {target} 颗，猜猜布后藏着几颗。</p>
    <svg className="jn-stage" viewBox="0 0 320 125" role="img" aria-label={'左边有 ' + left + ' 颗。' + (shown ? '右边有 ' + right + ' 颗。' : '右边盖着布。')}>
      <path d="M6 63H314" stroke="#736347" strokeWidth="5" />
      <path d="M8 45V82M312 45V82" stroke="#a87536" strokeWidth="8" />
      {range(total).map(i => <g key={i} className="jn-moving"
        style={{ transform: 'translate(' + (i < left ? 23 + 26 * i : 297 - (total - 1 - i) * 26) + 'px,63px)' }}>
        <ellipse rx="12" ry="18" fill={i < left ? '#207fc1' : '#dd7133'} />
        <path d="M-6 -5Q-5 -11 0 -12" fill="none" stroke="#ffffff9c" strokeWidth="4" />
      </g>)}
      {!shown && right > 0 && <g>
        <rect x={curtain} y="17" width={316 - curtain} height="91" rx="9" fill="#5c639f" />
        {range(Math.floor((308 - curtain) / 18)).map(i => <path key={i} d={'M' + (curtain + 12 + i * 18) + ' 25v75'} stroke="#707ab8" strokeWidth="7" />)}
        <text x={(curtain + 316) / 2} y="75" textAnchor="middle" fontSize="32" fontWeight="700" fill="#fff">?</text>
      </g>}
    </svg>
    <div className="jn-row">
      <button type="button" onClick={() => move(1)} disabled={!right}><ArrowLeft size={17} aria-hidden />拨一颗</button>
      <button type="button" onClick={() => move(-1)} disabled={!left}>还一颗<ArrowRight size={17} aria-hidden /></button>
    </div>
    <div className="jn-equation">{total} ＝ <span className="jn-mint">{left}</span> ＋ <span className="jn-warm">{shown ? right : '？'}</span></div>
    <div className="jn-step">我猜
      <button type="button" aria-label="少猜一颗" disabled={guess === 0} onClick={() => setGuess(guess - 1)}><Minus size={19} aria-hidden /></button>
      <b>{guess}</b>
      <button type="button" aria-label="多猜一颗" disabled={guess === total} onClick={() => setGuess(guess + 1)}><Plus size={19} aria-hidden /></button>颗
    </div>
    <div className="jn-row"><button className="jn-main" type="button" onClick={() => setShown(!shown)}>{shown ? '盖上再试' : '掀开数一数'}</button></div>
    <Note done={done}>{left !== target ? '左边有 ' + left + ' 颗，' + (left < target ? '再往左拨 ' + (target - left) : '往右还 ' + (left - target)) + ' 颗。总数不变。'
      : done ? '左边 ' + left + ' 颗加上右边 ' + right + ' 颗，正好是原来的 ' + total + ' 颗。'
      : !shown ? '从 ' + left + ' 接着数到 ' + total + '，还要数几次？用加减号填好猜的数，再掀开布。'
      : '按你猜的数，合起来有 ' + (left + guess) + ' 颗，' + (guess > right ? '太多了' : '还不够') + '。数数右边，再改一改。'}</Note>
  </>
}

function Split() {
  return <Workshop title="藏起来的珠子" count={4} Task={SharedBeads} />
}

function Towers({ index }: Sample) {
  const towers = [[8, 5], [5, 9], [6, 4], [6, 7]][index]
  const [covered, setCovered] = useState(false)
  const [extra, setExtra] = useState(0)
  const small = Math.min(...towers)
  const large = Math.max(...towers)
  const gap = large - small
  const done = covered && extra === gap
  const tallSide = towers[0] > towers[1] ? '左' : '右'
  const shortSide = tallSide === '左' ? '右' : '左'
  return <>
    <p>原来左边 {towers[0]} 块，右边 {towers[1]} 块。盖住能配对的积木，用条纹块补到一样高。</p>
    <svg className="jn-stage" viewBox="0 0 320 246" role="img"
      aria-label={(covered ? '每边已盖住 ' + small + ' 块。' : '') + tallSide + '边有 ' + large + ' 块，' + shortSide + '边有 ' + small + ' 块，另补了 ' + extra + ' 块。'}>
      {range(11).map(i => <path key={i} d={'M22 ' + (220 - i * 20) + 'h276'} stroke="#c6d9ec" strokeWidth="1.5" strokeDasharray="4 4" />)}
      {towers.map((n, side) => <g key={side} transform={'translate(' + (side ? 191 : 49) + ' 0)'}>
        {range(n + (n === small ? extra : 0)).map(i => <g key={i} transform={'translate(0 ' + (201 - i * 20) + ')'}>
          <rect width="80" height="18" rx="4" fill={i < n ? (side ? '#da7843' : '#397bc1') : '#1b8d6f'} />
          {i < n ? <path d="M7 5H72" stroke="#ffffff54" strokeWidth="3" /> :
            range(6).map(j => <path key={j} d={'M' + (6 + 12 * j) + ' 14l8 -10'} stroke="#a7efd5" strokeWidth="3" />)}
        </g>)}
      </g>)}
      <path d="M25 222H295" stroke="#b98249" strokeWidth="6" />
      {covered && <g>
        <rect x="31" y={220 - small * 20} width="258" height={small * 20} rx="7" fill="#526796" />
        <text x="160" y={227 - small * 10} textAnchor="middle" fontSize="20" fill="#fff">各盖住 {small} 块</text>
      </g>}
    </svg>
    <div className="jn-row">
      <button type="button" aria-pressed={covered} onClick={() => setCovered(!covered)}>{covered ? '移开挡板' : '放下挡板'}</button>
      <button type="button" className="jn-main" onClick={() => setExtra(extra + 1)} disabled={extra === gap + 1}>补一块</button>
      <button type="button" onClick={() => setExtra(extra - 1)} disabled={!extra}>撤一块</button>
    </div>
    <div className="jn-equation">{small} ＋ <span className="jn-mint">{extra}</span> ＝ {small + extra}</div>
    <Note done={done}>{extra > gap ? '条纹块超出了一层。撤一块，看两边的顶端能不能对齐。'
      : !covered ? '点“放下挡板”，遮住原来能一一配对的部分。'
      : done ? large + '－' + small + '＝' + gap + '。原来' + tallSide + '边多 ' + gap + ' 块，也就是' + shortSide + '边少 ' + gap + ' 块。'
      : '看挡板上面。给' + shortSide + '边再补一块，直到两边顶端齐平。'}</Note>
  </>
}

function Difference() {
  return <Workshop title="把矮塔补高" count={4} Task={Towers} />
}

const shops = [
  { item: '贴纸', price: 8, notes: 1, high: '元', unit: '角' },
  { item: '铅笔', price: 13, notes: 2, high: '元', unit: '角' },
  { item: '小纸条', price: 7, notes: 1, high: '角', unit: '分' },
  { item: '彩纸', price: 14, notes: 2, high: '角', unit: '分' },
]

function Shop({ index }: Sample) {
  const { item, price, notes, high, unit } = shops[index]
  const [changed, setChanged] = useState(0)
  const [coins, setCoins] = useState<number[]>([])
  const paid = coins.reduce((sum, value) => sum + value, 0)
  const loose = 10 * changed - paid
  const full = Math.floor(price / 10)
  const cost = (full ? full + ' ' + high + ' ' : '') + price % 10 + ' ' + unit
  const done = paid === price
  const balance = (notes !== changed ? notes - changed + ' ' + high + ' ' : '') + loose + ' ' + unit
  return <>
    <div className="jn-deal"><span>买{item} <b>{cost}</b></span><span>带了 <b>{notes} {high}</b></span></div>
    <p>在模拟商店里，把钱换成{unit}，付给店员刚刚好的钱。</p>
    <svg className="jn-stage" viewBox="0 0 320 195" role="img" aria-label={'手里还有 ' + balance + '，店员收到 ' + paid + ' ' + unit}>
      <rect x="6" y="7" width="308" height="87" rx="12" fill="#fff0d0" />
      <rect x="6" y="101" width="308" height="87" rx="12" fill="#cdf1e5" />
      {['手里', '店员'].map((title, row) => <g key={title} transform={'translate(0 ' + (row * 94) + ')'}>
        <text x="19" y="32" fill="#344767" fontWeight="600" fontSize="17">{title}</text>
        <text x="299" y="32" textAnchor="end" fontSize="17" fontWeight="600" fill="#344767">{row ? paid + ' ' + unit : balance}</text>
        {range(notes * 10).map(i => {
          const active = row ? i < paid : i >= paid && i < 10 * changed
          return <g key={i} transform={'translate(' + (34 + 28 * (i % 10)) + ' ' + (49 + 28 * Math.floor(i / 10)) + ')'}>
            <circle r="12" fill={active ? '#ffce4d' : '#ffffff54'} stroke={active ? '#bd7624' : '#6e795f66'} strokeWidth="1.5" />
            {active && <text y="5.2" textAnchor="middle" fontWeight="700" fontSize="14.5" fill="#784713">1</text>}
          </g>
        })}
      </g>)}
      {range(notes - changed).map(i => <g key={i} transform={'translate(19 ' + (36 + (changed + i) * 28) + ')'}>
        <rect width="282" height="26" rx="5" fill="#854e21" />
        <path d="M13 13H91M190 13H268" stroke="#efba83" strokeWidth="3" strokeDasharray="4 7" />
        <text x="141" y="19" textAnchor="middle" fontSize="17" fontWeight="700" fill="#fff">1 {high}</text>
      </g>)}
    </svg>
    <div className="jn-bills">
      <button type="button" disabled={changed === notes} onClick={() => setChanged(changed + 1)}>换开 1 {high}</button>
      <button type="button" disabled={!coins.length} onClick={() => setCoins(coins.slice(0, -1))}><Undo2 size={16} aria-hidden />撤回上次付款</button>
      {[1, 5].map(value => <button key={value} type="button" disabled={loose < value} onClick={() => setCoins([...coins, value])}>付 {value} {unit}</button>)}
    </div>
    <Note done={done}>{!changed ? '1 ' + high + ' 可以换成 10 ' + unit + '。点“换开”，看一张换成多少枚。'
      : done ? notes * 10 + ' ' + unit + '－' + price + ' ' + unit + '＝' + loose + ' ' + unit + '。付得正好，余下的还在手里。'
      : paid > price ? '多付了 ' + (paid - price) + ' ' + unit + '。撤回上次付款，再一枚一枚付。'
      : !loose ? '零钱用完，还差 ' + (price - paid) + ' ' + unit + '。手里还有整张的，换开再付。'
      : '每枚是 1 ' + unit + '。' + (full ? cost + ' 合 ' + price + ' ' + unit + '。' : '') + '还差 ' + (price - paid) + ' ' + unit + '，可以接着付。'}</Note>
  </>
}

function Money() {
  return <Workshop title="文具小店" count={shops.length} Task={Shop} />
}

const hourAt = (tick: number) => ((Math.floor(tick / 2) % 12 + 12) % 12) || 12
const clockText = (tick: number) => hourAt(tick) + (tick % 2 ? ' 时半' : ' 时整')

function Dial({ index }: Sample) {
  const [start, end] = [[16, 19], [23, 24], [5, 8], [12, 13]][index]
  const [tick, setTick] = useState(start)
  const h = hourAt(tick)
  const done = (tick - end) % 24 === 0
  const half = tick % 2 !== 0
  return <>
    <p>目标是 <strong>{clockText(end)}</strong>。拨动分针，看看短针跟着走了多远。</p>
    <div className="jn-time">
      <svg className="jn-stage" viewBox="0 0 268 268" role="img" aria-label={'钟面显示 ' + clockText(tick)}>
        <circle cx="134" cy="134" r="128" fill="#3162ad" />
        <circle cx="134" cy="134" r="120" fill="#ffffff" stroke="#aacdeb" strokeWidth="3" />
        <g transform="translate(134 134)">
          {range(60).map(i => <path key={i} d={'M0 -114v' + (i % 5 ? 5 : 9)} stroke={i % 5 ? '#a9bad5' : '#4166a5'}
            strokeWidth={i % 5 ? 1.5 : 3} transform={'rotate(' + i * 6 + ')'} />)}
          {range(12).map(i => {
            const angle = i * Math.PI / 6
            return <text key={i} textAnchor="middle" x={90 * Math.sin(angle)} y={7.5 - 90 * Math.cos(angle)}
              fontWeight="700" fontSize="21" fill="#234370">{i || 12}</text>
          })}
          <g className="jn-clockhand" style={{ transform: 'rotate(' + (15 * tick) + 'deg)' }}>
            <path d="M0 10V-53" stroke="#294e97" strokeWidth="11" />
            <path d="M-8 -49L0 -66 8 -49" fill="#294e97" />
          </g>
          <g className="jn-clockhand" style={{ transform: 'rotate(' + (180 * tick) + 'deg)' }}>
            <path d="M0 12V-70" stroke="#c95825" strokeWidth="5" />
            <path d="M-6 -67L0 -79 6 -67" fill="#c95825" />
          </g>
          <circle r="7" fill="#ffdf92" stroke="#a55425" strokeWidth="3" />
        </g>
      </svg>
      <div className="jn-reading">
        <b>{clockText(tick)}</b>
        <span className="jn-warm">长针指 {half ? 6 : 12}</span>
        <span>{half ? '短针在 ' + h + ' 和 ' + hourAt(tick + 1) + ' 之间' : '短针指 ' + h}</span>
      </div>
    </div>
    <div className="jn-row jn-tight">
      <button type="button" onClick={() => setTick(tick - 1)}><ArrowLeft aria-hidden size={16} />退半小时</button>
      <button type="button" className="jn-main" onClick={() => setTick(tick + 1)}><ArrowRight aria-hidden size={16} />进半小时</button>
      <button type="button" onClick={() => setTick(tick + 2)}><RotateCw aria-hidden size={16} />进一小时</button>
    </div>
    <Note done={done}>{done ? half ? '长针指 6，短针刚走过 ' + h + '，离下一个数还有半格，是 ' + clockText(tick) + '。'
      : '长针指 12，短针正指 ' + h + '，所以是 ' + clockText(tick) + '。'
      : h === hourAt(end) ? '小时已经对了。' + (half ? '往回拨半圈，让长针指 12。' : '再往前拨半圈，让长针指 6。')
      : '长针转一圈，短针走一大格。看看目标小时，试着让短针靠近 ' + hourAt(end) + '。'}</Note>
  </>
}

function Clock() {
  return <Workshop title="拨一拨钟面" count={4} Task={Dial} />
}

const places = ['万', '千', '百', '十', '个']
const weights = [10000, 1000, 100, 10, 1]
const unitName = (place: number) => place === 4 ? '一' : places[place]
const digit = (n: number, place: number) => Math.floor(n / weights[place]) % 10
const describe = (n: number) => places.flatMap((_, i) =>
  digit(n, i) ? [digit(n, i) + ' 个' + unitName(i)] : []).join('、') || '0 个一'

function PlaceValue({ index }: Sample) {
  const [start, target] = [[2942, 3042], [9999, 10000], [1600, 1006], [2091, 2100]][index]
  const [value, setValue] = useState(start)
  const [trade, setTrade] = useState('')
  const done = value === target
  const first = value === 0 ? 4 : weights.findIndex(w => value >= w)
  const update = (i: number, by: number) => {
    const n = digit(value, i)
    setTrade(by > 0 && n === 9 ? '10 个' + unitName(i) + ' 换成 1 个' + unitName(i - 1) + '。'
      : by < 0 && n === 0 ? '从左边换来 10 个' + unitName(i) + '，拿走 1 个，留下 9 个。' : '')
    setValue(value + by * weights[i])
  }
  const missingZero = places.findIndex((_, i) => target >= weights[i] && digit(target, i) === 0)
  const delta = target - value
  const placeToChange = weights.findIndex(w => Math.abs(delta) >= w)
  return <>
    <p>请拨出 <strong>{describe(target)}</strong>。每根线上满 10 颗，就往左换 1 颗。最多拨到一万。</p>
    <div className="jn-columns">
      {places.map((place, i) => {
        const n = digit(value, i)
        return <div key={place} className="jn-place">
          <span>{place}位</span>
          <button type="button" aria-label={place + '位加一颗'} disabled={value + weights[i] > 10000} onClick={() => update(i, 1)}><Plus size={20} aria-hidden /></button>
          <svg className="jn-wire" viewBox="0 0 41 128" aria-hidden>
            <path d="M20.5 4V124" stroke="#ae8553" strokeWidth="4" />
            {range(n).map(j => <g key={j} transform={'translate(20.5 ' + (116 - j * 13) + ')'}>
              <ellipse rx="17" ry="6.3" fill={i % 2 ? '#168263' : '#3365be'} />
              <path d="M-10 -2H8" stroke="#ffffff77" strokeWidth="2" />
            </g>)}
            <path d="M4 124H37" stroke="#99724a" strokeWidth="4" />
          </svg>
          <button type="button" aria-label={place + '位减一颗'} disabled={value < weights[i]} onClick={() => update(i, -1)}><Minus size={20} aria-hidden /></button>
          <b className={n ? '' : 'jn-placeholder'}>{i < first ? '·' : n}</b>
        </div>
      })}
    </div>
    <div className="jn-deal"><b>{value}</b><span>{describe(value)}</span></div>
    <Note done={done}>{trade}{done ? '拨出了 ' + value + '。' + places[missingZero] + '位上没有珠子，写 0 占住这一位。'
      : !trade ? '现在比目标' + (delta > 0 ? '小' : '大') + '，试着在' + places[placeToChange] + '位' + (delta > 0 ? '加' : '减') + '一颗。'
      : '现在是 ' + value + '，看看哪一位还要调整。'}</Note>
  </>
}

function Hundreds() {
  return <Workshop title="数位算盘" count={4} Task={PlaceValue} />
}

const additions = [[36, 27], [48, 25], [57, 33], [21, 35]]
const subtractions = [[52, 28], [71, 36], [80, 45], [64, 22]]
const tens = (n: number) => Math.floor(n / 10)
type Action = 'ones' | 'tens' | 'group'

function StickBox({ label, bundles, loose }: { label: string, bundles: number, loose: number }) {
  return <div className="jn-rodcard">
    <header><strong>{label}</strong><span>{bundles} 捆 · {loose} 根散棒</span></header>
    <svg viewBox="0 0 330 88" aria-hidden>
      <path d="M161 5V84" stroke="#7797ab8c" strokeWidth="1.5" strokeDasharray="4 5" />
      {range(bundles).map(i => <g key={i} transform={'translate(' + (3 + (i % 5) * 31) + ' ' + (4 + 43 * Math.floor(i / 5)) + ')'}>
        {range(10).map(j => <path key={j} d={'M' + (2 + j * 2.48) + ' 1v35'} stroke={j % 2 ? '#af6426' : '#e79744'} strokeWidth="2.2" />)}
        <rect y="12" width="26.5" height="14" fill="#157f72" rx="2.5" />
        <text x="13" y="23" textAnchor="middle" fontSize="12" fontWeight="700" fill="white">10</text>
      </g>)}
      {range(20).map(i => {
        const x = 173 + (i % 10) * 15 + (i % 10 >= 5 ? 12 : 0)
        const y = 7 + 42 * Math.floor(i / 10)
        return <path key={i} d={'M' + x + ' ' + y + 'v31'} stroke={i < loose ? '#c2702a' : '#56738c26'} strokeWidth={i < loose ? 6 : 3.5} />
      })}
    </svg>
  </div>
}

function ColumnSum({ a, b, minus, grouped, onesReady, done }: {
  a: number, b: number, minus: boolean, grouped: boolean, onesReady: boolean, done: boolean
}) {
  const total = minus ? a - b : a + b
  const borrowed = minus && grouped
  const marked = borrowed ? '拆一捆，十位剩 ' + (tens(a) - 1) + '，个位变成 ' + (a % 10 + 10)
    : grouped ? '个位向十位进 1' : ''
  return <div className="jn-stack" role="img" aria-label={'竖式 ' + a + (minus ? ' 减 ' : ' 加 ') + b + '。' + marked +
    (done ? ' 结果是 ' + total : onesReady ? ' 个位写 ' + total % 10 : '')}>
    <span /><span>十位</span><span>个位</span>
    <span /><b className="jn-carry">{grouped ? (minus ? tens(a) - 1 : '＋1') : ''}</b><b className="jn-carry">{borrowed ? (a % 10) + 10 : ''}</b>
    <span />{borrowed ? <><s>{tens(a)}</s><s>{a % 10}</s></> : <><b>{tens(a)}</b><b>{a % 10}</b></>}
    <b>{minus ? '－' : '＋'}</b><b>{tens(b)}</b><b>{b % 10}</b>
    <i />
    <span /><b className="jn-answer">{done ? tens(total) : '·'}</b><b className="jn-answer">{onesReady ? total % 10 : '·'}</b>
  </div>
}

function RodBoard({ index, minus }: Sample & { minus: boolean }) {
  const [a, b] = (minus ? subtractions : additions)[index]
  const [history, setHistory] = useState<Action[]>([])
  const [hint, setHint] = useState('')
  const movedOnes = history.filter(action => action === 'ones').length
  const movedTens = history.filter(action => action === 'tens').length
  const grouped = history.includes('group')
  const step = minus ? -1 : 1
  const loose = a % 10 + step * (movedOnes - (grouped ? 10 : 0))
  const bundles = tens(a) + step * (movedTens + (grouped ? 1 : 0))
  const needsGroup = minus ? a % 10 < b % 10 : a % 10 + b % 10 >= 10
  const onesReady = movedOnes === b % 10 && loose < 10
  const done = onesReady && movedTens === tens(b)
  const sign = minus ? '－' : '＋'
  const move = minus ? '送' : '移'
  const attempt = (action: Action) => {
    if (action === 'tens' && !onesReady) return setHint('从右边的个位开始。先处理散棒，再' + move + '整捆。')
    if (action === 'ones') {
      if (minus && !loose) return setHint('散棒用光了，拿一捆拆开，就有 10 根散棒。')
      if (!minus && loose >= 10) return setHint('第一排已经有 10 根，先把它们扎成一捆，放到十位。')
    }
    if (action === 'group') {
      if (minus && !needsGroup) return setHint('散棒已经够送 ' + b % 10 + ' 根了。这次不用拆捆。')
      if (!minus && loose < 10) return setHint('现在只有 ' + loose + ' 根散棒，凑齐 10 根才能扎成一捆。')
    }
    setHistory([...history, action])
    setHint('')
  }
  const progress = () => {
    if (done) return a + sign + b + '＝' + (a + step * b) + '。十位算 ' + (minus ? tens(a) - Number(grouped) : tens(a)) +
      sign + tens(b) + (grouped && !minus ? '＋1' : '') + '＝' + bundles + '，再和个位的 ' + loose + ' 合起来。'
    if (hint) return hint
    if (!minus && loose >= 10) return '凑满一排了！扎成一捆，看看竖式里十位多了什么。'
    if (minus && needsGroup && !grouped) return '个位有 ' + a % 10 + ' 根，要送 ' + b % 10 + ' 根，不够。试着拆开一捆。'
    if (onesReady) return '个位 ' + (a % 10 + (grouped && minus ? 10 : 0)) + sign + b % 10 + '＝' +
      (a % 10 + (grouped && minus ? 10 : 0) + step * (b % 10)) + '，写 ' + loose + '。再' + move + ' ' + (tens(b) - movedTens) + ' 捆。'
    if (history.at(-1) === 'group') return minus ? '拆开 1 捆，十位少 1，个位多 10。总数没变。继续送散棒。'
      : '10 根变 1 捆，十位记下进来的 1。还有散棒要移。'
    return (minus ? '从上盒送到下盒，' : '把下盒的棒移进上盒，') + '还要' + move + ' ' + (b % 10 - movedOnes) + ' 根散棒。'
  }
  return <>
    <p><strong>{a} {sign} {b}</strong>　{minus ? '从上盒送出 ' + b + ' 根。' : '把两盒的棒都放进上盒。'}一捆有 10 根，从散棒开始。</p>
    <div className="jn-rod-grid">
      <div>
        <StickBox label={minus ? '还剩' : '上盒'} bundles={bundles} loose={loose} />
        <StickBox label={minus ? '已送' : '下盒'} bundles={minus ? movedTens : tens(b) - movedTens} loose={minus ? movedOnes : b % 10 - movedOnes} />
      </div>
      <ColumnSum a={a} b={b} minus={minus} grouped={grouped} onesReady={onesReady} done={done} />
    </div>
    <div className="jn-row jn-two">
      <button type="button" className="jn-main" disabled={movedOnes === b % 10} onClick={() => attempt('ones')}>{move}一根</button>
      <button type="button" disabled={grouped || done} onClick={() => attempt('group')}>{minus ? '拆一捆' : '扎十根'}</button>
      <button type="button" disabled={movedTens === tens(b)} onClick={() => attempt('tens')}>{move}一捆</button>
      <button type="button" disabled={!history.length} onClick={() => {
        setHistory(history.slice(0, -1))
        setHint('')
      }}><Undo2 size={16} aria-hidden />退一步</button>
    </div>
    <Note done={done}>{progress()}</Note>
  </>
}

function AddBoxes({ index }: Sample) {
  return <RodBoard index={index} minus={false} />
}

function SubtractBoxes({ index }: Sample) {
  return <RodBoard index={index} minus />
}

function WrittenAdd() {
  return <Workshop title="合起来，扎一捆" count={additions.length} Task={AddBoxes} />
}

function WrittenSub() {
  return <Workshop title="拆开来，送小棒" count={subtractions.length} Task={SubtractBoxes} />
}

export const activities = {
  'math-digits': Digits,
  'math-compare': Compare,
  'math-split': Split,
  'math-difference': Difference,
  'math-money': Money,
  'math-clock': Clock,
  'math-hundreds': Hundreds,
  'math-written-add': WrittenAdd,
  'math-written-sub': WrittenSub,
}
