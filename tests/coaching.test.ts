import {test} from 'node:test'
import {strict as assert} from 'node:assert'
import {content} from '../content/school'
import {guides} from '../content/coaching'
import {blank,parseProgress,recordAttempt,reviewQueue} from '../src/progress'
import {familyRows,reviewLink} from '../src/companionship'
import {numberAnswer} from '../src/numberAnswer'

test('每节课的基础提示、两种纠偏、换题和陪学都有对应内容，重新出题没有复用题干',()=>{
  assert.deepEqual(Object.keys(guides).sort(),content.lessons.map(l=>l.id).sort())
  const prior=new Map<string,string>()
  // 如 Python strip() 题，词内的一格空白影响输出，不能抹去。
  const normalize=(v:string)=>v.trim().normalize('NFKC').replace(/\s+/g,' ')
  for(const {id,quiz} of content.lessons){
    const guide=guides[id]
    assert.equal(guide.length,7,id)
    const [hint,a,b,transfer,ask,listen,clues]=guide
    assert.equal(transfer.length,5,id)
    assert.equal(clues.length,3,id)
    assert.ok(guide.flat().every(s=>typeof s==='string'&&s.trim().length),id)
    assert.equal(new Set([hint,a,b,ask,listen,...clues].map(normalize)).size,8,id+' 两道练习需要各自的提示和纠偏')
    assert.equal(new Set(transfer.slice(1,4).map(normalize)).size,3,id)
    for(const [q,which] of [[quiz,'原题'],[transfer,'换题']] as const){
      const text=normalize(q[0])
      assert.ok(!prior.has(text),id+' '+which+' 与 '+prior.get(text)+' 题干相同')
      prior.set(text,id)
      const numeric=numberAnswer(q)
      if(numeric)for(const index of [1,2,3])assert.equal(numeric.check(q[index]),index,id+which)
    }
  }
})

test('填数保留精度、带符号小数和单位，不把编号、有效数字或异单位比较改成填数',()=>{
  const n=numberAnswer(['水温是多少？','−3.5 ℃','0 ℃','1.2 ℃','略'])!
  assert.equal(n.suffix,'℃')
  assert.equal(n.check(' －０３．５０℃ '),1)
  assert.equal(n.check('-0'),2)
  assert.equal(n.check('1.20000000000000001'),-1)
  assert.equal(n.check(''),undefined)
  assert.equal(n.check('3米'),undefined)
  assert.equal(n.check('-'),undefined)
  assert.equal(n.check('0x10'),undefined)
  assert.equal(numberAnswer(['编号是？','1','2','3','略']),undefined)
  assert.equal(numberAnswer(['选哪一项？','012','0012','1200','略']),undefined)
  assert.equal(numberAnswer(['保留两位小数','1.00','1.12','1.10','略']),undefined)
  assert.equal(numberAnswer(['哪个长度大？','1 km','50 m','600 m','略']),undefined)
})

test('分数按数值核对，接受同值写法，保留约分和拍号题的原始形式',()=>{
  const lesson=(id:string)=>content.lessons.find(l=>l.id===id)!.quiz
  const sum=numberAnswer(lesson('math-fraction-sum'))!
  assert.equal(sum.fraction,true)
  for(const val of ['6/8','３／４',' 9 / 12 ','.75','0.7500'])assert.equal(sum.check(val),1)
  for(const val of ['-','1/0','1/-3','1/','1/2/3','0.3/2','米','/4'])assert.equal(sum.check(val),undefined)
  assert.equal(sum.check('1/3'),2)
  assert.equal(sum.check('0.125'),3)
  assert.equal(sum.check('0.74999999999999999999999'),-1)
  const slope=numberAnswer(guides['math-slope'][3])!
  assert.equal(slope.signed,true)
  assert.equal(slope.check('−2/4'),1)
  assert.equal(slope.check('-.50'),1)
  assert.equal(slope.check('２／４'),2)
  assert.equal(slope.check('0.50'),2)
  assert.equal(slope.check('-4/2'),3)
  assert.equal(numberAnswer(['哪个写法合适？','1/2','2/4','1/3','略']),undefined)
  for(const id of ['math-fraction','math-reduce','music-time'])assert.equal(numberAnswer(lesson(id)),undefined)
})

test('基础与换题各有一次最近结果，换题答错不撤销基础进度，复习入口不会指错题',()=>{
  const id='math-add'
  const answer=(p:ReturnType<typeof blank>,round:'base'|'transfer',right:boolean,at:number)=>recordAttempt(p,id,round,right?'right':'retry',at)
  const first=answer(blank(),'base',false,1)
  assert.deepEqual(reviewQueue(first),[id])
  const second=answer(first,'transfer',false,2)
  assert.deepEqual(reviewQueue(second),[id])
  assert.ok(!reviewLink(second,id).includes('practice=transfer'))
  const fixed=answer(second,'base',true,3)
  assert.equal(fixed.learnt[id].how,'quiz')
  assert.equal(fixed.practice[id].base?.result,'revised')
  assert.deepEqual(reviewQueue(fixed),[id])
  assert.match(reviewLink(fixed,id),/practice=transfer/)
  const extra=answer(fixed,'transfer',true,4)
  assert.equal(extra.practice[id].transfer?.result,'revised')
  assert.deepEqual(extra.learnt[id],fixed.learnt[id])
  assert.deepEqual(reviewQueue(extra),[])
  assert.deepEqual(parseProgress(JSON.stringify(extra)),extra)
  assert.equal(first.practice[id].base?.result,'retry')
  assert.equal(familyRows(extra)[0].fact,'再试一次，答对了')
})

test('旧备份、无效练习数据及共用设备上的陪学记录不会凭空生成答题或独立完成证据',()=>{
  const id='math-classify'
  const p=blank()
  p.review=[id]
  const legacy=parseProgress(JSON.stringify({...p,practice:undefined}))
  assert.deepEqual(legacy.practice,{})
  const back=recordAttempt(recordAttempt(legacy,id,'transfer','retry',1),id,'transfer','right',2)
  assert.deepEqual(reviewQueue(back),[id])
  const parsed=parseProgress(JSON.stringify({...p,review:[],practice:{unknown:{base:{at:2,result:'right'}},[id]:{
    base:{at:-1,result:'right'},transfer:{at:1,result:'mystery'}}}}))
  assert.deepEqual(parsed.practice,{})
  parsed.recent=[{id:'cs-generate',lesson:id,at:10}]
  assert.equal(familyRows(parsed)[0].fact,'打开过这节课')
  parsed.learnt[id]={at:15,how:'self'}
  assert.equal(familyRows(parsed)[0].fact,'自己标记为已会')
  const shown=recordAttempt(parsed,id,'base','solution',20)
  assert.match(familyRows(shown)[0].fact,/看过解法/)
  assert.equal(familyRows(shown)[0].href,'#/learn/math-classify?for=cs-generate')
  assert.match(familyRows(recordAttempt(parsed,id,'base','hint',25))[0].fact,/提示/)
})

test('陪学小记单独保留，旧备份和错误字段不会写入无关内容',()=>{
  const restored=parseProgress(JSON.stringify({...blank(),memories:{
    'math-count':{text:'我再试一次',at:45},
    'math-add':{text:' ',at:36},'math-divisors':{text:'长'.repeat(210),at:17},
    invalid:{text:'旧记录',at:1},'physics-loop':{text:'坏日期',at:-1},
  }}))
  assert.deepEqual(restored.memories,{'math-count':{text:'我再试一次',at:45}})
  assert.equal(familyRows(restored)[0].fact,'留下了陪学小记')
  assert.deepEqual(restored.learnt,{})
  assert.deepEqual(parseProgress(JSON.stringify({...restored,memories:undefined})).memories,{})
})
