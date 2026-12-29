import test from 'node:test'
import assert from 'node:assert/strict'
import {characters} from '../characters/registry.js'
import {planOpening} from './opening.js'
import {createCompany} from './company.js'
import {createReservations} from './navigation.js'
import {createRoutine} from './routine.js'
import {festival} from './festival.js'
import {weather,villageWeather} from './winter.js'
import {stops} from './routes.js'
import {visits,directWinter} from './holidays.js'

function rng(seed){
  return ()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
}
const cast=[...characters.values()]

test('openings vary across sessions and never reserve an unavailable seat',()=>{
  const seen=new Map(cast.map(d=>[d.id,new Set()]))
  for(let i=0;i<100;i++){
    const random=rng(4532+i*77801)
    const climate=villageWeather(weather(random()*240))
    const plans=planOpening(cast,()=>0,climate,random)
    const seats=createReservations(true)
    for(const [id,start] of plans){
      assert.ok(!['stage','station'].includes(start.at))
      assert.ok(seats.claim(id,start.at))
      assert.ok(start.age>=0&&start.age<start.length)
      if(visits[start.at])assert.equal(start.length,visits[start.at][0])
      seen.get(id).add(start.at)
    }
    for(const stop of stops)assert.ok(seats.occupancy(stop.id)<=stop.slots.length)
    assert.equal(plans.size,14)
    assert.ok(seats.occupancy('camp')>0)
  }
  for(const [id,places] of seen)assert.ok(places.size>=5,id)
})

test('a saved bond can change the opening pair without changing the roster',()=>{
  const pair=plans=>[...plans.keys()].slice(0,2)
  const neutral=pair(planOpening(cast,()=>0,null,()=>.5))
  const friend=cast.find(d=>!neutral.includes(d.id))
  const close=pair(planOpening(cast,(_,b)=>b.id===friend.id?100:0,null,()=>.5))
  assert.deepEqual(close,[neutral[0],friend.id])
})

test('opening animation uses real reservations, walkers, conversations and visits',()=>{
  for(let i=0;i<8;i++){
    const random=rng(4532+i*77801),seats=createReservations(true)
    const climate=villageWeather(weather(random()*240))
    const team=createCompany(seats,null,random)
    const plans=planOpening(cast,team.affinity,climate,random)
    for(const d of cast){
      const start=plans.get(d.id)
      team.add(d.id,createRoutine(d.id,d.routine,seats,random,start),d,{},start)
    }
    team.update(.9,climate)
    team.update(.9,climate)
    assert.ok(team.people.some(p=>p.state.moving))
    assert.ok(team.people.some(p=>p.state.social))
    assert.ok(team.people.some(p=>visits[p.state.at]))
    assert.ok(!team.event)
  }
})

test('all groups can open, play once per round and never repeat across rounds',()=>{
  const first=new Set()
  for(let i=0;i<100;i++){
    const random=rng(i*77801+4532)
    random()
    const people=cast.map(design=>({design,plan:{invite(){},dismiss(){},onStage:()=>true}}))
    const schedule=festival(people,{frontFree:()=>true},()=>{},random)
    const order=[]
    let last
    for(let t=0;t<800&&order.length<6;t++){
      schedule.step(t)
      const event=schedule.current
      if(!event||event===last)continue
      if(last)assert.notEqual(last.group,event.group)
      else first.add(event.group)
      order.push(event.group)
      last=event
    }
    for(const i of [0,3])assert.equal(new Set(order.slice(i,i+3)).size,3)
  }
  assert.equal(first.size,3)
})

test('walkers avoid the current skating and sledding positions',()=>{
  for(const [at,age] of [['rink',7],['slope',9]]){
    const team=createCompany(createReservations(true))
    const slot=stops.find(s=>s.id===at).slots[0]
    const state={...slot,activity:{lane:0},at,target:at,age,amount:0,stride:0}
    const sample={design:{},state:{...state}}
    directWinter([sample])
    const position=sample.state.position.slice()
    position[0]+=.2
    for(const [id,base] of [['aya',state],['kaya',{position,yaw:0,moving:true,target:'stage'}]]){
      team.add(id,{state:base,update(){},connect(){}},characters.get(id),{})
    }
    team.update(0)
    directWinter(team.people)
    const [a,b]=team.people.map(p=>p.state.position)
    assert.ok(Math.hypot(a[0]-b[0],a[2]-b[2])>1.07,at)
  }
})
