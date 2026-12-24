import { icon,iconsIn,element } from './icons.js'
import { campaigns } from '../content/campaigns.js'
import { Mixer } from './engine/sound.js'
import { download,slot } from './engine/saves.js'
import { shelves } from './catalog.js'
import { membership } from './card.js'
import { marquee } from './marquee.js'

const id=key=>document.getElementById(key)
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const sound=new Mixer()
let on=false
function fx(name){
  if(on)sound.play(name,.61)
}
iconsIn()
const openPreview=marquee(id,fx,reduced)
shelves(id,openPreview,fx)
membership(id,download,()=>fx('card'))

id('ambience').onclick=()=>{
  on=!on
  if(on)sound.unlock()
  sound.set(on?.78:0,.5)
  sound.inside(on)
  id('ambience').innerHTML=icon(on?'sound':'mute')
  id('ambience').setAttribute('aria-label',(on?'Turn off':'Turn on')+' rain sounds')
  id('ambience').setAttribute('aria-pressed',String(on))
  fx('door')
}
document.addEventListener('visibilitychange',()=>sound.inside(on&&!document.hidden))
function navigation(open){
  id('navigation').classList.toggle('visible',open)
  id('mobile-menu').innerHTML=icon(open?'close':'menu')
  id('mobile-menu').setAttribute('aria-expanded',String(open))
}
id('mobile-menu').onclick=()=>navigation(!id('navigation').classList.contains('visible'))
document.addEventListener('click',e=>{if(!e.composedPath().includes(id('mobile-menu'))&&id('navigation').classList.contains('visible'))navigation(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')navigation(false)})
for(const dialog of document.querySelectorAll('dialog')){
  dialog.querySelector('[data-exit]').onclick=()=>dialog.close()
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return
    const r=dialog.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
  })
}
const modes=id('modes-list')
function choose(i){
  const c=campaigns[i],saved=slot(c)
  Array.from(modes.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  id('mode-name').textContent=c.name
  id('mode-info').textContent=c.line
  id('choose-mode').href='play.html?mode='+c.id
  id('start-mode').textContent=(saved?'Continue ':'Play ')+c.name
  id('year').hidden=c.id!=='career'
}
campaigns.forEach(({name},i)=>{
  const btn=element('button','',name)
  btn.onclick=()=>{choose(i);fx('button')}
  modes.append(btn)
})
id('year').onclick=()=>{location.href='play.html?mode=career&year=1988'}
choose(0)
if(slot(campaigns[0]))id('play-copy').textContent='Continue'

function showers(){
  const rain=id('rain'),c=rain.getContext('2d'),drops=[]
  let last=0,visible=true
  const adapt=()=>{
    rain.width=Math.round(Math.min(1200,rain.clientWidth)*.85)
    rain.height=Math.round(rain.width*rain.clientHeight/Math.max(1,rain.clientWidth))
  }
  const resize=new ResizeObserver(adapt)
  resize.observe(rain)
  new IntersectionObserver(([e])=>{visible=e.isIntersecting}).observe(rain)
  adapt()
  for(let i=0;i<285;i++)drops.push([Math.random(),Math.random(),.23+Math.random()*.8])
  function draw(ms){
    requestAnimationFrame(draw)
    if(ms-last<40||!visible||document.hidden)return
    last=ms
    const w=rain.width,h=rain.height
    c.clearRect(0,0,w,h)
    c.strokeStyle='#aedbff'
    for(const [x,y,d] of drops){
      const yp=(y+ms*d*.00065)%1.04
      if(yp<.83&&x>.48&&x<.93&&d<.64)continue
      const u=Math.floor(((x-yp*.072+1)%1)*w)
      const v=Math.floor(yp*h)
      c.globalAlpha=d*(.09+x*.34)
      c.beginPath();c.moveTo(u,v);c.lineTo(u+Math.ceil(d*2),v-4-d*7);c.stroke()
    }
  }
  requestAnimationFrame(draw)
}
if(!reduced)showers()
