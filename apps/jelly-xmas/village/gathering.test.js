import test from 'node:test'
import assert from 'node:assert/strict'
import {characters} from '../characters/registry.js'
import {createCompany} from './company.js'
import {createReservations} from './navigation.js'
import {gathering,groupCue} from './gathering.js'
import {socialDrive,temperament} from './temperament.js'
import {cue} from './social.js'
import {createMind} from './autonomy.js'
import {stops} from './routes.js'

function company(n,storage){
  const team=createCompany(createReservations(true),storage)
  for(const [i,id] of ['popo','mone','hasiyo','siho','rose','kaya'].slice(0,n).entries()){
    const state={at:['chart','library','spa'][Math.floor(i/2)],weight:0,age:0,
      position:[i%2*1.7,0,Math.floor(i/2)*1.7],amount:0,yaw:0}
    team.add(id,{state,connect(){},update(){},fatigue:.3},characters.get(id),{touch(){}})
  }
  // Keep the first stage call on the normal Honeyz cast.
  for(const id of ['aya','churros','yui']){
    const state={position:[50+team.people.length*6,0,0],yaw:0,amount:0}
    team.add(id,{state,connect(){},update(){},invite(){},onStage:()=>false},characters.get(id),{})
  }
  return team
}
const free={calledSoon:()=>false}

test('3 to 5 members take one turn each before the same finale, with no extra seats',()=>{
  for(const n of [3,4,5,6]){
    const team=company(n)
    const m=gathering(team.people,5,free,0)
    assert.equal(m.members.length,Math.min(n,5))
    assert.equal(m.members[0].id,'hasiyo')
    const spoken=new Set()
    for(let i=0;i<m.duration*60;i++){
      const age=i/60
      const cues=m.members.map(p=>groupCue(m,p,age))
      const speakers=cues.filter(s=>s.speaking)
      assert.ok(speakers.length<=1)
      if(speakers.length)spoken.add(speakers[0].role)
      if(age>m.duration-1.85)assert.equal(new Set(cues.map(c=>c.activity)).size,1)
    }
    assert.equal(spoken.size,m.members.length)
  }
})

test('rest, appointments, another floor and a stage call take priority',()=>{
  const {people}=company(3)
  for(const flag of ['moving','pause','waiting','showcase']){
    people[0].base[flag]=true
    assert.ok(!gathering(people,5,free,0))
    people[0].base[flag]=false
  }
  for(const key of ['meeting','walk','date','invited']){
    people[1][key]=true
    assert.ok(!gathering(people,5,free,0))
    people[1][key]=false
  }
  assert.ok(!gathering(people,5,{calledSoon:p=>p===people[1]},0))
  people[2].position[1]=1
  assert.ok(!gathering(people,5,free,0))
})

test('a finished gathering saves each relationship once, interruption gives no credit',()=>{
  for(const cancel of ['touch','invite','none']){
    const saves=[]
    const team=company(5,{setItem:(_,raw)=>saves.push(JSON.parse(raw))})
    for(let i=0;i<4;i++)team.update(1)
    const p=team.people[4]
    assert.equal(p.state.social.mode,'circle')
    if(cancel==='touch')team.touch(p,4)
    if(cancel==='invite')p.invited=true
    for(let i=0;i<9;i++)team.update(1)
    assert.ok(team.people.every(q=>!q.meeting&&!q.state.social))
    if(cancel==='none'){
      assert.equal(saves.length,1)
      assert.equal(saves[0].length,10)
      assert.ok(saves[0].every(([,r])=>r.count===1&&r.mode==='circle'))
      assert.match(team.describe(p).memory,/모임/)
    }else assert.equal(saves.length,0)
  }
})

test('friendship adds individual answers and close friends react while listening',()=>{
  const {people}=company(3)
  for(const [id,design] of characters){
    const person={id,design,style:temperament(id),plan:{fatigue:0}}
    const m={mode:'chat',pair:[people[0],person],lines:['a','b']}
    assert.ok(!cue(m,1,2.4).reply)
    m.closeness=25
    assert.equal(cue(m,1,2.4).reply,person.style.gesture)
    m.closeness=55
    assert.ok(cue(m,0,2.4).close)
    person.plan.fatigue=.9
    assert.ok(!cue(m,1,2.4).reply)
  }
})

test('a social break affects the next route, with a separate pace per resident',()=>{
  const drive=(id,now,lastCompany=0,fatigue=.1)=>socialDrive({id,plan:{fatigue},lastCompany},now)
  assert.ok(drive('churros',40)>drive('siho',40))
  assert.ok(drive('aya',140,135)<0&&drive('aya',140)>0)
  assert.ok(drive('aya',140,0,.9)<0)
  const profile=characters.get('aya').profile
  const visits=new Map(stops.map(s=>[s.id,1]))
  const rank=need=>createMind('aya',profile,'flowers',()=>.5)
    .rank('flowers',visits,{occupancy:id=>id==='ice'?1:0},0,null,need)
  assert.ok(rank(1).indexOf('ice')<rank(-1).indexOf('ice'))
})
