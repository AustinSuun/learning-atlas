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

test('按年级和年龄选择动手课，链接可重开，年级与学科也能直接搜索',async({page})=>{
  await page.setViewportSize({width:320,height:710})
  await page.goto('./#/labs')
  const year=page.getByLabel('筛选年级')
  await year.selectOption('1')
  await expect(page.getByLabel('筛选学段')).toHaveValue('小学')
  await page.getByLabel('筛选学科').selectOption('math')
  await expect(page).toHaveURL(/grade=1/)
  await page.reload()
  await expect(year).toHaveValue('1')
  await expect(year.locator('option:checked')).toContainText('6–7 岁')
  await expect(page.locator('a.try-activity[href*="math-add?"]')).toBeVisible()
  const ids=await page.locator('.try-activity').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')))
  await page.getByRole('button',{name:'清除筛选'}).click()
  await page.getByLabel('搜索动手课').fill('一年级数学')
  await expect(page.locator('.try-activity')).toHaveCount(ids.length)
  expect(await page.locator('.try-activity').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')))).toEqual(ids)
  expect(await page.evaluate(()=>document.body.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
  await page.getByRole('button',{name:'清除筛选'}).click()
  await page.getByLabel('筛选学段').selectOption('高中')
  await expect(year).toHaveCount(0)
  await expect(page).not.toHaveURL(/grade=/)
})

test('全校每节动手课都能按需加载、重置且不撑宽页面',async({page},info)=>{
  test.setTimeout(Math.max(240000,labIndex.size*1600))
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
