import test from 'node:test'
import assert from 'node:assert/strict'
import {session} from './session.mjs'
import {Phase as P,Hand as H,Spot as Z,Status as S} from '../../content/contract.js'

test('a customer request, two scans, popcorn, reload, repair, rewind and file',async t=>{
  const {page,click,visit,ready,state}=await session(t)
  await visit()
  const before=await state()
  assert.equal(before.cash,9200)
  await click('Ask a question')
  await click('What color was it?')
  assert.ok((await state()).hints)
  await click('Choose a title')
  await click('My Dad Is a Robot')
  await click('Scan case')
  await click('Join & scan card')
  await click(/^Add /)
  await click(/^Charge /)
  const paid=await state()
  assert.equal(paid.phase,P.RECEIPT)
  assert.ok(paid.last_extra>0)
  assert.equal(paid.cash,before.cash+paid.last_total)
  await page.reload()
  await ready()
  assert.equal((await state()).last_total,paid.last_total)
  await click('Next customer')
  const id=(await state()).return_id
  assert.equal(id,0)
  await click('Open case')
  await click('Take out tape')
  assert.equal((await state()).hand,H.OUTSIDE)
  await click('Inspect tape')
  for(let i=0;i<2;i++){
    if(await page.getByRole('button',{name:/Free jammed|Splice/}).count())await click(/Free jammed|Splice/)
  }
  await click('Load rewinder')
  await click('Rewind')
  assert.ok((await state()).motor)
  await page.waitForFunction(()=>!shift.s.a.motor)
  assert.equal(await page.evaluate(()=>shift.s.stock[0].position),0)
  await click('Eject tape')
  await click('Pack tape')
  await click('Close case')
  await click('File on shelf')
  await click(/^Adventure • J/)
  assert.equal((await state()).phase,P.REQUEST)
  assert.equal(await page.evaluate(()=>shift.s.stock[0].status),S.SHELF)
  assert.ok(await page.evaluate(()=>shift.mix.loaded.size>2))
})

test('a Blood XR pointer grabs the box and carries it across the physical scanner',async t=>{
  const {page,frames,visit,state}=await session(t)
  await visit()
  const point=async(x,y,spot)=>{
    await page.mouse.move(x,y)
    await frames()
    assert.equal(await page.evaluate(()=>shift.host.signal[0]),spot)
  }
  await point(640,450,Z.CASE)
  await page.mouse.down()
  await frames()
  assert.equal((await state()).selected,4)
  assert.equal(await page.evaluate(()=>shift.host.signal[7]),1)
  await point(891,521,Z.SCANNER)
  await page.mouse.up()
  await frames()
  assert.equal((await state()).phase,P.APPROVED)
  await page.keyboard.press('KeyE')
  assert.equal((await state()).card,1)
  await point(1088,318,Z.PC)
  await page.mouse.down()
  await frames()
  await page.mouse.up()
  await page.waitForSelector('#sheet')
  assert.equal(await page.evaluate(()=>shift.panel?.id),'manager')
  await page.keyboard.press('Escape')
  await page.keyboard.press('KeyT')
  await page.waitForSelector('#sheet')
  assert.equal(await page.evaluate(()=>shift.panel?.id),'travel')
})

test('touch can serve a customer on a small phone without horizontal scrolling',async t=>{
  const {page,visit,state}=await session(t,{page:{viewport:{width:375,height:812},hasTouch:true,isMobile:true,deviceScaleFactor:1}})
  await visit()
  for(const name of ['My Dad Is a Robot','Scan case','Join & scan card',/^Charge /]){
    const b=page.getByRole('button',{name,exact:typeof name==='string'}).first()
    const bounds=await b.boundingBox()
    assert.ok(bounds&&bounds.y>=0&&bounds.y+bounds.height<=813&&bounds.x>=-1&&bounds.x+bounds.width<=376,name)
    await b.tap()
  }
  assert.equal((await state()).phase,P.RECEIPT)
  await page.locator('#menu').tap()
  await page.locator('#dismiss').tap()
  assert.equal(await page.evaluate(()=>document.body.scrollWidth),375)
})

test('guided store tour reaches every stop without writing a game save',async t=>{
  const {page,click,visit,frames}=await session(t)
  await visit('tour=1')
  const seen=new Set()
  for(let i=0;i<9;i++){
    seen.add(await page.locator('#speaker').innerText())
    await click('Next stop')
    await frames(2)
  }
  assert.equal(seen.size,9)
  assert.equal(await page.evaluate(()=>Object.keys(localStorage).some(k=>k.includes(':save:'))),false)
})
