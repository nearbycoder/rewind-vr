// The published Blood XR modules. This host shares all state and input between a flat page and an XR session.
import { stretch } from './arms.js'
import * as abi from '../../vendor/blood-xr/host/abi.js'
import { createGLRenderer } from '../../vendor/blood-xr/host/gl/renderer.js'
import { createFlatControls } from '../../vendor/blood-xr/host/flat/controls.js'
import { createXRInput } from '../../vendor/blood-xr/host/xr/input.js'
import { supportedModes, openSession } from '../../vendor/blood-xr/host/xr/session.js'
import { createQuality } from '../../vendor/blood-xr/host/xr/adapt.js'
import { Store } from './store.js'
import { layout } from '../../content/layout.js'

const fixedTextures = [2,3,4,5,6,13,14,15,17,23,24]

export async function bitmap(url) {
  const response = await fetch(url)
  if (!response.ok) throw Error('Missing image '+url)
  return createImageBitmap(await response.blob(),{colorSpaceConversion:'none',premultiplyAlpha:'none'})
}

export class Host {
  constructor(canvas, view) {
    this.canvas=canvas
    this.view=view
    this.controls=new Float32Array(32)
    this.signal=new Float32Array(24)
    // What can be heard and felt. See `store_sense` in game/visitors.blood.
    this.sense=new Float32Array(48)
    this.controls.fill(-1,7,10)
    this.controls.fill(-1,24,31)
    this.controls[1]=1
    this.last=0
    this.time=0
    this.frames=0
    this.look=0
    this.station=0
    // How the player's own body fits the shop, in metres, and how far their arms go.
    this.tall=0
    this.arm=1
    this.seatLift=0
    this.maxScale=1.6
    this.loop=(now,frame)=>this.step(now,frame)
    this.onSize=()=>this.resize()
    this.stats={draws:0,triangles:0,instances:0,frameMs:0}
  }
  async load(library, campaign, options={}, progress=()=>{}) {
    const [renderer,store,modes]=await Promise.all([
      createGLRenderer(this.canvas,{font:'textures/letters.png'}),Store.load(fetch('game.wasm'),library),supportedModes()
    ])
    if (!renderer) throw Error('WebGL 2 is unavailable. Enable hardware acceleration and reopen the store.')
    this.renderer=renderer
    this.vr=modes.vr
    this.store=store.start(campaign,options)
    const x=this.x=store.x
    this.bridge=x.e.blood_alloc(32*4,16)>>>0
    this.senses=x.e.blood_alloc(48*4,16)>>>0
    this.inputs=new Float32Array(x.e.memory.buffer,this.bridge,32)
    this.flat=createFlatControls(this.canvas,{
      position:[0,1.57,0],lookAt:[0,1.27,-1],carried:true,move:'stick',fov:1.1
    })
    this.resize()
    this.observer=new ResizeObserver(this.onSize)
    this.observer.observe(this.canvas)
    this.go(0)
    let finished=0
    const loadTexture=async id=>{
      const src=await bitmap('textures/'+id+'.webp')
      this.renderer.setTexture(id,src)
      progress(++finished/fixedTextures.length)
    }
    await Promise.all(fixedTextures.map(loadTexture))
    this.view.init?.(this)
    this.step(performance.now(),null,true)
    renderer.prepare(x)
    await renderer.ready()
    this.running=true
    this.last=0
    this.raf=requestAnimationFrame(this.loop)
    return this
  }
  resize() {
    const c=this.canvas
    if (this.xr || !c.clientWidth || !c.clientHeight) return
    const ratio=Math.min(this.maxScale,window.devicePixelRatio||1,2300/Math.max(c.clientWidth,c.clientHeight))
    c.width=Math.round(c.clientWidth*ratio)
    c.height=Math.round(c.clientHeight*ratio)
  }
  go(i) {
    const point=layout.stations[i]
    if (!point)return
    this.station=i
    this.controls[3]=i+1
    if(!this.xr) this.flat.lookAt(0,1.57+Math.tan((point.pitch??-12)*Math.PI/180),-1)
  }
  turn(side) { this.controls[4]=side }
  async enter() {
    if (this.xr || this.entering || !this.vr)return
    this.entering=true
    try {
      const xr=await openSession({wants:this.x.wants,renderer:this.renderer,targetHz:90,
        onEnd:()=>this.flatMode(), onVisibility:()=>{this.last=0;this.view.soundRoom?.()}})
      this.xr=xr
      this.floorSpace=xr.space
      this.calibrated=false
      cancelAnimationFrame(this.raf)
      this.xrInput=createXRInput(xr.session,xr.space,xr)
      this.quality=createQuality(xr,this.renderer)
      this.last=0
      this.go(this.station)
      this.view.changedXR?.(true)
      this.raf=xr.session.requestAnimationFrame(this.loop)
    } finally { this.entering=false }
  }
  async exit() { await this.xr?.end() }
  flatMode() {
    this.x.refreshViews()
    this.xrInput?.clear(this.x.input)
    this.xr=null; this.xrInput=null; this.quality=null
    this.view.changedXR?.(false)
    this.resize()
    this.last=0
    this.go(this.station)
    if (this.running) this.raf=requestAnimationFrame(this.loop)
  }
  haptic(strength=.4,ms=30,hand=this.signal[6]|0){ this.xrInput?.pulse(hand,strength,ms) }
  step(now,frame,preload=false) {
    const {x,canvas,xr,renderer}=this
    if ((!this.running&&!preload)||Boolean(frame)!==Boolean(xr))return
    try {
      const dt=this.last&&(!xr||xr.visible)&&!document.hidden?Math.max(0,Math.min(.15,(now-this.last)/1000)):0
      this.last=now
      if (document.hidden&&!xr&&!preload) return
      this.time+=dt
      this.frames++
      this.stats.frameMs+=((dt*1000)-this.stats.frameMs)*.05
      x.refreshViews()
      if(this.inputs.buffer!==x.e.memory.buffer)this.inputs=new Float32Array(x.e.memory.buffer,this.bridge,32)
      let pose=xr?frame.getViewerPose(xr.space):null
      if(xr&&!pose)return
      if(xr&&!this.calibrated){
        // Move viewer and hands together once, never lift the player while they lean.
        const height=frame.getViewerPose(this.floorSpace)?.transform.position.y
        this.seatLift=this.seated && height>.5 && height<1.41 ? Math.min(.7,1.57-height) : 0
        if(this.fitting){
          // Eyes where the shop was built for them, whoever is wearing the headset.
          this.fitting=false
          if(height>.4&&height<2.4)this.view.fitted?.(1.57-height-this.seatLift)
        }
        const lift=this.seatLift+this.tall
        xr.space=lift?this.floorSpace.getOffsetReferenceSpace(new XRRigidTransform({x:0,y:-lift,z:0})):this.floorSpace
        this.xrInput.space=xr.space
        this.controls[12]=1
        this.calibrated=true
        pose=frame.getViewerPose(xr.space)
        if(!pose)return
      }
      if(xr){
        this.quality.update(now,pose)
        this.xrInput.write(frame,pose,x.input)
        stretch(x.input,this.arm)
      } else this.flat.write(x.input,canvas.width,canvas.height,dt)
      x.input[abi.IN_TIME]=this.time
      x.input[abi.IN_DT]=dt
      this.view.before?.(this,dt)
      this.inputs.set(this.controls)
      x.e.store_controls(x.h,this.bridge,32)
      this.controls[3]=this.controls[4]=this.controls[12]=this.controls[23]=0
      x.frame()
      x.e.store_signal(x.h,this.bridge,24)
      if(this.inputs.buffer!==x.e.memory.buffer)this.inputs=new Float32Array(x.e.memory.buffer,this.bridge,32)
      this.signal.set(this.inputs.subarray(0,24))
      x.e.store_sense(x.h,this.senses,48)
      this.sense.set(new Float32Array(x.e.memory.buffer,this.senses,48))
      x.sync(renderer)
      const changed=this.store.sync()
      this.view.frame?.(this,dt,changed)
      renderer.begin(x)
      if (xr) renderer.drawXR(x,frame,pose)
      else renderer.drawFlat(x)
      this.stats.draws=renderer.stats.draws
      this.stats.triangles=renderer.stats.triangles
      this.stats.instances=x.out[abi.OUT_INSTANCES]
    }catch(error) {
      this.running=false
      this.view.error?.(error)
      throw error
    }finally{
      if (this.running&&!preload) this.raf=xr?xr.session.requestAnimationFrame(this.loop):requestAnimationFrame(this.loop)
    }
  }
  dispose() {
    this.running=false
    if (this.xr) this.xr.end()
    else cancelAnimationFrame(this.raf)
    this.flat?.dispose()
    this.observer?.disconnect()
  }
}
