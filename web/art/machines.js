// Large heroic props for the games and the legend of Table Twelve.
function drill(a,p) {
  const {ink,dark,mid,base,lit,paper,spot} = p
  const {group,shape,rect,line,poly,between,flare,grad,oval} = a
  for(let i=0;i<64;i++) {
    const x=between(-10,360),y=between(38,311)
    line(i%3?paper:base,between(.5,3),x,y,x-22,y+39)
  }
  group(181,172,.52,() => {
    for(const s of [-1,1]) group(68*s,-42,.08*s,() => {
      poly(spot,-21,-53,-17,-109,-7,-88,4,-159,17,-88,26,-126,18,-41)
      poly(paper,-11,-53,-4,-121,6,-94,15,-108,13,-51)
      rect(ink,-24,-64,51,120)
      rect(grad(-17,0,20,0,mid,paper,base),-19,-54,40,103)
      oval(ink,0,48,22,9)
      rect(ink,-20,-39,44,8)
      rect(ink,-20,22,44,9)
      line(paper,4,-8,-26,-8,12)
      flare(paper,0,-69,14)
    })
    line(ink,23,-118,-34,-45,-34,45,-34,118,-34)
    line(paper,3,-109,-40,108,-40)
    line(ink,18,-120,-69,-120,4)
    line(ink,18,120,-69,120,4)
    shape(grad(-61,0,65,0,dark,base,lit,base,mid),'M-49 -100 48 -100 63 -81 63 34 34 89 -36 89 -61 35 -61 -82Z',ink,5)
    for(let j=0;j<4;j++) rect(ink,-44,-87+j*8,88,5)
    rect(ink,-60,-4,122,41)
    for(let j=0;j<5;j++) poly(spot,-57+j*23,31,-41+j*23,3,-30+j*23,3,-45+j*23,31)
    rect(ink,-38,73,76,24)
    for(let i=0;i<8;i++) rect(lit,-33+9*i,76,4,16)
    poly(ink,-34,95,33,95,-2,183)
    for(let i=0;i<5;i++) {
      const x=29-i*5.5,y=100+i*14
      poly(paper,-x,y+7,x,y-6,x-3,y+2,-x+3,y+16)
    }
    a.star(ink,0,-28,23)
    a.star(paper,0,-28,14)
    flare(paper,51,-80,12)
  })
  a.star(ink,95,327,105,12,.45,.28)
  a.star(spot,95,327,89,12,.38,.28)
  a.star(paper,95,327,60,12,.44,.28)
  for(let i=0;i<29;i++) {
    const x=between(-18,213),y=between(222,351)
    poly(i%3?ink:lit,x,y,x+between(-11,18),y-14,x+between(5,16),y+9)
  }
}

function soldier(a,p) {
  const {ink,dark,mid,lit,base,spot,paper} = p
  const {group,line,shape,oval,circle,rect,word,grad,poly,star} = a
  group(187,180,.1,() => {
    shape(dark,'M-108 176 -101 71 Q1 26 94 67 L112 188Z',ink,5)
    rect(mid,-70,63,140,129)
    for(const s of [-1,1]) group(93*s,71,0,() => {
      oval(ink,0,2,34,13)
      rect(spot,-33,-4,66,31)
      oval(lit,0,-2,33,9)
      for(let j=0;j<8;j++) rect(ink,-31+j*8,8,3,20)
      rect(ink,-30,31,62,85)
      rect(base,-20,30,42,81)
    })
    for(let i=0;i<4;i++) {
      line(lit,3,-42,82+19*i,43,82+19*i)
      for(const s of [-1,1]) circle(spot,42*s,83+i*19,6)
    }
    rect(ink,-76,-61,152,123)
    rect(grad(-71,0,68,0,base,lit,paper,lit),-62,-56,124,112)
    for(const s of [-1,1]) group(s*31,-12,0,() => {
      oval(paper,0,0,14,19,0,ink,3)
      oval(ink,1,0,6,14)
      circle(spot,14,23,12)
      line(ink,6,-17,-25,16,-28)
    },s,1)
    rect(ink,-26,23,52,32)
    for(let j=0;j<6;j++) rect(paper,-22+j*8,28,6,23)
    shape(ink,'M0 12 Q-29 8 -52 29 Q-16 37 0 24 Q20 38 54 26 Q22 11 0 12Z')
    poly(spot,-6,-19,11,-19,15,18,-11,18)
    shape(ink,'M-91 -131 Q-12 -153 91 -133 L78 -49 -79 -49Z',lit,3)
    rect(mid,-63,-127,33,65)
    line(spot,7,-75,-64,75,-64)
    line(spot,3,-77,-75,75,-75)
    oval(ink,0,-48,97,8)
    star(spot,0,-100,26)
    star(paper,0,-100,14)
    circle(spot,0,-149,21,ink,3)
  })
  for (const [x,y,t,ch] of [[59,281,-.13,'A'],[97,330,.09,'B'],[298,275,.14,'C']]) {
    group(x,y,t,() => {
      rect(ink,-40,-40,80,80)
      rect(base,-36,-36,72,72)
      rect(paper,-32,-32,64,64)
      word(ch,0,-24,48,45,ink,{font:'serif'})
    })
  }
}

function spud(a,p) {
  const {ink,dark,mid,base,lit,spot,paper} = p
  const {group,rect,line,poly,shape,oval,circle,curve,flare,between,grad} = a
  oval(ink,180,263,165,57)
  oval(paper,180,257,162,54,0,ink,3)
  oval(lit,180,260,135,38,0,mid,2)
  for (const s of [-1,1]) group(180+s*118,222,s*.45,() => {
    line(ink,12,0,53,0,-66)
    line(paper,6,0,53,0,-65)
    if(s===1) {
      shape(ink,'M0 -110 Q22 -64 3 -10 L-6 -9 -6 -107Z')
      shape(paper,'M0 -102 Q16 -64 1 -16Z')
    } else {
      for(let x=-12;x<=12;x+=12) {
        line(ink,8,x,-99,x,-61,0,-50)
        line(paper,4,x,-99,x,-61,0,-50)
      }
    }
  })
  group(180,211,-.14,() => {
    // Warm skin and eyes of the potato, cool highlights on the little sword.
    const body='M-123 -10 Q-113 -75 -51 -71 Q-7 -82 26 -73 Q91 -88 116 -27 Q145 51 62 70 Q18 80 -70 63 Q-131 47 -123 -10Z'
    shape(grad(-28,-78,37,77,'#fff4bc','#ffc45a','#c97332',dark),body,ink,5)
    a.clip(body,() => {
      for(let j=0;j<48;j++) {
        const x=between(-117,111),y=between(-75,68)
        oval('#90502d',x,y,between(1.7,4.8),between(1,2.4),between(-1,1))
      }
      poly(paper,-116,-61,-48,-47,-2,-52,42,-39,110,-61,76,-77,-40,-85)
      for(const s of [-1,1]) {
        oval(paper,41*s,-5,21,29,0,ink,3)
        oval(ink,41*s+4,-6,11,18)
        circle(paper,41*s+7,-13,4)
        line(ink,5,21*s,-33,57*s,-42)
      }
      shape(ink,'M-38 26 Q0 39 35 20 Q4 74 -38 26Z')
      curve(paper,3,'M-23 31 Q-8 39 20 30')
    })
    group(-8,-57,.44,() => {
      poly(ink,-21,7,-18,-100,18,-100,21,7)
      poly(paper,-16,4,-13,-93,3,-93,3,4)
      poly(lit,1,4,1,-93,12,-93,16,4)
      rect(ink,-13,-139,26,62)
      for(let j=0;j<5;j++) line(base,4,-9,-131+j*9,9,-126+j*9)
      shape(spot,'M-55 -96 -24 -94 0 -105 26 -96 56 -95 48 -75 31 -82 2 -71 -28 -84 -46 -76Z',ink,4)
      circle(base,0,-90,13,ink,3)
      circle(spot,0,-143,14,ink,3)
      flare(paper,19,-57,16,0,1.6)
    })
  })
  for(let j=0;j<11;j++) circle(j%2?base:spot,53+j*10,264+Math.sin(j)*11,6,ink,1.3)
}

function mercury(a,p) {
  const {ink,dark,mid,base,lit,paper,spot} = p
  const {rect,group,shape,line,poly,circle,oval,between,flare} = a
  rect(ink,-5,0,370,71)
  rect(mid,0,7,360,42)
  for(let i=0;i<8;i++) line(ink,6,i*51,41,i*51+24,8,i*51+52,41)
  line(lit,3,0,67,360,67)
  for (const s of [-1,1]) group(164+s*52,79,s*.12,() => {
    shape(base,'M-37 0 71 0 77 32 39 59 27 132 -36 132Z',ink,5)
    rect(ink,-42,-8,122,27)
    for(let i=0;i<7;i++) rect(spot,-34+i*16,-5,9,22)
    for(let i=0;i<3;i++) line(lit,5,-31,40+21*i,27,51+21*i)
    circle(dark,-1,27,17,ink,3)
    circle(spot,-1,27,9)
    flare(paper,45,-4,13)
    line(ink,36,0,126,-17,161)
    line(mid,29,0,126,-17,161)
  },s*.83,.83)
  group(164,209,0,() => {
    shape(mid,'M-39 -29 39 -29 57 33 41 48 -36 48 -56 36Z',ink,4)
    rect(ink,-37,-15,76,34)
    for(let j=0;j<5;j++) rect(j%2?spot:lit,-32+14*j,-9,10,13)
    for (const s of [-1,1]) group(0,0,0,() => {
      const y=s>0?54:-58
      line(ink,28,47,29,90,10,124,y)
      line(base,21,47,29,90,10,124,y)
      line(lit,3,56,18,85,5,118,y)
      circle(ink,90,10,14)
      circle(spot,90,10,10)
      if(s>0) {
        line(ink,13,91,72,164,19)
        line(paper,8,91,72,164,19)
        shape(paper,'M149 30 Q134 -6 166 -5 L154 7 168 23 184 7 Q184 39 149 30Z',ink,3)
      }
      circle(ink,124,y,17)
      circle(lit,124,y,12)
    },s,1)
    circle(base,0,64,52,ink,5)
    oval(ink,0,66,43,34)
    oval(a.radial(-9,84,46,spot,mid,ink),0,67,39,29)
    line(paper,3,-34,71,-30,79,-17,86)
    poly(paper+'91',-28,54,-22,46,8,91,-2,88)
    flare(paper,23,59,11)
  })
  for(let i=0;i<20;i++) {
    const x=i%2?between(-5,89):between(227,360),y=between(303,364)
    poly(i%2?spot:base,x,y,x+between(-6,11),y-between(14,57),x+23,y+6)
  }
  line(paper,2,17,325,98,325,133,333,185,338,255,328,320,329,357,324)
}

export const machines = {drill, soldier, spud, mercury}
