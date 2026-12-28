// Short visits stay on the pet's own terrace and never reserve a path.
// A resident's underlying plan continues, including invitations and meetings.
const clamp=x=>Math.min(1,Math.max(0,x))
const smooth=x=>{const v=clamp(x);return v*v*(3-2*v)}
const lines={
  rabbit:['깡충! 나도 따라 해 볼까?','귀가 쫑긋했네!','눈 위에 발자국이 콕콕!'],
  jelly:['말랑말랑, 한 번 더!','통통 튀는 게 꼭 별 같아!','같이 박자 맞춰 볼까?']
}
function available(p){
  const s=p.state
  return s?.at&&s.at!=='stage'&&!s.moving&&!s.pause&&!s.social&&!s.companion&&
    !p.invited&&!p.date&&!s.waiting&&s.age>.45
}
export function createPlaymates(pets){
  const slots=pets.filter(p=>lines[p.kind]&&p.shade&&!p.route&&!p.floating)
    .map((pet,i)=>({pet,next:1.2+i*.28,lastTap:-10,count:i}))
  // Short excursions stay inside the surveyed clearing around each home.
  // Reserve half of the free space between neighbours for each animal.
  for(const slot of slots){
    const {pet}=slot,h=pet.home
    slot.room=.48;slot.close=[]
    for(const other of pets){
      if(other===pet||!other.shade||Math.abs(other.home.y-h.y)>.5)continue
      const gap=Math.hypot(h.x-other.home.x,h.z-other.home.z)
      if(gap<.96)slot.close.push(other.home)
      else slot.room=Math.min(slot.room,(gap-.96)*.5)
    }
    slot.phase=slot.count*2.37
  }
  const cooldown=new Map()
  return (people,t,lineup)=>{
    for(const slot of slots){
      const {pet}=slot,h=pet.home
      const tap=pet.touched>slot.lastTap&&t-pet.touched<1
      slot.lastTap=pet.touched
      const previous=pet.stroll
      pet.visit=null
      pet.stroll=null
      if(lineup){slot.friend=null;continue}
      if(slot.friend&&(!available(slot.friend)||t-slot.start>=3.35))slot.friend=null
      if(!slot.friend&&(tap||t>=slot.next)){
        slot.next=t+.45
        let best=pet.roam?.[3]??2.6
        for(const p of people){
          if(!available(p)||p.state.activity?.duration-p.state.age<3.4||p.state.pet||(cooldown.get(p)??0)>t&&!tap)continue
          const [x,y,z]=p.state.position,d=Math.hypot(x-h.x,z-h.z)
          if(Math.abs(y-h.y)>.34||d<1.03||d>=best)continue
          best=d;slot.friend=p
        }
        if(slot.friend){
          slot.from=previous
          slot.start=t
          slot.next=t+13+slot.count%5
          cooldown.set(slot.friend,t+11)
          slot.count++
        }
      }
      const p=slot.friend
      if(!p&&!pet.roam)continue
      let room=slot.room
      for(const other of people){
        const [ox,oy,oz]=other.state.position
        if(Math.abs(oy-h.y)>.5)continue
        const square=(ox-h.x)**2+(oz-h.z)**2
        if(square<2.56)room=Math.min(room,Math.max(0,Math.sqrt(square)-(other===p?1.15:1)))
      }
      if(!p){
        if(pet.departure||t-pet.touched<1)continue
        const u=(t+slot.phase)%12
        if(u>=4)continue
        const [dx,dz]=pet.roam
        for(const q of slot.close)if((q.x-h.x)*dx+(q.z-h.z)*dz>0)room=0
        const f=smooth(u/1.1)*smooth((4-u)/1.1)*Math.min(1,room/Math.hypot(dx,dz))
        pet.stroll={px:h.x+dx*f,pz:h.z+dz*f,age:u,
          yaw:Math.atan2(dx,dz),w:smooth(u/.5)*smooth((4-u)/.5)*Math.min(1,room/.25)}
        continue
      }
      if(p.state.pet){slot.friend=null;continue}
      const s=p.state,[x,,z]=s.position,dx=x-h.x,dz=z-h.z,d=Math.hypot(dx,dz)
      const age=t-slot.start,w=smooth(age/.56)*smooth((3.35-age)/.61)
      const step=smooth(age/.64)*smooth((3.35-age)/.64)
      for(const q of slot.close)if((q.x-h.x)*dx+(q.z-h.z)*dz>0)room=0
      const advance=Math.min(room,pet.roam?.[2]??.48)*step
      // Blend from a half-finished stroll without snapping back to the anchor.
      const from=slot.from
      const blend=from?1-smooth(age/.64):0
      const scale=from?Math.min(1,room/Math.max(.001,Math.hypot(from.px-h.x,from.pz-h.z))):0
      const px=h.x+advance*dx/Math.max(.01,d)+((from?.px??h.x)-h.x)*blend*scale
      const pz=h.z+advance*dz/Math.max(.01,d)+((from?.pz??h.z)-h.z)*blend*scale
      const angle=Math.atan2(-dx,-dz)-s.yaw
      s.yaw+=Math.atan2(Math.sin(angle),Math.cos(angle))*w*.78
      s.weight*=1-w
      const {kind}=pet
      const line=age>.61&&age<2.75?lines[kind][slot.count%3]:''
      s.pet={kind,age,w,px,pz,line}
      pet.visit={px,pz,age,w,yaw:Math.atan2(dx,dz)}
      p.label=kind==='rabbit'?'토끼와 인사하기':'슬라임과 박자 맞추기'
    }
  }
}

export function respond(p,dt=.4){
  if(!p.shade||p.route||p.floating||!lines[p.kind])return
  const {base,home,body,shade}=p
  const v=p.visit??p.stroll
  base.position.copy(home)
  base.rotation.y=p.yaw
  shade.position.set(home.x,home.y+.022,home.z)
  shade.material.opacity=.73
  if(p.visit)p.departure={...v,elapsed:0}
  else if(p.stroll)p.departure=null
  else if(!p.departure)return
  const {age,w,px,pz,yaw}=v??p.departure
  let fade=1
  if(!v){
    p.departure.elapsed+=dt
    fade=1-smooth(p.departure.elapsed/.35)
    if(!fade){p.departure=null;return}
  }
  const delta=yaw-p.yaw
  base.rotation.y+=Math.atan2(Math.sin(delta),Math.cos(delta))*w*fade
  const hop=Math.sin(Math.PI*age/(p.jelly?.48:.67))**2
  const lift=fade*w*hop*(p.jelly?.32:.19)
  base.position.set(home.x+(px-home.x)*fade,home.y+lift,home.z+(pz-home.z)*fade)
  shade.position.set(base.position.x,home.y+.022,base.position.z)
  shade.material.opacity-=lift
  body.scale.y*=1+fade*w*(hop-.6)*(p.jelly?.37:.13)
  if(p.jelly)body.scale.x=body.scale.z=body.scale.x*(1+.15*fade*w*(.65-hop))
  else p.head.rotation.z+=.21*fade*w*Math.sin(age*4)
}
