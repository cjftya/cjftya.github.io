import test from 'node:test'
import assert from 'node:assert/strict'
import {Group,Vector3} from 'three'
import {kit} from '../characters/testKit.js'
import {placements} from './layout.js'
import {placeResidents} from './residents.js'
import {craftAt,throwCue} from './snowPlay.js'
import {snowModels} from './snowModels.js'
import {createPlaymates,petBeat} from './playmates.js'

test('14 residents can reach both crafts and a snow exchange in normal play',()=>{
  const random=Math.random
  let seed=42
  Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  try{
    const crowd=placeResidents({...kit,world:new Group()},placements,new Set())
    const seen=new Set()
    for(let t=0;t<420&&seen.size<3;t+=.25){
      crowd.update(t,false,true)
      for(const {state:s} of crowd.people){
        if(s.craft){
          assert.ok(!s.social&&!s.pause&&!s.moving)
          seen.add(s.at)
        }
        if(s.social?.activity==='snow')seen.add('snow')
      }
    }
    assert.deepEqual(seen,new Set(['market','sled','snow']))
  }finally{Math.random=random}
})

test('three craft steps leave room for rest and parcel delivery',()=>{
  for(const at of ['market','sled']){
    const state={at,weight:1,activity:{duration:16,moment:{}},age:6}
    assert.equal(new Set([5,7.7,9.6].map(age=>craftAt({...state,age}).label)).size,3)
    for(const block of [{age:4},{age:11},{pause:{}},{social:{}},{moving:true},{pet:{}},{weight:0}]){
      assert.equal(craftAt({...state,...block}),undefined)
    }
  }
})

test('snowballs detach from the wrist, alternate and recycle after interruption',()=>{
  const world=new Group(),show=snowModels({...kit,world,ball:kit.oval,box:kit.oval})
  let x=0
  const actor={palm:(sign,v)=>v.set(x,1,0)}
  const social={activity:'snow',age:1,role:0,other:[2,0,0]}
  const visitors=[{actor,state:{position:[0,0,0],social}}]
  show(visitors)
  const ball=world.getObjectByName('snowball')
  assert.ok(ball.position.x<.15)
  x=-9
  social.age=1.35
  show(visitors)
  assert.ok(ball.position.x>1&&ball.position.x<1.1&&ball.position.y>1.6)
  assert.ok(throwCue(1.52,1).duck>.9)
  show([])
  assert.ok(!ball.visible)
  social.role=1
  social.age=2.8
  show(visitors)
  assert.ok(ball.visible&&ball.position.x<-8)
  assert.equal(world.children.length,1)
})

test('each pet rotates all three responses and the resident answers after 160 ms',()=>{
  for(const kind of ['rabbit','jelly']){
    const animal={kind,home:new Vector3(1.6,0,0),shade:{},touched:-10}
    const update=createPlaymates([animal]),person={},variants=new Set()
    for(const start of [5,25,45]){
      for(const dt of [0,1.3,3.5]){
        person.state={position:[0,0,0],yaw:0,age:2+dt,at:'flowers',weight:1}
        update([person],start+dt)
        if(dt===3.5){assert.equal(animal.visit,null);continue}
        const response=person.state.pet
        variants.add(response.variant)
        assert.ok(Math.abs(response.hop-petBeat(kind,animal.visit.variant,dt-.16).hop)<1e-10)
        assert.ok(Math.abs(animal.visit.px-1.6)<=.48)
      }
    }
    assert.equal(variants.size,3)
  }
})
