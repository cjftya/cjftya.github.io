// Rank only at shot boundaries. Avoid cutting back to the other speaker.
export function chooseShot(people,event,recent){
  if(event?.age>0&&event.age<32)return {id:'stage',duration:33-event.age}
  let best
  for(const {id,state:s} of people){
    if(!s||s.ensemble)continue
    const score=s.social&&s.social.age<2.4?9:s.pet?8:s.companion?7:s.pause?.life?6:
      s.at&&s.weight>.4?4:s.moving?2:1
    const rank=score-(recent.includes(id)||recent.includes(s.social?.peerId)?6:0)
    if(!best||rank>best.rank)best={id,rank,peer:s.social?.peerId,duration:s.companion?10:8}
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
    const span=Math.hypot(dx,dz)
    c[5]=Math.min(c[5],16*ratio/(span+2.3))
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
  }else if(!s.pet){
    c[3]=s.yaw+.34
    if(s.pause?.motion==='nap'||s.pause?.motion==='sit')c[1]-=.17
  }
}
export function observer($,navigation,residents){
  const button=$('observe'),veil=$('cut')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let enabled=false,next=0,pending,fadeStart=0
  const recent=[]
  const cast=new Map(residents.people.map(p=>[p.id,p]))
  const views=new Map(residents.views.map(v=>[v.id,v]))
  function remember(t){
    next=t+pending.duration
    if(pending.id!=='stage'){
      recent.unshift(pending.id)
      if(pending.peer)recent.unshift(pending.peer)
      recent.length=Math.min(5,recent.length)
    }
  }
  function frame(id){
    frameShot(views.get(id),cast.get(id)?.state,innerWidth/innerHeight)
  }
  function toggle(on){
    enabled=on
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
    frame(navigation.current)
    const event=residents.event
    const stage=event?.age>0&&event.age<32
    if(!pending){
      if(t<next&&!(stage&&navigation.current!=='stage'))return
      pending=chooseShot(residents.people,event,recent)
      if(!pending)return
      if(pending.id===navigation.current){
        remember(t)
        pending=null
        return
      }
      fadeStart=t
    }
    const duration=reduced.matches?0:.28
    if(t-fadeStart<duration){
      veil.style.opacity=(t-fadeStart)/duration
      return
    }
    if(!pending.shown){
      frame(pending.id)
      navigation.focus(pending.id)
      pending.shown=true
      remember(t)
    }
    if(t-fadeStart<2*duration)veil.style.opacity=2-(t-fadeStart)/duration
    else {veil.style.opacity=0;pending=null}
  }
}
