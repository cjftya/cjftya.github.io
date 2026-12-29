import test from 'node:test'
import assert from 'node:assert/strict'
import {characters} from '../characters/registry.js'
import {createReservations,route} from './navigation.js'
import {edges,dualLane,deckWidth} from './routes.js'
import {createRoutine} from './routine.js'

test('personal preferences distinguish residents and retries keep the same goal',()=>{
  const seats=createReservations()
  const preferred=new Set()
  for(const d of characters.values()){
    const {home,createMind}=d.routine
    const mind=createMind(()=>.5),visits=new Map([[home,1]])
    const list=mind.rank(home,visits,seats)
    assert.equal(list.length,24)
    assert.ok(!list.includes(home))
    assert.deepEqual(mind.rank(home,visits,seats),list)
    preferred.add(list[0])
  }
  assert.ok(preferred.size>=8)
})

test('long walks increase rest time without changing shared activities',()=>{
  const d=characters.get('kaya').routine
  const activity=d.activities.tea,original=activity.duration
  const duration=length=>d.createMind(()=>.5).arrive('tea',length,activity).duration
  assert.ok(duration(65)>duration(5))
  assert.equal(activity.duration,original)
})

test('blocked residents occupy themselves and resume with a purpose',()=>{
  const d=characters.get('aya').routine,seats=createReservations()
  const plan=createRoutine('aya',d,seats,()=>.5)
  const depart=seats.depart
  seats.depart=()=>null
  for(let i=0;i<10;i++)plan.update(1)
  assert.ok(plan.state.pause.motion)
  assert.equal(plan.label,plan.state.pause.label)
  seats.depart=depart
  plan.update(1)
  assert.ok(plan.state.moving)
  assert.match(plan.label,/가는 중/)
  assert.equal(plan.state.pause,null)
})

test('two-way decks have separate lanes, shared endpoints and rail clearance',()=>{
  for(const edge of edges.filter(dualLane)){
    const {from,to}=edge
    const a=route(from,to,true).points,b=route(to,from,true).points.reverse()
    const center=route(from,to).points
    assert.deepEqual(a[0],b[0])
    assert.deepEqual(a.at(-1),b.at(-1))
    const mid=Math.floor(a.length/2)
    assert.ok(Math.hypot(a[mid][0]-b[mid][0],a[mid][2]-b[mid][2])>1.07)
    a.forEach(([x,y,z],i)=>{
      assert.equal(y,center[i][1])
      assert.ok(Math.hypot(x-center[i][0],z-center[i][2])+.68<deckWidth/2)
    })
  }
  const r=createReservations()
  assert.ok(r.depart('a','camp','stage'))
  assert.ok(r.depart('b','stage','camp'))
})

test('spontaneous stops reflect interests and exhaustion takes priority',()=>{
  const styles=new Set()
  for(const d of characters.values()){
    const mind=d.routine.createMind(()=>.5)
    const arrive=n=>mind.arrive('pond',n,{duration:3})
    assert.equal(arrive(1).moment,undefined)
    styles.add(arrive(1).moment.motion)
    assert.equal(arrive(110).moment.motion,'warm')
  }
  assert.equal(styles.size,4)
})
