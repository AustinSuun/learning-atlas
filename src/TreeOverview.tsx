import {useMemo} from 'react'
import {gradeLabel,years} from './ages'
import type {Layout} from './layout'
import {stepX,tileHeight} from './layout'
import type {Size} from './treeView'
import {symbol} from './skillIcons'
import {stageColors,tint} from './ui'
import type {Stage} from './model'

type Band={label:string,stage:Stage,left:number,right:number}

// 只为同一年级的连续列标注年级，混排的前置列仍按真实学段标注。
function bandsFor(board:Layout){
  const labels=new Map<number,Band>()
  for(const {l,x,col,stage,folded} of board.nodes){
    const label=!folded&&stage===l.stage&&typeof l.grade==='number'?years[l.grade]||stage:stage
    const prior=labels.get(col)
    if(!prior)labels.set(col,{label,stage,left:x-stepX/2,right:x+stepX/2})
    else if(prior.label!==label)prior.label=stage
  }
  const bands:Band[]=[]
  for(const band of labels.values()){
    const prev=bands.at(-1)
    if(prev&&prev.label===band.label&&prev.stage===band.stage)prev.right=band.right
    else bands.push(band)
  }
  return bands
}

type Props={board:Layout,zoom:number,x:number,y:number,size:Size,hot:string,jump:(x:number)=>void}
export function TreeOverview({board,zoom,x,y,size,hot,jump}:Props){
  const bands=useMemo(()=>bandsFor(board),[board])
  const node=board.byId.get(hot)
  const point=node&&!node.folded?node.l:undefined
  const peek=point&&symbol(point)
  const py=y+(node?.y??0)*zoom
  const freeBelow=size.h-y-board.height*zoom
  const above=freeBelow<115&&py>size.h/2
  const peekY=freeBelow>=115?y+board.height*zoom+15:py+(above?-1:1)*(tileHeight*zoom/2+9)
  return <div className="zoom-overlay">
    {y>=46&&bands.map(band=>{
      const center=(band.left+band.right)/2
      const w=(band.right-band.left)*zoom
      const left=center*zoom+x
      if(w<59||left<27||left>size.w-27)return null
      return <button key={band.left} className="zoom-band" aria-label={'放大查看'+band.label}
        style={{...tint(stageColors[band.stage]),left,top:y-42,width:Math.min(w-6,145)}}
        onClick={()=>jump(center)}>{band.label}</button>
    })}
    {node&&point&&peek?<div className="zoom-peek" aria-hidden="true" style={{
      ...tint(peek.color),left:Math.max(8,Math.min(size.w-248,x+node.x*zoom-120)),
      top:peekY,transform:above?'translateY(-100%)':undefined,
    }}>
      <span className="skill-emblem"><peek.Icon size={22}/></span>
      <div><strong>{point.title}</strong><small>{gradeLabel(point)} · {point.minutes} 分钟</small></div>
    </div>:y>=62&&<span className="zoom-hint" style={{top:y+board.height*zoom+17}}>点击想看的位置放大</span>}
  </div>
}
