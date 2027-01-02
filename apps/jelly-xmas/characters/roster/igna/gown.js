import {OctahedronGeometry} from 'three'
import {panel} from '../aurelia/index.js'
import {boots,sleeve} from '../aurelia/tailoring.js'
import {garmentMotion} from '../aurelia/silk.js'

const jewel=new OctahedronGeometry(1)
const gold=0xffbe6c,plum=0x530e29,wine=0x861634
function gem({mesh},parent,x,y,z,r){
  for(const [color,w,h,d] of [[gold,.77,1.16,0],[0x680828,.57,.88,.22],[0xff2545,.43,.72,.36]]){
    mesh(parent,jewel,color,x,y,z+r*d).scale.set(r*w,r*h,r*.26)
  }
  mesh(parent,jewel,0xffedd1,x-r*.1,y+r*.24,z+.55*r).scale.set(.085*r,.18*r,.055*r)
}

export function gown(kit,{body,sides,fit,palette}){
  const {group,sweep,lock}=kit,tau=Math.PI*2
  const dress=group(body,0,.855,0)
  dress.name='aureliaDress'
  dress.scale.set(1/(510*.77),1/(510*fit.torsoScale),1/(510*.79))
  const skirt=group(dress,0,-200,0),cloth=group(skirt,0,200,0)
  cloth.name='aureliaTrain'
  cloth.userData.deforming=true
  function line(parent,at,width=3,color=gold){
    sweep(parent,color,Array.from({length:33},(_,i)=>[...at(i/32),width]),6,1)
  }
  // High front opening, two cascading velvet overskirts and a warm lining.
  function layer(color,from,to,depth,hem,pleat,wrap=0){
    function at(u,v){
      const a=from+(to-from)*u+wrap*v*v*Math.pow(u,4)
      const drop=hem(a,u)*v+9*Math.cos(pleat*a+.55*v)*v*v
      const r=88+Math.min(205,drop*.444)+(depth+12*Math.cos(pleat*a+.55*v))*(1-Math.exp(-drop/100))
      return [r*Math.sin(a),-193-drop,r*.83*Math.cos(a)]
    }
    panel(kit,cloth,color,(a,v)=>at(.5+a/tau,v))
    for(const u of [0,1])line(cloth,t=>at(u,t),2.5)
    return at
  }
  layer(0x650d2c,.52,tau-.52,-20,a=>510-118*Math.cos(a),11)
  layer(0x931035,.72,tau-.72,-4,a=>452-105*Math.cos(a)+25*Math.sin(4*a),11)
  layer(0xffdac1,-Math.PI,Math.PI,9,a=>332-128*Math.cos(a)+12*Math.cos(8*a),11)
  const bib=layer(0xa61937,-.82,.94,24,(a,u)=>188+95*u+9*Math.sin(a*4),10)
  // Overlapping pointed scales on the exposed centre panel.
  for(let i=0;i<5;i++)for(let j=0;j<4;j++){
    const u=.34+j*.116+.055*(i%2),v=.19+.154*i
    const [x,y,z]=bib(u,v)
    const plate=kit.mesh(cloth,jewel,i%2?0xc82946:0xbb163b,x,y,z+6)
    plate.scale.set(14+3*i,26,9)
    plate.rotation.y=(u-.5)*1.7
  }
  function flame(parent,at,u,v,du,dv){
    const coords=[[0,0,1],[.28,.08,5],[.56,.27,6],[.71,.66,3],[1,1,.35]]
    for(const branch of [false,true]){
      const pts=coords.map(([x,y,w])=>{
        const [a,b,c]=at(u+du*(branch ? .25+x*.77:x),v-dv*(branch ? .09+y*.47:y))
        return [a*1.033,b,c*1.033,w*(branch ? .86:1.32)]
      })
      sweep(parent,gold,pts,7,3)
    }
  }
  for(const side of [-1,1]){
    const left=side<0
    const outer=layer(left?0xa51938:0x861333,left?-Math.PI:.40,left ? .47:Math.PI,48,
      (a,u)=>(left?76:142)+(left?302:205)*Math.sin(Math.min(1,(left?1-u:u)*1.45)*Math.PI/2)**.76+20*Math.sin(5*a),9,left?-.66:0)
    const sample=(u,v)=>outer(left?1-u:u,v)
    line(cloth,t=>sample(.015+.49*t,.933),2.1)
    for(let i=0;i<4;i++)flame(cloth,sample,.032+i*.115,.92,.121,.39-.025*i)
  }
  lock(dress,plum,[[-210,99,88],[-156,85,76],[-100,117,94],[-55,111,84],[-12,58,54]])
  lock(dress,0x461022,[[-212,108,92],[-173,97,86]])
  lock(dress,plum,[[-60,63,60],[1,65,60]])
  for(const [y,r] of [[-211,109],[-176,98],[-5,66]])
    line(dress,t=>[r*Math.sin(t*tau),y,-r*.9*Math.cos(t*tau)],4)
  const mantle=group(dress)
  mantle.name='mantle'
  mantle.userData.deforming=true
  const cape=(a,t)=>{
    const r=60+153*t
    return [r*Math.sin(a),-21-t*(96-58*Math.exp(-a*a*3.2))+24*Math.sin(Math.PI*t),(.73*r+15)*Math.cos(a)]
  }
  panel(kit,mantle,wine,cape)
  line(mantle,t=>cape(t*tau-Math.PI,.91),3)
  for(const s of [-1,1]){
    for(let i=0;i<3;i++)flame(mantle,(a,v)=>cape(s*a,v),.24+i*.35,.88,.36,.62)
    sweep(dress,gold,[[0,-180,90,2],[s*10,-135,99,3],[s*32,-101,100,4],[s*82,-60,71,2]])
    sweep(dress,gold,[[0,-120,103,2],[s*18,-99,103,5],[s*58,-74,87,1]])
  }
  gem(kit,dress,0,-194,104,33)
  gem(kit,dress,0,-54,170,26)
  for(const {sign,arm,elbow,wrist,foot} of sides){
    const upper=group(arm),bell=group(elbow)
    upper.name='upperSilk';bell.name='bell';wrist.name='aureliaWrist'
    upper.userData.deforming=bell.userData.deforming=true
    lock(upper,plum,[[-.246,.075,.076],[-.2,.087,.085],[-.135,.092,.09],[-.06,.11,.104],[.043,.07,.07]])
    kit.oval(elbow,plum,0,0,0,.087,.08,.086)
    // The sleeve is hollow. A tapered forearm overlaps the hand at the wrist.
    lock(elbow,palette.skin,[[-.225,.041,.039],[-.195,.044,.042],
      [-.143,.051,.048],[-.065,.058,.057],[-.018,.057,.055]])
    kit.oval(elbow,palette.skin,0,-.211,0,.043,.041,.04)
    // The fitted inner cuff stays on the arm while the outer silk swings.
    lock(elbow,plum,[[-.194,.05,.048],[-.159,.061,.058],[-.069,.072,.069],[-.021,.064,.061]])
    lock(elbow,gold,[[-.196,.05,.05],[-.19,.054,.052],[-.184,.053,.051]])
    bell.userData.drape=.36
    sleeve(kit,{elbow:bell,sign},gem,true)
    foot.scale.x=.648;foot.scale.z=.75
    boots(kit,foot,gem,0x671932)
  }
  let animate
  return (t,p)=>{
    animate??=garmentMotion(sides,mantle,cloth)
    animate(t,p)
    skirt.rotation.set(-.022*p.walk+.08*p.step,-.32*p.trail+.026*p.swing,-.2*p.roll-.018*p.swing)
  }
}
