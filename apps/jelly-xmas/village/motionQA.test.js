import {excursion,visits} from './holidays.js'
import {stops} from './routes.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {Group,Vector3} from 'three'
import {kit} from '../characters/testKit.js'
import {characters} from '../characters/registry.js'
import {perform} from '../characters/expression.js'
import {cue} from './social.js'
import {placeResidents} from './residents.js'
import {placements} from './layout.js'

function village(){
  return placeResidents({...kit,world:new Group()},placements,new Set())
}

test('both sides of a conversation compensate for the camera-facing head turn',()=>{
  for(const [id,design] of characters){
    function gaze(openAngle){
      const social={age:2.4,role:1,mode:'chat',action:'wave',openAngle}
      const state={touched:-100,reaction:0,travel:{social,age:0,effectWeight:0}}
      const p={}
      design.behavior(3,state,p)
      perform(id,p,3,state)
      return p.look
    }
    assert.ok(gaze(-1)>gaze(0)&&gaze(0)>gaze(1),id)
  }
})

test('casual replies keep equipment stowed, explicit poses still work and walking releases it',()=>{
  const {people}=village()
  for(const person of people.filter(p=>p.design.profile.group==='lymslt')){
    const {actor,id,design}=person
    const prop=actor.root.getObjectByName(id+'Prop')
    const idle={position:[0,0,0],yaw:0,amount:0,weight:0,age:0,stride:0,slope:0}
    for(const mode of ['chat','prank']){
      const social=cue({pair:[people[0],person],lines:['a','b'],mode},1,2.4)
      actor.update(3,{...idle,social})
      assert.equal(prop.visible,false,id+' '+mode)
    }
    actor.touch(4,design.intro)
    actor.update(4.5,{...idle})
    assert.ok(prop.visible,id)
    actor.update(5,{...idle,moving:true,amount:1})
    assert.equal(prop.visible,false,id)
  }
})

test('all fourteen arrive, perform and leave through the live village routes',t=>{
  let seed=42
  t.mock.method(Math,'random',()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296))
  const crowd=village(),seen=new Set(),finished=new Set(),point=new Vector3()
  let previous
  for(let frame=0;frame<=2400&&finished.size<3;frame++){
    crowd.update(frame/4)
    const event=crowd.event
    if(previous&&!event){
      assert.ok(previous.age>=33,previous.group+' timed out before performing')
      finished.add(previous.group)
    }
    previous=event
    if(!event?.age)continue
    assert.equal(event.count,event.cast.length)
    for(const {id,actor,state} of event.cast){
      assert.equal(state.ensemble.group,event.group)
      if(state.ensemble.solo>.95)seen.add(id)
      for(const side of [-1,1]){
        actor.palm(side,point)
        assert.ok(point.toArray().every(Number.isFinite),id)
      }
      if(event.age>=19){
        const prop=actor.root.getObjectByName(id==='siho'?'sunStaff':id+'Prop')
        assert.ok(!prop?.visible,id)
      }
    }
  }
  assert.equal(finished.size,3)
  assert.deepEqual(seen,new Set(characters.keys()))
})

test('all residents keep valid transforms and stow personal props on winter outings',()=>{
  const {people}=village(),palm=new Vector3()
  assert.equal(people.length,14)
  for(const [at,[duration]] of Object.entries(visits)){
    const {slots}=stops.find(stop=>stop.id===at)
    for(const [lane,slot] of slots.entries()){
      for(const {id,actor} of people){
        const prop=actor.root.getObjectByName(id==='siho'?'sunStaff':id+'Prop')
        for(const age of [1.5,duration/2,duration-1.5]){
          const state={...slot,at,position:slot.position.slice(),age,amount:0,weight:1,stride:0,slope:0,activity:{lane,departed:true}}
          state.trip=excursion(state)
          assert.equal(state.trip.kind,at)
          actor.update(50+age,state)
          actor.root.updateMatrixWorld(true)
          const label=[id,at,lane,age].join(' ')
          actor.root.traverseVisible(node=>assert.ok(node.matrixWorld.elements.every(Number.isFinite),label))
          for(const side of [-1,1]){
            actor.palm(side,palm)
            assert.ok(palm.toArray().every(Number.isFinite),label)
          }
          assert.ok(!prop?.visible,label)
        }
      }
    }
  }
})
