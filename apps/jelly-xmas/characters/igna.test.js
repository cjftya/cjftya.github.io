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
  const samples=[]
  for(let i=0;i<60;i++){
    actor.update(i/30,{position:[0,0,0],amount:1,stride:i/15,at:null,moving:true,weight:1,yaw:0,age:4})
    const tip=tail.getObjectByName('dragonTail_8')
    assert.ok(tip.position.length()<.4)
    samples.push(tip.position.z)
  }
  assert.ok(Math.max(...samples)-Math.min(...samples)>.04)
  assert.equal(tail.children.find(m=>m.isSkinnedMesh).skeleton.bones.length,9)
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
