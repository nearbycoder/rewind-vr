// Additional short takes for the rotating counter display. These slot into
// one of the two story beats without changing caption or title timing.
import { PI, floor, sin, cos, mod, ease, noise, wave, MONO } from './ink.js'
import { prop } from './props.js'

const cream = '#fff5d7', yellow = '#ffda42', coral = '#ff4353', dark = '#111331', mint = '#60f8dd'

function dryers(p, d, t, u) {
  p.wash('#111035', '#4e4375', '#140d24')
  const x = 320 + 65 * sin(1.07 * t)
  p.zoom(324, 204, 1 + .13 * u, () => {
    for (const j of [-1, 0, 1]) {
      p.local(x + 295 * j, 204, 1, 0, () => {
        p.round('#486385', -145, -173, 290, 382, 10, dark, 7)
        p.round('#a9babe', -135, -163, 270, 346, 8, dark, 4)
        p.round('#344060', -127, -154, 254, 66, 6, dark, 4)
        p.oval('#beaab6', -91, -120, 23, 23, dark, 4)
        p.line(dark, 5, [-91,-120, -91 + sin(t) * 19,-120 - cos(t) * 19])
        p.box(dark, -52, -144, 153, 47)
        p.text(j ? 'OPEN' : 'SPIN', 25, -121, 34, j ? mint : coral, 139, MONO)
        p.oval('#435a75', 0,48,123,123,dark,7)
        p.oval('#161534', 0,48,108,108,'#c0cad7',6)
        p.oval('#f92e5e', 0,48,93,93,dark)
        p.local(0,48,1,t * (j ? -3 : 4),() => {
          for (let i = 0; i < 4; i++) p.oval(['#48256f','#2b5597','#181029','#80123b'][i],50 * sin(i * PI / 2),50 * cos(i * PI / 2),43,42)
          if (j) prop(p,'sock',t,d.item,0,0,.62)
        })
        if (!j) prop(p,'fangs', t,d.item,0,48,.87,.14 * sin(t * 4))
        p.poly('#e4fffc30',[-92,22,[-74,-38,-14,-50],-71,103])
        p.round('#7b8e9c',88,28,38,37,10,dark,4)
      })
    }
  })
}

function roofs(p, d, t, u) {
  p.wash('#234d9d','#ff9568','#ffdd8f')
  p.oval(yellow, 423 - t * 14, 129, 82)
  for (let i = 0; i < 12; i++) {
    const x = mod(i * 86 - 61 * t,1032) - 146
    const y = 102 + noise(i) * 164
    p.box('#583765',x,y,87,402)
    p.box('#452859',x + 12,y - 17,40,18)
    for (let j = 0; j < 4; j++) p.box('#ffb274',x + 7,y + 11 + j * 25,41,8)
  }
  const f = mod(t * .75,1)
  for (let i = 0; i < 4; i++) {
    const x = 296 + 318 * (i - 1 - f)
    p.box('#b34f52',x - 154,301,312,184,dark,6)
    p.box(cream,x - 163,296,330,16,dark,5)
    p.line(dark,5,[x,238,[x + 139,283,x + 318,236]])
    for (let j = 0; j < 4; j++) {
      p.local(x + 77 + 54 * j,246 + sin(j) * 8,1,.16 * sin(t * 6),() => p.box([cream,coral,mint,yellow][j],-19,0,38,49,dark,3))
    }
    p.line(dark,8,[x - 43,301,x + 32,231])
    p.line(dark,8,[x + 43,301,x - 32,231])
    p.box('#db874d',x - 52,177,104,64,dark,5)
    for (let j = 0; j < 3; j++) p.box(dark,x - 52,181 + j * 24,105,6)
    p.poly('#2d4976',[x - 60,178,x,143,x + 60,178],dark,5)
  }
  const size = .39 + .08 * u
  const y = 143 - 88 * size - 4 * 54 * f * (1 - f)
  prop(p,d.name,t,d.item,296,y,size)
  if (f < .25) p.star(cream,297,138,34 * (1 - 4 * f),7,.41,t)
}

function storm(p, d, t, u) {
  p.wash('#181a4c','#6a6a89','#ed9866')
  p.box('#334123',0,278,640,210)
  for (let j = 0; j < 12; j++) {
    const x = mod(85 * j - 121 * t,1020) - 150
    p.box(d.ink,x,228,7,96)
    p.line(d.ink,5,[x - 13,239,x + 20,239])
    p.line(d.ink,2,[x + 5,232,[x + 53,248,x + 95,231]])
  }
  for (const k of [-1, 1]) {
    const x = 288 + 53 * sin(t * 2) + k * (3 + 152 * ease(u,.36,.81))
    for (let i = 0; i < 25; i++) {
      const a = i / 24, y = 43 + 252 * a
      const width = (1 - a) ** 2 * 132 + 21
      const offset = 37 * sin(t * 4 + a * 2.8 + k * .4) + k * 28 * a
      p.oval(i % 2 ? '#34284f' : '#473c66',x + offset,y,width,21)
      p.oval('#9786958c',x + offset + sin(t * 10 - i * .51) * width * .7,y - 13,width * .36,4)
    }
  }
  for (let i = 0; i < 7; i++) p.oval('#292841',i * 118 - 20,12 + sin(i + 2 * t) * 7,123,65)
  for (let i = 0; i < 29; i++) {
    const x = mod(i * 74 - t * 404,789) - 84
    p.line('#d4d3dd9c',3,[x,328 * noise(i),x - 37,328 * noise(i) + 6])
  }
  p.round(dark,463,41,135,47,4)
  p.oval(coral,488,65,9)
  p.text('REC',543,65,29,cream,81,MONO)
}

function railway(p, d, t, u) {
  p.wash('#ff865a','#ffd384','#f3af58')
  p.oval('#fffbb0',457 - 31 * t,111,75)
  for (let i = 0; i < 8; i++) {
    const x = mod(i * 196 - 95 * t,1568) - 293
    const y = 50 + noise(i) * 160
    p.poly('#b94f49',[x - 85,276,x,180,x + 17,y,x + 104,y,x + 134,188,x + 182,276])
    p.poly('#e76f46',[x + 17,y,x + 60,y,x + 50,211,x - 41,273,x,177])
  }
  p.box('#dc894c',0,273,640,221)
  for (let i = 0; i < 12; i++) p.box('#754054',mod(i * 93 - 711 * t,1116) - 242,305,54,48)
  p.box(dark,0,297,640,19)
  p.box(cream,0,297,640,4)
  p.local(324 + 62 * sin(t * 2),218 + 3 * sin(t * 21),1 + u * .067,0,() => {
    p.line(dark,16,[-183,38,134,38])
    p.box('#965c38',-242,-15,236,81,dark,7)
    for (const x of [-204,-56]) p.oval(dark,x,68,24,24,cream,6)
    p.line(dark,10,[-118,-184,-118,17])
    p.poly(cream,[-124,-170,[-246,-143,-215,-34],-124,-23],dark,5)
    p.poly('#ffcb74',[-111,-139,[-42 + 13 * sin(t * 5),-98,-24,-28],-111,-28],dark,5)
    prop(p,'train',t,d.item,115,-11,1.12)
  })
}

function changingRoom(p, d, t, u) {
  p.wash('#24345e','#3b776f')
  p.zoom(315,215,1 + .32 * u,() => {
    for (let i = -2; i < 3; i++) {
      const x = 317 + 153 * i
      p.box('#215363',x - 75,4,150,402,dark,6)
      p.box(dark,x - 67,15,134,378)
      const open = i ? 1 : 1 - ease(t,.35,2.1) * .86
      p.local(x - 65,0,open,0,() => {
        p.box('#549796',0,17,130,381,dark)
        p.box(cream,31,44,67,51,dark)
        p.text(String(9 + i),65,70,40,dark,53,MONO)
        for (let j = 0; j < 4; j++) p.box(dark,21,118 + j * 14,87,6)
        p.round('#d5daa3',89,220,21,57,5,dark,3)
      },1)
    }
    p.alpha(ease(t,1,1.87),() => {
      prop(p,'eye',t,d.item,324,194,.51)
      for (let j = 0; j < 16; j++) {
        const f = mod(j * .17 + t * .38,1)
        p.glow('#c6fffa68',312 + sin(j + t) * 204 * f,290 - f * 66,48 + 132 * f)
      }
    })
  })
}

function stairwell(p, d, t, u) {
  p.wash('#100c25','#5a1747')
  p.local(320,167,1,.02 * sin(t * 2),() => {
    for (let i = 0; i < 14; i++) {
      const f = (i + mod(t * 2,1)) / 13
      const y = -123 + f * f * 469, w = 65 + 350 * f
      p.poly('#6d4c67',[-w,y,w,y,w + 26,y + 22 + 51 * f,-w - 26,y + 22 + 51 * f],dark,4)
      p.box('#160c28',-w,y,w * 2,7 + 42 * f,dark,3)
      p.text('6',0,y + 4 + 21 * f,11 + 39 * f,cream,58,MONO)
    }
    for (const k of [-1,1]) p.line('#913b59',12,[k * 68,-144,k * 372,214])
  })
  p.box(p.radial(320,190,387,'#04052000','#10071e12','#110117da'),0,0,640,480)
  p.alpha(ease(u,.3,.7),() => {
    p.oval(dark,320,21,79,38)
    for (const k of [-1,1]) p.oval(coral,320 + 26 * k,40,8,6)
  })
}


function brass(p, d, t, u) {
  p.wash('#430e52','#cd3252','#ffbf54')
  for (let i = 0; i < 5; i++) {
    const x = 322 + 209 * sin(t * 2 + i)
    p.poly('#ffe98647', [i * 171,0, x - 96,351,x + 96,351])
  }
  p.box('#d1714e',0,326,640,154,dark,6)
  for (let i = 0; i < 12; i++) p.line('#a64541',4,[i * 81 - 92,330,i * 141 - 300,480])
  for (const k of [-1,1]) p.local(320 + k * 131,202,k * (.89 + u * .094),k * .19 * sin(t * 5),() => {
    p.oval('#240c3b79',0,108,129,19)
    p.line(dark,37,[46,-52,46,22,[40,138,-111,112,-88,11],[-71,-34,-27,-22,-24,12],-24,30])
    p.line('#ffc533',25,[46,-52,46,22,[40,138,-111,112,-88,11],[-71,-34,-27,-22,-24,12],-24,30])
    p.poly(yellow,[27,-14,[20,-97,-24,-110],129,-127,[72,-74,61,-10]],dark,7)
    p.oval('#b94e35',53,-116,86,27,dark,6)
    p.oval('#742941',52,-112,54,14)
    for (let i = 0; i < 3; i++) {
      p.line(dark,14,[-35 + i * 24,-39 + sin(t * 13 + i) * 7,-35 + i * 24,52])
      p.round(cream,-45 + i * 24,-43 + 9 * sin(t * 13 + i),23,9,4,dark)
      p.line(yellow,8,[-35 + i * 24,-17,-35 + i * 24,47])
    }
    p.line(dark,18,[-35,54,17,54,[59,32,53,-7],62,-18])
    p.line('#ffda42',11,[-35,54,17,54,[59,32,53,-7],62,-18])
    p.star(cream,86,-121,9 + wave(t * 6) * 16,4,.23,.38 * t)
    for (let i = 0; i < 3; i++) p.line(yellow,6,[15 + i * 29,-147,6 + i * 41,-165 - 13 * wave(t * 9 + i)])
  },.89 + u * .094)
}

function flood(p, d, t, u) {
  p.wash('#304570','#83a2c9','#375791')
  for (let i = 0; i < 9; i++) {
    const x = mod(i * 119 - t * 71,1071) - 148, y = 48 + 137 * noise(i)
    p.box(i % 2 ? '#674b70' : '#455586',x,y,123,344,dark,5)
    for (let j = 0; j < 12; j++) p.box(j % 3 ? '#fabe64' : '#748ab0',x + j % 3 * 35 + 9,y + floor(j / 3) * 43 + 8,26,31,dark,3)
  }
  const x = 460 - u * 304
  p.box(cream,x - 106,150,225,165,dark,6)
  p.poly(cream,[x - 137,140,x,55,x + 146,140],dark,6)
  p.text('COURT',x,115,32,dark,149,MONO)
  for (let i = 0; i < 5; i++) p.box('#b9b9b3',x - 92 + 43 * i,153,19,154,dark,4)
  p.box('#1c81aa',0,233,640,247)
  for (let i = 0; i < 34; i++) {
    const x = mod(i * 97 - t * 256,801) - 91
    p.line('#abf6f0',3,[x,247 + 115 * noise(i),x + 39,247 + 115 * noise(i)])
  }
  p.local(358 + 82 * sin(t * 3),264 + 11 * sin(t * 5.5),1,-.081 + .048 * sin(t * 6),() => {
    p.line(dark,6,[-650,11,-121,11])
    for (let i = 0; i < 3; i++) {
      const x = -292 - i * 158
      p.poly(yellow,[x - 61,2,x + 76,2,x + 55,31,x - 45,31],dark,5)
      p.line(dark,28,[x,-16,x,-5])
      p.oval('#ffbf91',x,-38,17,17,dark,4)
      p.line(dark,6,[x + 17,-20,x + 43 + 35 * sin(t * 5),37])
    }
    p.poly(cream,[-116,-26,166,-26,125,34,-103,34],dark,7)
    p.poly('#218ee1',[-42,-28,-56,-87,40,-87,94,-28],dark,6)
    p.round(coral,-44,-108,74,20,5,dark,5)
    p.glow('#ff234aa0',-7,-96,36 + 33 * wave(t * 7))
    p.text('POLICE',9,5,28,dark,178,MONO)
  })
}

function rink(p, d, t, u) {
  p.wash('#154965','#58afcb','#d5f8e4')
  p.oval('#d3fff9',466,122,67)
  for (let i = 0; i < 12; i++) {
    const x = i * 84 - 168 * u
    p.poly('#235a75',[x - 49,280,x + 12,59 + noise(i) * 87,x + 72,280])
  }
  p.box('#a5deeb',0,232,640,248)
  for (let i = 0; i < 17; i++) {
    const x = mod(107 * i - t * 87,821) - 85
    p.line(cream,4,[x,247 + noise(i) * 171,x + 66,246 + noise(i) * 171])
  }
  if (d.id === 22) {
    p.local(411 - u * 176,278,1 + .11 * u,.04 * sin(t * 3),() => {
      p.box('#964251',-115,-161,230,154,dark,6)
      for (let i = 0; i < 8; i++) p.box('#773751',-104 + 29 * i,-135,4,118)
      p.box('#c9744b',44,-208,33,94,dark,6)
      p.poly(cream,[-139,-141,0,-224,139,-141],dark,7)
      p.box(dark,-67,-122,61,114)
      p.box('#ffca72',22,-113,68,57,dark,5)
      p.line(dark,5,[56,-113,56,-56])
      p.line(dark,5,[22,-85,90,-85])
      p.line(dark,14,[-154,-19,[-132,17,-94,2],141,2])
      for (const k of [-1,1]) p.line('#408bb2',4,[k * 96,22,k * 53,40,k * 137,56,k * 82,80,k * 166,108])
    })
  } else {
    p.box(cream,0,191,640,62,dark,5)
    p.box('#a02e3a',0,198,640,13)
    p.local(63 + 537 * u,291,1,.02 * sin(12 * t),() => {
      p.round('#ff783d',-113,-116,206,110,15,dark,6)
      p.box('#edf9cc',-112,-95,171,46,dark,4)
      p.text('ICE CREW',-24,-72,28,dark,155)
      p.line(dark,10,[76,-96,119,-42,170,-35])
      for (const k of [-1,1]) {
        p.oval(dark,65 * k,-4,29)
        p.oval('#b5bdc7',65 * k,-4,17)
        p.oval(dark,65 * k + 8 * cos(t * 5),-4 + 8 * sin(t * 5),6)
      }
      p.round(dark,4,-161,47,63,19)
      p.oval('#efad7b',25,-184,26,26,dark,4)
      p.round(coral,-9,-211,68,25,10,dark,4)
      p.line(dark,15,[32,-144,68,-122,96,-138])
    })
  }
  for (let i = 0; i < 53; i++) p.oval('#f5ffffab',mod(i * 159 - 40 * t,694) - 36,mod(noise(i) * 500 + 93 * t,500),2 + noise(i + 19) * 4)
}

function nightBus(p, d, t, u) {
  p.wash('#161745','#524487','#ff7344')
  p.oval('#ffdca6',403 - t * 28,95,58)
  for (let i = 0; i < 17; i++) {
    const x = mod(i * 67 - t * 122,1139) - 102
    const y = 72 + noise(i) * 136
    p.box('#151835',x,y,68,304)
    for (let j = 0; j < 6; j++) p.box('#bca478',x + 5 + j % 3 * 17,y + 7 + floor(j / 3) * 34,12,17)
  }
  p.box('#262542',0,259,640,250)
  for (let i = 0; i < 6; i++) p.box(cream,mod(i * 167 - 729 * t,1002) - 152,323,97,7)
  p.local(340 + 54 * sin(t * 2),254 + 3 * sin(t * 9),.89 + .22 * u,0,() => {
    p.round('#fca349',-248,-167,481,171,23,dark,8)
    p.box('#fbe99a',-237,-81,461,58)
    for (let i = 0; i < 8; i++) {
      const x = -231 + i * 55
      p.round('#514466',x,-147,47,59,8,dark,4)
      p.oval(dark,x + 22,-114 + 4 * sin(t * 5 + i),16)
      p.box(dark,x + 9,-106,27,17)
      p.box(coral,x + 8,-128 + 4 * sin(t * 5 + i),34,8)
    }
    for (const k of [-1,1]) {
      p.oval(dark,149 * k,6,35)
      p.oval('#858caa',149 * k,6,20)
      p.oval(dark,149 * k + 13 * cos(t * 11),6 + 13 * sin(t * 11),5)
    }
    p.text('PLAYOFF EXPRESS',-13,-53,37,dark,402)
    p.glow('#ffe47fcc',228,-31,66)
    p.box(cream,206,-46,31,27,dark,4)
  })
}

// Extra foreground action for a handful of the shared sets.
export function snowShovels(p, x, t) {
  for (const k of [-1,1]) {
    p.local(x + k * (139 - 19 * sin(t * 3 + k)), 328, -k, 0, () => {
      const lift = wave(3 * t + k)
      for (const side of [-1,1]) p.line(dark, 14, [0,-32,22 * side,2])
      p.oval(dark,1,-57,24,40)
      p.oval(k === 1 ? '#ab3851' : '#233e75',0,-59,19,34)
      p.oval(dark,0,-102 + 8 * lift,23)
      p.oval('#ffae87',10,-102 + 8 * lift,13)
      p.round(k === 1 ? coral : yellow,-27,-129 + 8 * lift,55,22,11,dark,5)
      p.line(dark,12,[1,-73,27,-49 - 25 * lift])
      p.local(29,-45 - lift * 25,1,-.87 * lift,() => {
        p.line(dark,6,[-35,-25,66,34])
        p.poly('#91628c',[42,14,80,15,94,37,56,40],dark,4)
      })
      for (let i = 0; i < 9; i++) {
        const v = mod(t * .48 + noise(i) * .32 + k * .19 + .28,1)
        p.oval('#faffff', 76 + 93 * v, -53 - (51 + 34 * noise(i + 7)) * sin(PI * v) + 44 * v, 2 + 4 * noise(i))
      }
      p.oval('#f4faff',130,5,59,16)
    },1)
  }
}

export function seaCargo(p, d, t, u) {
  const x = 98 + u * 432, y = 225 + 18 * sin(t * 3)
  if (d.id !== 14 && d.id !== 25) {
    prop(p,d.name,t,d.item,x,y,.73 + .31 * u,.15 * sin(t * 3))
    return
  }
  p.local(x,y,1,.12 * sin(t * 3),() => {
    prop(p,d.name,t,d.item,0,-34,.74,.13)
    if (d.id === 14) {
      p.poly('#f99b77',[-99,-13,99,-13,73,74,-73,74],dark,6)
      for (let i = 0; i < 7; i++) p.round('#a75068',i * 21 - 69,6,13,52,6)
      p.round('#ffdc92',-105,-17,210,21,8,dark,5)
    } else {
      p.poly('#f5cf71',[-91,0,116,0,64,63,-72,63],dark,6)
      for (let i = 0; i < 5; i++) p.oval('#4497cc', i * 28 - 59,28,10,10,dark,4)
    }
    for (let i = 0; i < 4; i++) p.oval('#93e7f3',-72 + 45 * i,67 + sin(t * 6 + i) * 5,29,9)
  })
}

function movingDay(p, d, t, u) {
  p.wash('#61467c','#eeaf98','#fada8b')
  for (let i = 0; i < 7; i++) {
    const x = mod(i * 271 - 103 * t,1897) - 287
    p.box('#563f70',x,0,265,274,dark,5)
    for (let j = 0; j < 3; j++) {
      const y = j * 91
      p.box('#ffd18c',x,y,265,10)
      for (let k = 0; k < 4; k++) p.box(k % 2 ? '#b27658' : '#d29966',x + 21 + k * 58,y + 32,53,57,dark,4)
    }
  }
  p.box('#de7b57',0,272,640,219,dark)
  p.round('#dd4b74',92,134,445,191,51,dark,8)
  for (let i = 0; i < 3; i++) p.round('#eb7191',120 + i * 129,163,123,119,21,dark,5)
  p.round('#f07889',86,238,457,73,27,dark,6)
  for (const k of [-1,1]) p.round('#bd3260',313 + k * 196 - 38,191,76,121,27,dark,6)
  p.local(319,177,1 + u * .22,.14 * sin(t * 2),() => {
    p.poly('#f1b45a',[-121,81,12,-110,147,81],dark,6)
    p.poly('#774a53',[-39,81,9,-59,72,81],dark,5)
    p.line(dark,7,[11,-110,12,-153])
    p.poly('#5ee8c3',[15,-150,86,-143,80,-102,14,-109],dark,4)
    p.text('404',48,-127,27,dark,62,MONO)
    prop(p,'compass',t,d.item,-67,47,.46)
  })
}

function wetBill(p, d, t, u) {
  p.wash('#192458','#31617d','#8ecacc')
  p.poly('#ffe579',[320,0,173,171,239,174,159,265,321,150,248,147,386,0])
  for (let i = 0; i < 7; i++) p.oval('#172543',i * 118 - t * 13,13 + 22 * sin(i),112,49)
  p.local(380 - 97 * u,185,1.08,.13 * sin(t * 3),() => {
    const bill = [-131,-117,131,-117,131,134]
    for (let i = 0; i < 19; i++) bill.push(129 - 14 * i, i % 2 ? 132 : 123)
    p.poly(cream,bill,dark,6)
    p.text('INVOICE',0,-81,45,dark,210,MONO)
    p.line(dark,3,[-108,-49,109,-49])
    p.text('RAIN',-44,-23,26,dark,107,MONO)
    p.text('$14',70,-23,26,dark,79,MONO)
    p.text('THUNDER',-44,13,26,dark,122,MONO)
    p.text('$42',70,13,26,dark,79,MONO)
    p.line(dark,3,[-108,38,109,38])
    p.text('DUE NOW',0,80,39,'#bf1849',203)
    prop(p,'drop',t,d.item,-125,46,.58)
  })
  for (let i = 0; i < 61; i++) {
    const x = mod(i * 179 - t * 175,733) - 41, y = mod(noise(i) * 552 + t * 586,552) - 38
    p.line('#8bd2fa9b',3,[x,y,x - 6,y + 22])
  }
}

function emptyTheater(p, d, t, u) {
  p.wash('#17142f','#6b2b48','#201637')
  p.zoom(332, 130, 1 + u * .16, () => {
    p.round('#391d38',194,103,245,207,7,dark,7)
    p.round('#082026',217,34,199,68,6,mint,4)
    p.text('EXIT',317,68,53,mint,184,MONO)
    p.glow('#61ffbb62',317,71,157)
    p.box('#fefbd1',204,112,224,187)
    p.box('#217776',204,112,110,187,dark,5)
    const open = .48 * wave(1.1 * t) ** 4
    p.local(429,111,1 - open,0,() => {
      p.box('#217776',-111,0,112,191,dark,4)
      p.box('#efdbba',-99,88,89,14,dark,3)
    },1)
    p.box('#efdbba',214,198,88,14,dark,3)
    for (let i = 0; i < 7; i++) p.round('#b12b59',i * 103 - 47,266 + sin(i) * 7,108,130,26,dark,7)
    prop(p,'ticket',t,d.item,201 + 62 * sin(t * 2),222 + 26 * sin(t * 3),.86,.21 * sin(t * 3))
  })
}

export function openingSuitcase(p, d, t, x, y) {
  const k = ease(t,1,1.8) - ease(t,4.9,5.6)
  p.local(x,y,1,.11 * sin(t * 1.6),() => {
    prop(p,'case',t,d.item,0,0,1)
    p.round('#672d42',-93,-52,186,59,7,dark,4)
    p.local(0,-30 - k * 7,1,0,() => {
      for (const side of [-1,1]) {
        p.oval(mint,side * 31,1,23,24,dark,5)
        p.oval(dark,side * 31 + 7 * sin(t * 6),2,9,14)
        p.oval(cream,side * 31 + 4,0,4)
      }
    })
    p.local(0,-55 * k,1,0,() => {
      p.round(null,-42,-88,84,45,8,dark,14)
      p.round('#da8441',-99,-66,198,62,9,dark,6)
      for (const side of [-1,1]) p.round(yellow,side * 54 - 10,-24,21,35,5,dark,4)
    })
  })
}

export function heckler(p, d, t, u) {
  const f = ease(u,.25,.51)
  const y = 461 - 216 * f
  prop(p,'ghost',t,d.item,441,y,.85,.21 * sin(t * 4))
  for (let i = 0; i < 7; i++) p.round('#7b2549',i * 113 - 81,301,126,94,24,dark,7)
  if (f > .57) {
    p.local(440,113,.83 * f,.08 * sin(t * 4),() => {
      p.round(cream,-107,-43,214,86,16,dark,6)
      p.poly(cream,[-16,34,15,69,26,34])
      p.text('COUGH.',0,-2,45,dark,184,MONO)
    })
  }
}

export const counterShots = {
  9: dryers, 10: roofs, 12: emptyTheater, 13: brass, 15: storm, 16: flood, 18: railway,
  20: changingRoom, 21: stairwell, 22: rink, 23: movingDay, 26: rink, 29: nightBus, 31: wetBill,
}
