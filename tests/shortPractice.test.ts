import {test} from 'node:test'
import assert from 'node:assert/strict'
import {blank,recordAttempt} from '../src/progress'
import {practiceQueue} from '../src/roundReview'

test('两种练习都错时各有一道题，旧复习记录保留。做对一题不移走另一题',()=>{
  let p=blank()
  p.review=['physics-loop']
  const id='math-add'
  p=recordAttempt(p,id,'base','retry',10)
  p=recordAttempt(p,id,'transfer','retry',20)
  const batch=practiceQueue(p,'review')
  assert.deepEqual(batch.map(x=>x.id),['physics-loop',id,id])
  assert.deepEqual(batch.map(x=>x.round),['base','base','transfer'])
  assert.equal(practiceQueue(p,'review','math').length,2)
  p=recordAttempt(p,id,'base','revised',30)
  assert.deepEqual(practiceQueue(p,'review','math'),[{id,round:'transfer',at:20}])
  assert.equal(practiceQueue(p,'learnt').length,0)
  assert.equal(batch.length,3)
  p=recordAttempt(p,id,'transfer','hint',40)
  assert.equal(practiceQueue(p,'review','math').length,0)
  assert.deepEqual(practiceQueue(p,'learnt'),[{id,round:'base',at:40}])
})

test('温习时自己标记的先做原题，做对过原题的先换情境，刚温习过的自动排到后面',()=>{
  let p=blank()
  p.learnt['math-count']={how:'self',at:1}
  p.learnt['math-shape']={how:'quiz',at:2}
  p=recordAttempt(p,'math-add','base','right',3)
  assert.deepEqual(practiceQueue(p,'learnt').map(r=>r.round),['base','transfer','transfer'])
  p=recordAttempt(p,'math-count','base','right',4)
  p=recordAttempt(p,'math-shape','transfer','right',5)
  assert.deepEqual(practiceQueue(p,'learnt').map(r=>r.id),['math-add','math-count','math-shape'])
  assert.deepEqual(practiceQueue(p,'learnt').map(r=>r.round),['transfer','transfer','base'])
  assert.equal(practiceQueue(p,'learnt','physics').length,0)
})
