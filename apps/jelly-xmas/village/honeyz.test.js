import test from 'node:test'
import assert from 'node:assert/strict'
import {characters} from '../characters/registry.js'
import {stops} from './routes.js'
import {createRoutine} from './routine.js'
import {createCompany} from './company.js'
import {createReservations} from './navigation.js'

function tour(seed){
  const team=createCompany(),seats=createReservations()
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32)
  for(const [id,d] of characters){
    const p=team.add(id,createRoutine(id,d.routine,seats,random),d,{touch(){}})
    p.visited=new Set()
    p.friends=new Set()
  }
  return team
}
test('personal replies, leader initiative and paired cancellation',()=>{
  const team=tour(888)
  for(let i=0;i<4;i++)team.update(1)
  const [,aya,leader,ohwayo,yui]=team.people
  assert.equal(leader.state.social.role,0)
  assert.equal(leader.state.social.action,'wink')
  assert.equal(ohwayo.state.social.action,'present')
  assert.equal(aya.state.social.action,'fold')
  assert.equal(yui.state.social.action,'hug')
  team.touch(aya,4)
  team.update(.2)
  assert.ok(!aya.state.social&&!yui.state.social)
  assert.ok(leader.state.social&&ohwayo.state.social)
})
for(const seed of [888,26,2031])test('full map and paired interactions · '+seed,()=>{
  const team=tour(seed),modes=new Set()
  for(let frame=0;frame<2400;frame++){
    team.update(.5)
    for(const a of team.people){
      const s=a.state
      assert.ok(s.position.every(Number.isFinite))
      if(s.at&&s.weight>.7)a.visited.add(s.at)
      if(s.social){
        assert.equal(s.amount+s.weight,0)
        assert.ok(a.design.reactions.includes(s.social.action))
        modes.add(s.social.mode)
        a.friends.add(s.social.peer)
      }
      for(const b of team.people)if(a.id<b.id)
        assert.ok(Math.hypot(a.position[0]-b.position[0],a.position[2]-b.position[2])>1)
    }
  }
  for(const p of team.people){
    assert.deepEqual(p.visited,new Set(stops.map(s=>s.id)),p.id+' destinations')
    assert.ok(p.friends.size>=2,p.id+' peers')
  }
  assert.ok(modes.has('duet')&&modes.has('greet'))
})
