// Unit head spans chin (-.356) to crown (.607), by default. Designs may include a fitted hat in the crown.
export const sdFit=Object.freeze({
  heads:2.19,headScale:1,legFraction:.5,crown:.70,hemFraction:.29,projectionAllowance:.024
})
export function proportions(options={}){
  const {heads,headScale,legFraction,crown,hemFraction,projectionAllowance}={...sdFit,...options}
  if(![heads,headScale,legFraction,crown,projectionAllowance].every(Number.isFinite)||
    heads<=1||headScale<=0||crown<=0||legFraction<=0||legFraction>=1||
    (hemFraction!=null&&(!Number.isFinite(hemFraction)||hemFraction<=0||hemFraction>=1)))
    throw new RangeError('Invalid SD proportions')
  const headHeight=(crown+.356)*headScale
  const chin=headHeight*(heads-1)
  const height=chin+headHeight
  const neck=chin+.019*headScale
  // Solve the vertical scale from the two costume landmarks.
  const torsoScale=hemFraction==null?(neck-chin*legFraction)/(.855-.354)
    :(neck-height*(hemFraction+projectionAllowance))/(.855-.263)
  const hip=neck-(.855-.354)*torsoScale
  const torsoOffset=hip-.354*torsoScale
  if(torsoScale<=0||hip<=.15)throw new RangeError("Invalid neck or leg reach")
  return {headScale,hip,knee:(hip-.15)*.53,neck,torsoScale,torsoOffset,shoulder:torsoOffset+.742*torsoScale,
    height,chin,headHeight,footOffset:hip-.361}
}
