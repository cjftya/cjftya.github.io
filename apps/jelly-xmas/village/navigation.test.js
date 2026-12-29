import test from 'node:test'
import assert from 'node:assert/strict'
import {route,createReservations} from './navigation.js'
import {stops,nodes,edges} from './routes.js'
import {landmarks} from './layout.js'

test('all waypoints connected, all 600 journeys reversible and continuous',()=>{
  assert.equal(stops.length,25)
  for(const id of Object.keys(nodes))route('camp',id)
  for(const a of stops)for(const b of stops){
    const {points,length}=route(a.id,b.id)
    assert.deepEqual(points[0],a.position)
    assert.deepEqual(points.at(-1),b.position)
    assert.ok(Math.abs(length-route(b.id,a.id).length)<1e-7)
    if(a===b)assert.equal(length,0)
    for(let i=1;i<points.length;i++){
      const [x,y,z]=points[i].map((v,k)=>v-points[i-1][k])
      assert.ok(Math.hypot(x,y,z)<.4)
      assert.ok(Math.abs(y)<.35*Math.hypot(x,z))
    }
  }
  for(const {from,to} of edges)assert.deepEqual(route(from,to).ids,[from,to])
  assert.throws(()=>route('camp','missing'),RangeError)
})
test('14 member stops, usable camera targets, stage reservation and release',()=>{
  const members=stops.map(s=>s.member).filter(Boolean)
  assert.equal(new Set(members).size,14)
  for(const s of stops){
    assert.ok(landmarks.some(v=>v.id===s.view))
    assert.ok(s.slots.every(slot=>Number.isFinite(slot.yaw)))
  }
  const r=createReservations(),slots=members.map(m=>r.claim(m,'stage'))
  for(const a of slots)for(const b of slots)if(a!==b)
    assert.ok(Math.hypot(a.position[0]-b.position[0],a.position[2]-b.position[2])>1.4)
  assert.equal(new Set(slots).size,14)
  assert.equal(r.claim('guest','stage'),null)
  r.claim('guest','cafe')
  assert.ok(r.claim('guest2','cafe'))
  assert.equal(r.claim(members[0],'cafe'),null)
  assert.equal(r.claim(members[0],'stage'),slots[0])
  r.release(members[0])
  assert.equal(r.claim('guest','stage'),slots[0])
  assert.ok(r.claim(members[0],'cafe'))
})
