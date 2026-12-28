export function festival({group,land,box,cone,beam,ball,stone,gold,hot,snow,garland,twinkle,pine,lamp}){
  const p=group(land,0,.78,14.83)
  // Flush floor. Centre and side entrances stay clear.
  cone(p,0x704873,0,-.037,0,1,.126,1,48).scale.set(6.82,1,3.78)
  cone(p,gold,0,.035,0,1,.021,1,48).scale.set(6.57,1,3.55)
  cone(p,0x594078,0,.05,0,1,.016,1,48).scale.set(6.5,1,3.49)
  for(let j=0;j<48;j++){
    const a=j*Math.PI/24
    stone(p,j%3?hot:'#f7aaf8',6.21*Math.sin(a),.068,3.27*Math.cos(a),.066,.021,.066)
  }
  for(let j=0;j<12;j++){
    const spoke=group(p)
    spoke.rotation.y=j*Math.PI/6
    box(spoke,0xba91c4,0,.061,1.27,.046,.006,2.44)
    for(const s of [-1,1])box(spoke,0xba91c4,s*.215,.061,1.92,.048,.006,.65).rotation.y=s*.742
  }
  for(const s of [-1,1]){
    const x=s*5.53,z=12.27
    for(const dx of [-.27,.27])cone(land,0x3a3059,x+dx,1.99,z,.09,3.7,.09)
    for(let j=0;j<6;j++)beam(land,gold,[x-.27,.31+j*.55,z],[x+.27,.86+j*.55,z],.055)
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4
      stone(land,i%2?hot:gold,x+.43*Math.sin(a),4+.43*Math.cos(a),z,.095,.095,.095)
    }
    ball(land,hot,x,4,z,.224);twinkle(land,'#ffab56',x,4,z,2.51,.88)
    pine(6.58*s,.78,12.07,2.32)
    lamp(5.79*s,.78,17.88)
    garland([x,3.67,z],[s*1.63,3.68,11.64],.58,10)
    cone(land,0x433656,s*1.63,1.93,11.64,.058,3.59,.058)
  }
  garland([-1.63,3.68,11.64],[1.63,3.68,11.64],.34,8)
}
