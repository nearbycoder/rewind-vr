// Eva works the other end of the counter. She never reads out a customer's clue or names a case.
import { Mode as M, Note as N, Phase as P, Media as F, Status as S, Hand as H } from '../../content/contract.js'

export const lines={
  nights:'Welcome to nights. The coffee’s from Tuesday.',
  request:'Check the request. Then scan the case.',
  wrong:'Wrong movie. Try again.',
  rewind:'Rewind that one. They’ve seen the ending.',
  shelf:'Back on the shelf. Beautiful.',
  pick:'That’s the one. Nice pick.',
  card:'Card first.',
  sleep:'Go get some sleep.'
}

export const quietShop=mode=>mode===M.NIGHTMARE||mode===M.ASMR
const upcoming={
  [P.REQUEST]:['request','pick','wrong'],[P.APPROVED]:['card'],
  [P.RETURN]:['rewind','shelf'],[P.RECEIPT]:['sleep'],[P.CLOSED]:['nights']
}

export function remark(s,n,previous,status){
  const {a,stock}=s,t=stock[a.selected]
  if(quietShop(a.mode)||a.mode===M.ARCADE)return
  if(n===N.CLOSED)return 'sleep'
  if(n===N.BEGUN)return 'nights'
  if(n===N.FILED&&(status===S.BIN||status===S.MISPLACED))return 'shelf'
  if(n===N.SCANNED||n===N.CORRECT)return 'pick'
  if(n===N.NEED_CARD)return 'card'
  if(n===N.NO_MATCH&&stock[previous]&&stock[previous].format!==F.GAME&&stock[a.target]?.format!==F.GAME)return 'wrong'
  if((n===N.NEED_REWIND||n===N.CHECKED||n===N.FIXED)&&t?.format===F.VHS&&!t.damage&&t.position)return 'rewind'
  if((n===N.ARRIVED||n===N.PICKED&&t?.status===S.SHELF&&a.hand===H.CLOSED)&&a.phase===P.REQUEST&&a.target>=0&&
    a.mode!==M.CHALLENGE&&a.guest!==0&&!a.attempts&&a.power)return 'request'
}

// The same decision drives the caption even if sound is muted or the clip is missing.
// Leave room for replies and never queue up instructions that might no longer be true.
export class Eva {
  constructor(g){
    this.g=g
    this.last=new Map()
    this.next=0
    this.text=''
  }
  clear(){
    this.checkAt=0
    if(!this.text)return
    this.g.mix.quiet()
    this.line=null
    this.text=''
    this.g.ui.caption('')
  }
  say(line){
    const {host,mix,media,cd,tour,ui}=this.g,now=host.time
    if(!line||!mix.room||tour||media||cd||now<this.next||now-(this.last.get(line)??-60)<40)return
    this.last.set(line,now)
    this.next=now+4.5
    this.line=line
    this.text=lines[line]
    this.until=now+Math.max(2.2,this.text.length*.042+1.6)
    ui.caption(this.text)
    mix.say('eva-'+line)
  }
  react(note,previous,status){
    const {s,host}=this.g
    this.checkAt=0
    if(note===N.BEGUN||note===N.ARRIVED||note===N.CLOSED||
      this.line==='request'&&(s.a.phase!==P.REQUEST||note===N.NO_MATCH||note===N.NEED_REWIND||note===N.BROKEN)||
      this.line==='wrong'&&note===N.SCANNED||
      this.line==='card'&&s.a.card||
      this.line==='rewind'&&(note===N.REWOUND||note===N.PARKED||note===N.BROKEN))this.clear()
    // Let a quick scan finish before offering help. A new action cancels the reminder.
    if(note===N.PICKED)this.checkAt=host.time+.7
    else this.say(remark(s,note,previous,status))
  }
  frame(){
    const {s,host,mix,panel,media}=this.g,{a}=s
    if(this.text&&host.time>this.until)this.clear()
    if(this.checkAt&&host.time>=this.checkAt){
      this.checkAt=0
      if(!panel)this.say(remark(s,N.PICKED))
    }
    const open=!media&&!this.g.tour&&!quietShop(a.mode)&&a.mode!==M.ARCADE
    if(this.welcome&&mix.started&&!host.entering&&mix.room){
      this.welcome=false
      if(open&&!panel&&host.station===0&&a.phase===P.REQUEST&&a.selected<0&&!a.hints&&a.power&&a.mode!==M.CHALLENGE)this.say('nights')
    }
    // Prepare just the replies for the current task. Never fetch lines for a silent shift.
    if(open&&mix.audible&&mix.clerk&&(this.phase!==a.phase||this.mode!==a.mode)){
      this.mode=a.mode
      this.phase=a.phase
      const replies=a.mode===M.CHALLENGE?['pick']:upcoming[a.phase]??[]
      for(const line of replies)mix.get('eva-'+line)
    }
  }
}
