import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene,DirectionalLight,HemisphereLight,Fog,Group,Vector3} from 'three'
import {createPlaymates,respond} from './playmates.js'
import {weather,winterLighting,treeStars} from './winter.js'
import {createReservations} from './navigation.js'
import {createRoutine} from './routine.js'
import {createCompany} from './company.js'
import {characters} from '../characters/registry.js'

function pet(kind,x,y=0,z=0){
  return {kind,home:new Vector3(x,y,z),yaw:0,shade:{position:new Vector3(),material:{}},
    body:new Group(),head:new Group(),base:new Group(),touched:-10,jelly:kind==='jelly'}
}
const person=()=>({state:{position:[0,0,0],age:2,at:'flowers',yaw:0,weight:1}})
test('only one animal greets each visitor, interruptions return it home',()=>{
  for(const kind of ['rabbit','jelly']){
    const p=pet(kind,1.8),second=pet('rabbit',1.9),friend=person()
    const update=createPlaymates([p,second])
    update([friend],6,false)
    friend.state=person().state
    update([friend],7,false)
    respond(p)
    assert.ok(p.visit&&!second.visit&&friend.state.pet.line)
    assert.ok(p.base.position.x>=1.15&&p.base.position.x<1.8)
    friend.state={...person().state,social:{}}
    update([friend],8,false)
    respond(p)
    assert.deepEqual(p.base.position,p.home)
    assert.ok(!friend.state.pet)
    friend.state=person().state
    p.touched=9
    update([friend],9,false)
    assert.ok(p.visit)
    update([friend],10,true)
    assert.equal(p.visit,null)
  }
})
test('no cross-floor visits, interrupted trips or stage diversions',()=>{
  for(const state of [{moving:true},{at:'stage'},{pause:{}},{position:[0,2,0]},{position:[20,0,8]}]){
    const p=pet('jelly',1.3),friend=person()
    Object.assign(friend.state,state)
    createPlaymates([p])([friend],5,false)
    assert.ok(!friend.state.pet)
  }
})
test('three districts have reachable playmates during ordinary simulation',()=>{
  const seats=createReservations(true),team=createCompany(seats)
  for(const [id,d] of characters)team.add(id,createRoutine(id,d.routine,seats,()=>.5),d,{touch(){}})
  const animals=[pet('rabbit',-19.6,1.05,4.12),pet('jelly',26.93,.59,-2.75),pet('rabbit',2.55,.56,-21.48)]
  const update=createPlaymates(animals),seen=new Set()
  for(let i=0;i<100;i++){
    team.update(.1)
    update(team.people,i*.1,false)
    for(const a of animals)if(a.visit)seen.add(a)
  }
  assert.equal(seen.size,3)
})
test('weather loops, limits snow and changes lights without accumulating fog',()=>{
  const scene=new Scene()
  scene.fog=new Fog(0x8976bf,23,60)
  scene.add(new HemisphereLight(),new DirectionalLight(),new DirectionalLight())
  const light=winterLighting(scene)
  for(let t=0;t<240;t+=.5){
    const w=weather(t)
    assert.ok(w.snow>=.28&&w.snow<=1)
    for(const k in w)assert.ok(Math.abs(w[k]-weather(t+240)[k])<1e-10)
    light(w,28)
    assert.ok(scene.fog.far>=57&&scene.fog.far<=62)
  }
  const nodes=[]
  const animate=treeStars(null,()=>{const n=new Group();n.material={};nodes.push(n);return n})
  animate(1)
  assert.ok(nodes.some(m=>m.visible))
  animate(32)
  assert.ok(nodes.every(m=>!m.visible))
})

test('a rabbit interrupted mid-hop returns over several frames',()=>{
  const p=pet('rabbit',2)
  p.visit={w:1,px:1.6,pz:0,yaw:1,age:.33}
  respond(p,.016)
  p.visit=null
  respond(p,.12)
  assert.ok(p.base.position.x>1.6&&p.base.position.x<2)
  respond(p,.24)
  assert.deepEqual(p.base.position,p.home)
})

test('short strolls keep space for a neighbour and a passing resident',()=>{
  const a=pet('rabbit',0),b=pet('jelly',1.4)
  a.roam=[.42,0,.25]
  b.roam=[-.42,0,.25]
  const update=createPlaymates([a,b])
  for(let i=0;i<240;i++){
    update([],i/10,false)
    respond(a);respond(b)
    assert.ok(b.base.position.x-a.base.position.x>=.9599)
  }
  const visitor=person()
  visitor.state.position=[.97,0,0]
  visitor.state.moving=true
  update([visitor],25.5,false)
  respond(a)
  assert.equal(a.base.position.x,0)
  update([],26,true)
  assert.equal(a.stroll,null)
})

test('a greeting starts where the idle hop left off',()=>{
  const a=pet('rabbit',0),p=person()
  a.roam=[.3,0,.2]
  const update=createPlaymates([a])
  update([],1.1,false)
  const previous=a.stroll.px
  p.state.position=[-2,0,0]
  update([p],1.3,false)
  assert.equal(a.visit.px,previous)
  p.state.pet=null
  update([p],2,false)
  assert.ok(Math.abs(a.visit.px+.2)<1e-6)
})
