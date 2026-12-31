import type {Point as Lesson,Stage} from './model'
import {stages} from './model'
import {grades} from './ages'

// 所有格子用固定间隔，跨列连线走行间空隙，避免遮住文字。
export const tileWidth=194
export const tileHeight=78
export const stepX=258
export const stepY=112
export const pad=14
const half=tileWidth/2
export type Cell={l:Lesson,x:number,y:number,col:number,row:number,folded:boolean,span:number,stage:Stage}
type Point={x:number,y:number}
type Group={stage:Stage,col:number,last:number,folded:boolean,count:number}
type Arc={a:string,b:string,line:string,weight:number}
export type Layout={nodes:Cell[],byId:Map<string,Cell>,lines:Arc[],groups:Group[],width:number,height:number}

function softCorner(points:Point[]){
  const p=points.filter((v,i)=>i===0||Math.abs(v.x-points[i-1].x)+Math.abs(v.y-points[i-1].y)>.1)
  let line='M'+p[0].x+' '+p[0].y
  for(let i=1;i<p.length-1;i++){
    const a=p[i-1],b=p[i],c=p[i+1]
    const h=Math.hypot(b.x-a.x,b.y-a.y), k=Math.hypot(c.x-b.x,c.y-b.y)
    const r=Math.min(10,h/2,k/2)
    line+=' L'+(b.x+(a.x-b.x)*r/h)+' '+(b.y+(a.y-b.y)*r/h)
    line+=' Q'+b.x+' '+b.y+' '+(b.x+(c.x-b.x)*r/k)+' '+(b.y+(c.y-b.y)*r/k)
  }
  const last=p.at(-1)!
  return line+' L'+last.x+' '+last.y
}

type Pair={a:Cell,b:Cell}
type Tracks=Map<number,{start:number,end:number,origin:string}[]>

// 同一前置的分叉可以共用出发段。不同来源跨越同一列时优先走不同的轨道。
function chooseTrack(tracks:Tracks,options:number[],start:number,end:number,origin:string){
  let chosen=options[0],cost=Infinity
  for(const [i,option] of options.entries()){
    const occupied=tracks.get(option)??[]
    const overlaps=occupied.filter(t=>t.start<end+4&&start-4<t.end)
    const score=i+overlaps.reduce((v,t)=>v+(t.origin===origin?-2:100),0)
    if(score<cost){chosen=option;cost=score}
  }
  if(!tracks.has(chosen))tracks.set(chosen,[])
  tracks.get(chosen)!.push({start,end,origin})
  return chosen
}

function connect(pairs:Pair[],columns:Cell[][],incoming:Map<Cell,Cell[]>,pitch:number,edge:number){
  const clearance=Math.min(10,(pitch-tileHeight)/2-5)
  const horizontal:Tracks=new Map(),vertical:Tracks=new Map()
  const stops=columns.map(col=>new Set(col.map(n=>n.row)))
  // 短距离依赖优先占用中间的通道。长线置于底层，交叉处用间隔区分线路。
  return pairs.sort((p,q)=>(p.b.col-p.a.col)-(q.b.col-q.a.col)).map(({a,b})=>{
    const source=a.l.id
    const arms=incoming.get(b)!.sort((m,n)=>m.row-n.row||m.col-n.col)
    const offset=(arms.indexOf(a)-(arms.length-1)/2)*Math.min(16,52/arms.length)
    const x=a.x+half,y=a.y,u=b.x-half-3,v=b.y+offset
    const points:Point[]=[{x,y}]
    const weight=b.col-a.col
    const free=a.row===b.row&&offset===0&&stops.slice(a.col+1,b.col).every(c=>!c.has(a.row))
    const turn=(col:number,i:number,j:number)=>{
      const center=pad+col*stepX+tileWidth+(stepX-tileWidth)/2
      const lanes=[0,-8,8,-16,16].map(o=>center+o)
      return chooseTrack(vertical,lanes,Math.min(i,j),Math.max(i,j),source)
    }
    if(!free&&weight===1){
      const s=turn(a.col,y,v)
      points.push({x:s,y},{x:s,y:v})
    }else if(!free){
      const top=Math.min(a.row,b.row),bottom=Math.max(a.row,b.row)
      const slots:number[]=[]
      for(let i=top;i<=bottom+1;i++){
        for(const shift of [0,-clearance,clearance])slots.push(edge+i*pitch+shift)
      }
      slots.sort((i,j)=>Math.abs(y-i)+Math.abs(i-v)-Math.abs(y-j)-Math.abs(j-v)
        || Math.abs(i-(y+v)/2)-Math.abs(j-(y+v)/2))
      const rail=chooseTrack(horizontal,slots,x+32,u-29,source)
      const s=turn(a.col,y,rail),end=turn(b.col-1,v,rail)
      points.push({x:s,y},{x:s,y:rail},{x:end,y:rail},{x:end,y:v})
    }
    points.push({x:u,y:v})
    return {a:source,b:b.l.id,line:softCorner(points),weight}
  }).reverse()
}

const year=(l:Lesson)=>grades(l)?.[0]??0

/**
 * 每学段都执行一次拓扑分层。只有前置已经排到左侧的节点才能进入下一列。
 * 年级是同一批候选的排序和留白依据，绝不凭年级自动添加依赖。
 */
export function placeNodes(lessons:Lesson[],folded:ReadonlySet<Stage>=new Set(),dense=false,pitch=stepY):Layout{
  const edge=dense?10:pad
  const members=new Map(lessons.map(l=>[l.id,l]))
  const ord=new Map(lessons.map((l,i)=>[l.id,i]))
  const depth=new Map<string,number>()
  const effective=new Map<string,number>()
  const opening=new Set<string>()
  function rank(l:Lesson):number{
    if(depth.has(l.id))return depth.get(l.id)!
    if(opening.has(l.id))throw Error('先修循环 '+l.id)
    opening.add(l.id)
    const p=l.needs.map(k=>members.get(k)).filter(x=>!!x)
    const d=1+Math.max(0,...p.map(rank))
    effective.set(l.id,Math.max(stages.indexOf(l.stage),...p.map(n=>effective.get(n.id)!)))
    depth.set(l.id,d)
    opening.delete(l.id)
    return d
  }
  lessons.forEach(rank)
  const byId=new Map<string,Cell>(),columns:Cell[][]=[],groups:Group[]=[]
  const cap=dense?5:4
  for(const [index,stage] of stages.entries()){
    const items=lessons.filter(l=>effective.get(l.id)===index)
    if(!items.length)continue
    const first=columns.length
    const hidden=folded.has(stage)
    if(hidden){
      const cell={l:items[0],x:0,y:0,col:first,row:0,folded:true,span:items.length,stage}
      columns.push([cell])
      for(const l of items)byId.set(l.id,cell)
    }else{
      const waiting=new Set(items)
      const splitGrades=dense&&items.length>=12&&(stage==='小学'||stage==='初中')
      const capacity=dense&&items.length===6?6:cap
      while(waiting.size){
        const col=columns.length
        const next=Array.from(waiting).filter(l=>l.needs.every(k=>!members.has(k)||byId.has(k)))
        if(!next.length)throw Error('无法为学段排序 '+stage)
        next.sort((a,b)=>year(a)-year(b)||rank(a)-rank(b)||ord.get(a.id)!-ord.get(b.id)!)
        const batch=next.filter(l=>!splitGrades||year(l)===year(next[0])).slice(0,capacity)
        columns.push(batch.map((l,row)=>{
          const cell={l,x:0,y:0,col,row,folded:false,span:1,stage}
          byId.set(l.id,cell)
          waiting.delete(l)
          return cell
        }))
      }
    }
    groups.push({stage,col:first,last:columns.length-1,folded:hidden,count:items.length})
  }
  const edges=new Map<string,Pair>(),incoming=new Map<Cell,Cell[]>(),outgoing=new Map<Cell,Cell[]>()
  for(const l of lessons)for(const k of l.needs){
    const a=byId.get(k),b=byId.get(l.id)
    if(!a||!b||a===b)continue
    const key=a.l.id+':'+b.l.id
    if(edges.has(key))continue
    edges.set(key,{a,b})
    if(!incoming.has(b))incoming.set(b,[])
    if(!outgoing.has(a))outgoing.set(a,[])
    incoming.get(b)!.push(a)
    outgoing.get(a)!.push(b)
  }
  const rows=Math.max(1,...columns.map(c=>c.length))
  // 最多五行，逐列试排所有空位。优先对齐相邻列的直接依赖，兼顾跨列连线。
  // 种子节点略靠上，让窄屏首屏也能看到第一条完整路径。
  const anchors=new Map<Cell,number>()
  for(const col of columns)for(const [i,n] of col.entries()){
    const desired=dense&&n.col<=2?i:i+Math.floor((rows-col.length)/2)
    anchors.set(n,desired)
    n.row=desired
  }
  for(let pass=0;pass<5;pass++){
    for(const col of pass%2?[...columns].reverse():columns){
      const penalties=col.map(n=>{
        const neighbors=[...incoming.get(n)??[],...outgoing.get(n)??[]]
        return Array.from({length:rows},(_,r)=>{
          const deviation=Math.abs(anchors.get(n)!-r)
          const strength=dense&&n.col===0?(anchors.get(n)===0?30:2):dense&&n.col<=2?1.5:.42
          let cost=deviation*strength+r*.03
          for(const t of neighbors){
            const d=Math.abs(t.row-r)
            const weight=1/Math.abs(t.col-n.col)
            cost+=weight*(d+Math.sign(d)*.65)
          }
          return cost
        })
      })
      let best=Infinity,position:number[]=[]
      const draft:number[]=[]
      function trial(i:number,mask:number,cost:number){
        if(cost>=best)return
        if(i===col.length){best=cost;position=[...draft];return}
        for(let r=0;r<rows;r++)if(!(mask&1<<r)){
          draft[i]=r
          trial(i+1,mask|1<<r,cost+penalties[i][r])
        }
      }
      trial(0,0,0)
      col.forEach((n,i)=>n.row=position[i])
    }
  }
  const nodes=columns.flat().sort((a,b)=>a.col-b.col||a.row-b.row)
  for(const n of nodes){
    n.x=pad+half+n.col*stepX
    n.y=edge+pitch/2+n.row*pitch
  }
  const lines=connect([...edges.values()],columns,incoming,pitch,edge)
  return {nodes,byId,lines,groups,width:Math.max(0,columns.length-1)*stepX+tileWidth+2*pad,
    height:rows*pitch+2*edge}
}
