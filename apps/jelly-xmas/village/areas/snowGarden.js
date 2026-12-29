// A small landing beyond the west shops. Keep the central fork and two bays clear.
export function snowGarden({land,group,terrace,box,cone,beam,ball,wood,dark,snow,gold,hot,twinkle,garland,lamp}){
  terrace(-24.6,1.02,13.25,5.15,3.8,3.6)
  const shop=group(land,-26.65,1.02,11.91)
  const red=0xaf2547,green=0x146058
  box(shop,wood,0,1,-.51,3.02,2,.2)
  box(shop,'#ffcd7a',0,1.19,-.38,2.55,1.16,.06)
  for(const i of [-1,0,1])box(shop,dark,i*.81,1.21,-.32,.06,1.22,.06)
  box(shop,green,0,.34,.4,2.98,.68,.69)
  box(shop,gold,0,.69,.4,3.07,.07,.76)
  for(const s of [-1,1]){
    box(shop,red,s*1.4,1,.15,.15,2,.15)
    box(shop,green,s*.84,2.43,0,2.04,.21,1.9).rotation.z=-s*.5
    box(shop,snow,s*.89,2.56,0,2.12,.17,1.96).rotation.z=-s*.5
    for(let i=0;i<3;i++){
      const x=s*(.53+.34*i),h=.24+i*.056
      box(shop,[red,green,0xb576cd][i],x,.72+h/2,.4,.28,h,.32)
      box(shop,gold,x,.73+h/2,.4,.062,h+.025,.33)
      box(shop,gold,x,.72+h,.4,.31,.036,.36)
    }
  }
  garland([-28,3.07,12.7],[-25.3,3.07,12.7],.28,7)
  const arbor=group(land,-22.45,1.02,12.68)
  const at=a=>[1.47*Math.cos(a),.22+2.48*Math.sin(a),0]
  for(let i=0;i<16;i++){
    const a=i*Math.PI/16
    beam(arbor,green,at(a),at(a+Math.PI/16),.135)
    ball(arbor,i%2?hot:gold,...at(a),.09)
    if(i%4===0)twinkle(arbor,'#ffc57e',...at(a),.64,.55)
  }
  for(const s of [-1,1]){
    box(arbor,wood,s*1.47,.12,0,.25,.26,.28)
    for(let i=0;i<7;i++){
      const x=s*(1.44+.33*Math.sin(i*2)),z=.36+i*.258,y=.23+.21*Math.sin(i*4)**2
      beam(arbor,green,[x,0,z],[x,y,z],.038)
      const flower=group(arbor,x,y,z)
      for(let k=0;k<5;k++){
        const a=k*Math.PI*.4
        ball(flower,i%2?0xffb8dc:0xb1dcff,.107*Math.cos(a),.08*Math.sin(a),.056*Math.sin(a),.083)
      }
      ball(flower,hot,0,0,.048,.073)
    }
  }
  for(let i=0;i<6;i++){
    const a=i*Math.PI/3
    beam(arbor,hot,[0,2.54,.14],[.33*Math.sin(a),2.54+.33*Math.cos(a),.14],.047)
  }
  lamp(-24.6,1.02,15.32)
  lamp(-28.35,1.02,15.03)
}
