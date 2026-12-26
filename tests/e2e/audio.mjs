// Observe actual browser playback, including the peak after the master compressor. No changes to game gain.
export async function listen(page){
  await page.addInitScript(()=>{
    const events=[],playing=new WeakMap()
    const {start,stop}=AudioBufferSourceNode.prototype,create=AudioContext.prototype.createDynamicsCompressor
    const probe=window.shopAudio={
      events,contexts:0,peak:0,
      async log(){
        const ids=new Map()
        for(const [id,promise] of shift.mix.loaded)ids.set(await promise,id)
        return events.map(({buffer,...e})=>({...e,id:ids.get(buffer)})).filter(e=>e.id)
      }
    }
    AudioBufferSourceNode.prototype.start=function(...args){
      const entry={buffer:this.buffer,when:args[0]||this.context.currentTime,offset:args[1]||0,loop:this.loop,ended:false}
      events.push(entry)
      playing.set(this,entry)
      this.addEventListener('ended',()=>{entry.ended=true},{once:true})
      return start.apply(this,args)
    }
    AudioBufferSourceNode.prototype.stop=function(...args){
      const e=playing.get(this)
      if(e)e.stop=args[0]||this.context.currentTime
      return stop.apply(this,args)
    }
    AudioContext.prototype.createDynamicsCompressor=function(){
      probe.contexts++
      const compressor=create.call(this),meter=this.createAnalyser()
      compressor.connect(meter)
      meter.fftSize=4096
      const pcm=new Float32Array(meter.fftSize)
      probe.sample=()=>{
        meter.getFloatTimeDomainData(pcm)
        let peak=0
        for(const n of pcm)peak=Math.max(peak,Math.abs(n))
        probe.peak=Math.max(probe.peak,peak)
        return peak
      }
      const read=()=>{
        probe.sample()
        requestAnimationFrame(read)
      }
      read()
      return compressor
    }
  })
}
