import {Quaternion,Vector3} from 'three'

// Solve in the shared shoulder frame. Keep the upper arm anchored and
// use the pole to decide where the elbow bends, even during a pose blend.
const down=new Vector3(0,-1,0)
const dir=new Vector3(),bend=new Vector3(),upper=new Vector3(),lower=new Vector3()
const inv=new Quaternion(),qa=new Quaternion(),qb=new Quaternion(),hand=new Quaternion()
export function reach(part,w,x,y,z,px,py,pz,hx=0,hy=-1,hz=0){
  if(w<=0)return
  const {arm,elbow,wrist,fingers}=part
  const axis=dir.set(hx,hy,hz).normalize()
  hand.setFromUnitVectors(down,axis)
  upper.copy(axis).multiplyScalar(-.052)
  dir.set(x,y,z).add(upper).sub(arm.position)
  const length=Math.max(.012,dir.length())
  dir.divideScalar(length)
  const scale=Math.max(.924,Math.min(1.19,length/.414))
  const a=.214*scale,b=.204*scale,d=Math.min(a+b-.00001,length)
  const along=(d*d+a*a-b*b)/(2*d)
  bend.set(px,py,pz)
  bend.addScaledVector(dir,-bend.dot(dir)).normalize()
  upper.copy(dir).multiplyScalar(along).addScaledVector(bend,Math.sqrt(Math.max(0,a*a-along*along)))
  lower.copy(dir).multiplyScalar(d).sub(upper).normalize()
  qa.setFromUnitVectors(down,upper.normalize())
  qb.setFromUnitVectors(down,lower)
  wrist.quaternion.slerp(hand.premultiply(inv.copy(qb).invert()),w)
  elbow.quaternion.slerp(qb.premultiply(inv.copy(qa).invert()),w)
  arm.quaternion.slerp(qa,w)
  arm.scale.set(.72+.14*w,.88+(scale-.88)*w,.75+.11*w)
  // Cancel the shoulder stretch so the forearm can rotate without shear.
  elbow.scale.set(1+(scale/arm.scale.x-1)*w,1,1+(scale/arm.scale.z-1)*w)
  fingers.rotation.x+=(.94-fingers.rotation.x)*w
}
