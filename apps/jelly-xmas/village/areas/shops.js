// Three open counters with scalloped awnings and distinct silhouettes.
export function shops({land,group,box,ball,cone,beam,stone,wood,dark,snow,gold,hot,twinkle,pine,pool,lamp,garland}){
  const y=1.02
  for(const [i,x] of [-27.4,-24,-20.6].entries()){
    const p=group(land,x,y,.04)
    const tint=[0xe85783,0x499acc,0x9466bc][i]
    // Mark two standing bays with matched brass inlays at each counter.
    if(i<2)for(const dx of [0,1.36]){
      const mat=group(p,dx,.05,dx?2.01:2.17)
      box(mat,gold,0,0,0,1.23,.025,1.02)
      box(mat,tint,0,.016,0,1.15,.024,.94)
      for(const side of [-1,1])box(mat,snow,side*.47,.031,0,.024,.01,.85)
    }
    const light=['#ffafba','#93ecff','#f3baff'][i]
    box(p,wood,0,1.02,-.61,2.82,2.03,.15)
    box(p,'#ffda88',0,1.42,-.515,2.55,1.18,.045)
    for(let k=-2;k<=2;k++)box(p,dark,k*.48,1.42,-.46,.045,1.23,.06)
    for(const s of [-1,1]){
      box(p,dark,1.32*s,1.23,.48,.115,2.46,.12)
      box(p,wood,0,2.48,s*.55,3.1,.15,1.32).rotation.x=s*.46
      box(p,snow,0,2.58,s*.55,3.15,.13,1.31).rotation.x=s*.46
      ball(p,light,s*1.26,1.9,.51,.127,.18,.127)
      twinkle(p,light,s*1.26,1.9,.51,1.51,.75)
    }
    for(let j=-5;j<=5;j++){
      const X=j*.28,c=j%2?tint:0xffe6c1
      box(p,c,X,2.34,.94,.282,.106,.8).rotation.x=.45
      stone(p,c,X,2.12,1.3,.154,.173,.072)
    }
    box(p,tint,0,.427,.46,2.64,.83,.71)
    for(const h of [.14,.75])box(p,gold,0,h,.825,2.61,.037,.044)
    box(p,wood,0,.88,.49,2.92,.14,.97)
    for(let j=-2;j<=2;j++){
      const X=j*.47
      if(i===0){
        cone(p,0xe45679,X,1.1,.55,.13,.31,.165,9)
        for(let u=-1;u<=1;u++)beam(p,0xf5a54a,[X,1.17,.55],[X+.13*u,1.63-.08*Math.abs(u),.56],.082)
      }else if(i===1){
        cone(p,0xe8aa51,X,1.15,.55,.034,.4,.16,8)
        ball(p,[0xf998bc,0x9ceadb,0xfff4ce][(j+2)%3],X,1.4,.55,.187)
        ball(p,0xe93466,X,1.58,.55,.065)
      }else{
        cone(p,0x4a8769,X,1.063,.55,.119,.24,.17)
        for(let u=-1;u<=1;u++){
          const top=[X+.117*u,1.62-.153*Math.abs(u),.58]
          beam(p,0x416947,[X,1.14,.55],top,.028)
          stone(p,u?0xc473fa:0xffb4d9,...top,.12,.12,.104)
        }
      }
    }
    ball(p,tint,0,2.72,1.12,.46,.456,.1)
    for(let j=0;j<6;j++)stone(p,hot,.2*Math.cos(j*1.047),2.72+.2*Math.sin(j*1.047),1.23,.082,.082,.06)
    ball(p,gold,0,2.72,1.24,.114)
    pool(x,y+.04,1,2.62,0xffaf65,.51,true)
  }
  const piano=group(land,-27.35,y,5.67)
  piano.rotation.y=Math.PI
  box(piano,0x34274f,0,.74,0,2.42,1.48,.72)
  box(piano,snow,0,1.52,0,2.51,.1,.81)
  for(let i=0;i<18;i++){
    if(i!==7&&i!==10)box(piano,0xfff6e0,(i-8.5)*.12,.91,.48,.115,.075,.37)
    if(i%7!==2&&i%7!==6)box(piano,dark,(i-8)*.12,.98,.416,.065,.08,.2)
  }
  for(const x of [-.87,.87]){
    cone(piano,hot,x,1.79,0,.11,.46,.11)
    twinkle(piano,gold,x,2.05,0,1.15)
  }
  for(const [x,z,h] of [[-29.6,3.72,2.5],[-28.75,5.3,2],[-26,-2.1,3.95],[-22,-2.2,3.58],[-24.5,8.15,2.05],[-25.8,8,2.9]])pine(x,y,z,h)
  garland([-28.7,3.95,.3],[-24,4.22,.4],.33,9)
  garland([-24,4.22,.4],[-19.31,3.95,.3],.33,9)
  lamp(-25.55,y,5.05);lamp(-21.5,y,5.3)
}
