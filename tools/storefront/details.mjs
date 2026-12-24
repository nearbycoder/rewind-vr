import { dice, mix } from './pixels.mjs'
import { leaves } from './street.mjs'

const black = 0x080d24
const chrome = 0x7486ac
const lemon = 0xffda65

function returnBox(p) {
  // The curb-side return chute has a wide hinged cover and a scuffed,
  // powder-coated steel bin underneath.
  p.oval(726,318,23,4,black,.8)
  p.box(714,259,34,53,black,.64)
  p.poly([709,269,715,258,742,260,747,269,747,315,737,319,707,316],black)
  p.poly([710,269,716,260,741,261,737,271],0x4c6fbd)
  p.poly([737,271,741,261,746,269,746,313,737,317],0x172954)
  p.poly([709,270,736,272,736,317,709,314],0x214179)
  p.poly([711,288,734,289,734,312,711,311],0x183563)
  p.line(709,270,735,272,0xabb9e7)
  p.line(715,260,741,261,0xffbb63)
  p.line(710,268,715,260,0xffb655)
  p.line(714,264,739,266,0x7a8ece)
  p.line(710,270,710,312,0xe88752)
  p.line(735,273,735,316,0x5681b3)
  p.poly([712,273,734,274,734,282,712,281],0x0b122f)
  p.line(713,275,732,276,0x674756)
  p.line(713,281,733,282,0x8b9bd5)
  p.line(710,285,735,286,0xffc442)
  p.line(738,286,745,284,0xa56144)
  p.line(710,312,735,314,0x101a39)
  // Printed cassette and downward arrow.
  p.box(715,292,15,8,lemon)
  p.box(716,293,13,6,0x13233f)
  p.box(720,294,5,3,lemon)
  p.box(717,294,2,2,lemon)
  p.box(726,294,2,2,lemon)
  p.box(721,302,3,4,lemon)
  p.poly([718,305,726,305,722,310],lemon)
  p.dot(731,290,0xa7acc7)
  p.dot(731,308,0xa7acc7)
  p.box(739,287,3,9,0x040d28)
  p.dot(740,288,0xc67775)
  p.glow(708,287,10,32,0xfb8140,.31)
  p.glint(715,260,3,0xffba82)
}

function wallLight(p,x,y) {
  p.glow(x,y,31,42,0xff621c,.72)
  p.glow(x,y,17,29,0xff982f,.68)
  p.box(x-6,y-11,13,23,0x311431)
  p.box(x-5,y-10,11,20,0x89312b)
  p.box(x-4,y-9,9,17,0xff9f24)
  p.box(x-3,y-8,7,15,0xffee77)
  p.box(x-2,y-7,5,13,0xfff9d0)
  p.box(x-6,y-12,12,3,0x20132b)
  p.box(x-7,y-10,14,2,0x17162c)
  p.box(x-6,y+8,12,3,0x21162e)
  p.span(x-5,x+5,y-6,0x92382c)
  p.span(x-5,x+5,y+5,0xa95027)
  p.span(x-5,x+5,y+8,0xe46f2d)
  p.glow(x,y,23,24,0xff9a21,.53)
  p.glow(x,y+13,16,44,0xff9233,.33)
}

function bikeWheel(p,x,y) {
  const path = [x-12,y-2,x-9,y-9,x-4,y-12,x+3,y-12,x+8,y-9,x+11,y-4,x+12,y+3,x+9,y+9,x+3,y+12,x-4,y+12,x-10,y+7,x-12,y+2,x-12,y-2]
  for (let i=0;i<12;i++) {
    const angle = i * Math.PI / 6 + .15
    p.line(x,y,x+Math.cos(angle)*11,y+Math.sin(angle)*11,chrome,.49)
  }
  p.path(path,black,1,3)
  p.path(path,0x30365b)
  p.path([x-11,y-6,x-8,y-10,x-3,y-12,x+4,y-12,x+9,y-8],0x9c8eae)
  p.path([x+8,y-9,x+10,y-7,x+12,y-2],0xffb66d)
  p.path([x-10,y+5,x-8,y+8,x-4,y+10,x+3,y+10],0x4d5486)
  p.path([x+6,y+11,x+9,y+9,x+11,y+4],0x8285b5)
  p.box(x-1,y-1,3,3,black)
  p.dot(x,y,0xcc9164)
}

function bicycle(p) {
  p.oval(444,303,43,3,black,.58)
  p.oval(437,301,30,2,0x161338,.5)
  // Galvanized hoop behind the frame.
  const hoop = [436,299,436,273,440,269,452,269,456,273,456,301]
  p.path(hoop,black,1,4)
  p.path(hoop,0x51597d,1,2)
  p.path([436,275,438,270,441,269,452,269,456,273],0xc78c87)
  p.line(435,274,435,298,0x848bc6)
  p.box(431,298,9,2,black)
  p.box(452,301,9,2,black)
  bikeWheel(p,422,286)
  bikeWheel(p,462,290)
  p.path([422,286,440,292,446,290,445,287,423,283,422,286],black,1,2)
  p.line(423,287,444,292,0x96656c)
  p.line(423,283,444,287,0x4b5068)
  p.oval(443,289,5,5,black)
  p.oval(443,289,3,3,chrome)
  p.oval(443,289,2,2,0x1b1934)
  // Teal steel frame, bent fork, seat post, brake cable and reflectors.
  const frame = [422,286,435,270,443,289,454,273,435,270]
  p.path(frame,black,1,4)
  p.path(frame,0x21758a,1,2)
  p.path([422,285,435,269,454,272],0x79ebde)
  p.path([436,272,443,287,453,273],0x50bec0)
  p.path([453,267,456,278,462,290],black,1,4)
  p.path([453,267,456,278,462,290],0x226b88,1,2)
  p.path([454,268,457,279,462,288],0x7de2ee)
  p.path([454,269,452,262,456,258,464,259],black,1,3)
  p.path([452,266,452,262,456,258,461,259],0xe6a574)
  p.path([463,261,465,265,462,272,455,275],0x17122d)
  p.line(436,270,433,262,black,1,3)
  p.line(435,269,433,263,0xa8b2bc)
  p.poly([426,260,432,260,440,262,438,264,428,264],black)
  p.line(427,260,437,261,0xa16c68)
  p.line(428,262,430,262,0xf13847)
  p.line(443,289,447,294,0x0a1026,1,2)
  p.span(445,450,295,black)
  p.span(445,449,294,0xe3803e)
  p.box(456,265,3,2,lemon)
  p.span(413,415,284,0xff9544)
  p.span(468,470,295,0xff983a)
  p.glint(451,271,3,0x8ae6e8)
}

function hedge(p) {
  p.oval(386,296,40,4,black,.72)
  p.poly([342,285,363,278,410,286,389,302,340,293],0x10152f)
  p.poly([340,286,362,280,411,287,390,297,338,291],0x333154)
  p.line(340,291,391,297,0x61678a)
  p.line(343,294,384,300,0x413457)
  p.line(355,289,346,292,black)
  p.line(374,295,381,293,0x161c3a)
  const foliage = [0x0b1531,0x132340,0x244262,0x477297]
  const bronze = [0x0e142d,0x251c38,0x564053,0xad6448]
  for (const [x,y,w,h] of [[376,270,22,11],[398,265,13,20],[389,278,30,11]]) {
    leaves(p,x,y,w,h,foliage,692+x)
  }
  leaves(p,404,277,9,17,bronze,684)
  p.poly([355,277,387,282,415,281,412,293,381,295,356,289],black)
  p.poly([356,279,383,284,382,293,357,289],0x172144)
  p.poly([384,284,413,282,411,292,383,294],0x2e2449)
  p.line(354,279,383,283,0x454172)
  p.line(383,283,415,281,0xcf6b65)
  p.line(383,285,415,283,0x694476)
  p.line(357,290,382,294,0x35336b)
  const r = dice(7734)
  for (let i = 0; i < 42; i++) {
    const x = r(385,409)
    const y = r(269,282)
    const c = r.pick([0x255165,0x42918f,0x7c7547,0xd58748,0x1c223e])
    p.line(x,y,x+r(-2,2),y-r(1,4),c)
  }
}

function fallenLeaves(p) {
  const r = dice(6667)
  for (const [x,y,n] of [[371,303,12],[413,312,8],[505,318,3],[573,325,6],[716,337,4],[440,359,4],[354,385,5],[601,390,2],[859,371,3]]) {
    for (let k=0;k<n;k++) {
      const a = x+r(-16,16)
      const b = y+r(-4,4)
      const c = r.pick([0xbb4d36,0xbb5537,0x9d3d34,0xdc7836,0xb84243,0xff9d49])
      p.span(a-2,a+3,b+2,0x100d25,.86)
      p.span(a-1,a+2,b,c)
      p.span(a-2,a+1,b+1,mix(c,0x321532,.56))
      p.dot(a-1,b-1,mix(c,lemon,.27))
      p.dot(a+3,b-1,0x6a2843)
    }
  }
  // A shallow crack by the drain and a couple of bright splinters of grit.
  p.path([518,316,532,313,534,311,544,310,549,306],black,.67)
  p.path([534,311,536,308,533,304],0x151132,.56)
  p.path([392,326,407,325,411,324,427,326,433,324],0x16112d,.9)
}

export function details(p) {
  hedge(p)
  bicycle(p)
  wallLight(p,730,204)
  returnBox(p)
  fallenLeaves(p)
}
