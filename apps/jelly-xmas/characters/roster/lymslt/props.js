import {Shape,ExtrudeGeometry,Vector3} from 'three'
import {reach} from '../acaxia/reach.js'
import {gold,pearl,ink} from '../acaxia/hair.js'
import {flower} from '../honeyz/hair.js'
import {knot} from './outfit.js'

function axe(kit,g){
  const blade=new Shape()
  blade.moveTo(-.163,.515)
  blade.quadraticCurveTo(-.116,.628,.023,.638)
  blade.quadraticCurveTo(.152,.653,.219,.735)
  blade.bezierCurveTo(.371,.574,.36,.369,.241,.25)
  blade.quadraticCurveTo(.206,.544,.026,.553)
  blade.quadraticCurveTo(-.056,.587,-.163,.515)
  kit.mesh(g,new ExtrudeGeometry(blade,{depth:.024,bevelSegments:1,bevelSize:.007,bevelThickness:.009}),0x807984,0,0,-.012)
  kit.sweep(g,0xdcd6cd,[[.219,.735,0,.009],[.302,.592,0,.015],[.317,.43,0,.014],[.241,.25,0,.006]],9)
  kit.cone(g,0x827b82,0,.705,0,.033,.211,0,8)
  for(const y of [-.844,.51,.645])kit.cone(g,gold,0,y,0,.045,.068,.044,12)
  knot(kit,g,0,-.907,0,0xb82e40).scale.setScalar(.69)
}
function spear(kit,g){
  kit.cone(g,0x7776af,0,-.126,0,.035,1.07,.035,14)
  for(const y of [-.947,-.65,.403,.508])kit.cone(g,gold,0,y,0,.038,.037,.038,12)
  kit.lock(g,0xaaa8c3,[[.499,.016,.012],[.509,.031,.023],[.614,.086,.041],[.718,.041,.036],[.973,0,0]],6)
  kit.oval(g,0x325ddb,0,.618,.044,.03,.055,.016)
  knot(kit,g,-.04,.323,.02,0x37377b)
}
function sword(kit,g){
  const blade=kit.group(g,0,-.15,0)
  kit.lock(blade,0xb5df84,[[-.634,0,0],[-.498,.046,.024],[-.018,.063,.033],[0,.012,.01]],6)
  kit.sweep(blade,0xf6ffbf,[[0,-.627,0,.001],[0,-.494,.024,.006],[0,-.013,.033,.009]],6)
  hilt(kit,g)
  return draw=>{blade.scale.y=draw}
}
function hilt(kit,g){
  kit.cone(g,ink,0,-.006,0,.024,.294,.027,12)
  kit.sweep(g,gold,[[-.135,-.168,0,.009],[-.081,-.133,0,.031],[0,-.153,0,.043],[.081,-.133,0,.031],[.135,-.168,0,.009]],8)
  kit.oval(g,0x7fbe32,0,-.15,.041,.032,.051,.016)
  for(const y of [-.102,.095])kit.cone(g,gold,0,y,0,.032,.023,.032,10)
  kit.oval(g,gold,0,.139,0,.043,.046,.036)
  flower(kit,g,0,.139,.031,.048,0xa1c933)
}
function scabbard(kit,body){
  // Follow belt motion but keep the sheath round under non-uniform torso scale.
  const belt=kit.group(body,-.229,.486,-.028)
  belt.scale.set(1/body.scale.x,1/body.scale.y,1/body.scale.z)
  kit.sweep(belt,0x566332,[[0,.022,0,.035],[-.05,-.025,0,.031],[-.075,-.041,0,.027]],8)
  const sheath=kit.group(belt,-.075,-.041,0)
  sheath.name='ziyuScabbard'
  sheath.rotation.set(1.04,0,-.34)
  kit.lock(sheath,0x273532,[[-.656,.022,.02],[-.588,.051,.035],[0,.067,.041]],10)
  for(const y of [0,-.065,-.599]){
    const r=y<-.5?.053:.069
    kit.cone(sheath,gold,0,y,0,r,.025,r,10).scale.z=.69
  }
  kit.oval(sheath,gold,0,-.65,0,.031,.037,.026)
  const stored=kit.group(sheath,0,.153,0)
  stored.name='ziyuBeltHilt'
  hilt(kit,stored)
  return stored
}

function fanPanel(){
  const panel=new Shape()
  panel.moveTo(-.019,.125)
  panel.lineTo(-.06,.4)
  panel.quadraticCurveTo(0,.415,.06,.4)
  panel.lineTo(.019,.125)
  panel.closePath()
  return panel
}
function fan(kit,g){
  // Each leaf pivots around the same rivet. Keep the rib length fixed.
  const leaves=[]
  const hinge=kit.group(g,0,.105,0)
  hinge.name='fanHinge'
  kit.cone(g,ink,0,0,0,.022,.215,.019,10)
  kit.oval(hinge,gold,0,0,0,.034,.034,.026)
  kit.oval(hinge,pearl,0,0,.024,.015)
  const paper=new ExtrudeGeometry(fanPanel(),{depth:.004,bevelEnabled:false})
  for(let i=-4;i<=4;i++){
    const rib=kit.group(hinge,0,0,.0015*i)
    kit.cone(rib,Math.abs(i)===4?ink:gold,0,.202,0,.011,.404,.006,7)
    kit.oval(rib,gold,0,.402,0,.012,.021,.01)
    if(i===4){leaves.push({rib,i});break}
    const leaf=kit.group(hinge,0,0,.0015*i)
    kit.mesh(leaf,paper,i%2?0xffd8d9:0xffc7cd,0,0,-.005)
    flower(kit,leaf,0,.315,.013,i%2?.037:.054,i%2?pearl:0xff8ba3)
    leaves.push({rib,leaf,i})
  }
  knot(kit,g,0,-.111,0,0xff879e).scale.setScalar(.65)
  return (openness,draw)=>{
    // Bring out the folded fan before separating the ribs.
    g.scale.setScalar(draw)
    const angle=.045+.245*openness
    for(const {rib,leaf,i} of leaves){
      rib.rotation.z=i*angle
      if(leaf){
        leaf.rotation.z=(i+.5)*angle
        leaf.scale.x=Math.tan(angle/2)/.15
      }
    }
  }
}

function wrapGrip(kit,g,s,color,r){
  // Finger pads cross the shaft from the outside. The thumb opposes them.
  kit.oval(g,color,s*.011,0,-.029,.069,.079,.047)
  for(let i=0;i<4;i++){
    const y=.045-.031*i,len=i===3?.77:1
    kit.oval(g,color,s*(r+.012),y,.009,.026,.021,.041)
    kit.oval(g,color,s*.012,y,r+.012,.043*len,.019,.02).rotation.z=-s*.09
  }
  kit.oval(g,color,-s*(r+.012),.031,.021,.024,.048,.027).rotation.z=s*.52
  kit.oval(g,color,-s*.019,.019,r+.027,.033,.022,.019).rotation.z=s*.36
}

export function props(id){
  const host=id==='youngyoung',blue=id==='kaya',green=id==='ziyu',pink=id==='chaerin'
  return (kit,{sides,root,palette,body})=>{
    const g=kit.group(root),hand=sides.find(part=>part.gripping),carrier=hand.arm.parent
    const grip=new Vector3()
    g.name=id+'Prop'
    const item=kit.group(g)
    const stored=green&&scabbard(kit,body)
    const socket=new Vector3()
    if(host||blue){
      const lo=host?-.87:-.96,hi=host?.659:.545
      kit.cone(item,ink,0,(lo+hi)/2,0,.024,hi-lo,.027,12)
    }
    const build=host?axe:blue?spear:green?sword:fan
    const reveal=build(kit,item)
    wrapGrip(kit,g,hand.sign,palette.glove??palette.skin,blue?.035:pink?.02:.026)
    const thumb=green&&kit.group(sides[1].wrist,-.052,-.042,.059)
    if(thumb)kit.oval(thumb,palette.skin,0,0,.036,.03,.033,.074)

    return (t,p)=>{
      const w=p.special,f=p.flourish*w,step=p.step
      if(thumb)thumb.scale.setScalar(.01+.99*w)
      // Reach first, then close the fingers and reveal the tool. Reverse on release.
      const hold=Math.min(1,p.propPose/.52)
      const draw=Math.max(0,(p.propPose-.52)/.48)
      g.visible=draw>0
      hand.openPalm.visible=hand.fingers.visible=!g.visible
      if(stored)stored.visible=!g.visible
      if(!hold)return
      const stage=p.stageGrip??0
      const eased=draw*draw*(3-2*draw)
      if(pink)reveal(eased*(1-stage*(1-p.flourish*(1-p.settle))),eased)
      else if(reveal)reveal(draw)
      else item.scale.y=eased
      let x,y,z,pitch,roll,yaw
      if(host){
        // Present the free palm while counterbalancing the axe head.
        x=.432+.043*f;y=1.087+.036*w-.027*f;z=.311+.043*f
        pitch=.096+.14*p.walk;roll=-.115-.061*f;yaw=-.22+.21*f
        x+=(.475-x)*stage;y+=(1.113-y)*stage;z+=(.33-z)*stage
        roll+=(-.14-roll)*stage;yaw+=(-.13-yaw)*stage
      }else if(blue){
        // Bring the spear upright, pause, then dip into the salute.
        x=-.442-.042*w;y=1.039+.126*w-.056*f;z=.266+.077*f
        pitch=.12+.21*p.walk-.083*w;roll=.198-.117*w+.049*f;yaw=.14-.25*f
        x+=(-.509-x)*stage;y+=(1.12-y)*stage;z+=(.269-z)*stage
        pitch+=(.045-pitch)*stage;roll+=(.15-roll)*stage;yaw+=(.08-yaw)*stage
      }else if(green){
        // Carry the point outboard of the moving knee.
        x=-.421-.037*w;y=.868+.035*w+.024*f;z=.299+.031*w
        pitch=-.12-.13*p.walk;roll=-.14-.05*p.walk+.054*f;yaw=-.14+.11*f
      }else{
        x=.435+.093*w;y=.976+.172*w+.041*f;z=.302+.034*w
        // Leave the eyes clear even from the inside three-quarter view.
        x+=.024*stage;y-=.043*stage;z-=.027*stage
        pitch=.14+.12*f;roll=-.67+.095*w-.09*f-.06*stage;yaw=-.17+.19*f
      }
      const shortGrip=green||pink
      x+=.48*(p.sway??0)
      y+=.022*Math.abs(p.swing)-carrier.position.y
      z+=(shortGrip?.09:.21)*step
      if(stored&&draw<1){
        socket.setScalar(0)
        for(let node=stored;node!==carrier;node=node.parent){
          node.updateMatrix()
          socket.applyMatrix4(node.matrix)
        }
        x+=(socket.x-x)*(1-draw)
        y+=(socket.y-y)*(1-draw)+.105*Math.sin(Math.PI*draw)
        z+=(socket.z-z)*(1-draw)+.12*Math.sin(Math.PI*draw)
        pitch+=(1.04-pitch)*(1-draw)
      }
      reach(hand,hold,x,y,z,hand.sign,-1,-.34,
        hand.sign*(shortGrip?.41:.28),pink?.38:green?-.07:-.27,.92)
      if(!g.visible)return
      grip.set(0,-.053,.02)
      for(let node=hand.wrist;node!==root;node=node.parent){
        node.updateMatrix()
        grip.applyMatrix4(node.matrix)
      }
      g.position.copy(grip)
      if(shortGrip)g.rotation.set(pitch+.09*step,yaw-.14*p.trail,roll+.023*p.swing)
      else g.rotation.set(pitch+.25*step,yaw-.35*p.trail*(1-stage),roll+.044*p.swing)
    }
  }
}
