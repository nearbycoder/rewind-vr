import { drawTrailer,duration } from './cinema/trailers.js'
import { catalog } from '../content/catalog.mjs'
import { icon } from './icons.js'

const stamp=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(Math.floor(t)%60).padStart(2,'0')
const tracks=[
  [[6.7,'doorClose'],[11.9,'thunder'],[14.8,'receipt']],
  [[3.5,'modem'],[7.3,'key'],[10.2,'phone'],[11.2,'answer'],[15.78,'power']],
  [[3.4,'tracking'],[9.88,'rewind'],[13,'clunk']],
  [[7.8,'coin'],[10.2,'doorClose'],[16.4,'drawer']],
  [[2.1,'power'],[5.6,'button'],[13.7,'pop'],[16.5,'door']],
  [[3.6,'scan'],[7.75,'arcade'],[12.4,'thunder'],[15.9,'power']],
  [[3.5,'coinSlot'],[7.91,'coin'],[11.6,'arcade'],[16.1,'receipt']],
  [[5.6,'phone'],[10.3,'key'],[12.3,'key'],[13.2,'button'],[17.1,'power']]
]
const storeCues=[[.4,'door'],[5.25,'pickup'],[6.78,'scan'],[7.45,'drawer'],[9,'open'],[10.67,'insert'],[12,'clunk'],[16.6,'popcorn'],[19.1,'coinSlot'],[21.5,'arcade'],[23,'doorClose']]

export function marquee(id,fx,reduced){
  const modal=id('cinema'),tube=id('tube'),screen=tube.getContext('2d'),reel=id('reel'),projection=reel.getContext('2d')
  const video=id('promo'),thumb=id('scrub')
  const board={index:0,t:5.4,run:!reduced,near:false,dirty:true}
  const feature={index:0,t:0,run:false,dirty:true,seconds:duration}
  let previous=0,then=0
  const setButton=(key,on)=>{
    id(key).innerHTML=icon(on?'pause':'play')
    id(key).setAttribute('aria-label',(on?'Pause':'Play')+(key==='toggle'?'':' preview'))
  }
  function flip(step){
    board.index=(board.index+step+8)%8
    board.t=.3
    board.dirty=true
    fx('button')
  }
  function preview(){
    const item=catalog[board.index]
    drawTrailer(screen,item,board.t)
    id('now').textContent=item.title.toUpperCase()
    id('counter').textContent=stamp(board.t)
    board.dirty=false
  }
  function playMovie(active){
    feature.run=active
    setButton('toggle',active)
    if(feature.index===-1){
      if(active)video.play().catch(()=>{feature.run=false;setButton('toggle',false)})
      else video.pause()
    }
  }
  function open(index){
    const game=index===-1
    feature.index=index;feature.t=0;feature.dirty=true
    feature.seconds=duration
    modal.classList.toggle('promo',game)
    id('reel-name').textContent=game?'BE KIND, REWIND • GAME TRAILER':catalog[index].title+'  •  PREVIEW'
    video.hidden=!game
    reel.hidden=game
    if(game){
      if(!video.hasAttribute('src'))video.src='trailer.mp4'
      video.currentTime=0
    }
    thumb.max=duration
    thumb.value=0
    id('time').textContent='00:00'
    modal.showModal()
    playMovie(true)
    fx('crt')
  }
  function seek(seconds){
    feature.t=Number(seconds)
    if(feature.index===-1)video.currentTime=feature.t
    feature.dirty=true
    id('time').textContent=stamp(feature.t)
    thumb.value=feature.t
  }
  function toggle(){
    if(feature.t>=feature.seconds-.04)seek(0)
    playMovie(!feature.run)
    fx('button')
  }
  function tick(now){
    requestAnimationFrame(tick)
    if(document.hidden){previous=now;return}
    const dt=previous?Math.min(.12,(now-previous)/1000):0
    previous=now
    if(modal.open){
      const isGame=feature.index===-1,track=isGame?storeCues:tracks[feature.index]
      if(feature.run){
        const was=feature.t
        feature.t=isGame?video.currentTime:Math.min(duration,feature.t+dt)
        if(track && feature.t-was<.25)for(const [at,sound] of track)if(at>was&&at<=feature.t)fx(sound)
        if(feature.t>=feature.seconds)playMovie(false)
      }
      if(feature.dirty||now>=then){
        if(!isGame&&(feature.dirty||feature.run||feature.t>=duration))drawTrailer(projection,catalog[feature.index],Math.min(duration-.05,feature.t),800,600)
        thumb.value=feature.t
        id('time').textContent=stamp(feature.t)
        feature.dirty=false
        then=now+1000/30
      }
      return
    }
    if(board.dirty||board.near&&board.run&&!document.querySelector('dialog[open]')){
      if(board.run)board.t+=dt
      if(board.t>=duration){board.t=0;board.index=(board.index+1)%8}
      if(board.dirty||now>=then){preview();then=now+1000/20}
    }
  }
  thumb.oninput=()=>seek(thumb.value)
  id('toggle').onclick=toggle
  id('restart').onclick=()=>{seek(0);playMovie(true);fx('clunk')}
  // The dialog itself cannot be a fullscreen element. Expand the player inside it.
  const player=id('player')
  id('full').onclick=async()=>{
    if(document.fullscreenElement){await document.exitFullscreen();return}
    if(player.requestFullscreen){
      try{await player.requestFullscreen();return}catch{}
    }
    if(feature.index===-1 && video.webkitEnterFullscreen)video.webkitEnterFullscreen()
    else modal.classList.toggle('expand')
  }
  modal.onkeydown=e=>{if(e.code==='Space'&&e.target===modal){e.preventDefault();toggle()}}
  video.onloadedmetadata=()=>{feature.seconds=video.duration;thumb.max=video.duration}
  video.onended=()=>playMovie(false)
  modal.addEventListener('close',()=>{
    if(document.fullscreenElement===player)document.exitFullscreen().catch(()=>{})
    modal.classList.remove('expand')
    playMovie(false)
    fx('eject')
  })
  id('watch').onclick=()=>open(-1)
  id('tube-button').onclick=()=>open(board.index)
  id('channel-left').onclick=()=>flip(-1)
  id('channel-right').onclick=()=>flip(1)
  id('channel-play').onclick=()=>{board.run=!board.run;setButton('channel-play',board.run);fx('button')}
  setButton('channel-play',board.run)
  const observer=new IntersectionObserver(([entry])=>{board.near=entry.isIntersecting},{rootMargin:'70px'})
  observer.observe(tube)
  Promise.all(['900 32px "Barlow Condensed"','700 32px "Barlow Condensed"','700 26px Barlow','700 23px "Space Mono"','400 16px "Press Start 2P"'].map(f=>document.fonts.load(f))).then(()=>{board.dirty=true;feature.dirty=true})
  requestAnimationFrame(tick)
  return open
}
