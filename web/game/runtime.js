import { Action as A, Note as N, Phase as P, Mode as M, Hand as H, Spot as Z } from '../../content/contract.js'
import { drawTrailer,duration } from '../cinema/trailers.js'
import { games,createGame } from '../arcade/games.js'
import { score } from '../engine/saves.js'
import { Shift } from './shift.js'
import { physical,tag } from './physical.js'
import { canvas } from './electronics.js'

export class Runtime extends Shift {
  track(cue,sound=true){
    const player=this.sampler??=new Audio()
    player.pause()
    this.cd=cue
    if(cue){
      player.src='sounds/'+cue+'.mp3'
      player.volume=this.settings.volume*.61
      player.onended=()=>{this.cd='';this.refresh()}
      player.play().catch(()=>{this.cd=''})
    }else if(sound)this.mix.play('eject')
    if(sound)this.refresh()
  }
  powerTV(){
    this.electronics.vcrOn=!this.electronics.vcrOn
    this.electronics.update(true)
    this.mix.play('crt')
    this.refresh()
  }
  watch(kind,id=0){
    this.mix.play(kind==='camera'?'tracking':'crt',.64)
    this.media=kind
    this.electronics.show=kind
    this.electronics.vcrOn=true
    this.clip=id
    this.clipTime=0
    this.clipPaused=false
    this.clipNext=0
    this.projection=kind==='demo'?canvas(640,480):this.electronics.screen(kind==='camera'?11:7)
    this.electronics.update(true)
    this.host.controls[12]=1
    this.refresh()
  }
  startGame(id){
    this.mix.play('coinSlot',.78)
    this.game=createGame(id,this.s.a.seed)
    this.media='game'
    this.gameId=id
    this.keys.clear()
    this.pads.clear()
    this.projection=this.electronics.screen(8)
    this.gate=true
    this.nextGame=0
    this.host.controls[12]=1
    this.stack=[]
    this.refresh()
  }
  closeMedia(){
    const game=this.media==='game'
    this.electronics.show=''
    this.media=''
    this.projection=null
    this.pads.clear()
    this.keys.clear()
    if(game){
      this.game=null
      if(this.s.a.hand===H.CONSOLE && this.s.a.playing)this.act(A.PAUSE)
      if(this.host.xr || this.s.a.mode===M.ARCADE){this.goto('games');return}
    }
    this.refresh()
  }
  control(which){
    const {a}=this.s
    if(which==='close'){this.closeMedia();return}
    if(this.media==='camera'){
      this.electronics.camera=1-this.electronics.camera
      this.mix.play('button')
      this.electronics.update(true)
    }else if(this.media==='demo'){
      if(which==='play')this.clipPaused=!this.clipPaused
      else this.clipTime=0
      this.clipNext=0
      this.mix.play('button')
    }else if(this.media==='video'){
      if(a.hand===H.PLAYER){
        this.act(which==='rewind'?A.REWIND:a.playing?A.PAUSE:A.PLAY)
      }else this.powerTV()
    }
    this.refresh()
  }
  runMedia(dt){
    const h=this.host,signal=h.signal
    let paint=false
    if(this.media==='game'){
      const game=this.game
      if(!signal[11])this.gate=false
      const input=name=>this.keys.has(name)||this.pads.has(name)||this.ui.xrButton===name
      const enabled=!this.gate&&signal[11]!==0
      game.step(dt,{
        left:input('left')||signal[9]<-.32,
        right:input('right')||signal[9]>.32,
        up:input('up')||signal[10]>.32,
        down:input('down')||signal[10]<-.32,
        action:input('action')||enabled&&!this.ui.xrButton
      })
      if(game.cue){this.mix.game(game.cue);game.cue=''}
      if(h.time>=this.nextGame||game.over) {
        this.nextGame=h.time+1/(h.xr?35:48)
        game.draw(this.electronics.buffers[8],480,360)
        this.electronics.upload(8)
        paint=true
      }
      if(game.over){
        this.lastGame={id:this.gameId,score:game.score,won:game.won}
        score(games[this.gameId].id,game.score)
        this.act(A.ARCADE_RESULT,game.score)
        this.closeMedia()
        this.goto('gameover')
        return
      }
    } else if(this.media==='demo'){
      if(!this.clipPaused)this.clipTime=(this.clipTime+dt)%duration
      if(h.time>=this.clipNext){
        this.clipNext=this.clipPaused?Infinity:h.time+1/24
        drawTrailer(this.projection.getContext('2d'),this.s.catalog[this.clip],this.clipTime)
        paint=true
      }
    }else if(h.time>=(this.nextMirror||0)){
      this.nextMirror=h.time+1/24
      paint=true
    }
    if(paint)this.ui.project(this)
  }
  before(h,dt){
    const ctl=h.controls
    ctl[2]=h.xr?(this.media?3:this.panel?1:0):this.media||this.panel?1:0
    ctl[10]=+(this.paused||document.hidden)
    ctl[11]=this.zoomed && !(h.xr && (this.panel || this.media))?1:0
    ctl[13]+=(this.spin-ctl[13])*Math.min(1,dt*12)
    ctl[14]=this.talking>0?1:0
    this.talking-=dt
    if(this.tour)ctl[10]=0
  }
  frame(h,dt,changed){
    const {s}=this,{a}=s
    if(changed){
      if(a.phase===P.FINISHED && this.panel?.id!=='report'){
        this.media=''
        this.goto('report')
        this.save()
      }
      if(this.previousMotor&&!a.motor&&s.note===N.REWOUND){
        this.mix.play('clunk')
        this.toast('Rewound to 00:00')
        this.host.haptic(.5,53)
      }
      if(this.previousPlay&&!a.playing&&s.note===N.STOPPED)this.mix.play('clunk')
      const mediaKey=[a.phase,a.watched,a.motor,a.playing,a.hand,a.realm].join(',')
      if(mediaKey!==this.mediaKey){this.mediaKey=mediaKey;this.refresh()}
    }
    this.previousMotor=a.motor
    this.previousPlay=a.playing
    if(this.lastRealm!==a.realm){
      if(!h.xr && a.realm)h.flat.lookAt(0,1.486,-1)
      if(this.lastRealm>0 && !a.realm)h.go(0)
      this.lastRealm=a.realm
    }
    if(this.message && h.time>this.messageUntil){this.message='';this.ui.notify(this)}
    if(!this.tour)this.book.update(dt,changed && (a.mode===M.RUSH||a.motor||a.playing||a.watched))
    this.mix.frame(dt,a)
    const z=h.signal[0]|0,arg=h.signal[1]|0,edge=h.signal[2]|0
    if(edge===4 && !this.tour)this.toggle()
    else if(h.xr&&(this.panel||this.media))this.ui.aim(this,h.signal)
    else if(!this.media&&!this.panel && edge)physical(this,z,arg,edge)
    if(this.media)this.runMedia(dt)
    const hover=this.settings.hints && !this.media && !this.panel && !h.xr?tag(this,z,arg):''
    this.ui.frame(this,hover,changed)
    this.electronics.update()
  }
}
