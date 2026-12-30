import {test} from 'node:test'
import {strict as assert} from 'node:assert'
import {gradeLabel,ageLabel,includesGrade} from '../src/ages'
import {lessonLink,mapLink,parseRoute} from '../src/route'
import {blank,parseProgress} from '../src/progress'
import {school} from '../src/core'
import {searchIndex,clean} from '../src/search'
import {battery,contrast,meanSquare,profit,step,update} from '../src/labs/models'

test('六岁入学的年龄为范围，九年级可见，高中和大学不标',()=>{
  assert.equal(gradeLabel({stage:'小学',grade:1},true),'小学一年级 · 约 6–7 岁')
  assert.equal(gradeLabel({stage:'初中',grade:9}),'九年级 · 约 14–15 岁')
  assert.equal(gradeLabel({stage:'初中',grade:[7,8]}),'7–8 年级 · 约 12–14 岁')
  assert.equal(gradeLabel({stage:'幼儿园'}),'幼儿园 · 约 3–6 岁')
  assert.equal(gradeLabel({stage:'高中'}),'高中')
  assert.equal(gradeLabel({stage:'大学'}),'大学')
  assert.equal(ageLabel(6),'约 11–12 岁')
  assert.ok(includesGrade(school.points.get('math-carry')!,1))
})

test('中文学段和分享用的目标参数可往返',()=>{
  const r=parseRoute(mapLink('math','graph','小学',5))
  assert.equal(r.subject,'math')
  assert.equal(r.params.get('stage'),'小学')
  assert.equal(r.params.get('grade'),'5')
  const l=parseRoute(lessonLink('math-count','cs-generate'))
  assert.equal(l.params.get('for'),'cs-generate')
  assert.equal(parseRoute('#/map/__proto__').subject,'math')
})

test('进度备份只恢复当前课程和当前路径上的合法节点',()=>{
  const state=blank()
  state.learnt['math-count']={at:4,how:'quiz'}
  state.learnt['unknown-id']={at:1,how:'self'}
  state.saved=['math-count','math-count','unknown-id','major-080717t']
  state.review=['math-add','invalid']
  state.drafts={'math-goal-grocery':{text:'甲 162 元',at:10},'math-count':{text:'短课不是挑战',at:20},'no-such-task':{text:'无效草稿',at:30}}
  state.recent=[{id:'math-add',lesson:'math-count',at:5},{id:'invalid',lesson:'math-count',at:6}]
  state.exemptions={'math-add':['math-count','math-add','unknown-id','cs-token']}
  const restored=parseProgress(JSON.stringify(state))
  assert.deepEqual(restored.learnt,{'math-count':{at:4,how:'quiz'}})
  assert.deepEqual(restored.saved,['math-count','major-080717t'])
  assert.deepEqual(restored.review,['math-add'])
  assert.deepEqual(restored.exemptions,{'math-add':['math-count']})
  assert.equal(restored.recent.length,1)
  assert.deepEqual(restored.drafts,{'math-goal-grocery':{text:'甲 162 元',at:10}})
  assert.deepEqual(parseProgress(JSON.stringify({...state,drafts:undefined})).drafts,{})
  assert.throws(()=>parseProgress('{"version":3}'))
  assert.throws(()=>parseProgress('not json'))
  assert.deepEqual(parseProgress(JSON.stringify(restored)),restored)
})

test('口语、专业代码与标题都能检索，空问题不会显示全量内容',()=>{
  const find=searchIndex([...school.ends.values()])
  assert.equal(clean('我想学会 ＡＩ！'),'ai')
  assert.equal(find('我想学会开店卖多少杯才回本')[0].id,'economics-breakeven')
  assert.equal(find('大模型')[0].id,'cs-generate')
  assert.equal(find('080717T')[0].id,'major-080717t')
  assert.ok(find('梯度下降').slice(0,10).some(g=>g.id==='math-descent'))
  assert.deepEqual(find('  '),[])
  assert.deepEqual(find('zzzzzzzzz'),[])
})

test('互动练习的数值、边界与反例',()=>{
  assert.deepEqual(profit(1200,10,4,200),{margin:6,limit:200,net:0})
  assert.equal(profit(21,9,4,5).limit,5)
  assert.equal(profit(20,3,3,9).limit,null)
  assert.equal(battery(10000,3.7,80,10).hours.toFixed(2),'2.96')
  assert.equal(meanSquare(2,3),0)
  assert.ok(update(3,.1).next<9)
  assert.ok(update(3,1.1).next>9)
  assert.equal(step('清晨的',.6)?.token,'雨')
  assert.equal(step('清晨的',1),undefined)
  assert.equal(step('不存在',.4),undefined)
  assert.equal(contrast('#000000','#ffffff'),21)
  assert.equal(contrast('#aaaaaa','#aaaaaa'),1)
})
