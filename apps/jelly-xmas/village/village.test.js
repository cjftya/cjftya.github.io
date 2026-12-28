import test from 'node:test'
import assert from 'node:assert/strict'
import {Group,Mesh,PerspectiveCamera,Vector3,BoxGeometry} from 'three'
import {registerCharacters,characters} from '../characters/registry.js'
import {patrol} from '../characters/motion.js'
import {placeResidents} from './residents.js'
import {createInteractions} from './interactions.js'
import {landmarks,placements} from './layout.js'
import {buildViews} from './camera.js'

function kit(){
  return {
    world:new Group(),pool:()=>new Group(),combinePet(){},
    group(parent,x=0,y=0,z=0){
      const node=new Group()
      parent.add(node)
      node.position.set(x,y,z)
      return node
    },
    mesh(parent,geometry){
      const mesh=new Mesh(geometry)
      parent.add(mesh)
      return mesh
    }
  }
}

test('wave-only residents never inherit another character’s idle or tap',()=>{
  const poses=new Map(),targets=[]
  const definitions=Array.from({length:14},(_,index)=>{
    const id='test-'+index,reactions=['wave']
    return {
      id,name:id,reactions,palette:{skin:0xffffff},intro:'wave',
      behavior:patrol({range:0,reactions}),
      dress:()=> (_,pose)=>poses.set(id,pose)
    }
  })
  const registry=registerCharacters(definitions)
  const spawns=definitions.map(({id},i)=>({id,x:i,y:0,z:0}))
  const residents=placeResidents(kit(),spawns,{add:target=>targets.push(target)},registry)
  assert.equal(targets.length,14)
  for(let frame=0;frame<180;frame++){
    residents.update(frame/10)
    for(const pose of poses.values()){
      assert.equal(pose.claw,undefined)
      assert.equal(pose.raise+pose.laugh+pose.wave+pose.surprise,0)
    }
  }
  targets[2].onTap(18)
  residents.update(18.7)
  for(const [id,pose] of poses)assert.equal(pose.wave>0,id==='test-2')
  residents.greet('test-10',23)
  residents.update(23)
  assert.ok(poses.get('test-10').wave>0)
  assert.equal(poses.get('test-2').wave,0)
  assert.equal(residents.views[10].camera[0],10)
})

test('village IDs and camera landmarks remain unique as the roster grows',()=>{
  const views=buildViews(landmarks,placements)
  assert.equal(views[0].id,'overview')
  for(const place of placements)assert.ok(characters.has(place.id))
  for(const {camera} of landmarks){
    assert.equal(camera.length,6)
    assert.ok(camera.every(Number.isFinite))
  }
  assert.throws(()=>buildViews(landmarks,[landmarks[0]]),/unique/)
  const design=characters.get('ddddragon')
  assert.throws(()=>registerCharacters([design,design]),/duplicate/)
  assert.throws(()=>placeResidents(kit(),[{id:'missing'}],{}),/Unknown/)
})

test('tap selects the nearest visible target, respects walls and allows removal',()=>{
  const scene=new Group(),cam=new PerspectiveCamera(45,1,.1,50)
  cam.position.z=5
  cam.updateMatrixWorld()
  const events=createInteractions(scene,cam),calls=[]
  function target(z){
    const node=new Group()
    scene.add(node)
    node.position.z=z
    return events.add({node,radius:.4,local:new Vector3(),onTap:t=>calls.push([z,t])})
  }
  target(-1)
  const remove=target(0)
  const tap=t=>events.tap(50,50,{left:0,top:0,width:100,height:100},t)
  tap(1)
  remove()
  tap(2)
  const wall=new Mesh(new BoxGeometry(2,2,1))
  wall.userData.fixed=true
  scene.add(wall)
  wall.updateMatrixWorld()
  assert.equal(tap(3),undefined)
  assert.deepEqual(calls,[[0,1],[-1,2]])
})

import {clearOrbit} from './camera.js'
test('tracking skirts a foreground pine without turning for distant or rear trees',()=>{
  const target=[0,1,0,0,.2,4]
  const trees=[[.25,0,2,3]]
  const yaw=clearOrbit(target,trees)
  assert.ok(yaw<0&&yaw>=-1.02)
  assert.equal(clearOrbit(target,trees,yaw),yaw)
  assert.equal(clearOrbit(target,[[0,0,-2,3],[0,0,12,5],[0,-3,1,2]]),0)
})
test('a nearby body wins over a rear target and hidden ancestors block taps',()=>{
  const scene=new Group(),cam=new PerspectiveCamera(45,1,.1,50)
  cam.position.z=5
  cam.updateMatrixWorld()
  const events=createInteractions(scene,cam)
  const parent=new Group(),front=new Group(),rear=new Group()
  scene.add(parent,rear);parent.add(front)
  front.position.set(.22,0,1)
  for(const node of [front,rear])events.add({node,radius:.4,local:new Vector3()})
  const pick=()=>events.tap(50,50,{left:0,top:0,width:100,height:100},1).target.node
  assert.equal(pick(),front)
  parent.visible=false
  assert.equal(pick(),rear)
})
