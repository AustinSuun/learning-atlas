import {test} from 'node:test'
import {strict as assert} from 'node:assert'
import {createGraph,endpoints,studyTime} from '../src/graph'
import {school} from '../src/core'
import type {Catalogue,Point,Goal} from '../src/model'

function point(id:string,needs:string[]=[]):Point{
  return {id,title:id,unit:'单元',stage:'小学',grade:1,minutes:3,subject:'math',needs}
}
function pack(...lessons:Point[]):Catalogue{
  return {lessons,goals:[],timeline:[],books:[]}
}
const goal:Goal={id:'goal',title:'两条分支',description:'',task:'',subject:'math',targets:['left','right']}
const graph=createGraph({...pack(point('root'),point('one',['root']),point('two',['root']),point('left',['one']),point('right',['two'])),goals:[goal]})

test('拒绝重复、无效、循环和断开的知识点引用',()=>{
  assert.throws(()=>createGraph(pack(point('alpha'),point('alpha'))),/重复/)
  assert.throws(()=>createGraph(pack(point('broken id'))),/无效/)
  assert.throws(()=>createGraph(pack(point('alpha',['beta']),point('beta',['alpha']))),/循环/)
  assert.throws(()=>createGraph(pack(point('alpha',['missing']))),/不存在/)
  assert.throws(()=>createGraph(pack(point('alpha'),point('beta',['alpha','alpha']))),/重复/)
  assert.throws(()=>createGraph({...pack(),goals:[goal]}),/不存在/)
  assert.throws(()=>createGraph({...pack(),goals:[{...goal,targets:[]}]}),/终点/)
})

test('两条支路共用基础，跳过一个分支不误删另一个需要的知识',()=>{
  const base=graph.plan(goal)
  assert.equal(base.all.length,5)
  assert.equal(base.minutes,15)
  assert.deepEqual(base.usage.get('root')!.map(n=>n.id),['one','two'])
  const left=graph.plan(goal,new Set(['one']))
  assert.deepEqual(left.pending.map(l=>l.id),['root','left','two','right'])
  assert.equal(left.minutes,12)
  const skip=graph.plan(goal,new Set(),['one','two','left','right'])
  assert.deepEqual(skip.pending.map(l=>l.id),['left','right'])
  assert.deepEqual(skip.skipped.map(l=>l.id),['root','one','two'])
  assert.equal(graph.plan(goal).minutes,15)
  const done=graph.plan(goal,new Set(goal.targets))
  assert.equal(done.minutes,0)
  assert.equal(done.skipped.length,3)
  assert.equal(studyTime(130),'2 小时 10 分钟')
})

test('先修是硬约束，不因标注的学段或年级靠后而倒置',()=>{
  const harder={...point('late'),stage:'大学' as const}
  const end=point('target',['late'])
  const g=createGraph(pack(end,harder))
  assert.deepEqual(g.plan(end).pending.map(n=>n.id),['late','target'])
})

test('所有单课与复合目标的路径都无重复，先修在前，已会和跳过均可重算',()=>{
  for(const item of school.ends.values()){
    const plan=school.plan(item)
    const seen=new Set<string>()
    for(const n of plan.all){
      assert.ok(!seen.has(n.id),n.id)
      for(const prior of n.needs)assert.ok(seen.has(prior),item.id+' / '+prior)
      seen.add(n.id)
    }
    for(const id of endpoints(item))assert.ok(seen.has(id))
    assert.equal(plan.minutes,plan.all.reduce((n,l)=>n+l.minutes,0))
    assert.equal(school.plan(item,new Set(endpoints(item))).minutes,0,item.id)
    const early=school.plan(item,new Set(),Array.from(seen))
    assert.deepEqual(new Set(early.pending.map(l=>l.id)),new Set(endpoints(item)),item.id)
  }
})
