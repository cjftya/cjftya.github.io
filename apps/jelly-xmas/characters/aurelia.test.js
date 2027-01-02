import test from 'node:test'
import assert from 'node:assert/strict'
import {kit} from './testKit.js'
import {placeResidents} from '../village/residents.js'
import {originalCharacters,characters} from './registry.js'

test('Aurelia can greet and leave the stage without an ensemble',()=>{
  const taps=new Set()
  const village=placeResidents(kit,[{id:'aurelia',x:0,y:.844,z:14,scale:.87}],taps,
    originalCharacters,{random:()=>.35})
  assert.deepEqual(village.views.map(v=>v.id),['aurelia'])
  const root=village.views[0].root
  const design=originalCharacters.get('aurelia')
  assert.equal(design.intro,'blessing')
  const pose={}
  design.behavior(.45,{touched:0,reaction:design.reactions.indexOf(design.intro)},pose)
  assert.ok(pose.blessing>.9&&pose.soft>.9&&pose.wave===0)
  assert.ok(root.getObjectByName('celestialHalo'))
  village.greet('aurelia',0)
  let walked=false
  for(let frame=0;frame<900;frame++){
    if(frame===32)[...taps][0].onTap(3.2)
    village.update(frame/10,false,false)
    walked ||= village.people[0].state.moving
    root.updateMatrixWorld()
    if(frame%25===0)root.traverse(n=>assert.ok(n.matrixWorld.elements.every(Number.isFinite)))
  }
  assert.ok(walked)
})

test('Aurelia shares Aya’s gait and folded greeting while keeping an open-hand intro',()=>{
  const a=originalCharacters.get('aurelia'),aya=characters.get('aya')
  assert.equal(a.routine.gait,aya.routine.gait)
  assert.equal(a.routine.speed,aya.routine.speed)
  for(const action of aya.reactions){
    const poses=[a,aya].map(design=>{
      const p={}
      design.behavior(.52,{touched:0,reaction:design.reactions.indexOf(action)},p)
      return p
    })
    for(const key of ['signature','laugh','wave','surprise','nod'])
      assert.equal(poses[0][key],poses[1][key])
    if(action==='fold')assert.equal(poses[0].signature,1)
  }
})

test('All four outing motions match the dragon without its stage roar',()=>{
  for(const [at,key] of Object.entries({camp:'reach',piano:'playKeys',ice:'point',fountain:'scoop'})){
    for(const design of [characters.get('ddddragon'),originalCharacters.get('aurelia')]){
      const p={}
      design.behavior(1,{touched:-100,reaction:0,travel:{at,age:1}},p)
      design.outingPose(p,{at,weight:.75,age:1,activity:design.routine.activities[at]})
      assert.equal(p.visit,null)
      assert.equal(p[key],.75)
      assert.ok(!p.claw)
    }
  }
})

test('Blender export keeps the fringe and moving waves separate with a shared texture',async()=>{
  const {readFile}=await import('node:fs/promises')
  const file=await readFile(new URL('../../../projects/jelly-xmas/aurelia.glb',import.meta.url))
  assert.equal(file.toString('ascii',0,4),'glTF')
  assert.equal(file.readUInt32LE(8),file.length)
  const doc=JSON.parse(file.toString('utf8',20,20+file.readUInt32LE(12)))
  const materials=new Set()
  for(const name of ['Aurelia_Fringe','Aurelia_Waves']){
    const node=doc.nodes.find(n=>n.name===name)
    const primitive=doc.meshes[node.mesh].primitives[0]
    const attributes=primitive.attributes
    assert.equal(doc.accessors[attributes.POSITION].count,doc.accessors[attributes.TEXCOORD_0].count)
    materials.add(primitive.material)
  }
  assert.equal(materials.size,1)
  const tex=doc.materials[[...materials][0]].pbrMetallicRoughness.baseColorTexture
  assert.ok(Number.isInteger(doc.images[doc.textures[tex.index].source].bufferView))
})
