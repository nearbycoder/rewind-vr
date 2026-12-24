import {dots} from './ink.js'
import {witness} from './press.js'

// A carved profile. Work about the ear, so two figures can be placed on
// opposite sides of the same sun without aligning to their hairstyles.
function profile(a,p,role,reverse=false) {
  const {shape,poly,curve,line,oval,circle,grad,clip,group,between,rect} = a
  const {ink,dark,mid,base,lit,paper,spot} = p
  const lady=['woman','widow','heroine','face','doubles'].includes(role)
  const hat=['widow','detective','gunslinger','captain'].includes(role)
  const short=hat||!lady||role==='face'||role==='doubles'
  const main=reverse ? mid : dark
  const glow=reverse ? lit : spot
  const cheek=reverse ? paper : lit
  const jaw=lady ? 'M-55 15 Q-85 -83 -8 -100 Q46 -110 80 -56 L88 -26 83 -5 106 22 88 29 92 39 86 43 89 50 83 54 82 68 Q77 82 44 75 L27 115 59 157 -103 179 -88 128 -47 91Z'
    : 'M-58 5 Q-68 -94 -6 -101 Q46 -105 79 -62 L88 -24 83 -4 110 19 109 25 93 29 94 40 90 45 95 54 88 61 88 71 74 85 34 83 28 105 58 139 -101 184 -89 127 -45 89Z'
  if(!short) {
    shape(ink,'M-45 -88 Q-120 -47 -120 21 Q-131 87 -205 104 Q-146 122 -88 81 L-119 117 Q-47 122 -19 61Z')
    for(let i=0;i<14;i++) {
      const y=between(36,119)
      curve(i%3?ink:mid,between(1,3),'M-210 '+(y+17)+' Q-97 '+y+' -55 -51')
    }
  }
  shape(grad(-14,-61,68,61,mid,base,cheek),jaw,ink,3.6)
  clip(jaw,() => {
    shape(main,'M-99 -98 72 -100 41 -79 9 -55 35 -61 7 -23 18 17 51 38 30 52 55 74 94 71 71 99 -31 153 -99 157Z')
    shape(ink,'M-55 -33 -8 2 -5 26 32 66 6 69 -28 102 -41 134 -104 147Z')
    shape(base,'M42 -64 64 -76 75 -64 56 -53 78 -38 31 -19Z')
    shape(paper,'M61 -89 90 -47 91 -27 75 -42 48 -56Z')
    shape(paper,'M82 -13 88 4 111 23 88 22 77 2Z')
    shape(mid,'M70 2 77 16 66 26 74 29 85 28 91 24 74 22Z')
    shape(ink,'M69 26 77 24 81 27 91 28 81 30Z')
    shape(cheek,'M68 9 62 23 17 30 46 12Z')
    shape(main,'M6 8 33 29 24 31 35 41 27 40 14 26Z')
    dots(a,ink+'5f',-21,20,80,70,3.8,1.25)
    shape(ink,'M58 44 76 40 81 41 93 37 93 44 86 46 76 44Z')
    poly(lady?glow:mid,66,46,88,47,78,51)
    poly(paper,79,56,88,55,77,70,48,70,70,65)
    shape(ink,'M31 -26 Q45 -31 70 -20 L80 -21 71 -15 50 -22Z')
    shape(paper,'M42 -5 Q61 -14 75 -7 L67 1 53 0Z')
    oval(ink,65,-5,4.7,6.7,.23)
    circle(paper,67,-6,1.7)
    shape(ink,'M35 -14 46 -10 42 -15 55 -11 82 -9 74 -5 61 -8 42 -4Z')
    curve(main,1.2,'M55 4 65 4 M46 -16 56 -15 M70 33 62 38')
    if(!lady) {
      shape(ink,'M7 17 24 31 35 51 52 63 75 71 95 59 85 93 40 98 16 80Z')
      for(let i=0;i<16;i++) {
        const x=between(32,83)
        line(main,1,x,69,x+2,between(71,83))
      }
    }
  })
  // Hairline, inner ear and temple.
  shape(ink,'M-72 66 -64 9 -86 -8 -73 -9 Q-93 -74 -44 -103 L-56 -107 Q-12 -125 14 -106 Q64 -111 86 -66 L58 -74 34 -59 47 -77 16 -49 19 -26 -1 -7 7 -3 -4 21 -16 8 -25 39 -45 46Z')
  shape(main,'M-73 -33 Q-40 -108 28 -95 L3 -85 61 -88 5 -69 -27 -40 -19 -68Z')
  curve(base,1.7,'M-52 -75 Q-23 -101 5 -99 M-27 -72 Q-15 -79 17 -83 M64 -84 39 -71')
  shape(base,'M-14 -3 Q-29 -28 -36 -8 Q-39 13 -22 25 Q-8 29 -11 11Z',ink,2)
  curve(ink,2,'M-30 2 Q-26 -12 -21 0 L-25 7 -19 14')
  if(lady) {
    circle(glow,-19,24,5.1,ink,1.4)
    if (!hat) oval(null,-19,38,9,17,0,glow,2.1)
    if (!short) {
      shape(ink,'M-75 -82 Q-131 -35 -122 38 Q-84 18 -67 -49 Q-41 -58 -12 -104Z')
      curve(mid,2,'M-106 14 Q-88 -14 -87 -54 M-117 20 Q-102 -2 -94 -32')
    }
  }
  if (role==='heroine'||role==='face') {
    curve(ink,1.6,'M55 -29 56 -15 M56 7 49 22')
    curve(paper,1,'M58 6 52 20')
    poly(ink,-133,115,-48,77,-24,85,17,121,72,99,61,124,104,180,-142,213)
    line(glow,4,-64,87,-33,101,-4,133,37,132,76,163)
  } else {
    shape(ink,'M-203 176 Q-114 111 -58 79 L-23 105 -6 114 41 96 46 121 113 194 -196 218Z')
    poly(main,-171,164,-61,91,-1,129,-53,137,-90,174)
    poly(paper,-44,92,-3,114,31,136,9,149)
    poly(glow,3,149,32,136,44,148,32,173)
    curve(mid,2,'M-132 145 -69 109 -88 143 -68 141 -30 166')
  }
  if(hat) {
    group(6,-73,-.17,() => {
      if(role==='captain') {
        shape(paper,'M-100 1 Q-96 -53 -60 -64 L53 -73 Q85 -77 101 -30 L87 3Z',ink,4)
        rect(ink,-85,-17,173,25)
        oval(ink,74,5,83,12)
        a.star(glow,47,-37,19)
        line(lit,2,-74,0,94,-1)
      } else if(role==='widow') {
        shape(ink,'M-90 1 C-81 -81 32 -102 71 2Z')
        oval(ink,5,0,177,24)
        oval(glow,23,-16,67,8)
        for(let i=0;i<9;i++) line(ink+'b0',1,18+14*i,15,-14+14*i,130)
        for(let i=0;i<7;i++) line(ink+'b0',1,-10+14*i,15,27+14*i,130)
        for(let i=0;i<8;i++) circle(glow,60+9*Math.cos(i*.78),-19+9*Math.sin(i*.78),5)
        circle(lit,60,-19,6)
      } else {
        shape(ink,'M-90 6 -75 -60 Q-62 -74 -27 -59 L21 -64 57 -58 89 6Z')
        if(role==='gunslinger') {
          shape(ink,'M-171 -23 Q-65 17 157 -12 Q178 36 38 24 L-89 19Z')
        } else oval(ink,0,2,147,14)
        poly(main,-78,-31,55,-41,38,-56,58,-51,72,-17,-84,-5)
        line(glow,4,-78,-7,67,-11)
        line(lit,1.6,61,-50,78,-16)
      }
    })
  }
}

function headshot(a,p,kind) {
  const {group,between,rand,circle,line,rect,flare,shape,curve,oval,poly,word} = a
  const {ink,dark,lit,paper,spot,base} = p
  const mirror=rand()>.5?1:-1
  if (kind==='doubles') {
    group(155,169,.03,() => profile(a,{...p,ink:p.dark,dark:p.mid},kind,true),-1.07,1.07)
    group(208,177,-.09,() => profile(a,p,kind,false),1.12)
    for(let j=0;j<8;j++) rect(p.lit+'91',between(60,133),between(111,263),between(54,160),between(.6,2.7))
  } else {
    const angle=between(-.19,.12)
    const scale=['widow','detective','captain','gunslinger'].includes(kind) ? .93:1.23
    const role=kind==='referee'||kind==='demolition'?'heroine':kind==='tailor'?'woman':kind
    group(180,171,angle,()=> {
      profile(a,p,role)
      if (kind==='referee') {
        for(let i=0;i<10;i++) line(paper,5,-99+i*15,132+i%3*5,-114+i*14,173)
        for(let i=0;i<16;i++) {
          const x=-48+i*5.6,y=79+Math.sin(i*.15)*35
          circle(paper,x,y,4.3,ink,1.1)
        }
        line(ink,3,60,41,95,41)
        poly(ink,90,40,127,27,133,47,90,48)
        circle(paper,121,40,7)
        for (let i=0;i<3;i++) line(spot,2,134,32+i*7,142,28+i*11)
      } else if(kind==='demolition') {
        shape(spot,'M-91 -48 Q-86 -133 5 -126 Q80 -123 89 -52 L132 -44 128 -35 -93 -37Z',ink,4)
        shape(base,'M-82 -55 Q-68 -109 -23 -110 L-40 -57Z')
        curve(paper,3,'M18 -118 Q59 -88 62 -53 M-86 -44 91 -44')
        rect(ink,-18,-128,19,54)
        rect(spot,-15,-131,13,53)
      }
    },scale*mirror,scale)
    if(kind==='demolition') group(260,271,.09,()=> {
      rect(ink,-62,-24,125,48)
      rect(dark,-57,-19,115,38)
      word('04:00',0,-12,102,25,spot,{font:'mono'})
      curve(paper,2,'M-62 1 Q-138 12 -122 -42 Q-106 -103 -160 -74')
    })
    if(kind==='tailor') group(91,277,.33,()=> {
      rect(ink,-71,-53,136,119)
      rect(spot,-67,-49,128,111)
      for(let i=0;i<21;i++) line(i%2?lit:dark,2,-66,-39+i*4,61,-27+i*4)
      for(const y of [-58,51]) rect(ink,-83,y,159,19)
      curve(spot,4,'M49 13 C109 77 124 -128 193 -63')
      shape(paper,'M85 77 53 -100 Q53 -129 66 -107Z',ink,2)
      oval(ink,61,-100,3,9,-.13)
      flare(paper,65,-65,13)
    },.82)
    if (kind==='detective') {
      for(let i=0;i<19;i++) {
        const x=between(-16,360),y=between(40,293)
        line(p.lit+'97',1,x,y,x-13,y+46)
      }
    }
    if(kind==='face') {
      for(let j=0;j<19;j++) rect(p.base+'a6',between(-10,288),between(43,309),between(16,130),between(.5,3.3))
      flare(p.paper,180+81*mirror,165,14,0,2.2)
    }
  }
}

// A split photograph, with actual faces printed inside the torn paper.
function passport(a,p) {
  const {group,shape,clip,word,rect,line,star,circle,between} = a
  const {ink,dark,base,lit,spot,paper} = p
  for (const s of [-1,1]) group(180+s*94,167+s*11,s*.16,() => {
    const half = s<0
      ? 'M-72 -130 59 -130 45 -85 66 -62 49 -42 68 -5 51 22 66 62 46 89 59 131 -72 131Z'
      : 'M69 -130 -60 -130 -79 -85 -54 -62 -71 -42 -50 -5 -68 22 -52 62 -74 89 -60 131 69 131Z'
    shape(paper,half,ink,6)
    clip(half,() => {
      rect(dark,-78,-125,157,29)
      word(s<0?'PASS':'PORT',0,-120,95,17,paper,{font:'bold',track:2})
      rect(lit,-64,-88,126,160)
      for(let j=0;j<29;j++) line(base,.64,-66,-83+6*j,62,-88+6*j)
      group(-6,-22,s*.12,() => profile(a,p,s<0?'man':'woman'),-.56*s,.56)
      rect(paper,-80,67,160,71)
      line(ink,2,-79,66,77,66)
      for(let j=0;j<4;j++) rect(ink,-62,76+j*9,between(74,127),j?2.3:5)
      word(s<0?'3953 << 60722':'<< 07 >> 1998',-4,113,108,8,ink,{font:'mono'})
      group(s*32,64,s*.24,() => {
        circle(null,0,0,30,spot,3.2)
        circle(null,0,0,25,spot,1)
        star(spot,0,0,18)
      })
    })
    shape(null,half,paper,2)
  })
  witness(a,174,331,105,ink,lit,true)
  witness(a,202,329,85,dark,spot)
}

function diner(a,p,kind) {
  const {group,curve,shape,oval,poly,grad,glow,circle,rect,line,flare} = a
  const {dark,ink,mid,base,spot,lit,paper} = p
  if (kind==='chefs') {
    for (const s of [-1,1]) group(180+s*103,162,s*.04,() => {
      profile(a,p,s<0?'man':'woman',s>0)
      if (s<0) {
        shape(paper,'M-69 -70 -84 -108 C-151 -143 -94 -205 -54 -174 C-41 -221 34 -216 49 -178 C110 -209 131 -131 85 -116 L81 -70Z',ink,4)
        poly(lit,-69,-72,-70,-98,81,-93,80,-70)
        curve(base,3,'M-68 -114 -53 -101 M-40 -111 -46 -158 M1 -109 4 -160 M38 -111 51 -155')
      } else {
        shape(spot,'M-79 -108 Q24 -132 74 -71 L53 -59 Q8 -104 -87 -75Z',ink,3)
        circle(spot,-65,-97,24,ink,2)
        circle(paper,-70,-104,6)
      }
    },-s*.85,.85)
    oval(ink,180,281,142,42)
    oval(paper,180,275,139,40,0,ink,3)
    oval(null,180,275,111,27,0,base,3)
    for(let i=0;i<9;i++) {
      const x=98+(i%5)*38+(i>4?16:0)
      const y=i>4?282:264
      circle(grad(x-6,y-7,x+8,y+10,lit,base,dark),x,y,17,ink,2)
      circle(paper,x-6,y-5,3)
    }
    line(ink,7,179,-14,166,40,192,91,170,143,190,180,167,236,193,279,174,327)
    line(paper,3,179,-14,166,40,192,91,170,143,190,180,167,236,193,279,174,327)
  } else if (kind==='mannequin') {
    group(60,167,.12,()=>profile(a,p,'captain'),.91)
    group(245,143,-.11,() => {
      shape(grad(51,-96,-23,121,paper,lit,mid),'M-47 -14 Q-71 -106 -3 -117 Q70 -132 65 -46 Q53 17 26 35 L31 68 97 99 125 227 -126 227 -102 103 -30 65 -22 39Z',ink,4)
      shape(ink,'M-47 -47 C-110 -128 37 -182 77 -108 Q92 -87 89 -65 L56 -73 49 -85 43 -69 -34 -77 -53 -2Z')
      curve(paper,2.5,'M-30 -114 Q-9 -130 33 -116 M-20 41 28 34')
      poly(mid,12,-36,21,-13,3,-9)
      curve(ink,2,'M-27 -38 Q-12 -33 -6 -40 M28 -40 Q39 -34 52 -42')
      curve(dark,3,'M-4 13 14 10 28 12')
      shape(ink,'M-57 77 0 142 54 76 98 96 138 226 -129 226 -103 106Z')
      for (let j=0;j<14;j++) circle(paper,-44+7*j,74+Math.sin(j*.24)*21,4.7,mid,1)
      flare(paper,38,84,11)
    })
    poly(paper+'49',-6,136,74,0,118,0,-8,232)
    poly(paper+'42',146,365,354,2,366,0,180,364)
    rect(ink,0,307,360,12)
    line(paper,2,0,307,360,307)
  } else {
    group(42,161,-.14,() => profile(a,p,'man'),1.16)
    group(312,173,.07,() => profile(a,p,'woman',true),-1.18,1.18)
    glow(177,265,49,lit+'bc')
    witness(a,165,296,68,ink,spot)
    witness(a,189,296,66,ink,lit,true)
    line(ink,2,171,269,182,265)
  }
}

function glass(a,p,kind) {
  const {group,shape,curve,poly,rect,circle,line,flare,between} = a
  const {ink,dark,mid,lit,paper,spot} = p
  if (kind==='ticket') {
    // A ticket booth window crops the two profiles. The water is visible
    // between them and a ferry crosses the sun behind the counter.
    circle(lit,174,155,95)
    circle(paper,174,155,79)
    for(let i=0;i<10;i++) {
      const y=177+6*i
      rect(mid,78,y,191,2+i*.4)
    }
    poly(ink,112,193,229,193,203,211,126,211)
    rect(ink,126,166,73,31)
    rect(ink,137,154,45,15)
    rect(ink,152,132,6,25)
    for(let j=0;j<6;j++) rect(paper,132+10*j,172,7,9)
    line(ink,3,180,10,180,48)
    group(42,138,-.16,()=>profile(a,p,'woman'),.89)
    group(295,151,.06,()=>profile(a,p,'man',true),-.88,.88)
    shape(ink,'M-12 -30 372 -30 372 353 -12 353Z M17 307 341 307 341 124 Q342 26 179 28 Q16 27 17 124Z')
    curve(lit,2.4,'M10 301 10 112 Q17 20 177 20 Q344 19 348 111 L348 301 M0 310 360 310')
    group(174,276,-.12,() => {
      rect(paper,-67,-21,134,42)
      rect(dark,-64,-18,128,36)
      rect(lit,-62,-16,124,32)
      for(let i=0;i<8;i++) rect(dark,29,-17+i*4,1.7,2.5)
      a.word('ONE WAY',-16,-9,80,17,ink,{font:'condensed'})
      a.word('06',45,-8,22,16,ink,{font:'mono'})
    })
    return
  }
  group(129,132,-.2,()=>profile(a,{...p,ink:dark,dark:mid},'man',true),-1.08,1.08)
  group(215,204,.12,()=>profile(a,p,'woman'),1.36)
  // Each ray forks as it reaches the outside of the glass.
  const cx=154,cy=149
  for (let i=0;i<12;i++) {
    const t=i*Math.PI/6+between(-.11,.11)
    const dx=Math.sin(t),dy=Math.cos(t)
    const r=between(33,85)
    const x=cx+r*dx,y=cy+r*dy
    const k=between(-24,26)
    const ex=cx+303*dx+k*dy,ey=cy+303*dy-k*dx
    if(i%3===0) poly(paper+'36',cx,cy,x,y,ex,ey,ex+78*dy,ey-78*dx)
    line(paper,1.6,cx,cy,x,y,ex,ey)
    line(lit,1,x,y,x+38*dx-16*dy,y+38*dy+16*dx,x+49*dx-52*dy,y+49*dy+52*dx)
  }
  flare(paper,cx,cy,19,.25,1.6)
  witness(a,168,328,72,ink,spot)
}

function copies(a,p,kind) {
  const {group,line,poly,rect,clip,word,between,flare} = a
  const {ink,dark,mid,base,spot,lit,paper} = p
  if(kind==='echo') {
    // Receding sets of matching explorers are separated by a ravine.
    poly(ink,-20,255,154,218,135,261,185,289,134,356,-6,383)
    poly(ink,362,232,204,208,235,241,196,298,244,385,368,384)
    for(const s of [-1,1]) {
      for(let j=0;j<3;j++) {
        const h=[192,114,65][j]
        const x=180+s*(114-38*j), y=288-j*31
        witness(a,x,y,h,s<0?ink:dark,s<0?paper:lit,j===0)
        rect(s<0?spot:paper,x-s*h*.2-6,y-h*.41,13,13)
        a.oval(null,x-s*h*.2-s*6,y-h*.41+6,5,4,0,s<0?spot:paper,2)
        group(x,y-h*.93,0,() => {
          a.oval(ink,0,0,15,3)
          a.poly(ink,-9,1,-8,-9,7,-9,9,1)
          a.line(lit,1.2,-8,-2,8,-2)
        },h*.01)
      }
    }
    for(let j=0;j<8;j++) line(lit,2,15,297+j*5,134-j*7,281+j*9)
  } else if (kind==='stuntmen') {
    group(211,134,.08,()=>profile(a,{...p,ink:dark,dark:mid},'man',true),.83)
    group(129,189,-.11,()=>profile(a,p,'man'),1.18)
    group(262,274,-.18,() => {
      rect(ink,-88,-27,175,66)
      line(paper,2,-84,-2,82,-2)
      for (const [y,rot] of [[-26,0],[-49,-.23]]) group(-86,y,rot,() => {
        rect(ink,0,1,170,19)
        for(let j=0;j<6;j++) poly(paper,14+j*27,2,27+j*27,2,17+j*27,19,4+j*27,19)
      })
      word('TAKE',-36,6,65,19,paper,{font:'mono'})
      word('02',41,5,42,22,spot,{font:'bold'})
    })
  } else {
    // Split the same face into two time slices, shifted across the beam.
    for (const [x,s] of [[122,-1],[194,1]]) {
      const edge=s<0?'M-30 -20 151 -20 151 374 -30 374Z':'M200 -20 415 -20 415 374 200 374Z'
      clip(edge,()=>group(x,166+s*20,-.1,()=>profile(a,p,'man',s<0),1.39))
    }
    for(let i=0;i<59;i++) {
      const x=between(128,222), y=between(17,334)
      const c=i%4===0?spot:i%3?paper:base
      rect(c,x,y,between(1,13),between(1,5))
      if(i%5===0) line(c,1.5,x-87,y,x+71,y)
    }
    line(lit,2,188,-10,188,366)
    flare(paper,188,113,24,0,2.7)
  }
}

export const portraits = {
  man:headshot, woman:headshot, heroine:headshot, widow:headshot, detective:headshot,
  referee:headshot, demolition:headshot, tailor:headshot,
  gunslinger:headshot, captain:headshot, face:headshot, doubles:headshot,
  lovers:diner, chefs:diner, mannequin:diner, passport, ticket:glass, glass,
  echo:copies, halves:copies, stuntmen:copies,
}
