import { chromium } from 'playwright-core'
import { once } from 'node:events'
import { existsSync } from 'node:fs'
import { server } from '../../tools/serve.mjs'

export async function launch(options={}) {
  const http=server()
  http.listen(0,'127.0.0.1')
  await once(http,'listening')
  const url='http://127.0.0.1:'+http.address().port+'/'
  const executablePath = process.env.CHROME ?? [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'
  ].find(p=>existsSync(p))
  const browser = await chromium.launch({executablePath,headless:true,args:[
    '--enable-webgl','--enable-unsafe-swiftshader','--disable-dev-shm-usage',
    // SLOW=1 draws without a graphics card, the way a shared build machine does.
    ...(process.env.SLOW?['--use-angle=swiftshader']:[]),...(options.args??[])
  ]}).catch(e=>{http.close();throw e})
  const page=await browser.newPage({viewport:{width:1440,height:900},...options.page})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.stack))
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())})
  return {http,browser,page,url,errors, async end(){
    await browser.close()
    http.closeAllConnections()
    http.close()
  }}
}
