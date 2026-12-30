import {useState, type ComponentType} from 'react'
import './workshop.css'

function useBoard(starts: number[][]) {
  const [round, setRound] = useState(0)
  const [moves, setMoves] = useState<number[][]>([])
  const grid = moves.at(-1) ?? starts[round]
  function change(index: number, value: number) {
    setMoves(old => [...old, grid.map((n, i) => i === index ? value : n)])
  }
  const controls = <div className="workshop-tools">
    <span>第 {round + 1} / {starts.length} 题</span>
    <button type="button" disabled={!moves.length} onClick={() => setMoves(old => old.slice(0, -1))}>退一步</button>
    <button type="button" onClick={() => {setMoves([]); setRound((round + 1) % starts.length)}}>换一题</button>
  </div>
  return {grid, round, change, controls}
}

// 1 表示横条在上。检查相邻交点，让两种起头方式都能织成平纹。
const mats = [
  [1,0,1,0, 0,0,0,1, 1,0,1,0],
  [0,1,0,1, 0,1,0,1, 0,1,0,1],
  [1,0,1,1, 0,0,0,1, 1,0,0,0],
]

function checkMat(grid: number[]) {
  const faults: [number, number][] = []
  grid.forEach((value, i) => {
    if (i % 4 && grid[i - 1] === value) faults.push([i - 1, i])
    if (i >= 4 && grid[i - 4] === value) faults.push([i - 4, i])
  })
  return faults
}

function PaperWeave() {
  const {grid, change, controls} = useBoard(mats)
  const faults = checkMat(grid)
  const pair = faults[0]
  const alongRow = pair && pair[1] - pair[0] === 1
  const top = (i: number) => grid[i] ? '横条' : '竖条'
  const place = (i: number) => '第 ' + (Math.floor(i / 4) + 1) + ' 行第 ' + (i % 4 + 1) + ' 列'
  return <div className="workshop">
    <div className="workshop-head"><strong>编一块双色纸垫</strong>{controls}</div>
    <p>点交点，交换上下两条纸带。沿着每行和每列看，让横条、竖条轮流露在上面。</p>
    <div className="workshop-key" aria-hidden="true">
      <span><i/>横条 · 纬条</span><span><i/>竖条 · 经条</span>
    </div>
    <div className="workshop-loom" role="group" aria-label="三行四列的纸编垫，按交点交换上下顺序">
      {grid.map((value, i) => <button type="button" key={i} data-top={value ? 'row' : 'column'}
        aria-label={place(i) + '，' + top(i) + '在上' + (pair?.includes(i) ? '，检查这一对' : '')}
        onClick={() => change(i, 1 - value)}>
        <i aria-hidden="true"/><i aria-hidden="true"/>
        {pair?.includes(i) && <b aria-hidden="true">!</b>}
      </button>)}
    </div>
    <div className={'workshop-hint' + (!pair ? ' is-done' : '')} role="status" aria-atomic="true">
      {pair ? <>
        <strong>还有 {faults.length} 对没有交替。</strong>
        看叹号标出的{alongRow ? '左右' : '上下'}两格，都是{top(pair[0])}在上。试着翻一格，再检查旁边几格。
      </> : <><strong>织好了！</strong>每行都一上一下，下一行又换了起头。横看 9 对、竖看 8 对，全都交替了。</>}
    </div>
  </div>
}

// 高度表先前排后后排，每排从左到右。轮廓取最大值，总块数取和。
const models = [
  {start: [1,0,1, 1,3,0], front: [2,3,1], side: [2,3], count: 8},
  {start: [3,1,2, 0,1,2], front: [3,1,2], side: [3,2], count: 7},
  {start: [2,0,3, 1,2,1], front: [2,2,3], side: [2,3], count: 9},
]
const stacks = models.map(item => item.start)
const columns = ['左', '中', '右']
const rows = ['前排', '后排']
const project = (x: number, y: number, z: number) => (98 + (x - y) * 38) + ',' + (123 + (x + y) * 18 - z * 35)

function Model({grid}: {grid: number[]}) {
  return <svg className="workshop-model" viewBox="0 0 240 235" role="img"
    aria-label={'逐格高度，前排从左到右为 ' + grid.slice(0, 3).join('、') + '，后排为 ' + grid.slice(3).join('、')}>
    {[3,4,5,0,1,2].map(i => {
      const x = i % 3, y = i < 3 ? 1 : 0
      const face = (z: number) => [project(x,y,z), project(x+1,y,z), project(x+1,y+1,z), project(x,y+1,z)].join(' ')
      return <g key={i} strokeLinejoin="round">
        <polygon points={face(0)} fill="#edf3ff" stroke="#a2b8dd"/>
        {Array.from({length: grid[i]}, (_, z) => <g key={z} stroke="#fff" strokeWidth="1.3">
          <polygon points={[project(x,y+1,z),project(x+1,y+1,z),project(x+1,y+1,z+1),project(x,y+1,z+1)].join(' ')} fill="#4472dd"/>
          <polygon points={[project(x+1,y,z),project(x+1,y+1,z),project(x+1,y+1,z+1),project(x+1,y,z+1)].join(' ')} fill="#204caa"/>
          <polygon points={face(z+1)} fill="#91b7ff"/>
        </g>)}
      </g>
    })}
    <g fontSize="14" fontWeight="600" textAnchor="middle" fill="#304d7c">
      {columns.map((name,i) => <text key={name} x={31 + 38*i} y={186 + 18*i}>{name}</text>)}
      <text x="210" y="202">后排</text><text x="172" y="220">前排</text>
    </g>
  </svg>
}

function Profile({name, labels, actual, goal}: {name: string, labels: string[], actual: number[], goal: number[]}) {
  return <div className="workshop-view" role="img" aria-label={name + '，按' + labels.join('、') + '读。目标 ' + goal.join('、') + '，现在 ' + actual.join('、')}>
    <strong>{name}</strong>
    <div className="workshop-bars">{labels.map((label, i) => <div key={label}>
      {[3,2,1].map(z => <i key={z} className={z <= actual[i] ? z <= goal[i] ? 'ws-filled' : 'ws-extra' : z <= goal[i] ? 'ws-missing' : ''}/>)}
      <span>{label}</span>
    </div>)}</div>
    <div>目标 <b>{goal.join(' ')}</b></div>
    <div>现在 <b>{actual.join(' ')}</b></div>
  </div>
}

function checkModel(grid: number[], target: typeof models[number]) {
  const front = columns.map((_, i) => Math.max(grid[i], grid[i+3]))
  const side = rows.map((_, i) => Math.max(...grid.slice(i*3, i*3+3)))
  const count = grid.reduce((sum, h) => sum + h, 0)
  const x = front.findIndex((h,i) => h !== target.front[i])
  const y = side.findIndex((h,i) => h !== target.side[i])
  const solved = x < 0 && y < 0 && count === target.count
  return {front, side, count, x, y, solved}
}

function Blocks() {
  const {grid, round, controls, change} = useBoard(stacks)
  const target = models[round]
  const {front, side, count, x, y, solved} = checkModel(grid, target)
  return <div className="workshop">
    <div className="workshop-head"><strong>照轮廓搭积木</strong>{controls}</div>
    <p>用 <b>{target.count} 块</b>积木搭出两幅目标轮廓。点下方高度表，每次加 1 块，3 之后回到 0。</p>
    <div className="workshop-scene">
      <Model grid={grid}/>
      <div className="workshop-profiles">
        <Profile name="正面" labels={columns} actual={front} goal={target.front}/>
        <Profile name="侧面" labels={rows} actual={side} goal={target.side}/>
      </div>
    </div>
    <div className="workshop-guide">虚线格还缺一块，斜纹格多出一块。</div>
    <div className="workshop-table" role="group" aria-label="俯视高度表，按格子增加高度，也可以用上下方向键调节">
      <span>高度</span>{columns.map(name => <span key={name}>{name}</span>)}
      {[3,0].map(start => <div className="workshop-row" key={start}>
        <strong>{rows[start/3]}</strong>
        {columns.map((col,c) => {
          const i = start + c
          const h = grid[i]
          return <button type="button" key={i} data-height={h} onClick={() => change(i, (h + 1) % 4)}
            aria-label={rows[start/3] + col + '，高 ' + h + ' 块，点按改为 ' + ((h + 1) % 4) + ' 块'}
            onKeyDown={event => {
              if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
                event.preventDefault()
                change(i, (h + (event.key === 'ArrowUp' ? 1 : 3)) % 4)
              }
            }}>{h}</button>
        })}
      </div>)}
    </div>
    <div className={'workshop-hint' + (solved ? ' is-done' : '')} role="status" aria-atomic="true">
      <strong>共 {count} 块，目标 {target.count} 块。</strong>
      {x >= 0 ? <>正面{columns[x]}列前后高 {grid[x]}、{grid[x+3]}，取较大值得 {front[x]}，要调到 {target.front[x]}。</>
        : y >= 0 ? <>正面已对。{rows[y]}从左到右高 {grid.slice(y*3,y*3+3).join('、')}，侧面取最高值 {side[y]}，目标是 {target.side[y]}。</>
          : solved ? <>两幅轮廓都对了！同一方向的方块会互相遮挡。求总数时，才把六格高度相加。</>
            : <>轮廓都对了，还要{count < target.count ? '添' : '减'} {Math.abs(target.count - count)} 块。试着改动被遮住的部分，保留各行各列的最高处。</>}
    </div>
  </div>
}

export const activities: Record<string, ComponentType> = {
  'labor-paper-weave': PaperWeave,
  'technology-blocks': Blocks,
}
