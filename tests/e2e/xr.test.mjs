import assert from 'node:assert/strict'
import test from 'node:test'
import { session } from './session.mjs'
import { enter,press } from './headset.mjs'
import { Phase as P,Hand as H } from '../../content/contract.js'
import { IN_VIEW_COUNT } from '../../vendor/blood-xr/host/abi.js'

for(const model of ['metaQuest3','android']){
  test('WebXR • '+model+' • immersive checkout, return and exit with the same save',async t=>{
    const ctx=await session(t,{page:{viewport:{width:960,height:640},deviceScaleFactor:.5}})
    const {page,frames,state}=ctx
    await enter(ctx,model)
    const [views,hz]=await page.evaluate(i=>[shift.host.x.input[i],shift.host.xr.session.frameRate],IN_VIEW_COUNT)
    assert.equal(views,2)
    if(model==='metaQuest3')assert.equal(hz,90)
    else assert.equal(hz,undefined)
    assert.ok(Math.abs(await page.evaluate(()=>shift.host.signal[13])-1.57)<.01)
    assert.ok(Math.abs(await page.evaluate(()=>shift.host.seatLift)-(model==='android'?.4:0))<.01)
    await press(ctx,'My Dad Is a Robot')
    assert.equal((await state()).selected,4)
    await press(ctx,'Scan case')
    await press(ctx,'Join & scan card')
    await press(ctx,/^Charge /)
    const bill=await state()
    assert.equal(bill.phase,P.RECEIPT)
    assert.equal(bill.last_total,299)
    await press(ctx,'Next customer')
    await press(ctx,'Open case')
    await press(ctx,'Take out tape')
    assert.equal((await state()).hand,H.OUTSIDE)
    await page.evaluate(()=>shift.host.exit())
    await page.waitForFunction(()=>!shift.host.xr)
    await frames()
    assert.equal((await state()).cash,bill.cash)
    assert.ok(await page.getByRole('button',{name:'Inspect tape'}).isVisible())
    assert.equal(await page.evaluate(()=>shift.host.canvas.getContext('webgl2').getError()),0)
  })
}
