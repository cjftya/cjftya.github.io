// Shared by terrain, travel and particle trails. No renderer dependencies.
export const smooth=x=>{const u=Math.max(0,Math.min(1,x));return u*u*(3-2*u)}

export const slopeLength=3.9,slopeRise=1.1
export const slopeHeight=u=>slopeRise*(1-smooth(u))
export const slopePitch=u=>Math.atan(slopeRise*6*u*(1-u)/slopeLength)

export function skatePath(t,lane,paired,x,z,out){
  const u=smooth((t-1)/12),a=u*2*Math.PI,r=1.53*Math.sin(Math.PI*u),side=lane?1:-1
  if(paired){
    out[0]=12.45+side*.7*Math.cos(a)+.84*Math.sin(2*a)
    out[2]=18.43-side*.7*Math.sin(a)+1.1*Math.sin(a)
  }else{
    out[0]=x+side*.83*r*Math.sin(a)**2
    out[2]=z+r*Math.cos(a)
  }
  return a
}
