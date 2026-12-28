import test from 'node:test'
import assert from 'node:assert/strict'
import {Group,Vector3} from 'three'
import {characters} from '../characters/registry.js'
import {createActor} from '../characters/rig.js'
import {kit} from '../characters/testKit.js'
import {festival} from './festival.js'

// Use the director's real casting, timing, and cue assignment. Only the
// walk to the stage is stubbed. Sample the wrists after all accessory IK.
function stage(){
  const scene={...kit,world:new Group()}
  const people=Array.from(characters,([id,design])=>{
    const person={id,design,plan:{invite(){},dismiss(){},onStage:()=>true},
      base:{age:0},state:{at:'stage',position:[0,0,0],yaw:0,slope:0,amount:0,stride:0,
        activity:design.routine.activities.stage}}
    person.actor=createActor(scene,{...design,behavior(t,state,p){
      design.behavior(t,state,p)
      person.pose=p
    }},{x:0,y:0,z:0,yaw:0,scale:1})
    person.prop=person.actor.root.getObjectByName(id+'Prop')
    return person
  })
  return festival(people,{frontFree:()=>true})
}

function play(fps,offset,tap=false,tapAt=.8){
  const director=stage(),seen=new Set()
  let now=4
  for(let group=0;group<3;group++){
    director.step(now)
    const event=director.current
    const {cast,start}=event
    for(const p of cast)delete p.state.pause
    const hands=cast.map(()=>[new Vector3(),new Vector3()])
    const point=new Vector3()
    const gestures=new Set()
    const scores=new Map(cast.map(p=>[p.id,{accent:0,signature:0,prop:0,vocal:0}]))
    for(let frame=1;frame<33*fps;frame++){
      const time=start+frame/fps+offset
      director.step(time)
      director.render()
      const {solo,age}=event
      for(const [i,person] of cast.entries()){
        const {actor,state,id,pose}=person
        const slot=solo?.member===person
        if(tap&&slot&&Math.round(solo.local*fps)===Math.round(tapAt*fps))actor.touch(time,'wave')
        actor.update(time,state)
        for(const side of [0,1]){
          const prev=hands[i][side]
          actor.palm(side?1:-1,point)
          // Bound the frame delta in world units per second, including cuts
          // exactly on a zero-weight key and the reversal of the ripple.
          if(frame>1&&!(prev.distanceTo(point)*fps<7.5))
            assert.fail(`${id} wrist ${side} at ${age}s (${fps} fps, offset ${offset}): ${prev.distanceTo(point)}`)
          prev.copy(point)
        }
        if(tap){
          if(slot&&solo.local>tapAt+.38&&solo.local<tapAt+.48)assert.ok(pose.wave>1&&pose.accent===0,id)
          if(age>17)assert.equal(pose.reactionWeight,0)
          continue
        }
        if(!slot){
          assert.equal(pose.propPose,0,id)
          continue
        }
        seen.add(id)
        // Relative wrist height must actually change sides after the arm solve.
        const height=hands[i][1].y-hands[i][0].y
        if((id==='yui'||id==='ziyu')&&solo.weight===1)assert.equal(pose.lift,0,id)
        if(id==='yui'&&pose.accent>.95&&Math.abs(height)>.16){
          assert.ok(pose.sway*height<0)
          gestures.add(Math.sign(height))
        }
        if(id==='rose'&&pose.accent>.95&&Math.abs(height)>.085)gestures.add(Math.sign(height))
        if(id==='rose'&&solo.local>1.53&&solo.local<1.63)
          assert.ok(pose.special>.95&&pose.accent===0&&hands[i][1].x>.42)
        if(id==='ziyu'&&solo.local>1.08&&solo.local<1.23)
          assert.ok(pose.blink<.01&&pose.sing>.95&&pose.special===0)
        if(id==='ziyu'&&solo.local>2&&solo.local<2.13)
          assert.ok(pose.sing===0&&pose.special>.95&&pose.vowel===0)
        const counts=scores.get(id)
        if(pose.accent>.01)counts.accent++
        if(pose.sing>.01)counts.vocal++
        if(Math.max(pose.signature??0,pose.claw??0,pose.special??0)>.9)counts.signature++
        if(person.prop?.visible)counts.prop++
        if(id==='yui'&&solo.local>.4&&solo.local<1.2){
          assert.ok(pose.accent>.95&&pose.signature===0)
        }
        if(id==='yui'&&solo.local>1.55&&solo.local<1.63)
          assert.ok(pose.accent===0&&pose.signature>.95)
      }
    }
    if(!tap){
      if(event.group!=='lymslt')assert.equal(gestures.size,2,event.group)
      for(const [id,count] of scores){
        assert.ok(count.signature>0,id)
        if(id==='yui')assert.ok(count.accent>=1.4*fps)
        if(['aya','ohwayo','ziyu'].includes(id))assert.ok(count.vocal>1.8*fps,id)
        if(id==='ziyu')assert.equal(count.prop,0)
        if(['chaerin','kaya','youngyoung'].includes(id))assert.ok(count.prop>fps,id)
      }
    }
    director.step(start+33)
    now=start+93
  }
  if(!tap)assert.equal(seen.size,characters.size)
}

for(const fps of [30,60])for(const offset of [0,.007])
  test(`all casts blend through solo and encore at ${fps} fps + ${offset}s`,()=>play(fps,offset))
test('a tap during each solo smoothly hands control back to the ensemble',()=>play(60,0,true))

test('Honeyz pass the lead, separate vocal phrases and release the claws ahead of the tail',()=>{
  const d=stage()
  d.step(4)
  const event=d.current
  for(const p of event.cast)delete p.state.pause
  const sample=(age,id)=>{
    const t=event.start+age
    d.step(t)
    d.render()
    const person=event.cast.find(p=>p.id===id)
    person.actor.update(t,person.state)
    const [left,right]=[-1,1].map(s=>{
      const v=new Vector3()
      person.actor.palm(s,v)
      return v
    })
    return {...person.pose,left,right}
  }
  const wave=sample(3.5,'churros'),pass=sample(4.6,'churros')
  assert.ok(wave.right.y>wave.left.y+.35&&wave.wink>.9)
  assert.ok(pass.left.x<-.55&&pass.look<-.9&&pass.sway<wave.sway)
  const fold=sample(5.4,'aya'),open=sample(6.62,'aya')
  assert.ok(fold.right.distanceTo(fold.left)<.22&&open.nod<fold.nod-.15)
  assert.ok(open.right.x>.45&&Math.abs(open.left.x)<.15)
  const belt=sample(8.1,'ohwayo'),close=sample(8.63,'ohwayo')
  assert.ok(belt.right.x-belt.left.x>1.1&&close.nod>belt.nod+.24)
  assert.ok(belt.laugh===0&&close.laugh===0&&belt.sing>.99)
  const coil=sample(9.4,'ddddragon'),claws=sample(10.12,'ddddragon')
  assert.ok(coil.claw===0&&claws.claw>.95)
  assert.ok(claws.left.y>coil.left.y+.15&&claws.right.y>coil.right.y+.15)
  const lag=sample(10.75,'ddddragon')
  assert.ok(lag.claw===0&&lag.tailSweep>.7)
  assert.equal(sample(11.05,'ddddragon').tailSweep,0)
  const first=sample(11.4,'yui'),second=sample(12.02,'yui'),cheek=sample(12.6,'yui')
  assert.ok(first.right.y>first.left.y+.3&&second.left.y>second.right.y+.3)
  assert.ok(cheek.wink>.95&&cheek.right.y<1.4)
})

test('Acaxia cue, bloom, invitation, point and blessing survive the final arm solve',()=>{
  const d=stage()
  d.step(4)
  d.step(38)
  d.step(98)
  const event=d.current
  assert.equal(event.group,'acaxia')
  for(const person of event.cast)delete person.state.pause
  function sample(age,id){
    const t=event.start+age
    d.step(t)
    d.render()
    const {actor,state,pose, id:current}=event.solo.member
    assert.equal(current,id)
    actor.update(t,state)
    const left=new Vector3(),right=new Vector3()
    actor.palm(-1,left)
    actor.palm(1,right)
    return {...pose,left,right,actor}
  }
  const first=sample(3.4,'hasiyo'),second=sample(3.85,'hasiyo'),cue=sample(4.55,'hasiyo')
  assert.ok(first.look<-.7&&second.look>.9&&Math.abs(cue.look)<.1)
  assert.ok(second.left.y<1&&cue.left.x<-.46&&cue.left.y>1.26)
  const bud=sample(5.4,'mone'),bloom=sample(6.14,'mone'),lower=sample(6.62,'mone')
  assert.ok(bud.left.distanceTo(bud.right)<.21&&bloom.right.x-bloom.left.x>.68)
  for(const hand of ['left','right']){
    assert.ok(bloom[hand].y-lower[hand].y>.19&&lower[hand].z>.26)
  }
  const keys=sample(7.4,'rose'),invite=sample(8.55,'rose')
  assert.ok(keys.nod>.1&&invite.right.x>.53&&Math.abs(invite.look)<.05)
  const dip=sample(9.4,'popo'),point=sample(9.88,'popo'),wink=sample(10.45,'popo')
  assert.ok(dip.crouch>.08&&dip.special===0&&point.left.z>.36&&point.wink<.01)
  assert.ok(wink.wink>.95&&wink.left.z>.36&&wink.lift===0)
  const start=sample(11.4,'siho')
  const rod=start.actor.root.getObjectByName('sunStaff')
  const axis=rod.quaternion.clone(),origin=rod.position.clone()
  assert.ok(start.blink<.05&&start.nod>.16)
  for(let i=25;i<=98;i++){
    const p=sample(11+i/60,'siho')
    assert.ok(rod.visible&&axis.angleTo(rod.quaternion)<.001&&origin.distanceTo(rod.position)<.001)
    for(const palm of [p.left,p.right]){
      const v=rod.worldToLocal(palm)
      assert.ok(Math.hypot(v.x,v.z)<.035)
    }
    if(i===65)assert.ok(p.blink>.95&&p.nod<-.06)
  }
})

test('tapping a fully presented prop hands the wrist back to the wave',()=>play(60,.007,true,1.9))

test('Lymslt soloists trade two beats, plant their feet and stow tools before the handoff',()=>{
  const d=stage()
  for(const start of [4,98]){d.step(start);d.step(start+34)}
  d.step(192)
  const event=d.current
  assert.equal(event.group,'lymslt')
  for(const person of event.cast)delete person.state.pause
  const axes=new Map(),beats=new Set()
  for(let frame=1;frame<=10*60;frame++){
    const t=event.start+3+frame/60
    d.step(t)
    d.render()
    for(const person of event.cast){
      const {actor,state,id,pose,prop}=person
      actor.update(t,state)
      const local=event.solo?.member===person?event.solo.local:0
      if(!local||local>2.37)assert.equal(prop.visible,false,id)
      if(!local)continue
      if(local>.35&&local<2.15)assert.equal(pose.lift,0,id)
      if(id==='ziyu'){
        assert.ok(!prop.visible&&actor.root.getObjectByName('ziyuBeltHilt').visible)
        continue
      }
      if(id==='youngyoung'){
        if(local>.35&&local<.45)assert.ok(pose.nod>.16)
        if(local>1.95&&local<2.12)assert.ok(pose.look<-.85)
      }else{
        if(local<1.23)assert.equal(prop.visible,false,id)
        if((local>.36&&local<.39)||(local>.79&&local<.82)){
          const sign=local<.54?1:-1
          assert.ok(pose.sway*sign*(id==='chaerin'?1:-1)>.045)
          beats.add(id+sign)
        }
        if(prop.visible)assert.ok(Math.abs(pose.sway)<.001)
      }
      if(local>1.4&&local<2.15)assert.ok(prop.visible,id)
      if(!prop.visible)continue
      const point=new Vector3()
      actor.palm(id==='kaya'?-1:1,point)
      assert.ok(point.distanceTo(prop.position)<.014,id)
      if(id==='chaerin'){
        const fan=prop.getObjectByName('fanHinge')
        const width=Math.abs(fan.children[2].rotation.z)
        if(local>1.9&&local<2.04)assert.ok(width>1)
        if(local>2.27)assert.ok(width<.23)
      }else{
        if(!axes.has(id))axes.set(id,prop.quaternion.clone())
        assert.ok(axes.get(id).angleTo(prop.quaternion)<.001,[id,local,pose.trail,pose.stageGrip,prop.rotation.y].join())
        assert.ok(prop.localToWorld(point.set(0,id==='kaya'?-.966:-1.023,0)).y>0)
      }
    }
  }
  assert.equal(axes.size,2)
  assert.equal(beats.size,4)
})

test('partners follow the real stage order and keep the supporting hands quiet',()=>{
  const d=stage()
  function sample(age,ids){
    const e=d.current,t=e.start+age
    d.step(t)
    d.render()
    return ids.map(id=>{
      const {actor,state,pose,prop}=e.cast.find(p=>p.id===id)
      actor.update(t,state)
      const l=new Vector3(),r=new Vector3()
      actor.palm(-1,l);actor.palm(1,r)
      return {...pose,width:r.x-l.x,tool:prop?.visible}
    })
  }
  const duet=['aya','ohwayo'],dance=['chaerin','kaya']
  d.step(4)
  const [lead,listen]=sample(6.55,duet)
  assert.ok(lead.sing>.99&&lead.width>.52&&listen.sing===0&&listen.visit.w===0)
  const [close,ready]=sample(6.95,duet)
  assert.ok(close.width<lead.width&&close.scan>.24&&ready.scan<-.24)
  const [answer,belt]=sample(7.55,duet)
  assert.ok(answer.nod>.13&&answer.sing===0&&belt.sing>.99)
  assert.ok(belt.width>answer.width)
  d.step(38);d.step(98);d.step(132);d.step(192)
  const [fan,wait]=sample(10.11,dance)
  assert.ok(fan.tool&&!wait.tool&&fan.scan<-.17&&wait.scan>.17)
  const [watch,dancer]=sample(10.83,dance)
  assert.ok(!watch.tool&&!dancer.tool&&watch.roll>0&&dancer.sway<0)
  const [off,spear]=sample(12.4,dance)
  assert.ok(!off.tool&&spear.tool)
  d.step(226);d.step(286)
  const [again]=sample(7.55,duet)
  assert.ok(again.nod<answer.nod-.04)
})

import {cue,exchange} from './social.js'
test('Hasiyo startles once, stops the prank with her palm and laughs after Popo',()=>{
  const pair=['popo','hasiyo'].map(id=>({id,design:characters.get(id),base:{at:'pond'}}))
  const meeting={pair,...exchange(...pair,1),trick:true}
  const actors=pair.map(person=>createActor(kit,{...person.design,behavior(t,state,p){
    person.design.behavior(t,state,p);person.pose=p
  }},{x:0,y:0,z:0,yaw:0,scale:1}))
  const travel={at:'pond',position:[0,0,0],yaw:0,amount:0,weight:0,stride:0}
  for(let i=0;i<258;i++){
    const age=i/60
    actors.forEach((actor,role)=>actor.update(age,{...travel,age,social:cue(meeting,role,age)}))
    const [popo,hasiyo]=pair.map(p=>p.pose)
    if(i===65)assert.ok(popo.wink>.9&&hasiyo.surprise===0)
    if(i===120)assert.ok(hasiyo.surprise>.95&&hasiyo.settlePalm===0)
    if(i===177){
      const palm=new Vector3()
      actors[1].palm(-1,palm)
      assert.ok(hasiyo.surprise===0&&hasiyo.settlePalm>.95&&palm.z>.34)
    }
    if(i===201)assert.ok(popo.laugh>.95&&hasiyo.laugh===0)
    if(i===230)assert.ok(hasiyo.laugh>.95&&hasiyo.settlePalm===0)
  }
  actors[1].update(4.31,{...travel,age:4.31})
  assert.equal(pair[1].pose.settlePalm,0)
  for(const actor of actors)kit.world.remove(actor.root)
})
