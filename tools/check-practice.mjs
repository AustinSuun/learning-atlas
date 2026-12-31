// 使用构建后的真实界面验证随机选项与针对性反馈。每批课使用临时浏览器记录。
import {chromium} from '@playwright/test'
import {existsSync,readFileSync,readdirSync} from 'node:fs'
import {preview} from 'vite'

const dir='dist/courses/'
const names=readdirSync(dir)
function bundle(key){
  const file=names.find(n=>n.startsWith(key+'-')&&/^[a-f0-9]{12}\.json$/.test(n.slice(key.length+1)))
  if(!file)throw Error('缺少 '+key+'，请先构建网站')
  return JSON.parse(readFileSync(dir+file,'utf8'))
}
const cache=new Map()
const family=process.argv.includes('--family')
const ids=process.argv.slice(2).filter(s=>s!=='--family')
const entries=bundle('catalogue').lessons.filter(l=>!ids.length||ids.includes(l.id)).map(({id,title,subject})=>{
  if(!cache.has(subject))cache.set(subject,bundle(subject).lessons)
  const {guide,quiz}=cache.get(subject)[id]
  return {id,title,quiz,guide}
})
if(!entries.length||ids.some(id=>!entries.some(l=>l.id===id)))throw Error('请提供有效的课程 ID，或不带参数检查全站。')

async function check({batch,family}){
  const errors=[]
  const before=family?JSON.stringify(localStorage):''
  const waitFor=async(condition,what)=>{
    const start=performance.now()
    while(!condition()){
      if(performance.now()-start>15000)throw Error(what)
      await new Promise(r=>setTimeout(r,5))
    }
  }
  const read=node=>{
    const copy=node?.cloneNode(true)
    if(!copy)return ''
    for(const formula of copy.querySelectorAll('.formula')){
      formula.replaceWith('$'+formula.querySelector('annotation')?.textContent+'$')
    }
    return copy.textContent
  }
  const text=(parent,selector)=>read(parent.querySelector(selector))
  const clean=s=>s.replace(/\x60([^\x60\n]+)\x60/g,'$1').replace(/\r?\n+/g,'').trim()
  function equal(got,expected){
    if(clean(got)!==clean(expected))throw Error('显示「'+got+'」，预期「'+expected+'」')
  }
  const click=async el=>{
    if(!el||el.disabled)throw Error('没有找到可操作的按钮')
    el.click()
    await Promise.resolve()
  }
  function layout(){
    if(document.documentElement.scrollWidth>innerWidth+1)throw Error('横向溢出')
    const dialog=document.querySelector('dialog[open]')
    if(family&&(!dialog||dialog.scrollWidth>dialog.clientWidth+1))throw Error('陪学预览未打开或横向溢出')
    if(document.querySelector('.katex-error'))throw Error('公式渲染失败')
  }
  for(const {id,title,quiz,guide} of batch){
    let stage='加载'
    try{
      if(family){
        location.hash='#/me/family?try='+id
        const menu=()=>document.querySelector('dialog[open] [data-preview="'+id+'"]')
        await waitFor(menu,'预演没有打开')
        stage='讲解与提问'
        await click(menu().querySelector('button:nth-last-child(2)'))
        const reading=()=>document.querySelector('dialog .preview-reading')
        await waitFor(()=>reading()?.querySelector('h3')?.textContent===title&&reading().offsetWidth,'讲解没有打开')
        const details=reading().querySelector('details')
        equal(text(reading(),'.talk-line'),'“'+guide[4]+'”')
        details.open=true
        equal(text(details,'p'),guide[5])
        for(const selector of ['.lesson-text','.example']){
          if(!reading().querySelector(selector)?.textContent.trim())throw Error('缺少讲解或例子')
        }
        layout()
        stage='预演练习'
        await click(menu().querySelector('button:last-child'))
        await waitFor(()=>document.querySelector('dialog #quiz .choices')?.offsetWidth,'试做没有打开')
      }else{
        location.hash='#/learn/'+id
        await waitFor(()=>document.querySelector('.classroom h1')?.textContent===title&&document.querySelector('#quiz .choices'),'课程没有打开')
      }
      const root=document.querySelector('#quiz')
      const find=s=>root.querySelector(s)
      const paragraphs=selector=>[...root.querySelectorAll(selector)].map(read)
      for(const round of ['base','transfer']){
        stage=round+' 提示'
        if(round==='transfer')await click(find('.rounds button:last-child'))
        const q=round==='base'?quiz:guide[3]
        const clues=round==='base'?guide:guide[6]
        if(root.dataset.round!==round)throw Error('练习切换失败')
        await click(find('.thinking button'))
        equal(paragraphs('.cue>p').join(''),clues[0])
        layout()
        for(const index of [2,3,1]){
          stage=round+' 选项 '+index
          const choices=[...root.querySelectorAll('.choices button')]
          const labels=choices.map(button=>clean(text(button,'span')))
          const pos=labels.indexOf(clean(q[index]))
          if(pos===-1||new Set(labels).size!==3)throw Error('找不到选项「'+q[index]+'」或选项冲突 '+labels.join(' / '))
          await click(choices[pos])
          const right=index===1
          if(!find(right?'.feedback.pass':'.feedback.retry'))throw Error('核对结果有误')
          equal(paragraphs('.feedback>p').join(''),right?q[4]:clues[index-1])
          if(family&&(find('.retry-actions a')||text(root,'.feedback strong').includes('待复习')))throw Error('试做不应进入课堂或待复习')
          layout()
          if(!right){
            if(find('.shown-answer')||find('.choices button.correct'))throw Error('未请求就显示了正确选项')
            await click(find('.retry-actions button[aria-expanded]'))
            equal(paragraphs('.shown-answer>p').slice(1).join(''),q[4])
            equal(text(root,'.shown-answer>p'),'答案是「'+q[1]+'」。')
            layout()
            await click(find('.retry-actions button:first-child'))
            if(find('.feedback')||find('.choices button:disabled'))throw Error('未能重试')
          }
        }
      }
      if(family&&before!==JSON.stringify(localStorage))throw Error('试做改变了本地记录')
    }catch(e){errors.push([id,stage,e.message])}
  }
  return errors
}

const channel=process.env.ATLAS_BROWSER||(process.platform==='win32'&&!existsSync(chromium.executablePath())?'msedge':undefined)
const server=await preview({configFile:false,preview:{host:'127.0.0.1',port:0}})
const failures=[]
let browser
try{
  browser=await chromium.launch({channel})
  let total=0
  const threads=Math.min(entries.length,2)
  await Promise.all(Array.from({length:threads},async(_,i)=>{
    const group=entries.filter((_,j)=>j%threads===i)
    for(let a=0;a<group.length;a+=200){
      const page=await browser.newPage({viewport:{width:320,height:760},locale:'zh-CN'})
      page.on('pageerror',e=>failures.push([page.url(),e.message]))
      page.on('response',r=>{if(r.status()>=400)failures.push([r.url(),r.status()])})
      await page.goto(server.resolvedUrls.local[0]+'#/me')
      await page.waitForSelector('.personal')
      for(let b=a;b<Math.min(a+200,group.length);b+=25){
        const batch=group.slice(b,b+25)
        const issues=await page.evaluate(check,{batch,family})
        total+=batch.length
        if(issues.length&&failures.length<10)console.error(issues.slice(0,5))
        failures.push(...issues)
        if(total%250===0||total===entries.length)console.log((family?'陪学试做 ':'学生课堂 ')+total+' 节 · '+total*2+' 道题 · '+total*6+' 次核对计划 · 异常 '+failures.length)
      }
      await page.close()
    }
  }))
  if(failures.length){
    console.error(failures.slice(0,30))
    throw Error('练习交互发现 '+failures.length+' 处异常')
  }
}finally{
  await browser?.close()
  await server.close()
}
