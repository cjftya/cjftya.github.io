import {sightlines} from './village/sightlines.js'
import {createPlaymates,respond} from './village/playmates.js'
import {holidayAt} from './village/holidays.js'
import {holidayModels} from './village/holidayModels.js'
import {fireworks} from './village/fireworks.js'
import {observer} from './village/observer.js'
import {showLights} from './village/showcase.js'
import {villageWeather,weather,winterLighting,treeStars} from './village/winter.js'
import {photoBooth} from "./village/photo.js"
import {festiveBatch} from './village/festiveBatch.js'
import {drawingRatio,frameBudget,reflectionDue,districts} from './village/renderBudget.js'
import {deckWidth} from './village/routes.js'
import {createEncoreEffects} from './village/encore.js'
import {journal} from './village/journal.js'
import {distantMesh} from './characters/distance.js'
import {detailAtlas} from './characters/surface.js'
import {createVisitProps} from './village/visitProps.js'
import {rehearsal} from './village/duo.js'
import {createActivityEffects} from './village/activityEffects.js'
import {createWalkMap} from './village/walk.js'
import {placeResidents} from './village/residents.js'
import {placements,landmarks,bounds} from './village/layout.js'
import {createInteractions} from './village/interactions.js'
import {railSection,railFinish} from './village/fineRails.js'
import {createCamera} from './village/camera.js'
import {buildAreas} from './village/areas/index.js'
import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const $=id=>document.getElementById(id),pi=Math.PI,{sin,cos}=Math
let seed=245,r=()=> (seed=seed*16807%2147483647)/2147483647
const renderer=$('scene').getContext('webgl2',{alpha:true,antialias:true})?new T.WebGLRenderer({canvas:$('scene'),alpha:true,antialias:true}):software(),world=new T.Scene(),cam=new T.PerspectiveCamera(35,1,1,130)
if(renderer.isWebGLRenderer){
 renderer.toneMapping=T.ACESFilmicToneMapping
 renderer.toneMappingExposure=1.02
}
world.fog=new T.Fog(0x8976bf,23,60)
function group(p,x=0,y=0,z=0){let g=new T.Group;p.add(g);g.position.set(x,y,z);return g}
const interactions=createInteractions(world,cam)
function parcel(node,x,y,z,size){
 interactions.add({type:'gift',node,local:new T.Vector3(x,y,z),radius:size*.78})
}
const land=group(world),mats={},snow=0xdedcff,wood=0x783e46,dark=0x412746,ice=0x78daff,gold='#ffcf68',hot='#fff8c0'
function mesh(p,geo,c,x,y,z){
let m=new T.Mesh(geo,typeof c=='object'?c:mats[c]??=(typeof c=='string'?new T.MeshBasicMaterial({color:c,fog:false,toneMapped:false}):new T.MeshStandardMaterial({color:c,flatShading:true})));p.add(m);m.position.set(x,y,z);return m}
let cube=new T.BoxGeometry(),rock=new T.DodecahedronGeometry(),round=new T.IcosahedronGeometry(1,1)
function shape(p,g,c,x,y,z,w,h,d){let m=mesh(p,g,c,x,y,z);m.scale.set(w,h,d);return m}
const box=(p,c,x,y,z,w,h,d)=>shape(p,cube,c,x,y,z,w,h,d),ball=(p,c,x,y,z,w,h=w,d=w)=>shape(p,w<.09?rock:round,c,x,y,z,w,h,d),stone=(p,c,x,y,z,w,h,d)=>shape(p,rock,c,x,y,z,w,h,d)
function cone(p,c,x,y,z,b,h,t=0,n=8){return mesh(p,new T.CylinderGeometry(t,b,h,n),c,x,y,z)}
function beam(p,c,a,b,w){let v=new T.Vector3(...a),u=new T.Vector3(...b),m=box(p,c,...v.clone().lerp(u,.5).toArray(),w,v.distanceTo(u),w);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),u.sub(v).normalize());return m}
function radial(){let a=document.createElement('canvas');a.width=a.height=128;let ctx=a.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64);[1,.55,.24,.1,.035,0].forEach((o,i)=>g.addColorStop(i/5,'rgba(255,255,255,'+o+')'));ctx.fillStyle=g;ctx.fillRect(0,0,128,128);return new T.CanvasTexture(a)}
let texture=radial()
function glow(p,c,x,y,z,s,o=.6){let a=new T.Sprite(new T.SpriteMaterial({map:texture,toneMapped:false,color:c,opacity:o,depthWrite:false,blending:T.AdditiveBlending,fog:false}));p.add(a);a.position.set(x,y,z);a.scale.setScalar(s);return a}
// Each bulb retains a warm core, with an occasional four-point glint.
const festiveLights=[]
function glimmerMap(){
 const c=document.createElement('canvas');c.width=c.height=128
 const ctx=c.getContext('2d')
 ctx.drawImage(texture.image,0,0)
 ctx.fillStyle='#fffad9'
 ctx.beginPath();ctx.moveTo(64,16)
 for(const [x,y] of [[66,60],[96,64],[66,68],[64,112],[62,68],[32,64],[62,60]])ctx.lineTo(x,y)
 ctx.closePath();ctx.fill()
 return new T.CanvasTexture(c)
}
const glintMap=glimmerMap()
function twinkle(p,c,x,y,z,size,opacity=.6){
 const m=glow(p,c,x,y,z,size,opacity),i=festiveLights.length
 festiveLights.push({m,size,opacity,phase:i*2.39996,speed:1.33+.39*sin(i*1.47)})
 return m
}
function sparkle(t){
 const warmth=.98+.13*season.night-.13*season.dawn
 updateLamps?.(t,warmth,season.lights,renderer.domElement.height)
 for(const {m,size,opacity,phase,speed} of festiveLights){
  const wave=.5+.5*sin(t*speed+phase),flash=wave**16
  const chase=season.lights*(.5+.5*cos(4*t-phase*.14))**4
  m.material.opacity=Math.min(1,opacity*(warmth*(.39+.54*wave+.38*flash)+.6*chase))
  m.scale.setScalar(size*(.81+.21*wave+.35*flash+.41*chase))
  m.material.map=flash>.4?glintMap:texture
  m.userData.flash=flash
 }
}
function light(p,x,y,z,power){let a=new T.PointLight(0xff873c,power,5);p.add(a);a.position.set(x,y,z);return a}
world.add(new T.HemisphereLight(0xefdfff,0xbc95ef,1.04))
for(let [c,x,y,z,i] of [[0xffdabd,6,9,4,1.04],[0x939cff,-5,5,-6,2.34]]){let l=new T.DirectionalLight(c,i);world.add(l);l.position.set(x,y,z)
if(renderer.shadowMap&&x>0){
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
 renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
 l.position.multiplyScalar(3.4);l.castShadow=true
 l.shadow.mapSize.set(2048,2048)
 Object.assign(l.shadow.camera,{left:-35,right:35,top:35,bottom:-35,near:1,far:82})
 l.shadow.camera.updateProjectionMatrix()
 l.shadow.bias=-.0004;l.shadow.normalBias=.026;l.shadow.radius=3
}}
// Build split, faceted surfaces from successive contours.
function surface(parent,material,rows){
 const vertices=[],n=rows[0].length
 for(let i=1;i<rows.length;i++)for(let j=0;j<n;j++){
  const k=(j+1)%n,a=rows[i-1],b=rows[i]
  vertices.push(...a[j],...b[j],...a[k], ...a[k],...b[j],...b[k])
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(vertices.length/3*2),2))
 geo.computeVertexNormals()
 return mesh(parent,geo,material,0,0,0)
}
// Keep the gorge clear, including the irregular snow lip and rock caps.
function cutBank(g,axis,limit,sign){
 g.updateMatrixWorld(true)
 const p=new T.Vector3(),inv=new T.Matrix4()
 g.traverse(m=>{
  if(!m.isMesh)return
  m.geometry=m.geometry.clone()
  const a=m.geometry.attributes.position
  inv.copy(m.matrixWorld).invert()
  for(let i=0;i<a.count;i++){
   p.fromBufferAttribute(a,i).applyMatrix4(m.matrixWorld)
   const excess=sign*(p[axis]-limit)
   if(excess>0){
    p[axis]=limit+sign*.065*Math.tanh(excess)
    p.applyMatrix4(inv);a.setXYZ(i,p.x,p.y,p.z)
   }
  }
  m.geometry.computeVertexNormals()
 })
}
function hill(x,y,z,w,d){
let g=group(land,x,y,z)
cone(g,0x34285c,0,-5.3,0,w*.62,10,w,12).scale.z=d/w
cone(g,snow,0,-.19,0,w,.4,w*.98,12).scale.z=d/w
const n=26
const rim=Array.from({length:n},(_,j)=>[2*pi*(j+r()*.38)/n,1+r()*.135,r()])
function profile(radius,height,jitter,twist=0){
 return rim.map(([a,R,k])=>[w*R*radius*cos(a+twist),height+jitter*(k-.5),d*R*radius*sin(a+twist)])
}
surface(g,snow,[profile(1,-.34,.39),profile(1.012,-.13,.19),profile(.96,.038,.11),profile(.8,.02,.025)])
surface(g,0x514083,[profile(.72,-5,1),profile(.92,-2.2,1.45,.09),profile(1,-.62,.55),profile(.99,-.21,.31)])
for(let j=0;j<n;j++){
 const [a,R,k]=rim[j],X=w*cos(a)*R*.92,Z=d*sin(a)*R*.92
 let H=1.05+k*2.1,W=Math.min(1.6,w*(.11+r()*.16)),D=Math.min(1.4,d*(.14+r()*.12))
 let m=stone(g,[0x51417b,0x41396a,0x625489,0x322858][j%4],X,-H-.05,Z,W,H,D)
 m.rotation.set(r()*.36-.18,a,r()*.32-.16)
 if(k>.58)stone(g,snow,X,-.22,Z,W*1.03,.23+r()*.14,D*1.1).rotation.y=a
 if(y>1&&k>.5)for(let u=0;u<3;u++){
 let len=.16+r()*.51
 cone(g,0xafa8fa,1.07*X+.09*u,-.21-len/2,Z*1.08,.002,len,.04+r()*.06,5)}
}
if(x===-5.02){cutBank(g,'x',-1.61,1);cutBank(g,'x',-8.01,-1)}
if(x===-12)cutBank(g,'x',-9.16,1)
if(x===.13)cutBank(g,'z',-3.51,1)
if(x===.25)cutBank(g,'z',-4.97,1)
}
hill(-5.02,3.7,-4.6,3.57,3.12);hill(4.5,5.1,-6.2,3.35,2.8);hill(.25,4.45,-7.8,2.6,2.7);hill(.13,2.12,-4.91,2.2,1.46)
hill(-6.7,.25,1,4.9,3.5);hill(7,.28,-1.4,5.5,3.2);hill(-3.82,.12,6,4.62,3.4);hill(8,.14,6.6,3.4,3)
hill(-11,1,5,3.8,3);hill(0,.18,11.6,12,2.4);hill(12,.15,0,4,10);hill(-12,.15,-1,4,9);hill(0,-.22,-12,15,5.5)
for(let i=0;i<96;i++)r()
const treeLights=[]
const treeBases=[],foundations=[]
function pine(x,y,z,h,festive=false){
 treeBases.push([x,y,z,h])
let g=group(land,x,y,z);g.scale.setScalar(h)
cone(g,wood,0,.16,0,.046,.32,.03)
let tiers=festive?6:(h>3.5?5:4),width=festive?.32:.22+.069*r()
for(let j=0;j<tiers;j++){
 let u=j/(tiers-1),Y=.14+u*.58,W=width*(1-u*.63),H=.34-.04*u
 let n=(h>3?7:5)*2,phase=j*1.73+r()
 let spikes=Array.from({length:n},(_,i)=>[phase+i*2*pi/n,(i%2?.72:1)*(.82+.27*r()),(i%2?.019:-.022)+.04*r()])
 function tier(scale,dy,cut,spread=1){return spikes.map(([a,q,f])=>[W*q*scale*cos(a),Y+dy+f*cut,W*q*scale*sin(a)*spread])}
 surface(g,festive?0x164349:0x262552,[tier(0,.046,0),tier(1,0,1),tier(.55,H*.36,.53),tier(0,H,0)])
 let gap=festive?.064:.046
 surface(g,festive?0xb3bbec:snow,[tier(.77,gap-.022,.68),tier(1.018,gap-.006,.86),tier(.97,gap+.022,.8),tier(.79,gap+.068,.54),tier(.44,H*.54,.34),tier(0,H+.022,0)])
}
if(festive){
treeLights.push(treeStars(g,glow,glintMap))
for(let i=0;i<110;i++){let u=i/110,a=u*pi*9,b=.301-u*.214,X=b*cos(a),Y=.165+u*.74,Z=b*sin(a)
ball(g,i%3?hot:'#ff6850',X,Y,Z,i%3?.010:.019)
if(i%5===2){
 let bauble=stone(g,[0xff2138,0xffaf3b,0x31b6e8][i%3],X,Y-.03,Z,.022,.025,.022)
 ball(g,hot,X+.007,Y-.022,Z+.018,.005)
}
if(i%4==0)twinkle(g,'#ff8634',X,Y,Z,.17)}
let s=new T.Shape;for(let i=0;i<10;i++){let a=i*pi/5,b=i%2?.037:.09;s[i?'lineTo':'moveTo'](sin(a)*b,cos(a)*b)}
mesh(g,new T.ExtrudeGeometry(s,{depth:.02,bevelEnabled:false}),hot,0,1.09,0)
twinkle(g,'#ff8b21',0,1.09,.05,.55,.91);glow(g,'#ffb33c',0,1.09,0,.9,.24);light(land,x,y+1,z+.9,5)
}}
for(let a of [[-5.31,3.7,-5.04,5.12,true],[-8,3.7,-5,3.8],[-6.97,3.7,-6.1,2.2],[-2,3.7,-6,3.8],[2.3,5.1,-7,2.6],[6.73,5.1,-6.88,3.28],[7.1,.3,-2,3],[9,.3,0,4],[-8.6,.3,1.4,6.2],[-9.24,1,4.6,4.96],[9,.2,6,5],[6.5,.2,7,2.7],[-8.2,.2,7.1,3.1],[-10,.3,-1,6],[3,.3,-2,2.4]])pine(...a)
for(let i=0;i<48;i++){
 const x=r()*24-12,z=-9-r()*3.5,h=1.5+r()*2.45
 const k=Math.min(1,12.2/Math.hypot(x,z+1.9))
 const X=x*k,Z=-1.9+(z+1.9)*k
 const occupied=Math.hypot(X+3.98,Z+9.13)<1.57||Math.hypot(X-3.82,Z+10.09)<1.25
 pine(X,.04,Z,h)
 if(occupied)land.children.at(-1).removeFromParent()
}

function garland(start,end,dip,n){
 let prior
 for(let i=0;i<=n;i++){
 let t=i/n,pt=start.map((q,j)=>q*(1-t)+end[j]*t-(j===1?dip*4*t*(1-t):0))
 if(prior)beam(land,dark,prior,pt,.021)
 const [x,y,z]=pt
 cone(land,wood,x,y-.044,z,.035,.086,.044,5)
 stone(land,hot,x,y-.119,z,.066,.093,.066)
 twinkle(land,'#ff8f23',x,y-.117,z+.04,.88,.81)
 prior=pt
 }}
garland([-8.6,4.74,1.43],[-9.24,4.72,4.64],.86,9)
garland([-8,6.2,-5],[-5.35,6.41,-4.75],.36,10)
garland([7.11,2.25,-1.88],[9,3.54,5.99],.82,15)
garland([-6,3.51,-1.45],[-4.39,3.48,-1.26],.48,6)
let mill,smoke=[]
// North-facing gables, with the same muntins and snowy sills as the street side.
function rearHome(parent,h,d,w,tower=false){
 const g=group(parent,0,0,-d);g.rotation.y=pi
 box(g,dark,0,h,0,w*1.93,.096,.07)
 for(let k of [-1,1]){
  const end=w+.23
  beam(g,wood,[0,h+1.14,.272],[k*end,h-.15,.272],.105)
  for(let j=1;j<=7;j++){
   const u=j/7,x=k*end*u,y=h+1.14-1.29*u
   stone(g,snow,x,y+.15,.28,.173,.104,.129)
   ball(g,j%3?gold:'#ff6451',x,y-.082,.31,.047)
  }
  if(tower&&k<0)continue
  const f=group(g,k*w*.49,h*.51,.04)
  box(f,dark,0,0,0,.72,.87,.086)
  box(f,'#ffc377',0,0,.052,.582,.733,.04)
  box(f,wood,0,0,.091,.054,.756,.055)
  box(f,wood,0,.054,.091,.61,.055,.055)
  box(f,snow,0,-.427,.094,.822,.085,.208)
  glow(f,'#ff8832',0,0,.163,1.96,.63)
 }
 ball(g,dark,0,h+.428,.039,.293,.293,.06)
 ball(g,'#ffe3a4',0,h+.428,.077,.23,.23,.042)
 for(let a of [0,pi/2])box(g,wood,0,h+.428,.126,.466,.045,.035).rotation.z=a
 glow(g,'#ff9523',0,h+.428,.156,1.4,.76)
}
// One continuous ridge. The snow cap overhangs the fascia on all sides.
function pitchedRoof(p,h,wall,trim,width,depth,edge,rise,slope,thick,overhang){
 function prism(color,outline,d){
  const profile=new T.Shape(outline.map(([x,y])=>new T.Vector2(x,y)))
  mesh(p,new T.ExtrudeGeometry(profile,{depth:d,bevelEnabled:false}),color,0,h,-d/2)
 }
 const bottom=rise-thick
 prism(wall,[[-width,0],[width,0],[width,bottom-width*slope+.035],[0,bottom+.03],[-width,bottom-width*slope+.035]],depth)
 function layer(c,w,y,t,d){
  const e=y-w*slope
  prism(c,[[-w,e],[0,y],[w,e],[w,e+t],[0,y+t],[-w,e+t]],d)
 }
 layer(trim,edge,bottom,thick,overhang)
 for(const side of [-1,1])for(const k of [-1,1])for(let i=0;i<4;i++){
  const x=edge-.076-i*.123,hanging=.105+.143*(.5+.5*cos(i*4.9+k+side))
  const y=h+bottom-x*slope
  cone(p,0xa2dafa,k*x,y-hanging*.5+.032,side*(overhang/2-.022),.003,hanging,.046,5)
 }
 layer(snow,edge+.039,rise-.014,thick+.024,overhang+.076)
}
function house(x,y,z,angle,wind=false){
foundations.push([x,y,z,angle,1])
let g=group(land,x,y,z);g.rotation.y=angle
if(wind||x===-3.45){
 const q=group(g,-1.46,0,wind?.47:-.26)
 q.rotation.y=wind?.12:-.14
 box(q,wood,0,.62,0,1.51,1.24,1.48)
 for(let k of [-1,1])box(q,dark,k*.69,.63,.75,.117,1.24,.11)
 pitchedRoof(q,1.24,wood,dark,.755,1.48,1,.63,.59,.158,1.97)
 box(q,dark,0,.69,.755,.75,.83,.07)
 box(q,gold,0,.69,.8,.58,.67,.061)
 box(q,wood,0,.69,.84,.049,.7,.061);box(q,wood,0,.69,.84,.59,.047,.06)
 glow(q,'#ff8326',0,.7,.94,1.62,.89)
}
let h=wind?2.45:x< -5?1.35:x>5?1.84:1.6
rearHome(g,h,1.024,1.27)
let trim=wind?0x793f39:x>5?0x623459:0x643240
box(g,trim,0,h-.03,1.052,2.6,.126,.145)
box(g,trim,0,h+.49,1.054,.133,1.04,.14)
for(let k of [-1,1]){
 beam(g,trim,[0,h+1.14,1.28],[k*1.56,h-.229,1.28],.15)
 beam(g,trim,[k*.32,h,1.07],[k*.86,h+.39,1.07],.083)
 for(let i=0;i<10;i++){
 let Z=i*.274-1.24
 stone(g,snow,k*1.489,h-.056,Z,.128,.06+r()*.095,.235)
 if(i%2===0)cone(g,0xb7c1ff,k*1.506,h-.305,Z,.003,.18+r()*.31,.046,5)
 }
 for(let i=0;i<4;i++)box(g,trim,k*1.24,.22+i*.37,1.035,.22,.16,.15)
}
for(let i=0;i<3;i++)box(g,i===2?snow:wood,0,.03+i*.061,1.61-i*.15,1.27-i*.14,.08,.29)
for(let i=0;i<16;i++){
 let a=i*pi/8
 stone(g,i%4===0?0xd51037:0x167052,.154*cos(a),1.32+.154*sin(a),1.245,.069,.073,.048)
}
for(let k of [-1,1])stone(g,0xf52133,k*.064,1.19,1.32,.081,.057,.038)
for(let i=0;i<5;i++)box(g,i===4?dark:trim,-.91,h+1.05+i*.168,-.49,.51+(i===4?.086:0),.135,.54)

const courses=Math.ceil(h/.17)
for(let i=0;i<courses;i++)box(g,i%2?wood:0x86444c,0,(i+.5)*h/courses,0,2.52,h/courses,2)
pitchedRoof(g,h,wood,dark,1.26,2,1.56,1.32,.895,.19,2.65)
for(let k of [-1,1]){
for(let j of [-1,1])box(g,dark,k*1.2,h/2,j,h*.067,h+.028,.14)

for(let j=0;j<10;j++){
 const d=j/10
 ball(g,snow,k*1.53*d,h+1.313-1.359*d,1.294,.176,.123+.054*cos(j*3.8),.15)
 ball(g,snow,k*1.47,h-.055+.022*sin(j*6),j*.276-1.25,.19,.136+.046*cos(j*1.6),.241)
}
for(let j=0;j<8;j++)ball(g,j%2?gold:hot,k*1.51,h-.28,-1.3+j*.36,.046)
}

function windowAt(X,Y,Z,A,w=.46,H=.63){let q=group(g,X,Y,Z);q.rotation.y=A
box(q,dark,0,0,0,w+.14,H+.14,.1);box(q,'#ffcb84',0,0,.06,w,H,.03);box(q,wood,0,0,.09,w+.032,.048,.04);box(q,wood,0,0,.09,.04,H+.032,.04);box(q,snow,0,-H/2-.06,.1,w+.17,.07,.14);glow(q,'#ff983d',0,0,.16,1.94,.57)}
for(let k of [-1,1]){windowAt(k*.8,.86,1.02,0);for(let j of [-.46,.46])windowAt(k*1.27,.87,j,k*pi/2)}
box(g,dark,0,.6,1.05,.68,1.24,.1);windowAt(0,.55,1.13,0,.43,1.01)
windowAt(0,h+.41,1.02,0,.35,.45)
box(g,snow,0,.07,1.35,1,.14,.5)
for(let i=-10;i<=10;i++){let X=i*.148,Y=h+1.05-Math.abs(X)*.89;ball(g,i%3?hot:'#ff5446',X,Y,1.37,.042);if(i%3===0)twinkle(g,'#ff862c',X,Y,1.39,.54)}
light(g,0,.73,1.95,6)
box(g,0x5c3a51,-.91,h+.9,-.49,.48,1.86,.5);box(g,snow,-.91,h+1.83,-.49,.62,.15,.63)
for(let i=0;i<7;i++)smoke.push([glow(g,'#e1ccff',-.91,h+2,-.49,.8,.3),h,i])
if(wind){
 // The house is batched, but the bearings and rotor share its local frame.
 const mount=group(world,x,y,z)
 mount.rotation.y=angle
 const axleX=.58,axleY=2.99,axleZ=2.04
 box(g,wood,axleX,axleY,1.25,.34,.37,.65)
 beam(g,dark,[axleX,axleY,1.4],[axleX,axleY,axleZ],.152)
 cone(g,wood,axleX,axleY,1.8,.178,.23,.178,10).rotation.x=pi/2
 mill=group(mount,axleX,axleY,axleZ)
 mill.scale.setScalar(.91)
for(let i=0;i<4;i++){let p=group(mill);p.rotation.z=i*pi/2;box(p,dark,0,.98,0,.11,2,.11);box(p,wood,.2,1.28,0,.46,1.4,.08);for(let j=0;j<4;j++)box(p,0xffdaa7,.2,.79+j*.33,.07,.35,.28,.035)}
cone(mill,dark,0,0,.068,.237,.18,.237,12).rotation.x=pi/2;ball(mill,gold,0,0,.16,.146)}
}
house(-3.45,3.7,-3.85,.21);house(4.96,5.1,-6.5,-.35,true);house(5.5,.3,-.85,-.32);pine(-6.4,.26,-.85,3.3)
function bridge(x,y,z,w,angle,width=1.16){let g=group(land,x,y,z);g.rotation.y=angle
for(let i=0;i<=20;i++){let a=i/20,X=w*(a-.5),Y=.46*sin(a*pi)
box(g,wood,X,Y,0,w/20,.16,width).rotation.z=.33*cos(a*pi)
for(let side of [-1,1]){
const k=side*(width/2-.03)
if(i%4===0){box(g,dark,X,Y+.27,k,.13,.86,.13);box(g,snow,X,Y+.71,k,.16,.07,.16)}
box(g,wood,X,Y+.54,k,w/19,.1,.11).rotation.z=.33*cos(a*pi)
if(i%2==0)ball(g,gold,X,Y+.43,k,.04)}}}
bridge(-.1,.32,1.25,4.65,0);bridge(-8.76,3.72,-2.63,3.71,.1)
for(let i=0;i<16;i++){let x=2.7+i*.25;box(land,wood,x,5.51,-4.6,.26,.09,.1);if(i%3===0)box(land,dark,x,5.4,-4.6,.1,.78,.132)}
for(let i=0;i<12;i++){let x=-5.81+(i%4)*.506,z=-2.76+Math.floor(i/4)*.401,s=.262+r()*.155;let g=group(land,x,3.742,z);parcel(g,0,s/2,0,s);g.rotation.y=.35*r();for(let k of [-1,1])stone(g,gold,k*.085,s+.037,0,.106,.053,.045);box(g,[0xd23839,0x2581b0,0x9f2046][i%3],0,s/2,0,s,s,s);box(g,gold,0,s/2,0,.06,s+.02,s+.02);box(g,gold,0,s/2,0,s+.02,s+.02,.06)}
let water=new T.ShaderMaterial({uniforms:{time:{value:0}},vertexShader:`varying vec3 v; void main(){v=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`,fragmentShader:`varying vec3 v;uniform float time;
void main(){vec2 p=v.xz;float w=sin(p.y*31.+time*2.+sin(p.x*6.+time)+sin(p.y*9.+p.x*4.))+sin(p.y*51.-time+p.x);
float b=exp(-abs(p.x-1.-w*.3)*.93);float c=exp(-abs(p.x-4.-w*.46)*1.3);
vec3 col=vec3(.045,.09,.36)+vec3(.04,.28,.48)*(.8+w*.22+b)+vec3(.27,.42,.56)*b+vec3(.74,.2,.23)*c+smoothstep(1.65,2.,w)*vec3(.45,.55,.65);gl_FragColor=vec4(col,1.);}`})
// Reflect the village at reduced resolution. Retain the sky-tinted water on basic devices.
const mirrors=[]
const reflectionScenes=new Map()
 const swimmers=[new T.Vector2(2.12,4.03),new T.Vector2(3.29,6.17),new T.Vector2(1.29,3.06)]
 const shader={
  uniforms:{...Reflector.ReflectorShader.uniforms,swimmers:{value:swimmers},time:{value:0}},
  vertexShader:`uniform mat4 textureMatrix;
  varying vec4 reflection; varying vec2 lake;
  void main(){
   reflection=textureMatrix*vec4(position,1.);
   lake=(modelMatrix*vec4(position,1.)).xz;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,
  fragmentShader:`uniform vec2 swimmers[3];uniform sampler2D tDiffuse;uniform float time;
  varying vec4 reflection; varying vec2 lake;
  float ripple(vec2 center){
    float d=length(lake-center);
    return sin(21.*d-4.*time)*exp(-1.6*d);
  }
  void main(){
   vec2 uv=reflection.xy/reflection.w;
   float rings=ripple(swimmers[0])+ripple(swimmers[1])+.55*ripple(swimmers[2])+ripple(vec2(0.,2.1));
   float a=sin(lake.y*42.+1.8*time+sin(lake.x*7.+time))+sin(lake.y*73.-time+lake.x*4.);
   float b=sin(lake.x*2.5+time+.3*sin(lake.y*4.));
   vec2 offset=vec2(.002*b+.001*a,.005*a+.021*rings);
   vec3 mirror=texture2D(tDiffuse,uv+offset).rgb;
   float shine=exp(-abs(lake.x-.85+.23*a)*1.06);
   vec3 base=vec3(.016,.047,.19)+vec3(.02,.14,.26)*(.46+.55*b+.14*a+shine);
   gl_FragColor=vec4(base+.52*mirror+vec3(.32,.72,1.)*(.46*max(0.,rings)+.3*smoothstep(1.77,2.,a)),1.);
   #include <colorspace_fragment>
  }`
 }
 function waterPlane(geometry,x,y,z,isLake=false){
  const size=isLake?512:256
  let plane
  if(renderer.isWebGLRenderer){
   plane=new Reflector(geometry,{textureWidth:size,textureHeight:size,multisample:0,clipBias:.001,shader})
   if(!renderer.extensions.has('EXT_color_buffer_float'))plane.getRenderTarget().texture.type=T.UnsignedByteType
   plane.material.uniforms.time=water.uniforms.time;plane.material.uniforms.swimmers.value=swimmers
   const reflect=plane.onBeforeRender
   const last=new T.Matrix4(),view=new T.Matrix4()
   let lastDraw=-Infinity
   plane.onBeforeRender=function(renderer,scene,camera){
    if(camera!==cam)return
    view.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
    if(!reflectionDue(isLake,!last.equals(view),lastTime-lastDraw))return
    lastDraw=lastTime
    last.copy(view)
    // Secondary passes never draw other mirrors.
    if(isLake)for(const m of mirrors)m.visible=false
    try{reflect.call(this,renderer,isLake?scene:reflectionScenes.get(this),camera)}
    finally{if(isLake)for(const m of mirrors)m.visible=true}
   }
  }else plane=new T.Mesh(geometry,water)
  plane.rotation.x=-pi/2;plane.position.set(x,y,z)
  plane.userData.poolId=mirrors.length+1
  mirrors.push(plane);world.add(plane)
 }
 waterPlane(new T.PlaneGeometry(16,14),0,-.04,3.1,true)
const ripples=[]
for(const [x,z] of [[2.12,4.03],[3.29,6.17],[1.29,3.06],[.1,2.14]]){
 for(let j=0;j<2;j++){
 const ring=mesh(world,new T.RingGeometry(.981,1,40),j?'#90d4ff':'#d4eeff',x,-.021,z)
 ring.rotation.x=-pi/2;ripples.push([ring,j,swimmers[Math.floor(ripples.length/2)]])
 }
}
let falls=[],impacts=[]
// Each cascade has a shallow inlet, a curved lip and a landing pool.
// Contiguous strips and the moving glints use the same sampled path.
const channel=group(land)
channel.userData.flow=true
function basin(x,y,z,w,d,front,openings){
 // Cut the water and bed to the same spill line with an inset for the falling sheet.
 const rim=Array.from({length:28},(_,i)=>{
   const a=i*pi/14,k=1+.042*sin(5*a)+.019*sin(9*a)
   return [w*cos(a)*k,Math.min(d*sin(a)*k,front-z)]
 })
 const section=(s,h,back=0)=>rim.map(([u,v])=>[u*s,h,v*s-back])
 const g=group(channel,x,y,z);g.userData.flow=true
 surface(g,0x439de3,[section(.99,-.043),section(1,0)])
 const face=new T.Shape(rim.map(([u,v])=>new T.Vector2(u,-v)))
 waterPlane(new T.ShapeGeometry(face),x,y,z)
 const bed=group(land,x,y,z)
 surface(bed,0x423d73,[section(.78,-.89,.19),section(1.015,-.17,.045),section(1,-.045,.01),section(0,-.043)])
 for(let i=0;i<rim.length;i++){
  const [u,v]=rim[i],X=x+u,Z=z+v
  if(openings.some(([left,right,near,far])=>X>left&&X<right&&Z>near&&Z<far))continue
  const k=.155+.098*(1+sin(i*33+x)),h=k*(.72+.5*cos(i*7))
  const q=stone(land,[0x484676,0x535894,0x60558a][i%3],X,y-.13,Z,k,h+.15,k*.88)
  q.rotation.y=i
  if(i%3!==1)stone(land,snow,X,y+h-.056,Z,k*.93,.083,k*.8).rotation.y=i
 }
 for(let j=0;j<9;j++){
  const a=j*2.4+x
  stone(channel,j%3?'#61bcf8':'#a2edff',x+.61*w*cos(a),y+.005,z+.5*d*sin(a),.052+.069*cos(a)**2,.003,.012)
 }
}
basin(.04,4.61,-5.56,1.66,1.46,-4.67,[[-1.42,1.54,-5.58,-4]])
basin(-.61,3.37,-3.89,.83,.74,-3.35,[[-1.52,-.12,-4,-2.6],[-1.32,.35,-5,-3.8]])
basin(.76,2.26,-3.57,.71,1.14,-2.74,[[.05,1.18,-3.53,-1.7],[.21,1.55,-5.5,-3.75]])
basin(-.12,.39,-1.35,1.54,2.05,.67,[[-1.61,1.2,-4,-1.95],[-1.21,1.12,-.41,1]])
basin(-.075,.38,.75,.92,1.28,1.672,[[-1.5,1.5,-2,2.4]])
basin(-8.51,3.82,-3.68,.58,1.04,-2.73,[[-9.4,-7.7,-3.6,-2]])
basin(-8.48,.45,-1.95,.67,.85,-1.16,[[-9.26,-7.71,-3,-2]])
function fall(x,z,y,b,w,direction=1){
 const shades=[0x4cafff,0x80e8ff,0x63caff,0x468eff]
 impacts.push([x,b,z+direction*.32,w,direction])
 const drop=y-b,lip=Math.min(.29,drop*.36)
 const paths=[]
 for(let i=0;i<=23;i++){
  const t=i/23,X=x+(t-.5)*w,Z=z+.012*sin(13*t)+.009*cos(7*t)
  const shift=.036*sin(t*pi),spread=(t-.5)*.1
  const path=[[X,y-.015,Z-.49],[X,y,Z-.27],[X,y-.015,Z-.138],
   [X,y-.3*lip,Z-.04],[X,y-lip,Z+.057],
   [X+shift,y-drop*.58,Z+.124],[X+spread,b+.042,Z+.208],[X+spread,b,Z+.375]]
  if(direction<0)for(const p of path)p[2]=2*z-p[2]; paths.push(path)
 }
 for(let i=0;i<23;i++){
  const path=paths[i],next=paths[i+1],vertices=[]
  for(let j=1;j<path.length;j++){
   vertices.push(...path[j-1],...path[j],...next[j-1],...next[j-1],...path[j],...next[j])
  }
  const sheet=new T.BufferGeometry()
  sheet.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  sheet.computeVertexNormals()
  const c=shades[Math.floor(i/2)%4]
  mesh(channel,sheet,c,0,0,0).material.side=T.DoubleSide
  const points=path.map((p,j)=>new T.Vector3(...p).lerp(new T.Vector3(...next[j]),.5))
  const glint=box(world,i%3?'#8adfff':'#d9fbff',0,0,0,w*.018,1,.008)
  falls.push({glint,points,phase:r(),length:.12+r()*.16,speed:1.13/(.55+drop*.44)})
  const end=points[6],scale=Math.min(1,w)
  stone(channel,i%2?ice:0xb2faff,end.x,b+.027,end.z+direction*.064,(.054+r()*.078)*scale,.029+r()*.059*scale,.095+r()*.084)
  if(i%6===0){glow(channel,'#71ffff',end.x,y,z+.09,.85,.22);glow(channel,'#56ecff',end.x,b+.13,end.z+direction*.18,.99,.32)}
  r();r()
 }
}
fall(-.51,-4.46,4.615,3.37,1.11)
fall(.91,-4.53,4.615,2.26,.48)
fall(-.79,-3.13,3.375,.39,.75)
fall(.62,-2.51,2.265,.39,.48)
fall(-.07,1.89,.385,-.04,1.17)
fall(-8.52,-2.51,3.825,.45,.66)

for(let i=0;i<63;i++){
 let x=r()*26-13,z=9.5+r()*2.36
 if(i<25){z=1+r()*5;x=i%2?7+r()*3:-7-r()*3}
 // Reserve the stage approach and keep scenery outside the back row.
 if(i>=25){if(Math.abs(x)<3.1)x+=x<0?-3.2:3.2; if(Math.abs(x)<8)z=Math.min(z,9.68)}
 let h=.61+r()**2*1.43,w=.58+r()*.87
 stone(land,[0x3c356b,0x5f579c,0x383568][i%3],x,.065,z,w,h,1.08).rotation.y=r()
 stone(land,snow,x,h*.87,z,w*.88,h*.23,.94)
}
for(let [x,z] of [[-5.39,6.08],[5.72,6.87],[-4.2,2.6],[3.85,1],[6.75,1],[-6.85,3.1]]) {
 if(x===-4.2)continue;let p=group(land,x,.24,z)
 box(p,dark,0,.56,0,.071,1.18,.071)
 box(p,dark,.14,1.1,0,.43,.058,.06)
 box(p,'#ffe69e',.28,.86,0,.16,.264,.16)
 for(let i of [-1,1])for(let j of [-1,1])box(p,wood,.28+i*.08,.86,j*.08,.021,.27,.021)
 cone(p,wood,.28,1.046,0,.207,.13,.04,4)
 box(p,dark,.28,.71,0,.21,.04,.21)
 glow(p,'#ff8227',.28,.87,.16,1.68,1)
}
for(let i=0;i<125;i++){
 let x=r()*18-9,z=8.21+r()*1.39
 if(x>0&&x<5)z+=1.43; if(i%2){x=(i%4===1?1:-1)*(3.77+r()*4);z=.8+r()*.56}
 if(z>8&&Math.abs(x+.91)<1.55)x-=3.2
 let h=.058+r()*.23
 stone(land,i%5?0xa197df:0x8e79e3,x,.27,z,h,.77*h,h)
 if(i%5===0)for(let j=-1;j<=1;j++)beam(land,0x675294,[x,.29,z],[x+.16*j,.5+r()*.22,z+r()*.14],.026)
}
const patches=[]
// A cut crystal has one continuous body, an asymmetric crown and luminous seams.
const jewelClock={value:0},auras=[],spill=[]
const gems=[0x8346fc,0x2bcaf8,0xe566ff].map((color,i)=>{
 const mat=new T.MeshBasicMaterial({color,vertexColors:true,transparent:!!renderer.isWebGLRenderer,depthWrite:true,toneMapped:false})
 mat.userData.jewel=true
 mat.customProgramCacheKey=()=> 'winter-jewel'
 mat.onBeforeCompile=s=>{
  s.uniforms.gemTime=jewelClock
  s.vertexShader='attribute vec3 seam; varying vec3 vSeam,vEye,vFacet,vCut;\n'+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   vEye=-mvPosition.xyz; vFacet=normalMatrix*normal; vSeam=seam; vCut=position;`)
  s.fragmentShader='uniform float gemTime;varying vec3 vSeam,vEye,vFacet,vCut;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   vec3 eye=normalize(vEye),facet=normalize(vFacet);
   float fres=pow(1.-clamp(dot(facet,eye),0.,1.),2.6);
   vec3 edge=smoothstep(vec3(0.),max(fwidth(vSeam)*1.15,vec3(.0001)),vSeam);
   float bevel=1.-min(edge.x,min(edge.y,edge.z));
   float flash=pow(max(0.,dot(reflect(-eye,facet),normalize(vec3(-.45,.78,.43)))),16.);
   float pulse=.94+.06*sin(1.32*gemTime+dot(vCut,vec3(1.1,.8,.6)));
   vec3 tint=vColor.rgb*(pulse+.18*facet.x+.11*facet.y);
   diffuseColor=vec4(tint+vec3(.67,.83,1.)*(.48*fres+.42*bevel+.6*flash),.81+.18*max(fres,bevel));`)
 }
 return mat
})
function crystal(p,h,radius,kind){
 const g=new T.BufferGeometry(),vertices=[],colors=[],seams=[]
 const hue=gems[kind].color,tip=new T.Color([0xffcbff,0xd8ffff,0xffecf9][kind])
 const ring=(i,y,w)=>[radius*w*cos(i*pi/3),h*y,radius*w*sin(i*pi/3)]
 const foot=[],hip=[],crown=[]
 for(let i=0;i<6;i++){
  foot.push(ring(i,-.075,.69))
  hip.push(ring(i,.22+.045*cos(2*i),.92))
  crown.push(ring(i,.66+.071*sin(4*i+kind),1))
 }
 function tri(a,b,c,A,B,C,mask){
  vertices.push(...a,...b,...c)
  for(const color of [A,B,C])colors.push(color.r,color.g,color.b)
  for(let j=0;j<3;j++)for(let k=0;k<3;k++)seams.push(k===mask||j===k?1:0)
 }
 for(let i=0;i<6;i++){
  const j=(i+1)%6,facet=.61+.29*cos(i*3+kind)
  const lower=hue.clone().lerp(tip,.44),deep=hue.clone().multiplyScalar(facet),bright=hue.clone().lerp(tip,.17+.14*sin(i*4))
  const peak=[.19*radius,h,-radius*.08]
  tri(foot[i],hip[i],foot[j],lower,deep,lower,0)
  tri(foot[j],hip[i],hip[j],lower,deep,deep,2)
  tri(hip[i],crown[i],hip[j],deep,bright,deep,0)
  tri(hip[j],crown[i],crown[j],deep,bright,bright,2)
  tri(crown[i],peak,crown[j],bright,tip,bright,-1)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setAttribute('seam',new T.Float32BufferAttribute(seams,3))
 g.computeVertexNormals()
 mesh(p,g,gems[kind],0,0,0)
 if(!renderer.isWebGLRenderer){
  for(let j of [1,3,5])beam(p,'#ebdaff',crown[j],[.19*radius,h,-radius*.08],.012)
 }
}
function crystalLight(x,y,z,kind,size){
 interactions.add({type:'gem',node:land,local:new T.Vector3(x,y+.53,z+.1),radius:.78})
 const tint=[0xae73ff,0x66dfff,0xff89e6][kind]
 spill.push([x,y+.29,z,size*.91,new T.Color(tint),.46])
 const sprite=glow(land,tint,x,y+.42,z,size,.39)
 sprite.material.depthTest=true
 auras.push(sprite)
 pool(x,y+.024,z,size*.61,tint,.49,true)
}
for(let [x,y,z] of [[-5.5,.4,3],[4,.4,1.5],[5.6,.3,6],[2.4,.5,-1],[-5.76,.31,7.52],[-7.47,3.9,-3.46],[2.4,5.3,-5.4],[-2.5,.42,1],[8,.4,2],[-8,1.4,6]]){
for(let i=-2;i<=2;i++){let h=.5+r();let m=group(land,x+i*.21,y,z+r()*.3);m.rotation.z=-i*.25;crystal(m,h,.199,i===0?1:i<0?0:2)}
crystalLight(x,y,z,x<0?0:1,2.54)
for(let i=0;i<6;i++){
 let a=r()*.85+.15
 stone(land,'#f5dcff',x+r()-.5,y+a,z+.39,.019,.065,.017)
}}

// Soft footprints and reflected light stay attached to the ground.

function pool(x,y,z,radius,color,opacity,add=false){
 const mat=new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,opacity,color,blending:add?T.AdditiveBlending:T.NormalBlending})
 const m=mesh(world,new T.PlaneGeometry(radius*2,radius*2),mat,x,y,z)
 m.rotation.x=-pi/2
 patches.push(m);return m
}
for(const [x,z] of [[-2.45,5.5]])pool(x,.21,z,1.15,0x150f38,.84)
const firePool=pool(-2.45,.215,5.5,3.3,0xff6724,.91,true)
for(const [x,y,z] of [[-5.11,.221,6.08],[-3.45,3.79,-2.45],[5.05,.366,.55],[4.16,5.17,-4.99],[4.13,.36,1],[6.02,.26,6.87],[-5.9,.32,.44]]){
 pool(x,y,z,2.13,0xffa85a,.58,true)
}
// Shared fur and glass. Bake the small coloured pieces together at each joint.
const pets=[],eyes=[],ears=[],tails=[],heads=[],breaths=[]
const coatMat=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.86})
const detailMat=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false})
coatMat.userData.coat=detailMat.userData.coat=true
coatMat.onBeforeCompile=s=>{
 s.uniforms.softLight={value:bounce}
 s.vertexShader='varying vec3 vPet;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvPet=(modelMatrix*vec4(position,1.)).xyz;')
 s.fragmentShader='uniform highp sampler3D softLight;varying vec3 vPet;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 vec3 reflectedTint=texture(softLight,(vPet*2.+vec3(72.5,10.5,68.5))/vec3(144.,40.,136.)).rgb;
 float fluff=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
 outgoingLight+=diffuseColor.rgb*(.52*reflectedTint+vec3(.105,.065,.18)*fluff+vec3(.052,.038,.08));
 #include <opaque_fragment>`)
}
coatMat.customProgramCacheKey=()=> 'fur'
function combinePet(p,actor=false){
 for(const child of p.children)if(child.isGroup)combinePet(child,actor)
 for(const basic of [true,false]){
  const pieces=[],sources=[]
  for(const m of [...p.children]){
   if(!m.isMesh||m.material.userData.drop||!!m.material.isMeshBasicMaterial!==basic)continue
   const g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()
   m.updateMatrix();g.applyMatrix4(m.matrix);g.deleteAttribute('uv')
   const fabric=m.geometry.userData.detailUV
   if(fabric)g.setAttribute('uv',fabric)
   const c=m.material.color,tint=new Float32Array(g.attributes.position.count*3)
   if(g.attributes.color)tint.set(g.attributes.color.array)
   else for(let i=0;i<tint.length;i+=3)c.toArray(tint,i)
   g.setAttribute('color',new T.BufferAttribute(tint,3));sources.push(m.geometry);pieces.push(g);p.remove(m)
  }
  if(pieces.some(g=>g.attributes.uv)){
    for(const part of pieces)if(!part.attributes.uv)
      part.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(part.attributes.position.count*2),2))
  }
  if(pieces.length){
    const node=mesh(p,mergeGeometries(pieces),basic?detailMat:coatMat,0,0,0)
    if(actor&&!basic&&!p.userData.deforming)node.userData.coarse=distantMesh(node.geometry,sources)
  }
 }
}
// Each horizontal contour specifies height, half width, depth, forward offset and lean.
function sculpt(p,color,profile,n=12){
 return surface(p,color,profile.map(([y,w,d,z=0,x=0])=>Array.from({length:n},(_,i)=>{
  const a=2*pi*i/n
  return [x+w*cos(a),y,z+d*sin(a)]
 })))
}
function curledTail(body,fox){
 const joint=group(body,0,.195,-.35)
 tails.push(joint)
 const path=fox?[[0,0,0,.076],[-.14,.066,-.34,.18],[-.49,.092,-.41,.252],[-.748,.09,-.23,.271],[-.789,.058,.095,.241],[-.655,.019,.387,.16],[-.42,.016,.55,.072],[-.32,.057,.604,.005]]:
 [[0,0,0,.092],[.087,-.041,-.202,.109],[.314,-.058,-.298,.123],[.542,-.059,-.19,.119],[.625,-.076,.042,.105],[.61,-.062,.286,.089],[.515,.011,.406,.024]]
 const rings=path.map(([x,y,z,r],i)=>{
  const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)]
  const yaw=Math.atan2(b[0]-a[0],b[2]-a[2])
  return Array.from({length:9},(_,j)=>{
   const u=j*2*pi/9
   return [x+r*cos(u)*cos(yaw),y-r*sin(u),z-r*cos(u)*sin(yaw)]
  })
 })
 surface(joint,fox?0xe58552:0xe1c4d0,rings.slice(0,-2))
 surface(joint,fox?0xffefe3:0x493247,rings.slice(-3))
}
function face(p,kind){
 const jelly=kind==='jelly',fox=kind==='fox',deer=kind==='deer'
 for(const k of [-1,1]){
  const eye=group(p,k*(jelly?.17:.202),jelly?.318:.006,jelly?.414:.363)
  eye.rotation.y=k*.36;eyes.push(eye)
  const iris=jelly?'#fff4ff':0x27152f
  ball(eye,iris,0,0,0,.049,.067,.032)
  if(!jelly){
   ball(eye,'#764169',0,-.028,.025,.029,.021,.009)
   ball(eye,'#fffefa',-.013,.024,.029,.019,.021,.009)
   ball(eye,'#ffdfed',.018,-.027,.032,.009)
  }
  const cheek=ball(p,jelly?'#ffb1ec':0xf78c9b,k*(jelly?.258:.291),jelly?.249:-.067,jelly?.381:.303,.063,.023,.018)
  cheek.rotation.y=k*.64
 }
 if(jelly){
  ball(p,'#ffeafb',0,.265,.449,.031,.014,.013)
  return
 }
 const nose=fox?.518:deer?.489:.459
 ball(p,0xfff0de,0,-.082,.356,fox?.207:.161,.102,nose-.359)
 const color=fox||deer?0x382237:0xba5266
 ball(p,color,0,-.054,nose,fox?.048:.034,.025,.024)
 for(const k of [-1,1])beam(p,0x72394b,[0,-.098,nose-.002],[k*.036,-.083,nose-.004],.009)
}
function scarf(p,y,color,trim){
 const wrap=group(p,0,y,.023)
 sculpt(wrap,color,[[-.115,.304,.316],[-.08,.39,.379],[.048,.409,.394],[.113,.339,.329]],16)
 sculpt(wrap,trim,[[-.07,.393,.38],[-.042,.401,.389]],16)
 const end=group(wrap,-.192,-.045,.326)
 end.rotation.z=-.24;end.rotation.x=-.13
 box(end,color,0,-.158,0,.156,.335,.073)
 box(end,trim,0,-.271,.001,.158,.035,.077)
 for(let i=-2;i<=2;i++)box(end,color,i*.033,-.35,.002,.021,.063,.041)
}
function rabbitEar(head,k){
 const ear=group(head,k*.143,.241,-.064)
 ears.push([ear,k])
 sculpt(ear,0xfff0fc,[[0,.067,.068],[.19,.114,.08],[.43,.123,.07,-.035],[.599,.081,.051,-.09],[.703,.004,.004,-.132]],10)
 sculpt(ear,0xff98bd,[[.069,.006,.006,.069],[.209,.065,.025,.062],[.411,.074,.024,.025],[.552,.039,.019,-.027],[.61,.003,.003,-.049]],10)
}
function antler(head,k){
 const p=group(head,.184*k,.24,-.076)
 const line=[[0,0],[.052,.174],[.25,.276],[.332,.415],[.352,.531]]
 function twig(a,b,r){
  const v=new T.Vector3(k*a[0],a[1],0),u=new T.Vector3(k*b[0],b[1],-.01)
  const m=cone(p,'#ffd9ff',...v.clone().lerp(u,.5).toArray(),r,v.distanceTo(u),r*.69,6)
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),u.clone().sub(v).normalize())
  ball(p,'#fffaff',...u.toArray(),r*.8)
 }
 for(let i=1;i<line.length;i++)twig(line[i-1],line[i],.051-i*.007)
 twig(line[1],[.029,.374],.03);twig(line[2],[.465,.304],.029);twig(line[3],[.248,.539],.024)
 glow(p,'#df83ff',k*.225,.334,0,.914,.88)
}
function waterSprite(p,c){
 const mat=new T.MeshStandardMaterial({color:c,flatShading:true,roughness:.17,transparent:!!renderer.isWebGLRenderer,opacity:.85})
 mat.userData.drop=true
 mat.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
 float halo=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
 outgoingLight=outgoingLight*.67+diffuseColor.rgb*(.34+.52*halo)+vec3(.23,.32,.49)*halo;
 diffuseColor.a+=.15*halo;
 #include <opaque_fragment>`)}
 mat.customProgramCacheKey=()=> 'jelly'
 sculpt(p,mat,[[.012,.004,.004],[.054,.388,.34],[.17,.504,.438],[.33,.469,.43],[.487,.404,.371],[.613,.299,.284,0,-.024],[.69,.151,.156,-.02,-.062],[.714,.001,.001,-.032,-.111]],16)
 face(p,'jelly')
 ball(p,'#fff6ff',-.154,.536,.311,.076,.036,.019).rotation.z=.52
 ball(p,'#fffaff',-.244,.463,.3,.026)
 glow(p,c,0,.28,0,1.59,.33)
}

for(let [x,y,z,c,a,roam] of [[-4,.15,5,0xffc28e,.75],[-4.62,1.32,3.67,snow,.71],[-.85,.15,5.4,0xf7dce4,-.68],[2.12,-.16,4.03,0xb990ff,-.3],[3.29,-.12,6.17,0xe88aff,-.3],[-3,.28,1.7,0x55ffee,.6],[3,.33,-.2,0xb8a4ff,-.6],
[-13.76,1.07,4.43,snow,.86],[-12.48,1.03,4.08,0x9cc8ff,-.76],
[-15.83,3.72,-2.73,0xffc28e,.7],[-12.24,3.72,-2.93,snow,-.32],
[10.59,.59,-1.61,0xffa5dd,-.85,[.24,.18,.32]],[10.36,.59,-3.18,0x96dfef,1.03,[-.22,.12,.18]],
[13.82,2.22,-7.01,snow,.48],[10.33,2.20,-6.96,0xb8a4ff,.47],
[-3.7,.56,-16.42,snow,2.36,[-.13,.14,.08,2.85]],[-5.84,1.34,-14.56,0xffc28e,-2.8],
[5.13,1.15,-13.89,0xffa5dd,1.7]]) resident(world,x,y,z,c,a,1,roam)
// Optional roam tuple: local trail dx, dz, maximum greeting step and detection range.
function resident(parent,x,y,z,c,a,size=1,roam=null){
 const kind=c===0xb8a4ff?'deer':c===0xffc28e?'fox':c===0xf7dce4?'stoat':c===snow?'rabbit':'jelly'
 const fox=kind==='fox',deer=kind==='deer',bunny=kind==='rabbit',jelly=kind==='jelly'
 const fur=fox?0xffa065:deer?0xcebcff:bunny?0xfff3ff:0xf7dce4
 const base=group(parent,x,y,z),body=group(base)
 base.scale.setScalar(size);base.rotation.y=a
 const floating=jelly&&y<0
 const route=x===-12.24?[-1.25,1.33,4.5]:x===13.82?[-.75,.88,1.1]:x===10.33?[1.54,.54,1.43]:null
 const pet={body,base,roam,home:base.position.clone(),yaw:a,route,legs:[],kind,jelly,floating}
 pets.push(pet)
 if(parent===world&&!floating)pet.shade=pool(x,y+.022,z,size*(fox?.92:.746),0x321944,.73)
 if(jelly){waterSprite(body,c);return}
 const head=group(body,0,deer?1.076:fox?.475:bunny?.881:.728,fox?.192:deer?.226:.077)
 pet.head=head;heads.push({head,kind})
 if(deer){
  ball(body,fur,0,.599,-.1,.314,.272,.493)
  ball(body,fur,0,.804,.167,.233,.32,.214)
  ball(body,0xffedf9,0,.642,-.569,.126,.115,.171).rotation.x=.56
  for(let k of [-1,1]){
   for(let z of [-.36,.165]){
    const leg=group(body,.166*k,.485,z)
    pet.legs.push([leg,k*Math.sign(z)])
    cone(leg,fur,0,-.213,0,.054,.429,.091,7)
    cone(leg,0x735694,0,-.423,0,.074,.112,.052,7)
   }
   for(let i=0;i<3;i++)ball(body,'#fff4ea',k*(.29-i*.022),.651+.058*(i%2),-.124-.118*i,.038,.035,.045)
   antler(head,k)
   ball(head,fur,k*.416,.159,0,.118,.223,.078).rotation.z=-k*1.02
   ball(head,0xffbddf,k*.451,.188,.051,.063,.149,.042).rotation.z=-k*1.02
  }
  ball(body,0x842042,0,.823,.193,.257,.068,.245)
  ball(body,gold,0,.757,.427,.061)
 }else{
  const high=bunny?.716:fox?.42:.57
  sculpt(body,fur,[[.021,.172,.23,-.069],[.102,.34,.364,-.09],[high*.56,.388,fox?.486:.393,fox?-.204:-.076],[high*.88,.32,.327,-.048],[high,.21,.234]])
  ball(body,0xfff6e5,0,high*.51,.187,.266,high*.451,.168)
  for(let k of [-1,1]){
   const foot=group(body,.213*k,.092,fox?.324:.244)
   foot.rotation.y=k*.149
   if(fox)ball(body,0xec8b52,k*.211,.204,.246,.136,.159,.18).rotation.x=-.44
   ball(foot,fox?0x69374a:fur,0,0,0,.135,.093,.196)
   for(let j of [-1,1])ball(foot,fox?0x814557:0xffebe4,j*.047,-.011,.141,.061,.061,.067)
   if(bunny){
    ball(body,fur,k*.3,.346,.209,.105,.175,.105).rotation.z=-k*.36
    rabbitEar(head,k)
   }else if(fox){
    const ear=group(head,.264*k,.17,-.087)
    ear.rotation.z=-k*.4
    sculpt(ear,0xd36a43,[[0,.169,.103],[.153,.148,.092],[.332,.053,.047],[.404,.003,.002]],8)
    sculpt(ear,0xffc4a8,[[.038,.105,.035,.076],[.139,.086,.035,.071],[.325,.003,.002,.046]],8)
    ball(head,0xfff1db,k*.237,-.115,.234,.211,.12,.118).rotation.z=k*.247
   }else{
    ball(head,fur,k*.317,.214,-.05,.117,.118,.081)
    ball(head,0xf699ac,k*.322,.218,.007,.068,.068,.034)
    ball(body,fur,k*.299,.275,.183,.086,.143,.096)
   }
  }
  if(bunny){
   ball(body,0xfffaff,0,.222,-.449,.168)
   scarf(body,.587,0xc61739,0xfa4a43)
  }else{
   curledTail(body,fox)
   if(!fox)scarf(body,.476,0x51345e,0xa97391)
  }
 }
 sculpt(head,fur,[[-.282,.117,.159],[-.234,.331,.278],[-.116,fox?.509:.458,.381],[.006,.46,.403],[.15,.397,.35,-.024],[.274,.294,.258,-.046],[.341,.146,.137,-.053],[.354,0,0,-.053]],16)
 face(head,kind)
 pet.eyesHere=eyes.slice(-2);if(fox)pet.tail=tails.at(-1)
 if(size>.75){
  const puff=glow(head,'#ffe9fb',0,-.096,.55,.1,0)
  breaths.push(puff)
 }
}
for(let i=0;i<44;i++){
let x=r()*4.19+.55,z=2.1+r()*4.3
ball(land,i%3?'#75dfff':'#fff8fb',x,.01,z,.05+r()*.16,.012,.024)
if(i%7===0)glow(land,'#68deff',x,.07,z,.86)
}
let fire=group(world,-2.45,.25,5.5),flames=[],fl=light(fire,0,.9,0,13)
for(let i=0;i<12;i++){let a=i*pi/6;stone(fire,0x5d434d,.68*cos(a),.1,.68*sin(a),.22,.18,.2);let m=cone(fire,i%2?gold:hot,.214*cos(a),.56,.216*sin(a),.164,.79,0,5);m.rotation.z=.36*cos(a);flames.push(m)}
glow(fire,'#ff8025',0,.69,.34,3,.88)
glow(fire,'#ffbb70',0,.78,.21,4.6,.22)
for(let j=0;j<5;j++){
 let a=j*pi/2.5
 beam(fire,0x6d3041,[.52*cos(a),.076,.52*sin(a)],[-.5*cos(a),.16,-.5*sin(a)],.153)
}
const embers=Array.from({length:19},()=>stone(fire,r()>.5?hot:gold,0,0,0,.014,.05,.014))
let saveSeed=seed
// Hanging boughs at the near edge frame the scene without obscuring the hearth.
beam(land,0x432948,[-9.56,1,6.01],[-10.12,8.84,6.14],.389)
for(let j=0;j<5;j++){
 const a=j*2.41
 beam(land,dark,[-10.34,6+j*.49,6.14],[-10.34+1.34*cos(a),5.83+j*.49,6.14+1.14*sin(a)],.155)
 stone(land,0x2a3156,-10.34+cos(a),5.71+j*.49,6.14+sin(a),1.15,.63,1.22)
 stone(land,snow,-10.34+cos(a),6.09+j*.49,6.14+sin(a),1.21,.42,1.21)
}
const branch=group(land,-9.5,8.495,6.16);branch.rotation.z=.376
beam(branch,0x39263e,[-1,.44,0],[3.14,-.02,0],.185)
for(let i=0;i<7;i++){
 const x=-.28+i*.54,y=.35-.13*x
 const length=.95+.29*cos(3.8*i)
 beam(branch,dark,[x,y,0],[x+.13,y-.27,.91],.088)
 for(let j=0;j<3;j++){
  const p=group(branch,x+j*.12,y-j*.121,.33*j)
  p.rotation.z=-.15
  cone(p,0x2c345b,0,-length*.38,0,.03,length*.87,.49,6)
  stone(p,snow,0,-.04,0,.56,length*.27,.58)
 }
}
garland([-10.19,8.28,6.85],[-6.61,9.46,6.93],.66,8)

for(const [x,z] of [[-5.5,8.5],[-4.93,8.42],[.33,9.11],[5.3,8.15]]){
 for(let j=-1;j<=1;j++){
 let q=group(land,x+j*.19,.22,z)
 q.rotation.z=-j*.44
 let h=(.9+.31*r())*(j?.72:1.16)
 crystal(q,h,.206,j===0?0:j<0?1:2)
 }
 crystalLight(x,.22,z,x<0?2:0,2.25)
}

pine(-9.1,1,5.95,4.65);pine(8.96,.34,6.94,4.19)
pine(-8.26,.28,8.2,2.54);pine(7.54,.28,8.6,2.4)
seed=saveSeed
// A broken ledge on the left and a stepped ridge behind the falls.
function ledge(x,y,z,w,d,base,angle){
 const g=group(land,x,y,z);g.rotation.y=angle
 const rim=[[-1,-.55],[-.59,-.91],[.41,-1],[.96,-.45],[.88,.24],[.53,.94],[-.25,1],[-.87,.62]]
 const ring=(scale,dy,rough,offset=0)=>rim.map(([a,b],i)=>[w*(scale*a+offset),dy+sin(i*7.7+x)*rough,d*scale*b])
 surface(g,0x443764,[ring(.54,base-y-.46,.34,.1),ring(.9,(base-y)*.43,.52,-.04),ring(1,-.26,.1)])
 surface(g,0xc7c6ff,[ring(1,-.26,.1),ring(1.017,-.13,.104),ring(.86,0,.049),ring(0,.024,0)])
}
ledge(-6.75,1.72,3.6,1.74,1.44,0,.17)
ledge(-7.95,2.45,3.52,1.46,1.37,.14,-.28)
ledge(-4.8,1.26,3.42,1.49,1.25,-.16,.41)
ledge(-3.62,.72,2.94,1.23,.93,-.15,-.27)
ledge(2.31,2.19,-2.9,1.33,1.05,0,.13)
ledge(5.99,4.13,-3.99,1.52,1.11,.1,-.35)
ledge(4.35,.72,-2.2,1.08,.94,.1,.52)
ledge(-1.21,3.23,-4.51,1.42,.84,.1,-.21)
ledge(.24,3.99,-4.99,.29,.68,.34,.15)
ledge(-2.25,1.64,-1.46,.91,1.29,-.1,.21)
ledge(-5.46,2.62,-2.04,1.73,1.07,-.3,.31)
ledge(3.78,3.85,-4.03,1.19,.94,.39,-.35)
ledge(7.43,1.37,-2.5,1.53,1.42,-.24,.32)
for(let i=0;i<9;i++){
 const X=i<5?-6.75+i*.93:3.33+(i-5)*.81,Z=i<5?-2.09:-4.03
 const h=i<5?1.54:2.16
 let m=stone(land,[0x4f4276,0x64548c,0x302c59][i%3],X,h-.18,Z,.84,h+.1,.67)
 m.rotation.set(.22*sin(i),.35*i,.29*cos(i))
}
for(const [x,y,z] of [[2.1,2.25,-2.7],[-3.05,.83,2.96],[-6.42,1.82,3.52],[2.68,.37,.82],[1.18,.28,8.1]]){
 for(let j=-1;j<=1;j++){
 const p=[x+j*.26,y+.59-.18*Math.abs(j),z+.1*j]
 beam(land,0xa3acff,[x,y,z],p,.029)
 stone(land,0xd8baff,...p,.081,.17,.072).rotation.z=-j*.7
 glow(land,'#dd72ff',p[0],p[1],p[2]+.04,.74)
 }
}

ledge(-10.45,3.7,-3.25,1.59,1.72,.15,.01)
ledge(-.14,.274,-.61,1.72,2.29,-1,.05)

for(let i=0;i<11;i++){
 const a=i/10,x=3.68+a*2.14
 stone(land,0x7167a2,x,.09+a*.12,2.12-a*1.4,.56,.19,.39)
 stone(land,snow,x,.218+a*.12,2.12-a*1.4,.54,.089,.385)
}
for(let i=0;i<7;i++){
 const x=i<3?-1.84+i*.39:1.01+(i-3)*.32
 stone(land,0x554c85,x,.16,1.51,.29,.29,.33)
}
// Outlying neighbourhoods. All static pieces join the original material batches.
const landscapeSeed=seed
seed=122526
function terrace(x,y,z,rx,rz,depth=3){
 const q=group(land,x,y,z),n=22
 const ring=(scale,h,rough)=>Array.from({length:n},(_,i)=>{
  const a=i*2*pi/n,k=scale*(1+.039*sin(5*a+x)+.032*cos(8*a+z))
  return [rx*k*cos(a),h+rough*(sin(i*3.8+x)+.37*cos(i*1.4+z)),rz*k*sin(a)]
 })
 surface(q,0x494065,[ring(.81,-depth,.33),ring(.965,-.72,.19),ring(1,-.22,.1)])
 surface(q,snow,[ring(1,-.27,.1),ring(1.012,-.15,.06),ring(.99,-.045,.021),ring(.94,0,.009),ring(0,0,0)])
}
terrace(-13.72,3.7,-4.53,4.88,4.2,5)
terrace(-13.7,1.02,3.26,5.46,4.73)
terrace(13.51,.57,-.53,6.55,8.7)
terrace(12.8,2.17,-8.65,5.4,4.7,4)
terrace(.1,.54,-14.24,14.82,5.5)
terrace(-7.28,1.31,-13.67,2.77,4.23)
terrace(6.3,1.13,-14.15,4.81,4.45)
terrace(0,-.57,-2.12,20.71,17.16,6)
terrace(-10.71,.29,9.36,5.24,3.62)
terrace(11.84,.31,9.24,5.54,3.72)
terrace(7.94,.15,7.56,2.14,2.98)
terrace(-7.84,.15,7.56,2.14,2.98)
function lamp(x,y,z){
 const q=group(land,x,y,z)
 cone(q,wood,0,.61,0,.064,1.22,.046,6)
 box(q,dark,0,1.15,0,.32,.075,.32)
 box(q,'#ffcf85',0,1.34,0,.213,.335,.213)
 for(let i of [-1,1])for(let j of [-1,1])box(q,dark,.112*i,1.34,.112*j,.028,.36,.028)
 cone(q,wood,0,1.575,0,.27,.205,.056,4)
 cone(q,snow,0,1.63,0,.248,.179,.02,4)
 twinkle(q,'#ff9938',0,1.34,.13,1.48,.8)
 pool(x,y+.04,z,1.49,0xffae54,.54,true)
}
function walk(points){
 for(let i=1;i<points.length;i++){
  let a=new T.Vector3(...points[i-1]),b=new T.Vector3(...points[i]),diff=b.clone().sub(a)
  const n=Math.ceil(diff.length()/.36),yaw=Math.atan2(diff.x,diff.z)
  for(let j=0;j<n;j++){
   const p=a.clone().lerp(b,(j+.5)/n)
   stone(land,0xeedcf0,p.x,p.y-.035,p.z,.56,.049,.396).rotation.y=yaw
   const d=j%2?.102:-.102
   stone(land,0xa7a3d1,p.x+d*cos(yaw),p.y+.018,p.z-d*sin(yaw),.049,.008,.091).rotation.y=yaw+.11*sin(j)
  }
 }
}
function stairs(x,z,y,end,n,step=.235,angle=0){
 const q=group(land,x,y,z);q.rotation.y=angle
 for(let i=0;i<=n;i++){
 const v=(end-y)*i/n
 box(q,wood,0,v-.115,i*step,1.29,.224,step+.02)
 box(q,snow,0,v+.002,i*step,1.22,.044,step*.82)
 if(i%3===0)for(let k of [-.6,.6]){box(q,dark,k,v+.29,i*step,.098,.82,.098);stone(q,snow,k,v+.693,i*step,.09,.065,.09)}
 }
 for(let k of [-.6,.6])beam(q,wood,[k,.59,0],[k,end-y+.59,n*step],.087)
}
function logs(p,x,y,z){
 for(let j=0;j<3;j++)for(let i=0;i<4-j;i++){
 const X=x+(i+j*.5)*.197,Y=y+.096+j*.165
 cone(p,wood,X,Y,z,.103,.63,.103,7).rotation.x=pi/2
 cone(p,0xd49260,X,Y,z+.322,.073,.016,.073,7).rotation.x=pi/2
 }
 ball(p,snow,x+.29,y+.51,z,.36,.09,.35)
}
function cabin(x,y,z,angle,scale,tone,style){
 foundations.push([x,y,z,angle,scale])
 const q=group(land,x,y,z);q.rotation.y=angle;q.scale.setScalar(scale);q.name='cottage'
 const H=style===1?2.03:1.5
 rearHome(q,H,1.11,1.44,style===2)
 box(q,tone,0,H/2,0,2.88,H,2.17)
 pitchedRoof(q,H,tone,wood,1.44,2.17,1.73,1.34,.792,.21,2.81)
 for(let k of [-1,1]){
  for(let j of [-1,1])box(q,dark,1.39*k,H/2,j*1.08,.154,H+.028,.15)


  for(let i=0;i<9;i++){
   const u=i/8
   stone(q,snow,k*1.696,H-.003,-1.29+u*2.58,.16,.134+.065*sin(i*2),.289)
   stone(q,snow,k*1.69*u,H+1.38-u*1.35,1.41,.184,.106+.07*r(),.147)
   if(i%2===0){
    stone(q,gold,k*1.7*u,H+1.147-u*1.34,1.42,.046,.073,.046)
    if(i===2||i===6)twinkle(q,'#ff9931',k*1.7*u,H+1.147-u*1.34,1.49,.63,.74)
   }
  }
  for(let j of [0,1]){
   const f=group(q,j?k*1.47:k*.905,H*.54,j?0:1.117);f.rotation.y=j?k*pi/2:0
   box(f,dark,0,0,0,.654,.84,.084)
   box(f,'#ffc281',0,0,.05,.536,.703,.038)
   box(f,wood,0,0,.087,.046,.75,.04);box(f,wood,0,.075,.087,.58,.051,.04)
   box(f,snow,0,-.403,.087,.777,.078,.18)
   glow(f,'#ff973f',0,0,.15,1.85,.58)
  }
 }
 const door=group(q,0,.05,1.13)
 box(door,dark,0,.51,0,.736,1.06,.124)
 ball(door,dark,0,1.01,0,.37,.362,.07)
 box(door,wood,0,.51,.07,.59,1.02,.07)
 ball(door,'#ffca80',0,1.02,.081,.27,.266,.032)
 box(door,dark,0,.94,.128,.56,.054,.041)
 box(door,dark,0,1,.128,.04,.53,.041)
 ball(door,gold,.199,.51,.153,.044)
 box(q,wood,0,.078,1.35,1.06,.15,.4)
 if(style===1){
  box(q,wood,0,1.68,1.4,2.94,.095,.72)
  box(q,snow,0,1.765,1.4,2.96,.088,.75)
  for(let k of [-1,1])box(q,wood,k*1.31,.84,1.62,.106,1.69,.106)
 }else if(style===2){
  cone(q,wood,1.23,1.42,-.42,.641,2.82,.51,8)
  cone(q,snow,1.23,3.53,-.42,.83,1.49,.012,8)
  ball(q,gold,1.23,4.31,-.42,.091)
 }
 box(q,wood,-.89,H+1.09,-.41,.43,1.61,.43)
 box(q,snow,-.89,H+1.89,-.41,.55,.109,.55)
 logs(q,-1.4,0,1.61)
for(let i=0;i<4;i++)smoke.push([glow(q,'#ffdcfa',-.89,H+2,-.41,.66,.23),H,i*1.75])
 pool(x+1.7*scale*sin(angle),y+.05,z+1.7*scale*cos(angle),1.78,0xff973e,.56,true)
}
cabin(-15.66,3.71,-5.15,.41,.86,0x894c4a,0)
cabin(-12.04,3.71,-5.81,-.27,.79,0x624356,1)
cabin(14.11,.58,2.44,-.9,.89,0x834347,1)
cabin(11.27,2.18,-9.18,-.05,.96,0x744764,2)
cabin(-7.1,1.32,-14.43,2.72,.93,0x8d5048,2)
cabin(5.51,1.14,-15.98,-2.48,.86,0x654550,0)
stairs(-13.5,-.98,3.7,1.02,13,.17)
stairs(12.27,-4.65,2.17,.57,9,.205)
walk([[-15.06,3.7,-3.63],[-13.5,3.7,-.65],[-13.5,3.7,-2.57],[-11.62,3.7,-2.57],[-10.56,3.7,-2.8]])
walk([[-13.5,1.02,2.12],[-12.88,1.02,3.09],[-14,1.02,5],[-11.34,1.02,5.41]])
walk([[12.27,.57,-2.77],[11.14,.57,-2.22],[11.37,.57,.73],[12.85,.57,3.49]])
walk([[11.21,2.17,-7.48],[12.27,2.17,-4.88],[12.66,2.17,-7.28],[14.79,2.17,-8.32]])
for(let p of [[-14.45,3.7,-2.1],[-12.6,3.7,-3.49],[-11.7,1.02,4.75],[-14.88,1.02,2.76],[12.95,2.17,-7.85],[11.23,.57,-3.14],[12.31,.57,2.51],[-5.77,1.31,-15.5],[3.59,1.13,-16.43]])lamp(...p)

function stall(x,y,z,angle,tint,fruit){
 const p=group(land,x,y,z);p.rotation.y=angle
 for(let k of [-1,1]){
  box(p,wood,k*1.09,1.08,0,.115,2.17,.118)
  box(p,wood,0,2.16,k*.42,2.69,.074,1.03).rotation.x=k*.42
 }
 box(p,wood,0,.38,0,2.38,.76,.93)
 box(p,0xb77852,0,.811,0,2.53,.107,1.11)
 for(let i=0;i<11;i++){
  let X=(i-5)*.244,c=i%2?tint:0xffedbf
  box(p,c,X,2.2,.42,.244,.084,1.016).rotation.x=.42
  stone(p,c,X,1.95,.86,.15,.18,.066)
  stone(p,snow,X,2.39,.06,.22,.135,.34)
  if(i%2)ball(p,gold,X,1.748,.72,.054)
  for(let j=0;j<2;j++){
   let C=fruit?[0xf14e39,0x80ae55,0xf59d34][i%3]:[0xbe354a,0xeaa95b,0x58a4b0][i%3]
   if(fruit)stone(p,C,X,.958,-.26+j*.35,.127,.127,.127)
   else{parcel(p,X,.998,-.24+j*.35,.25);box(p,C,X,.998,-.24+j*.35,.21,.258,.24);box(p,gold,X,.998,-.24+j*.35,.037,.265,.25)}
  }
 }
 glow(p,'#ffa454',0,1.4,.5,2.33,.62)
 pool(x,y+.039,z+.8,2.5,0xffad55,.48,true)
}
stall(-15.86,1.02,3.68,1.04,0xbf2441,false)
stall(-11.32,1.02,2.46,-.4,0x29645b,true)
garland([-15.2,3.15,4.37],[-10.39,3.28,2.99],.37,17)
// Small spruce-trimmed sales counter by the tree.
const counter=group(land,-6.62,3.73,-2.82)
counter.rotation.y=.19;counter.scale.setScalar(.78)
box(counter,wood,0,.38,0,1.41,.76,.69)
box(counter,snow,0,.79,0,1.48,.083,.74)
for(let j=0;j<5;j++){const X=j*.255-.53;cone(counter,j%2?0xb6273d:0x268577,X,.923,0,.079,.224,.097);ball(counter,hot,X,1.022,0,.078,.037,.079)}
garland([-7.25,4.28,-2.25],[-6.09,4.27,-2.48],.12,5)
// Snowman and stacked parcels
function snowman(x,y,z,angle){
 let q=group(land,x,y,z);q.rotation.y=angle
 ball(q,snow,0,.38,0,.46,.46,.46);ball(q,snow,0,.969,0,.347)
 cone(q,0xb93443,0,.71,0,.365,.138,.34,12)
 for(let k of [-1,1]){
  ball(q,dark,k*.132,1,.308,.038)
  beam(q,wood,[k*.32,.49,0],[k*.72,.85,.062],.044)
 }
 cone(q,0xff803f,0,.936,.413,.063,.239,.003,7).rotation.x=pi/2
 cone(q,dark,0,1.25,0,.39,.073,.39,10);cone(q,dark,0,1.414,0,.233,.32,.199,10)
}
snowman(-14.83,1.03,5.49,.49)
snowman(11.65,.61,.34,-.64)
snowman(6.71,.35,.95,-.49)
function pond(x,y,z,w,d){
 const iceTop=cone(land,0x6cc8e7,x,y+.024,z,w,.048,w,26);iceTop.scale.z=d/w
 for(let i=0;i<34;i++){
  const a=i*pi/17
  if(Math.abs(sin(a))<.36||(z<-10&&sin(a)>.84))continue
  stone(land,i%3?snow:0x9289bb,x+w*cos(a),y+.044,z+d*sin(a),.318,.09+r()*.131,.296)
 }
 for(let j=0;j<17;j++){
  let a=j*2.399
  box(land,j%4?0xbdeaff:0x9582cd,x+cos(a)*w*.71,y+.055,z+sin(a)*d*.75,.1+r()*.43,.009,.017)
 }
 bridge(x,y+.15,z,w*2+.39,0,x===14.63?deckWidth:1.16)
}
pond(14.63,.57,-1.78,2.07,2.36)
pond(-1.46,.54,-14.63,2.31,1.89)
walk([[-5.61,1.31,-15.48],[-4.96,1.31,-14.66]])
stairs(-4.78,-14.63,1.31,.55,5,.18,pi/2)
stairs(1.66,-14.63,1.13,.56,4,.18,-pi/2)
walk([[1.79,1.13,-14.63],[3.34,1.13,-15.41],[4.53,1.13,-16.77]])
for(let q of [[-3.84,.56,-13.59],[.98,.56,-15.73],[14.25,.59,4.63],[-11.71,1.06,6.56]])lamp(...q)

for(let i=0;i<11;i++){
 const x=5.43-.147*i
 box(land,wood,x,.165,2.76,.137,.096,.81)
 if(i%5===0)for(let z of [2.38,3.14])cone(land,dark,x,.112,z,.061,.612,.061,6)
}
const boat=group(world,3.86,.021,4.38)
boat.rotation.y=-.21
const hull=(w,d,y)=>Array.from({length:10},(_,i)=>[cos(i*pi/5)*w,y+.098*cos(i*pi/5)**4,sin(i*pi/5)*d])
surface(boat,wood,[hull(.56,.209,-.12),hull(.852,.366,.183),hull(.764,.279,.196),hull(.54,.194,.013),hull(0,0,.013)])
for(let i of [-.31,.31])box(boat,0xc88b6b,i,.135,0,.135,.06,.53)
// Lantern boat and the welcoming party
resident(boat,-.28,.164,0,snow,-.61,.61)
resident(world,4.44,.218,2.8,0xffc28e,-.37,.71)
resident(world,1.29,-.095,3.06,0x83eade,.88,.68)
for(const x of [3.96,5.43]){
 cone(land,wood,x,1.08,2.38,.048,1.94,.043,7)
 ball(land,snow,x,2.06,2.38,.092,.067,.092)
}
garland([3.96,1.99,2.38],[5.43,1.99,2.38],.24,5)
for(const [x,z,c,h] of [[5,2.74,0xb21f46,.31],[5.22,2.99,0x247476,.2]]){
 parcel(land,x,.214+h/2,z,h)
 box(land,c,x,.214+h/2,z,h,h,h)
 box(land,gold,x,.214+h/2,z,h+.006,h+.008,.051)
 box(land,gold,x,.214+h/2,z,.051,h+.012,h+.006)
 for(let k of [-1,1])ball(land,gold,x+.044*k,.25+h,z,.061,.038,.035).rotation.z=k*.49
}
function candle(g,x,y,z){
 cone(g,dark,x,y+.026,z,.119,.052,.137,6)
 cone(g,'#ffe89d',x,y+.149,z,.097,.21,.106,6)
 cone(g,wood,x,y+.29,z,.147,.086,.046,6)
 ball(g,gold,x,y+.348,z,.033)
 twinkle(g,'#ff962f',x,y+.158,z+.06,1.12,.96)
}
candle(boat,.31,.169,0)
light(boat,.27,.53,.1,1.25)
const lanterns=[]
for(const [x,z] of [[1.13,4.64],[1.52,5.1],[2.58,5.17],[3.06,2.93]]){
 let raft=group(world,x,0,z)
 cone(raft,0x784557,0,0,0,.155,.08,.206,8)
 candle(raft,0,.04,0)
 lanterns.push(raft)
}
function lookout(x,y,z){
 let g=group(land,x,y,z)
 cone(g,wood,0,.125,0,1.39,.25,1.39,8)
 for(let i=0;i<8;i++){
  const a=i*pi/4
  box(g,wood,1.13*cos(a),1.35,1.13*sin(a),.124,2.26,.124)
  if(i!==2)beam(g,wood,[1.13*cos(a),.86,1.13*sin(a)],[1.13*cos(a+pi/4),.86,1.13*sin(a+pi/4)],.073)
  ball(g,gold,1.22*cos(a),2.23,1.22*sin(a),.066)
 }
 cone(g,wood,0,3.02,0,1.74,1.28,.05,8)
 cone(g,snow,0,3.16,0,1.79,1.39,.07,8)
 ball(g,gold,0,3.92,0,.115)
 box(g,gold,0,1.69,0,.33,.55,.33)
 glow(g,'#ff9837',0,1.69,0,3,.92)
}
lookout(15.04,2.17,-8.72)
for(let i=0;i<7;i++){
 pine(-17.46+.53*sin(i),1.03,i<3?-.1-i*.64:1.19+i*.76,1.54+r()*1.14)
 pine(17.64+.42*sin(i),.58,i===2?-4.31:i===1?-3.02:-3.52+i*1.07,1.83+r()*1.62)
}
for(let [x,y,z,h] of [[-16.41,3.71,-6.59,2.76],[-14.22,3.71,-6.69,4.29],[-10.9,3.71,-4,2.32],[-10.28,1.03,6.23,2.42],[15.46,.59,4.32,4.11],[10.07,.59,2.59,2.14],[13.51,2.18,-10.34,3.32],[-9,1.32,-14.01,3.3],[7.53,1.14,-15.54,4.2],[2.93,1.14,-13.49,2.45],[-4.83,1.32,-12.96,3.34]])pine(x,y,z,h)
for(let i=0;i<9;i++){
 if(i>1&&i<7)continue
 let x=i*2.33-9.32,h=3.02+.83*cos(i*2.6),z=-17.96-.47*cos(i)
 cone(land,0x64588a,x,h*.5,z,2.68,h,.072,7)
 cone(land,0xc7c1f1,x,h*.822,z,1.16,h*.48,.012,7)
}
// Frosted twigs and pinpricks in the foreground
for(const [x,y,z] of [[-4.93,.16,6.96],[-3.41,.18,7.32],[-6.67,1.85,3.74],[-2.46,.27,1.06],[4.53,.38,1.53],[5.55,.21,6.69],[1.05,.31,9.6],[-14,1.03,4.23],[12.13,.58,3.56]]){
 for(let j=-2;j<=2;j++){
 let X=x+.135*j,Y=y+.19+r()*.29
 beam(land,0x68597e,[x,y,z],[X,Y,z+.047*j],.025)
 stone(land,j%2?'#fff1b9':0xdda8ff,X,Y,z+.047*j,.05,.112,.056).rotation.z=-j*.29
 }
 glow(land,'#ffc98d',x,y+.35,z+.08,.92,.51)
}
logs(land,-4.98,.2,6.1)
walk([[-4.8,.17,5.96],[-4,.17,6.67],[-2.1,.17,6.54],[-.78,.17,6.14]])
for(let j=0;j<78;j++){
 const X=-4.64+r()*4.49,Z=5.99+r()*1.68
 stone(land,'#fff5e5',X,.19,Z,.015,.019,.015)
}
// Banks, low fences, warm window light and loose snow along the outer paths.
function rail(x,y,z,n,angle){
 let q=group(land,x,y,z);q.rotation.y=angle
 for(let i=0;i<=n;i++){
  const x=i*.74
  box(q,wood,x,.36,0,.117,.76,.127)
  stone(q,snow,x,.747,0,.115,.069,.134)
  if(i<n){
   box(q,wood,x+.37,.426,0,.76,.094,.085)
   box(q,snow,x+.37,.487,0,.757,.05,.084)
  }
 }
}
const fineGold=railFinish(gold)
function fineBeam(parent,color,a,b,width){
 const m=beam(parent,renderer.isWebGLRenderer?fineGold:color,a,b,width)
 if(renderer.isWebGLRenderer)m.userData.railWidth=width
 return m
}
buildAreas({
  fineBeam,
  texturedStage:!!renderer.isWebGLRenderer,
  terrace, surface, twinkle, glow, hot, rail, land, snow, stone, ball, cone, pine, r, ledge, basin, fall, walk, lamp, garland, wood, resident, world, group, gold, dark, beam, box, parcel, snowman, pool, crystal, crystalLight, interactions
})
// Set back from the central paths, one playmate near each group.
resident(world,-19.6,1.05,4.12,snow,-2.29,.55,[.3,-.23,.44])
resident(world,26.93,.59,-2.75,0x72e5f5,-.67,.77,[-.22,.12,.18])
resident(world,2.55,.56,-21.48,snow,-1.25,.54,[-.34,.12,.42])
const playmates=createPlaymates(pets)
for(const {body} of pets)combinePet(body)
seed=landscapeSeed

// Pause, turn and traverse short unobstructed trails. All phases use scene time.
const swimming=pets.filter(p=>p.floating)
const smooth=u=>{u=Math.min(1,Math.max(0,u));return u*u*(3-2*u)}
function wander(t){
 for(const pet of pets){
  const {base,body,home,kind,legs,shade,head,eyesHere}=pet
  if(pet.floating){
   const i=swimming.indexOf(pet),u=t*.52+i*2
   base.position.x=home.x+[.144,.196,.16][i]*sin(u)
   base.position.z=home.z+[.13,.157,.129][i]*sin(1.61*u)
   base.rotation.y=pet.yaw+.38*cos(u)
   swimmers[i].set(base.position.x,base.position.z)
   continue
  }
  if(kind==='fox'){
   const phase=(t+Math.abs(home.x)*2.5)%29
   const sleep=smooth((t-pet.touched-2)/1.4)*smooth((phase-12)/2.1)*(1-smooth((phase-22)/1.36))
   pet.sleep=sleep
   head.position.y=.475-.148*sleep
   head.rotation.x+=.21*sleep
   head.rotation.y-=.44*sleep
   body.scale.y*=1-.13*sleep
   for(const eye of eyesHere)eye.scale.y*=1-.935*sleep
   const tail=pet.tail
   tail.rotation.y-=.24*sleep
   tail.rotation.x+=.125*sleep
  }
  if(!pet.route)continue
  const [dx,dz,delay]=pet.route,deer=kind==='deer'
  const move=deer?4.8:1.86,half=deer?11:8
  const phase=(t+delay)%(2*half),returning=phase>=half,u=phase%half
  const p=Math.min(1,Math.max(0,(u-1.45)/move))
  const heading=Math.atan2(dx,dz),yaw=heading+(returning?pi:0)
  const start=returning?heading:heading+pi
  const rest=pet.yaw+Math.round((yaw-pet.yaw)/(2*pi))*2*pi
  base.rotation.y=start+(yaw-start)*smooth((u-.16)/1.22)+(rest-yaw)*smooth((u-1.5-move)/1.27)
  // Return to the opposite heading before starting the next leg.
  base.rotation.y+=(yaw-rest)*smooth((u-half+1.17)/1.17)
  let along=p,lift=0
  if(deer){
   const step=p*8*pi
   for(const [leg,sign] of legs){
    leg.rotation.x=sign*.32*sin(step)*sin(pi*p)**.32
    leg.position.y=.485+.047*Math.max(0,sign*cos(step))*sin(pi*p)
   }
   head.position.y=1.076+.025*sin(2*step)*sin(pi*p)-.176*sin(pi*smooth((u-6.8)/3.7))**2
   head.rotation.x+=.55*sin(pi*smooth((u-6.8)/3.7))**2
  }else{
   const hop=p*3,local=hop%1,air=Math.min(1,local/.84)
   along=(Math.floor(hop)+smooth(air))/3
   lift=.202*4*air*(1-air)
   body.scale.y*=1-.096*sin(pi*Math.max(0,(local-.84)/.16))
   body.rotation.x=-.104*sin(2*pi*air)
  }
  if(returning)along=1-along
  base.position.set(home.x+dx*along,home.y+lift,home.z+dz*along)
  shade.position.set(base.position.x,home.y+.021,base.position.z)
  shade.material.opacity=.73-1.37*lift
 }
}
// Fine spray follows a short ballistic arc. Mist is confined to the landing.
const wisps=[],dust=[]
for(const [x,y,z,w,dir] of impacts){
 for(let j=0;j<2;j++){
  const m=glow(world,'#a4eaff',x,y,z,.6,.15)
  wisps.push({m,x,y,z,w,dir,j})
 }
 for(let i=0;i<11;i++)dust.push([x+w*.43*sin(i*4.43),y+.034,z,dir,i])
}
for(const m of auras)for(let i=0;i<5;i++)dust.push([m.position.x+.52*cos(i*2.4),m.position.y-.22,m.position.z+.32*sin(i*2.4),0,i])
const sparks=new T.BufferGeometry()
const coords=new Float32Array(dust.length*3)
sparks.setAttribute('position',new T.BufferAttribute(coords,3))
const motes=new T.Points(sparks,new T.PointsMaterial({color:0xd1efff,size:.051,transparent:true,opacity:.86,depthWrite:false,blending:T.AdditiveBlending}))
motes.frustumCulled=false
world.add(motes)
function particles(t){
 for(const {m,x,y,z,w,dir,j} of wisps){
  const u=(t*.641+j*.5+x+20)%1
  m.position.set(x+w*(j-.5)*.49+.07*sin(4*u+x),y+.066+.29*u,z+dir*u*.16)
  m.scale.set(.53+u*.57,.26+u*.48,1)
  m.material.opacity=.31*sin(pi*u)
 }
 dust.forEach(([x,y,z,dir,i],n)=>{
  const u=(t*(dir?1.66:.38)+n*.618)%1
  const h=dir?(.16+.134*sin(n*1.735))*4*u*(1-u):u*.94
  coords.set([x+(dir?.13*u*sin(n):.126*sin(t+i)),y+h,z+dir*(.09+.2*u)],n*3)
 })
 sparks.attributes.position.needsUpdate=true
}
const domeRadius=22.8,domeCenter=new T.Vector3(0,-6.5,-4)
const dome=new T.IcosahedronGeometry(domeRadius,8).scale(1.88,1,1.57)
const shellFade={value:1}
const highlights=group(world,...domeCenter.toArray())
const glass=mesh(world,dome,new T.ShaderMaterial({
 uniforms:{fade:shellFade},transparent:true,depthWrite:false,side:T.FrontSide,
 vertexShader:`varying vec3 p;varying vec3 n;varying float elevation;
 void main(){elevation=normal.y;p=(modelViewMatrix*vec4(position,1.)).xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*vec4(p,1.);}`,
 fragmentShader:`varying vec3 p;varying vec3 n;varying float elevation;uniform float fade;
 void main(){vec3 v=normalize(-p);vec3 face=normalize(cross(dFdx(p),dFdy(p)));
 float edge=pow(1.-clamp(dot(normalize(n),v),0.,1.),2.35);
 float shine=pow(1.-abs(dot(face,v)),3.);
 vec3 ray=refract(-v,normalize(n),.77);
 float sheen=pow(max(0.,1.-abs(ray.y-.21*sin(ray.x*7.)-.29)*6.),4.);
 vec3 hue=mix(vec3(.43,.25,.96),vec3(.89,.82,1.),shine);
 gl_FragColor=vec4(mix(hue,vec3(.42,1.,.96),sheen*.63),(.73*edge+.36*shine+.095*sheen)*smoothstep(.34,.89,elevation)*fade);}`
}),...domeCenter.toArray())
// Sparkling vertices along the crown of the shell.
for(let i=0;i<dome.attributes.position.count;i+=15){
 let q=new T.Vector3().fromBufferAttribute(dome.attributes.position,i)
 if(q.y>domeRadius*.8&&Math.abs(q.z-1.25)<1.58){
  stone(highlights,'#efeaff',q.x,q.y,q.z,.024,.039,.024)
  glow(highlights,'#ac89ff',q.x,q.y,q.z,.67,.44)
 }
}
// Match each paw trail to the length and heading of its walking route.
for(const {home,route,kind} of pets){
 if(!route)continue
 const [dx,dz]=route,steps=kind==='deer'?8:6
 const path=group(land,home.x,home.y+.012,home.z)
 path.rotation.y=Math.atan2(dx,dz)
 for(let i=1;i<steps;i++){
  const x=i%2?.104:-.104,z=i*Math.hypot(dx,dz)/steps
  stone(path,0xa599cd,x,0,z,.057,.012,.072)
  for(let k=-1;k<=1;k++)stone(path,0xada0d4,x+k*.041,.002,z+.083-.015*Math.abs(k),.019,.009,.026)
 }
}
for(const pet of pets){
 interactions.add({type:'friend',onTap:t=>{pet.touched=t},node:pet.base,local:new T.Vector3(0,pet.jelly?.32:pet.kind==='fox'?.42:.65,0),radius:pet.jelly?.52:.73})
 pet.where=new T.Vector3()
 pet.touched=-10
}
function greet(t){
 for(const p of pets)p.base.getWorldPosition(p.where)
 for(const p of pets){
  const {body,head,where,base}=p
  const u=Math.min(1,(t-p.touched)/.92),wave=sin(pi*u)**2
  if(!p.jelly)body.position.y=.22*wave
  else body.position.y+=.23*wave
  body.scale.y*=1+.16*sin(4*pi*u)*wave
  if(head){
   head.rotation.z+=.31*sin(3*pi*u)*wave
   head.rotation.x-=.23*wave
  }
  if(p.visit){p.look=0;if(!head)body.rotation.y=0;continue}
  if(p.sleep>.2)continue
  let closest=3.35**2,turn=0
  for(const q of pets){
   if(q===p||Math.abs(q.where.y-where.y)>1.4)continue
   const d=q.where.distanceToSquared(where)
   if(d>=closest)continue
   const yaw=Math.atan2(q.where.x-where.x,q.where.z-where.z)-base.rotation.y-(base.parent.rotation.y||0)
   const delta=Math.atan2(sin(yaw),cos(yaw))
   if(Math.abs(delta)>1.75)continue
   closest=d;turn=delta
  }
  const attention=(1-smooth((closest-5)/6.22))*Math.max(0,sin(t*.81))**2
  p.look=(p.look||0)*.89+.11*attention*Math.sin(turn)
  if(head)head.rotation.y+=.61*p.look
  else body.rotation.y=.45*p.look
 }
}
// Reuse a small pool even when several gifts are tapped in quick succession.
const bursts=Array.from({length:3},()=>{
 const root=group(world),halo=glow(root,'#ffe4a5',0,0,0,1,0)
 halo.material.depthTest=true
 const motes=Array.from({length:11},(_,i)=>{
  const child=group(root)
  const color=i%2?'#fff6cf':'#ffbd5a'
  stone(child,color,0,0,0,.024,.099,.024)
  stone(child,color,0,0,0,.076,.021,.021)
  return child
 })
 root.visible=false
 return {root,halo,motes}
})
let nextBurst=0
function effects(t){
 for(const {root,halo,motes,start,type} of bursts){
  if(!root.visible)continue
  const u=(t-start)/1.24
  if(u>=1){root.visible=false;continue}
  const gem=type==='gem',friend=type==='friend',reach=friend?.56:gem?1.35:.91
  const spread=reach*(1-(1-u)**3)
  halo.scale.setScalar((gem?4:1.8)*(.18+u))
  halo.material.opacity=(gem?1:.61)*sin(pi*Math.sqrt(u))
  motes.forEach((m,i)=>{
   const a=i*2.4,r=spread*(.71+.26*cos(i*7))
   m.position.set(r*cos(a),gem?.14+sin(a)*spread:((friend?.72:1.46)+.4*sin(i*4))*u-.64*u*u+.23,r*sin(a)*(gem?.3:1))
   m.scale.setScalar(sin(pi*u)**.65*(friend?.54:1))
   m.quaternion.copy(cam.quaternion);m.rotateZ(.28*sin(i+5*u))
  })
 }
}
function tap(x,y){
 const hit=interactions.tap(x,y,$('scene').getBoundingClientRect(),lastTime)
 if(!hit)return
 const fx=bursts[nextBurst++%bursts.length]
 fx.root.position.copy(hit.center)
 fx.root.visible=true
 fx.start=lastTime
 fx.type=hit.target.type
 fx.halo.material.color.set(fx.type==='gem'?0x83ecff:0xffc079)
}

// Batch static geometry by material
land.updateMatrixWorld(true)
// Bake nearby coloured spill into a half-unit lattice rather than adding dozens of point lights.
const grid=new Uint8Array(144*40*136*4)
// Store short-range contact shadows in the spare light volume channel.
function groundShade(x,y,z,r){
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(let k=-1;k<=1;k++){
  const X=Math.round(72+2*x)+i,Y=Math.round(10+2*y)+k,Z=Math.round(68+2*z)+j
  if(X<0||X>=144||Z<0||Z>=136||Y<0||Y>=40)continue
  const d=((X-72)/2-x)**2+((Z-68)/2-z)**2+2*((Y-10)/2-y)**2
  const idx=4*(X+144*(Y+40*Z))+3
  grid[idx]=Math.max(grid[idx],107*Math.max(0,1-d/(r*r))**2)
 }
}
for(const [x,y,z,h] of treeBases)groundShade(x,y,z,Math.min(1.37,h*.34))
for(const [x,y,z,a,size] of foundations){
 for(let j=-3;j<=3;j++)for(let side of [-1,1]){
  const dx=j*.44*size,dz=side*size
  groundShade(x+dx*cos(a)+dz*sin(a),y,z-dx*sin(a)+dz*cos(a),.81)
 }
 for(const k of [-1,1])for(let j=0;j<5;j++){
  const dx=k*.826*size,dz=(1.34+j*.32)*size
  spill.push([x+dx*cos(a)+dz*sin(a),y+.085,z-dx*sin(a)+dz*cos(a),(.81+.065*j)*size,new T.Color(0xff9c53),.21-.032*j])
 }
}
function bakeGlow([x,y,z,radius,color,power]){
 const u=72+2*x,v=10+2*y,w=68+2*z,r=radius*2
 for(let k=Math.max(0,Math.floor(w-r));k<=Math.min(w+r,135);k++)
 for(let j=Math.max(0,Math.floor(v-r));j<=Math.min(v+r,39);j++)
 for(let i=Math.max(0,Math.floor(u-r));i<=Math.min(u+r,143);i++){
  const f=Math.max(0,1-((i-u)**2+(j-v)**2+(k-w)**2)/(r*r))**3*power*255
  const n=4*(i+144*(j+40*k))
  grid[n]=Math.min(255,grid[n]+f*color.r)
  grid[n+1]=Math.min(255,grid[n+1]+f*color.g)
  grid[n+2]=Math.min(255,grid[n+2]+f*color.b)
 }
}
for(const [x,y,z] of [[-.54,3.44,-4.19],[.91,2.31,-4.16],[-.79,.51,-2.8],[.62,.49,-2.12],[0,.12,2.14],[-8.52,.5,-2.22],[-1.51,.65,-12.86]]){
 spill.push([x,y,z,2.18,new T.Color(0x37beff),.37])
 glow(world,'#59cfff',x,y+.05,z,1.24,.34)
}
spill.push([-2.45,.66,5.5,2.8,new T.Color(0xff743c),.65])
land.traverse(m=>{
 if(!m.isSprite||m.material.color.r<.9||m.material.color.b>.42||m.scale.x<1.35)return
 const v=m.getWorldPosition(new T.Vector3())
 spill.push([v.x,v.y,v.z,1.52,m.material.color,.29])
})
spill.forEach(bakeGlow)
const bounce=new T.Data3DTexture(grid,144,40,136)
bounce.format=T.RGBAFormat;bounce.minFilter=bounce.magFilter=T.LinearFilter;bounce.needsUpdate=true
function winterSurface(mat){
 if(mat.isMeshBasicMaterial)return mat
 const c=mat.color.getHex()
 const kind=[snow,0xb3bbec,0xc7c6ff,0xc7c1f1].includes(c)?'snow':
 [wood,0x86444c,0x894c4a,0x624356,0x834347,0x744764,0x8d5048,0x654550,0x643240,0x793f39].includes(c)?'timber':
 [0x514083,0x51417b,0x41396a,0x625489,0x322858,0x443764,0x494065,0x484676,0x535894,0x60558a,0x423d73,0x64588a,0x635794,0x34285c].includes(c)?'stone':null
 if(!kind)return mat
 const winter=mat.clone()
 winter.userData.winter=kind
 winter.roughness=kind==='snow'?.71:.88
 winter.customProgramCacheKey=()=>kind
 winter.onBeforeCompile=s=>{
  s.uniforms.bounceMap={value:bounce}
  s.vertexShader='varying vec3 vLand;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvLand=position;')
  s.fragmentShader='uniform highp sampler3D bounceMap; varying vec3 vLand;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec4 indirectTint=texture(bounceMap,(vLand*2.+vec3(72.5,10.5,68.5))/vec3(144.,40.,136.));
   vec3 lightSpill=indirectTint.rgb;
   outgoingLight*=1.-indirectTint.a;
   vec3 nW=transformDirectionByInverseViewMatrix(normal,viewMatrix);
   float wave=sin(3.*vLand.x+2.*vLand.z+.7*sin(vLand.z*4.));
   ${kind==='snow'?`
    float frost=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
    float fleck=fract(52.982*fract(dot(floor(vLand*21.),vec3(.06711,.00583,.753))));
    float grain=smoothstep(.987,1.,fleck)*(1.-smoothstep(.4,1.4,length(fwidth(vLand))*21.));
    outgoingLight*=vec3(.98,.96,1.06)+.025*wave;
    outgoingLight+=vec3(.12,.11,.2)*frost+vec3(.56,.73,.95)*grain+lightSpill*.94;
   `:kind==='timber'?`
    float line=dot(vLand.xz,vec2(1.7,1.3));
    float band=vLand.y*66.+1.45*wave+sin(line*4.+vLand.y*8.);
    float fade=1.-smoothstep(.5,3.,fwidth(band));
    outgoingLight*=1.+fade*(.09*sin(band)+.034*cos(band*2.6));
    outgoingLight+=lightSpill*vec3(.69,.46,.38);
   `:`
    float face=sin(dot(nW,vec3(6.4,3.3,5.7)));
    outgoingLight*=vec3(1.+.14*face,.99+.067*wave,1.07-.09*face);
    outgoingLight+=lightSpill*.62+vec3(.011,.009,.033)*max(0.,nW.y);
   `}
   #include <opaque_fragment>`)
 }
 return winter
}

// Flatten nearby static scenery to a single unlit draw for the smaller pools.
const reflected=[],tints=[]
const localPools=mirrors.slice(1).map(plane=>({plane,indices:[]}))
function reflectStatic(g,mat){
 const p=g.attributes.position,c=mat.color
 for(let i=0;i<p.count;i+=3){
  if(Math.max(p.getY(i),p.getY(i+1),p.getY(i+2))<.36)continue
  const x=(p.getX(i)+p.getX(i+1)+p.getX(i+2))/3,z=(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2))/3
  const base=reflected.length/3,top=Math.max(p.getY(i),p.getY(i+1),p.getY(i+2))
  let nearby=false
  for(const {plane,indices} of localPools){
   const pos=plane.position
   if(top<=pos.y|| (pos.x-x)**2+(pos.z-z)**2>25)continue
   indices.push(base,base+1,base+2)
   nearby=true
  }
  if(!nearby)continue
  for(let j=i;j<i+3;j++){
   reflected.push(p.getX(j),p.getY(j),p.getZ(j))
   const light=mat.isMeshBasicMaterial?1.65:.66+.42*g.attributes.normal.getY(j)
   tints.push(c.r*light,c.g*light,c.b*light)
  }
 }
}
const sight=sightlines()
let batches=new Map,remove=[]
land.traverse(m=>{if(!m.isMesh)return
let g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()
if(!m.material.map)g.deleteAttribute('uv')
if(m.userData.railWidth)railSection(g,m.matrixWorld,m.userData.railWidth)
g.applyMatrix4(m.matrixWorld)
if(renderer.isWebGLRenderer)reflectStatic(g,m.material)
if(!batches.has(m.material))batches.set(m.material,[])
if(!m.material.transparent){g.computeBoundingBox();sight.add(g.boundingBox)}
batches.get(m.material).push(g);remove.push(m)})
remove.forEach(m=>m.removeFromParent());for(let [mat,arr] of batches){
 const surfaceMat=winterSurface(mat)
 for(const chunk of districts(arr,renderer.isWebGLRenderer?11:7)){
  const m=new T.Mesh(mergeGeometries(chunk),surfaceMat)
  m.userData.fixed=true
  m.matrixAutoUpdate=false
  m.castShadow=m.receiveShadow=!mat.isMeshBasicMaterial
  world.add(m)
 }
}
batches.clear();remove=[]
// Batching left thousands of empty transform nodes in the scene graph.
// Retain live lights, sprites and their ancestors.
function prune(node){
 for(let i=node.children.length-1;i>=0;i--){
  const child=node.children[i]
  if(!child.isGroup)continue
  prune(child)
  if(!child.children.length)node.remove(child)
 }
}
const updateLamps=renderer.isWebGLRenderer?festiveBatch(land,festiveLights,texture,glintMap):null
prune(land)
if(reflected.length){
 const vertices=new T.Float32BufferAttribute(reflected,3),colors=new T.Float32BufferAttribute(tints,3)
 const reflectedMat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 for(const {plane,indices} of localPools){
  const scenery=new T.BufferGeometry(),local=new T.Scene()
  scenery.setAttribute('position',vertices)
  scenery.setAttribute('color',colors)
  scenery.setIndex(indices)
  indices.length=0
  local.add(new T.Mesh(scenery,reflectedMat))
  reflectionScenes.set(plane,local)
 }
 reflected.length=tints.length=0
}
let pos=new Float32Array(11250).map((_,i)=>i%3===1?r()*34-17:i%3===2?r()*60-34:r()*68-34),geo=new T.BufferGeometry;geo.setAttribute('position',new T.BufferAttribute(pos,3))
// Stable size and fall speed per flake, shared by both renderers.
const diameters=new Float32Array(pos.length/3),drift=new Float32Array(diameters.length),origin=pos.slice()
for(let i=0;i<diameters.length;i++){
 const q=((i*937)%diameters.length)/diameters.length,variation=(i*1.618034)%1
 diameters[i]=q<.46?1.05+.69*variation:q<.8?1.9+1.01*variation:q<.96?3.18+1.24*variation:4.95+1.26*variation
 drift[i]=.37+diameters[i]*.142+.27*((i*.31997)%1)
}
geo.setAttribute('diameter',new T.BufferAttribute(diameters,1))
function snowfall(t,overview){
 // At village scale a single bright flake can cover an entire railing.
 // Fade continuous coverage instead of switching off particles at a threshold.
 snowWide.value=overview
 const n=Math.round(diameters.length*season.snow)
 geo.setDrawRange(0,n)
 flakes.position.x=.48*sin(t*.35)
 if(renderer.isWebGLRenderer){
  snowClock.set(t,fallTime,season.wind)
  return
 }
 for(let i=0;i<n;i++){
  const j=i*3,phase=i*2.39996
  pos[j]=origin[j]+season.wind*(1.1+.18*diameters[i]+.56*sin(.84*t+phase))+.24*sin(.91*t+phase)+.072*diameters[i]*sin(.41*t+phase)
  pos[j+1]=17-((17-origin[j+1]+fallTime*drift[i])%34)
 }
 geo.attributes.position.needsUpdate=true
}
// Pixel-sized snow with a narrow antialiased edge. Keep the near field clear.
const snowWide={value:0},snowDpr={value:1},snowClock=new T.Vector3()
geo.setAttribute('drift',new T.BufferAttribute(drift,1))
const flakes=new T.Points(geo,new T.ShaderMaterial({
 uniforms:{wide:snowWide,dpr:snowDpr,snowClock:{value:snowClock}},transparent:true,depthWrite:false,
 vertexShader:`uniform vec3 snowClock;uniform float dpr,wide;attribute float diameter,drift;varying float alpha;varying float cut;
 void main(){
  float phase=float(gl_VertexID)*2.39996,t=snowClock.x;
  vec3 point=position;
  point.x+=snowClock.z*(1.1+.18*diameter+.56*sin(.84*t+phase))+.24*sin(.91*t+phase)+.072*diameter*sin(.41*t+phase);
  point.y=17.-mod(17.-point.y+snowClock.y*drift,34.);
  vec4 p=modelViewMatrix*vec4(point,1.);
  float d=-p.z;
  float size=dpr*diameter*clamp(25./max(d,1.),.66,1.14)*(1.-.19*wide);
  gl_PointSize=max(1.,size);
  cut=smoothstep(2.5,5.8,diameter);
  alpha=(.66+.15*cut)*smoothstep(13.,21.,d)*(1.-.51*wide)*min(1.,size*size);
  gl_Position=projectionMatrix*p;
 }`,
 fragmentShader:`varying float alpha;varying float cut;
 void main(){
  vec2 q=abs(gl_PointCoord-.5);
  float dist=mix(length(q),q.x+q.y*.86,cut);
  if(dist>.5||alpha<.01)discard;
  gl_FragColor=vec4(.94,.95,1.,alpha*(1.-smoothstep(.32,.5,dist)));
 }`
}))
world.add(flakes)
// Infinite sky. Use the camera's rotation and lens, never its translation.
// A distant violet world, painted once from a sphere's surface normals.
function distantPlanet(){
 const disk=document.createElement('canvas')
 disk.width=disk.height=640
 const g=disk.getContext('2d'),image=g.createImageData(640,640)
 let state=65129
 const field=Float32Array.from({length:65536},()=> (state=state*16807%2147483647)/2147483647)
 function noise(x,y){
  const i=Math.floor(x),j=Math.floor(y),u=smooth(x-i),v=smooth(y-j)
  const a=(i+256*j)&65535,b=(a+256)&65535
  return (field[a]*(1-u)+field[(a+1)&65535]*u)*(1-v)+(field[b]*(1-u)+field[(b+1)&65535]*u)*v
 }
 for(let j=0,k=0;j<640;j++)for(let i=0;i<640;i++,k+=4){
  const x=(i-319.5)/236,y=(j-319.5)/236,d=Math.hypot(x,y),p=image.data
  if(d>1){
   p[k]=160;p[k+1]=100;p[k+2]=255;p[k+3]=96*Math.exp(-15*(d-1))
   continue
  }
  const z=Math.sqrt(1-d*d),u=x*3.8+z*1.5,v=y*4.2-.76*x
  const h=.47*noise(u,v)+.28*noise(u*2.8,v*2.8)+.16*noise(u*7,v*7)+.09*noise(u*23,v*23)
  const cloud=smooth((h-.532)*6.5),light=Math.max(0,-.52*x-.83*y+.13*z)
  const edge=(1-z)**3,rim=edge*(.42+.85*light),glint=light**2
  const land=cloud*(.21+.79*light)
  p[k]=34+64*glint+116*land+147*rim
  p[k+1]=23+41*glint+73*land+135*rim
  p[k+2]=81+81*glint+88*land+138*rim
  p[k+3]=251
 }
 g.putImageData(image,0,0)
 return disk
}
function makeSky(){
 const violetPlanet=distantPlanet()
 const canvas=$('sky'),paint=canvas.getContext('2d',{alpha:false})
 const mist=document.createElement('canvas'),brush=mist.getContext('2d')
 const orbs=document.createElement('canvas')
 orbs.width=orbs.height=768
 const ctx=orbs.getContext('2d')
 ctx.translate(384,384);ctx.scale(2,2);ctx.rotate(-.34);ctx.strokeStyle='#c3aaff';ctx.lineWidth=5;ctx.shadowBlur=32;ctx.shadowColor='#915aff'
function ring(a){ctx.beginPath();ctx.ellipse(0,0,138,21,0,a,a+pi);ctx.stroke()}ring(pi)
let l=ctx.createRadialGradient(29,38,8,0,0,84);l.addColorStop(0,'#181041');l.addColorStop(.85,'#574395');l.addColorStop(1,'#caabff');ctx.fillStyle=l;ctx.beginPath();ctx.arc(0,0,84,0,7);ctx.fill();ctx.save();ctx.clip();ctx.shadowBlur=0
for(let j=0;j<120;j++){ctx.fillStyle=j%2?'#8277ff19':'#ffc6ff12';ctx.beginPath();ctx.arc(r()*166-83,r()*166-83,1+r()*8,0,7);ctx.fill()}
ctx.restore();ring(0)
 const stars=[]
 for(let i=0;i<22200;i++){
  const lon=r()*2*pi,y=r()*2-1,h=Math.sqrt(1-y*y)
  stars.push([h*sin(lon),y,-h*cos(lon),r()**6*1.23+.31,.18+.82*r()])
 }
 // Periodic colour and altitude profiles keep the aurora seamless at north.
 const ribbon=Array.from({length:4096},(_,i)=>{
  let u=i*pi/2048
  return [.009-.032*sin(13*u)-.012*sin(31*u),.74+.15*cos(73*u)+.08*sin(183*u)]
 })
 const bands=[[0,13,9,49],[.32,31,20,78],[.53,80,45,148],[.83,139,111,200],[1,151,131,209]]
 const palette=Array.from({length:1025},(_,i)=>{
  const t=i/1024,j=Math.max(1,bands.findIndex(q=>q[0]>=t)),l=bands[j-1],h=bands[j]
  return [1,2,3].map(c=>l[c]+(h[c]-l[c])*(t-l[0])/(h[0]-l[0]))
 })
 let prevA,prevB,prevF,pixels,prevT=-1
 return (a,b,fov,t)=>{
  const scale=Math.min(snowDpr.value,2048/Math.max(innerWidth,innerHeight))
  const w=Math.round(innerWidth*scale),h=Math.round(innerHeight*scale)
  const same=prevA===a&&prevB===b&&prevF===fov&&canvas.width===w&&canvas.height===h
  if(canvas.width!==w||canvas.height!==h||!pixels){
   canvas.width=w;canvas.height=h
   mist.width=Math.ceil(w/5);mist.height=Math.ceil(h/5)
   pixels=brush.createImageData(mist.width,mist.height)
  }else if(same?(t-prevT<.19||b-fov*pi/360>.13):t-prevT<.032)return
  prevT=t
  prevA=a;prevB=b;prevF=fov
  const f=h/(2*Math.tan(fov*pi/360)),sa=sin(a),ca=cos(a),sb=sin(b),cb=cos(b)
  const W=mist.width,H=mist.height,px=pixels.data
  const {dusk,dawn,night}=season
  const red=92*dusk+18*dawn-31*night,teal=28*dusk+52*dawn-22*night,blue=30*dawn-12*dusk-14*night
  for(let j=0,i=0;j<H;j++){
   const dy=(.5-(j+.5)/H)*h/f,up=dy*cb-sb,forward=cb+dy*sb
   for(let col=0;col<W;col++){
    const dx=((col+.5)/W-.5)*w/f,y=up/Math.sqrt(1+dy*dy+dx*dx)
    const base=palette[Math.max(0,Math.min(1024,Math.round((.17-y)*1190)))]
    let violet=0,green=0
    if(y>-.11&&y<.29){
     const index=Math.floor((Math.atan2(dx,forward)-a)*2048/pi)
     const [alt,amp]=ribbon[(index+Math.floor(t*7))&4095]
     const [back,bright]=ribbon[(index+569-Math.floor(t*4))&4095]
     const d=y-alt-.008*sin(t*.37+index*(6*pi/4096))
     const fold=y-.043-back*.83-.063*season.curtain
     violet=.67*bright*Math.exp(-fold*fold*918)
     violet+=.81*amp*Math.exp(-((d-.041)**2)*440)
     green=amp*Math.exp(-d*d*2350)+.31*bright*Math.exp(-fold*fold*1720)
    }
    green*=.48+1.53*season.curtain
    violet*=.64+.84*season.curtain
    const horizon=Math.max(0,1-Math.abs(y+.08)*2.05)
    px[i++]=base[0]+54*violet+5*green+red*horizon
    px[i++]=base[1]+43*violet+94*green+teal*horizon
    px[i++]=base[2]+108*violet+88*green+blue*horizon
    px[i++]=255
   }
  }
  brush.putImageData(pixels,0,0);paint.drawImage(mist,0,0,w,h)
  paint.fillStyle='#fffaff'
  function project(x,y,z,size,alpha){
   const ahead=-x*sa-z*ca,depth=ahead*cb-y*sb
   if(depth<=.01)return
   const X=w/2+f*(x*ca-z*sa)/depth,Y=h/2-f*(y*cb+ahead*sb)/depth
   if(size<0){
    const l=.079*f/depth*320/236
    paint.drawImage(violetPlanet,X-l,Y-l,2*l,2*l);return
   }
   if(!size){
    const radius=.026*f/depth,l=radius*384/168
    paint.drawImage(orbs,X-l,Y-l,l*2,l*2);return
   }
   if(X< -6||Y< -6||X>w+6||Y>h+6)return
   const s=size*scale
   paint.globalAlpha=alpha
   paint.fillRect(X-s*.5,Y-s*.5,s,s)
   if(size>1.39){paint.globalAlpha=alpha*.66;paint.fillRect(X-.4,Y-2*s,.8,4*s);paint.fillRect(X-2*s,Y-.4,4*s,.8)}
  }
  for(let i=0;i<stars.length;i++){const s=stars[i];project(s[0],s[1],s[2],s[3],s[4])}
  paint.globalAlpha=1
  // Keep the pair clear of the mill when there is extra horizontal sky.
  const offset=Math.min(.105, Math.max(0,(w/h-1)*.25))
  const farLon=.166+offset, nearLon=.244+offset
  project(sin(farLon),.055,-cos(farLon),-1,1)
  project(sin(nearLon),.002,-cos(nearLon),0,1)
 }
}
// A separate transparent pass lets a meteor move without repainting the star field.
const night=document.createElement('canvas'),trail=night.getContext('2d')
$('sky').after(night);night.style.pointerEvents='none'
const drawFireworks=fireworks(trail)
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)')
let streak=null,cycle=-1
function shootingStar(t,a,b,fov){
 const seq=Math.floor((t+12)/18),u=(t+12)%18/1.58
 if(seq!==cycle){
  cycle=seq
  streak={lon:-a,angle:b,span:Math.tan(fov*pi/360),dir:seq%2?1:-1}
 }
 if(u>=1&&!streak)return
 const w=innerWidth,h=innerHeight
 if(night.width!==w||night.height!==h){night.width=w;night.height=h}
 trail.clearRect(0,0,w,h)
 if(u>=1){streak=null;return}
 const {lon,angle,span,dir}=streak
 const f=h/(2*Math.tan(fov*pi/360))
 function point(v){
  const az=lon+a+dir*span*(v-.5)*.94,el=Math.atan(span*(.938-.29*v))-angle
  const d=cos(el)*cos(az)*cos(b)-sin(el)*sin(b)
  if(d<.2)return null
  return [w*.5+f*sin(az)*cos(el)/d,h*.5-f*(sin(el)*cos(b)+cos(el)*cos(az)*sin(b))/d]
 }
 const head=point(u),tail=point(u-.33)
 if(!head||!tail)return
 const ink=trail.createLinearGradient(...tail,...head)
 ink.addColorStop(0,'#ab71ff00');ink.addColorStop(.74,'#c69cffae');ink.addColorStop(1,'#fffaff')
 trail.globalAlpha=sin(pi*u)**.64
 trail.strokeStyle=ink;trail.lineWidth=1.7;trail.shadowBlur=9;trail.shadowColor='#c283ff'
 trail.beginPath();trail.moveTo(...tail);trail.lineTo(...head);trail.stroke()
 trail.fillStyle='#fff';trail.beginPath();trail.arc(...head,2.24,0,2*pi);trail.fill()
}
// The sleigh follows a fixed arc in the sky, so looking away lets it leave the frame.
let flight
function sleighPass(t,a,b,fov){
 const u=((t+227)%240)/10
 if(u>=1){
  if(flight){trail.clearRect(0,0,innerWidth,innerHeight);flight=null}
  return
 }
 const w=innerWidth,h=innerHeight,f=h/(2*Math.tan(fov*pi/360))
 if(!flight)flight={a,span:Math.atan((w*.5+150)/f),alt:Math.atan(h*.391/f)-b}
 if(night.width!==w||night.height!==h){night.width=w;night.height=h}
 trail.clearRect(0,0,w,h)
 const az=a-flight.a+(2*u-1)*flight.span,alt=flight.alt+.023*sin(pi*u)
 const depth=cos(alt)*cos(az)*cos(b)-sin(alt)*sin(b)
 if(depth<.15)return
 const x=w*.5+f*sin(az)*cos(alt)/depth,y=h*.5-f*(sin(alt)*cos(b)+cos(alt)*cos(az)*sin(b))/depth
 const s=Math.min(1.15,Math.max(.52,w/1250))
 trail.save();trail.translate(x,y);trail.scale(s,s);trail.rotate(-.08*cos(pi*u))
 trail.globalAlpha=smooth(u*9)*smooth((1-u)*9)
 const ink='#271338',red='#cf2947',cream='#fff4da',brass='#ffd079'
 function dot(c,x,y,r,h=r){
  trail.fillStyle=c;trail.beginPath();trail.ellipse(x,y,r,h,0,0,2*pi);trail.fill()
 }
 function path(c,width,...pts){
  trail.beginPath();trail.moveTo(pts[0],pts[1])
  for(let i=2;i<pts.length;i+=2)trail.lineTo(pts[i],pts[i+1])
  if(width){trail.strokeStyle=c;trail.lineWidth=width;trail.stroke()}
  else{trail.fillStyle=c;trail.fill()}
 }
 trail.lineCap='round';trail.shadowBlur=5;trail.shadowColor='#ffbe7b'
 for(let i=0;i<35;i++){
  const q=(i*.618+t*.64)%1
  dot(i%2?cream:brass,-55-q*124,9+q*(16+11*sin(i*12+t*3)),1.8*(1-q))
 }
 trail.shadowBlur=0
 path(brass,1,-26,-3,5,5,28,0,57,-3)
 dot('#75335c',-50,-4,10,12);dot(red,-31,-4,9,11)
 dot(cream,-29,-15,7);dot('#ffbc8f',-25,-15,4);dot(cream,-25,-10,5)
 path(red,0,-38,-18,-34,-26,-45,-22,-35,-29,-22,-19)
 path(cream,2.6,-37,-18,-22,-18);dot(cream,-45,-22,2.6)
 path(red,5,-31,-6,-21,-3);dot(ink,-20,-3,3)
 path('#881538',0,-63,-9,-50,0,-18,0,-10,-5,-17,10,-53,10)
 path(brass,2,-63,-9,-50,0,-18,0,-10,-5)
 path(brass,1.8,-59,14,-16,14,-10,10,-11,8)
 for(const x of [-49,-23])path(brass,2,x,9,x,14)
 for(let j=0;j<2;j++){
  trail.save();trail.translate(13+j*37,-2-j*4+2*sin(t*5+j))
  dot(ink,0,0,11,5);path(ink,5,6,0,11,-10);dot(ink,13,-10,5,3)
  path(ink,2,12,-11,8,-17,8,-22);path(ink,1.6,9,-16,4,-18,2,-22)
  path(ink,1.6,8,-18,12,-21);path(brass,1.6,6,-7,11,-5)
  for(const k of [-1,1]){
   const step=sin(6*t+j)*k*4
   path(ink,2,k*6,2,k*9+step,7,k*15+step,9-step*.6)
  }
  if(j){trail.shadowBlur=7;trail.shadowColor='#ff5533';dot('#ff7354',18,-10,2)}
  trail.restore()
 }
 trail.restore()
}

const sky=makeSky(),lighting=winterLighting(world)
let winterTime=location.hash==="#duo"?0:Math.random()*240,season=weather(winterTime),fallTime=0
// Gentle fill light for the small face in the blue night palette.
const actorMat=coatMat.clone()
actorMat.userData.actor=true
actorMat.flatShading=false
actorMat.onBeforeCompile=shader=>{
 coatMat.onBeforeCompile(shader)
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight+=.40*diffuseColor.rgb;\n#include <opaque_fragment>')
}
actorMat.customProgramCacheKey=()=> 'actor'
const texturedActorMat=actorMat.clone()
texturedActorMat.map=detailAtlas
texturedActorMat.onBeforeCompile=actorMat.onBeforeCompile
texturedActorMat.customProgramCacheKey=()=> 'actor-thread'
const duo=location.hash==='#duo'?rehearsal():null
if(duo){
  $('pairLink').href='./'
  $('pairLink').textContent='기본 마을로 돌아가기 ↗'
}
const residents=placeResidents({world,group,mesh,box,cone,combinePet,pool,actorMat,texturedActorMat,coatMat},duo?.actors??placements,interactions,duo?.registry,
  duo?undefined:{random:Math.random,climate:villageWeather(season)})
// Resolve deep links against the live position before the camera takes a snapshot.
if(!duo)residents.update(0,false,true,null,villageWeather(season))
const winterModels=holidayModels({world,group,box,ball,cone,beam,glow,combinePet,glintMap})
const visitProps=createVisitProps({world,group,ball,box,combinePet})
const photo=photoBooth($)
const spotlight=showLights({world,ball})
const encoreEffects=createEncoreEffects({world,ball,box})
const activityEffects=createActivityEffects({world,group,box,ball,pool,combinePet})
const statusLabel=$('activityLabel'),updateJournal=journal($,residents)
const speech=$('speech'),speakerPoint=new T.Vector3()
let caption='',bubbleWidth=0,bubbleHeight=0,viewportWidth=0
function showSpeech(id){
  if(!$('journal').hidden||!$('planner').hidden){speech.hidden=true;return}
  const who=residents.speaker(id)
  if(!who){speech.hidden=true;return}
  cam.updateMatrixWorld()
  speakerPoint.fromArray(who.position)
  speakerPoint.y+=who.height+.12
  speakerPoint.project(cam)
  const {x,y,z}=speakerPoint
  speech.hidden=Math.abs(x)>1.03||Math.abs(y)>1.2||Math.abs(z)>1
  if(speech.hidden)return
  if(caption!==who.name+who.line||viewportWidth!==innerWidth){
    caption=who.name+who.line
    viewportWidth=innerWidth
    speech.firstElementChild.textContent=who.name
    speech.lastElementChild.textContent=who.line
    bubbleWidth=speech.offsetWidth
    bubbleHeight=speech.offsetHeight
  }
  const left=Math.max(8,Math.min(innerWidth-bubbleWidth-8,(x+1)*innerWidth/2-bubbleWidth/2))
  const top=Math.max((showtime.hidden&&$('snapshot').hidden)||innerHeight<=460&&innerWidth/innerHeight>=1.55?60:123,Math.min(innerHeight-128-bubbleHeight,(1-y)*innerHeight/2-bubbleHeight))
  speech.style.transform='translate('+Math.round(left)+'px,'+Math.round(top)+'px)'
}
const navigation=createCamera({$,cam,tap,treeBases,landmarks:duo?[...landmarks.filter(v=>!v.lineup),duo.view]:landmarks,residents:residents.views,bounds})
const observe=observer($,navigation,residents,sight.score)
if(duo)$('observe').hidden=true
const showtime=$('showtime')
showtime.onclick=()=>navigation.focus('stage')
const updateWalkMap=createWalkMap($,cam,navigation,residents)
const budget=frameBudget()
let renderScale=1
onresize=()=>{snowDpr.value=drawingRatio(innerWidth,innerHeight,devicePixelRatio,renderScale);renderer.setPixelRatio(snowDpr.value);renderer.setSize(innerWidth,innerHeight,false)};onresize()
let greetOnOpen=true,lastTime=0,lastFrame
// Suspend village time while the tab is hidden, including the pose clocks.
document.addEventListener('visibilitychange',()=>{lastFrame=undefined})
renderer.setAnimationLoop(ms=>{
if(document.hidden)return
const dt=lastFrame==null?0:Math.max(0,(ms-lastFrame)*.001)
lastFrame=ms
const t=lastTime+Math.min(1,dt),ease=1-Math.exp(-Math.min(.095,dt)*6.5)
if(renderer.isWebGLRenderer){
 const scale=budget(dt)
 if(scale!==renderScale){renderScale=scale;onresize()}
}
const winterDt=Math.max(0,Math.min(.5,t-lastTime))
winterTime+=winterDt
season=weather(winterTime)
const fete=holidayAt(winterTime)
if(fete?.kind==='flurry')season.snow+=(1-season.snow)*fete.w
if(fete?.kind==='lights')season.lights=Math.max(season.lights,fete.w)
season.curtain=fete?.kind==='aurora'?fete.w:0
fallTime+=winterDt*(.69+.5*season.snow)
lastTime=t
if(greetOnOpen){residents.greet(navigation.initialId,t);greetOnOpen=false}
const climate=villageWeather(season)
if(fete){climate.event=fete;climate.label=climate.period+' · '+fete.label}
if($('climate').textContent!==climate.label)$('climate').textContent=climate.label
residents.update(t,navigation.lineup,true,playmates,climate)
observe(t)
const event=residents.event
spotlight(navigation.lineup?null:event?.solo)
encoreEffects(navigation.lineup?null:event)
showtime.hidden=!event||!!navigation.lineup||navigation.current==='stage'||!$('planner').hidden||!$('journal').hidden
if(!showtime.hidden){
  const text='✦ '+(event.extra?.label??event.solo?.title??event.title)+(event.age?' 관람하기 ›':' · '+event.count+'/'+event.cast.length+' 모임 ›')
  if(showtime.textContent!==text)showtime.textContent=text
}
if(duo){
  const [a,b]=residents.views.map(view=>view.camera)
  for(let i=0;i<3;i++)duo.view.camera[i]=(a[i]+b[i])/2
  const gap=Math.hypot(a[0]-b[0],a[2]-b[2])
  duo.view.camera[3]=1.61*Math.max(0,1-Math.abs(duo.view.camera[0])/3)
  duo.view.camera[5]=Math.min(3.34,12/(gap+1.6))
  duo.view.camera[4]=Math.min(.94,.25+gap*.05+.37*Math.min(1,Math.abs(duo.view.camera[0])/2))
}
const label=navigation.current==='duo'?residents.label('ddddragon'):residents.label(navigation.current)
if(statusLabel.textContent!==label)statusLabel.textContent=label
updateJournal(navigation.current,t)
const {a,b,k,overview,distance}=navigation.update(ease)
showSpeech(navigation.current==='duo'?'ddddragon':navigation.current)
residents.adjustDetail(cam)
activityEffects(residents.active)
visitProps(residents.visitors,residents.meetings,t,cam)
winterModels(residents.people,residents.visitors,winterTime,fete)
updateWalkMap(t)
world.fog.near=distance-1;lighting(season,distance)
sky(a,b,cam.fov,t);shootingStar(t,a,b,cam.fov);sleighPass(winterTime,a,b,cam.fov)
drawFireworks(fete,a,b,cam.fov,reduceMotion.matches)
shellFade.value=(1-T.MathUtils.smoothstep(k,1.12,1.64))*T.MathUtils.smoothstep(cam.position.distanceTo(domeCenter),domeRadius+.5,domeRadius+3)*(1-.68*overview)
glass.visible=shellFade.value>.001
highlights.visible=shellFade.value>.68
for(const [ring,j,center] of ripples){
 if(center){ring.position.x=center.x;ring.position.z=center.y}
 const f=(t*.46+j*.5)%1
 ring.scale.setScalar(.41+f*.58)
 ring.visible=f<.84
}
for(const show of treeLights)show(winterTime);sparkle(t);jewelClock.value=t
auras.forEach((m,i)=>m.material.opacity=.36+.056*sin(t*1.32+1.76*i))
water.uniforms.time.value=t;mill.rotation.z=t*.28;const flicker=.58*sin(t*9.7)+.28*sin(t*17.4)+.14*sin(t*3.3)
const warming=residents.active.get('camp')?.effectWeight??0
fl.intensity=13.6+2.65*flicker+4*warming
firePool.material.opacity=.81+.115*flicker+.12*warming
embers.forEach((m,i)=>{let u=(t*.55+i*.618)%1;m.position.set(.34*sin(7*i+u*2)+(.3+.19*sin(.43*t))*u,.48+u*1.51,.29*cos(i));m.scale.y=.055*(1-u)})
flames.forEach((m,i)=>{
 m.scale.y=.94+.21*sin(t*7+i*7)+.15*cos(t*4.6+i*2)
 m.position.y=.154+.386*m.scale.y
 m.rotation.z=.38*cos(i*pi/6)+.2*sin(t*4+i*.5)
})
lanterns.forEach((g,i)=>{g.position.y=.009+.014*sin(t*1.7+i);g.rotation.z=.065*sin(t*1.41+i);g.position.x=[1.13,1.6,2.92,3.06][i]+.072*sin(.64*t+i)})
boat.position.y=.024+.012*sin(t*2)
boat.rotation.x=.039*sin(t*1.55)
eyes.forEach((eye,i)=>{let j=Math.floor(i/2),u=(t+j*1.462)%(3.55+.23*(j%5));eye.scale.y=.057+.943*Math.min(1,Math.abs(u-.12)*9)})
ears.forEach(([ear,k],i)=>{
 const u=t*2.22+Math.floor(i/2)*2.38
 ear.rotation.z=-k*(.398+.068*k+.066*sin(u)-.225*Math.max(0,cos(u+.24*k))**12)
 ear.rotation.x=-.063+.092*sin(u*.53+i)
})
tails.forEach((tail,i)=>{tail.rotation.y=.084*sin(1.65*t+i);tail.rotation.x=.042*cos(t*1.85+i)})
heads.forEach(({head,kind},i)=>{
 const u=t*.84+2.319*i,turn=Math.max(0,sin(u))**3
 head.rotation.y=(kind==='deer'?.48:.188)*turn*sin(u*.49)
 head.rotation.x=.041*sin(u*2.26)+(kind==='fox'?.068:0)+.067*turn
 head.rotation.z=.045*cos(u*1.52)
})
breaths.forEach((p,i)=>{
 const u=((t+i*1.932)%(4.1+.24*(i%4)))/1.19
 p.visible=u<1
 if(p.visible){
  p.position.set(.074*u,-.096+.243*u,.55+.406*u)
  p.scale.setScalar(.121+.467*u)
  p.material.opacity=.29*sin(pi*u)*(1-.4*u)
 }
})
pets.forEach(({body,jelly,floating},i)=>{
 const u=t*2.25+i*3.13,inhale=sin(u)
 body.scale.y=1+(jelly?.094:.017)*inhale
 if(jelly){
  body.scale.x=body.scale.z=1-.041*inhale
  body.rotation.z=.061*sin(.76*u)
  body.position.y=floating?.035*sin(u*.81):.009
 }
})

wander(t);for(const pet of pets)respond(pet,dt)
greet(t);effects(t);particles(t)
const wind=.34+.39*season.wind+.42*sin(.43*t)+.18*sin(.81*t)
smoke.forEach(([m,h,i])=>{
 const u=(t*.31+i/7)%1
 m.position.set(-.91+u*wind+.11*u*sin(10*u+t),h+1.9+u*2.1,-.49+.19*u*sin(2*u+.48*t))
 m.material.opacity=.49*(1-u);m.scale.setScalar(.64+u)
})
for(const {glint,points,phase,length,speed} of falls){
 const t0=(phase+t*speed)%1, f=2+t0*t0*4
 const j=Math.floor(f),u=f-j
 const a=points[j],b=points[j+1]
 glint.position.lerpVectors(a,b,u)
 const dy=a.y-b.y,dz=b.z-a.z,L=Math.hypot(dy,dz)
 glint.position.z+=Math.sign(dz)*.012*dy/L;glint.position.y+=.012*Math.abs(dz)/L
 glint.scale.y=Math.min(length,2*L*Math.min(u,1-u))
 glint.rotation.x=-Math.atan2(dz,dy)
}
snowfall(t,overview)
renderer.render(world,cam)
const gardenVisitor=residents.people.find(p=>p.state?.trip?.kind==='snowGarden'&&
  (navigation.current===p.id||navigation.current==='snowGarden'))
const pose=gardenVisitor?.state.trip
photo(event,navigation.current==='stage',t,pose&&{visit:gardenVisitor.state.activity,
  id:gardenVisitor.id,ready:pose.t>=4.48&&pose.t<5.65})
})

function software(){
// A cached depth buffer still allows moving objects to pass behind the terrain.
let background=null,surfaceIds
let canvas=$('scene'),ctx=canvas.getContext('2d'),w,h,img,depth,data
return {setPixelRatio(){},setSize(W,H){background=null;let k=Math.min(1,1024/W,1100/H,Math.sqrt(540000/(W*H)));w=canvas.width=Math.floor(k*W);h=canvas.height=Math.floor(k*H);surfaceIds=new Uint8Array(w*h);img=ctx.createImageData(w,h);depth=new Float32Array(w*h);data=new Uint32Array(img.data.buffer)},
setAnimationLoop(fn){let last=-100;function frame(t){if(t-last>45){last=t;fn(t)}requestAnimationFrame(frame)}requestAnimationFrame(frame)},
render(scene,camera){
scene.updateMatrixWorld();camera.updateMatrixWorld()
let vp=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse),proj=new T.Matrix4(),a=new T.Vector3,b=a.clone(),c=a.clone(),ab=a.clone(),ac=a.clone(),col=new T.Color
let frustum=new T.Frustum().setFromProjectionMatrix(vp),lamps=[],over=[]
surfaceIds.fill(0)
// Reserve a non-water surface ID for portraits with painted shading.
const paintedFace=255
depth.fill(2);data.fill(0)
scene.traverseVisible(m=>{if(m.isPointLight)lamps.push([m.getWorldPosition(new T.Vector3),m.intensity])})
const focal=h*.5*camera.projectionMatrix.elements[5]
const nearDepth=1-10/camera.near
function project(v){v.applyMatrix4(vp);v.z=1+10*(v.z+camera.projectionMatrix.elements[10])/(-camera.projectionMatrix.elements[14]);v.x=(1+v.x)*w*.5;v.y=(1-v.y)*h*.5;return v}
const fixed=[],animated=[]
scene.traverseVisible(m=>{
if(!m.isMesh||m.material.transparent){if(m.isSprite||m.isPoints||m.isLineSegments||m===glass)over.push(m);return}
if(!frustum.intersectsObject(m))return
;(m.userData.fixed?fixed:animated).push(m)
})
// Interpolate vertex light across rounded character parts in the CPU renderer.
const normal=new T.Vector3()
function softLight(normals,i,matrix){
 normal.fromBufferAttribute(normals,i).transformDirection(matrix)
 const {x,y,z}=normal
 return .92+.21*(.52*x+.78*y+.35*z)+.07*Math.max(0,-.53*x+.55*y-.65*z)
}
function raster(m){
let g=m.geometry,p=g.attributes.position,ix=g.index?.array,n=ix?ix.length:p.count,M=m.matrixWorld,mat=m.material
const portrait=mat.userData.portrait,texels=portrait?.read(),uv=g.attributes.uv
// Static land has world-space vertices. Cache its camera-independent face
// lighting and only shade triangles which can cover a pixel in this view.
const baked=m.userData.fixed?(m.userData.baked??=new Uint32Array(n/3)):null
const coords=p.array,screen=vp.elements
const sa=new T.Vector3(),sb=new T.Vector3(),sc=new T.Vector3()
function projectStatic(out,k){
 const x=coords[k],y=coords[k+1],z=coords[k+2]
 const d=screen[3]*x+screen[7]*y+screen[11]*z+screen[15]
 if(d<camera.near)return false
 out.x=(1+(screen[0]*x+screen[4]*y+screen[8]*z+screen[12])/d)*w*.5
 out.y=(1-(screen[1]*x+screen[5]*y+screen[9]*z+screen[13])/d)*h*.5
 out.z=1-10/d
 return true
}
for(let i=0;i<n;i+=3){
let R=0,G=0,B=0
const cached=baked&&baked[i/3]
if(baked){
 const k=i*3
 if(!projectStatic(sa,k)||!projectStatic(sb,k+3)||!projectStatic(sc,k+6))continue
 if((sb.x-sa.x)*(sc.y-sa.y)>(sc.x-sa.x)*(sb.y-sa.y)&&mat.side!==T.DoubleSide)continue
 if(Math.ceil(Math.min(sa.x,sb.x,sc.x))>Math.min(w-1,Math.max(sa.x,sb.x,sc.x))||
    Math.ceil(Math.min(sa.y,sb.y,sc.y))>Math.min(h-1,Math.max(sa.y,sb.y,sc.y))||
    Math.max(sa.x,sb.x,sc.x)<0||Math.max(sa.y,sb.y,sc.y)<0)continue
}
if(cached){
 R=cached&255;G=(cached>>8)&255;B=(cached>>16)&255
}else{
a.fromBufferAttribute(p,ix?ix[i]:i).applyMatrix4(M);b.fromBufferAttribute(p,ix?ix[i+1]:i+1).applyMatrix4(M);c.fromBufferAttribute(p,ix?ix[i+2]:i+2).applyMatrix4(M)
ab.subVectors(b,a);ac.subVectors(c,a);ab.cross(ac)
if(mat.side!==T.DoubleSide && ab.dot(ac.subVectors(camera.position,a))<0)continue
ab.normalize()
if(mat.color){
col.copy(mat.color)
if(mat.userData.coat)col.fromBufferAttribute(g.attributes.color,i)
if(mat.userData.drop)col.multiplyScalar(1.2).addScalar(.12*(1-ab.dot(ac.copy(camera.position).sub(a).normalize()))**2)
if(mat.userData.jewel){
 const colors=g.attributes.color
 col.setRGB(0,0,0)
 for(let j=i;j<i+3;j++){col.r+=colors.getX(j)/3;col.g+=colors.getY(j)/3;col.b+=colors.getZ(j)/3}
 const rim=(1-Math.max(0,ab.dot(ac.copy(camera.position).sub(a).normalize())))**2
 col.addScalar(.25*rim+.02)
}
if(!mat.isMeshBasicMaterial){
let key=Math.max(0,.52*ab.x+.78*ab.y+.35*ab.z),rim=Math.max(0,-.53*ab.x+.55*ab.y-.65*ab.z)
let l=0
for(let j=0;j<lamps.length;j++){let L=lamps[j],d=L[0].distanceToSquared(a);if(d<13)l+=L[1]*Math.max(0,1-d/13)/((1+d)*4)}
if(ab.y>.965&&a.y<.25&&mat.userData.winter==="snow")l=0;col.r*=.161+.36*key+.17*rim+.8*l;col.g*=.126+.27*key+.237*rim+.395*l;col.b*=.355+.29*key+.78*rim+.125*l
if(mat.userData.coat)col.multiplyScalar(1.09)
if(mat.userData.actor){
 const color=g.attributes.color
 col.setRGB(color.getX(i)*(.87+.18*l),color.getY(i)*(.8+.1*l),color.getZ(i)*(.91+.06*l))
}
const kind=mat.userData.winter
if(kind){
 const X=Math.round(72+(a.x+b.x+c.x)*2/3),Y=Math.round(10+(a.y+b.y+c.y)*2/3),Z=Math.round(68+(a.z+b.z+c.z)*2/3)
 const idx=4*(X+144*(Y+40*Z)),s=(kind==='snow'?.39:.36)/255
 if(kind==='stone')col.multiplyScalar(1+.172*sin(ab.x*6.4+ab.y*3.3+ab.z*5.7))
 if(kind==='snow')col.addScalar(.037*rim)
 if(X>=0&&X<144&&Z>=0&&Z<136&&Y>=0&&Y<40){col.multiplyScalar(1-grid[idx+3]/410);col.r+=s*grid[idx];col.g+=s*grid[idx+1];col.b+=s*grid[idx+2]}
}
}
col.convertLinearToSRGB();R=Math.min(255,col.r*255);G=Math.min(255,col.g*255);B=Math.min(255,col.b*255)}
if(baked)baked[i/3]=0xff000000|R|G<<8|B<<16
}
if(baked){a.copy(sa);b.copy(sb);c.copy(sc)}
else{project(a);project(b);project(c)}
if(a.z>=1||b.z>=1||c.z>=1)continue
if(mat.color&&!mat.isMeshBasicMaterial){
 const fog=Math.max(0,Math.min(.51,(10/(1-a.z)-camera.userData.orbit+2)/40))
 R+=(120-R)*fog;G+=(94-G)*fog;B+=(183-B)*fog
}
let X=b.x-a.x,Y=b.y-a.y,U=c.x-a.x,V=c.y-a.y,D=X*V-U*Y
if(Math.abs(D)<.001||(D>0&&mat.side!==T.DoubleSide))continue
let left=Math.max(0,Math.ceil(Math.min(a.x,b.x,c.x))),right=Math.min(w-1,Math.max(a.x,b.x,c.x)),top=Math.max(0,Math.ceil(Math.min(a.y,b.y,c.y))),bottom=Math.min(h-1,Math.max(a.y,b.y,c.y))
if(left>right||top>bottom)continue
let color=0xff000000|R|G<<8|B<<16,dx=V/D,dy=-Y/D
let lightA=0,duLight=0,dvLight=0,ru=0,rv=0,gu=0,gv=0,bu=0,bv=0
if(mat.userData.actor){
 const normals=g.attributes.normal,rgb=g.attributes.color.array,k=i*3
 // The CPU path also interpolates baked hair reflections over each triangle.
 if(rgb[k]!==rgb[k+3]||rgb[k]!==rgb[k+6]||rgb[k+1]!==rgb[k+4]||rgb[k+1]!==rgb[k+7]||rgb[k+2]!==rgb[k+5]||rgb[k+2]!==rgb[k+8]){
   const sr=.45*R/(rgb[k]+.006),sg=.45*G/(rgb[k+1]+.006),sb=.45*B/(rgb[k+2]+.006)
   ru=(rgb[k+3]-rgb[k])*sr;rv=(rgb[k+6]-rgb[k])*sr
   gu=(rgb[k+4]-rgb[k+1])*sg;gv=(rgb[k+7]-rgb[k+1])*sg
   bu=(rgb[k+5]-rgb[k+2])*sb;bv=(rgb[k+8]-rgb[k+2])*sb
 }
 lightA=softLight(normals,i,M)
 duLight=softLight(normals,i+1,M)-lightA
 dvLight=softLight(normals,i+2,M)-lightA
}
for(let y=top;y<=bottom;y++){
let u=((left-a.x)*V-(y-a.y)*U)/D,v=((y-a.y)*X-(left-a.x)*Y)/D
for(let x=left,j=y*w+left;x<=right;x++,j++,u+=dx,v+=dy){
if(u<-.00001||v<-.00001||u+v>1.00001)continue
let z=a.z+u*(b.z-a.z)+v*(c.z-a.z)
if(z<nearDepth||z>=depth[j])continue;depth[j]=z
surfaceIds[j]=portrait?.paintedShade?paintedFace:m.userData.poolId||0
if(portrait){
 const ia=ix?ix[i]:i,ib=ix?ix[i+1]:i+1,ic=ix?ix[i+2]:i+2,N=portrait.size
 const tx=(1-u-v)*uv.getX(ia)+u*uv.getX(ib)+v*uv.getX(ic)
 const ty=(1-u-v)*uv.getY(ia)+u*uv.getY(ib)+v*uv.getY(ic)
 data[j]=texels[Math.min(N-1,Math.max(0,(1-ty)*N|0))*N+Math.min(N-1,Math.max(0,tx*N|0))]
}else if(lightA){
 let f=lightA+u*duLight+v*dvLight
 if(mat.map===detailAtlas&&uv&&uv.getY(i)>0){
   const tx=(1-u-v)*uv.getX(i)+u*uv.getX(i+1)+v*uv.getX(i+2)
   const ty=(1-u-v)*uv.getY(i)+u*uv.getY(i+1)+v*uv.getY(i+2)
   f*=.55+.45*detailAtlas.image.data[4*((ty*255|0)*256+(tx*255|0))]/255
 }
 data[j]=0xff000000|Math.min(255,(R+ru*u+rv*v)*f)|Math.min(255,(G+gu*u+gv*v)*f)<<8|Math.min(255,(B+bu*u+bv*v)*f)<<16
}else if(mat.color)data[j]=color
else data[j]=0xffac5428
}}}}
if(background&&background.matrix.equals(vp)){
 data.set(background.color);depth.set(background.depth)
}else{
 for(const item of fixed)raster(item)
 if(!background)background={matrix:new T.Matrix4(),color:new Uint32Array(data.length),depth:new Float32Array(depth.length)}
 background.matrix.copy(vp);background.color.set(data);background.depth.set(depth)
}
for(const item of animated)raster(item)
// Use the visible bank as a reflection source on the CPU.
const tm=water.uniforms.time.value
for(let x=0;x<w;x++){
 let shore=-1,level=0
 for(let y=0,j=x;y<h;y++,j+=w){
 if(!surfaceIds[j]||surfaceIds[j]===paintedFace)continue
 if(level!==surfaceIds[j]){level=surfaceIds[j];shore=y}
 const wave=sin(y*1.45+sin(x*.087+2*tm)+tm)+sin(y*.33+x*.06-tm)
 const source=Math.max(0,Math.min(shore-1,Math.floor(shore-(y-shore)*.72+wave*3)))
 const pixel=data[source*w+x]||0xff8a4623
 const stripe=12*wave+41*sin(x*.032+.2*wave+sin(y*.22)*.21)**8
 const R=10+stripe+(pixel&255)*.44
 const G=43+stripe+(pixel>>8&255)*.48
 const B=102+stripe+(pixel>>16&255)*.49
 data[j]=0xff000000|Math.max(0,R)|Math.min(255,G)<<8|Math.min(255,B)<<16
 }}
// Screen-space contact shading for the software preview.
// Fixed screen-space probes over-darken the curves of nearby faces.
const contactStrength=T.MathUtils.smoothstep(camera.userData.orbit,2.3,10)
const probes=[1,-1,w,-w,4,-4,4*w,-4*w,9+w*6,-9+w*6,9-w*6,-9-w*6]
for(let j=w*7;j<depth.length-w*7;j++){
 if(depth[j]===2||surfaceIds[j]===paintedFace)continue
 let occ=0
 for(let k=0;k<12;k++){
 let dz=depth[j]-depth[j+probes[k]]
 if(dz>(k<4?.00053:k<8?.0021:.005)&&dz<.026)occ+=.061*(1-dz*29)
 }
 if(occ){occ*=.15+.85*contactStrength;let c=data[j];data[j]=0xff000000|((c&255)*(1-occ))|((c>>8&255)*(1-occ))<<8|((c>>16&255)*(1-occ*.64))<<16}
}
for(const m of patches){
 if(!m.visible)continue
 const q=project(a.copy(m.position)),radius=m.geometry.parameters.width/2
 const scale=focal*(1-q.z)/10,rx=scale*radius,ry=rx*camera.matrixWorld.elements[6]*-1
 const height=Math.max(rx*.12,rx*Math.abs(camera.position.y-m.position.y)*(1-q.z)/10)
 const slope=10*camera.matrixWorld.elements[5]/(focal*Math.max(.1,camera.position.y-m.position.y))
 const tint=col.copy(m.material.color).convertLinearToSRGB(),add=m.material.blending===T.AdditiveBlending
 for(let y=Math.max(0,Math.floor(q.y-height));y<Math.min(h,q.y+height);y++){
  for(let x=Math.max(0,Math.floor(q.x-rx));x<Math.min(w,q.x+rx);x++){
   const j=y*w+x,dist=((x-q.x)/rx)**2+((y-q.y)/height)**2
   if(dist>1)continue
   const fade=Math.max(0,1-Math.abs(depth[j]-q.z+(y-q.y)*slope)/.012)
   if(!fade)continue
   const f=fade*(1-Math.sqrt(dist))**2*m.material.opacity,c=data[j],k=add?1:1-f
   data[j]=0xff000000|Math.min(255,(c&255)*k+255*tint.r*f)|Math.min(255,(c>>8&255)*k+255*tint.g*f)<<8|Math.min(255,(c>>16&255)*k+255*tint.b*f)<<16
  }
 }
}
ctx.putImageData(img,0,0);ctx.save();ctx.globalCompositeOperation='lighter'
for(let m of over){
if(m===glass){
 const pos=dome.attributes.position
 for(let i=0;i<pos.count;i+=3){
 a.fromBufferAttribute(pos,i);b.fromBufferAttribute(pos,i+1);c.fromBufferAttribute(pos,i+2)
 if(a.y<domeRadius*.39)continue
 ab.subVectors(b,a).cross(ac.subVectors(c,a)).normalize()
 const f=ab.dot(ac.copy(camera.position).sub(m.position).sub(a).normalize())
 if(f<0||f>.64)continue
 ctx.globalAlpha=.66*(1-f)**2.46*T.MathUtils.smoothstep(a.y/domeRadius,.34,.89)*shellFade.value
 ctx.fillStyle=i%2?'#9465ff':'#696dee'
 project(a.add(m.position));project(b.add(m.position));project(c.add(m.position))
 ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineTo(c.x,c.y);ctx.closePath();ctx.fill();ctx.strokeStyle="#b1a4ff";ctx.stroke()
 }
 continue
}

if(m.isSprite){
project(m.getWorldPosition(a));let s=m.getWorldScale(b).x*focal*(1-a.z)/20;if(!Number.isFinite(s)||s<=0||a.x<-s||a.x>w+s||a.y<-s||a.y>h+s||a.z>depth[(a.y|0)*w+(a.x|0)]+.01)continue
let grad=ctx.createRadialGradient(a.x,a.y,0,a.x,a.y,s);let C='#'+m.material.color.getHexString();grad.addColorStop(0,C);grad.addColorStop(.36,C+'45');grad.addColorStop(1,C+'00');ctx.fillStyle=grad;ctx.globalAlpha=m.material.opacity*(navigation.lineup?.28:1);ctx.fillRect(a.x-s,a.y-s,2*s,2*s)
if(m.userData.flash>.4){
 ctx.globalAlpha=.73*m.userData.flash
 ctx.drawImage(glintMap.image,a.x-s,a.y-s,2*s,2*s)
}
}else{let p=m.geometry.attributes.position;ctx.fillStyle=ctx.strokeStyle='white';ctx.globalAlpha=m===motes?.88:m.isPoints?.72*(1-.51*snowWide.value):.026;ctx.beginPath()
for(let i=0,n=m===flakes?geo.drawRange.count:p.count;i<n;i++){project(a.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld));if(m.isPoints){if(a.z>.41&&a.z<1&&a.z<depth[(a.y|0)*w+(a.x|0)]){let rad=m===flakes?.5*(1-.19*snowWide.value)*diameters[i]*Math.min(1.14,Math.max(.66,2.5*(1-a.z))):.85
if(m===flakes&&diameters[i]>3.5){
 ctx.moveTo(a.x,a.y-rad);ctx.lineTo(a.x+rad*.88,a.y);ctx.lineTo(a.x,a.y+rad);ctx.lineTo(a.x-rad*.88,a.y);ctx.closePath()
}else{ctx.moveTo(a.x+rad,a.y);ctx.arc(a.x,a.y,rad,0,2*pi)}}}else if(i%2)ctx.lineTo(a.x,a.y);else ctx.moveTo(a.x,a.y)}if(m.isPoints)ctx.fill();else ctx.stroke()}}
ctx.restore()
if(!renderer.isWebGLRenderer){
 ctx.save()
 ctx.globalCompositeOperation='source-atop'
 ctx.fillStyle=season.night>.3?'#21184f':season.dusk>season.dawn?'#ff9567':'#96ddff'
 ctx.globalAlpha=.09*Math.max(season.dusk,season.dawn,season.night)
 ctx.fillRect(0,0,w,h)
 ctx.restore()
}
}}}

