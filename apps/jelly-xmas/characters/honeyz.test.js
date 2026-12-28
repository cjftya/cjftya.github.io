import {skull,sculptProfile,portraitIntervals} from './head.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {Group,Mesh,Vector3,Raycaster} from 'three'
import {placements} from '../village/layout.js'
import {characters} from './registry.js'
import {kit} from './testKit.js'
import {createActor} from './rig.js'
import {createCompany} from '../village/company.js'
import {createReservations} from '../village/navigation.js'
import {createRoutine} from '../village/routine.js'

for(const [id,key] of Object.entries({aya:'soft',churros:'wink',ohwayo:'laugh',yui:'signature'})){
  test(id+' signature and reactions return to walking',()=>{
    const design=characters.get(id),p={}
    const travel={position:[0,0,0],yaw:0,amount:0,stride:0,weight:0,age:0,showcase:design.intro}
    design.behavior(1,{touched:-100,travel},p)
    assert.ok(p[key]>.8)
    const actor=createActor(kit,design,{x:0,y:0,z:0,yaw:0,scale:1})
    let painted=0
    actor.root.traverse(node=>{
      const attrs=node.geometry?.attributes
      if(!attrs?.color)return
      assert.equal(attrs.color.count,attrs.position.count)
      assert.ok(attrs.color.array.every(Number.isFinite))
      assert.ok(attrs.position.array.every(Number.isFinite))
      painted++
    })
    assert.ok(painted>0)
    let t=1
    for(const action of design.reactions){
      actor.touch(t,action)
      actor.update(t+.5,travel)
      actor.root.updateMatrixWorld()
      actor.root.traverse(node=>assert.ok(node.matrixWorld.elements.every(Number.isFinite)))
      t+=4
    }
    actor.update(t,{...travel,showcase:null,amount:1,stride:.5})
    actor.root.updateMatrixWorld()
    actor.root.traverse(node=>assert.ok(node.matrixWorld.elements.every(Number.isFinite)))
  })
}

test('all residents visit the stage and their own destinations',()=>{
  const team=createCompany(),seats=createReservations(),seen=new Map()
  for(const [id,d] of characters){
    team.add(id,createRoutine(id,d.routine,seats,()=>.7),d,{touch(){}})
    seen.set(id,new Set())
  }
  for(let i=0;i<6000;i++){
    team.update(.1)
    for(const a of team.people)if(a.base.at)seen.get(a.id).add(a.base.at)
  }
  for(const [id,visited] of seen){
    assert.ok(visited.has('stage')&&visited.size>1,id+' '+[...visited])
  }
})

for(const spawn of placements){
  const design=characters.get(spawn.id)
  test(design.name+' · half steps, foot contact, swing clearance and opposing arms',()=>{
    let joints
    const actor=createActor(kit,{...design,dress:(_,rig)=>{joints=rig.sides}},spawn)
    const length=design.routine.gait?.length??.31
    let worst=0,lowest=1,highest=0
    for(let k=0;k<=480;k++){
      const stride=.5+k/60,z=(stride-.5)*length,i=Math.floor(stride)
      const amount=Math.min(1,k/36,(480-k)/36)
      actor.update(k/180,{position:[0,0,z],stride,steps:8,stepLength:length,amount,yaw:0,weight:0,age:0})
      const stance=joints[i%2],free=joints[1-i%2]
      const a=stance.ankle.getWorldPosition(new Vector3())
      const b=free.ankle.getWorldPosition(new Vector3())
      const target=new Vector3(stance.sign*.1*spawn.scale,.15*spawn.scale,i*length)
      worst=Math.max(worst,a.distanceTo(target))
      lowest=Math.min(lowest,b.y-a.y)
      highest=Math.max(highest,b.y-a.y)
      if(k===0||k===480)assert.ok(Math.abs(b.z-z)<1e-6)
      if(k===90)assert.ok(free.arm.rotation.x<stance.arm.rotation.x)
    }
    assert.ok(worst<.00001,'planted slip '+worst)
    assert.ok(lowest>-.00001,'penetration '+lowest)
    assert.ok(highest>.045&&highest<.09,'clearance '+highest)
  })
}

test('neck stays seated through reactions and stride, accessories share their pivots',()=>{
  for(const [id,d] of characters){
    let rig
    const actor=createActor(kit,{...d,dress(k,r){rig=r;return d.dress(k,r)}},
      {x:2,y:.2,z:1,yaw:.4,scale:.8})
    const travel={position:[2,.2,1],yaw:.4,amount:1,stride:0,weight:0,age:0}
    const find=name=>actor.root.getObjectByName(name)
    for(const s of [-1,1]){
      if(id==='churros'){
        const bow=find('twinBow'+s)
        assert.equal(bow.parent,find('ponytailTie'+s))
        assert.ok(bow.position.length()<.131)
      }
      if(id==='ohwayo'){
        const pendant=find('pendant'+s)
        assert.equal(pendant.parent,find('stud'+s))
        assert.equal(pendant.parent.parent,find('ear'+s))
        assert.equal(pendant.position.length(),0)
      }
    }
    let t=1
    for(const action of d.reactions){
      actor.touch(t,action)
      for(let i=0;i<16;i++){
        actor.update(t+i*.21,{...travel,stride:i*Math.PI/8})
        const chin=rig.body.worldToLocal(rig.head.localToWorld(new Vector3(0,-.356,0)))
        assert.ok(chin.distanceTo(new Vector3(0,.855+(d.proportions.neckExtension??0),0))<.04,id)
      }
      t+=4
    }
    let count=0
    actor.root.traverse(node=>{
      const g=node.geometry,uv=g?.userData.detailUV
      if(!uv)return
      assert.equal(uv.count,g.index.count)
      assert.ok(uv.array.every(v=>v>=0&&v<=1))
      count++
    })
    assert.ok(count>0,id)
  }
})

import {samplePattern,distanceControl} from './distance.js'
import {perform,followThrough} from './expression.js'
import {PerspectiveCamera} from 'three'

test('14 stand-ins keep independent rigs and valid reduced surfaces',()=>{
  const designs=[...characters.values()]
  let near=0,far=0
  for(let i=0;i<14;i++){
    const d=designs[i%designs.length]
    const actor=createActor(kit,d,{x:i,y:0,z:0,scale:.86,yaw:0})
    for(let j=0;j<24;j++)actor.update(j/10,{at:'stage',age:j/10,amount:0,weight:1,stride:0,position:[i,0,0],yaw:.3})
    actor.root.updateMatrixWorld()
    actor.root.traverse(node=>{
      assert.ok(node.matrixWorld.elements.every(Number.isFinite))
      const g=node.geometry
      if(!g)return
      const count=g.index?.count??g.attributes.position.count
      const pattern=node.parent.userData.deforming?null:samplePattern(g)
      if(pattern)assert.ok(pattern.every(v=>v>=0&&v<count))
      near+=count;far+=pattern?.length??count
    })
    kit.world.remove(actor.root)
  }
  console.log('14 stand-ins, sampled mesh triangles',near/3,far/3)
  assert.ok(far<near*.5)
})

test('distance hysteresis and close-up material restoration',()=>{
  const cam=new PerspectiveCamera(35,1,1,130),root=new Group(),node=new Mesh()
  root.add(node)
  node.userData.coarse={}
  const original=node.geometry,mat=node.material,adjust=distanceControl(root,{})
  cam.position.z=42;adjust(cam)
  assert.equal(node.geometry,node.userData.coarse)
  cam.position.z=25;adjust(cam)
  assert.equal(node.geometry,node.userData.coarse)
  cam.position.z=5;adjust(cam)
  assert.equal(node.geometry,original)
  assert.equal(node.material,mat)
})

test('partner cues, stage solo and damped turn wrap',()=>{
  function pose(id,peer){
    const p={},state={touched:-100,travel:{at:'stage',effectWeight:peer?0:1,age:3,
      social:peer?{age:2.3,peerId:peer,role:1}:null}}
    characters.get(id).behavior(3,state,p)
    perform(id,p,3,state)
    return p
  }
  assert.ok(pose('aya','ddddragon').sing>pose('aya','ohwayo').sing)
  assert.ok(pose('yui','churros').accent>pose('yui','aya').accent)
  assert.ok(pose('ohwayo').vowel>0)
  const follow=followThrough(),p={tilt:0}
  follow(0,Math.PI-.01,p);follow(.04,-Math.PI+.01,p)
  assert.ok(p.trail>0&&p.trail<.02)
  follow(1,0,p)
  assert.equal(p.trail,0)
})

import {placeResidents} from '../village/residents.js'
test('lineup switches preserve identities and restore fourteen live residents',()=>{
  const cast=placeResidents(kit,placements,{add(){}})
  const shown=()=>cast.views.filter(v=>v.root.visible).map(v=>v.id)
  cast.update(0,'acaxia')
  assert.deepEqual(shown(),['popo','hasiyo','mone','rose','siho'])
  assert.deepEqual(shown().filter(id=>characters.get(id).profile.lead),['hasiyo'])
  const siho=cast.views.find(v=>v.id==='siho')
  assert.ok(siho.root.getObjectByName('sunStaff'))
  cast.update(.1,'honeyz')
  assert.deepEqual(shown(),['ddddragon','aya','churros','ohwayo','yui'])
  cast.update(.15,'lymslt')
  assert.deepEqual(shown(),['youngyoung','kaya','ziyu','chaerin'])
  assert.deepEqual(shown().filter(id=>characters.get(id).profile.lead),['youngyoung'])
  cast.update(.2)
  assert.equal(shown().length,14)
  for(const v of cast.views)assert.ok(v.camera.every(Number.isFinite))
})

test('Acaxia gestures, home activities and personal replies',()=>{
  for(const [id,d] of characters)if(d.profile.group==='acaxia'){
    const p={}
    d.behavior(1,{touched:-100,travel:{showcase:d.intro}},p)
    assert.equal(p.special,1)
    assert.ok(d.routine.activities[d.routine.home].motion)
    const social={age:2.5,role:1,action:d.intro,mode:'greet',peerId:'popo'}
    d.behavior(1,{touched:-100,travel:{social}},p)
    d.outingPose(p,{age:0,weight:0,social})
    if(id==='hasiyo')assert.equal(p.surprise,0,'a regular greeting is not a prank')
  }
})

function acaxiaPose(id){
  const d=characters.get(id)
  let rig
  const actor=createActor(kit,{...d,dress(k,r){rig=r;return d.dress(k,r)}},{x:0,y:0,z:0,yaw:0,scale:1})
  const travel={position:[0,0,0],yaw:0,amount:0,weight:0,showcase:d.intro,age:0,stride:0}
  return {actor,rig,travel}
}
test('Siho holds the staff steady through successive taps',()=>{
  const {actor,rig,travel}=acaxiaPose('siho')
  const rod=actor.root.getObjectByName('sunStaff')
  actor.update(0,travel)
  const start=rod.position.clone(),q=rod.quaternion.clone()
  for(const t of [1,1.18,1.9,2.5,3.2,4]){
    actor.touch(t)
    for(let i=0;i<18;i++){
      actor.update(t+i/30,travel)
      assert.ok(rod.position.distanceTo(start)<.001&&rod.quaternion.angleTo(q)<.001)
      if(rod.scale.y<1.093)continue
      const hand=rod.worldToLocal(rig.sides[1].wrist.localToWorld(new Vector3(0,-.052,0)))
      assert.ok(Math.hypot(hand.x,hand.z)<.03,hand.toArray().join())
    }
  }
})
test('Acaxia gestures keep the shoulders in their sockets',()=>{
  for(const id of ['hasiyo','rose','siho','mone','popo']){
    const {actor,rig,travel}=acaxiaPose(id)
    actor.update(.5,travel)
    for(const {arm,sign} of rig.sides)assert.ok(Math.hypot(arm.position.x-sign*.207,arm.position.z)<.001,id)
    if(id==='popo')assert.ok(actor.root.getObjectByName('squidMantle').position.z<-.64)
  }
})

test('Signature poses separate shoes and keep the presenting glove in front of the curls',()=>{
  for(const id of ['hasiyo','mone','rose','siho','popo']){
    const {actor,rig,travel}=acaxiaPose(id)
    for(let i=0;i<24;i++){
      actor.update(i/8,travel)
      const [left,right]=rig.sides.map(s=>s.ankle.getWorldPosition(new Vector3()))
      assert.ok(right.x-left.x>.17,id+' shoe gap '+(right.x-left.x))
      if(id==='rose'){
        const palm=rig.sides[1].wrist.localToWorld(new Vector3(0,-.052,0))
        assert.ok(palm.z>.29&&palm.x>.53)
      }
    }
  }
})

test('Mone smiles with her eyes open in bloom and keeps a separate laugh reaction',()=>{
  const d=characters.get('mone'),p={}
  for(const action of ['bloom','laugh','bloom']){
    d.behavior(1,{touched:-100,travel:{showcase:action}},p)
    assert.equal(p.laugh>.35,action==='laugh')
    assert.equal(p.soft>.5,action==='bloom')
    assert.ok(p.blink>.9)
  }
})

test('All five Acaxia faces use the dragon profile and width',()=>{
  const dragon=characters.get('ddddragon').face
  const members=[...characters.values()].filter(d=>d.profile.group==='acaxia')
  assert.equal(members.length,5)
  for(const {id,face} of members){
    assert.equal(face.contour,dragon.contour,id)
    assert.equal(face.headWidth,dragon.headWidth,id)
    assert.deepEqual(skull(face),skull(dragon),id)
    assert.equal(face.style,id)
    assert.notEqual(face.iris,dragon.iris,id)
  }
})

test('Acaxia lower face stays shorter than the eye spacing in the reference pose',()=>{
  for(const [id,d] of characters){
    if(d.profile.group!=='acaxia')continue
    const f=d.face,chin=-skull(f)[0][0]
    const eyeLine=f.eyeY+(f.contour==='oval'?.014:.036)
    const ratio=(chin-eyeLine)/(2*(f.eyeGap+.006)*f.headWidth)
    assert.ok(ratio>.68&&ratio<.86,id+' chin-to-eye ratio '+ratio)
    assert.ok(f.mouthY>eyeLine && chin-f.mouthY>.10,id)
  }
})

test('Acaxia face vertices match the dragon after sculpting, including cheeks and jaw',()=>{
  const dragon=characters.get('ddddragon').face
  const expected=kit.lock(new Group(),0,skull(dragon),64).geometry
  sculptProfile(expected,dragon)
  for(const [id,d] of characters){
    if(d.profile.group!=='acaxia')continue
    const {rig}=acaxiaPose(id)
    const surface=rig.head.children.find(m=>m.geometry?.userData.columns===64)
    assert.deepEqual(surface.geometry.attributes.position.array,expected.attributes.position.array,id)
    assert.equal(rig.head.scale.x,dragon.headWidth,id)
  }
})

test('Acaxia jaw rises behind the chin and overlaps the neck during head tilts',()=>{
  for(const [id,d] of characters){
    if(d.profile.group!=='acaxia')continue
    const {rig}=acaxiaPose(id)
    const face=kit.lock(new Group(),0,skull(d.face),64,d.face.contour==='oval'?portraitIntervals:undefined)
    sculptProfile(face.geometry,d.face)
    face.scale.x=d.face.headWidth
    face.position.set(0,.337,.014)
    const socket=new Group()
    socket.add(face)
    function underside(z){
      const ray=new Raycaster(new Vector3(.001,-1,z),new Vector3(0,1,0))
      return ray.intersectObject(face)[0].point.y
    }
    socket.updateMatrixWorld()
    const tip=underside(.292)
    if(d.face.contour==='oval')assert.ok(underside(.12)>tip+.03,id+' jaw slope')
    for(const nod of [-.2,0,.2])for(const tilt of [-.28,0,.28]){
      socket.rotation.set(nod,0,tilt)
      socket.updateMatrixWorld()
      const top=(.989-.855)*rig.fit.torsoScale
      assert.ok(underside(0)<top-.01,id+' neck overlap')
    }
  }
})

test('Acaxia neck bridges the collar and jaw during motion',()=>{
  for(const [id,d] of characters){
    if(d.profile.group!=='acaxia')continue
    const {actor,rig,travel}=acaxiaPose(id)
    const neck=rig.body.getObjectByName('neck')
    const face=rig.head.children.find(m=>m.geometry?.userData.columns===64)
    neck.geometry.computeBoundingBox()
    const top=neck.geometry.boundingBox.max.y
    for(let mode=0;mode<3;mode++){
      for(let i=0;i<48;i++){
        const t=mode*4+i/12
        if(mode===2&&i===0)actor.touch(t)
        actor.update(t,{...travel,showcase:mode===0?travel.showcase:undefined,
          amount:mode===1?1:0,stride:t*5})
        actor.root.updateMatrixWorld(true)
        const start=neck.localToWorld(new Vector3(0,.8,0))
        const end=neck.localToWorld(new Vector3(0,top,0))
        const ray=new Raycaster(start,end.clone().sub(start).normalize())
        const hit=ray.intersectObject(face)[0]
        assert.ok(hit&&start.distanceTo(end)-hit.distance>.01,id+' jaw contact at '+t)
        const pivot=rig.body.worldToLocal(rig.head.parent.getWorldPosition(new Vector3()))
        assert.ok(Math.abs(pivot.y-.867)<1e-5,id+' collar clearance')
      }
    }
  }
})

test('Acaxia uses Mone’s scale and neck fit without per-member head enlargement',()=>{
  const base=acaxiaPose('mone').rig
  for(const [id,d] of characters){
    if(d.profile.group!=='acaxia')continue
    const {rig,actor}=acaxiaPose(id)
    assert.deepEqual(rig.fit,base.fit,id)
    assert.equal(rig.head.parent.scale.y,1,id)
    assert.ok(rig.head.position.equals(base.head.position),id)
    assert.ok(Math.abs(actor.height-(base.fit.height+.012*base.fit.torsoScale))<1e-6,id)
  }
})

test('Mone keeps standard head scale and layered hems clear of the ground while walking',()=>{
  const {rig,actor,travel}=acaxiaPose('mone')
  assert.equal(rig.head.parent.scale.y,1)
  assert.ok(Math.abs(rig.fit.height/rig.fit.headHeight-2.4)<1e-6)
  const outer=actor.root.getObjectByName('petalSkirt')
  const inner=actor.root.getObjectByName('roseSkirt')
  const lining=actor.root.getObjectByName('moneLining')
  const pos=new Vector3()
  function low(mesh){
    const p=mesh.geometry.attributes.position
    let y=Infinity
    for(let i=0;i<p.count;i++)y=Math.min(y,pos.fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld).y)
    return y
  }
  const swings=[]
  for(let i=0;i<32;i++){
    actor.update(i/16,{...travel,showcase:undefined,amount:1,stride:i*Math.PI/8})
    actor.root.updateMatrixWorld(true)
    const hem=low(inner)
    assert.ok(hem>.38&&hem<.67, String(hem))
    assert.ok(low(outer)>.10&&low(outer)<hem)
    swings.push(lining.rotation.z)
  }
  assert.ok(Math.max(...swings)-Math.min(...swings)>.001)
})

test('Mone shares the dragon skull while retaining her own eyes and rose dress',()=>{
  const dragon=characters.get('ddddragon'),mone=characters.get('mone')
  assert.deepEqual(skull(mone.face),skull(dragon.face))
  const {actor,rig}=acaxiaPose('mone')
  assert.equal(rig.head.scale.x,dragon.face.headWidth)
  assert.notEqual(mone.face.iris,dragon.face.iris)
  const hem=actor.root.getObjectByName('petalSkirt').geometry.attributes.position
  assert.ok(hem.getY(24)>hem.getY(72)+.25)
})

test('Acaxia tails sweep from anchored roots and the two fox tips stay apart',()=>{
  for(const id of ['hasiyo','siho']){
    const actor=createActor(kit,characters.get(id),{x:0,y:0,z:0,yaw:0,scale:1})
    const tails=actor.joints.get('tail').children
    assert.equal(tails.length,id==='siho'?2:1)
    const range=[]
    for(let i=0;i<72;i++){
      const t=i/12
      actor.update(t,{position:[0,0,0],yaw:0,amount:i<36?0:1,stride:t,weight:0,age:t})
      const tips=tails.map(part=>{
        const root=part.children[0].geometry.attributes.position
        assert.ok(Math.abs(root.getX(0)-.064)<1e-5)
        const tip=part.children.at(-1).geometry.attributes.position
        assert.ok(tip.array.every(Number.isFinite))
        return tip.getX(tip.count-1)
      })
      if(tips.length===2)assert.ok(tips[1]-tips[0]>.5)
      range.push(tips[0])
    }
    assert.ok(Math.max(...range)-Math.min(...range)>.25)
    kit.world.remove(actor.root)
  }
})

test('Village props stay stowed through ordinary gestures and return after the signature',()=>{
  for(const id of ['siho','ziyu','chaerin','kaya','youngyoung']){
    const {actor,rig,travel}=acaxiaPose(id)
    const prop=actor.root.getObjectByName(id==='siho'?'sunStaff':id+'Prop')
    const hand=rig.sides.find(side=>side.gripping)
    const stored=actor.root.getObjectByName('ziyuBeltHilt')
    function check(t,visible){
      actor.update(t,{...travel,age:t,showcase:null})
      assert.equal(prop.visible,visible,id+' at '+t)
      if(hand){
        assert.equal(hand.openPalm.visible,!visible)
        assert.equal(hand.fingers.visible,!visible)
      }
      if(id==='ziyu'){
        assert.equal(stored.visible,!visible)
        assert.equal(stored.parent.name,'ziyuScabbard')
        assert.equal(stored.parent.parent.parent,rig.body)
      }
    }
    for(let i=0;i<120;i++)check(i/10,false)
    actor.touch(12,characters.get(id).intro)
    check(12,false)
    check(12.4,true)
    check(14,true)
    check(15,false)
    actor.touch(16,'wave')
    check(16.5,false)
    kit.world.remove(actor.root)
  }
})

test('Lymslt props occupy the correct palm only during stationary signature poses',()=>{
  for(const [id,d] of characters){
    if(d.profile.group!=='lymslt')continue
    let rig
    const actor=createActor(kit,{...d,dress(k,r){rig=r;return d.dress(k,r)}},
      {x:0,y:0,z:0,scale:.84,yaw:0})
    const prop=actor.root.getObjectByName(id+'Prop')
    const hand=rig.sides[['youngyoung','chaerin'].includes(id)?1:0].wrist
    let t=0
    for(const action of d.reactions){
      actor.touch(t,action)
      for(const amount of [0,.5,1]){
        t+=.41
        actor.update(t,{position:[2,.58,-1],yaw:t,age:t,amount,stride:t,weight:0})
        assert.equal(prop.visible,amount===0&&action===d.intro,id)
        if(!prop.visible)continue
        const point=hand.localToWorld(new Vector3(0,-.053,.02))
        assert.ok(prop.getWorldPosition(new Vector3()).distanceTo(point)<1e-6,id)
      }
    }
    kit.world.remove(actor.root)
  }
})

test('Chaerin plants both feet through fan greetings, dance and reactions',()=>{
  const d=characters.get('chaerin')
  let legs
  const actor=createActor(kit,{...d,dress(k,r){legs=r.sides;return d.dress(k,r)}},
    {x:0,y:0,z:0,scale:1,yaw:0})
  let t=0
  for(const situation of [{showcase:'fan'},{at:'dance'},{at:'stage'},...d.reactions.map(action=>({action}))]){
    if(situation.action)actor.touch(t,situation.action)
    for(let i=0;i<36;i++){
      actor.update(t,{position:[0,0,0],yaw:0,amount:0,stride:0,weight:situation.at?1:0,age:i/12,...situation})
      for(const {ankle,sign} of legs){
        const p=ankle.getWorldPosition(new Vector3())
        assert.ok(p.distanceTo(new Vector3(.1*sign,.15,0))<1e-6,JSON.stringify({situation,p}))
      }
      t+=1/12
    }
  }
  kit.world.remove(actor.root)
})

for(const id of ['kaya','yui']){
  test(id+' smiles at rest, walking and in the signature pose',()=>{
    const design=characters.get(id),p={}
    for(const mode of ['rest','walk','pose']){
      const travel={position:[0,0,0],yaw:0,amount:mode==='walk'?1:0,stride:.5,weight:0,age:0,
        showcase:mode==='pose'?design.intro:null}
      design.behavior(1,{touched:-100,travel},p)
      assert.equal(p.pout,0)
      assert.ok(p.smile>=(mode==='pose'?1:.75))
    }
  })
}

test('Lymslt shoulders follow the jacket and tools clear level ground throughout each gesture',()=>{
  for(const [id,d] of characters){
    if(d.profile.group!=='lymslt')continue
    let rig
    const actor=createActor(kit,{...d,dress(k,r){rig=r;return d.dress(k,r)}},
      {x:0,y:0,z:0,scale:1,yaw:0})
    const prop=actor.root.getObjectByName(id+'Prop')
    const hand=rig.sides.find(part=>part.gripping)
    const free=rig.sides.find(part=>!part.gripping)
    const extent=new Vector3(),start=new Vector3()
    let motion=0
    const bottom={youngyoung:-1.023,kaya:-.966,ziyu:-.784,chaerin:-.19}[id]
    for(let i=0;i<160;i++){
      const t=i/20,walking=i>=120
      actor.update(t,{position:[0,0,0],yaw:t,age:t,amount:walking?1:0,stride:2*t,
        weight:i>=80&&!walking?1:0,at:i>=80&&!walking?'stage':null,showcase:i<80?d.intro:null})
      for(const part of rig.sides){
        const shoulder=rig.body.localToWorld(new Vector3(part.sign*.183/.77,.742,0))
        assert.ok(shoulder.distanceTo(part.arm.getWorldPosition(extent))<.061,id)
      }
      assert.equal(prop.visible,!walking,id)
      if(walking)continue
      const wrist=hand.wrist.getWorldPosition(extent)
      assert.ok(wrist.distanceTo(prop.getWorldPosition(new Vector3()))<.072,id)
      const tip=prop.localToWorld(extent.set(0,bottom,0))
      assert.ok(tip.y>0,id+' at '+t+' tip '+tip.y)
      if(id==='ziyu'){
        const point=actor.root.worldToLocal(tip)
        assert.ok(point.x<prop.position.x-.025 && point.x>prop.position.x-.27,'sword angle')
      }
      if(id==='chaerin'){
        const hinge=prop.getObjectByName('fanHinge')
        const pivot=actor.root.worldToLocal(hinge.getWorldPosition(new Vector3()))
        assert.ok(pivot.y>prop.position.y+.07 && pivot.x>prop.position.x,'fan above fingers')
      }
      if(i<80){
        const point=actor.root.worldToLocal(free.wrist.getWorldPosition(extent))
        if(!i)start.copy(point)
        motion=Math.max(motion,start.distanceTo(point))
      }
    }
    assert.ok(motion>.067,id+' gesture travel '+motion)
    kit.world.remove(actor.root)
  }
})

import {createVisitProps} from '../village/visitProps.js'
import {handheld,occupiedHand,taskLabel} from '../village/facilities.js'

test('each resident uses the available palm at all nine handheld activities',()=>{
  const world=new Group()
  const update=createVisitProps({...kit,world,box:kit.oval,ball:kit.oval})
  const visitors=[]
  for(const [id,d] of characters){
    const actor=createActor({...kit,world},d,{x:0,y:0,z:0,scale:.83,yaw:0})
    const occupied=occupiedHand(d)
    for(const [k,at] of handheld.entries()){
      const t=10+k*5
      const activity=d.routine.activities[at]
      const state={position:[2,1,-3],at,activity,yaw:.91,amount:0,stride:0,weight:1,age:activity.duration*.5}
      actor.update(t,state)
      update([{actor,state,occupied}],[],10,null)
      const prop=world.getObjectByName(at+'Visit')
      assert.ok(prop.visible&&prop.position.toArray().every(Number.isFinite),id+' '+at)
      const hand=actor.palm(occupied?-occupied:1,new Vector3())
      if(!occupied)hand.lerp(actor.palm(-1,new Vector3()),.5)
      assert.ok(prop.position.distanceTo(hand)<.09,id+' '+at)
      assert.notEqual(taskLabel({...state,age:0}),taskLabel(state))
      if(at==='tea'&&visitors.length<2)visitors.push({actor,state,occupied})
      actor.touch(t+1,'wave')
      actor.update(t+1.5,state)
      update([{actor,state,occupied}],[],11.5,null)
      assert.equal(prop.visible,false)
    }
  }
  for(const [i,v] of visitors.entries()){
    v.state.position[0]=i*2
    v.actor.update(60,v.state)
  }
  update(visitors,[],16,null)
  const cups=world.children.filter(x=>x.name==='teaVisit'&&x.visible)
  assert.equal(cups.length,2)
  assert.ok(cups[0].position.distanceTo(cups[1].position)>1)
  update([],[],17,null)
  assert.ok(cups.every(x=>!x.visible))
})

test('group cues keep all fourteen rigs finite through the bow and a tap',()=>{
  for(const [id,d] of characters){
    const actor=createActor(kit,d,{x:0,y:0,z:0,yaw:0,scale:1})
    const ensemble={group:d.profile.group??'honeyz',index:1,count:d.profile.group==="lymslt"?4:5,lead:d.profile.lead}
    for(const age of [1,3,5.5,7,10.8,12,15.5,17,18.5]){
      if(age===7)actor.touch(age)
      actor.update(age,{position:[0,0,0],yaw:0,amount:0,stride:0,slope:0,weight:1,age,
        at:'stage',activity:d.routine.activities.stage,ensemble})
      actor.root.updateMatrixWorld(true)
      actor.root.traverse(node=>assert.ok(node.matrixWorld.elements.every(Number.isFinite),id+' '+age))
    }
  }
})

test('deferred resident poses resume when the camera turns back',async()=>{
 const {placeResidents}=await import('../village/residents.js')
 const {PerspectiveCamera}=await import('three')
 const group=placeResidents(kit,placements.slice(0,1),new Set())
 const camera=new PerspectiveCamera(65,1,.1,300)
 camera.position.set(0,3,100)
 camera.lookAt(0,3,200)
 group.update(1,false,true)
 group.adjustDetail(camera)
 assert.equal(group.views[0].root.visible,false)
 camera.lookAt(0,3,0)
 group.update(2,false,true)
 group.adjustDetail(camera)
 assert.equal(group.views[0].root.visible,true)
})

test('pet framing does not require a second human speaker',async()=>{
  const {placeResidents}=await import('../village/residents.js')
  const {createPlaymates}=await import('../village/playmates.js')
  const group=placeResidents(kit,placements.filter(p=>p.id==='aya'),new Set())
  const visit=createPlaymates([{kind:'rabbit',home:new Vector3(-19.6,1.05,4.12),shade:{},touched:-10}])
  for(const t of [5,6,7])group.update(t,false,false,visit)
  assert.ok(group.views[0].paired)
  assert.ok(group.views[0].camera.every(Number.isFinite))
  assert.equal(group.speaker('aya').id,'aya')
  assert.equal(group.meetings.length,0)
})

test('all residents can rest with grounded feet and put away the seat to walk',()=>{
  for(const [id] of characters){
    const {actor,rig,travel}=acaxiaPose(id)
    const seat=actor.root.getObjectByName('winterSeat')
    const idle={...travel,showcase:null}
    actor.update(0,idle)
    const ankles=rig.sides.map(s=>s.ankle.getWorldPosition(new Vector3()).y)
    for(const motion of ['sit','nap','stretch','scan']){
      for(const age of [.3,1.7,3.9]){
        actor.update(age,{...idle,pause:{motion,age,life:true}})
        assert.equal(seat.visible,['sit','nap'].includes(motion),id)
        rig.sides.forEach((s,i)=>{
          const y=s.ankle.getWorldPosition(new Vector3()).y
          assert.ok(Math.abs(y-ankles[i])<.002,id+' '+motion+' '+y)
        })
      }
    }
    actor.update(5,{...idle,moving:true,amount:1})
    assert.equal(seat.visible,false)
    kit.world.remove(actor.root)
  }
})

test('a skipped pose preserves movement, effects and immediate fan reactions',()=>{
  const {actor,travel}=acaxiaPose('chaerin')
  const state={...travel,showcase:null,position:[2,.5,3],weight:.8}
  actor.update(1,state,false)
  assert.deepEqual(actor.root.position.toArray(),state.position)
  assert.equal(state.effectWeight,.8)
  actor.touch(1.1,characters.get('chaerin').intro)
  actor.update(1.5,state,false)
  assert.ok(actor.root.getObjectByName('chaerinProp').visible)
  assert.equal(state.effectWeight,0)
  const root=actor.root
  root.updateMatrixWorld(true)
  const child=root.children[0],x=child.matrixWorld.elements[12]
  root.visible=false
  root.position.x+=7
  root.updateMatrixWorld(true)
  assert.equal(child.matrixWorld.elements[12],x)
  root.visible=true
  root.updateMatrixWorld(true)
  assert.ok(Math.abs(child.matrixWorld.elements[12]-x-7)<1e-6)
  kit.world.remove(root,actor.shadow)
})
