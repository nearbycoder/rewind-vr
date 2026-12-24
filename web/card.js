// The name never leaves the canvas page. The stripe is decorative, with no stored member record.
const palettes=[
  ['#ffcf32','#123fbd','#ea3254','#111c47'],
  ['#62f3d7','#3d329f','#f14a91','#101840'],
  ['#ff8b9d','#812667','#ffd152','#221c47'],
  ['#fff3d2','#187369','#ff6b2b','#173143']
]
const serialFor=name=>{
  let n=378597
  for(const letter of name)n=(n*43+letter.codePointAt(0))%900000
  return String(n+100000)
}
export function membershipCard(canvas,value,palette=0){
  const c=canvas.getContext('2d')
  const name=Array.from(value.trim()).slice(0,26).join('').toUpperCase()||'FRIDAY REGULAR'
  const [paper,blue,accent,ink]=palettes[palette%palettes.length]
  const serial=serialFor(name)
  const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
  const paint=(str,x,y,w,font,color,align='left')=>{
    c.font=font;c.fillStyle=color;c.textAlign=align;c.fillText(str,x,y,w)
  }
  c.save()
  c.clearRect(0,0,1080,676)
  c.beginPath();c.roundRect(0,0,1080,676,51);c.clip()
  rect(0,0,1080,676,paper)
  for(let row=-25;row<32;row++)for(let col=0;col<54;col++){
    rect(col*22+row%2*11,340+row*16,4,4,'#552d2715')
  }
  rect(0,0,1080,186,blue)
  rect(0,186,1080,12,ink)
  rect(0,198,1080,19,accent)
  rect(0,217,1080,10,'#fff5dc')
  c.save();c.translate(82,0);c.transform(1,0,-.2,1,0,0)
  for(const x of [4,74]){
    c.fillStyle=paper;c.beginPath();c.moveTo(x,100);c.lineTo(x+72,44);c.lineTo(x+72,156);c.fill()
  }
  paint('BE KIND, REWIND',187,141,765,'900 132px "Barlow Condensed"','#0a164c')
  paint('BE KIND, REWIND',181,134,765,'900 132px "Barlow Condensed"','#fff3d8')
  c.restore()
  paint('LIFETIME MEMBER',57,305,623,'900 61px "Barlow Condensed"',ink)
  paint('EST. 1998',1018,298,355,'700 36px "Space Mono"',ink,'right')
  rect(57,336,961,4,ink)
  rect(55,375,963,109,'#fff9e6')
  paint(name,79,453,910,'400 67px "Permanent Marker"',ink)
  paint('NO. 98-'+serial,54,562,393,'700 40px "Space Mono"',ink)
  paint('GOOD AT ALL LOCATIONS',56,613,462,'700 30px "Space Mono"',ink)
  let x=607
  rect(x-18,518,428,108,'#fff9e6')
  for(let i=0;x<992;i++){
    const k=Number(serial[i%6])
    const w=2+(i*k+7*i+3)%9
    rect(x,531,w,84,ink)
    x+=w+3+(i*7)%6
  }
  const sheen=c.createLinearGradient(120,0,845,676)
  sheen.addColorStop(0,'#ffefd400');sheen.addColorStop(.23,'#fff8ee27');sheen.addColorStop(.36,'#fff8ee00');sheen.addColorStop(1,'#58242f0c')
  rect(0,0,1080,676,sheen)
  c.restore()
}
export function membership(id,download,click){
  const card=id('card'),field=id('member-name')
  let palette=0
  const draw=()=>membershipCard(card,field.value,palette)
  draw()
  field.addEventListener('input',draw)
  id('color').onclick=()=>{palette=(palette+1)%palettes.length;draw();click()}
  const ready=Promise.all(['400 40px "Permanent Marker"','900 42px "Barlow Condensed"','700 38px "Space Mono"'].map(f=>document.fonts.load(f)))
  ready.then(draw)
  id('member').onsubmit=async event=>{
    event.preventDefault()
    click()
    await ready
    draw()
    card.toBlob(blob=>{if(blob)download(blob,'be-kind-rewind-member.png')},'image/png')
  }
}
