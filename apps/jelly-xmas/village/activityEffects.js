// Only scenery that changes during a visit stays outside the static mesh batch.
export function createActivityEffects({world,group,box,ball,pool,combinePet}){
  const colors={honeyz:[0xff96c4,0xffd780],acaxia:[0xa598ff,0x86ecff],lymslt:[0xb4ff87,0xffbaa4]}
  const stage=[-1,1].map(s=>pool(s*1.44,.86,14.45,2.47,s>0?0xff77ae:0x8ffeff,0,true))
  const keys=[-1,1].map(s=>box(world,0xfff6e0,-27.35+s*.18,1.93,5.19,.115,.075,.37))
  const notes=Array.from({length:4},(_,i)=>{
    const g=group(world),c=i%2?'#ffca5b':'#76edff'
    ball(g,c,0,0,0,.096,.068,.055)
    box(g,c,.078,.134,0,.035,.30,.04)
    box(g,c,.145,.24,0,.148,.069,.04).rotation.z=-.4
    combinePet(g)
    return g
  })
  const drops=Array.from({length:9},()=>ball(world,'#a8f5ff',0,0,0,.048,.068,.048))
  const pick=pool(-24,1.99,.61,.52,0xffe483,0,true)
  // Reuse small, unlit shapes. Only inhabited facilities animate.
  const particles=[]
  function scatter(id,n,color,x,y,z,drift){
    for(let i=0;i<n;i++){
      const node=ball(world,color,x,y,z,.03)
      particles.push({id,node,i,n,x,y,z,drift})
    }
  }
  scatter('camp',6,'#ffb659',-2.45,.77,5.5,'spark')
  scatter('spa',7,'#f9dafa',27.17,.94,-.39,'bubble')
  scatter('chapel',5,'#fff2ac',25.8,1.4,-2.82,'wish')
  scatter('dance',7,'#ffabbf',0,.89,-21.46,'petal')
  scatter('bamboo',5,'#a9de72',-5.54,.86,-23.64,'leaf')
  const ripple=pool(14.13,.86,-1.78,.91,0x88faff,0,true)
  const marker=ball(world,'#f45d67',21.36,1.703,1.65,.064)
  const lens=pool(-5.36,.623,-26.34,1.24,0x8cb6ff,0,true)
  return function update(active){
    const power=id=>active.get(id)?.effectWeight??0
    const age=id=>active.get(id)?.age??0
    for(const {id,node,i,n,x,y,z,drift} of particles){
      const w=power(id)
      node.visible=w>.01
      if(!node.visible)continue
      const a=age(id),u=(a*(drift==='spark'?.91:.43)+i/n)%1
      const phase=i*2.4+u*3.7
      const leaf=drift==='leaf'||drift==='petal'
      const radius=leaf?.7+.42*u:drift==='spark'?.19:.56
      const size=w*Math.sin(u*Math.PI)*(drift==='bubble'?.081:leaf?.054:.033)
      node.position.set(x+Math.sin(phase)*radius,y+u*(leaf?1.83:1.16),z+Math.cos(phase)*radius)
      node.scale.set(size,leaf?size*.39:size,leaf?size*1.47:size)
      node.rotation.set(phase,phase*2,i+u*5)
    }
    const wave=age('pond')%2/2
    ripple.scale.setScalar(.47+wave)
    ripple.material.opacity=.68*power('pond')*Math.sin(Math.PI*wave)
    marker.visible=power('chart')>.05
    marker.position.x=21.36+.51*Math.sin(age('chart')*1.67)
    marker.position.z=1.65+.18*Math.cos(age('chart')*3.34)
    lens.material.opacity=power('scope')*(.41+.29*Math.sin(age('scope')*3))
    stage.forEach((m,i)=>{
      const group=active.get('stage')?.ensemble?.group
      m.material.color.setHex((colors[group]??[0x8ffeff,0xff77ae])[i])
      const a=age('stage')*(group==='acaxia'?Math.PI:2*Math.PI)+i*Math.PI
      m.position.x=(i?1:-1)*(group?2+.85*Math.cos(a*.25):1.44)
      m.material.opacity=power('stage')*(.65+.33*Math.cos(a))
      m.position.z=14.6+.87*Math.sin(a*.5)
    })
    const t=age('piano')
    keys.forEach((key,i)=>{
      const down=power('piano')*Math.max(0,(i?-1:1)*Math.sin(t*7))
      key.position.y=1.93-.026*down
      key.rotation.x=-.096*down
    })
    notes.forEach((g,i)=>{
      g.visible=power('piano')>0
      if(!g.visible)return
      const u=(t*7/(4*Math.PI)+i/4)%1
      g.scale.setScalar(power('piano')*Math.sin(u*Math.PI))
      g.position.set(-27.35+(i%2?1:-1)*(.43+u*.52),2.27+u*1.83,5.15)
      g.rotation.z=.3*Math.cos(5*u+i)
    })
    pick.position.x=-24+.47*Math.round(2*Math.sin(age('ice')*2))
    pick.material.opacity=power('ice')
    drops.forEach((drop,i)=>{
      drop.visible=power('fountain')>0
      if(!drop.visible)return
      const u=((age('fountain')*7+4.6)/(2*Math.PI)+i*.024)%1
      drop.position.set(24.23+Math.sin(i*2.4)*(.08+.48*u),.98+(2.9+i*.33)*u*(1-u),2.05+u*.6)
      drop.scale.setScalar(.064*Math.sin(Math.PI*u)*power('fountain'))
    })
  }
}
