import {preparePairs,winterInterest} from './winterPairs.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {characters,originalCharacters} from '../characters/registry.js'
import {stops} from './routes.js'
import {directWinter,holidayAt,visits,reactions,excursion} from './holidays.js'

test('winter calendar wraps and respects interactions and leader timing',()=>{
  assert.deepEqual(Object.keys(reactions).sort(),[...characters.keys(),...originalCharacters.keys()].sort())
  for(const [at,name] of [[3,'flurry'],[13,'santa'],[56,'lights'],[86,'aurora'],[115,'fireworks']]){
    assert.equal(holidayAt(at).kind,name)
    assert.deepEqual(holidayAt(at+242),holidayAt(at+2))
    assert.equal(holidayAt(at-.01),undefined)
  }
  const team=[...characters,...originalCharacters].map(([id,design])=>({id,design,state:{}}))
  directWinter(team,holidayAt(3.1))
  for(const p of team)assert.equal(!!p.state.fete,!!p.design.profile?.lead)
  for(const p of team)p.state={social:{}}
  directWinter(team,holidayAt(89))
  assert.ok(team.every(p=>!p.state.fete))
})
test('all winter trips stay continuous, return to the reserved spot and yield to pauses',()=>{
  assert.equal(Object.keys(visits).length,7)
  for(const [at,[duration]] of Object.entries(visits)){
    const {position,yaw}=stops.find(s=>s.id===at).slots[0]
    const initial={position,yaw,at,stride:0}
    assert.equal(excursion({...initial,age:2,pause:true}),undefined)
    let prev=position
    const quadrants=new Set()
    for(let i=0;i<duration*60;i++){
      const s={...initial,age:i/60}
      assert.equal(excursion(s).kind,at)
      const [x,y,z]=s.position
      assert.ok(Number.isFinite(s.yaw))
      assert.ok(Math.hypot(x-prev[0],y-prev[1],z-prev[2])<.14,at)
      if(at==='rink')assert.ok(Math.hypot(x-position[0],z-position[2])<=1.911)
      if(at==='station')quadrants.add([Math.sign(x),Math.sign(z+3)].join())
      prev=s.position
    }
    if(at==='station')assert.equal(quadrants.size,4)
    assert.ok(prev.every((v,i)=>Math.abs(v-position[i])<1e-9))
    assert.equal(excursion({...initial,age:duration}),undefined)
  }
})

test('duo routes keep separate lanes and return both partners to their own marks',()=>{
  for(const at of ['rink','slope','workshop','snowGarden']){
    const {slots}=stops.find(stop=>stop.id===at)
    const duo={names:['A','B'],first:0,close:true}
    const lines=new Set()
    for(let frame=0;frame<visits[at][0]*60;frame++){
      const pair=slots.map(({position,yaw},lane)=>{
        const s={at,age:frame/60,stride:0,position,yaw,activity:{lane,duo}}
        const trip=excursion(s)
        if(trip.line)lines.add(lane)
        assert.ok(Number.isFinite(s.yaw))
        const [x,,z]=s.position
        if(at==='rink')assert.ok(Math.hypot(x-12.45,z-18.43)<2.38)
        if(at==='slope')assert.ok(z>=16.299&&z<=20.201)
        if(frame===visits[at][0]*60-1)assert.ok(position.every((v,i)=>Math.abs(v-s.position[i])<1e-8))
        return s.position
      })
      assert.ok(Math.hypot(pair[0][0]-pair[1][0],pair[0][2]-pair[1][2])>=1.25)
    }
    assert.equal(lines.size,2)
  }
})

test('late arrivals cannot keep a rider waiting forever or restart a solo run',()=>{
  const a={base:{at:'slope',target:'slope',age:0,activity:{lane:0}}}
  const b={base:{moving:true,target:'slope'},plan:{eta:2}}
  preparePairs([a,b],{},10)
  assert.ok(a.hold)
  preparePairs([a,b],{},16)
  assert.ok(!a.hold)
  a.base.age=1
  b.base={at:'slope',target:'slope',age:0,activity:{lane:1}}
  preparePairs([a,b],{},17)
  assert.ok(!a.base.activity.duo&&!b.base.activity.duo)
})

test('two partners share one memory, with preferences and initiative from prior encounters',()=>{
  const players=['roar','wish'].map((gesture,lane)=>({
    id:String(lane),design:{name:String(lane)},style:{gesture},
    base:{target:'workshop',at:'workshop',age:0,activity:{duration:10,lane}}
  }))
  const [a,b]=players
  assert.ok(winterInterest(a,'slope')>winterInterest(b,'slope'))
  assert.ok(winterInterest(b,'workshop')>winterInterest(a,'workshop'))
  const records=[]
  const bonds={get:()=>({count:3,score:48}),remember:(...args)=>records.push(args),release(){}}
  preparePairs(players,bonds,0)
  assert.equal(a.base.activity.duo,b.base.activity.duo)
  assert.equal(a.base.activity.duo.first,1)
  assert.ok(a.base.activity.duo.close)
  assert.equal(records.length,0)
  a.base.age=b.base.age=9.9
  preparePairs(players,bonds,9.9)
  preparePairs(players,bonds,9.95)
  assert.deepEqual(records,[[a,b,'winter',9.9]])
})
