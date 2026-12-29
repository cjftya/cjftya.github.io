// Static furniture stays in the land batch, clear of both stage entrances.
export function seating({land,group,box,ball,wood,dark,snow,gold}){
  function bench(x,y,z,yaw,tint){
    const g=group(land,x,y,z)
    g.rotation.y=yaw
    for(const s of [-1,1]){
      for(const k of [-1,1])box(g,dark,s*.78,.21,k*.19,.085,.42,.095)
      box(g,dark,s*.78,.65,-.22,.086,.67,.085)
      ball(g,gold,s*.78,1,-.22,.072,.08,.072)
      box(g,wood,s*.9,.59,0,.09,.065,.58)
      box(g,dark,s*.9,.49,.18,.067,.22,.065)
    }
    for(const k of [-1,0,1])box(g,wood,0,.39,k*.2,1.98,.089,.184)
    for(const y of [.65,.845])box(g,tint,0,y,-.245,1.86,.17,.077)
    box(g,snow,0,.95,-.246,1.92,.06,.11)
    for(const x of [-.44,.44])box(g,tint,x,.461,0,.78,.064,.5)
    box(g,gold,0,.75,-.19,.14,.14,.04).rotation.z=Math.PI/4
  }
  for(const s of [-1,1]){
    bench(2.74*s,.78,18.67,Math.PI+s*.28,0x8f4069)
    bench(5.95*s,.78,16.68,-s*1.93,0x574579)
  }
  bench(-3.97,.17,7.86,2.63,0x984b46)
  bench(-21.45,1.02,4.17,Math.PI,0x387675)
}
