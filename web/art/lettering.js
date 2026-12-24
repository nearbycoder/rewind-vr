import {billing} from './press.js'
import {dots, randomStream} from './ink.js'

// Shadow, core, bright and pale inks are tied to the clue. Only the small
// complementary spot color and the paper white vary between print runs.
const swatches = {
  Blue:   ['#0a102e','#102769','#154fc4','#298ffa','#7de5ff','#ddf6ff','#ffb54e','#ff5984'],
  Red:    ['#230e1b','#6d101b','#cb1221','#fc3028','#ff8368','#ffeed0','#ffd64f','#77eeec'],
  Gold:   ['#25142a','#74541c','#cf930d','#ffcf24','#fff186','#fff8cf','#e7332b','#23bca9'],
  Green:  ['#08222b','#064739','#078451','#2cc775','#a1ec8c','#f6ffe0','#ffcb52','#ff7a57'],
  Purple: ['#160e32','#381558','#6b29aa','#9e54ed','#d791ff','#ffe8f6','#ff6487','#71f9f6'],
  Black:  ['#06070c','#121522','#303143','#615967','#b3a7a8','#fff0dc','#ff4e32','#efb83f'],
  Pink:   ['#280e2a','#7b1749','#ca146a','#ff4990','#ff9db2','#fff3de','#4ef6e7','#ffc937'],
  Orange: ['#25131a','#843410','#df5f0a','#ff7c0f','#ffba65','#fff6d9','#72ebdd','#ffee57'],
}

export function inks(item) {
  const roll = randomStream(item.id * 87 + item.title.length * 193)
  const [ink,dark,mid,base,lit,paper,one,two] = swatches[item.color] || swatches.Blue
  const black = item.color === 'Black'
  const gold = item.color === 'Gold'
  const spot = roll() < .5 ? one : two
  return {ink,dark,mid,base,lit,paper,spot,black,gold}
}

const fontsByGenre = {
  Action: ['turbo','stunt','pulp','marquee'],
  Comedy: ['marquee','jive','cabaret','punch'],
  Horror: ['blade','dread','haunt'],
  Family: ['bubble','storybook','jive'],
  'Sci-Fi': ['signal','foil','turbo','orbit'],
  Drama: ['romance','book','portrait'],
  Mystery: ['dread','book','haunt','noir'],
  Documentary: ['archive','portrait','book'],
  Adventure: ['pulp','stunt','expedition'],
  Sports: ['varsity','stunt','turbo'],
  Arcade: ['bubble','punch','foil'],
  Strategy: ['expedition','signal','storybook','varsity'],
}

function span(text) {
  let length = 0
  for (const ch of text) length += ' -,.:!\'I'.includes(ch) ? .49 : 'WMQO'.includes(ch) ? 1.21 : 1
  return length
}

// Evaluate all two- or three-line breaks. Short articles are fine above a
// headline. Single orphan conjunctions and extremely wide last lines are not.
export function wrapTitle(title) {
  const words = title.trim().toUpperCase().split(/\s+/)
  const size = span(words.join(' '))
  if (words.length <= 1 || size < 9.3) return [words.join(' ')]
  const count = size > 19 && words.length >= 3 && !/^'\d+$/.test(words.at(-1)) ? 3 : 2
  let best = Infinity
  let result
  function visit(lines, start) {
    if (lines.length === count - 1) {
      const option = [...lines,words.slice(start).join(' ')]
      let score = 0
      for (let i = 0; i < count; i++) {
        const width = span(option[i])
        score += (width - size / count) ** 2
        if (i > 0 && width < 3.1) score += 18
        if (/^'\d+$/.test(option[i])) score += 120
        if (/\s(THE|AN|A|IN|TO|FOR|OF|AT|MY|AUNT|AND)$/.test(option[i])) score += 8
        if (/[,:]$/.test(option[i])) score -= 6
      }
      if (score < best) {
        result = option
        best = score
      }
      return
    }
    for (let j = start + 1; j <= words.length - (count - lines.length - 1); j++) {
      visit([...lines,words.slice(start,j).join(' ')],j)
    }
  }
  visit([],0)
  return result
}

export function typography(item, override, side) {
  // The same item keeps its art direction while scene drawing evolves.
  const roll = randomStream(item.id * 1799 + item.title.length * 113)
  const options = fontsByGenre[item.genre] || fontsByGenre.Adventure
  const style = override || options[Math.floor(roll()*options.length)]
  const top = side ? side === 'top' : roll() < .52
  const tilted = ['turbo','stunt','pulp','jive','bubble','punch','varsity','marquee'].includes(style)
  const angle = tilted ? -.029 - roll()*.053 : 0
  const flags = ['bubble','turbo','marquee','jive','portrait','archive','punch','storybook','expedition','cabaret']
  const bright = item.color !== 'Black' && flags.includes(style)
  return {top, style, bright, angle}
}

function titleLine(a,p,style,text,x,y,w,h,first,last,index) {
  const {word,vertical,rect,line,flare,poly,group} = a
  const {ink,dark,mid,lit,paper,spot} = p
  const hot = p.gold || p.black ? paper : lit
  const shine = vertical(y,y+h,paper,[.42,lit],[.485,paper],[.51,mid],[.73,lit],paper)
  const wide = w / text.length
  const track = Math.min(2.6,wide*.08)
  const print = (fill,opts) => word(text,x,y,w,h,fill,opts)
  const small = /^(A|AN|THE|OF|FOR|IN THE|AT THE)$/.test(text)
  if (small) {
    print(paper,{font:'bold',track:2,edges:[[ink,4]]})
    for (const side of [1,-1]) line(paper,1.25,x+side*(w*.5+10),y+h*.5,x+side*116,y+h*.5)
    return
  }
  switch (style) {
    case 'blade':
      print(vertical(y,y+h,paper,lit,spot),{font:'serif',slant:.085,depth:[dark,1,4,2],edges:[[ink,3]]})
      for (let i=0;i<8;i++) {
        const cut=x-w*.46+((i*43)%97)*w*.0095
        poly(ink,cut,y+h*.8,cut+3,y+h*.28,cut+1,y+h*.84)
      }
      break
    case 'dread':
      print(vertical(y,y+h,paper,hot),{font:'condensed',track,edges:[[ink,3]],depth:[mid,1,3,2]})
      break
    case 'haunt':
      print(first ? paper : vertical(y,y+h,paper,hot),{font:'serif',track:track*.34,depth:[ink,1,3,2]})
      break
    case 'noir':
      print(last ? paper : hot,{font:'black',track:track*.47,slant:.05,depth:[ink,3,5,2]})
      for (let i=0;i<3;i++) rect(ink+'84',x-w*.5,y+h*.62+i*3,w,1)
      break
    case 'signal':
      print(paper,{font:'mono',track:track*.2,edges:[[ink,3]],depth:[spot,1,2,1]})
      rect(mid+'94',x-w*.5,y+h*.36,w,1.1)
      break
    case 'orbit':
      print(first ? hot : paper,{font:'bold',track:track*.91,slant:.08,edges:[[ink,2.6]]})
      line(spot,1,x-w*.5,y+h+4,x+w*.5,y+h+4)
      break
    case 'foil':
      print(shine,{font:'bold',slant:.15,depth:[ink,2,5,3],edges:[[ink,4],[paper,1]]})
      if (last) flare(paper,x+w*.29,y+h,10,0,2)
      break
    case 'turbo':
    case 'stunt':
      print(style==='turbo' ? paper : vertical(y,y+h,paper,hot),{
        slant:.23,edges:[[ink,5]],depth:[dark,1,5,4]})
      if (style==='turbo') rect(mid+'82',x-w*.5,y+h*.7,w,1.3)
      break
    case 'varsity':
      print(first ? paper : hot,{track:track*.77,slant:.09,edges:[[ink,5],[spot,2.9],[ink,1.5]],depth:[ink,1,4,4]})
      break
    case 'bubble':
    case 'jive': {
      const fill = first ? paper : vertical(y,y+h,paper,lit)
      const tilt = (index%2===0 ? 1 : -1)*.02
      group(x,0,tilt,() => word(text,0,y,w,h,fill,{
        track:track*.64,slant:.07,depth:[ink,1,5,5.5],edges:[[ink,5.5]]
      }))
      break
    }
    case 'punch':
      print(last ? hot : paper,{slant:.08,depth:[ink,2,6,6],edges:[[ink,5.5]]})
      break
    case 'cabaret':
      print(p.black ? paper : ink,{font:'bold',track:.45,slant:.04,depth:[lit,2,3,2]})
      break
    case 'storybook':
      print(paper,{font:'serif',track:.1,depth:[dark,1,4,3.3],edges:[[ink,3]]})
      break
    case 'marquee':
      print(p.black ? paper : ink,{track:.63,slant:.06,edges:[[p.black?ink:paper,3]],depth:[dark,2,5,4]})
      break
    case 'archive':
    case 'portrait':
      print(p.black ? paper : ink,{font:style==='archive'?'black':'condensed',track:track*.38})
      break
    case 'book':
    case 'romance':
      print(p.gold && style==='book' ? ink : paper,{font:'serif',track:track*.38,slant:style==='romance' ? .13 : 0,depth:[p.gold && style==='book'?lit:ink,1,2,1]})
      break
    case 'expedition':
      print(paper,{font:'serif',depth:[dark,1,5,4],edges:[[ink,3]]})
      break
    case 'pulp':
      print(hot,{font:'black',slant:.1,depth:[ink,1,5,3],edges:[[ink,4]]})
      break
    default:
      throw new Error(`Unknown type style "${style}" on cover ${a.item.id}`)
  }
}

export function letter(a,p,layout) {
  const {item,rect,group,vertical,star,line,word,flare} = a
  const {top,style,angle,bright} = layout
  const {ink,dark,base,lit,paper,spot} = p
  const rows = wrapTitle(item.title)
  const center = top ? 77 : 421
  const darken = p.black ? ink : dark
  const lightBg = ['portrait','archive','cabaret'].includes(style) && !p.black
  const field = lightBg ? lit : bright || (p.gold && ['book','pulp'].includes(style)) ? base : darken
  // A soft overlap replaces a hard boundary between type and illustration.
  if (top) {
    rect(vertical(80,174,field,[.52,field+'da'],field+'00'),0,0,360,176)
    rect(vertical(447,513,ink+'00',ink),0,447,360,93)
  } else {
    rect(vertical(316,389,field+'00',[.62,field+'d1'],field),0,316,360,224)
    rect(vertical(460,511,ink+'00',ink),0,460,360,80)
  }
  if (bright && !lightBg) {
    a.fade(.13,() => dots(a,dark,0,top?0:380,360,116,5,1.55))
  }
  const gap = ['bubble','punch','varsity','stunt','foil','jive','storybook','haunt','book','romance','expedition','blade'].includes(style) ? 11 : 8
  const available = (rows.length===1 ? 72 : 107) - (rows.length - 1)*gap
  const lengths = rows.map(span)
  const longest = Math.max(...lengths)
  const weights = lengths.map((l,i) => {
    if (l<3.4 && i===0) return .52
    return .85 + (i===rows.length-1 ? .24 : .05) + (longest-l)*.028
  })
  const sum = weights.reduce((m,n)=>m+n,0)
  const serif = ['storybook','haunt','book','romance','expedition','blade'].includes(style)
  group(180,center,angle,() => {
    let y=-(available + (rows.length-1)*gap)*.5
    rows.forEach((text,i) => {
      const h=available*weights[i]/sum
      const w=Math.min(317, lengths[i]*h*(serif ? 1.57 : 1.36),317*(.48+.52*lengths[i]/longest))
      const x = ['turbo','stunt','punch','jive','bubble'].includes(style) ? (i%2 ? 1:-1)*Math.min(16,(316-w)*.24) : 0
      titleLine(a,p,style,text,x,y,w,h,i===0,i===rows.length-1,i)
      y+=h+gap
    })
  })
  if (rows.length===1) {
    for (let s=-1;s<=1;s+=2) line(lightBg ? ink : paper,1,57,center+s*48,303,center+s*48)
  }
  if (item.rare) {
    // The foil stamp sits inside the title area and stays clear of its lines.
    group(321,top?155:335, .16,() => {
      star(ink,0,0,19,15,.85)
      star('#ffe184',0,0,16.5,15,.88)
      a.circle(ink,0,0,12.5)
      star('#ffe184',0,-2,8)
      word('LIMITED',0,5,15,2.8,'#ffe184',{font:'bold'})
      flare(paper,-10,-9,5)
    })
  }
  billing(a,paper,p.black ? spot : base)
}
