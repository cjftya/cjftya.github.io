import test from 'node:test'
import assert from 'node:assert/strict'
import {Group,Vector3} from 'three'
import {defineCharacter} from './model.js'
import {createActor} from './rig.js'
import {dragon} from './roster/ddddragon/index.js'
import {proportions,sdFit} from './proportions.js'

const base={id:'fixture',name:'Fixture',palette:{skin:0xffddcc},parts:{outfit(){}}}
const spawn={x:0,y:0,z:0,scale:1,yaw:0}
function kit(){
  return {world:new Group(),pool:()=>new Group(),combinePet(){},lock(){},oval(){return new Group()},
    group(parent,x=0,y=0,z=0){
      const g=new Group()
      g.position.set(x,y,z)
      parent.add(g)
      return g
    }}
}
test('shared SD fit defaults to the reference and rejects impossible measurements',()=>{
  assert.deepEqual(dragon.proportions,sdFit)
  const p=proportions()
  assert.ok(Math.abs(p.height/p.headHeight-2.19)<1e-8)
  for(const fit of [{heads:NaN},{headScale:0},{hemFraction:1},{legFraction:-1},{heads:1.01}])
    assert.throws(()=>defineCharacter({...base,fit}),RangeError)
  assert.throws(()=>defineCharacter({...base,parts:{...base.parts,helo(){}}}),/Invalid part/)
  assert.throws(()=>defineCharacter({...base,motion:{reactions:['wave','wave']}}),/reactions/)
})
test('ears, wings, tail and props use the right joint and do not share state',()=>{
  const rigs=[]
  const design=defineCharacter({...base,parts:{
    outfit(k,r){rigs.push(r)},
    ears(k,{mount}){
      const l=mount('earL'),r=mount('earR')
      return (t,p)=>{l.rotation.z=p.wave;r.rotation.z=-p.wave}
    },
    wings(k,{mount}){
      const l=mount('wingL'),r=mount('wingR')
      return (t,p)=>{l.rotation.y=Math.sin(t);r.rotation.y=-l.rotation.y}
    },
    props(k,{mount}){mount('handL');mount('handR')},
    tail(k,{mount}){mount('tail')}
  }})
  const a=createActor(kit(),design,spawn),b=createActor(kit(),design,spawn)
  a.touch(0,'wave')
  a.update(.5);b.update(.5)
  const joint=id=>a.joints.get(id)
  assert.equal(joint('earL').parent,rigs[0].head)
  assert.equal(joint('handR').parent,rigs[0].sides[0].wrist)
  assert.equal(joint('wingL').parent,rigs[0].body)
  assert.equal(joint('tail').parent,rigs[0].body)
  assert.ok(joint('earL').rotation.z>1)
  assert.equal(b.joints.get('earL').rotation.z,0)
  assert.equal(joint('wingL').rotation.y,-joint('wingR').rotation.y)
  assert.ok(joint('tail').getWorldScale(new Vector3()).distanceTo(new Vector3(1,1,1))<1e-6)
  assert.throws(()=>rigs[0].mount('tail'),/occupied/)
  assert.throws(()=>rigs[0].mount('invalid'),/Unknown/)
})
test('rigid meshes batch before texture layers and the face receives the current pose',()=>{
  const log=[],k=kit()
  k.combinePet=()=>log.push('batch')
  const design=defineCharacter({...base,
    face:{iris:'#aeedff',paint(k,head,palette,face){
      assert.equal(face.iris,'#aeedff')
      return p=>log.push(p.laugh)
    }},
    parts:{outfit(){log.push('outfit')},hair(){log.push('hair')}},
    textures:[()=>log.push('cloth'),()=>log.push('badge')]
  })
  const a=createActor(k,design,spawn)
  assert.deepEqual(log,['hair','outfit','batch','cloth','badge',0])
  a.touch(1,'laugh');a.update(1.5)
  assert.ok(log.at(-1)>.9)
  assert.equal(a.joints.size,0)
})
