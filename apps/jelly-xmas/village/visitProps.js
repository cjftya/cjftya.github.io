import {snowModels} from './snowModels.js'
import {Vector3,Shape,ExtrudeGeometry,MeshBasicMaterial,Mesh} from 'three'

// Batch each model once. Additional visitors share geometry but keep their own transforms.
export function createVisitProps({world,group,ball,box,combinePet}){
  const snow=snowModels({world,group,ball,box,combinePet})
  const props=new Map()
  function item(id){
    const model=group(world)
    model.name=id+'Visit'
    model.visible=false
    props.set(id,[model])
    return model
  }
  const tea=item('tea')
  ball(tea,0xfff3d7,0,0,0,.103,.077,.097)
  ball(tea,0xad5846,0,.055,0,.079,.016,.075)
  ball(tea,0xedba4d,0,-.056,0,.084,.023,.083)
  const pages=item('library')
  for(const s of [-1,1]){
    const page=group(pages,s*.089,0,0)
    page.rotation.y=-s*.39
    box(page,0x834e8f,0,0,0,.183,.21,.036)
    box(page,0xffe5bc,0,.009,-.023,.17,.198,.021)
    box(page,0xffce73,0,.055,.02,.118,.009,.006)
  }
  const bouquet=item('flowers')
  for(const i of [-1,0,1]){
    const flower=group(bouquet,i*.071,.038-.039*Math.abs(i),0)
    flower.rotation.z=-i*.43
    box(flower,0x529463,0,-.065,0,.014,.146,.012)
    for(let j=0;j<5;j++){
      const angle=j*2*Math.PI/5
      ball(flower,i===0?0xff9ac5:0xc791ff,.037*Math.cos(angle),.037*Math.sin(angle),0,.031)
    }
    ball(flower,0xffcd50,0,0,.023,.024)
  }
  const boxGift=item('sled')
  box(boxGift,0xd95162,0,0,0,.293,.212,.231)
  box(boxGift,0xffd164,0,0,0,.058,.217,.235)
  box(boxGift,0xffd164,0,.054,0,.296,.034,.234)
  const snack=item('cafe')
  ball(snack,0xffe6c8,0,0,0,.191,.025,.142)
  for(const j of [-1,0,1])box(snack,0xd88a42,0,.045,.061*j,.255,.046,.048).rotation.z=j*.09
  const map=item('chart')
  box(map,0xffedc3,0,0,0,.32,.014,.227)
  for(const s of [-1,1])box(map,0xbf854e,s*.159,0,0,.032,.037,.251)
  for(let i=0;i<7;i++)ball(map,i===6?0xea5157:0x488582,-.12+i*.038,.013,.05*Math.sin(i),.011)
  const ice=item('ice')
  ball(ice,0xdf9955,0,0,0,.055,.101,.055)
  for(const s of [-1,1])ball(ice,s===1?0xff9fc0:0xebfff3,.034*s,.101+.036*s,0,.072)
  const present=item('market')
  box(present,0x65b4c2,0,0,0,.227,.18,.17)
  box(present,0xffdfa0,0,0,0,.041,.19,.181)
  box(present,0xffdfa0,0,.04,0,.232,.027,.181)
  for(const s of [-1,1])ball(present,0xffb466,s*.047,.11,0,.058,.026,.035).rotation.z=s*.4
  const scope=item('scope')
  box(scope,0x905436,0,0,0,.197,.051,.081)
  for(const s of [-1,1]){
    ball(scope,0x474068,s*.091,0,0,.077,.077,.142)
    ball(scope,0xf6cb79,s*.091,0,.084,.079,.079,.052)
    ball(scope,0x73cde9,s*.091,0,.118,.057,.057,.035)
  }
  for(const [model] of props.values())combinePet(model)
  const page=group(pages)
  box(page,0xfff1d3,.078,0,-.016,.156,.197,.008)
  combinePet(page)
  const steam=group(tea)
  for(let j=0;j<3;j++)ball(steam,0xfff3e6,(j-1)*.029,.091+j*.039,0,.011,.022,.011)
  combinePet(steam)
  const other=new Vector3()
  const counts=new Map()

  const shape=new Shape()
  shape.moveTo(0,-.1)
  shape.bezierCurveTo(-.26,.053,-.07,.167,0,.066)
  shape.bezierCurveTo(.07,.167,.26,.053,0,-.1)
  const geometry=new ExtrudeGeometry(shape,{depth:.025,bevelEnabled:false,curveSegments:9})
  const hearts=[]
  return function update(visitors,meetings,t,cam){
    snow(visitors)
    counts.clear()
    for(const models of props.values())for(const model of models)model.visible=false
    for(const {state,actor,occupied} of visitors){
      const {at,age,effectWeight:w}=state
      const models=props.get(at)
      if(!models||w<=.01||state.craft?.blend===1)continue
      const index=counts.get(at)??0
      counts.set(at,index+1)
      if(!models[index]){
        models[index]=models[0].clone()
        world.add(models[index])
      }
      const model=models[index]
      model.visible=true
      actor.palm(occupied?-occupied:1,model.position)
      if(!occupied)model.position.lerp(actor.palm(-1,other),.5)
      world.worldToLocal(model.position)
      const scale=actor.root.scale.y
      model.scale.setScalar(scale*w*(1-(state.craft?.blend??0))*(occupied?.83:1))
      const tilt=at==='chart'?.31:at==='scope'?-.22:at==='library'?-.35:0
      model.rotation.set(tilt,state.yaw,.037*Math.sin(age*3),'YXZ')
      model.position.y+=scale*(at==='cafe'?.065:at==='flowers'?.087:at==='chart'?.052:.023)
      if(at==='sled'){
        const u=Math.max(0,Math.min(1,(age/state.activity.duration-.66)/.19))
        const toss=u*u*(3-2*u)
        const left=state.position[0]<-1.8
        other.set(left?-1.47:-1.01,left?1.45:1.36,left?-17.62:-17.69)
        model.position.lerp(other,toss)
        model.position.y+=1.5*u*(1-u)
        model.rotation.y+=(.14-state.yaw)*toss
      }
      if(at==='tea'){
        model.rotation.x-=.21*Math.max(0,Math.cos(age*3.18))
        model.children.at(-1).position.y=.022*Math.sin(age*3)
      }
      if(at==='library'){
        const u=(age/2.45)%1
        model.children.at(-1).rotation.y=.38+2.38*(u*u*(3-2*u))
      }
    }
    for(const heart of hearts)if(heart)heart.visible=false
    for(const [i,m] of meetings.entries()){
      if(m.social.activity==='snow')continue
      const u=(m.social.age-1.32)/2.36
      if(u<=0||u>=1)continue
      if(!hearts[i]){
        hearts[i]=new Mesh(geometry,new MeshBasicMaterial({toneMapped:false}))
        world.add(hearts[i])
      }
      const heart=hearts[i],a=m.position,b=m.social.other
      heart.visible=true
      heart.material.color.set(m.social.tint??'#ff90b5')
      heart.position.set((a[0]+b[0])/2,(a[1]+b[1])/2+1.7+.76*u,(a[2]+b[2])/2)
      heart.scale.setScalar(1.22*Math.sin(Math.PI*u)**.55)
      heart.quaternion.copy(cam.quaternion)
      heart.rotateZ(.14*Math.sin(t*6))
    }
  }
}
