import test from 'node:test'
import assert from 'node:assert/strict'
import {characters} from '../characters/registry.js'
import {createCompany} from './company.js'
import {createReservations} from './navigation.js'
import {createRoutine} from './routine.js'

test('three casts walk on, perform with their leader, and release the front row',()=>{
  const seats=createReservations(true),team=createCompany(seats),seen=[]
  let seed=41,previous
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  for(const [id,d] of characters)team.add(id,createRoutine(id,d.routine,seats,random),d,{touch(){}})
  for(let i=0;i<1800;i++){
    team.update(.5)
    const e=team.event
    if(e!==previous){
      if(previous){
        assert.ok(previous.age>=19,'timeout '+previous.group+' '+previous.count)
        assert.ok(previous.cast.every(p=>!p.invited&&!p.state.ensemble))
      }
      previous=e
      if(!e&&seen.length===3)break
    }
    if(!e?.age)continue
    assert.ok(e.cast.every(p=>p.state.at==='stage'&&p.state.ensemble&&!p.meeting&&!p.walk))
    assert.equal(new Set(e.cast.map(p=>p.base.position[0])).size,e.cast.length)
    assert.ok(e.cast.every(p=>p.base.position[2]===15.78))
    if(!seen.includes(e.group)){
      console.log(i/2,e.group,e.count)
      seen.push(e.group)
      assert.equal(e.speaker,e.leader)
      team.touch(e.leader,i/2)
    }
  }
  assert.deepEqual(seen,['honeyz','acaxia','lymslt'])
  assert.equal(team.event,null)
})

import {encore,createEncoreEffects} from './encore.js'
import {festival} from './festival.js'
import {Group} from 'three'
test('snowballs cross between cast members and props disappear on exit',()=>{
  const world=new Group()
  const make=()=>{const node=new Group();world.add(node);return node}
  const render=createEncoreEffects({world,ball:make,box:make})
  for(const size of [4,5]){
    const cast=Array.from({length:size},(_,i)=>({position:[i,1,2]}))
    for(let t=19;t<25;t+=1.5){
      const extra=encore(t+.78,size)
      assert.notEqual(extra.from,extra.to)
      render({extra,cast})
      assert.ok(Math.abs(world.children[0].position.x-(size-1)/2)<1e-9)
      assert.ok(world.children[0].visible)
    }
    render({extra:encore(30,size),cast})
    assert.ok(world.children.some(m=>m.visible))
    render(null)
    assert.ok(world.children.every(m=>!m.visible))
  }
})
test('photo is recorded once before the closing party and everyone leaves',()=>{
  const cast=['aya','churros','yui','ddddragon','ohwayo'].map(id=>({
    id,design:characters.get(id),ready:0,state:{},base:{age:1},plan:{invite(){},onStage:()=>true,dismiss(){}}
  }))
  let photos=0
  const show=festival(cast,{frontFree:()=>true},()=>photos++)
  for(const [time,kind] of [[4,null],[24,'snow'],[30,'photo'],[32.6,'photo'],[33,'photo'],[35,'festival']]){
    show.step(time)
    show.render()
    assert.equal(show.current.extra?.kind??null,kind)
  }
  show.step(38)
  assert.equal(photos,1)
  assert.ok(cast.every(p=>!p.invited))
  assert.equal(show.current,null)
})
