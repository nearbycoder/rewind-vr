import {TAU,dots} from './ink.js'
import {courier} from './circuit.js'

// A figure is drawn in depth order. The limb tapers at the joint, with an
// independently rotated second segment so skates and props stay on the ground.
function limb(a,p,from,joint,to,w,far=false) {
  const {ink,mid,base,lit} = p
  const {group,poly,circle,line} = a
  const skin=far?mid:lit
  function segment([x,y],[u,v],top,end) {
    const n=Math.hypot(u-x,v-y)
    group(x,y,Math.atan2(v-y,u-x),() => {
      poly(ink,0,-top,n*.32,-top*1.07,n,-end,n,end,n*.24,top*1.19,0,top)
      circle(ink,0,0,top)
      circle(ink,n,0,end)
      poly(skin,0,-top+2,n*.31,-top+2,n,-end+2,n,end-2,n*.28,top-2,0,top-2)
      circle(skin,0,0,top-2)
      circle(skin,n,0,end-2)
      poly(far?ink:base,n*.13,top*.32,n*.41,top*.71,n*.89,end*.29,n,end-2,n*.29,top*.99)
      line(far?base:p.paper,1.4,n*.18,-top*.64,n*.65,-end*.73)
    })
  }
  segment(from,joint,w,w*.66)
  segment(joint,to,w*.69,w*.44)
}

function boot(a,p,x,y,angle,kind) {
  const {group,shape,line,circle,poly} = a
  group(x,y,angle,() => {
    shape(p.ink,'M-12 -10 8 -11 14 -2 33 1 Q48 5 41 14 L-14 14Z')
    poly(p.spot,-7,-7,5,-7,16,3,35,7,11,5,-6,9)
    line(p.paper,2.6,-11,12,38,12)
    if (kind==='hockey'||(kind==='skater' && /ice/i.test(a.item.title))) {
      line(p.paper,3,-6,13,-6,19,26,19,26,13)
      line(p.ink,3,-18,20,31,20,43,17)
      line(p.lit,1,-18,21,31,21,43,18)
    } else if (kind==='skater') {
      for(let j=0;j<3;j++) circle(p.ink,-7+j*18,20,6,p.lit,1.4)
    }
    if (kind==='ski') {
      line(p.ink,5,-76,16,115,16,131,10)
      line(p.spot,2,-76,19,115,19,131,13)
    }
  })
}

const poses = {
  // Far foot, near foot, far fist, near fist. Each pair follows a knee or elbow.
  run:[[-58,64,-126,37],[60,16,22,94],[-53,-49,-86,-1],[56,-25,101,-66]],
  jump:[[-59,32,-106,67],[55,3,112,32],[-50,-100,-85,-137],[63,-50,110,-69]],
  skate:[[-84,32,-120,88],[62,27,13,92],[-42,-55,-95,-42],[76,-11,97,26]],
  dance:[[-58,36,-117,36],[8,67,34,133],[-64,-93,-87,-142],[63,-76,99,-125]],
  throw:[[-58,34,-105,90],[54,10,70,89],[-44,-74,-74,-119],[68,-39,121,-42]],
  softball:[[-61,33,-109,83],[51,17,48,91],[-55,-77,-95,-58],[39,-4,94,12]],
  lift:[[-57,38,-61,109],[33,42,46,109],[-44,-74,-72,-124],[55,-69,81,-124]],
  climb:[[-64,31,-36,76],[35,56,26,116],[-39,-71,-37,-133],[60,-67,98,-94]],
  surf:[[-64,51,-95,80],[49,15,70,87],[-54,-74,-116,-68],[71,-46,128,-68]],
}

function frame(a,p,kind) {
  const {ink,dark,mid,lit,paper,spot,base} = p
  const {group,line,poly,shape,oval,circle,curve,rect,word,between} = a
  const posesBySport = {jump:'jump',climber:'climb',skater:'skate',ski:'skate',pitch:'softball',spear:'throw',
    tightrope:'dance',dance:'dance',barbell:'lift',hockey:'skate',surfer:'surf'}
  const [rear,front,left,right] = poses[posesBySport[kind] || 'run']
  const tilt = kind==='ski' ? .21 : kind==='climber' ? -.24 : 0
  group(170,182,tilt,() => {
    for(let j=0;j<12;j++) {
      const x=between(-170,-62),y=between(-51,111)
      line(j%2?mid:paper,between(.6,2.4),x-49,y,x+between(0,41),y)
    }
    if(kind==='climber') {
      poly(dark,46,-260,199,-253,245,240,23,242,37,81,17,26,38,18,60,-27,72,-83)
      poly(lit,83,-123,53,-36,46,-42,41,21,62,-15,109,-59)
      curve(ink,6,'M-32 -238 Q-54 -66 -23 17 L-38 197')
    }
    if (kind==='tightrope') {
      line(ink,4,-214,161,43,145,240,150)
      line(lit,1,-214,159,43,143,240,148)
    }
    if (kind==='surfer') {
      shape(spot,'M-176 87 Q-51 95 151 82 Q118 127 -109 122Z',ink,4)
      curve(paper,4,'M-184 111 Q-100 121 -44 125 M20 129 125 102')
    }
    limb(a,p,[-8,-60],left.slice(0,2),left.slice(2),13,true)
    limb(a,p,[-28,7],rear.slice(0,2),rear.slice(2),20,true)
    boot(a,p,rear[2],rear[3],kind==='runner' ? .55 : -.09,kind)
    limb(a,p,[2,6],front.slice(0,2),front.slice(2),20)
    boot(a,p,front[2],front[3],kind==='jump'?-.41:.04,kind)
    shape(ink,'M-35 -20 3 -15 37 -1 28 27 5 29 -9 22 -40 43 -62 27Z')
    line(spot,2,-42,38,-12,13,14,24,30,16)
    poly(mid,-41,-6,-1,-9,14,5,-19,8,-44,24)
    // Jersey.
    shape(ink,'M-52 1 -42 -31 -27 -65 4 -82 38 -65 31 -39 11 -12 14 3Z')
    shape(base,'M-42 -4 -30 -46 -10 -66 13 -67 31 -53 8 -22 5 -7Z')
    poly(mid,-29,-33,-11,-62,-19,-21,8,-26,-9,-7,-43,-5)
    line(paper,3,-40,-13,5,-11)
    group(-11,-38,.3,()=>word(String(a.item.id%97+1),0,-15,28,25,paper,{font:'bold'}))
    // Swept-back hair, cheek, jaw and striped headband.
    group(19,-91,kind==='climber'?-.35:.14,() => {
      poly(mid,-27,14,-14,-5,5,8,0,28,-17,26)
      shape(lit,'M-20 -15 Q-6 -45 17 -24 L24 -11 23 -4 32 4 25 7 22 22 9 27 -14 13Z',ink,2.7)
      shape(ink,'M-29 9 Q-50 -11 -21 -26 L-26 -34 11 -34 23 -25 19 -16 -1 -13 4 0 -12 -5 -15 12Z')
      poly(mid,-18,-3,-7,-1,-5,10,17,22,7,24,-15,14)
      line(ink,2,10,-6,22,-4)
      line(ink,1.5,18,10,24,10)
      line(spot,6,-31,-6,20,-16)
      poly(spot,-33,-11,-74,-9,-43,-3,-57,6,-22,-5)
      if (['dance','runner','hockey'].includes(kind)) {
        shape(ink,'M-18 -18 Q-55 -51 -92 -21 L-67 -24 -80 -10 -37 -15 -24 -3Z')
      }
      if(kind==='pitch') {
        circle(paper,-32,-27,15,ink,2)
        shape(paper,'M-25 -32 Q-2 -44 19 -30 L-13 -19 -9 -6 -29 -11Z',ink,2)
        poly(ink,-33,-13,16,-21,43,-16,7,-15,-14,-6)
      }
      if(kind==='ski'||kind==='hockey') {
        shape(paper,'M-30 0 Q-43 -36 3 -39 Q27 -36 28 -12 L-3 -6 -9 9Z',ink,2)
        poly(ink,2,-10,32,-13,22,0,4,1)
        line(base,2,13,-5,24,-8)
      }
    })
    limb(a,p,[18,-59],right.slice(0,2),right.slice(2),14)
    circle(lit,right[2],right[3],8,ink,2.6)
    circle(mid,left[2],left[3],8,ink,2.6)
    if(kind==='barbell') {
      line(ink,9,-135,-124,148,-124)
      line(paper,2,-135,-126,148,-126)
      for(const d of [-1,1]) group(97*d,-124,0,() => {
        for(let j=0;j<3;j++) {
          rect(ink,j*16,-40+j*5,15,80-j*10)
          rect(spot,3+j*16,-37+j*5,6,75-j*10)
        }
      },d,1)
    }
    if(kind==='spear') {
      line(ink,4,-160,-113,155,-143)
      poly(paper,156,-147,186,-147,156,-139)
    }
    if(kind==='pitch') {
      curve(spot,2,'M-116 7 Q-39 86 98 18')
      curve(lit,1.5,'M-20 56 Q47 51 120 18')
      ball(a,p,'baseball',125,7,30)
      shape(spot,'M-107 -72 Q-145 -74 -120 -35 Q-86 -14 -76 -55 Q-74 -89 -89 -84 L-96 -71Z',ink,3)
      curve(ink,2,'M-116 -64 Q-106 -39 -85 -45 M-108 -66 -96 -51')
    }
    if(kind==='dance') {
      curve(spot,6,'M99 -126 Q115 -183 -73 -147 C-186 -120 -150 86 47 39 C156 10 174 108 73 155')
      curve(paper,2,'M99 -127 Q115 -185 -73 -149 C-186 -122 -150 84 47 37 C156 8 174 106 73 153')
    }
    if(kind==='hockey') {
      line(ink,8,76,-20,133,104,176,99)
      line(spot,3,76,-20,133,104,176,99)
      oval(ink,158,114,15,6)
    }
    if(kind==='ski') line(ink,4,97,26,-65,124)
  },.98)
}

export function ball(a,p,kind,x,y,r) {
  const {ink,dark,mid,base,lit,spot,paper} = p
  const {group,circle,line,curve,poly,radial,clip} = a
  const soccer=kind==='soccer', basket=kind==='hoops', rugby=kind==='rugby'
  group(x,y,-.31,() => {
    const color=basket||rugby?spot:paper
    circle(radial(-41,-51,159,paper,color,basket?mid:lit,dark),0,0,100,ink,4)
    clip('M-100 0 C-100 -55 -55 -100 0 -100 C55 -100 100 -55 100 0 C100 55 55 100 0 100 C-55 100 -100 55 -100 0Z',() => {
      if(soccer) {
        for(let i=0;i<5;i++) group(0,0,i*TAU/5,() => {
          line(ink,2.6,0,-30,0,-67)
          poly(ink,0,-66,26,-78,22,-101,-27,-101,-29,-80)
          line(ink,2.4,23,-81,48,-67,72,-34)
        })
        a.star(ink,0,0,34,5,.81)
      } else if(basket) {
        line(ink,5,0,-100,0,100)
        line(ink,5,-100,0,100,0)
        for(let s of [-1,1]) group(0,0,0,()=>curve(ink,5,'M29 -100 Q95 -6 24 105'),s,1)
      } else if(rugby) {
        line(ink,5,-42,0,42,0)
        for(let i=0;i<7;i++) line(ink,4,-35+i*12,-11,-35+i*12,11)
        curve(paper,7,'M-74 -79 Q-53 10 -74 69 M74 -79 Q53 10 74 69')
      } else {
        const tennis=kind==='tennis'
        for(let s of [-1,1]) group(0,0,0,() => {
          curve(tennis?base:mid,tennis?7:2,'M67 -84 Q-2 0 67 84')
          if (!tennis) for(let i=-7;i<=7;i++) {
            const cy=11*i,cx=33+cy*cy*.005
            line(mid,3,cx-5,cy-2,cx+5,cy+2)
          }
        },s,1)
      }
      dots(a,mid+'45',-101,-100,202,136,4.6,1.3)
    })
    curve('#ffffffb9',2.3,'M-79 -35 Q-63 -75 -15 -82')
  },r/100,r/100*(rugby ? .61 : 1))
}

function contest(a,p,kind) {
  const {ink,dark,mid,base,lit,paper,spot} = p
  const {group,line,poly,rect,oval,circle,shape,between,flare} = a
  if(kind==='tennis') {
    group(134,181,.63,() => {
      poly(ink,-16,128,-28,36,28,36,14,98,10,182,-12,182)
      rect(spot,-8,95,15,80)
      for(let i=0;i<9;i++) line(ink,2,-10,102+i*8,10,110+i*8)
      oval(dark,0,-41,84,111,0,ink,7)
      oval(base,0,-41,74,99,0,lit,3)
      for(let i=-5;i<6;i++) {
        const h=97*Math.sqrt(1-(i*.167)**2)
        line(paper,1.3,i*12,-41-h,i*12,-41+h)
        line(paper,1.3,-h*.73,-41+i*16,h*.73,-41+i*16)
      }
    })
    for(let i=0;i<14;i++) {
      const x=between(163,323)
      line(i%2?lit:spot,between(1,3),x,between(74,153),219,236)
    }
    ball(a,p,kind,233,229,86)
    flare(paper,178,181,14)
    return
  }
  if(kind==='grounds') {
    // Two rakes, a freshly striped baseline and the wedding rings.
    for (const d of [-1,1]) group(180,161,d*.61,()=> {
      rect(ink,-10,-126,20,287)
      rect(lit,-7,-118,8,268)
      rect(ink,-64,-123,128,17)
      for(let j=0;j<9;j++) {
        rect(ink,-63+j*15,-156,8,38)
        rect(paper,-61+j*15,-151,2,27)
      }
    })
    ball(a,p,'baseball',180,157,94)
    for(const x of [146,213]) {
      circle(null,x,245,52,ink,20)
      circle(null,x,245,52,spot,14)
      circle(null,x,245,55,paper,3)
    }
    flare(paper,173,200,14)
    return
  }
  if(kind==='bowling'||kind==='nightcrew') {
    for(const j of [-1,0,1]) group(178+j*78,136,j*.44,() => {
      shape(paper,'M-33 97 Q-51 55 -23 6 Q-7 -29 -24 -65 C-33 -125 37 -125 24 -65 Q11 -21 22 4 Q53 63 33 97Z',ink,4)
      rect(base,-21,-43,42,12)
      rect(spot,-19,-25,38,12)
    })
    circle(a.radial(124,191,147,lit,mid,dark,ink),178,232,91,ink,5)
    for(const [x,y] of [[154,197],[197,186],[187,226]]) circle(ink,x,y,11,lit,1.5)
    if(kind==='nightcrew') group(244,261,-.24,() => {
      rect(ink,-75,-40,151,80)
      rect(lit,-69,-34,139,68)
      rect(dark,-61,-25,121,39)
      line(paper,3,-56,0,-35,0,-26,-10,-20,2,-6,-19,0,7,13,0,56,0)
      for(let i=0;i<3;i++) circle(ink,23+12*i,24,4)
      for(const d of [-1,1]) line(spot,3,d*86,-18,d*100,-25)
    })
    flare(paper,121,181,13)
    return
  }
  if(kind==='golf'||kind==='mallet') {
    line(ink,6,189,67,189,266)
    poly(spot,190,68,282,95,190,122)
    oval(ink,189,266,53,10)
    group(114,124,.41,() => {
      line(ink,15,-27,-116,0,119)
      line(lit,7,-29,-115,0,119)
      shape(mid,'M-16 98 79 91 Q109 117 95 141 L-16 134Z',ink,4)
      for(let j=0;j<4;j++) line(paper,2,4,104+j*6,74,100+j*6)
    })
    circle(a.radial(192,197,99,paper,lit,mid),230,235,64,ink,3)
    for (let i=0;i<47;i++) {
      const r=between(12,57), t=between(0,TAU)
      circle(base+'81',230+r*Math.cos(t),235+r*Math.sin(t),between(1.3,3.8))
    }
    return
  }
  if (kind==='hoops') {
    rect(ink,42,43,250,145)
    rect(paper,50,51,234,126)
    rect(spot,107,99,114,72)
    rect(lit,115,107,98,57)
    for(let i=0;i<10;i++) {
      line(ink,2,91+i*17,163,134+i*8,267)
      line(paper,2,91+i*17,163,210-i*8,267)
    }
    oval(null,167,163,78,19,0,spot,9)
  } else if (kind==='soccer') {
    for(let i=0;i<12;i++) line(lit,1.2,32+i*27,85,23+i*29,253)
    for(let i=0;i<8;i++) line(lit,1.2,32,85+i*24,328,85+i*24)
    line(ink,11,23,253,32,85,328,85,339,253)
    line(paper,6,23,253,32,85,328,85,339,253)
  } else if (kind==='rugby') {
    for (const x of [66,297]) {
      line(ink,12,x,35,x,294)
      line(paper,7,x,35,x,294)
    }
    line(paper,7,64,205,299,205)
  } else {
    for(const s of [-1,1]) group(180,160,s*.47,() => {
      shape(base,'M-11 -145 Q-4 -153 11 -145 L19 -20 8 115 7 149 13 155 13 163 -12 163 -12 156 -7 150 -7 104 -18 -19Z',ink,4)
      line(paper,2,-6,-135,-11,-47)
      for(let j=0;j<7;j++) rect(ink,-9,92+j*7,18,4)
    })
  }
  for (let i=0;i<15;i++) {
    const angle=between(-.5,3.6)
    const x=Math.cos(angle),y=Math.sin(angle)
    line(i%2?paper:spot,between(1,3),185+86*x,182+86*y,182+153*x,186+153*y)
  }
  ball(a,p,kind,kind==='hoops'?222:180,kind==='hoops'?137:168,kind==='hoops'?88:103)
}

function air(a,p,kind) {
  const {group,shape,poly,line,oval,curve,circle,between,rect} = a
  const {ink,mid,base,lit,paper,spot} = p
  if(kind==='parachute') {
    group(184,141,.23,() => {
      shape(lit,'M-148 -12 C-141 -165 141 -165 148 -12 Q109 -42 71 -10 Q34 -45 0 -7 Q-32 -36 -72 -13 Q-111 -39 -148 -12Z',ink,3.6)
      shape(spot,'M-145 -16 Q-119 -125 -6 -126 Q-60 -100 -74 -14 Q-103 -36 -145 -16Z')
      shape(spot,'M0 -124 Q65 -100 72 -13 Q38 -43 0 -8Z')
      for(const x of [-146,-73,0,73,146]) line(ink,1.5,x,-13,x*.14,75)
      a.glow(0,103,85,spot+'c9')
      circle(ink,0,70,16)
      rect(ink,-13,77,26,47)
      line(ink,9,-41,43,-32,86,29,84,38,48)
      line(ink,10,-30,151,-21,118,15,117,25,160)
      line(lit,2.1,-30,148,-21,116,15,115,25,157)
    })
  } else if (kind==='bike') {
    group(176,226,-.26,() => {
      for (const x of [-67,67]) for(let i=0;i<26;i++) {
        group(x,0,i*TAU/26,()=>rect(ink,-3,-44,7,8))
      }
      poly(ink,-90,-30,-52,-42,-22,-34,19,-47,47,-35,17,12,-38,6)
      courier(a,ink,base,spot,paper)
      rect(ink,-29,-27,39,38)
      for(let j=0;j<5;j++) rect(lit,-24,-21+j*6,26,3.4)
      line(ink,7,-91,-32,-61,-41,-29,-43)
      line(lit,2,-91,-32,-61,-41,-29,-43)
      line(spot,2,24,-27,45,-44,82,-36)
      line(ink,6,-32,8,-80,-15)
      line(spot,2,-32,8,-80,-15)
    },1.47)
  } else if(kind==='curling') {
    for(let i=0;i<4;i++) oval(i%2?paper:base,180,241,162-i*35,77-i*17)
    oval(ink,180,206,95,53)
    rect(ink,85,137,190,68)
    oval(mid,180,138,95,51,0,ink,4)
    oval(spot,180,136,62,27)
    line(ink,17,146,140,146,102,239,102)
    line(paper,4,146,103,235,103)
  } else {
    for(let j=0;j<5;j++) curve(j%2?base:lit,9,'M-19 '+(201+16*j)+' Q94 '+(146+14*j)+' 183 '+(197+17*j)+' Q294 '+(235+17*j)+' 389 '+(164+12*j))
    group(181,181,-.12,() => {
      shape(ink,'M-113 5 -50 -32 -8 -139 27 -153 113 -110 92 -99 30 -120 -6 -79 -9 -40 39 -13 71 5 159 9 146 24 58 32 16 51 -71 37Z')
      circle(lit,32,-35,37,ink,4)
      shape(mid,'M3 -40 Q0 -88 38 -75 Q77 -66 71 -35Z',ink,3)
      line(ink,10,10,-38,63,-30)
      line(paper,3,41,-31,59,-29)
      poly(lit,-39,-25,-31,-54,11,-119,33,-131,-2,-95,-14,-51)
    })
    for(let j=0;j<51;j++) circle(paper,between(5,355),between(175,244),between(1,5))
  }
}

function waltz(a,p) {
  const {ink,dark,mid,lit,paper,spot} = p
  const {group,shape,curve,poly,circle,oval,line,flare} = a
  oval(ink,182,304,167,32)
  oval(mid,180,299,139,24)
  a.glow(155,173,174,lit)
  group(174,164,-.075,() => {
    // A ballroom dip. The linked arms lead back into the skirt’s arc.
    poly(ink,-60,-72,-28,-96,7,-80,6,-8,-16,21,3,119,25,135,-12,136,-41,49,-95,122,-89,138,-124,133,-107,103,-68,5)
    poly(paper,-32,-86,-7,-79,-22,-39)
    poly(spot,-31,-78,-22,-75,-14,-80,-15,-67,-24,-72,-29,-68)
    oval(ink,-22,-105,21,27,-.38)
    poly(ink,-16,-112,6,-105,-1,-99)
    line(ink,17,-46,-68,-91,-76,-135,-111)
    line(lit,2,-54,-77,-89,-84,-131,-117)
    shape(dark,'M-5 -47 41 -62 73 -43 75 -25 36 18 Q48 63 162 86 Q129 111 96 89 Q92 125 45 107 Q9 131 -36 94 L-1 48 11 7 -5 -17Z',ink,4)
    for(const [x,y] of [[-32,93],[29,109],[86,94],[148,86]]) {
      curve(lit,3,'M26 7 Q25 66 '+x+' '+y)
    }
    oval(lit,65,-70,21,26,-.56,ink,3)
    shape(ink,'M47 -88 Q91 -107 96 -63 Q98 -36 140 -23 Q95 -9 80 -38 L91 -16 68 -49 Q75 -82 47 -88Z')
    circle(spot,79,-60,5)
    line(ink,12,34,-53,-42,-51,-126,-103)
    line(paper,7,34,-53,-42,-51,-126,-103)
    circle(spot,-130,-104,8,ink,2)
    line(ink,9,35,-43,88,-8,146,-27)
    line(paper,5,35,-43,88,-8,146,-27)
    line(ink,10,36,104,55,135,75,139)
    curve(spot,4,'M-37 99 Q9 139 46 113 Q96 127 97 95 Q135 118 166 87')
    flare(paper,81,-63,10)
  })
}

function cricket(a,p) {
  const {ink,dark,mid,lit,spot,paper} = p
  const {line,group,shape,poly,circle,rect,curve,grad,flare} = a
  for(const x of [22,329]) {
    line(paper,2,x,176,x,303)
    poly(spot,x,177,x+31,191,x,207)
  }
  // Splintered bails and the ball's double row of hand-stitched seams.
  group(178,190,.15,() => {
    for(const x of [-76,-18,40]) {
      group(x,109,x===-18 ? .41 : .01,() => {
        rect(ink,-13,-236,26,243)
        rect(grad(-10,-10,10,-10,paper,lit,mid),-10,-233,20,236)
        rect(ink,-8,-223,16,15)
        line(spot,3,-9,-189,10,-189)
      })
    }
    for(const [x,y,t] of [[-52,-150,-.26],[21,-143,.45]]) {
      group(x,y,t,() => {
        line(ink,11,-32,0,31,0)
        line(lit,8,-26,0,26,0)
        rect(paper,-16,-7,32,14)
      })
    }
  })
  group(220,175,.39,() => {
    line(ink,30,0,-149,0,9)
    for(let i=0;i<9;i++) rect(spot,-11,-144+i*10,22,6)
    shape(grad(-47,6,39,10,lit,paper,lit,mid),'M-10 -49 -33 -27 -45 138 Q-6 151 41 141 L28 -26 10 -49Z',ink,4)
    poly(ink,-11,-49,0,16,12,-49)
    poly(spot,-23,7,0,27,24,7,24,31,0,53,-23,32)
    for(let j=0;j<6;j++) line(mid,1,-18+j*7,68,-20+j*8,136)
  })
  group(108,233,-.6,() => {
    circle(a.radial(-18,-23,88,lit,spot,dark,ink),0,0,61,ink,4)
    for(const d of [-6,6]) {
      curve(paper,1.5,'M-59 '+d+' Q0 '+(d+36)+' 59 '+d)
      for(let i=-6;i<=6;i++) {
        const x=i*8, y=d+18-x*x*.005
        line(paper,1,x-1,y-4,x+1,y+4)
      }
    }
    flare(paper,-33,-42,10)
  })
}

export const athletes = {
  runner:frame, jump:frame, skater:frame, ski:frame, dance:frame, barbell:frame, hockey:frame,
  spear:frame, pitch:frame, tightrope:frame, surfer:frame, climber:frame,
  tennis:contest, soccer:contest, baseball:contest, golf:contest, mallet:contest, bowling:contest,
  hoops:contest, rugby:contest, grounds:contest, nightcrew:contest, swimmer:air, bike:air,
  curling:air, parachute:air, cricket, waltz,
}
