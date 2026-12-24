import { readFileSync } from 'node:fs'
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
