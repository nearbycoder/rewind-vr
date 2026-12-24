// Stage is 360 × 360, translated below the title or above it by the compositor.
// Skies and floors overshoot the stage so the title can dissolve into the set.
import {TAU,dots} from './ink.js'
import {city,rays,stars} from './press.js'

function sky(a,p,place) {
  const {rect,vertical,glow,group,between,circle,fade,curve,oval,poly,rand} = a
  const {dark,mid,base,lit,paper,black,spot} = p
  const night = ['stars','lunar','nebula','orbit','grid','grave','spire','moon','neon','silo'].includes(place)
    || ['Horror','Mystery'].includes(a.item.genre) || black
  const high = night ? dark : mid
  const low = night ? base : lit
  rect(vertical(-10,294,high,night ? mid : base,low),-5,-175,370,755)
  const sunX = between(72,289)
  const sunY = between(78,193)
  const r = between(55,110)
  if (night) stars(a,black ? lit : paper,86,-8,285)
  if (!night && a.rand()<.46) {
    rays(a,paper+'22',sunX,sunY,Math.floor(between(16,40)),between(.08,.47))
  }
  const disc = !['stage','storm','locker','booth','hall','lab','cafe','stars','orbit','lunar','nebula','deep','poster','tiles','aisle','rink'].includes(place)
  if (disc) {
    const fill = black ? spot : night ? lit : paper
    glow(sunX,sunY,r*1.58,fill+'93')
    circle(fill,sunX,sunY,r)
    if (night && rand()<.44) {
      for (let j=0;j<12;j++) {
        const t = between(0,TAU)
        const d = between(0,r*.81)
        circle(mid+'2e',sunX+d*Math.cos(t),sunY+d*Math.sin(t),between(1,r*.14))
      }
    }
  }
  if (night && place!=='storm') return
  fade(.43,() => {
    for (let i=0;i<9;i++) {
      const x = between(-50,368)
      const y = between(12,229)
      const length = between(20,131)
      const c = i%2 ? low : high
      group(x,y,between(-.096,.048),() => {
        poly(c,-19,1,length*.24,-2,length*.64,-4,length,1)
        oval(c,length*.32,-3,length*.22,between(2,8))
        curve(paper,1,'M-1 4 69 4')
      })
    }
  })
  if (!black && rand()<.37) fade(.23,()=>dots(a,dark,0,0,360,107,5,1.8))
}

export function evergreen(a,x,y,h,fill) {
  const {poly,rect} = a
  rect(fill,x-h*.035,y-h*.56,h*.07,h*.57)
  for(let i = 1; i <= 4; i++) {
    const t = (i+2)*h*.041
    const base = y-h+(i+1)*h*.165
    poly(fill,x,base-h*.34,x+t,base,x,base-.047*h,x-t,base)
  }
}

function countryside(a,p,place) {
  const {rect,vertical,poly,between,group,shape,circle,line,rand} = a
  const {dark,mid,ink,lit,paper,base} = p
  const snow = ['snow','summit','rink'].includes(place)
  const peaks = snow || ['peaks','canyon','cliffs','desert'].includes(place)
  const flat = ['farm','town','field'].includes(place)
  for (let j=0;j<3;j++) {
    const floor = (flat ? 230 : 194) + 34*j
    const fill = [mid,dark,ink][j]
    const points = [-5,390]
    let x = -6
    while (x<431) {
      const h = between(24,57)*(peaks ? 2.44 : flat ? .6 : 1.32)
      const y = floor-(h+(peaks ? .47*Math.abs(x-180) : 0))*(1-j*.24)
      points.push(x,y)
      if (place==='canyon'||place==='desert') {
        points.push(x+16,y-2,x+20,y+25,x+27,y+29,x+31,floor-10)
        x+=between(45,78)
      } else x+=between(27,97)
    }
    points.push(x,floor,440,390)
    poly(fill,...points)
    if (peaks && place!=='canyon' && place!=='desert') {
      for(let k=4;k<points.length-4;k+=2) {
        const x = points[k],y=points[k+1]
        const before=points[k-1],after=points[k+3]
        if (y>=before || y>=after) continue
        const dx=(points[k+2]-x)*.53
        const h=(after-y)*.53
        poly(snow ? paper : lit,x,y,x+dx,y+h,x+dx*.47,y+h*.64,x+dx*.52,y+h*1.06,x+dx*.21,y+h*.51,x-dx*.08,y+h*.38)
      }
    }
  }
  if (flat) {
    shape(base,'M-10 241 Q137 269 390 216 L390 514 -10 514Z')
    shape(mid,'M-5 298 Q285 215 368 254 L368 537 -5 537Z')
    shape(dark,'M-5 273 Q145 270 381 340 L381 537 -5 537Z')
    for (let i=0;i<37;i++) {
      const x=between(0,360),y=between(270,341)
      line(lit+'85',.8,x,y,x+between(-6,5),y-between(3,13))
    }
    for (let i=0;i<9;i++) {
      const x=between(0,360),y=between(221,257)
      group(x,y,0,() => {
        rect(dark,-2,-19,4,21)
        circle(ink,0,-23,13)
        circle(dark,9,-18,9)
        circle(mid,4,-27,7)
      },between(.44,1.06))
    }
  } else {
    rect(vertical(267,397,snow?lit:dark,snow?base:ink),-5,267,370,283)
    if (!['desert','canyon','rink','cliffs'].includes(place)) {
      for(let i=0;i<33;i++) {
        const x = rand()*380-10
        const y = between(239,286)
        evergreen(a,x,y,between(.23,.8)*(Math.abs(x-180)*.57+56),i%3?dark:ink)
      }
    }
  }
}

export function waves(a,p,y=238) {
  const {rect,vertical,between,poly,line} = a
  rect(vertical(y,y+130,p.mid,p.dark,p.ink),-10,y,380,550-y)
  for (let i=0;i<93;i++) {
    const x=between(-60,360)
    const top=between(y,358)
    const w=between(7,52)
    const h=(top-y)*.034
    poly(i%2 ? p.lit+'87':p.ink+'73',x,top,x+w,top-h*.38,x+w*.36,top+h)
  }
  const peak=between(56,276)
  for (let i=0;i<31;i++) {
    const cy=between(y,y+77)
    const cx=peak+between(-30,21)
    line(p.paper+'75',between(.42,2),cx,cy,cx+between(3,37),cy)
  }
}

function waterfront(a,p,place) {
  const {rect,line,poly,group,between} = a
  const {ink,dark,mid} = p
  if (place==='port' || place==='flood') {
    city(a,236,123,dark,p.lit,24)
    city(a,239,67,ink,p.spot,14)
  } else {
    for(const side of [-1,1]) group(180,0,0,() => {
      poly(mid,195,125,148,184,129,176,85,218,75,214,28,241,191,268)
      poly(dark,190,166,165,176,123,222,110,219,76,244,190,263)
    },side,1)
  }
  waves(a,p,237)
  if(place==='port') for(const [x,h] of [[16,123],[298,89],[333,112]]) {
    rect(ink,x,244-h,4,h)
    line(ink,2,x,244-h,x+33,198,x,198,x-36,198,x,244-h)
    line(ink,.9,x-30,198,x-30,211)
  }
  if(place==='isle') for(const [x,s] of [[40,1],[320,-1]]) group(x,213,0,() => {
    a.curve(ink,7,'M-16 61 Q-17 -19 16 -60')
    for (let i=0;i<8;i++) group(15,-59,TAU*i/8,() => {
      a.shape(ink,'M0 0 Q21 -23 51 0 L34 -6 41 0 18 -5 24 1 6 -1Z')
    },between(.7,1.26))
  },s,1)
}

function cityLights(a,p,place) {
  const {rect,line,group,poly,flare,between,oval,shape,curve} = a
  const {ink,dark,mid,base,lit,paper,spot} = p
  city(a,258,129,mid,lit,24)
  city(a,263,101,dark,paper,29)
  city(a,264,59,ink,spot,19)
  rect(ink,0,263,360,300)
  if (place==='roof') {
    poly(dark,-8,249,161,238,365,252,367,295,-8,284)
    line(lit,2,0,248,161,238,361,252)
    for(let i=0;i<23;i++) {
      const x=between(-50,355),y=between(252,284)
      line(mid,1,x,y,x+between(20,76),y)
    }
    for(const x of [33,309]) {
      rect(ink,x,209,6,82)
      rect(ink,x+28,209,6,82)
      line(ink,2,x,244,x+32,277,x+32,244,x,277)
      rect(ink,x-3,192,40,53)
      poly(ink,x-10,193,x+17,178,x+45,193)
      rect(mid,x+21,198,9,41)
      line(lit,1,x+11,199,x+11,238)
    }
  } else if(place==='neon'||place==='street'||place==='road') {
    const x0=between(126,232)
    poly(dark,x0-24,257,x0+24,257,401,359,-30,359)
    for(const side of [-1,1]) {
      const x=x0+side*12
      for(let i=0;i<20;i++) {
        const y=264+i*3
        const xpos=x+side*(y-258)*1.89
        line(i%2 ? base : mid,1,xpos,y,xpos+side*between(5,47),y)
      }
      poly(lit,x,261,x+side*2,261,x+side*193,374,x+side*169,374)
      if(place!=='road') group(180,0,0,() => {
        poly(ink,125,90,192,48,192,282,125,271)
        poly(dark,125,90,136,82,136,268,125,271)
        for(let i=0;i<7;i++) line(i%3 ? base : spot,2,130,102+i*19,180,77+i*21)
        rect(ink,110,121,21,83)
        rect(place==='neon'?spot:base,113,124,15,76)
        for(let i=0;i<4;i++) rect(ink,117,128+i*18,7,14)
        line(ink,3,111,271,111,186,89,189)
        flare(paper,91,189,8,0,1.5)
      },side,1)
    }
    for(let j=0;j<4;j++) {
      const y=256+7*2**j
      const w=(y-250)*.04
      poly(paper,x0-w,y,x0+w,y,x0+w*1.3,y+w*11,x0-w*1.3,y+w*11)
    }
  } else if (place==='stadium'||place==='court') {
    oval(dark,180,264,273,37)
    oval(base,180,263,218,24)
    oval(null,180,263,113,15,0,paper,1.65)
    line(paper,1,180,243,180,286)
    for(const s of [-1,1]) group(180,0,0,() => {
      line(ink,6,138,106,162,249)
      rect(ink,95,65,74,49)
      for(let i=0;i<5;i++)for(let j=0;j<3;j++) a.circle(paper,103+i*14,74+j*14,5)
      a.glow(129,88,71,lit+'af')
      flare(paper,129,88,17,0,1.5)
      poly(paper+'29',99,75,169,107,79,268,-30,267)
    },s,1)
  } else if (place==='bridge') {
    for(const x of [37,281]) {
      rect(ink,x,133,8,165)
      rect(ink,x+26,133,8,165)
      rect(ink,x,153,34,9)
    }
    for(let i=0;i<=14;i++) {
      const x=65+i*15.6
      line(ink,1,x,147+Math.sin(i*Math.PI/14)*76,x,262)
    }
    curve(ink,4,'M-6 199 37 139 68 139 Q174 301 285 139 L314 139 366 192')
    shape(mid,'M-20 242 360 254 360 273 -20 306Z')
    line(paper,2,0,242,360,254)
  }
}

function sets(a,p,place) {
  const {poly,rect,group,line,circle,shape,vertical,oval,between,rand,word} = a
  const {ink,dark,mid,base,lit,paper,spot} = p
  rect(vertical(0,360,dark,mid,dark),0,-165,360,705)
  poly(ink,-10,319,90,227,270,227,374,321,390,540,-10,540)
  for(let i=-7;i<=7;i++) line(mid,1,180+9*i,227,180+55*i,385)
  for(let i=0;i<6;i++) rect(mid,0,227+4*2**i,360,1)
  if(place==='stage'||place==='circus') {
    rect(ink,0,-160,360,394)
    a.glow(180,176,200,base)
    for(const s of [-1,1]) group(180,0,0,() => {
      for(let j=0;j<6;j++) {
        const col = [dark,mid,base][j%3]
        group(j*17,0,0,() => {
          shape(col,'M27 -13 Q57 83 122 162 L89 276 Q105 287 122 273 L168 168 116 -28Z',ink,1.2)
        })
      }
      line(spot,5,119,161,193,169)
      poly(paper+'2e',56,0,74,0,-90,244,-203,240)
      for(let i=1;i<5;i++) circle(paper,i*38,16+Math.sin(i)*7,4)
    },s,1)
    oval(base,180,265,164,25)
    oval(lit,180,265,114,18)
  } else if(place==='hall'||place==='stairs'||place==='booth') {
    rect(dark,119,50,122,190)
    rect(ink,137,95,86,137)
    rect(lit,146,108,68,123)
    poly(spot,145,108,191,130,191,215,145,232)
    circle(ink,183,177,2.4)
    poly(lit+'95',146,231,215,231,297,355,53,355)
    for(const s of [-1,1]) group(180,0,0,() => {
      poly(p.black?mid:dark,59,61,189,-28,190,330,59,232)
      for(let j=0;j<5;j++) {
        const x=69+8*1.8**j
        line(ink,2+j*1.9,x,63-(x-60)*.76,x,235+(x-60)*.83)
      }
      line(base,1,60,135,189,73)
      line(ink,6,60,199,189,242)
    },s,1)
    if(place==='stairs') for(let j=0;j<10;j++) {
      const w=41+j**1.8*2.2
      const y=222+4*j+j*j*1.1
      rect(mid,180-w,y,w*2,5+j*2.2)
      rect(ink,180-w,y+2,w*2,2+j*1.9)
      line(lit,1,180-w,y,180+w,y)
    }
    if(place==='booth') {
      rect(ink,138,65,84,25)
      word('EXIT',180,69,61,16,spot,{font:'bold',track:2})
    }
  } else {
    for(let r=0;r<2;r++) for(let j=0;j<6;j++) group(62*j-4,r*120,0,() => {
      rect(dark,0,0,59,117)
      rect(mid,2,2,55,112)
      if (place==='locker') {
        for(let k=0;k<4;k++) rect(ink,12,12+k*5,35,2.4)
        rect(ink,43,58,9,23)
        circle(lit,47,63,2.6)
      } else if (place==='lab') {
        rect(ink,6,10,47,68)
        rect(rand()<.5?base:lit,10,17,39,53)
        for(let j=0;j<11;j++) rect(dark,11,21+j*4,between(5,37),1.8)
        for(let i=0;i<4;i++) circle(i===1?spot:ink,12+i*11,85,3)
      } else {
        rect(ink,6,6,47,95)
        rect(rand()<.5?base:lit,10,8,39,89)
        rect(dark,28,8,3,92)
        rect(dark,8,40,44,4)
        rect(ink,0,103,59,5)
      }
    })
    if (place==='cafe') {
      for (const x of [54,287]) {
        line(ink,3,x,-5,x,75)
        circle(ink,x,75,25)
        oval(paper,x,88,25,9)
        poly(paper+'4b',x-25,88,x+25,88,x+80,239,x-80,239)
      }
    }
  }
}

export function planet(a,p,x,y,r,ring=false) {
  const {group,circle,radial,oval,glow,shape,clip,rect,between} = a
  group(x,y,between(-.54,-.11),() => {
    glow(0,0,141,p.lit+'7a')
    if (ring) for (const j of [0,1,3,7]) oval(null,0,0,178+j*3,29+j,0,p.lit,2)
    circle(radial(-52,-64,156,p.paper,p.base,p.mid,p.ink),0,0,100,p.lit,1)
    clip('M-100 0 C-100 -55 -55 -100 0 -100 C55 -100 100 -55 100 0 C100 55 55 100 0 100 C-55 100 -100 55 -100 0Z',() => {
      for(let i=0;i<24;i++) rect(i%2 ? p.ink+'38' : p.lit+'31',-109,between(-98,90),218,between(.6,7))
      shape(p.ink+'64','M-70 83 Q85 60 83 -79 L121 -30 103 95 -18 116Z')
    })
    if(ring) {
      shape(p.lit,'M-199 0 C-195 41 195 41 199 0 C202 54 -200 54 -199 0Z')
      a.curve(p.paper,2,'M-181 0 C-174 38 172 38 181 0')
    }
  },r/100)
}

function farAway(a,p,place) {
  const {rect,line,poly,vertical,between,circle,glow,rand} = a
  if (place==='deep') {
    rect(vertical(-20,355,p.lit,p.mid,p.dark,p.ink),0,0,360,540)
    for(let i=0;i<16;i++) {
      const x=between(-46,372)
      poly(p.paper+'20',x,-10,x+between(6,41),-10,x-76,257,x-112,251)
    }
    for(let j=0;j<56;j++) circle(null,between(0,360),between(0,344),between(1,5),p.lit+'97',.83)
    for(let j=0;j<24;j++) {
      const x=between(0,360), h=between(40,143)
      poly(j%2?p.ink:p.dark,x-16,367,x,361-h,x+13,367)
    }
    return
  }
  rect(vertical(-18,362,p.ink,p.dark,p.mid,p.ink),0,-165,360,705)
  glow(208,160,201,p.base+'c6')
  stars(a,p.paper,133,0,351)
  for(let i=0;i<7;i++) {
    const x=between(0,390), y=between(0,289)
    line(p.lit,.7,x,y,x+between(17,92),y-39)
    circle(p.paper,x,y,1.5)
  }
  if(place==='orbit' || place==='lunar') {
    planet(a,p,rand()>.5 ? 81:282,between(83,148),between(56,102),place==='orbit')
    if(place==='lunar') {
      a.shape(p.ink,'M-12 286 Q59 237 205 258 L317 229 380 261 380 551 -12 551Z')
      for(let j=0;j<18;j++) a.oval(p.dark,between(-7,376),between(270,344),between(6,34),between(2,6))
    }
  }
  if(place==='grid') {
    rect(p.ink,0,235,360,300)
    for(let i=-9;i<=9;i++) line(p.base,1,180+i*5,235,180+i*58,403)
    for(let j=0;j<9;j++) rect(p.base,0,232+1.86**j,360,1)
    glow(189,234,74,p.spot)
  }
}

function grove(a,p,place) {
  const {rect,poly,between,line,group,rand} = a
  rect(p.ink,0,259,360,293)
  for(let i=0;i<33;i++) {
    const x=between(-15,366)
    const d=Math.abs(180-x)
    const y=260+(i%3)*21
    const h=between(.41,1.33)*(d+83)
    const color=[p.mid,p.dark,p.ink][i%3]
    if (place==='wood') evergreen(a,x,y,h,color)
    else {
      group(x,y,between(-.19,.19),() => {
        poly(color,-6,0,1,-h,8,6)
        for(let k=0;k<5;k++) {
          const s=k%2===1?1:-1
          const y=-h*between(.38,.83)
          line(color,2.4,1,y,21*s,y-13,31*s,y-31)
          line(color,1,16*s,y-10,16*s,y-36)
        }
      })
    }
  }
  if(place==='grave') for(let i=0;i<26;i++) {
    group(between(-20,376),between(275,346),between(-.17,.18),() => {
      if(rand()<.55) {
        rect(p.dark,-5,-41,10,46)
        rect(p.dark,-16,-33,32,8)
      } else a.shape(p.dark,'M-12 0 -12 -20 Q0 -45 12 -20 L12 0Z',p.mid,1)
    },between(.32,1.26))
  }
}

export function backdrop(a,p,place) {
  const {rect,vertical,poly,between,line,circle,rand} = a
  sky(a,p,place)
  switch (place) {
    case 'stage': case 'circus': case 'hall': case 'booth': case 'stairs':
    case 'locker': case 'lab': case 'cafe': case 'aisle':
      sets(a,p,place)
      break
    case 'flood': case 'port': case 'sea': case 'isle':
      waterfront(a,p,place)
      break
    case 'stars': case 'nebula': case 'orbit': case 'lunar': case 'grid': case 'deep':
      farAway(a,p,place)
      break
    case 'wood': case 'grave': case 'moon':
      grove(a,p,place)
      break
    case 'city': case 'neon': case 'street': case 'road': case 'roof':
    case 'bridge': case 'stadium': case 'court':
      cityLights(a,p,place)
      break
    case 'tiles':
    case 'poster': {
      const x=between(84,271), y=between(130,209)
      rect(vertical(20,304,p.mid,p.base,p.mid),0,-170,360,709)
      rays(a,p.lit+'81',x,y,Math.floor(between(13,31)))
      circle(p.lit,x,y,118)
      dots(a,p.mid+'64',0,0,360,124,5.3,2)
      if(place==='tiles') {
        for(let j=0;j<4;j++) for(let i=-11;i<12;i++) {
          if ((i+j)%2) continue
          const v=6*2**j
          poly(p.dark,180+i*v,249+v,180+(i+1)*v,249+v,180+(i+1)*v*2,249+v*2,180+i*v*2,249+v*2)
        }
      }
      for(let i=0;i<12;i++) {
        a.star(i%2?p.spot:p.paper,between(4,354),between(5,308),between(4,14),4,.31,rand())
      }
      break
    }
    case 'snow': case 'summit': case 'rink': case 'peaks': case 'canyon': case 'cliffs':
    case 'desert': case 'farm': case 'town': case 'field': case 'storm':
      countryside(a,p,place)
      break
    default:
      throw new Error(`Unknown setting "${place}" on cover ${a.item.id}`)
  }
  if (place==='storm') {
    for(let i=0;i<13;i++) {
      const x=between(-22,364),y=between(12,84)
      a.oval(p.ink+'a3',x,y,between(26,100),between(7,37))
    }
    for (let i=0;i<58;i++) {
      const x=rand()*400,y=rand()*340
      line(p.paper+'92',.9,x,y,x-6,y+17)
    }
  }
}
