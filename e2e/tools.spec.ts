import {test,expect} from '@playwright/test'

test('可以通过搜索回到陪学、错题和动手课',async({page})=>{
  await page.goto('./#/learn/math-classify')
  await expect(page.locator('.question')).toBeVisible()
  for(const [q,expected] of [['陪学小记','.family-focus'],['错题本','.quick-sheet'],['动手课','.lab-card'],['亲子活动','.family-activity .stg-box']]){
    await page.getByRole('button',{name:'搜索',exact:true}).click()
    const field=page.getByLabel('搜索目标、学科或知识点',{exact:true})
    await field.fill(q)
    await expect(page.getByRole('dialog')).not.toContainText('还没找到')
    await field.press('Enter')
    await expect(page.locator(expected).first()).toBeVisible()
  }
})

test('朗读只选用设备上的普通话声音，停止或离开时取消播放',async({page})=>{
  await page.addInitScript(()=>{
    const local={localService:true,lang:'zh-CN',name:'本机测试语音'}
    const cloud={localService:false,lang:'zh-CN',name:'联网测试语音'}
    const available=[cloud]
    const fake=Object.assign(new EventTarget(),{
      getVoices:()=>available,
      speak:(message:SpeechSynthesisUtterance)=>{
        document.documentElement.dataset.lastVoice=message.voice?.name
        document.documentElement.dataset.sentence=message.text
      },
      cancel:()=>{document.documentElement.dataset.lastVoice='已停止'},
      addVoice:()=>{available.push(local);fake.dispatchEvent(new Event('voiceschanged'))}
    })
    Object.defineProperty(window,'speechSynthesis',{value:fake})
    Object.defineProperty(window,'SpeechSynthesisUtterance',{value:class {text:string;constructor(text:string){this.text=text}}})
  })
  await page.goto('./#/learn/math-classify')
  await expect(page.locator('.question')).toBeVisible()
  await expect(page.locator('.speak')).toHaveCount(0)
  await page.evaluate(()=>(window.speechSynthesis as SpeechSynthesis&{addVoice:()=>void}).addVoice())
  const html=page.locator('html')
  await page.getByRole('button',{name:'读题',exact:true}).click()
  await expect(html).toHaveAttribute('data-last-voice','本机测试语音')
  await expect(html).toHaveAttribute('data-sentence',/黄色正方形/)
  await page.getByRole('button',{name:'停止朗读',exact:true}).click()
  await expect(html).toHaveAttribute('data-last-voice','已停止')
  await page.getByRole('button',{name:'听讲解',exact:true}).click()
  await expect(html).toHaveAttribute('data-last-voice','本机测试语音')
  await page.getByRole('link',{name:'我的学习',exact:true}).click()
  await expect(html).toHaveAttribute('data-last-voice','已停止')
})
