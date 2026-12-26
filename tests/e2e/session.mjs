import assert from 'node:assert/strict'
import { launch } from './browser.mjs'

export async function session(t,options={}){
  const browser=await launch({page:{viewport:{width:1280,height:780},deviceScaleFactor:process.env.CI?.45:1,...options.page},args:options.args})
  const {page,errors,url,end}=browser
  t.after(async()=>{await end();assert.deepEqual(errors,[],'No uncaught exceptions, asset or WebGL errors')})
  page.setDefaultTimeout(16000)
  const click=label=>page.getByRole('button',{name:label,exact:typeof label==='string'}).first().click()
  const frames=async(n=3)=>{
    const prev=await page.evaluate(()=>shift.host.frames)
    // Software-rendered stereo can take over half a second per frame. Keep the stall
    // timeout on each stretch of progress, including a long hold after taking a tape.
    for(let i=0;i<n;i+=10)await page.waitForFunction(end=>shift.host.frames>=end,prev+Math.min(i+10,n))
  }
  const ready=async()=>{await page.waitForSelector('html[data-ready]',{timeout:35000});await frames()}
  const visit=async(q='')=>{await page.goto(url+'play.html?inspect&'+q);await ready()}
  const state=()=>page.evaluate(()=>({...shift.s.a}))
  return {...browser,click,frames,ready,visit,state}
}
