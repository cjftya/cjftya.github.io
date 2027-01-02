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

test('Silk stays pinned at the seams and follows gestures, then recovers after a time jump',async()=>{
  const {createActor}=await import('./rig.js')
  const {Vector3}=await import('three')
  const actor=createActor(kit,originalCharacters.get('aurelia'),{x:3,y:0,z:1,yaw:.6,scale:.87})
  const bells=[],skins=[]
  actor.root.traverse(n=>{
    if(n.name==='bell')bells.push(n)
    if(!n.isSkinnedMesh)return
    skins.push(n)
    const {skinWeight:w,skinIndex:ids}=n.geometry.attributes
    for(let i=0;i<w.count;i++){
      const sum=w.getX(i)+w.getY(i)+w.getZ(i)+w.getW(i)
      assert.ok(Math.abs(sum-1)<1e-5)
      for(let j=0;j<4;j++)assert.ok(ids.getComponent(i,j)<n.skeleton.bones.length)
    }
  })
  assert.equal(bells.length,2)
  const bell=bells[1],tip=bell.getObjectByName('bell_3')
  const lining=bell.children.find(m=>m.isSkinnedMesh)
  const start=tip.position.clone(),v=new Vector3()
  const travel={position:[3,0,1],yaw:.6,weight:1,stride:0,amount:0,age:0,at:'stage'}
  actor.touch(0,'wave')
  let excursion=0
  for(let frame=1;frame<=90;frame++){
    actor.update(frame/60,travel)
    actor.root.updateMatrixWorld(true)
    excursion=Math.max(excursion,tip.position.distanceTo(start))
    assert.ok(tip.position.length()<.26)
    for(const skin of skins){
      skin.getVertexPosition(0,v)
      assert.ok(Number.isFinite(v.length()))
    }
    lining.getVertexPosition(0,v)
    assert.ok(v.distanceTo(new Vector3().fromBufferAttribute(lining.geometry.attributes.position,0))<1e-5)
  }
  assert.ok(excursion>.05)
  actor.update(18,travel)
  assert.ok(tip.position.length()<.26)
  actor.root.removeFromParent()
})

test('Imported locks have separate weighted tips that settle at 30, 60 and 120 Hz',async()=>{
  const {readFile}=await import('node:fs/promises')
  const {Group,Mesh,BufferGeometry,BufferAttribute,Vector3}=await import('three')
  const {hairMotion}=await import('./roster/aurelia/silk.js')
  const data=await readFile(new URL('../../../projects/jelly-xmas/aurelia.glb',import.meta.url))
  const length=data.readUInt32LE(12)
  const gltf=JSON.parse(data.toString('utf8',20,20+length))
  const primitive=gltf.meshes.find(m=>m.name==='Waves').primitives[0]
  function attribute(id,size){
    const a=gltf.accessors[id],view=gltf.bufferViews[a.bufferView]
    const offset=data.byteOffset+28+length+(view.byteOffset||0)+(a.byteOffset||0)
    const Type={5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[a.componentType]
    return new BufferAttribute(new Type(data.buffer,offset,a.count*size),size)
  }
  // Positive signed volume detects reversed winding across a whole hair mesh.
  for(const mesh of gltf.meshes){
    const part=mesh.primitives[0],pos=attribute(part.attributes.POSITION,3)
    const ids=attribute(part.indices,1).array
    const a=new Vector3(),b=new Vector3(),c=new Vector3()
    let volume=0
    for(let i=0;i<ids.length;i+=3){
      a.fromBufferAttribute(pos,ids[i])
      b.fromBufferAttribute(pos,ids[i+1])
      c.fromBufferAttribute(pos,ids[i+2])
      volume+=a.dot(b.cross(c))
    }
    assert.ok(volume>0,mesh.name+' winding')
  }
  const g=new BufferGeometry().setAttribute('position',attribute(primitive.attributes.POSITION,3))
  g.setIndex(attribute(primitive.indices,1))
  for(const fps of [30,60,120]){
    const back=new Group(),mesh=new Mesh(g)
    mesh.name='Aurelia_Waves'
    mesh.scale.setScalar(395)
    back.add(mesh)
    const update=hairMotion(back),skin=back.getObjectByName(mesh.name)
    const {skinIndex:id,skinWeight:w}=skin.geometry.attributes
    const tips=new Set()
    for(let i=0;i<id.count;i++){
      if(w.getZ(i)>.25)tips.add(id.getZ(i))
      if(g.attributes.position.getY(i)>0)assert.equal(w.getX(i),1)
    }
    assert.ok(tips.size>=10,'active tip groups '+tips.size)
    const pose={scan:0,trail:0,swing:0,tilt:0,swayLag:0,walk:0}
    update(0,pose)
    const angles=()=>[...tips].map(i=>skin.skeleton.bones[i].rotation.z)
    for(let i=1;i<=2*fps;i++){
      const moving=i<=fps/2
      update(i/fps,{...pose,trail:moving ? .2 : 0,swing:moving ? .8 : 0})
      if(i===Math.round(.1*fps))assert.ok(Math.max(...angles())-Math.min(...angles())>.015)
    }
    assert.ok(angles().every(v=>Math.abs(v)<.01))
  }
})

test('Cuff and train respond at different rates and settle after braking',async()=>{
  const {createActor}=await import('./rig.js')
  const actor=createActor(kit,originalCharacters.get('aurelia'),{x:0,y:0,z:0,yaw:0,scale:1})
  const cuff=actor.root.getObjectsByProperty('name','bell')[1]
  const mid=cuff.getObjectByName('bell_1'),tip=cuff.getObjectByName('bell_3')
  const skirt=actor.root.getObjectByName('aureliaTrain')
  const panel=skirt.getObjectByName('aureliaTrain_1'),hem=skirt.getObjectByName('aureliaTrain_4')
  let cuffLag=0,hemLag=0
  actor.touch(0,'wave')
  for(let i=0;i<=240;i++){
    const t=i/60,walk=t>1&&t<2.5
    actor.update(t,{position:[0,0,0],yaw:0,weight:1,stride:2*t,amount:walk?1:0,
      age:4,at:walk?null:'stage',moving:walk})
    cuffLag=Math.max(cuffLag,Math.abs(mid.position.x/.019-tip.position.x/.148))
    hemLag=Math.max(hemLag,Math.abs(panel.position.z-hem.position.z))
    assert.ok(hem.position.length()<120)
  }
  assert.ok(cuffLag>.1&&hemLag>10)
  assert.ok(hem.position.length()<.1)
  actor.root.removeFromParent()
})

test('Aurelia keeps the stance ankle planted through eight steps with shoulder follow-through',async()=>{
  const {createActor}=await import('./rig.js')
  const {Vector3}=await import('three')
  const design=originalCharacters.get('aurelia')
  let sides
  const actor=createActor(kit,{...design,dress(k,rig){
    sides=rig.sides
    return design.dress(k,rig)
  }},{x:0,y:0,z:0,yaw:0,scale:1})
  const length=design.routine.gait.length
  for(let k=0;k<=240;k++){
    const stride=.5+k/30,i=Math.floor(stride)
    const amount=Math.min(1,k/18,(240-k)/18)
    actor.update(k/90,{position:[0,0,(stride-.5)*length],stride,steps:8,stepLength:length,amount,yaw:0,weight:0,age:0})
    const stance=sides[i%2]
    const foot=stance.ankle.getWorldPosition(new Vector3())
    assert.ok(foot.distanceTo(new Vector3(stance.sign*.1,.15,i*length))<1e-5,'stance '+foot.toArray())
  }
  actor.root.removeFromParent()
})

test('Hair follows turns across the yaw seam, clears contact and resets after a time jump',async()=>{
  const {Group,Mesh,BufferGeometry,Float32BufferAttribute}=await import('three')
  const {hairMotion,fringeMotion}=await import('./roster/aurelia/silk.js')
  const root=new Group(),back=new Group(),front=new Group(),hand=new Group(),collar=new Group()
  root.add(back,front,hand,collar)
  back.scale.setScalar(1/395)
  collar.name='mantle'
  hand.name='aureliaWrist'
  function strand(parent,name,vertices){
    const g=new BufferGeometry().setAttribute('position',new Float32BufferAttribute(vertices,3))
    g.setIndex([0,1,2])
    const m=new Mesh(g)
    m.name=name
    parent.add(m)
  }
  strand(back,'Aurelia_Waves',[143,0,10,180,-405,50,206,-630,40])
  strand(front,'Aurelia_Fringe',[.13,.4,.4,.4,-.12,.4,.43,-.28,.37])
  const rear=hairMotion(back,root),bangs=fringeMotion(front,root)
  const fringe=front.getObjectByName('Aurelia_Fringe')
  assert.equal(fringe.geometry.attributes.skinWeight.getX(0),1)
  const bones=back.getObjectByName('Aurelia_Waves').skeleton.bones
  assert.equal(bones.length,37)
  const cheek=fringe.skeleton.bones[4]
  const pose={scan:0,trail:0,swing:0,tilt:0,swayLag:0,walk:0}
  function update(t,yaw){
    root.rotation.y=yaw
    const lag=rear(t,pose)
    bangs(t,pose,lag)
    return lag
  }
  hand.position.set(.43,-.21,.37)
  collar.position.set(180/395,-405/395,50/395)
  update(0,Math.PI-.02)
  assert.ok(bones.some(b=>b.position.z< -20))
  assert.ok(cheek.position.y>.04)
  const lag=update(1/60,-Math.PI+.02)
  assert.ok(lag<0&&lag>-.041)
  hand.position.y=collar.position.y=-3
  for(let i=2;i<=100;i++)update(i/60,-Math.PI+.02)
  assert.ok(bones.every(b=>Math.abs(b.position.z)<.01))
  assert.ok(cheek.position.y<.01)
  assert.equal(update(10,0),0)
})

for(const id of ['aurelia','igna'])test(id+' — Both palms and fingers clear the skirt and bell cuffs throughout a walking cycle',async()=>{
  const {createActor}=await import('./rig.js')
  const {Vector3,Raycaster,DoubleSide}=await import('three')
  const design=originalCharacters.get(id)
  let sides
  const actor=createActor(kit,{...design,dress(k,rig){
    sides=rig.sides
    return design.dress(k,rig)
  }},{x:0,y:0,z:0,yaw:0,scale:1})
  const ray=new Raycaster(),meshes=[],hands=new Set()
  for(const name of ['bell','upperSilk','aureliaTrain','aureliaWrist']){
    for(const group of actor.root.getObjectsByProperty('name',name))group.traverse(node=>{
      if(!node.isMesh)return
      node.material.side=DoubleSide
      if(name==='aureliaWrist')hands.add(node)
      meshes.push(node)
    })
  }
  for(let frame=0;frame<90;frame++){
    const t=frame/60
    actor.update(t,{position:[0,0,0],yaw:0,weight:1,stride:2*t,amount:1,age:4,at:null,moving:true})
    if(frame<30||frame%3)continue
    actor.root.updateMatrixWorld(true)
    for(const mesh of meshes)if(mesh.isSkinnedMesh){
      mesh.skeleton.update()
      mesh.boundingSphere=null
    }
    for(const {sign,wrist,fingers} of sides){
      const palm=wrist.localToWorld(new Vector3(0,-.055,.01))
      const finger=fingers.localToWorld(new Vector3(sign*.017,-.05,0))
      for(const point of [palm,finger])for(const slope of [0,.25]){
        const dir=new Vector3(0,slope,1).normalize()
        ray.set(point.clone().addScaledVector(dir,2),dir.negate())
        assert.ok(hands.has(ray.intersectObjects(meshes,false)[0]?.object),'hand '+sign+' frame '+frame)
      }
    }
  }
  actor.root.removeFromParent()
})

test('Crown is closed and every triangle clears the inner scalp ellipsoid',async()=>{
  const {hairCrown}=await import('./roster/aurelia/crown.js')
  const {Vector3}=await import('three')
  const mesh=hairCrown(),g=mesh.geometry
  const edges=new Map(),indices=g.index.array
  function vertex(i){
    const v=new Vector3().fromBufferAttribute(g.attributes.position,i)
    return v.set(v.x/201,(v.y-40)/166,(v.z+42)/184)
  }
  for(let i=0;i<indices.length;i+=3){
    const [a,b,c]=indices.subarray(i,i+3)
    for(const [u,v] of [[a,b],[b,c],[c,a]]){
      const key=u+':'+v
      assert.ok(!edges.has(key),'duplicate directed edge '+key)
      edges.set(key,v+':'+u)
    }
    // A supporting plane outside the unit sphere keeps the entire
    // face clear, including the middle of each triangle.
    const p=vertex(a),normal=vertex(b).sub(p).cross(vertex(c).sub(p)).normalize()
    assert.ok(normal.dot(p)>1,'inward or intersecting crown face '+i/3)
  }
  for(const reverse of edges.values())assert.ok(edges.has(reverse),'open seam '+reverse)
  g.dispose()
  mesh.material.dispose()
})

test('Aurelia counter-rotates both halo layers at rest and carries the light through a walk',async()=>{
  const {createActor}=await import('./rig.js')
  const {Sprite,SpriteMaterial}=await import('three')
  const glow=(parent,color,x,y,z,size,opacity)=>{
    const node=new Sprite(new SpriteMaterial({color,opacity}))
    parent.add(node)
    node.position.set(x,y,z)
    node.scale.setScalar(size)
    return node
  }
  const actor=createActor({...kit,glow},originalCharacters.get('aurelia'),{x:0,y:0,z:0,yaw:0,scale:1})
  const outer=actor.root.getObjectByName('haloStars'),inner=actor.root.getObjectByName('haloGems')
  const aura=actor.root.getObjectByName('celestialAura'),crest=actor.root.getObjectByName('celestialCrest')
  assert.equal(aura.parent,actor.root)
  const initial=crest.material.opacity
  for(let i=1;i<=48;i++){
    const t=i/2,walking=i>24
    const lastOuter=outer.rotation.z,lastInner=inner.rotation.z
    actor.update(t,{position:[t,0,0],yaw:0,weight:1,stride:t*2,amount:+walking,age:t,at:walking?null:'stage',moving:walking})
    assert.ok(outer.rotation.z<lastOuter&&inner.rotation.z>lastInner)
    if(i===3)assert.ok(Math.abs(crest.material.opacity-initial)>.1)
    actor.root.traverse(node=>{
      if(!node.isSprite)return
      assert.ok(node.material.opacity>=0&&node.material.opacity<=1)
      assert.ok(Number.isFinite(node.position.length())&&node.scale.x>0)
    })
  }
  assert.ok(Math.abs(outer.rotation.z+2*Math.PI)<1e-6)
  actor.root.removeFromParent()
})

test('Aurelia seal is readable from either side with two independent layers',async()=>{
  const {createActor}=await import('./rig.js')
  const actor=createActor(kit,originalCharacters.get('aurelia'),{x:0,y:0,z:0,yaw:0,scale:1})
  for(const [layer,parent] of [['haloCrown','haloStars'],['haloCompass','haloGems']]){
    const mesh=actor.root.getObjectByName(layer)
    assert.equal(mesh.parent.name,parent)
    const g=mesh.geometry,indices=g.index.array
    assert.ok(g.attributes.position.array.every(Number.isFinite))
    assert.equal(g.attributes.color.count,g.attributes.position.count)
    for(let i=0;i<indices.length;i+=12){
      for(let j=0;j<6;j+=3){
        assert.equal(indices[i+j],indices[i+j+8])
        assert.equal(indices[i+j+1],indices[i+j+7])
        assert.equal(indices[i+j+2],indices[i+j+6])
      }
    }
  }
  actor.root.removeFromParent()
})
