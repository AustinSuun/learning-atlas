import {useEffectEvent,useLayoutEffect,useRef,useState} from 'react'
import type {KeyboardEvent} from 'react'
import {graphPoint,padding,scales,scrollAt} from './treeView'
import type {Extent,Position,Size} from './treeView'
import {stepX} from './layout'

type Options={
  board:Extent,subject:boolean,reset:string,start:number,initial?:Position
}
type Mode='default'|'manual'|'fit'
type Target={zoom:number,scroll:Position}
type Viewport=Size&{outerW:number,outerH:number}
const origin={x:0,y:0}
const middle=({w,h}:Size)=>({x:w/2,y:h/2})

export function useTreeSize(){
  const viewport=useRef<HTMLDivElement>(null)
  const [measured,measure]=useState<Viewport>()
  const size=measured??{w:920,h:510,outerW:920,outerH:510}
  useLayoutEffect(()=>{
    const el=viewport.current!
    const update=()=>{
      const w=el.clientWidth,h=el.clientHeight,outerW=el.offsetWidth,outerH=el.offsetHeight
      if(w&&h)measure(last=>w===last?.w&&h===last.h&&outerW===last.outerW&&outerH===last.outerH?last:{w,h,outerW,outerH})
    }
    const observer=new ResizeObserver(update)
    observer.observe(el)
    update()
    return ()=>observer.disconnect()
  },[])
  return {viewport,measured,size}
}

export function useTreeView({board,subject,reset,start,initial}:Options,{viewport,measured,size}:ReturnType<typeof useTreeSize>){
  const [zoom,setZoom]=useState(1)
  const [view,setView]=useState(origin)
  const previous=useRef<{size:Viewport,reset:string,board:Extent}|undefined>(undefined)
  const desired=useRef<Position|null>(null)
  const lastScroll=useRef(origin)
  const mode=useRef<Mode>('default')
  const pending=useRef<Target|null>(null)
  const {fit,natural,initial:home,minimum,maximum}=scales(board,size,subject)
  const {x:side,y:top}=padding(board,size,zoom)
  const across=Math.max(2,Math.round(size.w/(stepX*zoom)))

  function readScroll(){
    const el=viewport.current!
    return {x:el.scrollLeft,y:el.scrollTop}
  }
  function sync({x,y}:Position){
    setView(old=>old.x===x&&old.y===y?old:{x,y})
  }
  function onScroll(){
    const el=viewport.current
    // 浏览器会在 ResizeObserver 之前按照新窗口强制截断旧图的滚动值。
    if(!el||el.clientWidth!==size.w||el.clientHeight!==size.h)return
    const {x,y}=readScroll()
    if(x!==lastScroll.current.x||y!==lastScroll.current.y)desired.current=null
    sync({x,y})
  }
  function scrollTo({x,y}:Position){
    viewport.current?.scrollTo(x,y)
    lastScroll.current=readScroll()
    sync(lastScroll.current)
  }
  // React 提交新尺寸后再定位，避免旧的滚动边界把放大后的中心截断。
  function jump(scale:number,scroll:Position){
    if(scale!==zoom){
      pending.current={zoom:scale,scroll}
      setZoom(scale)
    }else{
      pending.current=null
      scrollTo(scroll)
    }
  }
  function center(x:number,y:number,scale?:number){
    desired.current=null
    if(scale!==undefined)mode.current='manual'
    scale=Math.max(minimum,Math.min(maximum,scale??pending.current?.zoom??zoom))
    jump(scale,scrollAt(board,size,scale,{x,y},middle(size)))
  }
  function pointAt(anchor:Position){
    const next=pending.current
    return graphPoint(board,size,next?.zoom??zoom,next?.scroll??readScroll(),anchor)
  }
  function changeZoom(value:number,anchor=middle(size),point=pointAt(anchor),intent:Mode='manual'){
    const scale=Math.max(minimum,Math.min(maximum,value))
    desired.current=null
    mode.current=intent
    jump(scale,scrollAt(board,size,scale,point,anchor))
  }
  function fitAll(){changeZoom(fit,middle(size),origin,'fit')}
  function snapshot(){
    const point=pointAt(middle(size))
    return {reset,zoom,mode:mode.current,x:point.x/board.width,y:point.y/board.height}
  }
  function restore(saved?:ReturnType<typeof snapshot>){
    desired.current=null
    if(!saved||saved.reset!==reset){
      mode.current='default'
      jump(home,initial?scrollAt(board,size,home,initial,middle(size)):{x:start*stepX*home,y:0})
      return
    }
    mode.current=saved.mode
    const scale=saved.mode==='fit'?fit:Math.max(minimum,Math.min(maximum,saved.zoom))
    const point={x:saved.x*board.width,y:saved.y*board.height}
    jump(scale,scrollAt(board,size,scale,point,middle(size)))
  }
  function onKeyDown(e:KeyboardEvent){
    if(e.altKey||e.ctrlKey||e.metaKey)return
    if(e.key==='+'||e.key==='=')changeZoom(zoom+.12)
    else if(e.key==='-'||e.key==='_')changeZoom(zoom-.12)
    else if(e.key==='0')changeZoom(1)
    else if(e.key.toLowerCase()==='f')fitAll()
    else return
    e.preventDefault()
  }

  useLayoutEffect(()=>{
    if(!measured)return
    const prior=previous.current
    previous.current={size,reset,board}
    if(!prior||prior.reset!==reset){
      restore()
      return
    }
    const resized=prior.size.outerW!==size.outerW||prior.size.outerH!==size.outerH
    const barsOnly=!resized&&(prior.size.w!==size.w||prior.size.h!==size.h)
    const preserve=mode.current==='manual'||(resized&&size.outerW===prior.size.outerW)
    const scale=mode.current==='fit'?fit:preserve?Math.max(minimum,Math.min(maximum,zoom)):home
    // 鼠标下的点已按上一次操作定位。仅滚动条显隐时保持左上角，无需再按新窗口居中。
    if(barsOnly&&mode.current==='manual'){
      jump(scale,view)
      return
    }
    // 全屏可能让某个方向暂时无需滚动。保留原来的中心，直到用户再次移动视野。
    if(!resized)desired.current=null
    if(!desired.current){
      const p=graphPoint(prior.board,prior.size,zoom,view,middle(prior.size))
      desired.current={x:view.x<1?0:p.x/prior.board.width,y:view.y<1?0:p.y/prior.board.height}
    }
    const point={x:desired.current.x*board.width,y:desired.current.y*board.height}
    jump(scale,scrollAt(board,size,scale,point,middle(size)))
  },[measured,reset,board.width,board.height])
  useLayoutEffect(()=>{
    if(pending.current?.zoom===zoom){
      const {scroll}=pending.current
      pending.current=null
      scrollTo(scroll)
    }
  })

  const wheel=useEffectEvent((e:WheelEvent)=>{
    if(e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.deltaY)return
    if(!e.cancelable)return
    e.preventDefault()
    const r=viewport.current!.getBoundingClientRect()
    const anchor={x:e.clientX-r.left,y:e.clientY-r.top}
    const pixels=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?size.h:1)
    const step=Math.max(-.25,Math.min(.25,-pixels*(e.ctrlKey ? .009 : .0015)))
    changeZoom((pending.current?.zoom??zoom)*Math.exp(step),anchor)
  })
  const pinch=useRef<{point:Position,distance:number,zoom:number}|null>(null)
  const touch=useEffectEvent((e:TouchEvent)=>{
    if(e.touches.length!==2){pinch.current=null;return}
    if(e.cancelable)e.preventDefault()
    const [a,b]=[e.touches[0],e.touches[1]]
    const r=viewport.current!.getBoundingClientRect()
    const anchor={x:(a.clientX+b.clientX)/2-r.left,y:(a.clientY+b.clientY)/2-r.top}
    const distance=Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY))
    if(!pinch.current){
      pinch.current={distance,zoom,point:pointAt(anchor)}
      return
    }
    const start=pinch.current
    changeZoom(start.zoom*distance/start.distance,anchor,start.point)
  })
  useLayoutEffect(()=>{
    if(!subject)return
    const el=viewport.current!
    const onWheel=(e:WheelEvent)=>wheel(e)
    const onTouch=(e:TouchEvent)=>touch(e)
    const events=['touchstart','touchmove','touchend','touchcancel'] as const
    el.addEventListener('wheel',onWheel,{passive:false})
    for(const name of events)el.addEventListener(name,onTouch,{passive:false})
    return ()=>{
      el.removeEventListener('wheel',onWheel)
      for(const name of events)el.removeEventListener(name,onTouch)
    }
  },[subject])

  return {viewport,view,size,zoom,side,top,across,natural,minimum,maximum,center,changeZoom,fitAll,snapshot,restore,onScroll,onKeyDown}
}
