import test from 'node:test'
import assert from 'node:assert/strict'
import {Group} from 'three'
import {trainAt,dispatch} from './rail.js'
import {resortEffects} from './resortEffects.js'
import {excursion} from './holidays.js'
import {stops} from './routes.js'

const guest=lane=>({id:String(lane),design:{name:String(lane)},plan:{eta:4},
  base:{at:'station',target:'station',age:0,activity:{lane}}})

test('one train serves both platforms and never picks up a passenger in motion',()=>{
  const a=guest(0),b=guest(1)
  b.base.at=null
  b.base.moving=true
  dispatch([a,b],0)
  assert.equal(a.hold,true)
  dispatch([a,b],8)
  assert.equal(a.base.activity.departed,true)
  a.base.age=30
  b.base.at='station'
  b.base.moving=false
  dispatch([a,b],38)
  assert.equal(b.hold,true)
  assert.ok(!b.base.activity.departed)
  a.base.age=44
  dispatch([a,b],52)
  assert.ok(b.base.activity.departed&&!b.hold)
})

test('show calls only cancel a reservation before boarding',()=>{
  const a=guest(0),b=guest(1)
  let skipped=0
  b.plan.skipTrain=()=>skipped++
  b.invited=true
  dispatch([a,b],0)
  assert.equal(skipped,1)
  assert.ok(a.base.activity.departed)
  a.invited=true
  dispatch([a],1)
  assert.ok(a.base.activity.departed)
})

test('two passengers travel on separate axles and return to their own boarding marks',()=>{
  const team=[guest(0),guest(1)]
  dispatch(team,0)
  assert.ok(team[0].base.activity.duo)
  assert.equal(team[0].base.activity.duo,team[1].base.activity.duo)
  const {slots}=stops.find(p=>p.id==='station')
  for(let i=0;i<44*60;i++){
    const age=i/60
    const pair=team.map(({base},lane)=>{
      const s={...base,...slots[lane],age,stride:0}
      const {train}=excursion(s)
      assert.ok(Math.abs(train.pitch)<.4)
      if(age>=3&&age<=41){
        const [x,y,z]=trainAt(age,lane).point
        assert.ok(Math.hypot(s.position[0]-x,s.position[1]-y-.36,s.position[2]-z)<1e-9)
      }
      if(age>=43)assert.deepEqual(s.position,slots[lane].position)
      return s.position
    })
    const gap=Math.hypot(...pair[0].map((v,k)=>v-pair[1][k]))
    assert.ok(gap>1.48&&gap<1.81)
  }
})

test('effects reuse buffers and clear both lanes after play',()=>{
  const world=new Group(),update=resortEffects(world)
  const buffers=world.children.map(o=>o.geometry.attributes.position)
  const players=['rink','slope'].flatMap(at=>stops.find(s=>s.id===at).slots.map((slot,lane)=>{
    const state={...slot,at,activity:{lane},age:3.4,stride:0}
    state.trip=excursion(state)
    return {state}
  }))
  for(let i=0;i<100;i++)update(players,i*.05)
  assert.equal(world.children.length,6)
  world.children.forEach((m,i)=>{
    assert.ok(m.visible)
    assert.equal(m.geometry.attributes.position,buffers[i])
    assert.ok(buffers[i].array.every(Number.isFinite))
  })
  update([],6)
  assert.equal(world.children.filter(m=>m.visible).length,2)
})
