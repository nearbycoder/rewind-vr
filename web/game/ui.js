import { Action as A, Mode as M, Phase as P, Hand as H } from '../../content/contract.js'
import { cursed } from '../../content/nightmare.js'
import { games } from '../arcade/games.js'
import { cash,dialogue,alertFor,clock,clueNumber } from './dialogue.js'
import { button,nav } from './commands.js'
import { Tablet,paged,controls,channel,transport } from './tablet.js'
import { element as el,icon,iconsIn } from '../icons.js'
const by=id=>document.getElementById(id)
const bind=(id,fn)=>by(id).addEventListener('click',fn)
const show=(id,on)=>{by(id).hidden=!on}
const text=(id,str)=>{if(by(id).textContent!==str)by(id).textContent=str}
const graphic=(id,name)=>by(id).innerHTML=icon(name)
const padKeys={KeyW:'up',ArrowUp:'up',KeyS:'down',ArrowDown:'down',KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',Space:'action',KeyZ:'action',Enter:'action'}

// The shift refreshes a frame after most actions. Keep buttons that would come out identical,
// so a slow tap still lands on the element it started on and keyboard focus stays put.
const drawn=new WeakMap()
const same=(root,list,scope='')=>{
  const key=JSON.stringify([scope,list.map(b=>[b.label,b.detail,b.kind,b.cover])])
  if(drawn.get(root)===key)return true
  drawn.set(root,key)
  return false
}

export class UI {
  constructor(){iconsIn()}
  attach(g) {
    this.g=g
    this.tablet=new Tablet(g)
    this.context=by('picture').getContext('2d',{alpha:false})
    this.context.imageSmoothingEnabled=false
    this.lastFocus=null
    this.over=false
    this.hiddenHUD=false
    this.mouse={x:0,y:0}
    // Two quick clicks can land on consecutive frames with no intervening frame at rest.
    // Touch has its own two-finger gesture delay in the flat controls.
    by('scene').addEventListener('pointerdown',e=>{
      if(e.isPrimary&&e.pointerType!=='touch'&&e.button===0)g.host.controls[23]=1
    })
    by('scene').addEventListener('pointermove',e=>{this.mouse={x:e.clientX,y:e.clientY};this.over=e.pointerType==='mouse'})
    by('scene').addEventListener('pointerleave',()=>{this.over=false})
    by('scene').addEventListener('focus',()=>{this.lastFocus=null})
    // The VR button unlocks in vr() on activation. A long press must not start the
    // greeting on the flat page and cut it off when the headset takes over.
    window.addEventListener('pointerdown',e=>{if(!by('vr').contains(e.target))g.mix.unlock()},{capture:true})
    window.addEventListener('keydown',e=>this.down(g,e),{capture:true})
    window.addEventListener('keyup',e=>g.keys.delete(padKeys[e.code]),{capture:true})
    bind('manage',()=>g.show('manager'))
    bind('menu',()=>g.show('menu'))
    bind('travel',()=>g.show('travel'))
    bind('turn-left',()=>g.turn(1));bind('turn-right',()=>g.turn(-1))
    bind('goal',()=>g.show('goal'))
    bind('report',()=>g.show('report'))
    bind('incident',()=>g.show('incident'))
    bind('volume',()=>{
      if(g.settings.volume)this.beforeMute=g.settings.volume
      g.set('volume',g.settings.volume?0:this.beforeMute||.78)
      g.mix.play('button')
    })
    bind('vr',()=>g.vr())
    bind('back',()=>g.back())
    bind('dismiss',()=>g.close())
    bind('stop',()=>g.closeMedia())
    bind('previous',()=>this.changePage(-1))
    bind('next',()=>this.changePage(1))
    bind('return-ui',()=>this.hideHUD(false))
    by('find').addEventListener('input',e=>{
      if(!g.panel)return
      g.panel.query=e.target.value
      g.panel.page=0
      this.drawItems()
    })
    by('drawer').addEventListener('click',event=>{if(event.target===by('drawer'))g.close()})
    by('media').addEventListener('click',event=>{if(event.target===by('media'))g.closeMedia()})
    document.addEventListener('click',event=>{if(event.target.closest('.hud-top button'))g.mix.play('key',.38)})
    this.immersive(false)
  }
  immersive(active){
    document.body.classList.toggle('immersive',active)
    this.tablet.hot=-1
    if(!active)this.xrButton=null
  }
  hideHUD(val){
    this.hiddenHUD=val
    document.body.classList.toggle('hide-hud',val)
    show('return-ui',val)
  }
  down(g,e){
    if(e.altKey||e.metaKey||e.ctrlKey||g.host.xr)return
    const k=e.code
    const block=()=>{e.stopImmediatePropagation();e.preventDefault()}
    if(e.target===by('find')&&k!=='Escape'){e.stopImmediatePropagation();return}
    if(k==='Tab'&&(g.media||g.panel)){
      const elements=[...by(g.media?'media':'drawer').querySelectorAll('button,input')].filter(b=>b.offsetWidth&&!b.disabled)
      const first=elements[0],last=elements.at(-1)
      if(e.shiftKey&&e.target===first){block();last?.focus()}
      if(!e.shiftKey&&e.target===last){block();first?.focus()}
      return
    }
    if(!e.repeat&&e.target!==by('vr'))g.mix.unlock()
    if(k==='Escape'){
      block()
      if(this.hiddenHUD)this.hideHUD(false)
      else if(g.panel||g.media)g.back()
      else if(g.zoomed)g.zoom()
      else g.show('menu')
      return
    }
    if((k==='Space'||k==='Enter')&&e.target.tagName==='BUTTON'){e.stopImmediatePropagation();return}
    if(g.media) {
      if(g.media==='game'&&padKeys[k]){
        block()
        if(!e.repeat){g.keys.add(padKeys[k]);g.game.tap(padKeys[k])}
      }
      else if(k==='Space'){block();if(!e.repeat)g.control('play')}
      return
    }
    if(k==='Space'||k==='Enter'){
      if(!g.panel&&!g.tour){block();if(!e.repeat)g.use(this.hotkeys[0]);return}
    }
    if(k==='KeyQ'){block();if(!e.repeat)g.toggle();return}
    if(e.repeat)return
    if(g.panel){
      if(k==='ArrowLeft'||k==='ArrowRight'){block();this.changePage(k==='ArrowRight'?1:-1)}
      if(/^Digit[1-6]$/.test(k)){block();g.use(this.pageButtons?.[Number(k.at(-1))-1])}
      return
    }
    if(g.tour){
      if(k==='ArrowLeft'||k==='ArrowRight'){block();g.station(g.position+(k==='ArrowRight'?1:-1))}
      return
    }
    if(/^Digit[1-6]$/.test(k)){block();g.use(this.hotkeys[Number(k.at(-1))-1]);return}
    const commands={
      KeyM:()=>g.show('manager'),KeyT:()=>g.show('travel'),KeyH:()=>this.hideHUD(!this.hiddenHUD),
      KeyV:()=>g.host.vr&&g.vr(),KeyF:()=>g.s.a.selected>=0&&g.zoom(),KeyP:()=>g.show('menu'),
      KeyE:()=>g.use(this.hotkeys[0]),KeyR:()=>g.act(A.REWIND),KeyC:()=>g.travel(0),
      BracketLeft:()=>g.turn(1),BracketRight:()=>g.turn(-1)
    }
    if(commands[k]){block();commands[k]()}
  }
  render(g){
    if(g.host.xr){this.tablet.paint();return}
    const {s}=g,{a}=s
    show('vr',g.host.vr&&!g.tour)
    show('manage',!g.tour)
    show('travel',!g.tour&&!a.realm)
    show('incident',!g.tour&&!!alertFor(s)&&a.phase<P.CLOSED)
    show('stats',g.showStats)
    show('station-controls',!g.panel&&!g.media&&!a.realm)
    show('drawer',g.panel&&!g.media)
    show('media',!!g.media)
    show('desk',!g.panel&&!g.media)
    show('hover',false)
    show('goal',!g.tour)
    show('report',!g.tour)
    show('status',!g.tour)
    show('menu',!g.tour)
    by('scene').inert=Boolean(g.panel||g.media)
    by('desk').inert=Boolean(g.panel||g.media)
    document.querySelector('.hud-top').inert=Boolean(g.panel||g.media)
    graphic('volume',g.settings.volume?'sound':'mute')
    by('volume').setAttribute('aria-pressed',String(!g.settings.volume))
    const incident=alertFor(s)
    text('incident',incident?'!  '+incident[0]:'')
    if(g.media){show('notice',false);this.screen(g);return}
    if(g.panel)this.drawSheet(g)
    else {
      if(this.wasDialog)by('scene').focus({preventScroll:true})
      this.wasDialog=false
      if(g.tour)this.tour(g)
      else this.counter(g)
    }
    this.counts(g)
    this.notify(g)
  }
  counts(g){
    const {s}=g,{a}=s
    const score=[M.RUSH,M.ARCADE,M.CHALLENGE].includes(a.mode)
    let progress='Visit '+(a.tonight+(a.phase===P.RECEIPT?0:1))+' / '+a.quota
    if(a.mode===M.RUSH)progress=clock(1800-a.shift_time)
    else if(a.mode===M.CHALLENGE)progress='Clue '+clueNumber(a)+'/10'
    else if(a.mode===M.NIGHTMARE)progress='Tapes '+a.spooky+'/3'
    else if(a.mode===M.COLLECTOR)progress='Rare '+a.trophy+'/'+a.goal
    else if(a.mode===M.ASMR)progress='Rewinds '+a.reel_count
    else if(a.mode===M.SANDBOX)progress='Sandbox'
    else if(a.mode===M.ARCADE)progress='Free play'
    else if(a.tonight>=a.quota)progress=a.tonight+' visits'
    text('year',String(a.year))
    text('progress',progress)
    text('balance',score?a.score+' pts':s.free?a.mode===M.SANDBOX?'$∞':'':cash(a.cash))
    text('reputation',score?a.served+' served':s.free?'':'★ '+a.rep)
    show('reputation',a.mode!==M.ARCADE && (!s.free||score))
    show('balance',!s.free||score||a.mode===M.SANDBOX)
  }
  changePage(delta){
    const g=this.g
    if(!g.panel||!g.sheet)return
    const {pages}=paged(g.panel,g.sheet)
    g.panel.page=(g.panel.page+delta+pages)%pages
    if(g.host.xr)this.tablet.paint()
    else this.drawItems()
  }
  tour(g){
    const {name,text:body,n,total}=g.tourPoint
    text('speaker',name);text('line',body);text('stage','STORE TOUR • '+n+'/'+total)
    const actions=[button('Previous',()=>g.station(g.position-1)),button('Next stop',()=>g.station(g.position+1),'','main'),
      button('Play now',()=>{location.href='play.html'}),button('Back to website',()=>g.leave())]
    this.drawQuick(actions)
  }
  counter(g){
    const {s}=g,{a}=s
    const [name,body]=dialogue(s)
    text('speaker',name)
    text('line',body)
    const stages=['Customer request','Checkout','Return','Receipt','Closing time','Final report']
    let stage=stages[a.phase]
    if([M.ASMR,M.ARCADE,M.NIGHTMARE].includes(a.mode))stage=s.campaign.name
    else if(a.mode===M.CHALLENGE)stage='Guess the title'
    if(a.selected>=0 && !a.scanned && !a.realm)stage=s.catalog[a.selected].title
    text('stage',stage.toUpperCase())
    const quick=g.quick
    const options=quick.filter(item=>item.kind==='jacket')
    const chosen=options.length?options:quick.slice(0,3)
    const ask=quick.find(item=>item.label==='Ask a question')
    if(options.length && ask)chosen.push(ask)
    if(quick.some(b=>!chosen.includes(b))||g.zoomed || a.selected>=0)chosen.push(nav(g,'More','guide'))
    if(g.host.station && !a.realm && a.mode!==M.ARCADE)chosen.push(button('Counter',()=>g.travel(0)))
    this.drawQuick(chosen)
  }
  drawQuick(list){
    this.hotkeys=list
    const root=by('shortcuts')
    if(same(root,list))return
    const focused=root.contains(document.activeElement)
    root.replaceChildren()
    root.classList.toggle('has-boxes',list.some(c=>c.kind==='jacket'))
    list.forEach((item,i)=>{
      const b=el('button','control '+item.kind)
      b.setAttribute('aria-label',item.label)
      if(item.detail)b.title=item.detail
      const k=el('kbd','',String(i+1))
      if(item.cover>=0){
        const img=el('img')
        img.src='covers/'+item.cover+'.webp';img.alt=''
        b.append(img)
      }
      b.append(k,el('span','',item.label))
      b.onclick=()=>this.g.use(this.hotkeys[i])
      root.append(b)
    })
    if(focused)(root.querySelector('.main')??root.firstElementChild??by('scene')).focus({preventScroll:true})
  }
  drawSheet(g){
    const open=this.wasDialog!==g.panel
    this.wasDialog=g.panel
    const {sheet}=g
    text('kicker',sheet.kicker)
    text('heading',sheet.title)
    text('bodycopy',sheet.body)
    show('filter',sheet.searchable)
    show('jacket',sheet.jacket>=0)
    show('back',g.stack.length>1)
    if(sheet.searchable)by('find').value=g.panel.query||''
    if(sheet.jacket>=0)by('jacket').src='covers/'+sheet.jacket+'.webp'
    this.drawItems()
    if(open){
      by('sheet').scrollTop=0
      by('dismiss').focus({preventScroll:true})
    }
  }
  drawItems(){
    const g=this.g
    const {buttons,pages,current,total}=paged(g.panel,g.sheet)
    this.pageButtons=buttons
    const root=by('items'),oldFocus=root.contains(document.activeElement)?Array.from(root.children).indexOf(document.activeElement):-1
    show('paging',pages>1)
    text('page',(current+1)+' / '+pages)
    if(same(root,buttons,g.panel.id))return
    root.replaceChildren()
    for(const [i,item] of buttons.entries()) {
      const b=el('button','option '+item.kind)
      if(item.cover>=0) {
        const img=el('img');img.src='covers/'+item.cover+'.webp';img.alt=''
        b.append(img)
      }
      const words=el('span')
      words.append(el('strong','',item.label))
      if(item.detail)words.append(el('small','',item.detail))
      b.append(words)
      b.setAttribute('aria-label',item.label)
      b.onclick=()=>g.use(this.pageButtons[i])
      root.append(b)
    }
    if(!total)root.append(el('p','empty','No matching titles. Try another search.'))
    if(oldFocus>=0)root.children[oldFocus]?.focus({preventScroll:true})
  }
  screen(g){
    const opening=this.wasDialog!==true
    this.wasDialog=true
    text('channel',channel(g))
    const keys=by('transport'),arcade=g.media==='game',list=controls(g)
    if(!same(keys,list.map(label=>({label})),g.media)){
      keys.className=arcade?'arcade':''
      keys.replaceChildren()
      for(const key of list){
        const b=el('button','transport '+key)
        b.setAttribute('aria-label',key)
        if(arcade){
          b.onpointerdown=e=>{
            if(e.button!==0)return
            e.preventDefault()
            b.setPointerCapture(e.pointerId)
            g.pads.add(key)
            g.game.tap(key)
          }
          b.onpointerup=b.onlostpointercapture=b.onpointercancel=()=>g.pads.delete(key)
          b.oncontextmenu=e=>e.preventDefault()
          // Native keyboard and assistive clicks have no preceding pointer press.
          b.onclick=e=>{if(e.detail===0)g.game.tap(key)}
        }else b.onclick=()=>g.control(key)
        keys.append(b)
      }
      if(arcade)keys.append(el('p','pad-help','WASD or arrows to move • Space for action'))
    }
    list.forEach((key,i)=>{keys.children[i].textContent=transport(g,key)})
    if(opening)by('picture').focus({preventScroll:true})
    this.project(g)
  }
  project(g){
    if(g.host.xr)this.tablet.project()
    else if(g.projection)this.context.drawImage(g.projection,0,0,640,480)
  }
  aim(g,sig){this.tablet.aim(g,sig)}
  caption(words){
    for(const id of ['eva','eva-panel']){
      text(id,words?'Eva · '+words:'')
      show(id,Boolean(words))
    }
  }
  notify(g){
    if(g.host.xr){this.tablet.paint();return}
    text('notice',g.message)
    by('notice').classList.toggle('bad',g.warning)
    show('notice',g.message&&!g.media)
  }
  frame(g,label,changed){
    if(g.host.xr)return
    if(changed){
      this.counts(g)
      const a=g.s.a
      if(a.motor||a.playing||a.mode===M.ASMR)text('line',dialogue(g.s)[1])
    }
    const hover=by('hover'),point=this.mouse
    if(label&&this.over&&!this.hiddenHUD){
      text('hover',label)
      if(hover.hidden)hover.hidden=false
      hover.style.left=Math.min(point.x+18,innerWidth-hover.offsetWidth-14)+'px'
      hover.style.top=Math.max(6,point.y-41)+'px'
    }else if(!hover.hidden)hover.hidden=true
    const cursor=label?'pointer':'default'
    if(by('scene').style.cursor!==cursor)by('scene').style.cursor=cursor
    if(g.showStats && g.host.frames%20===0) {
      const {draws,instances,triangles,frameMs}=g.host.stats
      text('stats',frameMs.toFixed(1)+' ms • '+draws+' draws • '+instances+' instances • '+triangles+' tris')
    }
  }
  error(error){
    show('loading',true)
    by('loading').classList.add('error')
    text('note',error.message||String(error))
  }
}
