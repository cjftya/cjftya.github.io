import {visits as resortVisits} from './holidays.js'
import {taskLabel} from './facilities.js'
import {stageLimit} from './autonomy.js'
import {route} from './navigation.js'
import {stops} from './routes.js'

const places=new Map(stops.map(stop=>[stop.id,stop]))
const gap=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]))
const turn=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a))
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}

// Include both assigned slots, not just the centre of a shared stage.
function journey(from,to,start,end){
  const path=[],{points}=route(from,to,true)
  if(from===to)points.length=0
  // On the open deck head straight for the assigned mark. Stay on
  // the centre path until clear of the arch and the lighting towers.
  const inside=([x,,z])=>Math.abs(x)<4.95&&z>12.26
  if(from==='stage')while(points.length&&inside(points[0]))points.shift()
  if(to==='stage')while(points.length&&inside(points.at(-1)))points.pop()
  points.unshift(start)
  points.push(end)
  let length=0
  for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i],size=gap(a,b)
    if(size<1e-7)continue
    path.push({a,b,size,start:length,yaw:Math.atan2(b[0]-a[0],b[2]-a[2])})
    length+=size
  }
  return {path,length}
}

// The destination is reserved before leaving. Busy stops never displace a resident.
export function createRoutine(id,config,seats,random=Math.random,start){
  const {home,choices,activities,speed=1.14}=config
  let current=start?.at??home,slot=seats.claim(id,current),trip,previous,elapsed=start?.age??0,index=0,d=0,retry=0
  if(!slot)throw new Error('Occupied start: '+current)
  const state={position:slot.position,yaw:start?slot.yaw:config.yaw??slot.yaw,at:current,target:current,
    age:elapsed,weight:0,moving:false,stride:0,amount:0,slope:0,
    activity:start?{...activities[current],duration:start.length,lane:places.get(current).slots.indexOf(slot)}:activities[home]}
  const mind=config.createMind?.(random,start)
  const visits=new Map([[current,1]])
  const onStage=()=>row!=null&&state.at==='stage'&&slot===places.get('stage').slots[7+row]
  let row,friendship
  function startTrip(target,next){
    state.waiting=false
    if(state.pause)state.pause.fade=1
    if(mind)state.purpose=mind.reason(target)
    trip=journey(current,target,slot.position,next.position)
    // Two half steps bracket the route. Both feet start and finish together.
    state.steps=Math.max(1,Math.round(trip.length/(config.gait?.length??.31)))
    state.stepLength=trip.length/state.steps
    slot=next
    previous=current
    current=target
    index=d=elapsed=0
    Object.assign(state,{moving:true,target,at:null,activity:null,weight:0,age:0,stride:.5})
  }
  function depart(){
    const all=row!=null?['stage']:mind?.rank(current,visits,seats,friendship?.joy(),friendship?.climate(),friendship?.drive())??choices[current],options=all.filter(s=>s!==previous)
    const list=options.length?options:all
    // When the last new destination is occupied, approach it via a nearby
    // stop instead of repeatedly booking trips to unrelated districts.
    if(mind&&visits.size===places.size-1&&!visits.has(list[0])){
      const goal=places.get(list[0]).position
      list.sort((a,b)=>gap(places.get(a).position,goal)-gap(places.get(b).position,goal))
    }
    const visit=friendship?.suggest(current)
    const first=mind?0:Math.floor(random()*list.length)
    for(let i=visit?-1:0;i<list.length;i++){
      // Give a first visit a turn in the shared queue before taking a repeat trip.
      if(i>0&&mind&&!visits.has(list[0])&&visits.has(list[i])&&elapsed<state.activity.duration+1.4)continue
      const target=i<0?visit.to:list[(first+i)%list.length]
      if(row==null&&mind&&target==='stage'&&seats.occupancy(target)>=stageLimit)continue
      const next=seats.depart(id,current,target,!mind||i===0,row)
      if(!next)continue
      if(visit&&target===visit.to)friendship.book(visit.peer)
      startTrip(target,next)
      return
    }
    state.waiting=true
    retry=.35
  }
  function step(dt){
    elapsed+=dt
    let yaw
    if(!trip){
      const time=row!=null&&!resortVisits[state.at]?onStage()?Infinity:Math.min(3,state.activity.duration):state.activity.duration
      state.age=elapsed
      const moment=row==null&&state.activity.moment
      if(moment&&elapsed<4)state.pause={...moment,age:elapsed,impulse:true}
      else if(state.pause?.impulse)state.pause=null
      const intro=moment?3.4:previous===undefined?2.7:0
      state.weight=ease((elapsed-intro-.66)/.48)*ease((time-elapsed)/.52)
      yaw=state.at===home&&previous===undefined&&elapsed<2.7?state.yaw:slot.yaw
      retry-=dt
      if(elapsed>=time&&retry<=0){
        if(friendship?.wait())elapsed=time
        else depart()
      }
      if(mind&&state.waiting)state.pause=mind.pause(elapsed-time)
    }
    if(trip){
      if(state.pause){
        state.pause.fade-=dt/.32
        if(state.pause.fade<=0)state.pause=null
      }
      let edge=trip.path[index]
      const angle=turn(state.yaw,edge.yaw)
      const speedFactor=ease((elapsed-.24)/.4)*Math.min(1,Math.sqrt((trip.length-d)/.22))
      const advance=Math.min(trip.length-d,dt*speed*(row!=null?1.22:1)*speedFactor*Math.max(0,Math.cos(angle)))
      d+=advance
      while(index<trip.path.length-1&&d>=edge.start+edge.size){
        edge=trip.path[++index]
      }
      yaw=edge.yaw
      const f=(d-edge.start)/edge.size
      state.position=edge.a.map((v,i)=>v+f*(edge.b[i]-v))
      const grade=(edge.b[1]-edge.a[1])/edge.size
      state.slope+= (Math.asin(grade)-state.slope)*(1-Math.exp(-20*dt))
      state.stride=.5+d/state.stepLength
      state.amount=ease(d/.19)*ease((trip.length-d)/.19)
      if(d>=trip.length-1e-6){
        visits.set(current,(visits.get(current)??0)+1)
        const arrival=mind?.arrive(current,trip.length,activities[current],friendship?.joy(),friendship?.climate())??activities[current]
        const activity=resortVisits[current]?{...arrival,lane:places.get(current).slots.indexOf(slot),duration:resortVisits[current][0],moment:null}:arrival
        trip=null
        elapsed=0
        Object.assign(state,{moving:false,at:current,activity,position:slot.position,slope:0,amount:0,age:0,stride:0,steps:0})
      }
    }
    const diff=turn(state.yaw,yaw)
    state.yaw+=Math.sign(diff)*Math.min(Math.abs(diff),dt*5.6)
    return state
  }
  // Substep slow frames without replaying time spent in a background tab.
  function update(delta){
    const seconds=Math.max(0,Math.min(1,delta))
    const count=Math.max(1,Math.ceil(seconds*60))
    for(let i=0;i<count;i++)step(seconds/count)
    return state
  }
  return {update,state,onStage,startTrip,
    get wish(){return mind?.wish},
    connect(hooks){friendship=hooks},
    get fatigue(){return mind?.fatigue},
    get eta(){return trip?(trip.length-d)/speed:0},
    skipTrain(){
      if(state.at!=='station'||state.activity.departed)return
      state.activity.cancelled=true
      state.age=elapsed=state.activity.duration
    },
    invite(i){row=i;retry=0;seats.cancelQueue(id)},
    dismiss(){
      seats.cancelQueue(id)
      row=undefined
      if(state.at==='stage')elapsed=state.activity.duration
    },
    get label(){
    const place=places.get(current).name
    if(state.pause?.impulse)return state.pause.label
    if(state.waiting)return state.pause?.label??'길이 열리길 기다리는 중'
    return state.moving?place+(state.purpose?' · '+state.purpose:'')+' 가는 중':place+' · '+(mind?taskLabel(state):state.activity.label)
  }}
}
