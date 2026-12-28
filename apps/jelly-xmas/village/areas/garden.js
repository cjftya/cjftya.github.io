export function garden({land,group,box,cone,beam,ball,stone,wood,dark,hot,gold,glow,twinkle,snow,lamp,pine,surface}){
  const y=.54,red=0xc53742
  // A flared two-tier roof, open on all sides.
  const p=group(land,0,y,-21.36)
  for(const s of [-1,1])for(const k of [-1,1]){
    const x=1.88*s,z=1.32*k
    cone(p,red,x,1.52,z,.135,3.04,.121)
    for(const h of [.18,2.82])cone(p,gold,x,h,z,.18,.15,.18)
    const q=group(p,x*1.16,2.27,z*1.27)
    box(q,wood,0,.56,0,.035,.69,.035)
    ball(q,'#ff6845',0,0,0,.215,.324,.215)
    for(const h of [-.26,.26])cone(q,gold,0,h,0,.167,.075,.167)
    twinkle(q,'#ffa45a',0,0,0,1.73,.86)
  }
  for(const [h,w,d] of [[3,2.78,2.13],[3.96,1.64,1.26]]){
    const ring=(r,v,bend)=>Array.from({length:32},(_,j)=>{
      const a=j*Math.PI/16,x=Math.cos(a),z=Math.sin(a),f=r/Math.max(Math.abs(x),Math.abs(z))
      return [x*f*w,h+v+bend*(x*z*2)**4,z*f*d]
    })
    surface(p,0x214b61,[ring(0,-.14,0),ring(1,-.1,.38),ring(1,0,.38),ring(.53,.42,.03),ring(.02,1.11,0)])
    surface(p,snow,[ring(.99,.031,.38),ring(.52,.49,.05),ring(0,1.18,0)])
    surface(p,gold,[ring(1.003,-.105,.38),ring(1.003,-.047,.38)])
  }
  ball(p,gold,0,5.26,0,.17,.26,.17)
  for(const s of [-1,1]){
    const tree=group(land,s*4.21,y,-21.33)
    beam(tree,wood,[0,0,0],[.24*s,2.34,0],.27)
    for(let j=0;j<9;j++){
      const a=j*2.4,x=1.27*Math.sin(a),z=1.07*Math.cos(a),h=2.46+j%3*.47
      beam(tree,wood,[0,1.42,0],[x,h,z],.092)
      stone(tree,[0xfd98bc,0xef79ac,0xffbacf][j%3],x,h,z,.885,.667,.842)
      stone(tree,snow,x,h+.391,z,.728,.362,.72)
      twinkle(tree,'#ff96bc',x,h-.51,z,.83,.8)
    }
    lamp(s*2.74,y,-25.58)
    pine(7.87*s,y,-22.3,2.96)
  }
  const tea=group(land,5.39,y,-26.21)
  box(tea,wood,0,.47,0,2.68,.94,.93)
  box(tea,red,0,.99,0,2.91,.082,1.09)
  for(let j=-1;j<=1;j++){
    cone(tea,0xe9b464,j*.76,1.159,0,.35,.26,.35,12)
    for(let k=-1;k<=1;k++)ball(tea,0xffebbb,j*.76+.159*k,1.31,.094*k,.132,.142,.16)
    glow(tea,hot,j*.76,1.65,0,.72,.28)
  }
  for(const x of [-6.2,-4.8]){
    cone(land,wood,x,y+.92,-21.21,.09,1.84,.09)
    beam(land,gold,[x-.27,y+.91,-21.22],[x+.27,y+.91,-21.22],.093)
  }
  for(let j=0;j<8;j++){
    const x=-6.92+.23*j,h=2.28+.73*Math.cos(4*j)
    cone(land,0x337357,x,y+h*.5,-21.98,.063,h,.067)
    for(const k of [-1,1])stone(land,0x4a917a,x+.23*k,y+h-.41,-21.98,.39,.117,.125).rotation.z=k*.51
  }
  const scope=group(land,-5.36,y,-26.34)
  for(const x of [-.56,.56,0])beam(scope,dark,[x,0,x?.34:-.59],[0,1.29,0],.087)
  const tube=group(scope,0,1.36,0)
  tube.rotation.z=-1.04
  cone(tube,0x38558c,0,0,0,.13,1.55,.297,12)
  for(const v of [-.68,.53,.78])cone(tube,gold,0,v,0,v<0?.16:.303,.094,v<0?.16:.303,12)
}
