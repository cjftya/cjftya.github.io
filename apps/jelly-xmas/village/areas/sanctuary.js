export function sanctuary({land,group,box,cone,beam,ball,stone,crystal,crystalLight,pine,twinkle,glow,pool,lamp,gold,snow,wood,dark}){
  const y=.57
  for(const [x,z,c,h] of [[21.7,-4.25,0x874a88,3.1],[25.8,-4.25,0x394a99,3.83]]){
    const p=group(land,x,y,z)
    cone(p,0xb39cce,0,h/2,0,1.2,h,1,8)
    for(let i=0;i<8;i++){
      const q=group(p);q.rotation.y=i*Math.PI/4
      const light=i%2?'#ffc380':'#9cefff'
      box(q,dark,0,1.32,1.008,.64,1.75,.15)
      box(q,light,0,1.32,1.092,.465,1.58,.045)
      ball(q,light,0,2.08,1.085,.233,.295,.04)
      box(q,dark,0,1.33,1.12,.039,1.69,.04)
      box(q,dark,0,1.69,1.12,.48,.049,.04)
      if(i%2===0)twinkle(q,light,0,1.72,1.16,1.73,.43)
    }
    cone(p,c,0,h+.67,0,1.57,1.85,.04,8)
    cone(p,snow,0,h+1.013,0,1.198,1.54,.024,8)
    cone(p,gold,0,h-.194,0,1.48,.066,1.49,8)
    ball(p,gold,0,h+1.93,0,.163)
    if(x>24){
      box(p,gold,0,h+2.31,0,.107,.94,.11)
      box(p,gold,0,h+2.48,0,.65,.114,.11)
    }else{
      const moon=group(p,0,h+2.27,0)
      for(let j=0;j<11;j++){
        const a=.9+j*.44,b=a+.44
        beam(moon,'#fff9bd',[.41*Math.cos(a),.41*Math.sin(a),0],[.41*Math.cos(b),.41*Math.sin(b),0],.054+.109*Math.sin(j*.314))
      }
    }
    glow(p,'#ffbd69',0,h+2.16,0,2.9,.54)
  }
  for(const [x,z,r,tint] of [[27.8,-.43,1.61,'#bc91ff'],[24.5,3.13,1.48,'#50dafa']]){
    const g=group(land,x,y,z)
    cone(g,0x686690,0,.165,0,r,.33,r,20)
    cone(g,tint,0,.332,0,r*.93,.024,r*.93,20)
    for(let j=0;j<18;j++){
      const a=j*Math.PI/9
      stone(g,j%3?snow:0x9a85ce,r*Math.cos(a),.335,r*Math.sin(a),.31,.153,.319)
    }
    for(let i=0;i<12;i++){
      const a=i*2.4
      ball(g,'#cfffff',Math.sin(a)*.89,.362+i%4*.073,Math.cos(a)*.78,.084+i%3*.038)
    }
    if(x<26){
      for(let j=-1;j<=1;j++)crystal(group(g,j*.36,.36,0),j?1.03:1.87,.267,1)
      crystalLight(x,y+.41,z,1,3.6)
    }else for(let j=0;j<4;j++)glow(g,'#ffcaff',Math.cos(j*2),.74+j*.22,.02,1.62,.28)
    pool(x,y+.04,z,r*1.72,0x9767ff,.48,true)
  }
  const desk=group(land,21.36,y,1.65)
  for(const x of [-.83,.83])box(desk,wood,x,.47,0,.13,.94,.61)
  box(desk,wood,0,.96,0,2.16,.14,.85)
  box(desk,0xf1d09a,0,1.05,0,1.55,.052,.73)
  for(const x of [-.82,.82])cone(desk,0xd14e59,x,1.41,0,.12,.71,.11)
  for(const [x,z,h] of [[28,-3.7,2.9],[29.35,-2.46,2.5],[19.7,-3.71,2.7],[26.81,3.42,2.66],[27.89,2.53,1.87]])pine(x,y,z,h)
  lamp(24.53,y,-3.14);lamp(22.32,y,2.13)
}
