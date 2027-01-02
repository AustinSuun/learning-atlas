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

// 同列按相邻分支的重心排序。让第 i 个节点落在 i + 留白 行，
// 留白从上到下不递减即可避免重叠。用相邻块合并求最接近期望位置的留白，
// 无须枚举空位的排列，也不依赖位掩码能容纳的行数。
function arrangeRows(columns:Cell[][],incoming:Map<Cell,Cell[]>,outgoing:Map<Cell,Cell[]>,rows:number,subject:boolean){
  for(let pass=0;pass<4;pass++){
    for(const col of pass%2?[...columns].reverse():columns){
      // 首列从顶部开始，后续分支逐渐以相邻先修的位置为主。
      const order=col.map((n,anchor)=>{
        let weight=subject?Math.max(.4,4/(n.col+1)**1.5):.4
        let sum=anchor*weight
        for(const t of [...incoming.get(n)??[],...outgoing.get(n)??[]]){
          const strength=1/(t.col-n.col)**2
          sum+=t.row*strength
          weight+=strength
        }
        return {n,aim:sum/weight,weight,anchor}
      }).sort((a,b)=>(subject?year(a.n.l)-year(b.n.l):0)||a.aim-b.aim||a.anchor-b.anchor)
      const blocks:{start:number,sum:number,weight:number}[]=[]
      for(const [i,{aim,weight}] of order.entries()){
        const block={start:i,sum:(aim-i)*weight,weight}
        while(blocks.length){
          const prior=blocks.at(-1)!
          if(prior.sum/prior.weight<=block.sum/block.weight)break
          block.start=prior.start
          block.sum+=prior.sum
          block.weight+=prior.weight
          blocks.pop()
        }
        blocks.push(block)
      }
      for(const [k,block] of blocks.entries()){
        const offset=subject&&col===columns[0]?0:Math.max(0,Math.min(rows-col.length,Math.round(block.sum/block.weight)))
        const end=blocks[k+1]?.start??order.length
        for(let i=block.start;i<end;i++)order[i].n.row=i+offset
      }
    }
  }
}

/**
 * 学段内按最长先修链分层。同层全部放在一列，年级只影响列内顺序。
 * 跨学段的先修已在左边，无须在新学段中再占一列。
 */
export function placeNodes(lessons:Lesson[],folded:ReadonlySet<Stage>=new Set(),subject=false,pitch=stepY):Layout{
  const edge=subject?10:pad
  const members=new Map(lessons.map(l=>[l.id,l]))
  const ranks=new Map<string,{stage:number,depth:number}>()
  const opening=new Set<string>()
  function rank(l:Lesson):{stage:number,depth:number}{
    const existing=ranks.get(l.id)
    if(existing)return existing
    if(opening.has(l.id))throw Error('先修循环 '+l.id)
    opening.add(l.id)
    const parents=l.needs.map(k=>members.get(k)).filter(x=>!!x).map(rank)
    const stage=Math.max(stages.indexOf(l.stage),...parents.map(p=>p.stage))
    const depth=Math.max(0,...parents.filter(p=>p.stage===stage).map(p=>p.depth+1))
    const position={stage,depth}
    ranks.set(l.id,position)
    opening.delete(l.id)
    return position
  }
  const sections=stages.map(()=>[] as Lesson[][])
  for(const l of members.values()){
    const {stage,depth}=rank(l)
    const layers=sections[stage]
    if(!layers[depth])layers[depth]=[]
    layers[depth].push(l)
  }
  const byId=new Map<string,Cell>(),columns:Cell[][]=[],groups:Group[]=[]
  for(const [index,stage] of stages.entries()){
    const layers=sections[index]
    if(!layers.length)continue
    const count=layers.reduce((sum,layer)=>sum+layer.length,0)
    const first=columns.length
    const hidden=folded.has(stage)
    if(hidden){
      const cell={l:layers[0][0],x:0,y:0,col:first,row:0,folded:true,span:count,stage}
      columns.push([cell])
      for(const layer of layers)for(const l of layer)byId.set(l.id,cell)
    }else{
      for(const layer of layers){
        const col=columns.length
        layer.sort((a,b)=>year(a)-year(b))
        columns.push(layer.map((l,row)=>{
          const cell={l,x:0,y:0,col,row,folded:false,span:1,stage}
          byId.set(l.id,cell)
          return cell
        }))
      }
    }
    groups.push({stage,col:first,last:columns.length-1,folded:hidden,count})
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
  arrangeRows(columns,incoming,outgoing,rows,subject)
  const nodes=columns.flat().sort((a,b)=>a.col-b.col||a.row-b.row)
  for(const n of nodes){
    n.x=pad+half+n.col*stepX
    n.y=edge+pitch/2+n.row*pitch
  }
  const lines=connect([...edges.values()],columns,incoming,pitch,edge)
  return {nodes,byId,lines,groups,width:Math.max(0,columns.length-1)*stepX+tileWidth+2*pad,
    height:rows*pitch+2*edge}
}
