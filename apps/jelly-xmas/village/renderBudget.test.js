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

import {drawingRatio} from './renderBudget.js'
import {Group,Sprite,SpriteMaterial,Texture} from 'three'
import {festiveBatch} from './festiveBatch.js'

test('large displays have a pixel ceiling without shrinking a phone viewport unnecessarily',()=>{
  assert.equal(drawingRatio(412,850,3,1),1.65)
  const ratio=drawingRatio(3840,2160,2,1)
  assert.ok(Math.abs(3840*2160*ratio**2-2400000)<1)
  assert.equal(drawingRatio(3840,2160,2,.68),ratio*.68)
})
test('fixed lamps share a draw, moving sprites stay animated locally',()=>{
  const root=new Group(),pole=new Group(),moving=new Group()
  const lamp=new Sprite(new SpriteMaterial()),other=new Sprite(new SpriteMaterial())
  root.add(pole);pole.add(lamp);moving.add(other)
  pole.scale.setScalar(2);lamp.position.x=1.5
  root.updateMatrixWorld(true)
  const lights=[lamp,other].map(m=>({m,speed:1,phase:.5,opacity:.9}))
  const update=festiveBatch(root,lights,new Texture(),new Texture())
  update(5,.8,.2)
  const batch=root.children.at(-1)
  assert.equal(batch.geometry.instanceCount,1)
  assert.equal(batch.geometry.attributes.centre.getX(0),3)
  assert.equal(batch.geometry.attributes.cycle.getX(0),2)
  assert.deepEqual(batch.material.uniforms.clock.value.toArray(),[5,.8,.2])
  assert.equal(lights.length,1)
  assert.equal(other.parent,moving)
})
test('background ride poses can be sampled while faces and palm props stay live',()=>{
  assert.equal(poseRate({trip:{kind:'slope'}},.04),20)
  for(const kind of ['camping','workshop'])assert.equal(poseRate({trip:{kind}},.03),0)
  assert.equal(poseRate({trip:{kind:'rink'}},.15),0)
})

test('resolution steps down gradually and waits after a failed recovery',()=>{
  const sample=frameBudget()
  function windowAt(fps){
    let value
    for(let i=0;i<Math.ceil(fps*1.8)+1;i++)value=sample(1/fps)
    return value
  }
  assert.equal(windowAt(25),.92)
  for(let i=0;i<3;i++)windowAt(60)
  assert.equal(windowAt(25),.92)
  for(let i=0;i<4;i++)assert.equal(windowAt(60),.92)
})
