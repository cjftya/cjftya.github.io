import test from 'node:test'
import assert from 'node:assert/strict'
import {createCompany} from './company.js'
import {createReservations} from './navigation.js'
import {createRoutine} from './routine.js'
import {rehearsal} from './duo.js'

function pair(){
  const team=createCompany(),seats=createReservations()
  for(const [id,design] of rehearsal().registry)
    team.add(id,createRoutine(id,design.routine,seats),design,{touch(){}})
  return team
}
test('two residents greet, separate, visit the shops and meet again',()=>{
  const team=pair(),[a,b]=team.people,seen=new Set()
  let greetings=0,last
  for(let i=0;i<180*30;i++){
    team.update(1/30)
    if(a.meeting&&a.meeting!==last)greetings++
    last=a.meeting
    assert.equal(a.meeting,b.meeting)
    const [x,,z]=a.position
    assert.ok(Math.hypot(x-b.position[0],z-b.position[2])>=1.039)
    for(const p of team.people){
      if(p.base.at)seen.add(p.base.at)
      assert.ok(Math.hypot(...p.offset)<.78,'deviation '+p.offset+' at '+i/30)
    }
  }
  assert.ok(greetings>=2,'greetings '+greetings)
  assert.deepEqual(seen,new Set(['stage','ice','piano']))
})
test('touch cancels both sides and prevents an immediate greeting loop',()=>{
  const team=pair(),[a,b]=team.people
  team.update(1);team.update(.8)
  assert.ok(a.meeting)
  team.touch(a,1.8)
  team.update(1)
  assert.equal(a.meeting,null)
  assert.equal(b.meeting,null)
})
test('opposite directions travel independently without surrendering a full destination',()=>{
  const seats=createReservations()
  seats.claim('a','stage')
  seats.claim('b','piano')
  const companion=seats.claim('listener','piano')
  assert.ok(companion)
  assert.ok(seats.depart('a','stage','ice'))
  assert.equal(seats.claim('c','piano'),null)
  assert.ok(seats.depart('b','piano','stage'))
  assert.ok(seats.claim('c','piano'))
})

test('14 simulated residents can share the stage, queue and leave in groups',()=>{
  const team=createCompany(),seats=createReservations()
  const design=rehearsal().registry.get('ddddragon')
  const visits=new Set()
  for(let i=0;i<14;i++){
    const id='test-'+i
    const config={...design.routine,choices:{...design.routine.choices,stage:['ice','piano']}}
    team.add(id,createRoutine(id,config,seats,()=>i/14),design,{})
  }
  for(let step=0;step<1200;step++){
    team.update(.1)
    for(const a of team.people){
      if(a.base.at&&a.base.at!=='stage')visits.add(a.base.at)
      assert.ok(a.position.every(Number.isFinite))
      for(const b of team.people)if(a.id<b.id)
        assert.ok(Math.hypot(a.position[0]-b.position[0],a.position[2]-b.position[2])>1)
    }
  }
  assert.deepEqual(visits,new Set(['piano','ice']))
})

test('a newcomer cannot cut ahead of a waiting resident',()=>{
  const seats=createReservations()
  seats.claim('first','ice')
  seats.claim('other','ice')
  assert.equal(seats.depart('second','stage','ice'),null)
  seats.release('first')
  assert.equal(seats.depart('third','stage','ice'),null)
  assert.ok(seats.depart('second','stage','ice'))
  seats.release('second')
  assert.ok(seats.depart('third','stage','ice'))
})
test('head-on walkers exchange gestures and pass without sticking together',()=>{
  const team=createCompany()
  const design=rehearsal().registry.get('ddddragon')
  for(const sign of [1,-1]){
    const state={position:[-3*sign,0,0],yaw:sign*Math.PI/2,moving:true,amount:1}
    team.add(String(sign),{state,update(dt){state.position[0]+=sign*dt}},design,{})
  }
  let greeted=false
  const [a,b]=team.people
  for(let frame=0;frame<720;frame++){
    team.update(1/60)
    if(a.meeting)greeted=true
    assert.ok(Math.hypot(a.position[0]-b.position[0],a.position[2]-b.position[2])>1)
  }
  assert.ok(greeted&&a.position[0]>2&&b.position[0]<-2)
})

import {characters} from '../characters/registry.js'
import {cue,exchange} from './social.js'
test('conversation passes to the listener and a familiar pair can play a trick',()=>{
  const pair=['popo','aya'].map(id=>({id,design:characters.get(id),base:{at:'flowers'}}))
  const meeting={pair,...exchange(...pair,1)}
  assert.equal(meeting.mode,'prank')
  assert.equal(cue(meeting,1,2.2).action,'surprise')
  for(const [age,role] of [[1,0],[2.6,1]]){
    const speaker=cue(meeting,role,age),other=cue(meeting,1-role,age)
    assert.ok(speaker.line&&speaker.speaking)
    assert.equal(other.line,'')
    assert.equal(other.speaking,false)
  }
  assert.equal(exchange(...pair,2).mode,'chat')
})

test('companions move together, keep both plans and split on a turn or tap',()=>{
  for(const tap of [false,true]){
    const team=createCompany()
    for(const [id,x] of [['kaya',0],['aya',1.45]]){
      const d=characters.get(id)
      const state={position:[x,0,0],yaw:0,moving:true,amount:1,target:id}
      team.add(id,{state,update(dt){state.position[2]+=dt*d.routine.speed}},d,{touch(){}})
    }
    for(let i=0;i<5;i++)team.update(1)
    const [a,b]=team.people
    assert.ok(a.walk&&a.walk===b.walk)
    assert.equal(a.state.companion.peer,b.design.name)
    const before=team.people.map(p=>p.position[2])
    team.update(.5)
    for(const [i,p] of team.people.entries()){
      assert.ok(p.position[2]>before[i])
      assert.equal(p.state.target,p.id)
      assert.equal(p.meeting,null)
    }
    if(tap)team.touch(a,5.5)
    else a.base.yaw=Math.PI/2
    team.update(.1)
    assert.ok(!a.state.companion&&!b.state.companion)
  }
})

function familiarPair(flags={}){
  const team=createCompany()
  const [popo,hasiyo]=['popo','hasiyo'].map((id,i)=>{
    const state={position:[i*1.8,0,0],yaw:0,at:'pond',weight:0,stride:0,amount:0}
    return team.add(id,{state,update(){}},characters.get(id),{touch(){}})
  })
  for(let i=0;i<4;i++)team.update(1)
  assert.equal(hasiyo.state.social.role,0)
  assert.equal(hasiyo.state.social.mode,'greet')
  team.touch(popo,4)
  hasiyo.base.position[0]=6
  for(let i=0;i<20;i++)team.update(1)
  hasiyo.base.position[0]=1.8
  Object.assign(popo.base,flags)
  team.update(.1)
  return {team,popo,hasiyo}
}

test('only an idle Popo-led prank gets the palm response, with both sides interruptible',()=>{
  const {team,popo,hasiyo}=familiarPair()
  assert.equal(popo.state.social.role,0)
  assert.equal(hasiyo.state.social.trick,true)
  assert.equal(hasiyo.state.social.action,'surprise')
  assert.equal(exchange(hasiyo,popo,2).mode,'greet')
  team.touch(hasiyo,24.1)
  team.update(.1)
  assert.ok(!popo.state.social&&!hasiyo.state.social)
  for(const flags of [{weight:1},{moving:true,amount:.8},{pause:{life:true}}]){
    const {popo}=familiarPair(flags)
    assert.ok(!popo.state.social?.trick)
  }
  const other=familiarPair()
  other.hasiyo.invited=true
  other.team.update(.05)
  assert.ok(!other.popo.meeting&&!other.hasiyo.meeting)
})
