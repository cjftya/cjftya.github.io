import {say} from './address.js'
import {shuffled} from './opening.js'
import {handoff} from './handoff.js'
import {soloAt,performanceCue} from './showcase.js'
import {encore,encorePose} from './encore.js'
import {occupiedHand} from "./facilities.js"
// A single clock drives dialogue, choreography and lighting, even at low FPS.
const shows=[
  ['honeyz','허니즈','눈꽃 댄스','우리 박자 맞춰 볼까?','하나, 둘, 셋!','마지막은 같이 윙크!'],
  ['acaxia','아카시아','별빛 소원','저 별 보여?','다 같이 소원을 빌자!','우리 소원, 꼭 이뤄지길!'],
  ['lymslt','라임솔트','겨울 연무','왼쪽부터 차례로!','자, 이번엔 반대로!','다 같이 마무리!']
]
const snowLines=[
  ['간다!','갑니다!'],['나도 받아라!','저도 던질게요!'],
  ['이번엔 나야!','이번엔 저예요!'],'마지막 한 발!'
]
export function festival(people,seats,onPhoto,random){
  let order=random?shuffled(shows,random):shows
  let next=random?19+random()*20:4,index=0,event,round=0
  function advance(){
    const previous=order[index]
    index=(index+1)%order.length
    if(index)return
    round++
    if(random){
      order=shuffled(shows,random)
      if(order[0]===previous)order.push(order.shift())
    }
  }
  function step(now){
    if(!event){
      if(now<next)return
      const [group,name,title,...lines]=order[index]
      const cast=people.filter(p=>(p.design.profile?.group??'honeyz')===group)
      const leader=cast.find(p=>p.design.profile?.lead)
      if(!leader||cast.length<3){next=now+5;advance();return}
      // Never redirect somebody mid-bridge or displace a solo performer.
      if(!seats.frontFree()){next=now+2;return}
      cast.splice(cast.indexOf(leader),1)
      cast.splice(Math.floor((cast.length+1)/2),0,leader)
      event={group,alternate:!!(round%2),title:name+' · '+title,cast,leader,lines,called:now,age:0}
      cast.forEach((p,i)=>{
        p.invited=true
        p.plan.invite(i+Math.floor((7-cast.length)/2))
      })
      advance()
    }
    const e=event
    e.count=e.cast.filter(p=>p.plan.onStage()).length
    if(!e.start&&e.count===e.cast.length)e.start=now+1
    e.age=e.start?Math.max(0,now-e.start):0
    if(e.age>=27.5&&!e.snapped){
      e.snapped=true
      onPhoto?.(e.cast,now)
    }
    if(e.age>=33||(!e.start&&now-e.called>220)){
      for(const p of e.cast){
        p.invited=false
        p.plan.dismiss()
        p.ready=Math.max(p.ready,now+4)
      }
      event=null
      next=now+(random?46+random()*28:60)
    }
  }
  function render(){
    if(!event)return
    const e=event,t=e.age
    if(t>0)for(const guest of people){
      if(guest.invited||guest.meeting||guest.state.at!=='stage')continue
      guest.state.weight=0
      guest.state.pause={age:t,motion:t<15?'dance':'stretch'}
      guest.label=e.title+' 응원 중'
    }
    e.solo=soloAt(e,t)
    e.extra=encore(t,e.cast.length)
    const phase=e.extra?.label??(t<3?'인사':t<15?'공연 중':'마무리 인사')
    e.label=e.title+' · '+(t?phase:'모이는 중 '+e.count+'/'+e.cast.length)
    e.speaker=t>0&&t<2.8||t>=15&&t<18?e.leader:t>=6&&t<9?e.cast.at(-1):null
    e.line=e.lines[t<3?0:t<15?1:2]
    if(e.solo){
      e.label=e.solo.title+' · '+e.solo.member.design.name
      e.speaker=e.solo.member
      e.line=e.solo.line
    }
    if(e.extra){
      const {kind,age}=e.extra
      e.speaker=kind==='snow'?e.cast[e.extra.from]:e.leader
      e.line=kind==='snow'?say(e.speaker.id,e.cast[e.extra.to].id,
        snowLines[Math.floor((t-19)/1.5)],e.extra.from===0):
        kind==='photo'?(age<2?'하나, 둘, 셋!':'찰칵!'):'우리 마을에서 또 만나!'
    }
    e.cast.forEach((p,i)=>{
      if(!p.plan.onStage()){
        if(p.base.target==='stage')p.label=e.title+' 합류 중'
        return
      }
      if(!t){
        const age=p.base.age
        const cycle=age%8
        const motion=cycle<4?'look':p===e.leader?'stars':'stretch'
        p.state.pause={age:cycle,motion}
        p.state.weight=0
        p.label=e.label
        return
      }
      const w=Math.min(1,t*2,(33-t)*2)
      const cue=performanceCue(p.design,e.solo?.index===i?e.solo:null)
      cue.partner=handoff(e.group,e.solo,p.id,e.alternate)
      p.state.age=t
      p.state.weight=w
      p.state.ensemble={...cue,extra:e.extra,group:e.group,index:i,count:e.count,lead:p===e.leader}
      p.label=e.label
    })
  }
  // Keep short games out of the next cast's call window.
  function calledSoon(person,until){
    return !event&&next<=until&&(person.design.profile?.group??'honeyz')===order[index][0]
  }
  return {step,render,calledSoon,get current(){return event}}
}

// Preserve bespoke grip animation. Only the free arm follows the common beat.
export function ensemblePose(p,state,design,visitPose){
  if(state.ensemble.extra)return encorePose(p,state,design,visitPose,occupiedHand(design))
  const {group,index,count,lead,solo=0}=state.ensemble
  const {age:t,weight:w}=state
  const honey=group==='honeyz',wish=group==='acaxia'
  // Reverse the ripple at a quiet beat. Fade both sides of the direction
  // change so no arm snaps from one phase of the wave to another.
  const delay=(t<9?index:count-1-index)*.35
  const ripple=honey?1:Math.min(1,Math.abs(t-9)/.38)
  const envelope=w*ripple*Math.min(1,Math.max(0,(19-t)/.38))
  const phase=t-(honey?0:delay)
  const beat=Math.sin(phase*(honey?Math.PI*2:Math.PI))
  const bow=Math.sin(Math.PI*Math.max(0,Math.min(1,(t-16)/2.5)))**2
  const pulse=Math.max(0,beat)
  let mode
  if(t<3)mode=lead?'stars':'offer'
  else if(t>=15)mode=wish?'wish':'offer'
  else if(honey)mode='dance'
  else if(wish)mode=phase<5||phase>10?'stars':'wish'
  else mode=beat>0?'stars':'stretch'
  const transition=Math.min(1,Math.abs(t-3)*3,Math.abs(t-15)*3)
  const flow=t<3||t>=15||honey?1:wish?Math.min(1,Math.abs(phase-5)*3,Math.abs(phase-10)*3):Math.abs(beat)
  const backing=1-(state.ensemble.partner?.focus??0)
  const strength=backing*(1-solo)*envelope*(1-bow*.64)*flow*transition
  // A village outing can fall back to an idle gesture at zero weight.
  // The ensemble already has a signature from patrol and owns the rest.
  visitPose(p,{activity:{motion:mode},age:phase,weight:strength},{lead})
  p.visit.grip=occupiedHand(design)
  p.visit.beat=beat
  p.nod+=w*bow*.53
  p.smile+=.34*envelope
  if(t>=3&&t<15){
    const groove=backing*envelope*transition*(group==='lymslt'?1-solo:1)
    p.roll+=groove*beat*(wish?.055:.12)
    p.tilt-=groove*beat*.1
    if(!wish)p.lift+=groove*pulse*.069
  }
  if(honey&&t>=15&&t<16.5)p.wink=w
}
