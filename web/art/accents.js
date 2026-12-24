// Story details for rentals that share an object but deserve a different angle.
import {city,witness} from './press.js'

function keyhole(a,p) {
  const {ink,dark,mid,lit,spot,paper} = p
  const {shape,group,rect,line,clip,circle,flare} = a
  group(183,165,-.08,() => {
    shape(ink,'M-100 -121 -68 -144 70 -144 99 -125 91 125 59 156 -62 156 -106 124Z',lit,2.5)
    shape(mid,'M-86 -115 -60 -131 64 -131 86 -112 79 119 52 142 -55 142 -90 116Z',dark,2)
    for(const x of [-67,67]) for(const y of [-96,113]) {
      circle(lit,x,y,7,ink,2)
      line(ink,2,x-3,y-3,x+3,y+3)
    }
    const aperture='M-27 -10 C-119 -89 42 -165 52 -67 Q57 -35 26 -8 L51 109 -49 109Z'
    shape(lit,aperture,ink,6)
    clip(aperture,() => {
      city(a,112,48,dark,spot,13,-49,67)
      witness(a,1,101,137,ink,spot,true)
      rect(ink,-57,-122,117,85)
      shape(paper,'M-48 -66 Q0 -100 49 -66 Q0 -31 -48 -66Z')
      circle(spot,1,-66,18)
      circle(ink,1,-66,11)
      flare(paper,12,-75,6)
    })
  })
}

function paperplane(a,p) {
  const {ink,dark,mid,base,lit,paper,spot} = p
  const {group,shape,poly,clip,line,curve,circle,star,flare} = a
  group(178,165,-.2,() => {
    poly(ink,-159,-84,172,-52,-54,133,-66,47)
    poly(lit,-149,-79,163,-50,-63,32)
    poly(dark,-60,31,166,-52,-53,123)
    const wing='M-43 51 160 -48 70 139Z'
    shape(paper,wing,ink,4)
    clip(wing,() => {
      for(let i=0;i<12;i++) {
        line(base,1,-36,-20+i*18,160,15+i*18)
        line(base,1,-42+i*18,-20,-78+i*18,149)
      }
      line(mid,5,32,155,52,87,33,64,51,32,96,47,120,17,146,26)
      for(let i=0;i<14;i++) circle(ink,40+6*i,80+Math.sin(i*.42)*19,1.5)
      star(spot,110,43,11)
    })
    poly(spot,-43,53,-49,111,-13,76)
    curve(paper,2,'M-146 -75 91 -57 M-128 -65 -64 17')
    line(mid,1.7,-63,22,-17,-18,20,-8,45,-24,87,-38)
    group(-81,-42,.1,() => {
      circle(ink,0,0,21)
      circle(paper,0,0,17)
      star(mid,0,0,14,8,.25)
    })
    flare(paper,154,-48,16,0,1.8)
  })
  for(let i=0;i<4;i++) line(paper,1,-5,118+i*27,76-i*6,108+i*31)
}

function newspaper(a,p) {
  const {ink,mid,base,lit,paper,spot} = p
  const {group,rect,word,line,poly,star,circle,between,flare} = a
  const drama=a.item.genre==='Drama'
  group(178,171,drama?-.17:.21,() => {
    if(!drama) {
      group(10,0,-.39,() => {
        rect(ink,-114,-118,252,229)
        rect(paper,-110,-114,244,221)
        rect(mid,-105,-104,236,35)
      })
    }
    rect(ink,-120,-131,240,271)
    rect(paper,-115,-126,230,257)
    poly(lit,20,-126,114,-125,114,131,62,131)
    word(drama?'MORNING':'DAILY',0,-115,196,35,ink,{font:'serif',track:.2})
    line(ink,3,-107,-73,107,-73)
    line(ink,1,-107,-69,107,-69)
    word(drama?'FINAL EDITION':'EXTRA! EXTRA!',0,-62,207,22,mid)
    rect(ink,-104,-32,129,78)
    rect(base,-101,-29,123,72)
    circle(spot,-43,5,30)
    city(a,43,47,ink,lit,13,-98,19)
    for(let j=0;j<3;j++) {
      const x=-105+j*72
      for(let i=0;i<9;i++) rect(ink,x,57+i*7,between(48,66),2.5)
    }
    for(let i=0;i<12;i++) rect(ink,36,-30+i*6.5,between(51,72),2.4)
    if(!drama) {
      group(57,68,-.27,() => {
        star(ink,0,0,63,12,.72)
        star(spot,0,0,58,12,.72)
        word('25¢',0,-12,73,28,ink,{font:'black',slant:.11})
        flare(paper,34,-35,9)
      })
    }
  })
}

function patient(a,p,kind) {
  const {ink,dark,mid,base,lit,paper,spot} = p
  const {group,line,shape,poly,oval,rect,curve,circle,grad,flare,glow,between} = a
  if(kind==='tooth') {
    group(178,171,.13,() => {
      oval(ink,0,111,143,49,0,lit,2.3)
      for(let i=-4;i<=4;i++) {
        const dx=i*28
        const h=43*Math.sqrt(1-(i*.2)**2)
        line(mid,12,dx,111-h,dx,111+h)
        line(paper,1,dx-3,111-h,dx-3,111+h)
      }
      const d='M-91 -47 Q-95 -138 -24 -113 L4 -106 41 -117 Q105 -126 96 -40 L71 15 Q76 92 48 102 Q21 105 12 45 Q1 2 -9 51 Q-18 109 -48 100 Q-73 85 -66 22Z'
      shape(grad(-42,-84,52,71,paper,lit,base),d,ink,5)
      poly(dark,-9,-106,11,-72,-4,-51,23,-24,2,-53,18,-74,4,-108)
      poly(mid,-74,-39,-12,-11,-22,6,-59,-4)
      poly(mid,66,-32,12,-6,24,14,62,-6)
      curve(paper,4,'M-77 -62 Q-75 -112 -38 -105 M59 56 62 39')
      flare(paper,-43,-104,14)
    })
  } else if(kind==='suture') {
    const d='M181 22 152 67 194 104 156 142 198 186 157 226 192 269 158 330'
    curve(ink,52,d)
    curve(spot,1.7,d)
    for(let j=0;j<10;j++) {
      const y=53+j*26
      circle(ink,130,y,7)
      circle(ink,221,y+8,7)
      line(paper,4,130,y,221,y+8)
      line(lit,2,130,y+5,221,y+13)
    }
    group(214,174,.55,() => {
      shape(paper,'M0 154 -7 -124 Q-2 -150 7 -124Z',ink,1.8)
      oval(ink,0,-116,2.5,11)
    })
    curve(lit,2.5,'M275 75 Q333 79 294 138 Q272 172 297 230')
  } else {
    group(182,165,-.12,() => {
      const jacket='M-131 122 -118 -57 -71 -91 -22 -106 23 -106 84 -89 121 -66 145 112 104 120 76 -8 76 129 -1 115 -83 129 -91 -12 -96 132Z'
      shape(ink,jacket,lit,1.8)
      poly(dark,-65,-93,-41,-68,-49,-52,-4,21,48,-58,40,-68,67,-94,8,-87)
      poly(paper,-28,-95,0,-117,30,-96,1,11)
      poly(spot,0,-101,13,-84,7,-23,-1,8,-10,-47,-9,-84)
      circle(lit,0,47,4)
      circle(lit,0,81,4)
      rect(mid,38,-13,29,4)
      curve(lit,1.8,'M-68 -96 -41 -70 -50 -51 -21 -6 M76 -96 48 -67 58 -56 21 -1')
      oval(ink,0,-101,40,13,0,lit,2)
      glow(0,-104,38,spot+'a4')
      for(let j=0;j<24;j++) {
        const x=between(-35,35),y=between(-152,-94)
        circle(j%2?ink:spot,x,y,between(.9,3.8))
      }
    })
  }
}

function music(a,p,kind) {
  const {ink,dark,mid,base,lit,spot,paper} = p
  const {group,poly,line,rect,oval,circle,curve,shape,grad} = a
  if (kind==='pipes') {
    group(180,156,-.09,() => {
      for(let i=-5;i<=5;i++) {
        const x=i*27
        const y=-(Math.abs(i)**1.3)*13-27
        rect(ink,x-13,y,26,92-y)
        rect(lit,x-9,y+2,15,86-y)
        rect(paper,x-6,y+2,6,91-y)
        oval(ink,x,y,13,6,0,paper,1.6)
        rect(ink,x-7,28,15,23)
        rect(base,x-6,31,10,9)
      }
      rect(ink,-154,89,308,55)
      for(let i=0;i<20;i++) {
        rect(paper,-149+i*15,95,14,45)
        if(![0,3].includes(i%7)) rect(ink,-154+i*15,94,9,27)
      }
    })
  } else {
    const baton=kind==='baton'
    if (!baton) {
      // Double bank of music stands, with the conductor seen from behind.
      for(let i=0;i<7;i++) {
        const x=18+i*53,y=140+Math.sin(i*.56)*37
        circle(ink,x,y,18)
        oval(ink,x,y+49,26,37)
        rect(paper,x-24,y+41,48,31)
        for(let j=0;j<5;j++) line(ink,1,x-18,y+46+5*j,x+16,y+46+5*j)
      }
    }
    group(180,175,0,() => {
      line(ink,19,-38,-1,-89,-25,-122,-85)
      line(ink,19,30,8,76,-22,88,-89)
      line(paper,4,87,-84,134,-155)
      oval(ink,0,-48,36,43)
      shape(ink,'M-44 -72 Q-42 -109 -11 -101 L-14 -114 12 -106 19 -116 38 -91 48 -90 28 -57Z')
      shape(ink,'M-104 238 -47 65 -59 -8 -4 -35 48 -18 66 37 49 69 96 238Z')
      curve(mid,3,'M-48 13 -25 86 -45 121 M24 86 43 25 M-42 -9 4 -15 40 -3')
      for(const s of [-1,1]) {
        circle(paper,s<0?-121:89,-87,11,ink,3)
        line(spot,4,s<0?-122:77,-70,s<0?-111:92,-75)
      }
      if(baton) {
        poly(paper,-24,-18,27,-18,3,57)
        poly(spot,-16,-9,0,-4,13,-9,13,4,-14,4)
        for(let i=0;i<2;i++) {
          circle(paper,-15+30*i,-56,10)
          circle(ink,-17+30*i,-52,4.3)
        }
        oval(spot,-1,-27,6,8)
        // Hotel desk and polished service bell, very close to camera.
        rect(dark,-204,115,408,84)
        rect(spot,-204,114,408,6)
        rect(ink,54,104,102,13)
        shape(grad(72,76,148,118,paper,lit,base,ink),'M61 105 Q65 61 105 63 Q145 63 150 105Z',ink,4)
        oval(ink,106,59,14,6)
        oval(paper,82,81,4,10,.7)
        a.flare(paper,123,67,11)
      } else {
        for (const s of [-1,1]) group(0,103,0,() => {
          shape(paper,'M0 3 Q45 -17 109 5 L116 92 Q38 78 0 91Z',ink,4)
          for(let j=0;j<3;j++) for(let i=0;i<5;i++) {
            const y=j*24+i*3
            curve(ink,.94,'M10 '+(y+11)+' Q56 '+(y-3)+' 99 '+(y+11))
          }
          rect(ink,0,81,123,21)
        },s,1)
      }
    })
  }
}

export const accents = {
  keyhole, paperplane, newspaper, tooth:patient, suture:patient, suit:patient,
  pipes:music, conductor:music, baton:music,
}
