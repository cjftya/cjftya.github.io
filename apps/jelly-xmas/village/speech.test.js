import test from 'node:test'
import assert from 'node:assert/strict'
import {PerspectiveCamera} from 'three'
import {createSpeaker,createSpeechBubble} from './speech.js'

function fixture(){
  const people=['aya','yui'].map((id,i)=>({
    id,position:[i,0,0],state:{position:[i,0,3],at:'station'}
  }))
  const company={people}
  const routines=new Map(people.map((person,i)=>[person.id,{
    person,view:{name:['아야','담유이'][i]},offset:i+1
  }]))
  return {people,company,speaker:createSpeaker(routines,company)}
}

test('ride and weather lines track the rendered position before pet and stage cues',()=>{
  const {people:[a,b],company,speaker}=fixture()
  company.event={speaker:b,line:'공연'}
  const s=a.state
  Object.assign(s,{trip:{line:'열차'},fete:{line:'눈'},pet:{line:'토끼'},ensemble:{}})
  assert.deepEqual(speaker('station'),speaker(a.id))
  assert.deepEqual(speaker(a.id),{id:a.id,name:'아야',position:s.position,height:2,line:'열차'})
  delete s.trip
  assert.equal(speaker(a.id).line,'눈')
  delete s.fete
  assert.equal(speaker(a.id).position,a.position)
  assert.equal(speaker(a.id).line,'토끼')
  delete s.pet
  assert.equal(speaker(a.id).id,b.id)
  assert.equal(speaker('stage').line,'공연')
  assert.equal(speaker('station'),undefined)
})

test('a walking partner, pair or circle can answer while following the listener',()=>{
  const {people,speaker}=fixture()
  const [a,b]=people
  a.walk={pair:people}
  b.state.companion={line:'같이 갈까요?'}
  const expected={id:b.id,name:'담유이',position:b.position,height:4,line:'같이 갈까요?'}
  assert.deepEqual(speaker(a.id),expected)
  delete a.walk
  b.state.social={speaking:true,line:expected.line}
  for(const meeting of [{pair:people},{members:people}]){
    a.meeting=meeting
    assert.deepEqual(speaker(a.id),expected)
  }
  b.state.social.speaking=false
  assert.equal(speaker(a.id),undefined)
})

test('the bubble caches layout, hides behind overlays and tracks changes to both text fields',t=>{
  for(const [key,value] of Object.entries({innerWidth:360,innerHeight:640})){
    const prior=Object.getOwnPropertyDescriptor(globalThis,key)
    Object.defineProperty(globalThis,key,{value,configurable:true})
    t.after(()=>prior?Object.defineProperty(globalThis,key,prior):delete globalThis[key])
  }
  let reads=0
  const bubble={firstElementChild:{},lastElementChild:{},style:{},
    get offsetWidth(){reads++;return 220},offsetHeight:44}
  const panels={speech:bubble,planner:{hidden:true},journal:{hidden:true}}
  const who={name:'가',line:'나다',position:[0,0,-5],height:1}
  const show=createSpeechBubble(id=>panels[id]??{hidden:true},new PerspectiveCamera(),{speaker:()=>who})
  show()
  show()
  assert.equal(reads,1)
  assert.equal(bubble.hidden,false)
  who.name='가나'
  who.line='다'
  show()
  assert.equal(bubble.lastElementChild.textContent,'다')
  panels.planner.hidden=false
  show()
  assert.equal(bubble.hidden,true)
  panels.planner.hidden=true
  who.position[0]=40
  show()
  assert.equal(bubble.hidden,true)
})
