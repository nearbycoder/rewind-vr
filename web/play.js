import * as library from '../content/catalog.mjs'
import { byId } from '../content/campaigns.js'
import { Host } from './engine/host.js'
import { Runtime } from './game/runtime.js'
import { UI } from './game/ui.js'

const query=new URLSearchParams(location.search)
const canvas=document.querySelector('#scene')
const tour=query.has('tour')
const campaign=byId(tour?'sandbox':query.get('mode'))
const year=query.get('year')==='1988'?1988:undefined
const ui=new UI()
const g=new Runtime(ui,{tour,year,stats:query.has('stats')})
const host=new Host(canvas,g)

async function boot(){
  const bar=document.querySelector('#bar')
  const note=document.querySelector('#note')
  const p=amount=>{
    bar.style.width=(amount*84+10)+'%'
    note.textContent=amount<.5?'Stocking shelves…':amount<1?'Tuning in the televisions…':'Warming up the VCR…'
  }
  const fonts=['400 28px VT323','700 22px "Space Mono"','900 34px "Barlow Condensed"','400 19px "Press Start 2P"','600 24px Barlow']
  await Promise.all(fonts.map(f=>document.fonts.load(f)))
  await host.load(library,campaign,{year},p)
  bar.style.width='100%'
  // The shop fades up from the loading screen.
  const cover=document.querySelector('#loading')
  cover.classList.add('done')
  setTimeout(()=>{cover.hidden=true},700)
  document.querySelector('#hud').hidden=false
  if(!g.panel)canvas.focus({preventScroll:true})
  document.documentElement.dataset.ready='true'
  document.title=(tour?'Store tour':campaign.name)+' · Be Kind, Rewind'
  if(query.has('inspect')&&['localhost','127.0.0.1'].includes(location.hostname))window.shift=g
}
boot().catch(error=>{console.error(error);ui.error(error)})
