// The platform and train share one track. The angle runs clockwise from the east.
const start=Math.asin(-3.67/26.6)
export const smooth=x=>{const u=Math.max(0,Math.min(1,x));return u*u*(3-2*u)}
export function rail(u){
  const a=start+2*Math.PI*u
  const height=1.01+5.25*smooth(Math.min(u,1-u)/.144)
  return [32.65*Math.cos(a),height,-3+26.6*Math.sin(a)]
}
export function trainAt(age){
  const u=Math.min(1,Math.max(0,(age-3)/38))
  // Constant cruise with quadratic acceleration and braking.
  const f=(u<.08?u*u/.16:u>.92?.92-(1-u)**2/.16:u-.04)/.92
  const a=start+2*Math.PI*f
  return {point:rail(f),yaw:Math.atan2(-32.65*Math.sin(a),26.6*Math.cos(a)),
    board:smooth((age-1)/1.6)*smooth((43-age)/1.6),f}
}
