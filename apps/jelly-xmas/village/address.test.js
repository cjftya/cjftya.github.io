import test from 'node:test'
import assert from 'node:assert/strict'
import {characters} from '../characters/registry.js'
import {addressFor,dialogue,say,vocative} from './address.js'
import {exchange} from './social.js'
import {pairPlay} from './pairPlay.js'
import {startDuo} from './winterPairs.js'
import {excursion} from './holidays.js'
import {stops} from './routes.js'

const member=(id,at='pond',lane=0)=>({id,design:characters.get(id),base:{at,activity:{lane}},plan:{fatigue:0}})
test('direct calls use the speaker’s relationship, never the reverse by default',()=>{
  for(const [a,b,expected] of [
    ['ddddragon','yui','유이야'],['yui','ddddragon','디용아'],['aya','ddddragon','띠용 언니'],
    ['aya','hasiyo','하시요 언니'],['aya','siho','시호 언니'],['siho','aya',''],
    ['popo','aya','아야 언니'],['popo','mone','모네야'],['mone','popo','포포야'],
    ['rose','mone','모네 언니'],['mone','aya','아야 언니'],['popo','ziyu','지유 양'],
    ['kaya','churros','허츄 선배님'],['kaya','popo','포포 선배님'],
    ['youngyoung','chaerin','채린아'],['chaerin','youngyoung','영영 언니'],
    ['kaya','ziyu','지유 언니'],['ziyu','chaerin','채린 언니']
  ])assert.equal(addressFor(a,b).address,expected)
  assert.equal(vocative('지유'),'지유야')
  assert.equal(say('youngyoung','ziyu',['가자!','가요!'],true),'지유야!! 가자!')
  assert.equal(say('guest','aya',['갈까?','갈까요?'],true),'갈까요?')
  assert.equal(say('aya','aya',['갈까?','갈까요?'],true),'갈까요?')
})

test('all directed pairs use valid single lines in greetings, games, venue chats and relays',()=>{
  let pairs=0,seniors=0
  for(const [from,a] of characters)for(const [to,b] of characters){
    if(from===to)continue
    pairs++
    const r=addressFor(from,to)
    if(a.profile.group===b.profile.group)assert.ok(r.address)
    if(a.profile.group==='lymslt'&&b.profile.group!=='lymslt'){
      assert.ok(r.polite&&r.address.endsWith('선배님'))
      seniors++
    }
    const other=addressFor(to,from)
    const lines=dialogue(from,to,[['가자','가요'],['좋아','좋아요'],['그래','그래요']],2)
    assert.deepEqual(lines,[r.polite?'가요':'가자',other.polite?'좋아요':'좋아',r.polite?'그래요':'그래'])
    for(const {id} of stops){
      const x=member(from,id),y=member(to,id)
      for(let n=0;n<5;n++){
        const script=exchange(x,y,n)
        const play=pairPlay(x,y,script,null,n)
        for(const line of [...script.lines,...play?.lines??[]]){
          assert.ok(typeof line==='string'&&line.length&&line.length<=26,line)
          assert.doesNotMatch(line,/undefined|null|언니야|선배님아/)
        }
      }
    }
  }
  assert.equal(pairs,182)
  assert.equal(seniors,40)
})

test('gift exchange follows lane order even when the initiator switches',()=>{
  for(const count of [0,1]){
    const a=member('kaya','workshop',0),b=member('popo','workshop',1)
    startDuo(b,a,{get:()=>({count}),release(){}})
    const line=excursion({...a.base,position:[0,0,0],yaw:0,age:count?6.7:5.5}).line
    assert.equal(line,count?'포포 선배님, 저도 준비했어요!':'포포 선배님, 이거 선물이에요.')
  }
})

test('familiar calls are directional in greetings and games',()=>{
  const p=member('popo'),h=member('churros'),d=member('ddddragon')
  assert.match(exchange(p,h).lines[0],/^허츄 언니, /)
  assert.match(pairPlay(p,d,exchange(p,d),null).lines[0],/^띠용 언니, /)
  assert.equal(addressFor(d.id,p.id).address,'')
})

test('repeat conversations can drop the generic title while keeping polite speech',()=>{
  const lines=[['같이 가자!','같이 가요!'],'출발!']
  assert.equal(dialogue('chaerin','aya',lines,0)[0],'선배님, 같이 가요!')
  assert.equal(dialogue('chaerin','aya',lines,3)[0],'같이 가요!')
  assert.equal(dialogue('popo','aya',lines,3)[0],'아야 언니, 같이 가요!')
})
