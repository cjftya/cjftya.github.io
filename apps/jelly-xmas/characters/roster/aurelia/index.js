import {hair} from './hair.js'
import {paintEye} from './eye.js'
import {Color,TorusGeometry,OctahedronGeometry,BufferGeometry,Float32BufferAttribute} from 'three'
import {defineCharacter} from '../../model.js'

const pearl=0xfff0e3,royal=0x503064,velvet=0x321b49,gold=0xffce81
const jewel=new OctahedronGeometry(1)
function star({mesh},parent,x,y,z,size,color=gold){
  for(const angle of [0,Math.PI/2]){
    const point=mesh(parent,jewel,color,x,y,z)
    point.scale.set(size*.26,size*(angle ? .79 : 1),size*.24)
    point.rotation.z=angle
  }
}

function halo(kit,{head}){
  const ring=kit.group(head,0,.055,-.83)
  ring.name='celestialHalo'
  ring.scale.set(1.14,1.055,1)
  for(const [r,w,tint] of [[.795,.012,'#ffce82'],[.74,.005,'#f6cdff'],[.683,.004,'#ffe6ab']])
    kit.mesh(ring,new TorusGeometry(r,w,6,96),tint,0,0,0)
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4,x=Math.sin(a),y=Math.cos(a)
    if(i%2===0){
      star(kit,ring,.795*x,.795*y,0,.119,'#ffcb75')
      star(kit,ring,.795*x,.795*y,.018,.077,'#fffdec')
    }
    kit.mesh(ring,jewel,'#ffe3ff',.683*x,.683*y,0).scale.set(.027,.042,.022)
  }
  return t=>{
    ring.rotation.z=-head.parent.rotation.z
    ring.rotation.y=-head.parent.rotation.y
    ring.position.y=.055+.013*Math.sin(t*1.5)
  }
}

// Sample a continuous fluted panel. The double winding keeps the train lined
// when seen from below or through the opening in front.
function panel(kit,parent,tint,point){
  const colors=[],base=new Color(tint),c=new Color()
  const positions=[],indices=[],rim=[],cols=80
  for(let j=0;j<=10;j++)for(let i=0;i<=cols;i++){
    const v=point((i/cols-.5)*2*Math.PI,j/10)
    positions.push(...v)
    const angle=Math.atan2(v[0],v[2]/.82)
    const fold=Math.cos(angle*9-v[1]*.003-.56)
    const sheen=Math.pow((1+fold)*.5,3)
    const gain=(.88+.15*fold+.17*sheen)*(.66+.34*Math.min(1,j*.36))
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
  const inner=lining.attributes.color
  for(let i=0;i<inner.count;i++)inner.setXYZ(i,inner.getX(i)*.69,inner.getY(i)*.51,inner.getZ(i)*.8)
  lining.setIndex(indices.slice().reverse())
  lining.computeVertexNormals()
  kit.mesh(parent,lining,tint,0,0,0)
  kit.sweep(parent,gold,rim.filter((_,i)=>i%2===0),6)
}
// Garment dimensions follow the concept sheet. Use a common neck anchor so
// shoulder pieces stay attached as the torso twists and the skirt swings.
function outfit(kit,{body,sides,fit}){
  const {group,lock,oval,sweep}=kit
  const units=510
  const dress=group(body,0,.855,0)
  dress.scale.set(1/(units*.77),1/(units*fit.torsoScale),1/(units*.79))
  const skirt=group(dress,0,-200,0)
  const cloth=group(skirt,0,200,0)
  const trim=(parent,fn,width=3,color=gold,count=24)=>{
    const samples=Array.from({length:count+1},(_,i)=>[...fn(i/count),width])
    sweep(parent,color,samples,6)
  }
  const tau=2*Math.PI
  // Inner train, angled lapels and separate falling flounces. The open
  // front leaves clearance for both knees during a stride.
  function layer(color,start,end,top,edge,radius,pleats,phase,decorate){
    const at=(u,v)=>{
      const a=start+(end-start)*u
      const fold=Math.cos(pleats*a+phase+v*.68)

      const y=top+(edge(a,u)-top)*v+fold*10*v*v
      const drop=Math.max(0,y-688)
      const spread=1-Math.exp(-drop/88)
      const r=84+Math.min(191,drop*.375)+
        spread*(radius-231+fold*5)+5*Math.cos(9*a+drop*.003)*spread
      return [Math.sin(a)*r,500-y,Math.cos(a)*r*.82]
    }
    panel(kit,cloth,color,(a,v)=>at(.5+a/tau,v))
    if(end-start<tau-.01){
      for(const u of [0,1])trim(cloth,t=>at(u,t),2.3)
    }
    decorate?.(at)
  }
  layer(0x583268,.64,tau-.64,699,a=>1168-128*Math.cos(a),222,13,1)
  layer(0x50236a,.24,tau-.24,706,a=>1112-95*Math.cos(a)-49*Math.sin(a),240,10,0,at=>{
    for(const u of [.04,.906]){
      star(kit,cloth,...at(u,.83),30)
      trim(cloth,t=>at(u+.052*t,.93-.12*Math.sin(Math.PI*t)),2)
    }
  })
  layer(0xffebdf,-Math.PI,Math.PI,691,a=>988-55*Math.cos(a+.7)+22*Math.sin(3*a),258,11,1)
  layer(royal,-.14,1.44,701,(a,u)=>914+157*u,274,5,2,at=>{
    star(kit,cloth,...at(.32,.74),27)
    trim(cloth,t=>at(.15+.48*t,.74+.16*Math.sin(t*2.4)),1.9,0xf3c4e5)
  })
  for(const s of [-1,1]){
    const left=s<0
    const start=left?-Math.PI:.374,end=left ? .124 : Math.PI
    layer(pearl,start,end,696,(a,u)=>{
      const side=left?1-u:u
      return 807+302*Math.sin(Math.min(1,side*1.64)*Math.PI/2)+22*Math.sin(a*5)
    },291,8,left?0:2,at=>{
      const side=t=>left?1-t:t
      trim(cloth,t=>at(side(.04+.25*t),t),3.1)
      star(kit,cloth,...at(side(.235),.82),33)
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
    const r=61+145*t
    return [r*Math.sin(a),-26-t*(110-77*Math.exp(-a*a*3.1))+28*Math.sin(Math.PI*t),(.72*r+15)*Math.cos(a)]
  }
  panel(kit,dress,royal,cape)
  trim(dress,t=>cape(tau*t-Math.PI,.23),4,pearl,50)
  for(const s of [-1,1]){
    sweep(dress,gold,[[0,-174,86,3],[s*9,-137,96,3],[s*28,-106,99,3],[s*63,-74,82,3]])
    sweep(dress,gold,[[s*42,-175,75,3],[s*49,-135,86,3],[s*72,-93,80,3]])
    star(kit,dress,...cape(s*.91,.81),19)
    trim(dress,t=>cape(s*(.56+.18*Math.sin(t*5.4)),.72+.19*Math.cos(t*5.4)*(1-t*.65)),2.5,0xefccdd)
  }
  for(const [y,z] of [[-189,102],[-60,162]]){
    oval(dress,gold,0,y,z,23,23,11)
    oval(dress,velvet,0,y,z+6,18,18,9)
    star(kit,dress,0,y,z+15,17,'#ffdf9b')
  }
  for(const {sign:s,arm,elbow,foot,leg,knee} of sides){
    lock(arm,pearl,[[-.27,.082,.081],[-.19,.09,.091],[-.05,.127,.124],[.046,.075,.08]])
    lock(elbow,pearl,[[-.165,.216,.178],[-.118,.145,.131],[0,.094,.092],[.05,.066,.066]])
    lock(elbow,gold,[[-.175,.22,.18],[-.163,.215,.177]])
    oval(elbow,royal,0,-.169,0,.209,.014,.17)
    star(kit,elbow,0,-.114,.151,.058)
    trim(elbow,t=>[s*(.084+.038*Math.sin(6*t)),-.105-.075*t,.087+.029*t],.006,0xc38fa1,10)
    const tights=0x65385e
    lock(leg,tights,[[-fit.knee-.025,.075,.079],[-.12,.087,.089],[.021,.09,.09]])
    lock(knee,tights,[[fit.knee-fit.hip+.115,.064,.071],[-.16,.076,.085],[0,.077,.08],[.026,.067,.072]])
    lock(foot,pearl,[[-.335,.129,.145,.101],[-.28,.133,.152,.091],
      [-.239,.123,.143,.082],[-.194,.10,.113,.019]])
    lock(foot,gold,[[-.361,.122,.14,.104],[-.33,.133,.148,.102]])
    lock(foot,0xbb865e,[[-.36,.065,.053,-.081],[-.269,.076,.075,-.074]])
    lock(foot,pearl,[[-.276,.117,.14],[-.16,.103,.112],[.012,.132,.135]])
    for(const d of [-1,1]){
      sweep(foot,pearl,[[0,-.099,.069,.065],[d*.065,-.01,.048,.067],[d*.115,.064,.013,.002]])
      sweep(foot,gold,[[0,-.136,.134,.01],[d*.06,-.028,.13,.01],[d*.12,.072,.012,.008]])
      sweep(foot,gold,[[0,-.214,.157,.008],[d*.065,-.157,.114,.008],[d*.105,-.139,.014,.006]])
    }
    star(kit,foot,0,-.126,.145,.064)
  }
  return (t,p)=>{
    skirt.rotation.set(-.022*p.walk+.08*p.step,-.32*p.trail+.026*p.swing,-.2*p.roll-.018*p.swing)
  }
}
export const aurelia={
  ...defineCharacter({
    id:'aurelia',name:'아우럴리아',palette:{skin:0xffd3be},
    fit:{heads:3.37,headScale:.772,crown:.59,hemFraction:.416,grounded:true},
    face:{contour:'oval',headWidth:.92,paintEye,eyeWidth:1.05,eyeHeight:.98,eyeAngle:-.14,eyeGap:.166,eyeY:.079,blushOpacity:.6,mouthY:.215,
      iris:'#8d4cb3',irisMid:'#4b236d',irisLight:'#ffc8ff',ink:'#341832',
      browColor:'#845779',cheek:'#ff8f9555',mouthWidth:.82},
    parts:{hair,outfit,headwear:halo},
    motion:{intro:'blessing',reactions:['blessing','laugh','surprise'],gesture(p,strength){
      p.soft=1-Math.max(p.laugh,p.surprise)
      p.tilt=.232+.027*Math.sin(p.tilt*14)
      p.spread=.009
      p.legYaw=.085
      p.brow=.02
      p.blessing=strength('blessing')
    },poseArms({arm,elbow,wrist,sign:s},p,t){
      const w=(1-p.walk)*(1-Math.max(p.laugh,p.surprise))
      const bend=s<0
      const mix=(x,y)=>x+(y-x)*w
      arm.scale.y=mix(arm.scale.y,1.19)
      arm.rotation.x=mix(arm.rotation.x,bend ? -.69 : -.18)
      arm.rotation.z=mix(arm.rotation.z,s*(bend ? .59 : .49))
      elbow.rotation.z=mix(elbow.rotation.z,s*(bend ? .89+.19*p.blessing : .24))
      elbow.rotation.x=mix(elbow.rotation.x,-.18)
      wrist.rotation.y=mix(wrist.rotation.y,bend ? -.91 : 0)
      wrist.rotation.z=mix(wrist.rotation.z,bend ? -.04+.05*Math.sin(2*t) : .06)
      wrist.scale.set(.86,1.37,.73)
    }},
    routine:{home:'stage',yaw:0,activities:{stage:{label:'별빛 인사',angle:0}}}
  }),
  profile:{group:'original',order:0,color:'#e9c6ff',hello:'blessing',reply:'blessing',verb:'별빛 인사',favorites:['stage','scope','snowGarden','library']}
}
