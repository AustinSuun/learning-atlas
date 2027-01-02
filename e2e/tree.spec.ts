import {test,expect,type Page} from '@playwright/test'

// 桌面系统滚动条会占用画布空间，覆盖 Playwright 默认隐藏滚动条的设置。
test.use({launchOptions:{ignoreDefaultArgs:['--hide-scrollbars'],args:['--disable-features=OverlayScrollbar,FluentOverlayScrollbar']}})

const button=(page:Page,name:string)=>page.getByRole('button',{name,exact:true})
const windowOf=(page:Page)=>page.locator('.board-window')
const zoom=(page:Page)=>page.locator('.zoom-value').evaluate(el=>parseInt(el.textContent!))
const position=(page:Page)=>windowOf(page).evaluate(el=>[el.scrollLeft,el.scrollTop])

async function expectEntireTree(page:Page){
  await expect.poll(()=>windowOf(page).evaluate(el=>{
    const {left,top}=el.getBoundingClientRect()
    const r=el.querySelector('.tech-graph')!.getBoundingClientRect()
    return r.left>=left-1&&r.top>=top-1&&r.right<=left+el.clientWidth+1&&r.bottom<=top+el.clientHeight+1
  })).toBe(true)
}

async function open(page:Page,route=''){
  await page.goto('./#/'+route)
  await expect(windowOf(page)).toBeVisible()
  await page.evaluate(()=>document.fonts.ready)
}

test('地图平铺到两端，首屏就能看清分支，底栏不盖住卡片',async({page},info)=>{
  const windows=info.project.name==='phone'?[[390,844,2,8],[320,740,2,8],[844,390,4,7]]:
    [[1295,725,6,23],[1440,900,7,26],[1920,1080,9,30],[2560,1440,12,39],[1024,768,5,18]]
  for(const [width,height,columns,cards] of windows){
    await page.setViewportSize({width,height})
    await open(page)
    await expect(page.locator('.home')).not.toContainText('能用来做什么')
    await expect(page.locator('.goal-card')).toHaveCount(0)
    await expect.poll(()=>windowOf(page).evaluate((el,[minCols,minCards])=>{
      const {top,left}=el.getBoundingClientRect()
      const right=left+el.clientWidth,bottom=top+el.clientHeight
      const full=Array.from(el.querySelectorAll('.skill'),n=>n.getBoundingClientRect())
        .filter(n=>n.left>=left&&n.right<=right&&n.top>=top&&n.bottom<=bottom)
      const nav=document.querySelector('.mini-position')!.getBoundingClientRect()
      const root=document.documentElement
      return {
        width:el.clientWidth>=innerWidth-18,height:el.clientHeight>=innerHeight*.59,
        firstScreen:root.scrollHeight<=innerHeight+1&&root.scrollWidth<=innerWidth+1,
        cards:full.length>=minCards,columns:new Set(full.map(r=>Math.round(r.left))).size>=minCols,
        unobstructed:nav.top>=bottom-1&&bottom<=innerHeight,
      }
    },[columns,cards])).toEqual({width:true,height:true,firstScreen:true,cards:true,columns:true,unobstructed:true})
    await expect(button(page,'学科脉络')).toBeInViewport()
  }
})

test('学科菜单、全屏和筛选可以独立开合',async({page},info)=>{
  await open(page)
  const choose=page.locator('.subject-choose')
  const menu=page.getByRole('navigation',{name:'按学科浏览'})
  await choose.click()
  await expect(menu.getByRole('link')).toHaveCount(32)
  await menu.getByRole('link',{name:/计算机科学/}).click()
  await expect(choose).toContainText('计算机科学')
  await expect(menu).toBeHidden()
  await choose.click()
  await page.keyboard.press('Escape')
  await expect(choose).toHaveAttribute('aria-expanded','false')
  const before=await windowOf(page).evaluate(el=>el.clientHeight)
  await button(page,'全屏查看').click()
  await expect.poll(()=>windowOf(page).evaluate(el=>el.clientHeight)).toBeGreaterThan(before+50)
  if(info.project.name==='desktop'){
    const filter=button(page,'切换学段和年级')
    await filter.click()
    await expect(page.locator('.stage-switch')).toBeVisible()
    await choose.click()
    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()
    await expect(button(page,'退出全屏')).toBeVisible()
    await page.keyboard.press('Escape')
  }else await button(page,'退出全屏').tap()
  await expect(button(page,'全屏查看')).toBeVisible()
  await button(page,'列表').click()
  await expect(page.locator('.unit').first()).toBeVisible()
  await page.setViewportSize({width:844,height:390})
  await button(page,'全屏查看').click()
  await page.setViewportSize({width:320,height:740})
  await button(page,'退出全屏').click()
  await expect(page.getByRole('navigation',{name:'主导航'})).toBeVisible()
})

test('滚轮或双指以指向处为中心缩放，退出全屏保留视野',async({page},info)=>{
  await open(page)
  const viewer=windowOf(page)
  const phone=info.project.name==='phone'
  if(!phone){
    const start=await viewer.evaluate(el=>{
      el.scrollTo(Math.round((el.scrollWidth-el.clientWidth)*.7),0)
      return el.scrollLeft
    })
    expect(start).toBeGreaterThan(0)
    const underMouse=()=>page.locator('.tech-graph').evaluate(el=>{
      const rect=el.getBoundingClientRect()
      return (570-rect.x)*el.clientWidth/rect.width
    })
    const origin=await underMouse()
    const defaultZoom=await zoom(page)
    await page.mouse.move(570,510)
    await page.mouse.wheel(0,-150)
    await expect.poll(()=>zoom(page)).toBeGreaterThan(defaultZoom)
    await expect.poll(()=>viewer.evaluate(n=>n.scrollHeight-n.clientHeight)).toBeGreaterThan(0)
    expect(Math.abs(await underMouse()-origin)).toBeLessThan(2)
    await page.mouse.wheel(0,150)
    await expect.poll(()=>zoom(page)).toBe(defaultZoom)
    await expect.poll(async()=>Math.abs((await position(page))[0]-start)).toBeLessThan(2)
  }
  await button(page,'还原大小').click()
  const initial=await viewer.evaluate(el=>[Math.round((el.scrollWidth-el.clientWidth)*.6),Math.round((el.scrollHeight-el.clientHeight)*.35)])
  expect(Math.min(...initial)).toBeGreaterThan(0)
  await viewer.evaluate((el,[x,y])=>el.scrollTo(x,y),initial)
  await expect.poll(()=>position(page)).toEqual(initial)
  await button(page,'全屏查看').click()
  await expect(button(page,'退出全屏')).toBeVisible()
  await button(page,'退出全屏').click()
  await expect.poll(()=>position(page)).toEqual(initial)
  const point=await viewer.evaluate(el=>{
    const r=el.getBoundingClientRect()
    return {x:r.left+el.clientWidth*.4,y:r.top+el.clientHeight*.47}
  })
  const underPointer=()=>page.locator('.tech-graph').evaluate((el,point)=>{
    const rect=el.getBoundingClientRect(),scale=rect.width/el.clientWidth
    return [(point.x-rect.x)/scale,(point.y-rect.y)/scale]
  },point)
  const before=await underPointer()
  if(phone){
    const session=await page.context().newCDPSession(page)
    const points=(d:number)=>[-d,d].map((offset,id)=>({x:point.x+offset,y:point.y,id}))
    await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:points(42)})
    await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:points(61)})
    await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
    await session.detach()
    expect(await page.evaluate(()=>visualViewport!.scale)).toBe(1)
  }else{
    await page.mouse.move(point.x,point.y)
    await page.mouse.wheel(0,-120)
  }
  await expect.poll(()=>zoom(page)).toBeGreaterThan(110)
  const after=await underPointer()
  expect(Math.abs(before[0]-after[0])).toBeLessThan(2)
  expect(Math.abs(before[1]-after[1])).toBeLessThan(2)
  const enlarged=await zoom(page)
  await button(page,'缩小').click()
  await expect.poll(()=>zoom(page)).toBeLessThan(enlarged)
  await button(page,'放大').click()
  await expect.poll(()=>zoom(page)).toBe(enlarged)
  if(!phone){
    const [start]=await position(page)
    await page.mouse.move(point.x,point.y)
    await page.mouse.down()
    await page.mouse.move(point.x-167,point.y,{steps:6})
    await page.mouse.up()
    await expect.poll(async()=>(await position(page))[0]).toBeGreaterThan(start+150)
    await expect(page).toHaveURL(/#\/$/)
  }
})

test('适应全图后折叠会重新适配，目标路径全屏后依然看到末端',async({page})=>{
  await open(page)
  const reading=await zoom(page)
  await button(page,'适应全图').click()
  await expectEntireTree(page)
  const fitted=await zoom(page)
  expect(fitted).toBeLessThan(reading)
  await button(page,'收起小学阶段').click()
  await expect.poll(()=>zoom(page)).toBeGreaterThan(fitted)
  await expectEntireTree(page)
  await button(page,'展开小学阶段').click()
  await expect.poll(()=>zoom(page)).toBe(fitted)
  await expectEntireTree(page)
  const tree=windowOf(page)
  await tree.focus()
  await page.keyboard.press('0')
  await expect.poll(()=>zoom(page)).toBe(100)
  await page.keyboard.press('=')
  await expect.poll(()=>zoom(page)).toBe(112)
  await page.keyboard.press('f')
  await expect.poll(()=>zoom(page)).toBe(fitted)
  await expectEntireTree(page)
  await open(page,'plan/cs-fit')
  await button(page,'适应全图').click()
  await button(page,'收起高中阶段').click()
  await button(page,'定位目标知识点').click()
  await expect.poll(()=>zoom(page)).toBeGreaterThanOrEqual(60)
  const goal=page.locator('.final-skill.chosen')
  const visible=()=>goal.evaluate(el=>{
    const r=el.getBoundingClientRect(),v=el.closest('.board-window')!.getBoundingClientRect()
    return r.left>=v.left&&r.right<=v.right&&r.top>=v.top&&r.bottom<=v.bottom
  })
  await expect.poll(visible).toBe(true)
  const scroll=await position(page)
  await button(page,'全屏查看科技树').click()
  await expect.poll(visible).toBe(true)
  await button(page,'退出全屏').click()
  await expect.poll(visible).toBe(true)
  await expect.poll(()=>position(page)).toEqual(scroll)
})

test('全图可点开分支，小地图可拖到远处，展开后保留年级和位置',async({page},info)=>{
  await open(page)
  await button(page,'适应全图').click()
  await expect(page.locator('.zoom-overlay')).toBeVisible()
  if(info.project.name==='desktop'){
    const node=page.locator('[data-skill="math-carry"]')
    await node.hover()
    await expect(page.locator('.zoom-peek')).toContainText('凑十')
    await button(page,'放大查看五年级').click()
    await expect.poll(()=>windowOf(page).evaluate(el=>{
      const r=el.getBoundingClientRect()
      return [...el.querySelectorAll('.skill[aria-label*="，五年级"]')].some(node=>{
        const {left,right,top,bottom}=node.getBoundingClientRect()
        return left>=r.left&&right<=r.left+el.clientWidth&&top>=r.top&&bottom<=r.top+el.clientHeight
      })
    })).toBe(true)
  }else{
    const rect=await windowOf(page).boundingBox()
    await page.touchscreen.tap(rect!.x+rect!.width*.74,rect!.y+rect!.height*.28)
  }
  await expect(page.locator('.zoom-overlay')).not.toBeVisible()
  const mini=page.locator('.mini-position > svg')
  const r=await mini.boundingBox()
  await page.mouse.move(r!.x+r!.width*.65,r!.y+r!.height/2)
  await page.mouse.down()
  await page.mouse.move(r!.x+r!.width*.22,r!.y+r!.height/2,{steps:4})
  await page.mouse.up()
  await expect.poll(()=>windowOf(page).evaluate(el=>(el.scrollLeft+el.clientWidth/2)/el.scrollWidth)).toBeCloseTo(.22,1)
  await page.locator('.grade-switch button').filter({hasText:'五年级'}).click()
  await expect(page.locator('.grade-switch button[aria-pressed=true]')).toContainText('五年级')
  const before=await position(page)
  expect(Math.max(...before)).toBeGreaterThan(0)
  await button(page,'收起所有阶段').click()
  await button(page,'展开所有阶段').click()
  await expect.poll(()=>position(page)).toEqual(before)
})

test('高中哲学同层并排，工程技术的长列可直达末行并进入课程',async({page},info)=>{
  await open(page,'map/philosophy?tab=graph&stage=all')
  const cells=(stage:string)=>page.locator('.skill[aria-label*="，'+stage+'，"]')
  const layers=(stage:string)=>cells(stage).evaluateAll(els=>{
    const columns:Record<number,string[]>={}
    for(const el of els as HTMLElement[]){
      const ids=columns[el.offsetLeft]??=[]
      ids.push(el.dataset.skill!)
    }
    return Object.values(columns)
  })
  await expect.poll(async()=>(await layers('高中')).map(col=>col.length)).toEqual([17,6,1])
  await open(page,'map/engineering?tab=graph&stage=大学')
  await expect.poll(async()=>(await layers('大学'))[0]?.length).toBeGreaterThanOrEqual(88)
  const column=(await layers('大学'))[0]
  const last=column.at(-1)!
  const node=page.locator('[data-skill="'+last+'"]')
  await expect(node).not.toBeInViewport()
  if(info.project.name==='desktop'){
    await button(page,'查看下方分支').click()
    await expect.poll(async()=>(await position(page))[1]).toBeGreaterThan(300)
    await expect(button(page,'查看上方分支')).toBeEnabled()
  }
  await button(page,'适应全图').click()
  await expectEntireTree(page)
  await expect(node).toBeInViewport({ratio:.98})
  await button(page,'还原大小').click()
  const fraction=await node.evaluate(el=>{
    const frame=el.closest('.tech-graph')!.getBoundingClientRect()
    const r=el.getBoundingClientRect()
    return (r.left+r.width/2-frame.left)/frame.width
  })
  const mini=await page.locator('.mini-position > svg').boundingBox()
  expect(mini!.width).toBeGreaterThanOrEqual(90)
  const x=mini!.x+fraction*mini!.width,y=mini!.y+mini!.height-.5
  if(info.project.name==='phone')await page.touchscreen.tap(x,y)
  else{
    await page.mouse.move(x,mini!.y+4)
    await page.mouse.down()
    await page.mouse.move(x,y,{steps:6})
    await page.mouse.up()
  }
  await expect(node).toBeInViewport({ratio:1})
  await button(page,'收起大学阶段').click()
  await button(page,'展开大学阶段').click()
  await expect(node).toBeInViewport({ratio:1})
  await node.click()
  await expect(page).toHaveURL(new RegExp('#/plan/'+last+'$'))
})
