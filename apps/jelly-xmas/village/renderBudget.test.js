import test from 'node:test'
import assert from 'node:assert/strict'
import {frameBudget,reflectionDue,districts,poseDue,poseRate} from './renderBudget.js'

test('resolution ignores pauses, stays bounded and recovers slowly',()=>{
 const sample=frameBudget()
 const run=(fps,n)=>{let result;while(n-->0)result=sample(1/fps);return result}
 assert.equal(sample(7),1)
 assert.equal(run(23,200),.68)
 assert.equal(run(60,220),.68)
 assert.equal(run(60,500),1)
})
test('reflectors throttle movement and reuse still views',()=>{
 assert.equal(reflectionDue(true,false,.1),false)
 assert.equal(reflectionDue(true,true,.1),true)
 assert.equal(reflectionDue(true,false,.2),true)
 assert.equal(reflectionDue(false,false,5),false)
 assert.equal(reflectionDue(false,true,.1),true)
})
test('districts keep each static piece once',()=>{
 const items=[-1,1,2].map(x=>({attributes:{position:{count:4500,getX:()=>x,getZ:()=>0}}}))
 const tiles=[...districts(items,10)]
 assert.equal(tiles.length,2)
 assert.deepEqual(tiles.flat(),items)
 assert.equal([...districts(items.slice(0,2),10)].length,1)
})

test('distant poses share the frame budget and refresh immediately on return',()=>{
  for(const moving of [true,false]){
    const entry={phase:.171}
    const rate=poseRate({moving},.05)
    let samples=0
    for(let i=0;i<60;i++)if(poseDue(entry,i/60,rate))samples++
    assert.equal(samples,moving?30:20)
    entry.rate=null
    assert.ok(poseDue(entry,59/60,rate))
    for(const key of ['social','pet','ensemble'])
      assert.ok(poseDue(entry,59/60,poseRate({[key]:{}},.05)))
    assert.equal(poseRate({},.2),0)
  }
})

test('only tiny background poses use the lowest sampling rate',()=>{
  assert.equal(poseRate({},.04),12)
  assert.equal(poseRate({moving:true},.04),20)
  for(const key of ['pet','social','ensemble','craft'])assert.equal(poseRate({[key]:{}},.04),0)
  assert.equal(poseRate({},.045),20)
})
