import test from 'node:test'
import assert from 'node:assert/strict'
import {kit} from './testKit.js'
import {placeResidents} from '../village/residents.js'
import {originalCharacters} from './registry.js'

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
