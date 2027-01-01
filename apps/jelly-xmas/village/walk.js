import {Vector3,Matrix4} from 'three'
import {stops} from './routes.js'
import {route} from './navigation.js'

export function createWalkMap($,cam,navigation,residents){
  const panel=$('planner'),trace=$('trace'),toggle=$('walk')
  const start=$('origin'),end=$('destination')
  let points=[],dirty=true,previous
  for(const input of [start,end]){
    for(const {name,member,id} of stops)
      input.add(new Option(member?member+' · '+name:name,id))
    input.onchange=()=>{
      if(start.value===end.value)(input===start?end:start).value=input.dataset.previous
      plan()
    }
  }
  end.value='cafe'
  function plan(){
    for(const input of [start,end])input.dataset.previous=input.value
    const stop=stops.find(s=>s.id===end.value)
    $('activity').textContent=stop.action+' · '+stop.slots.length+'자리'
    points=route(start.value,end.value).points
    dirty=true
  }
  const layer=$('liveFriends')
  const compact=matchMedia('(max-width: 760px), (max-height: 540px)')
  const pins=residents.views.filter(v=>v.color).map(view=>{
    const button=document.createElement('button')
    button.textContent=view.name
    button.style.setProperty('--member',view.color)
    button.onclick=()=>{show(false);navigation.focus(view.id)}
    layer.append(button)
    const line=document.createElementNS(trace.namespaceURI,'line')
    line.setAttribute('stroke',view.color)
    const dot=document.createElementNS(trace.namespaceURI,'circle')
    dot.setAttribute('r','5')
    dot.setAttribute('fill',view.color)
    dot.setAttribute('stroke-width','1')
    trace.append(line,dot)
    button.onfocus=()=>dot.setAttribute('r','9')
    button.onblur=()=>dot.setAttribute('r','5')
    return {view,button,line,dot}
  })
  function show(open){
    if(open)dirty=true
    layer.hidden=!open
    panel.hidden=!open
    trace.toggleAttribute('hidden',!open)
    toggle.setAttribute('aria-expanded',String(open))
  }
  if(residents.views.length===1)$('pairLink').onclick=event=>{
    event.preventDefault()
    show(false)
    navigation.focus(residents.views[0].id)
  }
  toggle.onclick=()=>{
    if(!panel.hidden){show(false);navigation.focus(previous);return}
    previous=navigation.current
    navigation.focus('island')
    plan()
    show(true)
  }
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!panel.hidden){show(false);navigation.focus(previous);toggle.focus()}
  })
  $('visit').onclick=()=>{
    show(false)
    navigation.focus(stops.find(s=>s.id===end.value).view)
  }
  const matrix=new Matrix4(),last=new Matrix4(),point=new Vector3()
  const circles=[...trace.querySelectorAll('circle')].slice(0,2)
  let w,h,next=0
  return function update(t){
    if(panel.hidden)return
    if(navigation.current!=='island'){show(false);return}
    if(!dirty&&t<next&&innerWidth===w&&innerHeight===h)return
    next=t+1/24
    cam.updateMatrixWorld()
    matrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
    // Resident positions change even while the map camera stays still.
    const small=compact.matches,boxes=[],panelBox=small?null:panel.getBoundingClientRect()
    for(const {view,button,line,dot} of pins){
      point.copy(view.root.position).applyMatrix4(matrix)
      const x=(1+point.x)*innerWidth/2,y=(1-point.y)*innerHeight/2
      const visible=view.root.visible&&point.z>-1&&point.z<1&&x>=0&&x<=innerWidth&&y>=0&&y<=innerHeight
      button.style.display=small||visible?'flex':'none'
      line.style.display=!small&&visible?'':'none'
      dot.style.display=small&&visible?'':'none'
      const title=residents.label(view.id)
      if(button.title!==title)button.title=title
      if(small){
        if(visible){dot.setAttribute('cx',x);dot.setAttribute('cy',y)}
        continue
      }
      if(!visible)continue
      let left=Math.max(54,Math.min(innerWidth-54,x))
      let top=y-22
      search:for(const offset of [0,108,-108,216,-216]){
       const col=left+offset
       if(col<54||col>innerWidth-54)continue
       for(let j=0;j<Math.ceil(innerHeight/15)+2;j++){
        const q=top+Math.ceil(j/2)*31*(j%2?1:-1)
        if(q<83||q>innerHeight-94||col-53<panelBox.right&&q<panelBox.bottom+17)continue
        if(boxes.every(([a,b])=>Math.abs(col-a)>105||Math.abs(q-b)>29)){left=col;top=q;break search}
       }
      }
      boxes.push([left,top])
      button.style.left=left+'px';button.style.top=top+'px'

      line.setAttribute('x1',x);line.setAttribute('y1',y)
      line.setAttribute('x2',left);line.setAttribute('y2',top)
    }
    if(!dirty&&last.equals(matrix)&&w===innerWidth&&h===innerHeight)return
    w=innerWidth;h=innerHeight;dirty=false
    last.copy(matrix)
    const coords=points.map(([x,y,z])=>{
      point.set(x,y+.13,z).applyMatrix4(matrix)
      return [(1+point.x)*w/2,(1-point.y)*h/2,point.z]
    })
    const visible=coords.every(p=>p[2]>-1&&p[2]<1)
    for(const mark of [...trace.querySelectorAll('path'),...circles])mark.style.display=visible?'':'none'
    if(!visible)return
    const d=coords.map(([x,y],i)=>(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)).join('')
    for(const path of trace.querySelectorAll('path'))path.setAttribute('d',d)
    circles.forEach((c,i)=>{
      const [x,y]=i?coords.at(-1):coords[0]
      c.setAttribute('cx',x);c.setAttribute('cy',y)
    })
  }
}
