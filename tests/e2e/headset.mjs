import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { Spot as Z } from '../../content/contract.js'
const emulator=readFileSync(new URL('../../node_modules/iwer/build/iwer.min.js',import.meta.url),'utf8')

// Real XRSession and renderer paths under IWER. Use a block to avoid leaking any test identifiers
// into the application. The Android profile exercises a hand-only browser with no frame-rate API.
export async function install(page,model='metaQuest3'){
  const hands=model==='android'
  const init=hands?`
    const profile={...IWER.metaQuest3,name:'Android XR',controllerConfig:undefined,supportedFrameRates:[],
      userAgent:'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36'}
  `:'const profile=IWER.'+model
  await page.addInitScript({content:emulator+';{'+init+`;
    window.headset=new IWER.XRDevice(profile)
    headset.installRuntime({forceInstall:true})
    headset.position.set(0,${hands?1.17:1.57},0)
    if(${hands}){
      for(const field of ['frameRate','supportedFrameRates','updateTargetFrameRate'])delete XRSession.prototype[field]
      headset.primaryInputMode='hand'
      Object.defineProperty(navigator,'userAgentData',{value:{getHighEntropyValues:async()=>({formFactors:['Desktop','XR']})},configurable:true})
    }
    const input=${hands}?headset.hands:headset.controllers
    input.left.connected=false
    input.right.position.set(0,headset.position.y-.079,-.32)
    input.right.quaternion.set(0,0,0,1)
  }`})
}
export async function enter(ctx,model){
  const {page,visit,frames}=ctx
  await install(page,model)
  await visit()
  await page.locator('#vr').click()
  await page.waitForFunction(()=>shift.host.xr?.session && shift.host.signal[13]>0)
  await frames(6)
  assert.equal(await page.evaluate(()=>shift.host.signal[0]),Z.XR_KEY)
}

// Move the device ray, not the DOM. Find the requested visible action on the panel,
// move in metres and confirm the coordinates returned by Blood before squeezing.
export async function press(ctx,label){
  const {page,frames}=ctx
  const labels=await page.evaluate(()=>shift.sheet?.items.slice(0,6).map(o=>o.label)??[])
  const slot=labels.findIndex(s=>s===label || (label instanceof RegExp && label.test(s)))
  assert.notEqual(slot,-1,'Expected '+label+' among '+labels)
  const index=slot+2
  await page.evaluate(i=>{
    const target=shift.ui.tablet.targets[i]
    const x=(target.x+target.w/2)/1024-.5,y=.5-(target.y+target.h/2)/768
    const r=headset.primaryInputMode==='hand'?headset.hands.right:headset.controllers.right
    r.position.set(x*.776,headset.position.y-.079+y*.578,-.32)
  },index)
  // The hand tracker holds the pre-pinch ray for 100 ms then eases it out.
  // Let the new target settle just as a person would before closing their fingers.
  const now=await page.evaluate(()=>shift.host.time)
  await page.waitForFunction(({index,now})=>shift.host.time>=now+.36 && shift.ui.tablet.hot===index,{index,now},{timeout:4000})
  assert.equal(await page.evaluate(()=>shift.ui.tablet.hot),index,label.toString())
  for(const value of [1,0]){
    await page.evaluate(v=>{
      if(headset.primaryInputMode==='hand')headset.hands.right.updatePinchValue(v)
      else headset.controllers.right.updateButtonValue('trigger',v)
    },value)
    await page.waitForFunction(v=>shift.host.signal[11]===v,value,{timeout:4000})
    await frames(2)
  }
}
