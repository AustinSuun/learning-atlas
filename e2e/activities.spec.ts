import {expect,test} from '@playwright/test'
import {labIndex} from '../src/labIndex'

test('从目录筛选动手课、直接操作、重置并回到学习路径',async({page})=>{
  await page.goto('./#/')
  await page.getByRole('link',{name:'动手课',exact:true}).click()
  await expect(page.locator('.lab-card')).toHaveCount(labIndex.size)
  await page.getByLabel('筛选学科').selectOption('physics')
  await page.getByLabel('筛选学段').selectOption('小学')
  await page.getByLabel('搜索动手课').fill('电路')
  const activity=page.locator('.try-activity[href*="physics-loop"]')
  await expect(activity).toContainText('电路')
  await activity.click()
  const lab=page.locator('.lab')
  const switchA=lab.getByRole('button',{name:/甲开关/})
  await expect(switchA).toBeInViewport()
  await expect(switchA).toContainText('已断开')
  await switchA.click()
  await expect(switchA).toContainText('已闭合')
  await lab.getByRole('button',{name:'重置'}).click()
  await expect(switchA).toContainText('已断开')
  await page.getByRole('link',{name:'返回学习路径'}).click()
  await expect(page.locator('[data-skill="physics-loop"]')).toBeVisible()
})

test('全校每节动手课都能按需加载、重置且不撑宽页面',async({page},info)=>{
  test.setTimeout(240000)
  if(info.project.name==='phone')await page.setViewportSize({width:320,height:750})
  const failures:string[]=[]
  page.on('pageerror',e=>failures.push(page.url()+' '+e.message))
  page.on('response',r=>{if(r.status()>=400)failures.push(r.url()+' '+r.status())})
  for(const [id] of labIndex){
    await test.step(id,async()=>{
      await page.goto('./#/learn/'+id+'?lab=1')
      const lab=page.locator('[data-lab="'+id+'"]')
      const reset=lab.getByRole('button',{name:'重置',exact:true})
      await expect(reset).toBeVisible()
      await expect(lab.locator('button,input,select').nth(1)).toBeAttached()
      await reset.click()
      const layout=await lab.evaluate(el=>({
        page:document.documentElement.scrollWidth-window.innerWidth,
        lab:el.scrollWidth-el.clientWidth,
      }))
      expect.soft(layout.page,id).toBeLessThanOrEqual(1)
      expect.soft(layout.lab,id).toBeLessThanOrEqual(1)
      await expect(lab.locator('[role="alert"]')).toHaveCount(0)
    })
  }
  expect(failures).toEqual([])
})
