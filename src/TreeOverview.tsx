import {useMemo} from 'react'
import {gradeLabel,grades,years} from './ages'
import type {Cell,Layout} from './layout'
import {tileHeight} from './layout'
import type {Stage} from './model'
import type {Size} from './treeView'
import {symbol} from './skillIcons'
import {stageColors,tint} from './ui'

// 年级可能横跨多列。跳到离该年级重心最近的实际课程，避免落进空白。
function destinations(board:Layout,active?:Stage|''){
  return board.groups.flatMap(({stage,folded})=>{
    if(folded)return []
    const byGrade=!active||stage===active
    const groups=new Map<number,Cell[]>()
    for(const cell of board.nodes){
      if(cell.stage!==stage)continue
      const range=byGrade&&cell.l.grade&&cell.l.stage===stage?grades(cell.l):undefined
      const [start,end]=range??[0,0]
      for(let g=start;g<=end;g++){
        if(!groups.has(g))groups.set(g,[])
        groups.get(g)!.push(cell)
      }
    }
    return [...groups].sort(([a],[b])=>a-b).map(([g,nodes])=>{
      const x=nodes.reduce((sum,n)=>sum+n.x,0)/nodes.length
      const y=nodes.reduce((sum,n)=>sum+n.y,0)/nodes.length
      const distance=(n:Cell)=>(n.x-x)**2+(n.y-y)**2
      const target=nodes.reduce((a,b)=>distance(a)<=distance(b)?a:b)
      return {label:g?years[g]:stage,stage,target}
    })
  })
}

type Props={board:Layout,stage?:Stage|'',zoom:number,x:number,y:number,size:Size,hot:string,jump:(x:number,y:number)=>void}
export function TreeOverview({board,stage,x,y,size,hot,jump,zoom}:Props){
  const links=useMemo(()=>destinations(board,stage),[board,stage])
  const vertical=y<26&&x>=100
  const node=board.byId.get(hot)
  const point=node&&!node.folded?node.l:undefined
  const peek=point&&symbol(point)
  const py=y+(node?.y??0)*zoom
  const freeBelow=size.h-y-board.height*zoom
  const above=freeBelow<115&&py>size.h/2
  const peekY=freeBelow>=115?y+board.height*zoom+15:py+(above?-1:1)*(tileHeight*zoom/2+9)
  return <div className="zoom-overlay">
    {(y>=26||vertical)&&links.length>0&&<div role="group" aria-label="放大查看"
      className={'zoom-links'+(vertical?' vertical':'')}
      style={vertical?{right:size.w-x+10}:{top:Math.max(1,y-42)}}>
      {links.map(({stage,label,target})=><button key={label} className="zoom-band" aria-label={'放大查看'+label}
        style={tint(stageColors[stage])} onClick={()=>jump(target.x,target.y)}>{label}</button>)}
    </div>}
    {node&&point&&peek?<div className="zoom-peek" aria-hidden="true" style={{
      ...tint(peek.color),left:Math.max(8,Math.min(size.w-248,x+node.x*zoom-120)),
      top:peekY,transform:above?'translateY(-100%)':undefined,
    }}>
      <span className="skill-emblem"><peek.Icon size={22}/></span>
      <div><strong>{point.title}</strong><small>{gradeLabel(point)} · {point.minutes} 分钟</small></div>
    </div>:y>=62&&<span className="zoom-hint" style={{top:y+board.height*zoom+17}}>点击想看的位置放大</span>}
  </div>
}
