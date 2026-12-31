import {pad,stepX,tileWidth} from './layout'

export interface Position {x:number,y:number}
export interface Size {w:number,h:number}
export interface Extent {width:number,height:number}

// 只调整行间留白。相同的知识点在不同屏幕上仍处于相同的列、行。
export function rowPitch(h:number){
  return Math.max(104,Math.min(152,Math.round((h/.95-20)/6/4)*4))
}

export function scales(board:Extent,size:Size,subject:boolean){
  const {w,h}=size
  const fit=Math.min(w/board.width,h/board.height,1.1)
  const compact=w<530
  const fullColumns=Math.floor(((w-3)/.81-tileWidth-2*pad)/stepX)+1
  const columns=compact?2:Math.max(2,subject?fullColumns:Math.round(w/stepX))
  const width=(columns-1)*stepX+tileWidth+2*pad
  // 让最右一列露出完整卡片。小屏优先保留两列和可读的字号。
  const min=compact ? .61 : subject ? .79 : .92
  const natural=Math.min(1.08,Math.max(min,Math.min((w-3)/width,h/Math.min(board.height,subject?940:588))))
  const initial=fit>=natural*.9?fit:natural
  return {fit,natural,initial,minimum:Math.min(fit,.5),maximum:2}
}

export function padding(board:Extent,size:Size,zoom:number):Position{
  return {x:Math.max(0,(size.w-board.width*zoom)/2),y:Math.max(0,(size.h-board.height*zoom)/2)}
}

// 图比窗口小时会自动居中，缩放前后都要扣除相应的留白。
export function graphPoint(board:Extent,size:Size,zoom:number,scroll:Position,anchor:Position):Position{
  const inset=padding(board,size,zoom)
  return {x:(scroll.x+anchor.x-inset.x)/zoom,y:(scroll.y+anchor.y-inset.y)/zoom}
}
export function scrollAt(board:Extent,size:Size,zoom:number,point:Position,anchor:Position):Position{
  const inset=padding(board,size,zoom)
  return {
    x:Math.max(0,Math.min(board.width*zoom-size.w,point.x*zoom+inset.x-anchor.x)),
    y:Math.max(0,Math.min(board.height*zoom-size.h,point.y*zoom+inset.y-anchor.y)),
  }
}
