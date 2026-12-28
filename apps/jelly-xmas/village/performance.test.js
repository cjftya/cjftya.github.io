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

function play(fps,offset,tap=false){
  const director=stage(),seen=new Set()
  let now=4
  for(let group=0;group<3;group++){
    director.step(now)
    const event=director.current
    const {cast,start}=event
    for(const p of cast)delete p.state.pause
    const hands=cast.map(()=>[new Vector3(),new Vector3()])
    const point=new Vector3()
    const scores=new Map(cast.map(p=>[p.id,{accent:0,signature:0,prop:0,vocal:0}]))
    for(let frame=1;frame<33*fps;frame++){
      const time=start+frame/fps+offset
      director.step(time)
      director.render()
      const {solo,age}=event
      for(const [i,person] of cast.entries()){
        const {actor,state,id,pose}=person
        const slot=solo?.member===person
        if(tap&&slot&&Math.round(solo.local*fps)===Math.round(.8*fps))actor.touch(time,'wave')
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
          if(slot&&solo.local>1.18&&solo.local<1.28)assert.ok(pose.wave>1&&pose.accent===0,id)
          if(age>17)assert.equal(pose.reactionWeight,0)
          continue
        }
        if(!slot){
          assert.equal(pose.propPose,0,id)
          continue
        }
        seen.add(id)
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
