import test from 'node:test'
import assert from 'node:assert/strict'
import {characters} from '../characters/registry.js'
import {stops} from './routes.js'
import {directWinter,holidayAt,visits,reactions,excursion} from './holidays.js'

test('winter calendar wraps and respects interactions and leader timing',()=>{
  assert.deepEqual(Object.keys(reactions).sort(),[...characters.keys()].sort())
  for(const [at,name] of [[3,'flurry'],[13,'santa'],[56,'lights'],[86,'aurora'],[115,'fireworks']]){
    assert.equal(holidayAt(at).kind,name)
    assert.deepEqual(holidayAt(at+242),holidayAt(at+2))
    assert.equal(holidayAt(at-.01),undefined)
  }
  const team=[...characters].map(([id,design])=>({id,design,state:{}}))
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
