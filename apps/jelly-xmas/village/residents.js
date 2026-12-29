import {planOpening} from './opening.js'
import {directWinter} from './holidays.js'
import {poseDue,poseRate} from './renderBudget.js'
import {occupiedHand} from './facilities.js'
import {createCompany} from './company.js'
import {createRoutine} from './routine.js'
import {createReservations} from './navigation.js'
import {Frustum,Matrix4,Sphere,Vector3} from 'three'
import {createActor} from '../characters/rig.js'
import {softForms} from '../characters/forms.js'
import {characters} from '../characters/registry.js'

export function placeResidents(kit,placements,interactions,registry=characters,session){
  const residents=new Map(),views=[]
  let storage
  try{storage=globalThis.localStorage}catch{}
  const enabled=placements.length>=14,seats=createReservations(enabled),company=createCompany(enabled?seats:null,storage,session?.random),routines=new Map(),active=new Map(),meetings=[],visitors=[]
  const frustum=new Frustum(),vp=new Matrix4(),bounds=new Sphere()
  let lastTime
  function draw(entry,t,sample=true){
    const {actor,person}=entry
    const {state,id}=person
    actor.update(t,state,sample)
    if(state.social?.activity==='snow'||state.at&&state.effectWeight>.01)
      visitors.push({id,state,actor,occupied:occupiedHand(person.design)})
    if(state.at){
      const current=active.get(state.at)
      if(!current||(!current.ensemble&&state.ensemble)||(!!current.ensemble===!!state.ensemble&&state.effectWeight>current.effectWeight))
        active.set(state.at,state)
    }
  }
  const starts=enabled&&session?planOpening(placements.map(p=>registry.get(p.id)),company.affinity,session.climate,session.random):null
  const forms={...kit,...softForms(kit.mesh)}
  for(const {id,x,y,z,yaw=0,scale=1,pitch=.075,zoom=4.85,radius=1.04} of placements){
    const design=registry.get(id)
    if(!design||residents.has(id))throw new Error('Unknown or repeated resident: '+id)
    if(![x,y,z,yaw,scale,pitch,zoom,radius].every(Number.isFinite)||Math.min(scale,zoom,radius)<=0)
      throw new Error('Invalid placement: '+id)
    const actor=createActor(forms,design,{x,y,z,yaw,scale})
    residents.set(id,actor)
    const view={id,name:design.name,color:design.profile?.color,root:actor.root,close:true,camera:[x,y+actor.height*scale*.54,z,yaw,pitch,zoom]}
    views.push(view)
    let person
    if(design.routine){
      const start=starts?.get(id)
      person=company.add(id,createRoutine(id,design.routine,seats,session?.random,start),design,actor,start)
      routines.set(id,{actor,person,view,yaw,zoom,phase:(routines.size*.618)%1,offset:actor.height*scale*.54})
    }
    interactions.add({type:'friend',node:actor.root,local:new Vector3(0,actor.height*.55,0),
      radius,onTap:t=>person?company.touch(person,t):actor.touch(t)})
  }
  // Advance only the simulation, before the first draw. This gives walkers
  // a real route and a valid stride without synthesizing poses or memories.
  if(starts){
    company.update(.9,session.climate)
    company.update(.9,session.climate)
  }
  return {
    views,
    greet(id,t){
      const intro=registry.get(id)?.intro
      if(intro)residents.get(id)?.touch(t-.36,intro)
    },
    active,meetings,visitors,people:company.people,
    get event(){return company.event},
    describe(id){
      const entry=routines.get(id)
      return entry&&company.describe(entry.person)
    },
    speaker(id){
      const person=routines.get(id)?.person
      const guest=person?.state?.trip?.line?person:company.people.find(p=>p.state?.at===id&&p.state.trip?.line)
      if(guest){
        const {view,offset}=routines.get(guest.id)
        return {id:guest.id,name:view.name,position:guest.state.position,height:offset*2,line:guest.state.trip.line}
      }
      if(person?.state?.fete?.line){
        const {view,offset}=routines.get(id)
        return {id,name:view.name,position:person.state.position,height:offset*2,line:person.state.fete.line}
      }
      if(person?.state?.pet?.line){
        const {view,offset}=routines.get(id)
        return {id,name:view.name,position:person.position,height:offset*2,line:person.state.pet.line}
      }
      const e=company.event
      if(e?.speaker&&(id==='stage'||person?.state?.ensemble)){
        const {view,offset}=routines.get(e.speaker.id)
        return {id:e.speaker.id,name:view.name,position:e.speaker.position,height:offset*2,line:e.line}
      }
      const walker=person?.walk?.pair.find(p=>p.state?.companion?.line)
      if(walker){
        const {view,offset}=routines.get(walker.id)
        return {id:walker.id,name:view.name,position:walker.position,height:offset*2,line:walker.state.companion.line}
      }
      const speaker=(person?.meeting?.members??person?.meeting?.pair)?.find(p=>p.state?.social?.speaking)
      if(!speaker)return
      const {view,offset}=routines.get(speaker.id)
      return {id:speaker.id,name:view.name,position:speaker.position,height:offset*2,line:speaker.state.social.line}
    },
    adjustDetail(camera){
      camera.updateMatrixWorld()
      frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
      for(const [id,actor] of residents){
        const entry=routines.get(id)
        if(entry?.pending){
          entry.pending=false
          bounds.center.fromArray(entry.person.state.position)
          bounds.center.y+=entry.offset
          bounds.radius=entry.offset+1.15
          actor.root.visible=actor.shadow.visible=frustum.intersectsSphere(bounds)
          if(!actor.root.visible){
            entry.rate=null
            continue
          }
          const screenHeight=entry.offset*camera.projectionMatrix.elements[5]/
            Math.max(1,camera.position.distanceTo(bounds.center))
          const rate=poseRate(entry.person.state,screenHeight)
          draw(entry,lastTime,poseDue(entry,lastTime,rate))
        }
        if(actor.root.visible)actor.adjustDetail(camera)
      }
    },
    label(id){if(id==='stage')return company.event?.label??'';return routines.get(id)?.person.label??''},
    update(t,lineup=false,defer=false,playmates,climate){
      const dt=lastTime==null?0:t-lastTime
      lastTime=t
      active.clear()
      meetings.length=visitors.length=0
      if(!lineup)company.update(dt,climate)
      playmates?.(company.people,t,lineup)
      if(!lineup)directWinter(company.people,climate?.event)
      let i=0
      for(const [id,actor] of residents){
        const memberGroup=registry.get(id).profile?.group??'honeyz'
        const visible=!lineup||memberGroup===lineup
        actor.root.visible=actor.shadow.visible=visible
        const entry=routines.get(id)
        if(entry){
          entry.pending=false
          if(lineup||!defer)entry.rate=null
        }
        if(!visible)continue
        if(lineup){
          const slot=i++-(lineup==='lymslt'?1.5:2)
          actor.update(t,{showcase:registry.get(id).intro,position:[slot*(lineup==='lymslt'?1.68:lineup==='acaxia'?1.41:1.34),.85,14.94-Math.abs(slot)*.07],
            yaw:-slot*.041,amount:0,weight:0,stride:0,slope:0,age:0})
          continue
        }
        if(!entry){actor.update(t);continue}
        const {person,view,offset,yaw,zoom}=entry
        const state=person.state
        const [x,y,z]=state.position
        view.camera[0]=x
        view.camera[1]=y+offset
        view.camera[2]=z
        view.camera[3]=yaw+((state.activity?.angle??yaw)-yaw)*state.weight
        view.camera[4]=state.at==='piano'?.58:state.moving?.34:.16
        view.camera[5]=zoom
        if(state.moving&&registry.get(id).profile){
          view.camera[3]=state.yaw+.67
          view.camera[4]=.27
        }
        if(state.trip){
          view.camera[3]=state.at==='station'?1.12:state.at==='slope'?.81:state.at==='workshop'?1.23:state.at==='camping'?1.57:.28
          view.camera[4]=.39
          view.camera[5]=state.at==='station'?1.9:3.2
        }
        view.observed=false
        view.gathering=!!state.social?.radius
        view.paired=!!(state.social&&registry.get(id).profile)
        if(state.social?.role===0&&!state.social.radius)meetings.push(state)
        if(state.pet){
          view.paired=true
          const {px,pz,w}=state.pet
          view.camera[0]+=(px-x)*.45*w
          view.camera[1]-=.17*w
          view.camera[2]+=(pz-z)*.45*w
          view.camera[4]+=.27*w
          view.camera[5]+=(3.55-zoom)*w
        }
        if(state.companion){
          const [ox,,oz]=state.companion.other
          const blend=Math.min(1,state.companion.age*1.8)
          view.camera[0]+=(ox-x)*.5*blend
          view.camera[2]+=(oz-z)*.5*blend
          view.camera[5]=zoom+(Math.min(3.55,zoom)-zoom)*blend
        }
        if(state.social?.radius){
          const {other,radius,blend}=state.social
          for(let j=0;j<3;j++)view.camera[j]+=(other[j]-state.position[j])*blend
          view.camera[3]=state.social.yaw
          view.camera[4]=.67
          view.camera[5]=Math.min(zoom,17/(radius*2+2.1))
        }else if(view.paired&&state.social){
          const [ox,oy,oz]=state.social.other
          const angle=Math.atan2(ox-x,oz-z)
          // Prefer the open side of the shop row, away from the trees.
          const blend=state.social.blend
          view.camera[0]+=(ox-x)*.5*blend
          view.camera[1]+=(oy-y)*.5*blend
          view.camera[2]+=(oz-z)*.5*blend
          const side=angle-Math.round(angle/Math.PI-.5)*Math.PI-Math.PI/2
          view.camera[3]=x< -25&&Math.sin(side)<-.8?side+Math.PI:side
          const reveal=Math.min(1,state.social.age*2,(state.social.duration-state.social.age)*2)
          state.social.openAngle=Math.sin(view.camera[3]-angle)*reveal
          view.camera[4]+=(.36-view.camera[4])*blend
          view.camera[5]+=(Math.min(4.1,14/(Math.hypot(ox-x,oz-z)+1.7))-zoom)*blend
        }
        if(state.trip?.duo){
          const peer=company.people.find(p=>p!==person&&p.state.trip?.duo===state.trip.duo)
          if(peer){
            state.trip.other=peer.state.position
            const blend=state.trip.w
            for(let i=0;i<3;i++)view.camera[i]+=(peer.state.position[i]-state.position[i])*.5*blend
            if(state.at!=='station'){
              view.camera[3]=state.at==='workshop'?.12:.31
              view.camera[5]=2.9
            }
          }
        }
        if(state.ensemble)view.camera.splice(0,6,.29,1.91,15.78,0,.15,2.03)
        if(defer)entry.pending=true
        else draw(entry,t)
      }
    }
  }
}
