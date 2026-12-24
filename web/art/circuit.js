import {dots,TAU} from './ink.js'
import {billing,city,stars} from './press.js'

const ink = '#190924'
const black = '#080e26'
const wine = '#702055'
const rose = '#fa197f'
const pink = '#ff69a8'
const skin = '#ffb4b0'
const white = '#fff2dc'
const ice = '#57fdfb'

function portrait(a) {
  const {shape, poly, line, oval, grad, circle, curve, clip, group, flare, glow, between} = a
  // Strands in orbit around the backlit profile.
  shape(ink,'M-23 132 C48 195 50 62 134 43 Q210 3 252 74 L242 66 258 94 251 128 173 183 153 236 -30 268Z')
  shape(ink,'M-5 90 C70 126 68 -10 190 29 Q118 20 77 118 L-5 196Z')
  shape(wine,'M-20 103 Q27 158 102 58 C63 103 78 179 -20 159Z')
  for (let i=0;i<16;i++) {
    const y = between(75,199)
    const q = between(32,179)
    curve(i%2 ? wine : ink,between(.5,3.2),'M-10 '+y+' Q32 '+q+' 99 73')
  }
  // Neck and warm side lighting on the jaw.
  shape(skin,'M133 182 201 198 186 249 174 285 69 261 105 194Z')
  shape(wine,'M125 180 208 200 197 223 179 240 176 232 141 213 105 241 90 216Z')
  const face = 'M136 95 Q171 37 220 62 L242 78 Q256 96 257 114 L251 129 274 150 271 155 258 161 257 173 252 179 255 184 249 189 248 201 Q246 214 229 216 L204 215 171 200 146 182 134 162Z'
  shape(grad(156,172,260,130,rose,pink,skin),face,ink,3)
  clip(face, () => {
    shape(white,'M238 76 260 94 255 133 281 152 270 160 258 157 250 158 257 149 241 128Z')
    shape(white,'M261 163 247 169 254 175 268 174Z')
    shape(white,'M264 181 242 192 245 194 229 204 208 205 236 216 260 209Z')
    shape(rose,'M149 88 227 79 186 96 206 91 186 117 226 96 197 122 213 132 175 168 197 184 169 180 154 192 114 156Z')
    dots(a, '#a7186c77',153,147,80,66,3.1,1.05)
    poly(wine,204,148,224,149,193,161,184,165)
    poly(wine,234,159,244,156,251,160,257,159,248,162)
    shape(ink,'M223 181 245 172 250 173 260 169 257 178 246 177Z')
    shape(rose,'M236 180 250 179 254 183 245 185Z')
    line(white,1.3,243,182,248,181)
    curve(wine,1.6,'M196 202 205 208 222 212 M248 195 244 197')
  })
  // Eye underneath a cyan optical display.
  shape(ink,'M191 105 211 94 240 102 246 107 215 101Z')
  shape(white,'M200 128 224 114 238 114 231 130 211 132Z')
  oval(ink,227,121,5.5,9,.16)
  circle(white,230,118,2.4)
  shape(ink,'M190 121 208 118 199 114 222 112 232 108 242 109 235 115 219 118 202 129Z')
  curve(wine,1.2,'M221 132 231 130 236 126')
  const visor = 'M143 118 258 96 281 94 277 114 262 132 226 144 197 140 153 152Z'
  shape(grad(203,98,211,144,'#94fffdb0','#57fdfb37','#008eb577'),visor,ink,1.7)
  curve(ice,2,'M146 119 247 99 277 96 M195 140 226 144 263 132')
  clip(visor,() => {
    poly('#eeffff7b',212,90,231,89,199,159,180,153)
    poly('#eeffff8a',276,91,289,96,260,143,246,141)
    line(ice,1.6,153,136,178,130,184,122,190,131,195,108,201,127,206,123)
    for (let i=0;i<11;i++) {
      line(ice,1,254+i*2,109,254+i*2,112+(i%3)*2)
    }
  })
  glow(266,102,24,'#4efaf992')
  flare(white,266,102,9,-.17,2.5)
  // Shaved temple, swept fringe and light trails.
  shape(ink,'M68 148 59 104 122 42 Q189 0 232 48 L218 47 Q247 55 254 85 L231 65 Q213 74 176 130 L180 96 151 172 117 213 68 232 83 192 28 223Z')
  shape(wine,'M56 143 83 75 145 41 194 34 171 37 165 42 205 40 165 56 99 99Z')
  shape(rose,'M78 88 119 55 159 41 125 57 176 44 144 55 108 72Z')
  shape(rose,'M210 38 Q251 47 256 85 Q244 54 210 48 L190 66Z')
  shape(pink,'M208 50 244 58 218 49 198 60Z')
  shape(ink,'M263 81 Q242 51 215 62 Q180 111 140 117 Q190 108 215 83 L198 114 Q235 54 274 95Z')
  curve(wine,1.8,'M187 67 Q224 26 267 74 M202 43 164 80 129 90 M193 51 162 65 129 70')
  curve(skin,1.2,'M180 26 Q253 27 273 92 M3 98 Q36 99 81 57 M123 58 97 74')
  curve(ice,1.5,'M-8 144 Q47 162 93 95 M-12 170 37 165 117 95')
  // Split ceramic implant and trailing leads.
  group(136,152,-.4,() => {
    oval(black,0,0,34,42,0,rose,2.4)
    oval(wine,0,0,24,33,0,ink,3)
    oval(ink,1,0,17,26,0,ice,1.3)
    oval(rose,1,0,12,20)
    oval(black,1,0,10,17)
    for (let i=0;i<3;i++) line(ice,1.5,-3,10-i*6,5,3-i*6)
    poly(black,-35,-9,-26,-25,1,-31,2,-25,-13,-22,-21,-13,-23,5,-40,17)
    line(ice,1.6,-35,8,-28,-12,-21,-21)
  })
  for (let i=0;i<5;i++) {
    const y = 160+i*5
    curve(i % 2 ? rose : ink,3,'M121 '+y+' C76 162 43 226 -5 '+(182+i*12))
  }
  shape(black,'M-27 263 60 210 116 188 168 222 196 217 221 243 231 274 269 304 -34 340Z')
  shape(wine,'M14 244 64 210 116 194 131 212 175 234 155 260 140 258 153 241 133 229 72 227Z')
  shape(rose,'M152 259 182 226 194 224 213 245 193 242 182 253Z')
  poly(wine,187,253,204,261,217,256,221,275,243,302,167,287)
  curve(ice,2.8,'M-8 272 38 267 75 236 132 241 154 269 198 270 223 290')
  curve(rose,1.5,'M-5 267 36 260 73 230 134 235 166 263 M111 197 157 227')
  for (let i=0;i<6;i++) line(rose,2,53+i*7,214-i*2,59+i*7,217-i*2)
}

export function courier(a, inkColor = black, hot = rose, accent = ice, headlight = white) {
  const {circle,line,group,poly,shape,curve,oval,flare,glow} = a
  for (const [x,y,r] of [[-67,0,36],[67,0,39]]) {
    circle(inkColor,x,y,r+3)
    circle(null,x,y,r,accent,2.4)
    circle(null,x,y,r-5,hot,2)
    circle(null,x,y,r-15,hot,1.6)
    for (let i=0;i<8;i++) group(x,y,TAU*i/8,() => {
      poly(hot,0,0,5,0,21,28,16,30)
    })
    circle(inkColor,x,y,12,hot,2)
  }
  line(inkColor,10,-24,-46,17,-38,9,-11,21,-10)
  line(hot,2,-24,-50,21,-41,13,-15,21,-13)
  line(accent,4,-67,0,-26,-44,-5,2,-67,0)
  line(headlight,4,-29,-41,46,-48,67,0)
  line(accent,6,-5,2,47,-48)
  line(hot,5,40,-56,62,-56,67,-44)
  line(inkColor,5,-42,-47,-18,-47)
  circle(inkColor,-5,2,12,hot,3)
  // A courier, with oversized satchel, dropping low over the bars.
  shape(inkColor,'M-36 -46 Q-49 -50 -33 -65 L1 -82 30 -83 37 -72 22 -61 -10 -50 -1 -41 9 -27 -13 9 -1 14 -6 19 -28 19 -36 10 -14 -23Z',hot,2)
  line(accent,1.8,-38,-57,1,-82,30,-83)
  poly(hot,-34,-52,-17,-64,16,-78,28,-78,4,-70,-21,-54)
  line(hot,3,-17,-47,-1,-26,-21,10,-8,16)
  poly(inkColor,-52,-69,-16,-90,-6,-83,-21,-64,-46,-53)
  line(accent,2,-47,-56,-52,-69,-16,-90,-6,-83)
  line(hot,2,-49,-65,-20,-82,-8,-82)
  oval(inkColor,43,-85,15,13,.21,accent,1.7)
  shape(inkColor,'M40 -94 Q19 -111 4 -92 Q-17 -82 -33 -101 Q-25 -76 13 -85 L31 -88Z')
  curve(hot,1.6,'M37 -94 Q18 -107 2 -91 Q-16 -84 -31 -99')
  line(headlight,2,42,-84,57,-82)
  line(inkColor,9,25,-73,37,-55,56,-56)
  line(accent,2.4,25,-75,39,-58,58,-58)
  glow(65,-48,23,accent)
  flare(headlight,65,-48,8,0,3)
}

export function bloodCircuit(a) {
  const {rect,vertical,glow,circle,group,line,word,poly,between,flare} = a
  rect(vertical(0,540,'#ee0878',pink,rose,'#920955',ink),0,0,360,540)
  glow(256,125,133,skin)
  circle('#ffcfb7',247,120,98)
  stars(a,white,34,0,280)
  for (let i=0;i<11;i++) rect('#fe6ea69c',143,153+i*6,220,i*.33)
  city(a,299,141,wine,pink,21)
  city(a,303,116,ink,rose,14)
  line(ice,1.2,315,206,315,167,311,167,311,207)
  portrait(a)
  for (let i=0;i<58;i++) {
    const x=between(-100,358)
    const y=between(282,396)
    const u=between(17,139)
    line(i%3 ? '#ff78bb99' : ice,between(.4,1.7),x,y,u+x,y-u*.09)
  }
  poly(ink,-30,405,370,339,376,561,-30,561)
  group(198,341,-.135,() => courier(a),1.09)
  line(ice,1.3,-8,391,96,375,104,379,217,363,225,366,368,346)
  rect(vertical(365,456,'#19092400','#ae125e',ink),0,365,360,175)
  group(180,435,-.09,() => {
    const opts = {slant:.38,depth:[ink,0,5,3],edges:[[ink,6],[pink,1.6]]}
    word('BLOOD',-28,-49,249,49,white,opts)
    word('CIRCUIT',3,6,302,51,vertical(6,59,'#ffb9d4',pink,rose),opts)
    for (let j=0;j<2;j++) line(ink,1.1,-152,27+j*4,159,27+j*4)
    line(ice,2,104,-17,121,-17,126,-27,130,-13,137,-44,139,-3,144,-17,166,-17)
    flare(white,137,-44,7)
  })
  billing(a,'#ffc1da',ice)
}
