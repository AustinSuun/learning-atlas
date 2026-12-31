import {test} from 'node:test'
import {strict as assert} from 'node:assert'
import {placeNodes,tileWidth,tileHeight,type Layout} from '../src/layout'
import {school,activeSubjects,forSubject} from '../src/core'
import {stages,type Point,type Stage} from '../src/model'
import {includesGrade} from '../src/ages'

function check(list:Point[],fold:Stage[]=[],dense=true){
  const graph=placeNodes(list,new Set(fold),dense)
  const cells=new Set<string>()
  const expected=new Set<string>()
  for(const node of graph.nodes){
    const key=node.col+'-'+node.row
    assert.ok(!cells.has(key),node.l.id)
    cells.add(key)
    assert.ok(node.x>=tileWidth/2&&node.y>=tileHeight/2)
    assert.ok(node.x+tileWidth/2<=graph.width&&node.y+tileHeight/2<=graph.height)
  }
  for(const item of list){
    const n=graph.byId.get(item.id)!
    assert.ok(n,item.id)
    assert.equal(n.folded,fold.includes(n.stage))
    for(const pid of item.needs){
      const p=graph.byId.get(pid)
      if(!p||p===n)continue
      assert.ok(p.col<n.col,item.id+' ← '+pid)
      expected.add(p.l.id+'>'+n.l.id)
    }
  }
  for(const w of graph.lines){
    assert.ok(expected.delete(w.a+'>'+w.b),w.a+' → '+w.b)
    assert.ok(!/NaN|Infinity|undefined/.test(w.line))
  }
  assert.equal(expected.size,0)
  return graph
}

function visible(scope:Point[]){
  return [...new Set([...scope,...scope.flatMap(l=>l.needs.map(id=>school.points.get(id)!))])]
}

test('所有学科的整图、学段、年级和折叠图都保留真实方向，节点不重叠',()=>{
  for(const s of activeSubjects){
    const {lessons}=forSubject(s)
    const list=visible(lessons)
    check(list)
    check(list,[...stages])
    for(const stage of stages){
      const subset=visible(lessons.filter(l=>l.stage===stage))
      check(subset)
      check(subset,[stage])
    }
    for(let n=1;n<=9;n++)check(visible(lessons.filter(l=>includesGrade(l,n))))
  }
})

test('小学数学每个年级内部都有多列先修，能够分叉、汇合与还原',()=>{
  const maths=forSubject('math').lessons.filter(l=>l.stage==='小学')
  assert.ok(maths.length>=100)
  const graph=check(visible(maths))
  for(let grade=1;grade<=6;grade++){
    const nodes=maths.filter(l=>includesGrade(l,grade))
    const columns=new Set(nodes.map(n=>graph.byId.get(n.id)!.col))
    assert.ok(columns.size>=2&&columns.size<nodes.length)
    assert.ok(nodes.some(l=>l.needs.some(p=>nodes.some(n=>n.id===p))))
  }
  const collapsed=check(visible(maths),['小学'])
  assert.equal(collapsed.byId.get('math-add')!.span,maths.length)
  assert.equal(collapsed.byId.get('math-add'),collapsed.byId.get('math-carry'))
  assert.ok(graph.byId.get('math-add')!.col<graph.byId.get('math-carry')!.col)
  assert.ok(graph.byId.get('math-place-value')!.col<graph.byId.get('math-carry')!.col)
  assert.deepEqual(check(visible(maths)).lines,graph.lines)
})

// 每条曲线在相邻直线的转角内走圆角，检查控制点和直线段几何区间。
function checkWireClearance(graph:Layout){
  for(const line of graph.lines){
    const nums=line.line.match(/-?\d+(?:\.\d+)?/g)!.map(Number)
    for(let i=2;i<nums.length;i+=2){
      const [x,y,u,v]=nums.slice(i-2,i+2)
      for(const n of graph.nodes){
        if(n.l.id===line.a||n.l.id===line.b)continue
        const hit=Math.max(x,u)>n.x-tileWidth/2&&Math.min(x,u)<n.x+tileWidth/2&&
          Math.max(y,v)>n.y-tileHeight/2&&Math.min(y,v)<n.y+tileHeight/2
        assert.ok(!hit,line.a+' → '+line.b+' 穿过 '+n.l.id)
      }
    }
  }
}
test('紧凑、标准和宽松行距下，连线不穿过第三个知识点的卡片区域',()=>{
  for(const pitch of [104,112,152]){
    for(const s of activeSubjects)checkWireClearance(placeNodes(visible(forSubject(s).lessons),new Set(),true,pitch))
  }
})
test('每条目标路径均可单独展开',()=>{
  for(const goal of school.goals)check(school.plan(goal).all,[],false)
})
