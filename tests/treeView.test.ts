import {test} from 'node:test'
import {strict as assert} from 'node:assert'
import {graphPoint,padding,rowPitch,scales,scrollAt} from '../src/treeView'
import {pad,stepX,tileWidth} from '../src/layout'

test('指针下的知识点在缩放前后坐标一致，双指移动的中点也能跟随',()=>{
  const board={width:7446,height:644},size={w:1295,h:520}
  const scroll={x:1521,y:41},anchor={x:270,y:87}
  const point=graphPoint(board,size,1,scroll,anchor)
  for(const pos of [anchor,{x:305,y:113}]){
    const next=scrollAt(board,size,1.35,point,pos)
    const after=graphPoint(board,size,1.35,next,pos)
    assert.ok(Math.abs(after.x-point.x)+Math.abs(after.y-point.y)<.001)
  }
})

test('居中留白、边缘限位与全图比例',()=>{
  const small={width:480,height:140},size={w:1440,h:671}
  assert.deepEqual(padding(small,size,1),{x:480,y:265.5})
  assert.deepEqual(graphPoint(small,size,1,{x:0,y:0},{x:720,y:335.5}),{x:240,y:70})
  assert.deepEqual(scrollAt(small,size,1,{x:1200,y:900},{x:100,y:700}),{x:0,y:0})
  for(const board of [small,{width:7446,height:644},{width:3576,height:1924}]){
    const {minimum,fit,initial,maximum}=scales(board,size,true)
    assert.ok(board.width*fit<=size.w+.001&&board.height*fit<=size.h+.001)
    assert.ok(minimum<=fit&&minimum<=initial&&initial<=maximum)
  }
})

test('分屏优先保留六列，手机优先保留两列，卡片间留有连线路径',()=>{
  for(const [w,h,columns] of [[1295,520,6],[1440,671,7],[1920,850,9],[390,532,2],[320,428,2]]){
    const pitch=rowPitch(h)
    assert.ok(pitch>=104&&pitch<=152)
    const {initial}=scales({width:7446,height:6*pitch+20},{w,h},true)
    assert.ok(((columns-1)*stepX+tileWidth+pad)*initial<=w)
    assert.ok(initial>=(w<530 ? .61 : .8))
  }
})
