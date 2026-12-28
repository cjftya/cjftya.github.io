import test from 'node:test'
import assert from 'node:assert/strict'
import {dragon} from './roster/ddddragon/index.js'

test('patrol loops and keeps all pose channels finite',()=>{
 const state={touched:-100,reaction:0}, p={}
 for(let i=0;i<=1080;i++){
  dragon.behavior(i/60,state,p)
  assert.ok(Object.values(p).every(Number.isFinite))
  assert.ok(Math.abs(p.offset)<=.36 && p.blink>0 && p.smile>0)
 }
 const start={}
 dragon.behavior(0,state,start)
 assert.equal(start.offset,p.offset)
})
test('a touch affects only the selected actor, then blends out',()=>{
 const a={},b={}
 for(const [reaction,channel] of ['wave','raise'].entries()){
  dragon.behavior(5,{touched:4,reaction},a)
  dragon.behavior(5,{touched:-10,reaction},b)
  assert.ok(a[channel]>b[channel])
  dragon.behavior(5,{touched:2,reaction},a)
  assert.deepEqual(a,b)
 }
})

test('each dragon gesture has its own pose and settles back into patrol',()=>{
  for(const [reaction,channel] of ['wave','claw','laugh','surprise'].entries()){
    const p={},neutral={}
    dragon.behavior(7.6,{touched:7,reaction},p)
    assert.ok(p[channel]>.9)
    dragon.behavior(10,{touched:7,reaction},p)
    dragon.behavior(10,{touched:-100,reaction},neutral)
    assert.deepEqual(p,neutral)
  }
})
