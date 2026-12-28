import test from 'node:test'
import assert from 'node:assert/strict'
import {Group,Vector3} from 'three'
import {createActor} from './rig.js'
import {dragon} from './roster/ddddragon/index.js'
import {proportions} from './proportions.js'

test('head, collar, shoulder and shoe anchors follow the chosen proportions',()=>{
  for(const heads of [2,2.2,2.5,3]){
    const p=proportions({...dragon.proportions,heads})
    assert.ok(Math.abs(p.height/p.headHeight-heads)<1e-6)
    assert.ok(Math.abs(p.torsoOffset+.855*p.torsoScale-p.neck)<1e-6)
    assert.ok(Math.abs(p.hip-p.footOffset-.361)<1e-6)
  }
})

test('the claw and wave reactions articulate the arms while the chin stays in the collar',()=>{
  function group(parent,x=0,y=0,z=0){
    const g=new Group()
    parent.add(g)
    g.position.set(x,y,z)
    return g
  }
  let rig
  const kit={group,world:new Group(),oval:p=>group(p),lock:()=>{},cone:()=>{},
    combinePet:()=>{},pool:()=>new Group()}
  const actor=createActor(kit,{...dragon,dress:(_,r)=>{rig=r}},{x:0,y:0,z:0,yaw:.12,scale:.85})
  for(const start of [4.45,13.45]){
    for(let i=0;i<3;i++){
      const planted=rig.sides[i%2], moving=rig.sides[1-i%2]
      let origin
      for(let f=0;f<=20;f++){
        actor.update(start+.55*(i+f/20))
        const at=planted.ankle.getWorldPosition(new Vector3())
        origin??=at.clone()
        assert.ok(at.distanceTo(origin)<1e-6)
        if(f===10)assert.ok(moving.ankle.getWorldPosition(new Vector3()).y>at.y+.04)
      }
    }
  }
  actor.touch(0,"wave")
  actor.update(.3)
  assert.ok(rig.sides[1].arm.rotation.z>1)
  actor.touch(4)
  actor.update(4.5)
  assert.ok(rig.sides.every(({elbow,wrist})=>elbow.rotation.x< -1 && wrist.rotation.x<-.15))
  actor.touch(8,"wave")
  actor.update(8.5)
  assert.ok(rig.sides[1].arm.rotation.z>1)
  for(let i=0;i<540;i++){
    actor.update(8+i/30)
    const chin=rig.body.worldToLocal(rig.head.localToWorld(new Vector3(0,-.356,0)))
    assert.ok(chin.distanceTo(new Vector3(0,.845,0))<.05)
  }
})

test('reference silhouette from crown through chin and skirt to soles',()=>{
  const p=proportions(dragon.proportions)
  assert.ok(Math.abs(1-p.chin/p.height-.456)<.002)
  assert.ok(Math.abs((p.torsoOffset+.263*p.torsoScale)/p.height-dragon.proportions.projectionAllowance-.29)<.002)
})

test('hair and tail sweeps have finite positions and normals throughout a patrol',async()=>{
  const {Mesh}=await import('three')
  const {softForms}=await import('./forms.js')
  const {hairStyle,dinosaurTail}=await import('./roster/ddddragon/details.js')
  const group=(parent,x=0,y=0,z=0)=>{
    const g=new Group()
    parent.add(g)
    g.position.set(x,y,z)
    return g
  }
  const kit={group,...softForms((parent,geo,color,x,y,z)=>{
    const mesh=new Mesh(geo)
    parent.add(mesh)
    mesh.position.set(x,y,z)
    return mesh
  })}
  const root=new Group(),body=group(root),head=group(root)
  const hair=hairStyle(kit,head,dragon.palette.hair)
  const tail=dinosaurTail(kit,group(body),dragon.palette)
  root.traverse(n=>{
    if(!n.isMesh)return
    for(const key of ['position','normal'])assert.ok(n.geometry.attributes[key].array.every(Number.isFinite))
  })
  const pose={}
  let left=0,right=0
  const spine=body.children[0].children[0].children[0].geometry.attributes.position
  for(let i=0;i<=360;i++){
    const t=i/20
    dragon.behavior(t,{touched:-100,reaction:0},pose)
    hair(t,pose);tail(t,pose)
    left=Math.min(left,spine.getX(spine.count-1))
    right=Math.max(right,spine.getX(spine.count-1))
    assert.ok(Math.abs(spine.getX(0)-.078)<1e-5)
    root.updateMatrixWorld()
    root.traverse(n=>assert.ok(n.matrixWorld.elements.every(Number.isFinite)))
  }
  assert.ok(left<-.55&&right>.55)
})
