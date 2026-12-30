import {watchDistance} from './sightlines.js'
import * as T from 'three'
const {sin,cos,PI:pi}=Math

export function buildViews(landmarks,residents){
  const views=[landmarks[0],...residents,...landmarks.slice(1)]
  if(!landmarks.length||new Set(views.map(view=>view.id)).size!==views.length)
    throw new Error('A home and unique view IDs are required')
  return views
}

// Keep the line of sight clear of foreground conifers without moving the target.
// Penalty for changing sides prevents left/right oscillation near a trunk.
export function clearOrbit(target,trees,previous=0){
  const [x,y,z,yaw,pitch]=target
  const cones=[]
  for(const [tx,ty,tz,h] of trees){
    const dx=tx-x,dz=tz-z,d2=dx*dx+dz*dz
    if(d2>25||d2<.09)continue
    const d=Math.sqrt(d2),height=y+Math.tan(pitch)*d-ty
    if(height<-.56||height>h+.42)continue
    const r=.54+h*.24*(1-Math.min(1,Math.max(0,height/h))*.78)
    cones.push({dx,dz,r})
  }
  if(!cones.length)return 0
  let best=Infinity,result=0
  for(let n=-6;n<=6;n++){
    const shift=.17*n,a=yaw+shift,s=sin(a),c=cos(a)
    let cost=shift*shift+.23*(previous-shift)**2
    for(const {dx,dz,r} of cones){
      if(dx*s+dz*c<=0)continue
      cost+=6*Math.max(0,r-Math.abs(dx*c-dz*s))**2
    }
    if(cost<best){result=shift;best=cost}
  }
  return result
}

// Keep depth precision in overhead views without clipping the near village rim.
// Stage close-ups still exclude foreground houses, but leave room for both
// lighting towers, even at the most oblique angle. Release the cut on zoom-out.
export function cameraNear(distance,height,pitch,zoom,stageView,yaw=0){
  const wide=T.MathUtils.smoothstep(distance,36,49)*T.MathUtils.smoothstep(pitch,.38,.8)
  const near=1+11*wide
  if(!stageView)return near
  // Include the near stretch of the sky railway in the front shot from
  // the start. Keep the tighter rear cutoff that hides foreground houses.
  const front=T.MathUtils.smoothstep(Math.cos(yaw),.45,.94)
  const clearance=Math.max(8.5+3.1*front,height*.6*Math.tan(pitch)+1)
  return T.MathUtils.lerp(near,Math.max(near,distance-clearance),T.MathUtils.smoothstep(zoom,.55,1.4))
}

// Keep vertical dragging monotonic even in the shallowest stage view.
export function stagePitch(pitch,zoom,yaw){
  const lift=Math.min(.14,Math.max(0,pitch-.08)*2/3)
  return pitch-lift*T.MathUtils.smoothstep(zoom,.55,1.54)*T.MathUtils.smoothstep(Math.cos(yaw),.45,.94)
}

export function createCamera({$,cam,tap,landmarks,residents,bounds,treeBases=[]}){
  let correction=0
  const views=buildViews(landmarks,residents)
  let idx=0,v=views[0].camera.slice(),goal=v.slice()
  let anchor=goal.slice(),manual=false
  let orbit=null,referenceZoom=0
  const places=$('places')
  views.forEach(({name},i)=>places.add(new Option(name,i)))
  places.onchange=()=>select(places.selectedIndex)
  function select(i){idx=(i+views.length)%views.length;places.selectedIndex=idx
   goal=views[idx].camera.slice()
   anchor=goal.slice()
   manual=false
   orbit=null
   correction=0
   goal[3]+=Math.round((v[3]-goal[3])/(2*pi))*2*pi
   $('jump').querySelector('span').textContent=views[idx].name}
  $('prev').onclick=()=>select(idx-1);$('next').onclick=()=>select(idx+1);$('reset').onclick=()=>select(0)
  $('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
  if(!document.fullscreenEnabled)$('full').remove()
  const el=$('scene'),pts=new Map,clamp=T.MathUtils.clamp
  let gesture=null
  function viewHeight(k,ratio){
   const wide=1-T.MathUtils.smoothstep(k,.4,.81)
   return Math.max(16.4,(15.9+2.9*wide)/ratio)/k
  }
  // Snapshot the midpoint and span together so sequential pointer events never
  // accumulate drift when both fingers translate by the same amount.
  function sample(){
   const [p,q]=pts.values()
   if(!q)return {x:p.x,y:p.y,span:0}
   return {x:(p.x+q.x)/2,y:(p.y+q.y)/2,span:Math.max(8,Math.hypot(p.x-q.x,p.y-q.y))}
  }
  function begin(canTap=false){
   if(!pts.size){gesture=null;return}
   const first=pts.values().next().value
   gesture={...sample(),origin:goal.slice(),pan:pts.size===2||first.pan,canTap,at:first.at}
  }
  function moveCamera(start,dx,dy,k){
   const [x,y,z,a,b]=start
   const unit=viewHeight(k,innerWidth/innerHeight)/innerHeight
   // Camera right and up vectors in world coordinates.
   goal[0]=clamp(x-unit*(dx*cos(a)+dy*sin(a)*sin(b)),...bounds.x)
   goal[1]=clamp(y+unit*dy*cos(b),...bounds.y)
   goal[2]=clamp(z+unit*(dx*sin(a)-dy*cos(a)*sin(b)),...bounds.z)
  }
  function takeControl(){
    if(!manual&&cam.userData.orbit){
      // Keep the rendered shot, including any tree avoidance or pair framing.
      // The preset may still be easing toward a very different view.
      orbit=cam.userData.orbit
      referenceZoom=v[5]
      for(let i=0;i<6;i++){
        goal[i]=v[i]
        if(gesture)gesture.origin[i]=v[i]
      }
    }
    manual=true
    correction=0
  }
  el.oncontextmenu=e=>e.preventDefault()
  el.onpointerdown=e=>{
   if(pts.size>=2)return
   const pan=e.button===2||e.button===1||e.shiftKey
   el.setPointerCapture(e.pointerId)
   pts.set(e.pointerId,{x:e.clientX,y:e.clientY,pan,at:e.timeStamp})
   begin(pts.size===1&&!pan&&e.button===0)
  }
  el.onpointermove=e=>{
   const p=pts.get(e.pointerId)
   if(!p)return
   p.x=e.clientX;p.y=e.clientY
   const {x,y,span}=sample(),g=gesture,dx=x-g.x,dy=y-g.y
   if(g.canTap&&Math.hypot(dx,dy)<=7)return
   g.canTap=false
   takeControl()
   if(g.pan){
    const zoom=g.span?clamp(g.origin[5]*span/g.span,...bounds.zoom):g.origin[5]
    goal[5]=zoom
    // Keep the point under the pinch midpoint anchored as the scale changes.
    const ratio=innerWidth/innerHeight
    const scale=viewHeight(g.origin[5],ratio)/viewHeight(zoom,ratio)-1
    moveCamera(g.origin,dx-(g.x-innerWidth/2)*scale,dy-(g.y-innerHeight/2)*scale,zoom)
   }else{
    goal[3]=g.origin[3]-dx*.006
    goal[4]=clamp(g.origin[4]+dy*.004,Math.min(.12,g.origin[4]),1.19)
   }
  }
  function release(e){
   if(!pts.delete(e.pointerId))return
   const g=gesture
   begin()
   if(e.type==='pointerup'&&g.canTap&&e.timeStamp-g.at<550&&Math.hypot(e.clientX-g.x,e.clientY-g.y)<=7)
    tap(e.clientX,e.clientY)
  }
  el.onpointerup=el.onpointercancel=el.onlostpointercapture=release
  el.onwheel=e=>{
   e.preventDefault()
   takeControl()
   goal[5]=clamp(goal[5]*Math.exp(-e.deltaY*.001),...bounds.zoom)
   begin()
  }

  const initial=views.findIndex(view=>location.hash==='#'+view.id)
  if(initial>=0){select(initial);v=goal.slice()}
  let closeView=views[idx].gathering?.82:views[idx].close?1:0
  function update(ease){
    // Apply target displacement to both ends of the interpolation. Preserve user pan and orbit.
    if(views[idx].id==='duo'){
      for(const i of [0,1,2,3,4,5]){
        if(manual&&i>=3)continue
        const target=views[idx].camera[i],delta=target-anchor[i]
        anchor[i]=target
        if(i<3)v[i]+=delta
        goal[i]+=delta
        if(gesture)gesture.origin[i]+=delta
      }
    }
    const paired=views[idx].paired&&!manual
    if(views[idx].close){
      const target=views[idx].camera
      for(const i of [0,1,2,3,4,5]){
        if(manual&&i>=3)continue
        const delta=target[i]-anchor[i]
        anchor[i]=target[i]
        goal[i]+=delta
        if(i<3&&Math.abs(delta)<.44)v[i]+=delta
        if(gesture)gesture.origin[i]+=delta
      }
      goal[4]=clamp(goal[4],.075,1.19)
    }
    const watching=views[idx].observed&&!manual
    if(watching){
      correction=0
      for(let i=0;i<6;i++)v[i]=goal[i]=views[idx].camera[i]
    }else if(!gesture)correction=views[idx].close&&!manual&&!paired?clearOrbit(goal,treeBases,correction):0
    for(let i=0;i<v.length;i++){
      const desired=goal[i]+(i===3?correction:0)
      const diff=desired-v[i]
      const delta=i===3&&views[idx].close?Math.atan2(Math.sin(diff),Math.cos(diff)):diff
      const amount=paired?1-(1-ease)**1.65:i===3&&views[idx].close?1-(1-ease)**.31:ease
      v[i]=Math.abs(delta)<.00012?desired:v[i]+delta*amount
    }
    let [x,y,z,a,b,k]=v,ratio=innerWidth/innerHeight
    const stage=views[idx].id==='stage'
    // The front railway must enter through the top of the frame, not
    // through the performers. Preserve manual pitch when orbiting away.
    if(stage)b=stagePitch(b,orbit===null?k:referenceZoom,a)
    const map=views[idx].id==='island'&&!$('planner').hidden&&innerHeight<=460&&ratio>=1.55
    const H=viewHeight(k,ratio)*(map?1.28:1)
    const overview=1-T.MathUtils.smoothstep(k,.4,.91)
    closeView+=((views[idx].observed?.9:views[idx].gathering?.82:paired?.94:views[idx].close?T.MathUtils.smoothstep(k,3,5):0)-closeView)*ease
    if(closeView>.9999)closeView=1
    if(closeView<.0001)closeView=0
    const outer=Math.max(0,Math.hypot(x,z)-6)*.87
    let distance=watching?watchDistance:25-22.65*closeView+overview*24+outer*(1-closeView)
    if(orbit!==null){
      // Optical zoom preserves relative sizes at different depths. Back out
      // only once the view would become very wide, easing into the limit.
      const span=16.4/k
      const limit=Math.max(orbit*1.65,16.4/referenceZoom)
      const extra=Math.max(0,span-limit)
      distance=orbit+extra*extra/(extra+.24*limit)*.62
    }
    cam.near=cameraNear(distance,H,b,k,stage||!!views[idx].lineup,a)
    cam.fov=2*Math.atan(H/(2*distance))*180/pi
    cam.aspect=ratio;cam.updateProjectionMatrix()
    cam.position.set(x+distance*sin(a)*cos(b),y+distance*sin(b),z+distance*cos(a)*cos(b));cam.lookAt(x,y,z);cam.userData.orbit=distance
    if(map){
      cam.translateX(-H*ratio*.14)
      cam.translateY(-H*.052)
    }
    return {a,b,k,overview,distance}
  }
  function focus(id){
    const index=views.findIndex(view=>view.id===id)
    if(index<0)throw new RangeError('Unknown view')
    select(index)
    v=goal.slice()
    closeView=views[idx].gathering?.82:views[idx].close?1:0
    begin()
  }
  return {update,focus,get lineup(){return views[idx].lineup},get current(){return views[idx].id},initialId:views[idx].id}
}
