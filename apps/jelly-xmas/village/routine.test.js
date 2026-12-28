import test from 'node:test'
import assert from 'node:assert/strict'
import {createRoutine} from './routine.js'
import {createReservations} from './navigation.js'
import {routine} from '../characters/roster/ddddragon/routine.js'
import {walkRoute} from '../characters/motion.js'

test('outings reach all five activities, including a return home, without jumping',()=>{
  const seen=new Set()
  for(const choice of [0,.82,.99]){
    const plan=createRoutine('dragon',routine,createReservations(),()=>choice)
    let prev=plan.state.position
    for(let i=0;i<160*30;i++){
      const s=plan.update(1/30)
      assert.ok(Number.isFinite(s.yaw))
      assert.ok(Math.hypot(...s.position.map((v,i)=>v-prev[i]))<=1.14/30+.00001)
      prev=s.position
      if(s.weight>.9&&i>30*8)seen.add(s.at)
      assert.equal(s.moving,s.at===null)
    }
  }
  assert.deepEqual(seen,new Set(Object.keys(routine.activities)))
})
test('wait for a free stage slot, then proceed even at low frame rates',()=>{
  const seats=createReservations()
  for(let i=1;i<=14;i++)seats.claim(i,'stage')
  const p=createRoutine('dragon',routine,seats)
  for(let i=0;i<20;i++)p.update(.5)
  assert.equal(p.state.at,'camp')
  seats.release(7)
  for(let i=0;i<22;i++)p.update(.5)
  assert.equal(p.state.at,'stage')
  const start=p.state.age
  p.update(3600)
  assert.ok(p.state.age-start<1.001)
})
test('stance foot remains planted during steady travel',()=>{
  for(let i=0;i<8;i++){
    const p={}
    for(let k=0;k<20;k++){
      const stride=i+k/20
      walkRoute(p,{stride,amount:1})
      const planted=i%2?p.forward:p.other
      assert.ok(Math.abs(stride*.31+planted-(i+.5)*.31)<1e-6)
    }
  }
})

test('bridge grade is finite and returns to level on arrival',()=>{
  const plan=createRoutine('dragon',routine,createReservations(),()=>0)
  let up=false,down=false
  for(let i=0;i<60*60;i++){
    const s=plan.update(1/60)
    assert.ok(Math.abs(s.slope)<.35)
    if(!s.moving)assert.equal(s.slope,0)
    if(s.slope>.1)up=true
    if(s.slope<-.1)down=true
  }
  assert.ok(up&&down)
})
