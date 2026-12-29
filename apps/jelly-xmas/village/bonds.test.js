import test from 'node:test'
import assert from 'node:assert/strict'
import {characters} from '../characters/registry.js'
import {createCompany} from './company.js'
import {createReservations} from './navigation.js'
import {createRoutine} from './routine.js'
import {createBonds} from './bonds.js'

function village(storage){
  const seats=createReservations(true),team=createCompany(seats,storage)
  let seed=41
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  for(const [id,d] of characters)team.add(id,createRoutine(id,d.routine,seats,random),d,{touch(){}})
  return team
}
test('a tap interrupts without recording a meeting, completed memories persist',()=>{
  let raw='not valid'
  const storage={getItem:()=>raw,setItem:(_,s)=>raw=s}
  const team=village(storage)
  for(let i=0;i<4;i++)team.update(1)
  const [,aya,churros]=team.people
  team.touch(aya,4)
  for(let i=0;i<4;i++)team.update(1)
  assert.equal(team.describe(aya).score,undefined)
  assert.equal(team.describe(churros).score,10)
  assert.equal(team.describe(churros).joy,1)
  const again=village(storage)
  assert.equal(again.describe(again.people[2]).memory,team.describe(churros).memory)
  assert.equal(again.describe(again.people[2]).joy,0)
})
test('fatigue, memories and cooldown shape social choices',()=>{
  const [a,b,c]=['aya','kaya','siho'].map(id=>({id,design:characters.get(id),base:{target:'tea'},ready:0,plan:{eta:3,fatigue:0},near:new Set()}))
  const bonds=createBonds([a,b,c],{occupancy:()=>1},{setItem(){throw Error('quota')}})
  bonds.remember(a,c,'walk',25)
  assert.match(bonds.recall(c,a,26).lines[0],/걷던/)
  assert.equal(bonds.suggest(a,'dance',30).peer,b)
  assert.equal(bonds.suggest(a,'dance',80).peer,c)
  bonds.book(a,c,80)
  bonds.release(c)
  assert.ok(!a.date&&!c.date)
  a.plan.fatigue=.96
  assert.equal(bonds.suggest(a,'dance',200),undefined)
  for(let i=0;i<15;i++)bonds.remember(c,a,'chat',201+i)
  assert.equal(bonds.describe(a,220).score,100)
})
test('twenty minutes of social visits with three performing groups',()=>{
  const team=village(),seen=new Set(),pairs=new Set(),modes=new Set()
  const outings=new Set(),breaks=new Set(),games=new Set()
  let visits=0,cross=0,completed=0,reunions=0
  for(let i=0;i<2400;i++){
    team.update(.5)
    for(const p of team.people){
      const duo=p.state.activity?.duo
      if(duo&&!duo.done){
        games.add(p.state.at)
        const other=team.people.find(q=>q!==p&&q.state.activity?.duo===duo)
        assert.ok(other)
        assert.ok(Math.abs(p.state.age-other.state.age)<.05)
      }
      if(p.state.pause?.life)breaks.add(p.state.pause.motion)
      if(p.walk?.target){
        outings.add(p.walk)
        assert.ok(p.walk.pair.every(q=>q.base.target===p.walk.target.id))
      }
      if(p.date&&!seen.has(p.date)&&p.id<p.date.peer.id){
        seen.add(p.date)
        assert.equal(p.date.peer.date.peer,p)
        visits++
        if(p.design.profile.group!==p.date.peer.design.profile.group)cross++
        if(p.hasMet?.has(p.date.peer.id))reunions++
        pairs.add([p.id,p.date.peer.id].sort().join('/'))
      }
      const peer=p.state.social?.peerId??p.walk?.pair.find(q=>q!==p)?.id
      if(peer){
        if(p.state.social)modes.add(p.state.social.mode)
        ;(p.hasMet??=new Set()).add(peer)
        if(pairs.delete([p.id,peer].sort().join('/')))completed++
      }
      assert.ok(p.state.position.every(Number.isFinite))
    }
  }
  console.log({outings:outings.size,breaks,visits,cross,completed,reunions,modes,withMemory:team.people.filter(p=>team.describe(p).score).length})
  assert.deepEqual(games,new Set(['snowGarden','workshop','rink','slope','station']))
  assert.ok(outings.size>0)
  assert.deepEqual(breaks,new Set(['stretch','sit','nap','scan']))
  assert.ok(visits&&cross&&completed&&reunions)
  assert.ok(team.people.every(p=>team.describe(p).score>0))
})

import {cue} from './social.js'
test('photo memory persists in one write and close friends take a third turn',()=>{
  let writes=0,raw
  const storage={getItem:()=>raw,setItem:(_,value)=>{writes++;raw=value}}
  const cast=['aya','kaya','siho'].map(id=>({id,design:characters.get(id),plan:{},base:{at:'stage'}}))
  const [a,b]=cast,bonds=createBonds(cast,{},storage)
  bonds.photo(cast,50)
  assert.equal(writes,1)
  assert.match(createBonds(cast,{},storage).describe(b,51).memory,/단체 사진/)
  for(let i=0;i<5;i++)bonds.remember(a,b,'chat',60+i)
  assert.equal(bonds.describe(a,72).level,'단짝')
  const m={...bonds.recall(a,b,80),pair:[a,b],duration:6}
  for(const [i,t] of [1,2.8,4.9].entries()){
    assert.ok(cue(m,i%2,t).line)
    assert.equal(cue(m,1-i%2,t).line,'')
  }
})

test('friends book both slots together and remember their outing after photos and reload',()=>{
  let raw
  const storage={getItem:()=>raw,setItem:(_,v)=>raw=v}
  const seats=createReservations(true)
  const pair=['ziyu','chaerin'].map(id=>{
    const design=characters.get(id)
    const plan=createRoutine(id,{...design.routine,home:'dance'},seats,()=>.5)
    return {id,design,plan,base:plan.state}
  })
  const [a,b]=pair,bonds=createBonds(pair,seats,storage)
  bonds.remember(a,b,'greet',1)
  assert.equal(bonds.outing(a,b,35),undefined)
  bonds.remember(a,b,'chat',39)
  const target=bonds.outing(a,b,40)
  assert.ok(target)
  assert.equal(seats.occupancy('dance'),0)
  assert.equal(seats.occupancy(target.id),2)
  for(const p of pair){
    assert.equal(p.base.target,target.id)
    for(let i=0;i<50&&p.base.moving;i++)p.plan.update(.5)
    assert.equal(p.base.at,target.id)
  }
  assert.notDeepEqual(a.base.position,b.base.position)
  bonds.remember(a,b,'outing',65)
  bonds.photo(pair,70)
  const info=createBonds(pair,seats,storage).describe(a,75)
  assert.ok(info.previous.includes(target.name))
  assert.match(info.previous,/나들이/)
  assert.equal(info.count,4)
})

test('a blocked paired booking keeps both source seats',()=>{
  const seats=createReservations()
  seats.claim('a','dance');seats.claim('b','dance');seats.claim('other','tea')
  assert.equal(seats.pairSlots('a','b','tea'),undefined)
  assert.equal(seats.occupancy('dance'),2)
  assert.equal(seats.occupancy('tea'),1)
})

test('interrupting an outing ends both follow poses without crediting an arrival',()=>{
  let raw
  const team=village({getItem:()=>raw,setItem:(_,s)=>raw=s})
  for(let i=0;i<2400;i++){
    team.update(.5)
    const walk=team.people.find(p=>p.walk?.target)?.walk
    if(!walk)continue
    const [a,b]=walk.pair
    const before=raw
    team.touch(a,i*.5)
    assert.equal(raw,before)
    assert.equal(a.walk,null)
    assert.equal(b.walk,null)
    team.update(.1)
    for(const p of [a,b]){
      assert.ok(!p.state.companion)
      assert.equal(p.base.target,walk.target.id)
    }
    return
  }
  assert.fail('no outing started')
})

test('returning friends keep eligible prank dialogue without interrupting rest or repeating it',()=>{
  function reunion(mode,fatigue=0){
    const memory={count:7,score:70,order:7,mode,place:'pond'}
    const team=createCompany(createReservations(true),{getItem:()=>JSON.stringify([['hasiyo/popo',memory]])})
    for(const [i,id] of ['popo','hasiyo'].entries()){
      const state={at:'pond',position:[i*1.8,0,0],amount:0,weight:0,yaw:0}
      team.add(id,{state,fatigue,connect(){},update(){}},characters.get(id),{})
    }
    for(let i=0;i<4;i++)team.update(.9)
    return team.people[0].state.social
  }
  const start=reunion('photo')
  assert.ok(start.trick&&start.mode==='prank'&&start.role===0)
  assert.ok(!reunion('prank').trick)
  assert.ok(!reunion('photo',.99).trick)
})
