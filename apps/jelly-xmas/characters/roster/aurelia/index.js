import {TorusGeometry,OctahedronGeometry,BufferGeometry,Float32BufferAttribute} from 'three'
import {defineCharacter} from '../../model.js'
import {hemMotion} from '../../drape.js'

const pearl=0xfff0e3,royal=0x503064,velvet=0x321b49,gold=0xffc46e
const jewel=new OctahedronGeometry(1)
function star({mesh},parent,x,y,z,size,color=gold){
  for(const angle of [0,Math.PI/2]){
    const point=mesh(parent,jewel,color,x,y,z)
    point.scale.set(size*.26,size*(angle ? .79 : 1),size*.24)
    point.rotation.z=angle
  }
}

function halo(kit,{head}){
  const ring=kit.group(head,0,.055,-.64)
  ring.name='celestialHalo'
  ring.scale.set(1.22,1.15,1)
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
  return t=>{ring.position.y=.055+.013*Math.sin(t*1.5)}
}

function hair(kit,{skull:head}){
  const {oval,sweep,group}=kit
  oval(head,0xb48eb9,0,.105,-.104,.514,.459,.472)
  const falls=group(head)
  falls.name='silverWaves'
  for(const s of [-1,1]){
    oval(head,0xffcebc,s*.403,-.139,.09,.067,.083,.054)
    for(let i=0;i<5;i++){
      const path=[]
      for(let j=0;j<=10;j++){
        const t=j/10,a=i*.327+.18
        const r=.39+.21*t+.076*Math.sin(t*11+i*.8+s*.27)
        const x=s*(r*Math.sin(a)+.114*t+.09*Math.sin(t*13+i*.39)*t)
        const y=.28-(1.59+.18*Math.cos(i*2+s))*t
        const z=-.08-.4*Math.cos(a)-.09*t+.06*Math.sin(10*t+i)
        path.push([x,y,z,j===10?.002:.15-.04*t,j===10?.002:.128-.05*t])
      }
      sweep(falls,[0xd6b7df,0xe9cfee,0xbf9fcd,0xd2b0dc,0xefd6f2][i],path,14)
      sweep(falls,0xffecfa,path.map(([x,y,z,,d],j)=>[x+s*.02,y,z+d*.96,j===10?.001:.012]),6)
    }
    // Crown ridges sweep back from an offset part.
    for(let i=0;i<4;i++){
      const z=.33-i*.139
      sweep(head,i%2?0xdab9e0:0xebcfec,[
        [-.045,.29,z,.065],[.138*s,.455-i*.009,z-.02,.146,.125],
        [.374*s,.322,z-.07,.127,.111],[.473*s,.095,z-.14,.102],
        [.435*s,-.24,z-.25,.043]])
    }
    const left=s<0
    const fringe=[[-.055,.202,.435,.012],[s*.14,.36,.423,.085,.083],
      [s*.30,.28,.391,.098,.081],[s*.428,left?.04:.152,.316,.084,.078],
      [s*.514,left?-.109:.184,.209,.074,.068],
      [s*.512,left?-.327:.179,.11,.052],[s*.391,left?-.395:.105,.158,.002]]
    sweep(head,0xf2d9f2,fringe)
    sweep(head,0xfff1ff,fringe.map(([x,y,z,w,d])=>[x,y,z+(d??w)*.96,w*.13]),8)
    if(left){
      const curl=[[-.047,.225,.437,.008],[-.165,.33,.484,.052],[-.298,.153,.418,.062],
        [-.475,.008,.355,.053],[-.572,-.179,.249,.04],[-.447,-.266,.221,.02],[-.423,-.19,.224,.001]]
      sweep(head,0xe6c5e8,curl)
      sweep(head,0xffedf6,curl.map(([x,y,z,w])=>[x,y,z+w*.98,w*.14]),6)
    }
    sweep(head,0xd8bcdf,[[s*.365,.15,.265,.059],[s*.383,-.144,.266,.049],
      [s*.305,-.32,.256,.046],[s*.36,-.472,.239,.033],[s*.27,-.516,.252,.001]])
  }
  for(let i=0;i<6;i++){
    const a=i*.94
    oval(head,0xe4c2e5,.482+.053*Math.cos(a),.122+.102*Math.sin(a),.104,.075,.091,.105).rotation.z=a
  }
  return (t,p)=>{falls.rotation.z=.025*Math.sin(t*1.65)-.12*p.trail}
}

// Sample a continuous fluted panel. The double winding keeps the train lined
// when seen from below or through the opening in front.
function panel(kit,parent,tint,point){
  const positions=[],indices=[],rim=[],cols=80
  for(let j=0;j<=10;j++)for(let i=0;i<=cols;i++){
    const v=point((i/cols-.5)*2*Math.PI,j/10)
    positions.push(...v)
    if(j===10)rim.push([...v,.009])
    if(!j||!i)continue
    const a=j*(cols+1)+i,b=a-cols-1
    indices.push(b-1,b,a,a,a-1,b-1)
  }
  const g=new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(positions,3))
  g.setIndex(indices)
  g.computeVertexNormals()
  kit.mesh(parent,g,tint,0,0,0)
  const lining=g.clone()
  lining.setIndex(indices.slice().reverse())
  lining.computeVertexNormals()
  kit.mesh(parent,lining,tint,0,0,0)
  kit.sweep(parent,gold,rim,6)
}
function outfit(kit,{body,sides,fit}){
  const {group,lock,oval,sweep}=kit
  const {cloth,move}=hemMotion(group,body,.51)
  const floor=-fit.torsoOffset/fit.torsoScale
  for(const [layer,tint] of [royal,pearl].entries()){
    const surface=(a,t)=>{
      const front=Math.cos(a),wave=Math.cos(a*10)
      const hem=floor+.105+.50*Math.pow((1+front)/2,4)+layer*(.134+.045*Math.cos(3*a))+.017*wave
      const r=.199+(.476+.033*wave+.04*layer)*t
      return [r*Math.sin(a),.535+(hem-.535)*t,r*.81*front]
    }
    panel(kit,cloth,tint,surface)
    if(layer)for(const s of [-1,1]){
      sweep(cloth,gold,Array.from({length:11},(_,i)=>[...surface(s*(.08+.61*i/10),i/10),.011]),8)
      star(kit,cloth,...surface(s*.63,.84),.061)
      const scroll=Array.from({length:15},(_,i)=>{
        const a=i*.39
        return [...surface(s*(.35+.12*Math.cos(a)*(1-i/18)),.715+.145*Math.sin(a)*(1-i/18)),.007]
      })
      sweep(cloth,gold,scroll,6)
    }
  }
  lock(body,pearl,[[.485,.22,.181],[.57,.202,.171],[.705,.285,.226],[.79,.24,.174],[.83,.12,.12]])
  lock(body,royal,[[.485,.244,.21],[.546,.222,.194]])
  lock(body,royal,[[.777,.17,.155],[.875,.144,.142]])
  panel(kit,body,royal,(a,t)=>{
    const r=.142+.355*t
    return [r*Math.sin(a),.828-t*(.195-.159*Math.exp(-a*a*6)),r*.71*Math.cos(a)]
  })
  for(const [y,z] of [[.518,.218],[.788,.231]]){
    oval(body,gold,0,y,z,.066,.056,.03)
    oval(body,velvet,0,y,z+.022,.052,.044,.023)
    star(kit,body,0,y,z+.049,.05,'#ffdb86')
  }
  for(const {sign:s,arm,elbow,foot,leg,knee} of sides){
    sweep(body,gold,[[0,.54,.193,.008],[s*.068,.655,.226,.009],[s*.16,.734,.188,.008]])
    star(kit,body,s*.283,.726,.233,.047)
    lock(arm,pearl,[[-.26,.086,.084],[-.204,.092,.093],[-.045,.128,.129],[.044,.07,.074]])
    lock(elbow,pearl,[[-.21,.176,.153],[-.142,.139,.131],[0,.094,.092],[.05,.066,.066]])
    lock(elbow,gold,[[-.22,.18,.159],[-.2,.18,.157]])
    oval(elbow,velvet,0,-.213,0,.17,.014,.15)
    star(kit,elbow,0,-.136,.137,.056)
    lock(leg,velvet,[[-fit.knee-.025,.08,.08],[-.12,.091,.092],[.021,.09,.09]])
    lock(knee,velvet,[[fit.knee-fit.hip+.115,.07,.07],[0,.081,.081],[.026,.076,.075]])
    oval(foot,pearl,0,-.259,.042,.131,.093,.181)
    oval(foot,gold,0,-.332,.042,.132,.029,.182)
    lock(foot,pearl,[[-.274,.124,.14],[-.16,.107,.112],[.004,.132,.135]])
    lock(foot,gold,[[-.009,.135,.137],[.012,.14,.14]])
    star(kit,foot,0,-.097,.127,.084)
  }
  return move
}

export const aurelia={
  ...defineCharacter({
    id:'aurelia',name:'아우럴리아',palette:{skin:0xffd3be},
    fit:{heads:3.22,headScale:.807,crown:.59,hemFraction:.315,grounded:true},
    face:{contour:'oval',headWidth:.94,eyeWidth:.99,eyeHeight:.87,eyeAngle:-.18,
      iris:'#8d4cb3',irisMid:'#4b236d',irisLight:'#ffc8ff',ink:'#341832',
      browColor:'#845779',cheek:'#ff8f9555',mouthWidth:.82},
    parts:{hair,outfit,headwear:halo},
    motion:{intro:'wave',poseArms({arm,elbow,sign},p){
      const idle=1-Math.max(p.walk,p.reactionWeight)
      arm.rotation.z+=sign*idle*(sign<0?.61:.29)
      if(sign<0)elbow.rotation.x-=idle*.86
    }},
    routine:{home:'stage',yaw:0,activities:{stage:{label:'별빛 인사',angle:0}}}
  }),
  profile:{group:'original',order:0,color:'#e9c6ff',hello:'wave',reply:'wave',verb:'별빛 인사',favorites:['stage','scope','snowGarden','library']}
}
