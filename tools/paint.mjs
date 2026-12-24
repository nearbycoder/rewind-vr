import { createCanvas, GlobalFonts } from '@napi-rs/canvas'
import { mkdirSync, copyFileSync, writeFileSync } from 'node:fs'

const fonts = [
  ['barlow','Barlow',400,500,600,700,800,900],
  ['barlow-condensed','Barlow Condensed',600,700,800,900],
  ['space-mono','Space Mono',400,700],
  ['press-start-2p','Press Start 2P',400],
  ['permanent-marker','Permanent Marker',400],
  ['archivo-black','Archivo Black',400],
  ['anton','Anton',400],
  ['vt323','VT323',400]
]
export function loadFonts(to) {
  if (to) mkdirSync(to,{recursive:true})
  const rules = []
  for (const [name,family,...weights] of fonts) {
    const directory = 'node_modules/@fontsource/'+name
    if (to) copyFileSync(directory+'/LICENSE',to+'/'+name+'-LICENSE.txt')
    for(const weight of weights){
      const file=name+'-latin-'+weight+'-normal.woff2'
      if (!GlobalFonts.registerFromPath(directory+'/files/'+file,family)) throw Error('Unable to register '+file)
      if(to)copyFileSync(directory+'/files/'+file,to+'/'+file)
      rules.push('@font-face{font-family:"'+family+'";font-weight:'+weight+';font-style:normal;font-display:swap;src:url("./'+file+'") format("woff2")}')
    }
  }
  if (to) writeFileSync(to+'/fonts.css',rules.join('\n')+'\n')
}
export const scene = (w,h) => createCanvas(w,h)
export function save(c,path,quality=91) {
  writeFileSync(path,c.toBuffer(path.endsWith('png')?'image/png':'image/webp',quality))
}
export function random(seed=933) {
  return () => (seed = Math.imul(1664525,seed)+1013904223>>>0)/4294967296
}
export function rect(c,x,y,w,h,color) {
  c.fillStyle=color
  c.fillRect(x,y,w,h)
}
export function rounded(c,x,y,w,h,r,color) {
  c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill()
}
export function line(c,color,w,...xy) {
  c.strokeStyle=color;c.lineWidth=w;c.beginPath()
  c.moveTo(xy[0],xy[1])
  for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1])
  c.stroke()
}
export function poly(c,color,...xy) {
  c.beginPath();c.moveTo(xy[0],xy[1])
  for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1])
  c.closePath();c.fillStyle=color;c.fill()
}
export function ellipse(c,x,y,rx,ry,fill) {
  c.fillStyle=fill;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill()
}
export function grad(c,x,y,x1,y1,...colors) {
  const g=c.createLinearGradient(x,y,x1,y1)
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
  return g
}
export function glow(c,x,y,r,color,strength=1) {
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,color);g.addColorStop(.4,color+'55');g.addColorStop(1,color+'00')
  c.save();c.globalAlpha*=strength;rect(c,x-r,y-r,r*2,r*2,g);c.restore()
}
export function text(c,copy,x,y,size,fill,font='Barlow Condensed',weight=900,max=10000,align='center'){
  c.font=weight+' '+size+'px "'+font+'"'
  c.fillStyle=fill;c.textBaseline='middle';c.textAlign=align;c.fillText(copy,x,y,max)
}
export function sheets(w,h,cols,rows,paint){
  const can=scene(w*cols,h*rows), c=can.getContext('2d')
  for(let i=0;i<cols*rows;i++) {
    c.save();c.translate(i%cols*w,Math.floor(i/cols)*h)
    c.beginPath();c.rect(0,0,w,h);c.clip()
    paint(c,i,w,h)
    c.restore()
  }
  return can
}
