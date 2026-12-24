import {catalog,genres} from '../content/catalog.mjs'
import {element as el} from './icons.js'

export const staff=[0,1,2,3,4,5,6,7,11,33,27,9,25,19,44,38,69,95]
const clerks=['Lou','Kit','Jo','Penny','Nell','Al']
const pageSize=12
const dates=new Intl.DateTimeFormat('en-US',{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'})
const lists = catalog.map(item=>[item.title,item.genre,item.description,item.staff,...item.cast].join(' ').toLowerCase())
export function results(query='',kind='',genre='',order=''){
  const terms=query.trim().toLowerCase().split(/\s+/)
  const filtered=catalog.filter(m=> (!kind||kind===m.kind) && (!genre||genre===m.genre) && (order!=='rare'||m.rare) &&
    terms.every(word=>lists[m.id].includes(word)))
  if(order==='title')filtered.sort((a,b)=>a.title.localeCompare(b.title,'en-US'))
  if(order==='year'||order==='popularity')filtered.sort((a,b)=>b[order]-a[order])
  return filtered
}
function sleeve(m,caption,open){
  const root=el('button','case'),card=el('span','case-inner'),image=el('img')
  image.alt=caption?'':m.title
  image.src='covers/'+m.id+'.webp'
  image.loading='lazy'
  card.append(image)
  root.append(card)
  root.setAttribute('aria-label',m.title)
  if(caption)root.append(el('span','caption',m.title))
  root.title=m.title
  root.onclick=()=>open(m.id)
  return root
}
export function shelves(id,play,fx){
  const strip=id('titles'),library=id('library'),detail=id('detail')
  const picks=staff.map(i=>catalog[i])
  let page=0,inventory=catalog,active=0,lineup=picks
  function show(n,list=lineup){
    const item=catalog[n]
    active=n;lineup=list
    id('flip').classList.remove('flipped')
    id('flip').setAttribute('aria-pressed','false')
    id('cover').src='covers/'+n+'.webp'
    id('cover').alt=item.title+' illustrated cover'
    id('spine').textContent=item.title
    id('reverse').textContent=item.hint
    id('stock-id').textContent='BK/R  •  '+String(n+1).padStart(4,'0')+' / '+catalog.length
    id('sleeve').textContent=(item.kind==='movie'?'VHS':'Video game')+' • '+item.genre+(item.rare?' • Rare edition':'')
    id('film').textContent=item.title
    id('facts').textContent=[dates.format(new Date(item.released)),item.rating,item.length+(item.kind==='movie'?' min':' levels'),item.popularity+'% popular'].join('  ·  ')
    id('synopsis').textContent=item.description
    id('billing').textContent=(item.kind==='movie'?'Starring ':'Featuring ')+item.cast.join(', ')
    id('handwriting').textContent=item.staff
    id('clerk').textContent='— '+clerks[n%clerks.length]+', staff pick'
    if(!detail.open)detail.showModal()
    detail.scrollTop=0
    fx('pickup')
  }
  strip.append(...picks.map(m=>sleeve(m,false,n=>show(n,picks))))
  const scroll=dir=>{
    const width=strip.children[1].offsetLeft-strip.children[0].offsetLeft
    const step=Math.max(1,Math.floor(strip.clientWidth/width+.12))
    const edge=strip.scrollWidth-strip.clientWidth
    const left=dir===1&&strip.scrollLeft>=edge-6?0:dir===-1&&strip.scrollLeft<5?edge:strip.scrollLeft+dir*width*step
    strip.scrollTo({left,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
    fx('shelve')
  }
  id('prev-pick').onclick=()=>scroll(-1)
  id('next-pick').onclick=()=>scroll(1)
  const adjacent=dir=>show(lineup[(lineup.findIndex(t=>t.id===active)+dir+lineup.length)%lineup.length].id)
  id('previous-film').onclick=()=>adjacent(-1)
  id('next-film').onclick=()=>adjacent(1)
  id('flip').onclick=()=>{
    const turned=id('flip').classList.toggle('flipped')
    id('flip').setAttribute('aria-pressed',String(turned))
    fx('click')
  }
  id('preview').onclick=()=>play(active)
  for(const genre of genres)id('genre').add(new Option(genre,genre))
  function draw(){
    const last=Math.max(1,Math.ceil(inventory.length/pageSize))
    page=(page+last)%last
    const slice=inventory.slice(page*pageSize,(page+1)*pageSize)
    id('collection').replaceChildren(...slice.map(m=>sleeve(m,true,n=>show(n,inventory))))
    if(!slice.length)id('collection').append(el('p','empty','No matches. Try another title or genre.'))
    id('hits').textContent=inventory.length+(inventory.length===1?' title':' titles')
    id('sheet-number').textContent='Page '+(page+1)+' of '+last
    id('prev-page').disabled=id('next-page').disabled=last===1
    library.scrollTop=0
  }
  function filter(){
    inventory=results(id('search').value,id('kind').value,id('genre').value,id('sort').value)
    page=0
    draw()
  }
  id('search-form').onsubmit=e=>e.preventDefault()
  id('search-form').oninput=filter
  for(const btn of document.querySelectorAll('[data-library]'))btn.onclick=()=>{
    filter()
    library.showModal()
    if(matchMedia('(pointer:fine)').matches)id('search').focus()
    fx('key')
  }
  id('prev-page').onclick=()=>{page--;draw();fx('button')}
  id('next-page').onclick=()=>{page++;draw();fx('button')}
  detail.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();adjacent(e.key==='ArrowRight'?1:-1)}}
  library.onkeydown=e=>{if(e.target.tagName!=='BUTTON')return;if(e.key==='ArrowLeft')id('prev-page').click();if(e.key==='ArrowRight')id('next-page').click()}
}
