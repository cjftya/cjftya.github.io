import {resortEffects} from './resortEffects.js'
import {Vector3} from 'three'
import {smooth} from './winterPaths.js'
import {trainAt} from './rail.js'

// One shared set per reserved activity. Never attach a prop to the resident mesh.
export function holidayModels({world,group,box,ball,cone,beam,glow,combinePet,glintMap}){
  const red=0xb82045,teal=0x116456,gold=0xffb345,coal=0x302941,cream=0xffebcb
  const effects=resortEffects(world)
  const make=name=>{const g=group(world);g.name=name;return g}
  const train=make('Christmas Express'),sled=make('Toboggan'),stick=make('Marshmallow')
  const coach=make('Holly passenger car')
  const gift=make('Workshop parcel'),bow=group(gift)
  box(train,teal,0,.214,.54,.94,.22,2.37)
  box(train,gold,0,.338,.54,.95,.043,2.38)
  box(train,red,0,.514,-.52,.96,.34,.118)
  box(train,red,0,.58,1.15,.8,.47,.99)
  cone(train,coal,0,.816,1.14,.35,.97,.35,12).rotation.x=Math.PI/2
  for(const z of [.72,1.18,1.61])cone(train,gold,0,.816,z,.365,.058,.365,12).rotation.x=Math.PI/2
  cone(train,teal,0,1.2,1.32,.14,.42,.24)
  cone(train,gold,0,1.43,1.32,.26,.071,.26)
  ball(train,'#fff6ba',0,.82,1.656,.149,.149,.07)
  for(const s of [-1,1]){
    box(train,red,s*.44,.452,0,.075,.2,1)
    for(const z of [-.31,.43,1.33]){
      ball(train,coal,s*.365,.147,z,.115,.21,.21)
      ball(train,gold,s*.47,.147,z,.022,.086,.086)
    }
    box(sled,red,s*.34,.191,0,.064,.152,1.05)
    beam(sled,gold,[s*.31,.035,-.51],[s*.31,.035,.54],.06)
    beam(sled,gold,[s*.31,.035,.54],[s*.31,.16,.69],.06)
    box(sled,coal,s*.31,.119,0,.048,.14,.74)
    ball(bow,gold,s*.085,.157,0,.092,.048,.048).rotation.z=s*.5
  }
  // Low panels keep the rider visible and leave the platform side open.
  box(coach,teal,0,.211,0,.99,.23,1.46)
  box(coach,gold,0,.339,0,1,.041,1.48)
  box(coach,coal,0,.18,.79,.14,.093,.4)
  box(coach,red,.46,.51,0,.075,.32,1.34)
  box(coach,gold,.46,.68,0,.096,.053,1.36)
  for(const s of [-1,1]){
    box(coach,red,0,.545,s*.66,.98,.37,.095)
    box(coach,cream,0,.735,s*.66,.99,.047,.12)
    for(const h of [-1,1]){
      ball(coach,coal,h*.402,.16,s*.45,.115,.188,.188)
      ball(coach,gold,h*.516,.16,s*.45,.023,.076,.076)
      cone(coach,gold,h*.43,.605,s*.642,.038,.56,.038)
      ball(coach,'#ffeda4',h*.43,.89,s*.642,.076)
    }
    box(train,gold,s*.456,.534,0,.088,.047,1.03)
    box(train,cream,s*.411,.58,1.17,.032,.22,.22).rotation.x=Math.PI/4
    for(const z of [-.42,0,.42])box(coach,gold,s*.5,.224,z,.03,.112,.112).rotation.x=Math.PI/4
  }
  for(let j=0;j<10;j++){
    const a=j*Math.PI/5
    ball(coach,teal,.518,.51+.13*Math.sin(a),.13*Math.cos(a),.058)
  }
  for(const s of [-1,1])ball(coach,red,.56,.61,s*.047,.047,.049,.065)
  box(sled,0x9e5743,0,.196,0,.65,.071,1.02)
  box(gift,red,0,0,0,.32,.241,.29)
  box(gift,teal,0,.093,0,.34,.068,.31)
  box(bow,gold,0,.004,0,.059,.26,.32)
  box(bow,gold,0,.004,0,.35,.26,.055)
  box(stick,0x985632,0,0,.309,.024,.024,.62)
  cone(stick,cream,0,0,.574,.085,.153,.085,10).rotation.x=Math.PI/2
  for(const g of [gift,stick,train,coach,sled])combinePet(g)
  const twin=sled.clone(),blue=gift.clone()
  world.add(twin,blue)
  const sleds=[sled,twin],gifts=[gift,blue],bows=[bow,blue.children[0]]
  // Give the second parcel a blue wrap. Keep the shared ribbon geometry gold.
  for(const m of blue.children)if(m.isMesh){
    m.geometry=m.geometry.clone()
    const colors=m.geometry.attributes.color
    for(let i=0;i<colors.count;i++)if(colors.getX(i)>colors.getZ(i))colors.setXYZ(i,.07,.25,.87)
  }
  const start=new Vector3(),end=new Vector3()
  const parked=[trainAt(0),trainAt(0,1)],other=new Vector3()
  const smoke=Array.from({length:9},(_,i)=>glow(world,'#fde9ff',0,0,0,.62,.2))
  const parcels=Array.from({length:4},()=>{const m=gift.clone();world.add(m);return m})
  const spots=[[-3.08,.17,6.1],[-24.71,1.06,3.24],[22.9,.61,.82],[1.1,.58,-24.64]]
  const star=glow(world,'#fff8bf',0,0,0,1,0)
  star.material.map=glintMap
  return (people,visitors,time,event)=>{
    effects(people,time)
    const passenger=people.find(p=>p.state?.trip?.train)
    const ride=passenger?.state.trip
    for(const [lane,car] of [train,coach].entries()){
      const axle=ride?(ride.lane===lane?ride.train:trainAt(ride.t,lane)):parked[lane]
      car.position.fromArray(axle.point)
      car.rotation.set(axle.pitch,axle.yaw,0,'YXZ')
    }
    for(const [lane,sled] of sleds.entries()){
      const rider=people.find(p=>p.state?.trip?.kind==='slope'&&p.state.trip.lane===lane)
      if(!rider){
        sled.position.set(20.42+(lane?.68:-.68),1.59,16.3)
        sled.rotation.x=0
        continue
      }
      const {position,trip}=rider.state
      sled.position.fromArray(position)
      sled.position.y-=.23*trip.sit
      sled.rotation.x=trip.pitch
      sled.position.z+=.52*smooth((trip.t-5.6)/.7)*smooth((10.6-trip.t)/.7)

    }
    for(let i=0;i<smoke.length;i++){
      const m=smoke[i],u=(i*.372+time*.39)%1
      if(i<6)m.position.set(22.05+.87*Math.sin(i*4+u)+.17*u*Math.sin(time+i),.81+1.27*u,11.74+.47*Math.cos(i*6.8+u))
      else {
        m.position.set(.1*Math.sin(i),1.51+u,1.32-.64*u).applyQuaternion(train.quaternion).add(train.position)
      }
      m.scale.setScalar(i<6?.44+u*1.02:.31+u*.74)
      m.material.opacity=(i<6?.34:.24)*Math.sin(u*Math.PI)
    }
    for(let i=0;i<parcels.length;i++){
      const m=parcels[i]
      m.visible=event?.kind==='santa'
      if(!m.visible)continue
      const age=event.age-1-i*1.36,u=smooth(age/2.42)
      const [x,y,z]=spots[i]
      m.position.set(x+.58*Math.sin(3*u)*(1-u),y+.17+5.3*(1-u)+.19*Math.abs(Math.sin(age*7))*smooth((3.3-age)/.8)*u,z)
      m.scale.setScalar(1.27*smooth(age*2)*event.w)
      m.rotation.y=u*4.4
    }
    blue.visible=gift.visible=stick.visible=star.visible=false
    for(const {actor,state:s,occupied} of visitors){
      if(!s.trip)continue
      const {kind,t}=s.trip
      if(kind==='snowGarden'){
        const v=1-Math.min(1,Math.abs(4.48-t)*3.2)
        if(v>0){
          star.visible=true
          star.position.fromArray(s.position)
          star.position.y+=1.65
          star.position.x+=.51
          star.material.opacity=.84*v
        }
      }
      if(kind!=='workshop'&&kind!=='camping')continue
      const m=kind==='camping'?stick:gifts[s.trip.lane]
      m.visible=true
      actor.palm(occupied?-occupied:1,m.position)
      if(!occupied&&m!==stick)m.position.lerp(actor.palm(-1,other),.5)
      world.worldToLocal(m.position)
      m.scale.setScalar(s.effectWeight)
      m.rotation.set(m===stick?.33-1.58*smooth((t-5)/2):0,s.yaw,0,'YXZ')
      if(m!==stick)bows[s.trip.lane].scale.setScalar(Math.max(.001,smooth((t-3.35)/2.2)))
    }
    if(gift.visible&&blue.visible){
      const host=visitors.find(v=>v.state.trip?.kind==='workshop'&&v.state.trip.duo)
      if(!host)return
      const u=smooth((host.state.trip.t-6.25)/1.42)
      start.copy(gift.position)
      end.copy(blue.position)
      for(const [i,m] of gifts.entries()){
        // Pass on opposite sides so the two boxes never intersect.
        m.position.lerp(i?start:end,u)
        m.position.z+=(i?-.22:.22)*Math.sin(Math.PI*u)
        m.position.y+=.09*Math.sin(Math.PI*u)
      }
    }
  }
}
