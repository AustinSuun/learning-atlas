import {test} from 'node:test'
import {strict as assert} from 'node:assert'
import {existsSync} from 'node:fs'
import {labGroups,labIndex} from '../src/labIndex'
import {labelGroups,cardTitle} from '../src/labels'
import {activeSubjects,school,forSubject} from '../src/core'
import {courseScope,searchIndex} from '../src/search'

test('动手课对应真实知识点，模块和标题齐全，每门学科都能动手',()=>{
  const seen=new Set<string>()
  const subjects=new Set<string>()
  for(const [module,items] of Object.entries(labGroups)){
    assert.ok(existsSync(new URL('../src/labs/'+module+'.tsx',import.meta.url)),module)
    for(const [id,title] of Object.entries(items)){
      const point=school.points.get(id)
      assert.ok(point,id)
      assert.ok(!seen.has(id),id)
      assert.equal(labIndex.get(id)?.title,title)
      assert.ok(title.trim().length>=4,id)
      seen.add(id)
      subjects.add(point.subject)
    }
  }
  assert.deepEqual(subjects,new Set(activeSubjects))
  assert.equal(seen.size,labIndex.size)
})

test('科技树短标题有效、同科无歧义，原课名保持可检索',()=>{
  const ids=labelGroups.flatMap(g=>Object.keys(g))
  assert.equal(ids.length,new Set(ids).size)
  for(const id of ids)assert.ok(school.points.has(id),id)
  for(const s of activeSubjects){
    const seen=new Set<string>()
    for(const point of forSubject(s).lessons){
      const text=cardTitle(point).trim()
      const name=text.normalize('NFKC').toLowerCase().replace(/\s/g,'')
      assert.ok(name.length&&text.length<=16,point.id+' '+text)
      assert.ok(!seen.has(name),s+' '+name)
      seen.add(name)
    }
  }
  const find=searchIndex([...school.ends.values()])
  for(const id of ['math-solid','language-mark-tone','physics-loop']){
    const point=school.points.get(id)!
    for(const q of [point.title,cardTitle(point),labIndex.get(id)?.title].filter((v):v is string=>!!v)){
      assert.ok(find(q).slice(0,5).some(l=>l.id===id),q)
    }
  }
  assert.equal(find('人工智能')[0].id,'major-080717t')
  assert.equal(find('大模型如何生成文字')[0].id,'cs-generate')
})

test('常见学科、学段和年级写法解析成可分享的课程范围',()=>{
  assert.deepEqual(courseScope('四年级数学'),{subject:'math',name:'数学',stage:'小学',grade:4})
  assert.deepEqual(courseScope('我想学小学 ４ 年级语文'),{subject:'language',name:'语文',stage:'小学',grade:4})
  assert.deepEqual(courseScope('初二物理'),{subject:'physics',name:'物理',stage:'初中',grade:8})
  assert.deepEqual(courseScope('学前数学'),{subject:'math',name:'数学',stage:'幼儿园',grade:0})
  assert.deepEqual(courseScope('数学六年级'),{subject:'math',name:'数学',stage:'小学',grade:6})
  assert.deepEqual(courseScope('九年级'),{stage:'初中',grade:9})
  assert.deepEqual(courseScope('小学科学'),{stage:'小学',grade:0,name:'科学',group:'科学'})
  assert.equal(courseScope('小学九年级数学'),undefined)
  assert.equal(courseScope('如何读懂函数图像'),undefined)
})
