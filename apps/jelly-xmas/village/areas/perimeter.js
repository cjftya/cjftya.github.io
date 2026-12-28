const {sin,cos,PI:pi}=Math
export function perimeter({rail,land,snow,stone,ball,cone,pine,r}){
  rail(-15.93,3.7,-1.63,2,-.058)
  rail(-11.96,3.7,-2.14,2,-.16)
  rail(13.34,2.17,-4.36,4,.46)
  rail(9.86,2.17,-5.78,2,-.45)
  rail(-7.83,1.32,-12.17,3,.17)
  rail(4.1,1.14,-12.02,4,-.07)
  rail(13.03,.58,5.62,4,.29)
  rail(-15.71,1.04,6.75,4,.02)
  for(let [x,y,z] of [[13.73,.57,5.09],[-14.35,1.04,6.1],[10.06,2.18,-6.18],[-11.52,3.72,-2.02],[2.46,1.14,-15.42]]){
   for(let i=0;i<6;i++){
   let u=i*.18
   stone(land,0x897cbd,x+u,y+.094,z,.21,.126+r()*.23,.21)
   ball(land,snow,x+u,y+.274,z,.211,.143,.22)
   }
  }
  for(let i=0;i<54;i++){
   const a=i*2*pi/54,x=18.68*cos(a),z=-2.1+15.61*sin(a)
   const h=(.49+.61*r())*(z>10||Math.abs(x)>15?.47:1)
   stone(land,0x635794,x,-.53,z,1.82,h,1.35)
   stone(land,snow,x,-.51+h*.79,z,1.64,.33,1.11)
   // Stagger the exposed edge below the walking surface.
   const X=20.08*cos(a),Z=-2.1+16.67*sin(a),drop=1.3+.57*cos(i*2.37)
   stone(land,i%3?0x514083:0x443764,X,-1.08-drop,Z,1.75,drop+.31,1.42).rotation.y=a*.71
   if(i%4!==1){
    stone(land,snow,X,-.86+.129*sin(i),Z,1.63,.27+.1*cos(i),1.24).rotation.y=a*.71
    for(let j=0;j<3;j++){
     const length=.34+.27*cos(i+2*j)
     cone(land,0x9ab4ee,X+1.15*cos(a)-.29*j*sin(a),-.9-length*.5,Z+.95*sin(a)+.29*j*cos(a),.006,length,.075,5)
    }
   }
  }
  for(let [x,y,z,h] of [[-13.21,.32,8.55,2.12],[-12.06,.34,9.57,3.27],[13.6,.32,8.53,3.22],[10.69,.33,10,2.73],[9.21,.32,9.04,1.73],[-9.55,.32,9.61,1.94],[-12.79,1.03,6.9,1.69],[14.97,.61,4.87,2.15],[-8.6,1.32,-15.52,1.8],[1.88,1.15,-15.75,1.78]])pine(x,y,z,h)
}
