import {celestialSeal} from './sigil.js'
import {radiance} from './radiance.js'
import {dressFinish} from './finish.js'
import {garmentMotion} from './silk.js'
import {pattern,embroidery} from './embroidery.js'
import {sleeve,boots,shapeHand,fittedForearm} from './tailoring.js'
import {motion,routine} from './motion.js'
import {hair} from './hair.js'
import {paintEye} from './eye.js'
import {Color,TorusGeometry,OctahedronGeometry,BufferGeometry,Float32BufferAttribute} from 'three'
import {defineCharacter} from '../../model.js'

const pearl=0xffeee5,royal=0x492459,velvet=0x321b49,gold=0xffcc82
const jewel=new OctahedronGeometry(1)
// Alternating facets keep the four-point stars crisp in silhouette.
const rays=new BufferGeometry()
const vertices=[],tones=[]
for(let i=0;i<8;i++){
  const point=k=>{
    const a=k*Math.PI/4,r=k%2 ? .226 : k%4 ? .78 : 1
    return [r*Math.sin(a),r*Math.cos(a),0]
  }
  vertices.push(0,0,.25,...point(i+1),...point(i))
  for(const color of [0xfff9db,i%2?0xb77238:0xffdf99,i%2?0xf4ac57:0xffefce])
    new Color(color).toArray(tones,tones.length)
}
rays.setAttribute('position',new Float32BufferAttribute(vertices,3))
rays.setAttribute('color',new Float32BufferAttribute(tones,3))
rays.computeVertexNormals()
function star({mesh},parent,x,y,z,size,color=gold){
  if(color===gold){
    mesh(parent,rays,gold,x,y,z).scale.setScalar(size)
    return
  }
  for(const angle of [0,Math.PI/2]){
    const point=mesh(parent,jewel,color,x,y,z)
    point.scale.set(size*.26,size*(angle ? .79 : 1),size*.24)
    point.rotation.z=angle
  }
}

function halo(kit,{head}){
  const ring=kit.group(head,0,.055,-1.03)
  ring.name='celestialHalo'
  ring.scale.set(1.18,1.068,1)
  // Rotate below the oval scale so the halo never wobbles with its stars.
  const outer=kit.group(ring),inner=kit.group(ring)
  outer.name='haloStars'
  inner.name='haloGems'
  celestialSeal(kit,outer,inner)
  star(kit,inner,0,0,0,.145,'#ffb962')
  for(const z of [-.02,.02])star(kit,inner,0,0,z,.084,'#fff7d3')
  const lights=[],tau=2*Math.PI
  for(const [r,w,tint] of [[.795,.012,'#ffce82'],[.74,.005,'#f6cdff'],[.683,.004,'#ffe6ab']])
    kit.mesh(ring,new TorusGeometry(r,w,6,96),tint,0,0,0)
  for(let i=0;i<8;i++){
    const a=i*tau/8,x=Math.sin(a),y=Math.cos(a)
    if(i%2===0){
      star(kit,outer,.795*x,.795*y,0,.134,'#ffbe6e')
      for(const z of [-.018,.018])star(kit,outer,.795*x,.795*y,z,.077,'#fffdec')
    }
    kit.mesh(inner,jewel,'#f7bb72',.683*x,.683*y,0).scale.set(.034,.047,.025)
    for(const z of [-.015,.015])kit.mesh(inner,jewel,'#ffe3ff',.683*x,.683*y,z).scale.set(.027,.041,.022)
    if(!kit.glow)continue
    if(i%2===0){
      const sun=kit.glow(outer,'#ffce80',.795*x,.795*y,.04,.41,0)
      sun.material.map=kit.glintMap
      const rear=kit.glow(outer,'#ffdef5',.795*x,.795*y,-.04,.39,0)
      rear.material.map=kit.glintMap
      lights.push({sun,rear,phase:a})
    }
    const gem=kit.glow(inner,i%2?'#ac99ff':'#ffb5ed',.683*x,.683*y,.035,.26,0)
    const mote=kit.glow(ring,i%2?'#fff2cd':'#dacaff',0,0,.04,.075,0)
    lights.push({gem,mote,phase:a})
  }
  return t=>{
    ring.rotation.z=-head.parent.rotation.z
    ring.rotation.y=-head.parent.rotation.y
    ring.position.y=.055+.013*Math.sin(t*1.5)
    outer.rotation.z=-tau*t/24
    inner.rotation.z=tau*t/36
    for(const {sun,rear,gem,mote,phase} of lights){
      if(sun){
        const flare=(.5+.5*Math.cos(2.6*t-phase))**5
        sun.material.opacity=.36+.52*flare
        sun.scale.setScalar(.38+.24*flare)
        sun.userData.flash=.74*flare
        rear.material.opacity=.29+.38*flare
        rear.userData.flash=.62*flare
      }else{
        const pulse=(.5+.5*Math.sin(2*t+phase))**3
        gem.material.opacity=.24+.54*pulse
        gem.scale.setScalar(.22+.18*pulse)
        // Fade each spark out before resetting it to the rim.
        const u=(t*.38+phase*1.618)%1
        const angle=phase+outer.rotation.z-.28*u,r=.87+.23*u
        mote.position.set(Math.sin(angle)*r,Math.cos(angle)*r,.04)
        mote.material.opacity=.95*Math.sin(Math.PI*u)**2
        mote.scale.setScalar(.058+.038*pulse)
      }
    }
  }
}

// Sample a continuous fluted panel. The double winding keeps the train lined
// when seen from below or through the opening in front.
export function panel(kit,parent,tint,point,mirror){
  const colors=[],base=new Color(tint),c=new Color()
  const positions=[],indices=[],rim=[],cols=80
  for(let j=0;j<=10;j++)for(let i=0;i<=cols;i++){
    const v=point((i/cols-.5)*2*Math.PI,j/10)
    positions.push(...v)
    const angle=Math.atan2(v[0],v[2]/.82)
    const fold=Math.cos(angle*11-v[1]*.004-.62)
    const sheen=Math.pow((1+fold)*.5,3)
    const gain=(.82+.18*fold+.27*sheen)*(.55+.45*Math.min(1,j*.3))
    c.copy(base).multiplyScalar(gain).toArray(colors,colors.length)
    if(j===10)rim.push([...v,3.2])
    if(!j||!i)continue
    const a=j*(cols+1)+i,b=a-cols-1
    indices.push(b-1,a,b,a,b-1,a-1)
  }
  const g=new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(positions,3))
  g.setAttribute('color',new Float32BufferAttribute(colors,3))
  g.setIndex(indices)
  g.computeVertexNormals()
  kit.mesh(parent,g,tint,0,0,0)
  const lining=g.clone()
  if(mirror!==undefined)pattern(g,cols,10,mirror)
  const inner=lining.attributes.color
  for(let i=0;i<inner.count;i++)inner.setXYZ(i,inner.getX(i)*.69,inner.getY(i)*.51,inner.getZ(i)*.8)
  lining.setIndex(indices.slice().reverse())
  lining.computeVertexNormals()
  kit.mesh(parent,lining,tint,0,0,0)
  kit.sweep(parent,gold,rim,6,1)
}
// Garment dimensions follow the concept sheet. Use a common neck anchor so
// shoulder pieces stay attached as the torso twists and the skirt swings.
function outfit(kit,{body,sides,fit,palette}){
  const {group,lock,sweep}=kit
  // The dress uses sheet units. Pick tessellation in scene units.
  function oval(parent,color,x,y,z,w,h=w,d=w){
    const node=kit.oval(parent,color,x,y,z,w/units,h/units,d/units)
    node.scale.multiplyScalar(units)
    return node
  }
  const units=510
  const dress=group(body,0,.855,0)
  dress.name='aureliaDress'
  dress.scale.set(1/(units*.77),1/(units*fit.torsoScale),1/(units*.79))
  const skirt=group(dress,0,-200,0)
  const cloth=group(skirt,0,200,0)
  cloth.name='aureliaTrain'
  const trim=(parent,fn,width=3,color=gold,count=24)=>{
    const samples=Array.from({length:count+1},(_,i)=>[...fn(i/count),width])
    sweep(parent,color,samples,6,1)
  }
  const tau=2*Math.PI
  // Inner train, angled lapels and separate falling flounces. The open
  // front leaves clearance for both knees during a stride.
  function layer(color,start,end,top,edge,radius,pleats,phase,decorate){
    const at=(u,v)=>{
      const flare=(color===0x562967||color===0x502663) ? .58*v*v : 0
      const raw=start+(end-start)*u+flare*Math.cos(u*Math.PI)
      // The pale lapel curls back toward the opposite hip as it descends.
      const wrap=color===pearl&&start<0 ? -.52*v*v*Math.pow(u,5) : 0
      const a=raw+wrap+.10*(1-v)*Math.cos(raw*.5)+.057*Math.sin(v*Math.PI)*Math.cos(2*raw)
      const fold=Math.cos(pleats*a+phase+v*.68)

      const y=top+(edge(a,u)-top)*v+fold*7*v*v
      const drop=Math.max(0,y-688)
      const spread=1-Math.exp(-drop/88)
      const flute=color===0xffeadd ? 8*Math.cos(14*a+.013*drop)*v*v : 0
      const r=84+flute+Math.min(196,drop*.391)+
        spread*(radius-231+fold*(radius<=247 ? 1.5 : 5))+11*Math.cos(11*a+drop*.004)*spread
      return [Math.sin(a)*r,500-y,Math.cos(a)*r*.82]
    }
    panel(kit,cloth,color,(a,v)=>at(.5+a/tau,v),color===pearl?start<0:undefined)
    if(end-start<tau-.01){
      for(const u of [0,1])trim(cloth,t=>at(u,t),2.3)
    }
    decorate?.(at)
  }
  // Give the three rear hems a common scallop and stagger their lengths.
  // Independent sine waves here used to swap the order of the gold piping.
  const innerEdge=a=>1165-141*Math.cos(a)+15*Math.sin(7*a)
  const capEdge=(a,y,limit)=>y+Math.min(0,limit-y)*Math.max(0,Math.min(1,(.45-Math.cos(a))*2))
  const middleEdge=a=>capEdge(a,1156-104*Math.cos(a)-35*Math.sin(a)+14*Math.sin(5*a),innerEdge(a)-43)
  layer(0x502663,.64,tau-.64,699,innerEdge,222,13,1)
  layer(0x562967,.48,tau-.48,706,middleEdge,236,10,0,at=>{
    for(const u of [.055,.917]){
      const [x,y,z]=at(u,.88)
      star(kit,cloth,x,y,z+6,28)
      trim(cloth,t=>at(u+.052*t,.93-.12*Math.sin(Math.PI*t)),2)
    }
  })
  layer(0x764586,.34,tau-.34,712,(a,u)=>capEdge(a,1027+154*Math.pow(Math.sin(Math.PI*u),.57)+24*Math.sin(4*a+.5),middleEdge(a)-39),247,12,2,at=>{
    for(const u of [.082,.912]){
      const [x,y,z]=at(u,.88)
      star(kit,cloth,x,y,z+7,24)
      trim(cloth,t=>at(u+.042*t,.91-.08*Math.sin(Math.PI*t)),2)
    }
  })
  layer(0xffeadd,-Math.PI,Math.PI,691,a=>1037-37*Math.cos(a+.75)+21*Math.sin(7*a)+11*Math.sin(14*a),263,11,1)
  layer(royal,-.17,1.61,701,(a,u)=>860+215*Math.sqrt(u),286,5,2,at=>{
    const [x,y,z]=at(.286,.81)
    star(kit,cloth,x,y,z+7,31)
    trim(cloth,t=>at(.15+.48*t,.74+.16*Math.sin(t*2.4)),1.9,0xf3c4e5)
  })
  for(const s of [-1,1]){
    const left=s<0
    const start=left?-Math.PI:.44,end=left ? .50 : Math.PI
    layer(pearl,start,end,696,(a,u)=>{
      const side=left?1-u:u
      const arc=Math.sin(Math.min(1,side*1.42)*Math.PI/2)
      const fall=left ? 858+238*arc : 731+365*Math.sqrt(arc)
      return fall+13*Math.sin(a*5)+11*Math.sin(8*a+.7)
    },307,8,left?0:2,at=>{
      const side=t=>left?1-t:t
      trim(cloth,t=>at(side(.04+.25*t),t),3.1)
      const [x,y,z]=at(side(left ? .196 : .235),.83)
      star(kit,cloth,x,y,z+7,31)
      trim(cloth,t=>at(side(.02+.105*t),.27+.48*t),2.5)
      trim(cloth,t=>at(side(.32+.08*Math.sin(t*5)),.845-.085*Math.cos(t*5)),2.1,0xac7595)
      trim(cloth,t=>at(side(.172+.04*Math.cos(5*t)*(1-.7*t)),.755-.127*Math.sin(5*t)*(1-.7*t)),2.5,0xb17597)
    })
  }
  // Structured bodice, standing collar and a short mantle over both sleeves.
  lock(dress,pearl,[[-209,97,81],[-163,85,75],[-106,115,96],[-60,108,80],[-20,57,49]])
  lock(dress,royal,[[-207,109,90],[-166,96,82]])
  lock(dress,royal,[[-65,65,60],[-6,62,57],[5,64,58]])
  for(const [y,r] of [[-207,108],[-166,96],[-9,64]]){
    trim(dress,t=>[r*Math.sin(tau*t),y-(y< -100?24:0)*Math.exp(-Math.pow((t-.5)*25,2)),-r*.88*Math.cos(tau*t)],3)
  }
  const cape=(a,t)=>{
    const r=60+147*t
    return [r*Math.sin(a),-26-t*(111-76*Math.exp(-a*a*3.1))+28*Math.sin(Math.PI*t),(.72*r+15)*Math.cos(a)+Math.sin(a)**2*14]
  }
  const mantle=group(dress)
  mantle.name='mantle'
  mantle.userData.deforming=cloth.userData.deforming=true
  panel(kit,mantle,royal,cape)
  trim(mantle,t=>cape(tau*t-Math.PI,.23),4,pearl,50)
  for(const s of [-1,1]){
    sweep(dress,gold,[[0,-71,93,3],[s*23,-78,98,3],[s*47,-92,96,3],[s*63,-113,85,2]])
    sweep(dress,gold,[[0,-174,86,3],[s*9,-137,96,3],[s*28,-106,99,3],[s*63,-74,82,3]])
    sweep(dress,gold,[[s*42,-175,75,3],[s*49,-135,86,3],[s*72,-93,80,3]])
    const [x,y,z]=cape(s*.88,.82)
    star(kit,mantle,x,y,z+5,23)
    trim(mantle,t=>cape(s*(.29+1.25*t),.93-.03*Math.sin(t*11)),1.6,0xffdfaf)
    for(let j=0;j<3;j++){
      const [dx,dy,dz]=cape(s*(1.05+j*.086),.78-.025*j)
      oval(mantle,gold,dx,dy,dz+2,2.7-j*.45)
    }
    trim(mantle,t=>cape(s*(.56+.18*Math.sin(t*5.4)),.72+.19*Math.cos(t*5.4)*(1-t*.65)),2.5,0xefccdd)
  }
  for(const [y,z] of [[-189,102],[-60,162]]){
    oval(dress,gold,0,y,z,23,23,11)
    oval(dress,velvet,0,y,z+6,18,18,9)
    kit.mesh(dress,new TorusGeometry(20,1.65,6,32),0xffedb0,0,y,z+6)
    star(kit,dress,0,y,z+16,y===-60?22:14)
    if(y===-60){
      oval(dress,0xfffaf2,0,y,z+22,5,5,3)
      for(const s of [-1,1]){
        sweep(dress,pearl,[[s*19,-52,155,3],[s*52,-48,143,4],[s*97,-42,100,3],[s*134,-66,76,1]])
      }
    }
    for(const s of [-1,1])oval(dress,gold,s*32,y,z-8,5,5,4)
  }
  for(const {sign:s,arm,elbow,wrist,foot} of sides){
    const upper=group(arm),bell=group(elbow)
    upper.name='upperSilk'
    bell.name='bell'
    wrist.name='aureliaWrist'
    upper.userData.deforming=bell.userData.deforming=true
    lock(upper,pearl,[[-.247,.072,.073],[-.214,.086,.083],[-.188,.086,.084],
      [-.148,.095,.092],[-.131,.091,.088],[-.052,.114,.108],[.044,.069,.07]])
    kit.oval(elbow,pearl,0,0,0,.086,.078,.085)
    fittedForearm(kit,elbow,bell,palette.skin,royal,gold,.68)
    sleeve(kit,{elbow:bell,sign:s},star)
    foot.scale.x=.648
    foot.scale.z=.75
    boots(kit,foot,star)
  }
  let animate
  return (t,p)=>{
    animate??=garmentMotion(sides,mantle,cloth)
    animate(t,p)
    skirt.rotation.set(-.022*p.walk+.08*p.step,-.32*p.trail+.026*p.swing,-.2*p.roll-.018*p.swing)
  }
}
export const aurelia={
  ...defineCharacter({
    id:'aurelia',name:'아우렐리아',palette:{skin:0xffd3be,stockings:0x734260},
    fit:{heads:3.37,headScale:.772,crown:.59,hemFraction:.416,grounded:true,fittedSleeves:true},
    face:{contour:'oval',jaw:.186,cheekWidth:.302,temple:.385,headWidth:.914,paintEye,softSmile:true,eyeWidth:1.115,eyeHeight:1.01,eyeAngle:-.039,eyeGap:.166,eyeY:.069,blushOpacity:.63,mouthY:.218,
      iris:'#8d4cb3',irisMid:'#4b236d',irisLight:'#ffc8ff',ink:'#341832',
      browColor:'#845779',skinMid:'#ffdbd3',skinLight:'#ffece9',cheek:'#ff939477',mouthWidth:.89},
    shapeHand,parts:{hair,outfit,headwear:halo,props:radiance},textures:[embroidery,dressFinish],
    motion,routine
  }),
  profile:{group:'original',order:0,color:'#e9c6ff',hello:'blessing',reply:'blessing',verb:'별빛 인사',favorites:['stage','scope','snowGarden','library']}
}
