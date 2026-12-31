// 用构建产物逐页检查真实 DOM。页面和进度都留在临时浏览器环境中。
import {chromium} from '@playwright/test'
import {preview} from 'vite'
import {existsSync,readdirSync,readFileSync} from 'node:fs'

const catalogue=readdirSync('dist/courses').find(s=>/^catalogue-.*\.json$/.test(s))
if(!catalogue)throw Error('未找到课程索引，请先运行 npm run build。')
const {lessons,goals}=JSON.parse(readFileSync('dist/courses/'+catalogue,'utf8'))
const jobs=[...lessons.map(l=>({id:l.id,title:l.title,page:'learn'})),...goals.map(g=>({id:g.id,title:g.title,page:'plan'}))]
const errors=[]
const channel=process.env.ATLAS_BROWSER||(process.platform==='win32'&&!existsSync(chromium.executablePath())?'msedge':undefined)
const server=await preview({configFile:false,preview:{host:'127.0.0.1',port:0}})
const url=server.resolvedUrls.local[0]
let browser

async function auditReader(entries){
  const issues=[]
  const nextFrame=()=>new Promise(resolve=>setTimeout(resolve,0))
  const overflow=()=>document.documentElement.scrollWidth-innerWidth
  for(const {page,id,title} of entries){
    location.hash='#/'+page+'/'+id
    const start=performance.now()
    const element=await new Promise(resolve=>{
      const selector=page==='learn'?'.lesson .quiz':'.finish .worked'
      function check(){
        const heading=document.querySelector('main h1')?.textContent
        const el=document.querySelector(selector)
        if(el&&heading===title)resolve(el)
        else if(performance.now()-start>6500)resolve(null)
        else setTimeout(check,5)
      }
      setTimeout(check,0)
    })
    if(!element){issues.push([id,'未渲染']);continue}
    if(page==='plan'){
      element.open=true
      if(!element.querySelector('.answer-body')?.textContent?.trim())issues.push([id,'空解答'])
    }else{
      const details=document.querySelector('.lesson .sources')
      if(details)details.open=true
      if(element.querySelectorAll('.choices button').length!==3||document.querySelectorAll('.sources a').length<2)issues.push([id,'自测或引用缺失'])
      if(element.querySelectorAll('.rounds button').length!==2||!document.querySelector('.family-toggle'))issues.push([id,'练习或陪学入口缺失'])
      element.querySelector('.thinking button')?.click()
      await nextFrame()
      if(!element.querySelector('.cue')?.textContent.trim())issues.push([id,'基础提示缺失'])
      if(overflow()>1)issues.push([id,'基础自测溢出 '+overflow()+' px'])
      if(document.querySelector('.katex-error'))issues.push([id,'基础自测公式'])
      const first=element.querySelector('.question')?.textContent
      element.querySelector('.rounds button:last-child')?.click()
      await nextFrame()
      if(element.dataset.round!=='transfer'||element.querySelector('.question')?.textContent===first||
        element.querySelectorAll('.choices button').length!==3)issues.push([id,'未能切换练习'])
      element.querySelector('.thinking button')?.click()
      await nextFrame()
      if(!element.querySelector('.cue')?.textContent.trim())issues.push([id,'换题提示缺失'])
    }
    if(document.querySelector('.katex-error'))issues.push([id,'公式'])
    if(overflow()>1)issues.push([id,'页面溢出 '+overflow()+' px'])
  }
  return issues
}

function checkErrors(page){
  page.on('pageerror',e=>errors.push([page.url(),e.message]))
  page.on('response',r=>{if(r.status()>=400)errors.push([r.url(),r.status()])})
}
async function checkCards(width){
  const page=await browser.newPage({viewport:{width,height:850},locale:'zh-CN'})
  checkErrors(page)
  const seen=new Set()
  for(const subject of new Set(lessons.map(l=>l.subject))){
    await page.goto(url+'#/map/'+subject+'?tab=graph&stage=all')
    await page.locator('.subject-nav nav a.current[href*="/map/'+subject+'?"]').waitFor({state:'attached'})
    await page.locator('.board .skill').first().waitFor()
    const cards=await page.evaluate(async()=>{
      await document.fonts.ready
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
      return Array.from(document.querySelectorAll('.skill[data-skill]')).map(node=>{
        const title=node.querySelector('strong'),detail=node.querySelector('small')
        return {id:node.dataset.skill,cut:title.scrollHeight-title.clientHeight>2||title.scrollWidth-title.clientWidth>2||detail.scrollWidth-detail.clientWidth>2}
      })
    })
    for(const card of cards){
      seen.add(card.id)
      if(card.cut)errors.push([card.id,'卡片截断，视口 '+width+' px'])
    }
    if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))errors.push([subject,'知识地图过宽'])
  }
  if(seen.size!==lessons.length)errors.push([width,'卡片数量不足'])
  console.log(width+' px 已检查 '+seen.size+' 张科技树卡片')
  await page.close()
}

try{
  browser=await chromium.launch({channel})
  for(const width of [1440,390,320])await checkCards(width)
  let done=0
  const threads=3
  await Promise.all(Array.from({length:threads},async(_,i)=>{
    const page=await browser.newPage({viewport:{width:320,height:760},locale:'zh-CN'})
    checkErrors(page)
    await page.goto(url)
    await page.waitForSelector('.subject-tree .board-window')
    const batch=jobs.filter((_,index)=>index%threads===i)
    for(let n=0;n<batch.length;n+=50){
      const chunk=batch.slice(n,n+50)
      errors.push(...await page.evaluate(auditReader,chunk))
      done+=chunk.length
      if(done%500===0||done===jobs.length)console.log('已渲染',done,'异常',errors.length)
    }
    await page.close()
  }))
  if(errors.length){
    console.error(errors.slice(0,30))
    throw Error('检查发现 '+errors.length+' 处异常')
  }
}finally{
  await browser?.close()
  await server.close()
}
