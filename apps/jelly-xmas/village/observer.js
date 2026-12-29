import {landmarks} from './layout.js'
import {clearShot} from './sightlines.js'
// Frame the whole course rather than tracing every curve or carriage.
const courses=new Map(landmarks.filter(v=>['rink','slope','station'].includes(v.id)).map(v=>[v.id,v.camera]))
const inTransit=s=>s.trip?.kind==='station'&&s.trip.t>3.8&&s.trip.t<39.4
function priority(s){
  const m=s.social
  if(m){
    if((m.duration??4.3)-m.age<1.6)return 1
    if(m.radius)return 12
    return m.activity==='snow'?11:9
  }
  if(s.trip){
    const e=s.trip
    if(e.kind==='station')return e.t<2.4||e.t>=39.4&&e.t<42?13:1
    if(e.kind==='slope'&&e.t>5.7||e.kind==='snowGarden'&&e.t>5.5)return 2
    return e.u<.79?(e.duo?13:10):1
  }
  if(s.fete&&!s.moving)return 7
  if(s.pet)return s.pet.age<1.75?10:1
  if(s.craft)return s.craft.progress<.74?10:3
  if(s.companion)return 7
  if(s.pause?.life)return 6
  return s.at&&s.weight>.4?4:s.moving?2:1
}

// Rank only at shot boundaries. Avoid cutting back to the other speaker.
export function chooseShot(people,event,recent,venues=[]){
  if(event?.age>0&&event.age<32)return {id:'stage',duration:33-event.age}
  let best
  for(const {id,state:s} of people){
    if(!s||s.ensemble||inTransit(s))continue
    const m=s.social
    const peer=m?.peerId??s.trip?.duo?.ids?.find(other=>other!==id)
    const rank=priority(s)-(s.trip&&venues.includes(s.trip.kind)?4:0)-(recent.includes(id)||recent.includes(peer)?6:0)
    if(!best||rank>best.rank)best={id,rank,peer,duration:s.companion?10:8}
  }
  return best
}

// Each view is reset from the simulation before framing.
export function frameShot(view,s,ratio){
  if(!view||!s||s.ensemble)return
  if(!s.companion)view.walkShot=null
  const c=view.camera
  view.observed=true
  c[5]=Math.min(c[5],3.82,ratio*6.1)
  c[4]=Math.max(c[4],.22)
  if(s.companion||s.social){
    const [x,,z]=(s.social??s.companion).other
    const dx=x-s.position[0],dz=z-s.position[2]
    const span=s.social?.radius?2*s.social.radius:Math.hypot(dx,dz)
    c[5]=Math.min(c[5],16*ratio/(span+2.3))
    if(s.social?.radius){
      // The residents view blends from a single actor. Frame the full circle from the first cut.
      c[0]=x
      c[1]+=(s.social.other[1]-s.position[1])*(1-(s.social.blend??1))
      c[2]=z
      c[5]=Math.min(c[5],13.2*Math.min(1,ratio)/(span+2.45))
    }
    if(s.companion){
      const side=Math.atan2(dx,dz)+Math.PI/2
      // Keep the camera on the same side while the walkers turn.
      const last=view.walkShot
      const continuous=last&&last.peer===s.companion.peer&&s.companion.age>=last.age
      const reference=continuous?last.angle:s.yaw
      c[3]=side+(Math.cos(side-reference)<0?Math.PI:0)
      view.walkShot={peer:s.companion.peer,age:s.companion.age,angle:c[3]}
      c[4]=.36
    }
  }else if(s.trip){
    const preset=courses.get(s.trip.kind)
    if(preset){
      for(let i=0;i<5;i++)c[i]=preset[i]
      c[5]=Math.min(c[5],s.trip.kind==='rink'?2.22:2.39)
    }else if(s.trip.other){
      const p=s.trip.other
      c[0]=(s.position[0]+p[0])/2
      c[2]=(s.position[2]+p[2])/2
      c[3]=.08
      c[5]=Math.min(c[5],ratio*3.35)
    }
  }else if(s.pet){
    const side=Math.atan2(s.pet.px-s.position[0],s.pet.pz-s.position[2])+Math.PI/2
    c[3]=side+(Math.cos(side-c[3])<0?Math.PI:0)
  }else if(s.craft?.point){
    const [x,,z]=s.craft.point
    c[0]+=(x-s.position[0])*.43*s.craft.blend
    c[2]+=(z-s.position[2])*.43*s.craft.blend
    c[3]=s.yaw+.94
  }else{
    c[3]=s.yaw+.34
    if(s.pause?.motion==='nap'||s.pause?.motion==='sit')c[1]-=.17
  }
}
// Keep perspective and orientation steady while a resident turns or changes activity.
export function followShot(c,last,dt,reduced){
  const step=Math.min(.1,Math.max(0,dt))
  const gap=Math.hypot(c[0]-last[0],c[1]-last[1],c[2]-last[2])
  const gain=Math.min(1-Math.exp(-step*(reduced?3:5)),step*2.5/Math.max(.001,gap))
  for(let i=0;i<3;i++)c[i]=last[i]+(c[i]-last[i])*gain
  for(let i=3;i<6;i++)c[i]=last[i]
}

// After a stop the lens can still be settling. Predict camera and resident
// motion independently, and include the second walker at bends in the path.
export function checkVisibility(shot,c,s,t,score){
  shot.check=t+((s.moving||s.trip?.duo||shot.course) ? .075 : .14)
  const current=score(c,s)
  const horizon=Math.min(6,.42/Math.max(.01,t-shot.sample))
  const project=(now,prev)=>now.map((v,i)=>v+(i<3?(v-prev[i])*horizon:0))
  const pos=s.position,peer=s.companion?.other
  const travel=Math.hypot(...pos.map((v,i)=>v-shot.last[i]))*horizon
  const drift=Math.hypot(c[0]-shot.origin[0],c[1]-shot.origin[1],c[2]-shot.origin[2])*horizon
  let risk=false
  if(!shot.course&&Math.max(travel,drift)>.02&&Math.max(travel,drift)<1.25){
    const future={position:project(pos,shot.last)}
    if(peer&&shot.peer)future.companion={other:project(peer,shot.peer)}
    risk=score(project(c,shot.origin),future)>=5
  }
  shot.blocked=current>=5||risk&&current>=1?2:risk?shot.blocked+1:0
  shot.sample=t
  shot.peer=peer?.slice()
  for(let i=0;i<3;i++){
    shot.last[i]=pos[i]
    shot.origin[i]=c[i]
  }
}

export function observer($,navigation,residents,score=()=>0){
  const button=$('observe'),veil=$('cut')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let enabled=false,next=0,pending,fadeStart=0
  const recent=[],venues=[]
  const cast=new Map(residents.people.map(p=>[p.id,p]))
  const views=new Map(residents.views.map(v=>[v.id,v]))
  const candidates=()=>reduced.matches?residents.people.filter(p=>p.state?.trip?.kind!=='station'):residents.people
  function remember(t){
    next=t+pending.duration+(pending.id==='stage'?0:reduced.matches?6:3)
    if(pending.id!=='stage'){
      const kind=cast.get(pending.id)?.state?.trip?.kind
      if(kind){venues.unshift(kind);venues.length=Math.min(2,venues.length)}
      recent.unshift(pending.id)
      if(pending.peer)recent.unshift(pending.peer)
      recent.length=Math.min(5,recent.length)
    }
  }
  let shot
  function frame(id,t,start=false){
    const view=views.get(id),s=cast.get(id)?.state
    if(!view||!s){shot=null;return false}
    if(!start&&!shot)return false
    if(!start&&shot&&((shot.course&&shot.course!==s.trip?.kind)||inTransit(s)||
        (s.trip?.kind==='station'&&shot.course!=='station'))){
      // Hold the previous composition through the cut, even on a long frame.
      view.camera.splice(0,6,...shot.camera)
      view.observed=true
      return true
    }
    const c=view.camera,ratio=innerWidth/innerHeight
    if(!s.ensemble)frameShot(view,s,ratio)
    else if(!start){c.splice(0,6,...shot.camera);view.observed=true;return true}
    else return false
    if(start||shot.ratio!==ratio){
      c[5]=Math.min(c[5],reduced.matches?2.45:2.82,ratio*3.7)
      clearShot(c,s,score)
      shot={camera:c.slice(),time:t,check:t+.08,ratio,blocked:0,last:s.position.slice(),origin:c.slice(0,3),peer:s.companion?.other?.slice(),sample:t,
        course:courses.has(s.trip?.kind)?s.trip.kind:null}
    }else{
      if(shot.course){
        for(let i=0;i<6;i++)c[i]=shot.camera[i]
      }else followShot(c,shot.camera,t-shot.time,reduced.matches)
      shot.time=t
      for(let i=0;i<3;i++)shot.camera[i]=c[i]
      if(t>=shot.check){
        checkVisibility(shot,c,s,t,score)
      }
    }
    return shot.blocked>=2
  }
  function toggle(on){
    enabled=on
    shot=null
    button.setAttribute('aria-pressed',String(on))
    button.title=on?'자동 관찰 끄기':'자동 관찰 켜기'
    button.querySelector('span').textContent=on?'관찰 중':'자동 관찰'
    veil.style.opacity=0
    pending=null
    next=0
  }
  button.onclick=()=>{
    if(!enabled&&!$('planner').hidden)$('walk').click()
    if(!enabled&&!$('journal').hidden)$('activityLabel').click()
    if(!enabled&&navigation.lineup)navigation.focus('overview')
    toggle(!enabled)
  }
  const stop=()=>{if(enabled)toggle(false)}
  for(const id of ['scene','walk','reset','prev','next','places','activityLabel','showtime','liveFriends'])
    $(id).addEventListener('pointerdown',stop)
  $('scene').addEventListener('wheel',stop,{passive:true})
  $('places').addEventListener('change',stop)
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'||(e.target!==button&&['Enter',' '].includes(e.key)))stop()
  })
  return t=>{
    if(!enabled)return
    if(!$('planner').hidden||!$('journal').hidden){stop();return}
    const hidden=frame(navigation.current,t)
    const event=residents.event
    const stage=event?.age>0&&event.age<32
    // A walker may approach cover while fading in. Reverse from the
    // current opacity instead of revealing an already obstructed view.
    if(hidden&&pending?.shown){
      const fade=pending.fade
      fadeStart=t-fade*Number(veil.style.opacity)
      pending={fade}
    }
    if(!pending){
      if(!hidden&&t<next&&!(stage&&navigation.current!=='stage'))return
      pending=chooseShot(candidates(),event,recent,venues)
      if(!pending){
        if(!hidden)return
        pending={id:'stage',duration:6}
      }
      if(!hidden&&pending.id===navigation.current&&(shot||pending.id==='stage')){
        remember(t)
        pending=null
        return
      }
      fadeStart=t
    }
    const duration=pending.fade??=(reduced.matches?0:hidden?.22:.44)
    if(t-fadeStart<duration){
      veil.style.opacity=(t-fadeStart)/duration
      return
    }
    if(!pending.shown){
      // A low arch can hide every angle. Skip it rather than repeatedly cutting back.
      const excluded=new Set()
      // Re-evaluate under the veil in case a tap, finale or performance changed the cast.
      pending=chooseShot(candidates(),residents.event,recent,venues)??{id:'stage',duration:6}
      while(pending.id!=='stage'){
        const state=cast.get(pending.id)?.state
        if(state&&!state.ensemble){
          frame(pending.id,t,true)
          if(score(shot.camera,state)<5)break
        }
        excluded.add(pending.id)
        pending=chooseShot(candidates().filter(p=>!excluded.has(p.id)),residents.event,recent,venues)
          ??{id:'stage',duration:6}
      }
      if(pending.id==='stage')shot=null
      pending.fade=duration
      navigation.focus(pending.id)
      pending.shown=true
      remember(t)
    }
    if(t-fadeStart<2*duration)veil.style.opacity=2-(t-fadeStart)/duration
    else {veil.style.opacity=0;pending=null}
  }
}
