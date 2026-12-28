export function sled({group,land,gold,dark,wood,snow,beam,box,ball,parcel,resident,world}){
  const sled=group(land,-1.41,.55,-17.63)
  sled.rotation.y=.14
  for(let k of [-1,1]){
   const z=.326*k
   beam(sled,gold,[-.94,.064,z],[.85,.064,z],.083)
   beam(sled,gold,[.85,.064,z],[1.08,.286,z],.085)
   ball(sled,gold,1.08,.286,z,.068)
   for(let i of [-1,1])box(sled,dark,i*.49,.175,z,.092,.25,.079)
   box(sled,0xc52540,-.085,.449,z,1.54,.332,.104)
   box(sled,gold,-.085,.623,z,1.55,.049,.118)
  }
  box(sled,wood,-.05,.296,0,1.66,.1,.72)
  box(sled,0xb52242,-.841,.58,0,.115,.65,.733)
  for(const [x,z,y,w,c] of [[-.511,0,.346,.535,0x217779],[.013,0,.346,.456,0xf1754c],[-.493,0,.883,.307,0xc81d49],[.435,0,.346,.363,0x7148be]]){
   parcel(sled,x,y+w/2,z,w)
   box(sled,c,x,y+w/2,z,w,w,w)
   box(sled,gold,x,y+w/2,z,.069,w+.015,w+.012)
   box(sled,gold,x,y+w/2,z,w+.012,w+.01,.07)
   for(let k of [-1,1])ball(sled,gold,x+k*.062,y+w+.041,z,.09,.047,.038).rotation.z=k*.43
  }
  resident(world,-3.08,.56,-17.68,snow,2.49,.82,[-.12,-.31,.36])
  resident(world,-.44,.56,-16.66,0xffc28e,-2.18,.69)
}
