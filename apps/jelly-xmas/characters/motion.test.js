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

import {walkRoute,poseArms} from './motion.js'
import {Group} from 'three'

test('walking shifts weight toward the supporting leg and trails the shoulder',()=>{
  function sample(stride,amount=1,reactionWeight=0){
    const pose={}
    dragon.behavior(0,{touched:-100,reaction:0},pose)
    pose.reactionWeight=reactionWeight
    walkRoute(pose,{stride,steps:8,amount})
    const part={arm:new Group(),elbow:new Group(),wrist:new Group(),fingers:new Group(),sign:1}
    poseArms(part,pose,0)
    return [pose.shift,...[part.arm,part.elbow,part.wrist].map(j=>j.rotation.x)]
  }
  const left=sample(2.5),right=sample(3.5)
  assert.ok(left[0]<0&&right[0]>0&&right[0]<.04)
  const samples=Array.from({length:41},(_,i)=>sample(2+i/40))
  function peak(channel,sign){
    const values=samples.map(s=>s[channel]*sign)
    return values.indexOf(Math.max(...values))
  }
  assert.ok(peak(1,-1)<peak(2,-1)&&peak(2,-1)<peak(3,1))
  const rest=sample(2,0)
  assert.ok(sample(3,0).every((value,i)=>value===rest[i]))
  assert.deepEqual(sample(2,1,1).slice(2),sample(3,1,1).slice(2))
})
