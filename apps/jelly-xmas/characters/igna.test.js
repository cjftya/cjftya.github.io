import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {kit} from './testKit.js'
import {createActor} from './rig.js'
import {originalCharacters} from './registry.js'

test('Igna keeps Aurelia proportions and an independently moving dragon tail',()=>{
  const design=originalCharacters.get('igna')
  assert.deepEqual(design.proportions,originalCharacters.get('aurelia').proportions)
  const actor=createActor(kit,design,{x:0,y:0,z:0,scale:1,yaw:0})
  assert.equal(actor.root.getObjectsByProperty('name','dragonHorn').length,2)
  const tail=actor.root.getObjectByName('dragonTail')
  const pos=tail.children[0].geometry.attributes.position
  for(const amount of [0,1]){
    const samples=[]
    for(let i=0;i<144;i++){
      actor.update(i/30,{position:[0,0,0],amount,stride:i/15,at:null,moving:!!amount,weight:1,yaw:0,age:4})
      // Compare section centres, not the outside edge of the scales.
      let root=0,tip=0
      for(let j=0;j<48;j++){
        root+=pos.getX(j)/48
        tip+=pos.getX(pos.count-1-j)/48
      }
      assert.ok(Math.abs(root)<.01)
      samples.push(tip)
    }
    const limit=amount ? .24:.53
    assert.ok(Math.max(...samples)>limit && Math.min(...samples)<-limit)
  }
  actor.root.removeFromParent()
})

test('Igna hairstyle includes textured bangs and ponytail',()=>{
  const b=readFileSync(new URL('../../../projects/jelly-xmas/igna.glb',import.meta.url))
  const asset=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)))
  for(const name of ['Igna_Fringe','Igna_Waves']){
    const part=asset.meshes[asset.nodes.find(n=>n.name===name).mesh].primitives[0]
    assert.ok(Number.isInteger(part.attributes.TEXCOORD_0))
    assert.equal(asset.materials[part.material].pbrMetallicRoughness.baseColorTexture.index,0)
  }
})

for(const id of ['aurelia','igna'])test(id+' keeps both wrists seated through the transition to walking',()=>{
  const design=originalCharacters.get(id)
  assert.equal(design.proportions.fittedSleeves,true)
  let sides
  const actor=createActor(kit,{...design,dress(k,rig){
    sides=rig.sides
    return design.dress(k,rig)
  }},{x:0,y:0,z:0,scale:1,yaw:0})
  for(let frame=0;frame<=30;frame++){
    const t=frame/30
    actor.update(t,{position:[0,0,0],amount:t,stride:2*t,at:'stage',moving:t>0,weight:1-t,yaw:0,age:4})
    for(const {wrist,elbow} of sides){
      assert.equal(wrist.parent,elbow)
      assert.ok(Math.abs(wrist.position.y+.211)<.01)
      assert.ok(Number.isFinite(wrist.rotation.z))
    }
  }
  actor.root.removeFromParent()
})

test('Igna has mirrored horns',()=>{
  const actor=createActor(kit,originalCharacters.get('igna'),{x:0,y:0,z:0,scale:1,yaw:0})
  const horns=actor.root.getObjectsByProperty('name','dragonHorn')
  const [left,right]=horns.map(h=>h.geometry.attributes.position)
  for(let i=0;i<left.count;i+=24){
    let offset=0
    for(let j=0;j<24;j++)offset+=left.getX(i+j)+right.getX(i+j)
    assert.ok(Math.abs(offset/24)<.004)
  }
  actor.root.removeFromParent()
})

test('Aurelia and Igna share the stage side by side, then both explore the village',async()=>{
  const {originalCast}=await import('../village/layout.js')
  const {placeResidents}=await import('../village/residents.js')
  const scene=placeResidents(kit,originalCast,new Set(),originalCharacters,{random:()=>.37})
  assert.deepEqual(scene.views.map(v=>v.id),['aurelia','igna'])
  const walked=new Set()
  for(let i=0;i<900;i++){
    scene.update(i/10,false,false)
    for(const {id,state} of scene.people){
      if(!i){
        const {x,y,z}=originalCast.find(p=>p.id===id)
        assert.ok(Math.hypot(state.position[0]-x,state.position[1]-y,state.position[2]-z)<.001)
      }
      if(state.moving)walked.add(id)
      assert.ok(state.position.every(Number.isFinite))
    }
  }
  assert.equal(walked.size,2)
  for(const view of scene.views)view.root.removeFromParent()
})
