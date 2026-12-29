import {slopeHeight,slopeLength} from '../winterPaths.js'
import {rail} from '../rail.js'

export function resort({land,group,box,beam,fineBeam=beam,cone,ball,stone,wood,dark,gold,hot,twinkle,lamp,snow,terrace,garland}){
  const teal=0x147076,red=0xc02b47
  // A teal rink with a gap in the rail on the approach from the bridge.
  terrace(12.45,.45,18.43,3.83,3.62)
  const rink=group(land,12.45,.45,18.43)
  for(const [r,y,c] of [[3.08,-.021,teal],[2.96,-.012,snow],[2.86,-.004,0x8dd4ef]]){
    cone(rink,c,0,y,0,r,.086,r,48)
  }
  for(const r of [1.29,2.39])for(let i=0;i<36;i++){
    const p=j=>[r*Math.cos(j*Math.PI/18),.041,r*Math.sin(j*Math.PI/18)]
    beam(rink,0xd3f5ff,p(i),p(i+1),.015)
  }
  for(let i=0;i<24;i++){
    const a=i*Math.PI/12
    if(i>=18&&i<=22)continue
    const post=group(rink,3.07*Math.cos(a),0,3.07*Math.sin(a))
    post.rotation.y=-a
    box(post,teal,0,.22,0,.125,.42,.81)
    box(post,snow,0,.44,0,.16,.061,.812)
    if(i%3===0)ball(post,hot,0,.51,0,.083)
  }
  // The sled returns on the same reserved lane. Height follows slopeHeight().
  terrace(20.42,.45,17.98,3.65,4.18)
  const run=group(land,20.42,.49,16.3)
  for(let j=0;j<24;j++){
    const a=j/24,b=(j+1)/24,y=slopeHeight(a),next=slopeHeight(b)
    const section=group(run,0,(y+next)/2,slopeLength*(a+b)/2)
    section.rotation.x=-Math.atan2(next-y,slopeLength/24)
    const len=Math.hypot(slopeLength/24,next-y)+.004
    box(section,snow,0,-.061,0,3.04,.122,len)
    for(const s of [-1,1]){
      for(const lane of [-.68,.68])box(section,0xafccf5,lane+s*.32,.001,0,.077,.007,len+.006)
      const stripe=j%4<2
      box(section,stripe?teal:red,s*1.48,.04,0,stripe?.112:.1,stripe?.17:.16,len+.012)
    }
    box(run,0x959acb,0,(y-.17)/2,slopeLength*(a+b)/2,3.0,y+.16,.17)
  }
  for(const s of [-1,1]){
    const x=1.69*s
    box(run,wood,x,1.72,0,.105,3.45,.105)
    ball(run,hot,x,3.52,0,.12)
    for(let j=1;j<4;j++)box(run,wood,x,.55,j,.092,1.1,.092)
  }
  garland([18.73,3.97,16.3],[22.11,3.97,16.3],.34,8)
  // Sheltered outdoor foot bath and campsite have separate entries.
  terrace(24.36,.57,10,5.43,4.21)
  const bath=group(land,22.05,.57,11.74)
  cone(bath,0x62ccd9,0,.10,0,1.42,.19,1.42,28).scale.z=.77
  for(let i=0;i<20;i++){
    const a=i*Math.PI/10
    if(i>=14&&i<=16)continue
    stone(bath,i%2?0x706386:0x8e809b,1.39*Math.cos(a),.14,1.02*Math.sin(a),.32,.263,.292)
    if(i%3===0)stone(bath,snow,1.39*Math.cos(a),.34,1.02*Math.sin(a),.26,.079,.23)
  }
  box(bath,wood,0,.093,-1.08,1.54,.17,.53)
  for(let i=0;i<14;i++){
    const x=-1.55+.24*i
    cone(bath,0x336158,x,.74,-2.99,.122,1.42+.24*Math.cos(i),.12)
    box(bath,wood,x,.98,-2.85,.245,.1,.09)
  }
  const fire=group(land,26,.57,9.24)
  for(let i=0;i<10;i++)stone(fire,0x745273,.52*Math.cos(i*.628),.1,.52*Math.sin(i*.628),.21,.15,.17)
  for(const s of [-1,1]){
    beam(fire,wood,[-.39,.19,s*.34],[.39,.21,-s*.34],.15)
    cone(fire,'#ff7e46',s*.17,.48,0,.23,.62,.021)
    const tent=group(fire,s*.75,1,-1.22)
    tent.rotation.z=s*.65
    box(tent,s>0?red:teal,0,0,0,.142,2.55,1.87+s*.016)
    box(tent,gold,0,0,1,.149,2.58,.061)
  }
  cone(fire,hot,0,.63,0,.22,.99,.02)
  twinkle(fire,'#ff923c',0,.54,0,2.28,.78)
  lamp(28,.57,10.36)
  lamp(20.32,.57,10.22)
  // Low snowy evergreens and marker flags leave both activity lanes unobstructed.
  for(const [x,y,z,h] of [[18.45,.45,18.2,1.68],[22.34,.45,17.47,2.2],[22.2,.45,19.04,1.24],
    [26.74,.57,12.19,1.76],[27.68,.57,11.52,1.16],[20.49,.57,9.48,1.39],
    [10.3,.45,16.66,1.58],[-28.7,1.02,12.78,1.74],[-21.27,1.02,11.92,1.36]]){
    const tree=group(land,x,y,z)
    tree.scale.setScalar(h)
    for(let i=0;i<3;i++){
      const r=.36-.075*i
      cone(tree,teal,0,.37+.23*i,0,r,.5)
      cone(tree,snow,0,.425+.23*i,0,r*.94,.48)
    }
    ball(tree,hot,0,1.14,0,.06)
  }
  for(const s of [-1,1]){
    const marker=group(land,20.42+1.57*s,.45,20.14)
    box(marker,wood,0,.55,0,.043,1.1,.043)
    box(marker,red,.19*s,.92,0,.38,.22,.046)
    box(marker,hot,.19*s,.92,.031,.053,.2,.012)
    ball(marker,gold,0,1.13,0,.058)
  }
  // Narrow sky railway. The rails are scenery and are never reserved as a walking route.
  terrace(30.83,1.02,-6.67,2.37,2.7)
  const depot=group(land,30.75,1.02,-6.67)
  box(depot,wood,0,-.035,0,2.68,.141,3.98)
  for(const s of [-1,1]){
    box(depot,teal,-.59,1.32,s*1.66,.17,2.64,.17)
    ball(depot,hot,-.59,2.24,s*1.66,.21)
    const roof=group(depot,-.46+s*.64,2.79,0)
    roof.rotation.z=-s*.33
    box(roof,red,0,0,0,1.4,.146,4.11)
    box(roof,snow,0,.13,0,1.42,.17,4.12)
  }
  box(depot,gold,1.27,.048,0,.105,.018,3.8)
  for(let i=0;i<192;i++){
    const left=rail(i/192),right=rail((i+1)/192)
    const yaw=Math.atan2(right[0]-left[0],right[2]-left[2])
    const point=(p,d)=>[p[0]+d*Math.cos(yaw),p[1],p[2]-d*Math.sin(yaw)]
    for(const s of [-1,1])fineBeam(land,gold,point(left,s*.29),point(right,s*.29),.052)
    beam(land,dark,point(left,-.42),point(left,.42),.097)
    // Short cantilevered ice piers float with the island. The footpaths
    // below the elevated loop remain clear even at the western landing.
    if(i%12===0&&i!==0){
      const pier=group(land,...left)
      pier.rotation.y=yaw
      box(pier,teal,0,-.15,0,1.15,.23,.33)
      for(const side of [-1,1]){
        beam(pier,wood,[side*.36,-.21,0],[side*.36,-.83,side*1.02],.084)
        beam(pier,gold,[0,-.8,0],[side*.44,-.19,0],.068)
      }
      cone(pier,teal,0,-.65,0,.22,.92,.17,6)
      cone(pier,gold,0,-1.06,0,.3,.12,.32,6)
      cone(pier,0x8cbde4,0,-1.45,0,.013,.72,.28,6)
      ball(pier,hot,0,-1.82,0,.084)
    }
    if(i%6===0)ball(land,hot,...left,.083)
  }
}
