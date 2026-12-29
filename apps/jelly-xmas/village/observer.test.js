import test from 'node:test'
import assert from 'node:assert/strict'
import {Mesh} from 'three'
import {chooseShot,frameShot,checkVisibility} from './observer.js'
import {soloAt,showLights} from './showcase.js'
import {characters} from '../characters/registry.js'
import {weather,villageWeather,weatherScore} from './winter.js'
import {exchange,cue} from './social.js'

test('camera prefers shows, then new conversations, and frames partners in portrait',()=>{
  const people=[{id:'aya',state:{moving:true}},{id:'kaya',state:{social:{age:.6,peerId:'aya'}}},
    {id:'siho',state:{pause:{life:true}}}]
  assert.equal(chooseShot(people,{age:10},[]).id,'stage')
  assert.equal(chooseShot(people,null,[]).id,'kaya')
  assert.equal(chooseShot(people,null,['aya']).id,'siho')
  const view={camera:[1,1,0,0,0,5]}
  frameShot(view,{position:[0,0,0],yaw:0,companion:{other:[2,0,0]}},.5)
  assert.ok(view.camera[5]<2&&Math.cos(view.camera[3])>.9)
})
test('three relays start with the leader and include each member once',()=>{
  const nodes=[]
  const render=showLights({ball:()=>{const g=new Mesh();nodes.push(g);return g}})
  for(const group of ['honeyz','acaxia','lymslt']){
    const cast=[...characters.values()].filter(d=>(d.profile.group??'honeyz')===group)
      .map(design=>({design,position:[0,0,0]}))
    const leader=cast.find(p=>p.design.profile.lead)
    cast.splice(cast.indexOf(leader),1)
    cast.splice(Math.floor((cast.length+1)/2),0,leader)
    const event={cast,leader,group},seen=new Set()
    for(let i=0;i<cast.length;i++){
      const solo=soloAt(event,3+(i+.5)*10/cast.length)
      if(!i)assert.equal(solo.member,leader)
      seen.add(solo.member)
      render(solo)
      assert.equal(nodes.filter(n=>n.visible).length,8)
      const d=solo.member.design,p={}
      d.behavior(1,{touched:-100,travel:{ensemble:{intro:d.intro,solo:solo.weight}}},p)
      assert.ok((p.signature??p.special??p.claw)>.99,d.name)
    }
    assert.equal(seen.size,cast.length)
    render(soloAt(event,13))
    assert.ok(nodes.every(n=>!n.visible))
  }
})
test('winter changes route scores and arrivals without disturbing a queued goal',()=>{
  const hours=new Set()
  for(let t=0;t<240;t++)hours.add(villageWeather(weather(t)).period)
  assert.equal(hours.size,4)
  const cold=villageWeather(weather(12))
  assert.ok(cold.cold)
  assert.ok(weatherScore(cold,'tea')>weatherScore(cold,'pond'))
  assert.ok(weatherScore({period:'밤'},'scope')>weatherScore({period:'밤'},'ice'))
  const routine=characters.get('kaya').routine
  const mind=routine.createMind(()=>.5)
  const seats={occupancy:()=>0}
  const list=mind.rank('scope',new Map(),seats,0,cold)
  assert.equal(mind.rank('scope',new Map(),seats,0,{period:'낮'}),list)
  assert.equal(mind.arrive('tea',4,{duration:4},0,cold).moment.motion,'warm')
})
test('familiar cross-group pairs take turns before a shared pose',()=>{
  const pair=['ziyu','aya'].map(id=>({id,design:characters.get(id),base:{at:'tea'}}))
  const meeting={pair,...exchange(...pair,3),duration:6}
  assert.equal(meeting.mode,'relay')
  assert.equal(cue(meeting,0,.8).action,'cheer')
  assert.equal(cue(meeting,1,2.4).action,'fold')
  assert.equal(cue(meeting,0,4.5).turn,2)
})

test('small heading changes never reverse a shared walking shot',()=>{
  const view={camera:[0,0,0,0,0,5]}
  const state={position:[0,0,0],yaw:.01,companion:{peer:'a',age:1,other:[0,0,2]}}
  frameShot(view,state,1)
  const initial=view.camera[3]
  state.yaw=-.01
  state.companion.age+=.02
  frameShot(view,state,1)
  assert.equal(view.camera[3],initial)
})

import {Box3,Vector3} from 'three'
import {clearShot,sightlines} from './sightlines.js'
import {followShot,observer} from './observer.js'

test('watch angle clears a house between the actor and the lens',()=>{
  const lines=sightlines(),s={position:[0,0,0]},c=[0,1,0,0,.48,2.82]
  lines.add(new Box3(new Vector3(-2,0,2),new Vector3(2,6,4)))
  assert.ok(lines.score(c,s)>=5)
  clearShot(c,s,lines.score)
  assert.equal(lines.score(c,s),0)
  assert.equal(c[5],2.82)
})
test('turns, zoom requests and stalled frames cannot whip the watching camera',()=>{
  for(const reduced of [true,false]){
    const last=[0,1,0,0,.48,2.82],c=[3,1,4,Math.PI,.2,5]
    followShot(c,last,1,reduced)
    assert.deepEqual(c.slice(3),last.slice(3))
    assert.ok(Math.hypot(c[0],c[2])<=.251)
  }
})
test('watch skips a fully obscured resident even when initially selected',()=>{
  const original=['document','matchMedia','innerWidth','innerHeight']
  const before=original.map(k=>globalThis[k])
  try{
    Object.assign(globalThis,{document:{addEventListener(){}},matchMedia:()=>({matches:true}),innerWidth:400,innerHeight:800})
    const el={hidden:true,style:{},setAttribute(){},addEventListener(){},querySelector(){return {}}}
    const nav={current:'a',focus(id){this.current=id}}
    const people=['a','b'].map((id,i)=>({id,state:{position:[i,0,0],yaw:0}}))
    const views=people.map(({id},i)=>({id,camera:[i,1,0,0,.25,4]}))
    const tick=observer(()=>el,nav,{people,views},c=>c[0]===0?9:0)
    el.onclick()
    tick(1)
    assert.equal(nav.current,'b')
    assert.ok(views[1].camera[5]<=1.85)
  }finally{
    original.forEach((k,i)=>{if(before[i]===undefined)delete globalThis[k];else globalThis[k]=before[i]})
  }
})

test('watch catches early winter activities and avoids a cut just before they end',()=>{
  const people=[{id:'walking',state:{moving:true}},{id:'building',state:{craft:{progress:.2}}},
    {id:'throw',state:{social:{age:0,activity:'snow'}}},{id:'circle',state:{social:{age:2,radius:2,duration:7}}}]
  const pick=()=>chooseShot(people,null,[]).id
  assert.equal(pick(),'circle')
  people[3].state.social.age=6
  assert.equal(pick(),'throw')
  people[2].state.social.age=3.5
  assert.equal(pick(),'building')
  people[1].state={pet:{age:.3}}
  assert.equal(pick(),'building')
  people[1].state.pet.age=3
  assert.equal(pick(),'walking')
})

test('the frame includes the outer participants even during the arrival blend',()=>{
  const view={camera:[-3,1,0,0,.3,4]}
  const social={other:[0,0,0],radius:3,blend:0}
  frameShot(view,{position:[-3,0,0],social},.5)
  assert.equal(view.camera[0],0)
  assert.ok(view.camera[5]<1)
})

test('an obstruction can hide a pet, a prop or an outer group member alone',()=>{
  const lines=sightlines(),camera=[0,1,0,0,.48,2]
  lines.add(new Box3(new Vector3(.8,.1,1),new Vector3(2,4,2)))
  const s={position:[-1,0,0]},point=[1.5,0,0]
  assert.equal(lines.score(camera,s),0)
  for(const part of [{pet:{px:1.5,pz:0}},{craft:{point}},{social:{positions:[s.position,point]}}]){
    const state={...s,...part},c=camera.slice()
    assert.ok(lines.score(c,state)>=5)
    clearShot(c,state,lines.score)
    assert.equal(lines.score(c,state),0)
  }
})

test('the last angle can look beneath an arch without lowering ordinary shots',()=>{
  const camera=[0,1,0,0,.48,2.82]
  clearShot(camera,{},c=>c[4]>.36?5:0)
  assert.equal(camera[4],.32)
  clearShot(camera,{},()=>0)
  assert.equal(camera[4],.48)
})

test('automatic view parks at the station and skips high-speed travel',()=>{
  const train={id:'ride',state:{trip:{kind:'station',t:1}}}
  const other={id:'walk',state:{moving:true}}
  const pick=()=>chooseShot([train,other],null,[])?.id
  assert.equal(pick(),'ride')
  train.state.trip.t=9
  assert.equal(pick(),'walk')
  assert.equal(chooseShot([train],null,[]),undefined)
  train.state.trip.t=40
  assert.equal(pick(),'ride')
})
test('course views keep both ends in the same fixed frame on portrait screens',()=>{
  for(const kind of ['station','slope','rink']){
    const a={camera:[1,1,1,0,.2,3]},b={camera:[4,2,5,2,.3,3]}
    for(const v of [a,b])frameShot(v,{position:v.camera.slice(0,3),trip:{kind}},.48)
    assert.deepEqual(a.camera,b.camera)
  }
})
test('winter framing checks the partner and distributes consecutive cuts',()=>{
  const scene=sightlines(),partner=[1.5,0,0],camera=[0,1,0,0,.48,2]
  scene.add(new Box3(new Vector3(.8,.1,1),new Vector3(2,4,2)))
  const state={position:[-1,0,0],trip:{kind:'rink',u:.25,other:partner,duo:{ids:['a','b']}}}
  assert.ok(scene.score(camera,state)>=5)
  clearShot(camera,state,scene.score)
  assert.ok(scene.score(camera,state)<5)
  const people=[{id:'a',state},{id:'c',state:{trip:{kind:'camping',u:.33}}}]
  assert.equal(chooseShot(people,null,[]).peer,'b')
  assert.equal(chooseShot(people,null,[],['rink']).id,'c')
})

test('visibility anticipates camera drift even when the subject has stopped',()=>{
  const shot={last:[0,0,0],origin:[0,1,0],sample:0,blocked:0}
  const camera=[.1,1,0,0,.48,2]
  checkVisibility(shot,camera,{position:[0,0,0]},.1,trial=>trial[0]>.32?8:3)
  assert.equal(shot.blocked,2)
  assert.deepEqual(shot.origin,camera.slice(0,3))
})
