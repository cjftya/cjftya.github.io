export function winterLights({snowman,resident,world,snow,pool,group,land,crystal,crystalLight}){
  snowman(14.17,2.18,-10.14,3.62)
  resident(world,11.88,2.18,-10.99,snow,2.32,.76)
  pool(-1.49,.568,-17.59,2.24,0xff903a,.62,true)
  pool(1.05,.57,-17.21,1.69,0xff982c,.57,true)
  for(const [x,y,z] of [[-3.67,.54,-17.12],[2.21,.55,-16.77],[9.01,2.17,-9.99],[-11.23,.54,-14.74],[.26,4.45,-9.54],[-12.93,3.71,-7.07],[5.97,5.1,-8.09]]){
   for(let i=-1;i<=1;i++){
    const q=group(land,x+.25*i,y,z+.104*i)
    q.rotation.z=-i*.36
    const h=i?.52:.87
    crystal(q,h,.196,i===0?1:i<0?0:2)
   }
   crystalLight(x,y,z,0,1.95)
  }
}
