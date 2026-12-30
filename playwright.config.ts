import {defineConfig,devices,chromium} from '@playwright/test'
import {existsSync} from 'node:fs'

const remote=process.env.ATLAS_URL
const local='http://127.0.0.1:4199/'
const channel=process.env.ATLAS_BROWSER||(process.platform==='win32'&&!existsSync(chromium.executablePath())?'msedge':undefined)
export default defineConfig({
  testDir:'./e2e',
  workers:remote?2:3,
  timeout:remote?90000:35000,
  expect:{timeout:remote?30000:7000},
  reporter:'line',
  use:{
    baseURL:remote||local,
    actionTimeout:remote?22000:6500,
    channel,
    locale:'zh-CN',
    trace:'retain-on-failure',
    screenshot:'only-on-failure',
  },
  projects:[
    {name:'desktop',use:{viewport:{width:1440,height:940}}},
    {name:'phone',use:{...devices['Pixel 7'],viewport:{width:390,height:844},deviceScaleFactor:1,channel}},
  ],
  webServer:remote?undefined:{
    command:'npm run preview -- --port 4199 --strictPort --bypass-lock',
    url:local,reuseExistingServer:false,timeout:25000
  },
})
