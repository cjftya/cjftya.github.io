import {dialogue} from './address.js'
import {dispatch} from './rail.js'
import {preparePairs} from './winterPairs.js'
import {craftAt} from './snowPlay.js'
import {excursion,visits as resortVisits} from './holidays.js'
import {temperament,socialDrive} from './temperament.js'
import {gathering,groupCue} from './gathering.js'
import {pairPlay} from './pairPlay.js'
import {createBonds} from './bonds.js'
import {festival} from './festival.js'
import {exchange,cue,canWalk,matchPace} from './social.js'
// A shared simulation clock keeps both sides of an encounter in sync.
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[2]-b[2])
const clamp=x=>Math.min(1,Math.max(0,x))
const angle=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a))
// Neighbouring counters share an unobstructed forecourt.
const plazaPairs=new Set(['cafe/piano','cafe/ice','flowers/ice','chart/fountain','bamboo/scope','library/pond'])
export function createCompany(seats,storage,random){
  const people=[],meetings=new Set(),walks=new Set()
  const bonds=seats&&createBonds(people,seats,storage)
  const events=seats&&festival(people,seats,(cast,t)=>bonds.photo(cast,t),random)
  let now=0,climate,nextGroup=3.05,round=0
  function add(id,plan,design,actor,start){
    const person={id,style:temperament(id),plan,design,actor,base:plan.state,position:plan.state.position.slice(),
      yaw:plan.state.yaw,ready:design.profile?3.05:1.15,meeting:null,pace:1,offset:[0,0],near:new Set()}
    if(start){person.ready=start.ready;person.lastCompany=-start.alone}
    people.push(person)
    if(bonds&&design.profile)plan.connect({
      climate:()=>climate,
      joy:()=>bonds.mood(person,now).joy,
      drive:()=>socialDrive(person,now),
      suggest:from=>bonds.suggest(person,from,now),
      book:peer=>bonds.book(person,peer,now),
      wait:()=>!!person.date
    })
    return person
  }
  function touch(p,t){
    bonds?.release(p)
    p.ready=now+5
    if(p.meeting)finish(p.meeting)
    if(p.walk)endWalk(p.walk)
    p.actor.touch(t)
  }
  function finish(m){
    if(m.members){
      if(now-m.start>=m.duration)bonds.groupMemory(m.members,now)
      for(const p of m.members){p.meeting=null;p.ready=now+18}
      meetings.delete(m)
      return
    }
    if(bonds&&now-m.start>=m.duration){
      const [a,b]=m.pair
      bonds.remember(a,b,m.mode,now)
      const target=bonds.outing(a,b,now)
      if(target){
        const lines=dialogue(a.id,b.id,[
          [target.name+'까지 같이 갈까?',target.name+'까지 같이 가요!'],
          ['좋아! 나도 데려가!','좋아요! 옆에 딱 붙어 갈게요!']
        ],bonds.get(a,b)?.count??0)
        const walk={pair:m.pair,start:now,target,lines}
        walks.add(walk)
        a.walk=b.walk=walk
      }
    }
    for(const p of m.pair){
      p.meeting=null
      p.ready=now+18
    }
    meetings.delete(m)
  }
  const encounters=new Map(),lastPlay=new Map()
  let lastTrick=false
  const idleForTrick=p=>!p.invited&&!p.base.moving&&!p.base.amount&&!p.base.weight&&
    !p.base.pause&&!p.base.showcase&&!p.base.pet&&p.base.at!=='stage'
  function meet(a,b){
    const key=[a.id,b.id].sort().join('/')
    const memory=bonds?.get(a,b)
    const count=bonds?memory?.count??0:encounters.get(key)??0
    if(!bonds)encounters.set(key,count+1)
    // Keep the normal leader order except when an idle Popo already rolled a prank.
    const eligible=a.id==='popo'&&b.id==='hasiyo'&&!lastTrick&&memory?.mode!=='prank'&&
      idleForTrick(a)&&idleForTrick(b)&&
      (!bonds||bonds.mood(a,now).tired<=.5&&bonds.mood(b,now).tired<=.5)
    const script=eligible?exchange(a,b,count):null
    const trick=script?.mode==='prank'
    if(!trick&&(b.design.profile?.lead||(!a.design.profile?.lead&&count%2)))[a,b]=[b,a]
    bonds?.release(a)
    const greeting=trick?script:exchange(a,b,count)
    const scripted=trick||greeting.mode==='duet'||greeting.mode==='relay'
    const recall=scripted?null:bonds?.recall(a,b,now)
    const call=events&&(events.calledSoon(a,now+4.3)||events.calledSoon(b,now+4.3))
    const play=!call&&!recall&&!scripted&&pairPlay(a,b,greeting,lastPlay.get(key),count)
    if(play)lastPlay.set(key,play.activity)
    const m={pair:[a,b],start:now,trick,closeness:memory?.score??0,...(recall??greeting),...play}
    if(key==='hasiyo/popo')lastTrick=trick
    m.duration=m.lines.length>2?6:4.3
    a.near.add(b)
    b.near.add(a)
    meetings.add(m)
    a.meeting=b.meeting=m
  }
  function endWalk(walk){
    if(walk.target){
      if(walk.pair.every(p=>p.base.at===walk.target.id))bonds.remember(...walk.pair,'outing',now)
    }else if(now-walk.start>=2.5)bonds?.remember(...walk.pair,'walk',now)
    for(const p of walk.pair){
      p.walk=null
      p.ready=Math.max(now+3,p.ready)
    }
    walks.delete(walk)
  }
  function step(dt){
    now+=dt
    events?.step(now)
    for(const m of meetings){
      if(now-m.start>=m.duration||(m.members||m.trick||m.activity)&&(m.members??m.pair).some(p=>p.invited))finish(m)
    }
    if(events&&now>=nextGroup){
      const group=gathering(people,now,events,round)
      nextGroup=now+(group?32:.5)
      if(group){
        round++
        meetings.add(group)
        for(const p of group.members)p.meeting=group
      }
    }
    for(const p of people){
      p.limit=1
      if(p.date&&(p.invited||now>=p.date.until))bonds.release(p)
    }
    for(const walk of walks){
      const [a,b]=walk.pair
      if(walk.target){
        if(a.invited||b.invited||now-walk.start>36||distance(a.position,b.position)>4.8||
          walk.pair.every(p=>p.base.at===walk.target.id))endWalk(walk)
        else if(canWalk(a,b)){
          matchPace(a,b)
          const gap=distance(a.position,b.position)
          if(gap>2){
            const leader=a.plan.eta<b.plan.eta?a:b
            leader.limit*=1-.72*clamp((gap-2)/1.2)
          }
        }
        continue
      }
      if(now-walk.start>=7||distance(a.position,b.position)>3.2||!canWalk(a,b))endWalk(walk)
      else matchPace(a,b)
    }
    for(let i=0;i<people.length;i++)for(let j=i+1;j<people.length;j++){
      const a=people[i],b=people[j],pa=a.position,pb=b.position
      const dx=pb[0]-pa[0],dz=pb[2]-pa[2]
      const square=dx*dx+dz*dz
      if(square>3.8*3.8||Math.abs(pa[1]-pb[1])>.65){
        if(a.near.size)a.near.delete(b)
        if(b.near.size)b.near.delete(a)
        continue
      }
      const d=Math.sqrt(square),denom=Math.max(d,.001)
      const u=(dx*Math.sin(a.base.yaw)+dz*Math.cos(a.base.yaw))/denom
      const v=-(dx*Math.sin(b.base.yaw)+dz*Math.cos(b.base.yaw))/denom
      const together=a.base.at&&a.base.at===b.base.at
      const neighbors=a.design.profile&&b.design.profile&&a.base.at&&b.base.at&&
        plazaPairs.has([a.base.at,b.base.at].sort().join('/'))
      const visitor=(a.base.moving&&b.base.at&&a.base.target!==b.base.at&&u>.53)||(b.base.moving&&a.base.at&&b.base.target!==a.base.at&&v>.53)
      const approaching=a.base.moving&&b.base.moving&&u>.45&&v>.45
      const date=a.date?.peer===b
      const ready=!resortVisits[a.base.at]&&!resortVisits[b.base.at]&&!a.base.pause?.life&&!b.base.pause?.life&&(!a.date&&!b.date||date)&&!a.invited&&!b.invited&&!a.near.has(b)&&!a.meeting&&!b.meeting&&!a.walk&&!b.walk&&now>=Math.max(a.ready,b.ready)
      if(ready&&a.design.profile&&b.design.profile&&d<2.85&&canWalk(a,b)){
        bonds?.release(a)
        const walk={pair:[a,b],start:now}
        walks.add(walk)
        a.walk=b.walk=walk
        a.near.add(b)
        b.near.add(a)
      }else if(ready&&d>=1.12&&d<(neighbors||date?3.55:2.22)&&
        (neighbors||together||approaching||visitor)&&a.design.reactions.includes('wave')&&b.design.reactions.includes('wave'))meet(a,b)
      // Maintain a gap behind someone heading the same way.
      if(a.base.moving&&b.base.moving&&Math.cos(a.base.yaw-b.base.yaw)>.55){
        const follower=u>.74?a:v>.74?b:null
        if(follower)follower.limit=Math.min(follower.limit,clamp((d-1.16)/.63))
      }
    }
    if(bonds)preparePairs(people,bonds,now)
    dispatch(people,now,bonds)
    const decay=Math.exp(-dt*3),blend=clamp(dt*10)
    for(const p of people){
      p.pace+=blend*(p.limit-p.pace)
      if(p.base.activity?.duo||p.base.at==='station')p.pace=1
      if(!p.hold&&!p.meeting&&!(p.walk?.target&&p.base.at))p.plan.update(dt*p.pace)
      const [x,y,z]=p.base.position
      p.position=[x+p.offset[0]*decay,y,z+p.offset[1]*decay]
      // Resolve entrance traffic against the visible ride, not the
      // starting mark. Keep the simulation origin for the render pass.
      const s=p.base
      const boarding=s.at==='station'&&s.activity?.departed
      if(seats&&(boarding||s.at==='slope'||s.at==='rink')&&!s.waiting&&!p.hold&&!p.meeting&&!p.walk){
        const ride={...s,position:p.position}
        if(excursion(ride)){
          p.rideOrigin=p.position
          p.rideX=ride.position[0]
          p.rideZ=ride.position[2]
          p.position=ride.position
        }
      }
    }
    separate(people,dt)
    for(const p of people){
      if(p.rideOrigin){
        p.rideOrigin[0]+=p.position[0]-p.rideX
        p.rideOrigin[2]+=p.position[2]-p.rideZ
        p.position=p.rideOrigin
        p.rideOrigin=null
      }
      p.offset[0]=p.position[0]-p.base.position[0]
      p.offset[1]=p.position[2]-p.base.position[2]
      let target=p.base.yaw
      if(p.meeting?.members){
        const m=p.meeting,age=now-m.start
        const [x,,z]=m.center
        target=Math.atan2(x-p.position[0],z-p.position[2])
        if(Math.hypot(x-p.position[0],z-p.position[2])<.45)target=0
        // Turn in toward the group, then open to the audience for the finale.
        const inward=angle(m.yaw,target)
        target=m.yaw+Math.max(-.74,Math.min(.74,inward))*(age>m.duration-1.9?.42:1)
        if(age>m.duration-.55)target=p.base.yaw
      }else if(p.meeting){
        const [a,b]=p.meeting.pair,other=a===p?b:a
        const [x,,z]=other.position
        target=Math.atan2(x-p.position[0],z-p.position[2])
      }
      const diff=angle(p.yaw,target)
      p.yaw+=Math.sign(diff)*Math.min(Math.abs(diff),dt*5.6)
    }
  }
  function update(delta,weather){
    climate=weather
    const seconds=Math.min(1,Math.max(0,delta)),n=Math.max(1,Math.ceil(seconds*60))
    for(let i=0;i<n;i++)step(seconds/n)
    for(const p of people){
      const s=p.base,m=p.meeting
      const age=m?now-m.start:0
      const role=m?.pair?.[0]===p?0:1
      const social=m?.members?groupCue(m,p,age):m?cue(m,role,age):null
      if(social)social.strideWeight=s.amount*p.pace*(1-social.blend)
      const buddy=p.walk?.pair.find(q=>q!==p)
      const companion=buddy&&{peer:buddy.design.name,other:buddy.position,age:now-p.walk.start,
        side:Math.sign((buddy.position[0]-p.position[0])*Math.cos(p.yaw)-(buddy.position[2]-p.position[2])*Math.sin(p.yaw))}
      if(companion&&p.walk.target){
        const {age}=companion
        const first=p.walk.pair[0]===p
        if(first&&age<1.8)companion.line=p.walk.lines[0]
        if(!first&&age>1.95&&age<3.65)companion.line=p.walk.lines[1]
        companion.leading=first
      }
      p.state={...s,hold:p.hold,position:p.position,yaw:p.yaw,amount:m?0:s.amount*p.pace,
        pause:m?null:s.pause,weight:m?0:s.weight,social,companion,mood:bonds?.mood(p,now)}
      const verb={relay:'서로 포즈 배우기',duet:'함께 춤추기',prank:age<2?'장난치기':'놀라서 웃기',chat:'이야기 나누기',greet:'인사 나누기'}
      p.label=m?.members?m.members.length+'인 모임 · '+m.label:m?social.peer+' · '+(m.label??(age>m.duration-.8?'마주 보고 웃기':verb[m.mode])):
        companion?companion.peer+' · '+(p.walk.target?p.walk.target.name+'까지 함께 걷기':'함께 걷는 중'):p.pace<.5?'앞사람을 기다리는 중':p.plan.label
    }
    for(const p of people){
      if(p.invited||p.date||p.state.at!=='market'&&p.state.at!=='sled')continue
      const craft=craftAt(p.state)
      if(craft){p.state.craft=craft;p.label=craft.label}
    }
    for(const p of people)if(p.date)p.label=p.date.peer.design.name+(p.base.moving?' 만나러 가는 중':' 기다리는 중')
    events?.render()
  }
  return {add,touch,update,people,affinity:(a,b)=>bonds?.get(a,b)?.score??0,describe:p=>bonds?.describe(p,now),get event(){return events?.current}}
}

function separate(people,dt){
  const spacing=1.08
  // Project overlapping footprints apart. For head-on encounters start
  // steering before contact so that both can pass on their right.
  const passes=people.length>2?5:1
  for(let pass=0;pass<passes;pass++){
    let corrected=false
    for(let i=0;i<people.length;i++)for(let j=i+1;j<people.length;j++){
      const a=people[i],b=people[j],p=a.position,q=b.position
      const dx=q[0]-p[0],dz=q[2]-p[2]
      const square=dx*dx+dz*dz
      if(square>2.1*2.1||Math.abs(p[1]-q[1])>.65)continue
      if(pass&&square>=spacing*spacing)continue
      // A passenger follows a fixed boarding arc. Give the passing
      // walker the full correction instead of moving the passenger.
      const lockedA=a.rideOrigin&&a.base.at==='station'
      const lockedB=b.rideOrigin&&b.base.at==='station'
      if(lockedA&&lockedB)continue
      const shareA=lockedA?0:lockedB?2:1,shareB=2-shareA
      if(!pass&&!a.meeting&&!b.meeting&&(a.base.moving||b.base.moving)){
        const moving=a.base.moving?a:b,sign=moving===a?1:-1
        const x=Math.sin(moving.base.yaw)*sign,z=Math.cos(moving.base.yaw)*sign
        const side=dx*z-dz*x
        if(dx*x+dz*z>0&&Math.abs(side)<spacing&&
          (!a.base.moving||!b.base.moving||Math.cos(a.base.yaw-b.base.yaw)<-.35)){
          const push=(side>0?-1:1)*Math.min(dt*1.85,(spacing-Math.abs(side))*.5)
          corrected=true
          p[0]+=z*push*shareA;p[2]-=x*push*shareA;q[0]-=z*push*shareB;q[2]+=x*push*shareB
        }
      }
      const gap=distance(p,q)
      if(gap<spacing-1e-8){
        corrected=true
        const k=(spacing-gap)*.5
        const vx=gap?(q[0]-p[0])/gap:1,vz=gap?(q[2]-p[2])/gap:0
        p[0]-=vx*k*shareA;p[2]-=vz*k*shareA;q[0]+=vx*k*shareB;q[2]+=vz*k*shareB
      }
    }
    if(!corrected)break
  }
}
