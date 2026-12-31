import {solutions} from '../content/solutions'
import {guides} from '../content/coaching'
import {test} from 'node:test'
import {strict as assert} from 'node:assert'
import katex from 'katex'
import {content} from '../content/school'
import {school,subjectGoals,degreeGoals,activeSubjects,forSubject} from '../src/core'
import {grades} from '../src/ages'
import {stages,type ReaderData,type Challenge} from '../src/model'
import {subjects} from '../src/subjects'
import {schoolRows} from '../src/curriculum'
import {separate} from '../tools/package-school'
import catalog from '../content/catalog/majors.json'
import {tracks} from '../content/majors/tracks'
import {bridges} from '../content/majors'

test('每个知识点都有问题、讲解、例子、三种不同答案、解析与多源定位',()=>{
  const ids=new Map(content.books.map(b=>[b.id,b]))
  const check=(url:string)=>assert.match(new URL(url).protocol,/^https?:$/,url)
  for(const book of content.books){
    assert.ok([book.title,book.author,book.note,book.edition].every(s=>s.trim().length),book.id)
    check(book.url)
  }
  for(const l of content.lessons){
    assert.ok(!!l.hook&&[l.hook,l.title,l.unit,l.body,l.example,...l.quiz].every(s=>s.trim().length),l.id)
    assert.equal(l.quiz.length,5,l.id)
    assert.equal(new Set(l.quiz.slice(1,4).map(a=>a.normalize('NFKC').trim())).size,3,l.id)
    assert.ok(Number.isInteger(l.minutes)&&l.minutes>0,l.id)
    assert.ok(subjects.includes(l.subject)&&stages.includes(l.stage),l.id)
    assert.ok(new Set(l.refs.map(r=>r[0])).size>=2,l.id)
    for(const [code,section,url] of l.refs){
      assert.ok(ids.has(code)&&section.trim(),l.id+' / '+code)
      if(url)check(url)
    }
    if(['小学','初中'].includes(l.stage)){
      assert.ok(l.grade,l.id)
      const [a,b]=grades(l)!
      assert.ok(Number.isInteger(a)&&Number.isInteger(b)&&a<=b,l.id)
      assert.ok(l.stage==='小学'?a>=1&&b<=6:a>=7&&b<=9,l.id)
    }
    for(const id of l.needs){
      const earlier=school.points.get(id)!
      assert.ok(stages.indexOf(earlier.stage)<=stages.indexOf(l.stage),l.id+' ← '+id)
      assert.ok((grades(earlier)?.[0]??0)<=(grades(l)?.[0]??12),l.id+' ← '+id)
    }
  }
})

test('学科脉络、学段目录和独立目标均能回到真实短课',()=>{
  assert.deepEqual(activeSubjects,subjects)
  for(const s of subjects){
    const d=forSubject(s)
    assert.ok(d.timeline.length>0&&d.goals.length>0,s)
    for(const t of d.timeline){
      assert.equal(school.points.get(t.lesson)?.subject,s,t.title)
      assert.ok(t.time&&t.title&&t.body,t.lesson)
    }
  }
  for(const stage of stages.slice(0,4)){
    if(stage==='大学')continue
    const groups=schoolRows(stage)
    if(stage==='幼儿园')assert.equal(groups.length,5)
    const fromMenu=groups.flatMap(g=>g.courses.flatMap(c=>c.list.map(l=>l.id))).sort()
    const fromPack=content.lessons.filter(l=>l.stage===stage).map(l=>l.id).sort()
    assert.deepEqual(fromMenu,fromPack)
  }
  const used=new Set(subjectGoals.flatMap(g=>school.plan(g).all.map(l=>l.id)))
  assert.deepEqual(content.lessons.filter(l=>!used.has(l.id)).map(l=>l.id),[])
})

test('2026 本科目录的每个专业均有独立任务，每个专业方向均有可学的起点',()=>{
  const codes=catalog.items.map(m=>m.code)
  assert.equal(codes.length,883)
  assert.equal(new Set(catalog.items.map(m=>m.categoryCode)).size,13)
  assert.equal(new Set(catalog.items.map(m=>m.groupCode).filter(Boolean)).size,92)
  assert.deepEqual(Object.keys(tracks).sort(),codes.sort())
  assert.equal(degreeGoals.size,codes.length)
  const full=new Map(content.goals.filter(g=>g.major).map(g=>[g.major!.code,g]))
  for(const k of ['task','title'] as const)assert.equal(new Set([...full.values()].map(v=>v[k])).size,codes.length)
  for(const m of catalog.items){
    const goal=degreeGoals.get(m.code)!
    assert.equal(goal.major?.name,m.name)
    assert.equal(goal.id,'major-'+m.code.toLowerCase())
    assert.ok(goal.targets.length>=1&&goal.targets.length<=4,m.code)
    assert.ok([goal.title,goal.description,full.get(m.code)!.task].every(s=>s.trim()),m.code)
  }
  const groups=new Set(catalog.items.map(m=>m.groupCode||m.categoryCode))
  assert.deepEqual(Object.keys(bridges).sort(),[...groups].sort())
  for(const {focus,question,picks} of Object.values(bridges)){
    assert.ok(focus&&question)
    assert.equal(picks.length,3)
    assert.equal(new Set(picks.map(([id])=>id)).size,3)
    for(const [id,why] of picks)assert.ok(why&&school.ends.has(id),id)
  }
})

test('课堂和目标中的数学公式能以受限 KaTeX 解析',()=>{
  const fields=content.lessons.flatMap(l=>[l.hook??'',l.body,l.example,...l.quiz,...guides[l.id].flat()])
  fields.push(...content.goals.flatMap(g=>[g.description,g.task,solutions[g.id]]))
  let count=0
  for(const value of fields){
    assert.ok(typeof value==='string')
    for(const part of value.match(/\$[^$\n]+\$|\x60[^\x60\n]+\x60/g)??[]){
      if(!part.startsWith('$'))continue
      assert.doesNotThrow(()=>katex.renderToString(part.slice(1,-1),{throwOnError:true,strict:'ignore',trust:false}),part)
      count++
    }
  }
  assert.ok(count>1000)
})

test('发布后按学科分包仍能还原每一课、引用和搜索正文，首页不包含题库',()=>{
  const files=separate(content,solutions,guides)
  const tasks=files as unknown as Record<string,Record<string,Challenge>>
  assert.deepEqual(Object.keys(solutions).sort(),content.goals.map(g=>g.id).sort())
  assert.equal(files.catalogue.goals.length,content.goals.length)
  for(const [i,goal] of files.catalogue.goals.entries()){
    assert.ok(!('task' in goal||'solution' in goal))
    const check=tasks['challenge-'+goal.subject][goal.id]
    assert.deepEqual({...goal,task:check.task},content.goals[i])
    assert.equal(files.text[goal.id],check.task)
    assert.equal(check.solution,solutions[goal.id])
    assert.ok(check.solution.trim().length>=10&&check.solution!==check.task,goal.id)
  }
  const data=files as unknown as Record<string,ReaderData>
  assert.equal(files.catalogue.lessons.length,content.lessons.length)
  for(const [i,point] of files.catalogue.lessons.entries()){
    assert.ok(!('quiz' in point||'body' in point||'refs' in point||'guide' in point))
    const unit=data[point.subject]
    const {guide,...detail}=unit.lessons[point.id]
    assert.deepEqual(guide,guides[point.id])
    assert.deepEqual({...point,...detail},content.lessons[i])
    assert.equal(files.text[point.id],detail.body+detail.example)
    for(const [id] of detail.refs)assert.deepEqual(unit.sources[id],school.books.get(id))
  }
})
