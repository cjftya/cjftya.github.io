// One shared timeline drives the throwing arm, the projectile and the dodge.
export function encore(t,n){
  if(t<19)return null
  if(t<25){
    const round=Math.floor((t-19)/1.5),age=t-19-round*1.5
    const from=[0,n-1,1,n-2][round]
    const to=n-1-from
    return {kind:'snow',label:'눈싸움',from,to,age}
  }
  if(t<29)return {kind:'photo',label:'단체 사진',age:t-25}
  return {kind:'festival',label:'별빛 축제',age:t-29}
}
const clamp=x=>Math.min(1,Math.max(0,x))
export function encorePose(p,state,design,visitPose,grip){
  const {index:i,extra:e}=state.ensemble
  const {kind,age:t}=e
  const photo=kind==='photo',snow=kind==='snow'
  const w=state.weight*clamp(t*4)*clamp(((snow?1.5:4)-t)*4)
  const mode=photo?['stars','choose','stretch'][i%3]:snow?(i===e.from?'offer':'peek'):'dance'
  visitPose(p,{activity:{motion:mode},age:photo?1.1:t,weight:w},{lead:false})
  p.visit.grip=grip
  p.smile+=.51*w
  if(photo){
    p.tilt+=(i%2?-.14:.14)*w
    if(i%3===1)p.wink=w
    else p.blink=Math.max(p.blink,w)
  }else if(snow){
    if(i===e.from){
      p.visit.mode='throw'
      p.visit.throwArm=grip?-grip:Math.sign(e.to-i)
      p.visit.release=clamp((t-.17)/.26)
      p.roll+=.17*w*Math.sign(e.to-i)
    }
    if(i===e.to){
      const dodge=Math.sin(Math.PI*clamp((t-.78)/.66))**2
      p.crouch+=.21*dodge
      p.tilt+=.26*dodge
      p.blink*=1-dodge
    }
  }else p.lift+=.09*w*Math.max(0,Math.sin(t*6-i*.65))
}

export function createEncoreEffects({world,ball,box}){
  const snow=ball(world,0xedfaff,0,0,0,.12)
  const pieces=Array.from({length:26},(_,i)=>box(world,[0xffd278,0xff94c7,0x95edff,0xe7bbff][i%4],0,0,0,.065,.13,.035))
  return event=>{
    const e=event?.extra
    snow.visible=false
    if(e?.kind==='snow'&&e.age>=.4&&e.age<1.16){
      const u=(e.age-.4)/.76,a=event.cast[e.from].position,b=event.cast[e.to].position
      snow.visible=true
      snow.position.set(a[0]+(b[0]-a[0])*u,a[1]+1.14+.34*u+4.6*u*(1-u),a[2]+.61)
    }
    for(let i=0;i<pieces.length;i++){
      const m=pieces[i],u=e?.kind==='festival'?(e.age-(i%7)*.15)/2.85:-1
      m.visible=u>=0&&u<1
      if(!m.visible)continue
      m.position.set((i%2?1:-1)*(3.9-u*(i%9)*.64),1+14*u*(1-u),15.6+.85*Math.sin(i*4))
      m.rotation.set(u*12,i+u*5,u*8+i)
    }
  }
}
