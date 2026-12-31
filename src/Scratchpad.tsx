import {useRef,useState,type PointerEvent} from 'react'
import {Check, RotateCcw, Trash2, Undo2} from 'lucide-react'

const inks=[['蓝色','#284cba'],['红色','#ce4748'],['绿色','#117e66']]
interface Stroke {path:string,ink:string}
interface Active {pointer:number,stroke:Stroke,x:number,y:number}

// 画布的坐标与实际 CSS 宽高分开，旋转手机或改变窗口宽度不会丢下已画的线。
// 不读写本地存储，不截屏，也不把笔迹传给批改器。
export function Scratchpad(){
  const [pen,choose]=useState(0)
  const [marks,set]=useState<Stroke[]>([])
  const [cleared,restore]=useState<Stroke[]>([])
  const active=useRef<Active|null>(null)
  const temp=useRef<SVGPathElement>(null)
  function position(e:PointerEvent<SVGSVGElement>){
    const box=e.currentTarget.getBoundingClientRect()
    return {x:Math.round((e.clientX-box.left)*600/box.width),y:Math.round((e.clientY-box.top)*300/box.height)}
  }
  function begin(e:PointerEvent<SVGSVGElement>){
    if(e.button!==0||!e.isPrimary||active.current)return
    e.currentTarget.setPointerCapture(e.pointerId)
    const {x,y}=position(e)
    const stroke={path:'M'+x+' '+y+'l.01 .01',ink:inks[pen][1]}
    active.current={pointer:e.pointerId,stroke,x,y}
    temp.current?.setAttribute('d',stroke.path)
  }
  function draw(e:PointerEvent<SVGSVGElement>){
    const m=active.current
    if(!m||e.pointerId!==m.pointer)return
    const {x,y}=position(e)
    if(m.x===x&&m.y===y)return
    m.stroke.path+='L'+x+' '+y
    m.x=x
    m.y=y
    temp.current?.setAttribute('d',m.stroke.path)
  }
  function finish(e:PointerEvent<SVGSVGElement>){
    const m=active.current
    if(!m||m.pointer!==e.pointerId)return
    active.current=null
    temp.current?.removeAttribute('d')
    set(prev=>[...prev,m.stroke])
    if(cleared.length)restore([])
  }

  return <div className="scratch">
    <div className="scratch-tools">
      <div role="group" aria-label="选择画笔">
        {inks.map(([label,ink],index)=><button type="button" key={ink} title={label+'笔'} aria-label={label+'笔'}
          aria-pressed={pen===index} onClick={()=>choose(index)}><span style={{background:ink}}>{pen===index&&<Check size={16}/>}</span></button>)}
      </div>
      <div>
        <button type="button" disabled={!marks.length&&!cleared.length} onClick={()=>{
          if(cleared.length){set(cleared);restore([])}
          else set(marks.slice(0,-1))
        }}>{cleared.length?<><RotateCcw size={16}/>还原</>:<><Undo2 size={16}/>撤销</>}</button>
        <button type="button" disabled={!marks.length} onClick={()=>{restore(marks);set([])}}><Trash2 size={15}/>清空</button>
      </div>
    </div>
    <svg viewBox="0 0 600 300" preserveAspectRatio="none" fill="none" role="img" aria-label="草稿纸，可以用手指或鼠标画图"
      onPointerDown={begin} onPointerMove={draw} onPointerUp={finish} onLostPointerCapture={finish}
      onPointerCancel={finish} onContextMenu={e=>e.preventDefault()}>
      <g strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        {marks.map(({ink,path},i)=><path key={i} d={path} stroke={ink}/>)}
        <path ref={temp} stroke={inks[pen][1]}/>
      </g>
    </svg>
    <p>点一下画一个点，拖动能画线。草稿只留在本页。</p>
  </div>
}
