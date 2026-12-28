import test from 'node:test'
import assert from 'node:assert/strict'
import {Group,Vector3} from 'three'
import {characters} from '../characters/registry.js'
import {createActor} from '../characters/rig.js'
import {kit} from '../characters/testKit.js'
import {pairPlay} from './pairPlay.js'
import {cue} from './social.js'
import {createCompany} from './company.js'

function person(id,x=0){
  const base={at:'pond',position:[x,0,0],yaw:0,amount:0,stride:0,weight:0,age:0}
  return {id,design:characters.get(id),base,position:base.position,plan:{state:base,update(){}}}
}
const chat={mode:'greet',lines:['a','b']}

test('all 91 pairs can exchange roles, without overwriting a third line or scheduled activity',()=>{
  const games=new Set()
  for(const id of characters.keys())for(const peer of characters.keys()){
    if(id===peer)continue
    const a=person(id),b=person(peer)
    const play=pairPlay(a,b,chat)
    games.add(play.activity)
    assert.equal(play.lines.length,2)
    assert.ok(!pairPlay(a,b,chat,play.activity))
    assert.ok(!pairPlay(a,b,{mode:'chat',lines:['a','b','c']}))
    for(const mode of ['duet','prank','relay'])assert.ok(!pairPlay(a,b,{...chat,mode}))
    for(const flag of ['moving','pause','pet','showcase'])
      assert.ok(!pairPlay(a,{...b,base:{...b.base,[flag]:true}},chat))
  }
  assert.equal(games.size,6)
})

test('shared venue takes priority and a tap cancels the game on both sides',()=>{
  for(const tapped of [0,1]){
    const team=createCompany()
    for(const p of [person('aya'),person('yui',1.8)]){
      p.base.at='camp'
      team.add(p.id,p.plan,p.design,{touch(){}})
    }
    for(let i=0;i<4;i++)team.update(1)
    for(const p of team.people)assert.equal(p.state.social.activity,'warm')
    team.touch(team.people[tapped],4)
    team.update(.02)
    for(const p of team.people)assert.ok(!p.state.social&&!p.meeting)
  }
})

test('each rig leads, answers and joins the finish with empty hands',()=>{
  const ids=[...characters.keys()]
  const point=new Vector3()
  for(const [i,id] of ids.entries()){
    const me=person(id),other=person(ids[(i+1)%ids.length],1.8)
    let pose
    const actor=createActor({...kit,world:new Group()},{...me.design,behavior(t,state,p){
      me.design.behavior(t,state,p)
      pose=p
    }},{x:0,y:0,z:0,yaw:0,scale:1})
    const prop=actor.root.getObjectByName(id==='siho'?'sunStaff':id+'Prop')
    // Exercise each possible initiator on the receiving rig, including
    // the blend into the shared pose. The same bound is used on stage.
    let time=0
    for(const lead of ids){
      const role=lead===id?0:1
      const pair=role?[person(lead,1.8),me]:[me,other]
      const m={pair,...chat,...pairPlay(...pair,chat)}
      const hands=[new Vector3(),new Vector3()]
      for(let frame=0;frame<=258;frame++){
        const age=frame/60
        const social=cue(m,role,age)
        actor.update(time+=1/60,{...me.base,social})
        if(frame===0||frame===258)assert.equal(pose.gameWeight,0,id)
        if(frame===60||frame===156||frame===222)
          assert.equal(pose.gameWeight,frame===222||frame===(role?156:60)?1:0,id)
        assert.ok(!prop?.visible,id)
        for(let side=0;side<2;side++){
          actor.palm(side?1:-1,point)
          if(frame&&!(hands[side].distanceTo(point)*60<7.5))
            assert.fail(id+' wrist during '+m.activity+' at '+age)
          hands[side].copy(point)
        }
      }
    }
    actor.update(time+1/60,{...me.base})
    assert.equal(pose.gameWeight,0)
    assert.equal(pose.game,null)
  }
})
