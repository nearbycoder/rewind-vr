import { Action as A, Note as N, Phase as P, Mode as M, Hand as H, Spot as Z } from '../../content/contract.js'
import { drawTrailer,duration } from '../cinema/trailers.js'
import { games,createGame } from '../arcade/games.js'
import { score } from '../engine/saves.js'
import { Shift } from './shift.js'
import { physical,tag } from './physical.js'
import { canvas } from './electronics.js'
import { perform } from './clerk.js'
import { Senses } from './senses.js'
import { Prints } from './prints.js'
import { Weather } from './weather.js'
import { quietShop } from './eva.js'

export class Runtime extends Shift {
  samplerLevel(){
    const player=this.sampler
    if(!player)return
    const {volume,effects}=this.settings
    // A browser without Web Audio may also leave volume to the device buttons.
    player.muted=!volume||!effects
    player.volume=player.routed ? .61 : volume*effects*.61
  }
  track(cue,sound=true){
    if(this.sampler){
      this.sampler.onended=null
      this.sampler.pause()
    }
    this.cd=cue
    if(cue){
      const player=this.sampler??=new Audio()
      player.src='sounds/'+cue+'.mp3'
      this.mix.radio.stop()
      this.eva.clear()
      this.mix.hush()
      // Replacing the source rejects the previous play promise, even for the same track.
      const done=()=>{
        if(player.onended!==done)return
        player.onended=null
        this.cd=''
        this.refresh()
      }
      player.onended=done
      this.mix.route(player,[3.43,1.14,2.9])
      this.samplerLevel()
      player.play().catch(done)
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
    this.resetMedia()
    this.mix.radio.stop()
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
    if(this.game)return
    this.resetMedia()
    this.mix.radio.stop()
    const console=this.s.a.hand===H.CONSOLE&&this.s.a.playing
    if(console)this.electronics.vcrOn=true
    if(this.host.xr){
      // The game runs on the cabinet or the counter TV itself, never on a floating screen.
      this.cabinet=console?-1:id%2
      if(!console&&Math.hypot(this.host.signal[12]-4.8,this.host.signal[14]-.37-this.cabinet*1.014)>1.5)this.host.go(3)
      this.clipboard=false
    }
    this.mix.play('coinSlot',.78)
    this.game=createGame(id,this.s.a.seed)
    this.media='game'
    this.gameId=id
    this.projection=this.electronics.screen(8)
    this.nextGame=0
    this.host.controls[12]=1
    this.settle=this.host.time+.5
    this.stack=[]
    this.refresh()
  }
  resetMedia(){
    this.releaseInputs()
    this.track('',false)
    if(this.media)this.mix.stopEffects()
    this.eva.clear()
    this.mix.hush()
    this.electronics.show=''
    this.media=''
    this.projection=null
    this.cabinet=-1
    if(this.game)this.electronics.resetGame()
    this.game=null
  }
  closeMedia(){
    const game=this.media==='game'
    this.resetMedia()
    if(game){
      if(this.s.a.hand===H.CONSOLE&&this.s.a.playing){this.act(A.PAUSE);this.save()}
      if(!this.host.xr && this.s.a.mode===M.ARCADE){this.goto('games');return}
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
      if(h.xr&&this.cabinet>=0&&Math.hypot(signal[12]-5,signal[14]-.37-this.cabinet*1.014)>1.9&&!h.controls[3]&&h.time>this.settle){this.closeMedia();return}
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
        if(h.xr)this.toast((this.lastGame.won?'You did it! ':'Game over. ')+game.score+' points. '+(this.s.a.hand===H.CONSOLE?'Press red to play again.':'Grab the stick to play again.'))
        else this.goto('gameover')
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
    ctl[2]=h.xr?(this.media==='game'?5:this.clipboard?1:4):this.media||this.panel?1:0
    if(h.xr)this.surroundings(ctl)
    ctl[10]=+(this.paused||!this.mix.room)
    ctl[11]=this.zoomed && !(h.xr && (this.panel || this.media))?1:0
    ctl[13]+=(this.spin-ctl[13])*Math.min(1,dt*12)
    ctl[14]=this.talking>0?1:0
    this.talking-=dt
    if(this.tour)ctl[10]=0
    this.prints??=new Prints()
    this.prints.update(this,ctl)
    this.weather??=new Weather()
    ctl[31]=this.weather.step(this,dt)
  }
  // The rest of a headset frame's inputs: what is written nearby and who is standing there.
  surroundings(ctl){
    const {a}=this.s
    if(this.gone>=0&&(a.phase!==P.RECEIPT||this.gone!==a.served+a.missed))this.gone=-1
    if(this.after&&this.host.time>=this.after.at){const {run}=this.after;this.after=null;run()}
    this.notes.update()
    // One thing to read at a time. News still comes first.
    const quiet=this.host.sense[40]&&!this.warning&&!(this.message&&this.messageUntil-this.host.time>2.8)
    ctl[15]=+Boolean(this.notes.tip&&!this.clipboard&&!quiet&&this.media!=='game')
    ctl[16]=+Boolean(this.notes.said&&this.media!=='game')
    ctl[17]=+Boolean(this.eva.text&&!this.clipboard&&!this.media)
    ctl[18]=+(this.gone>=0)
    ctl[19]=this.cabinet
    ctl[20]=+this.fetch
    ctl[21]=+this.settings.hints
    ctl[22]=this.settings.learned
    // Walking away from the office PC signs the manager out.
    const away=Math.hypot(this.host.signal[12]-.95,this.host.signal[14]-2.4)
    if(away>3&&!this.clipboard&&(this.stack.length||this.media&&this.media!=='game')&&a.phase<P.CLOSED&&this.panel?.id!=='phone'){
      if(this.media)this.closeMedia()
      this.close()
    }
  }
  frame(h,dt,changed){
    const {s}=this,{a}=s
    if(changed){
      if(a.phase===P.FINISHED && this.panel?.id!=='report'){
        this.resetMedia()
        this.goto('report')
        this.save()
      }
      if(this.previousMotor&&!a.motor&&s.note===N.REWOUND){
        this.save()
        this.mix.brake(a.hand)
        this.eva.react(N.REWOUND)
        this.handled(N.REWOUND,a.selected)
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
    this.eva.frame()
    const radio=!this.tour&&!quietShop(a.mode)&&a.phase<P.CLOSED&&a.power&&!this.media&&!this.cd&&!a.playing
    this.mix.frame(a,s.stock[a.selected]?.position??0,radio)
    if(this.present&&h.time>this.present.at){this.toast(this.present.text);this.messageUntil=h.time+5;this.present=null}
    this.senses??=new Senses()
    this.senses.frame(this,dt)
    const z=h.signal[0]|0,arg=h.signal[1]|0,edge=h.signal[2]|0
    if(h.xr){
      if(!this.clipboard){
        if(z===Z.XR_KEY||this.ui.tablet.hot>=0)this.ui.tablet.hover(h.signal)
        if(h.signal[18])perform(this,h.signal)
      }else if(edge===4)this.board()
      else this.ui.aim(this,h.signal)
    }else if(edge===4 && !this.tour)this.toggle()
    else if(!this.media&&!this.panel && edge)physical(this,z,arg,edge)
    if(this.media&&this.mix.room)this.runMedia(dt)
    const hover=this.settings.hints && !this.media && !this.panel && !h.xr?tag(this,z,arg):''
    this.ui.frame(this,hover,changed)
    this.electronics.update()
  }
}
