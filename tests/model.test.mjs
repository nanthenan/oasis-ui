import test from 'node:test'
import assert from 'node:assert/strict'
import {toggle,current,clock,remaining} from '../src/model.mjs'
const items=[{id:0,done:false},{id:1,done:false}]
test('selection and automatic next step',()=>{
 assert.equal(current(items,1).id,1)
 const next=toggle(items,0)
 assert.equal(current(next,0).id,1)
 assert.equal(current(toggle(next,1)),undefined)
 assert.equal(items[0].done,false)
})
test('wall clock catches up after background throttling',()=>{
 assert.equal(clock(remaining(1500000,0)),'25:00')
 assert.equal(clock(remaining(1500000,1499999)),'00:01')
 assert.equal(clock(remaining(1500000,1600000)),'00:00')
})
