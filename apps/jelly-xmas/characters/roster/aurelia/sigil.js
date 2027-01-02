import {BufferGeometry,Color,Float32BufferAttribute} from 'three'

const tau=Math.PI*2,step=tau/8
const polar=(a,r)=>[Math.sin(a)*r,Math.cos(a)*r]
const gold=new Color('#ffce80'),pearl=new Color('#fff3ce'),iris=new Color('#e6baff')

// Each rotating plane is one two-sided mesh. Join adjacent strokes with
// capped mitres so the narrow lines survive at the tips of the arches.
function engrave(kit,parent,name,z,draw){
  const vertices=[],colors=[],indices=[]
  function stroke(points,width,tint){
    const start=vertices.length/3
    const directions=points.slice(1).map(([x,y],i)=>{
      const dx=x-points[i][0],dy=y-points[i][1],d=Math.hypot(dx,dy)
      return [-dy/d,dx/d]
    })
    points.forEach(([x,y],i)=>{
      const a=directions[Math.max(0,i-1)],b=directions[Math.min(i,directions.length-1)]
      const m=Math.max(.0105,width*1.19)*.5/Math.max(.32,1+a[0]*b[0]+a[1]*b[1])
      const dx=(a[0]+b[0])*m,dy=(a[1]+b[1])*m
      vertices.push(x+dx,y+dy,z,x-dx,y-dy,z)
      for(let j=0;j<2;j++)tint.toArray(colors,colors.length)
      if(!i)return
      const k=start+i*2
      indices.push(k-2,k-1,k,k,k-1,k+1,k,k-1,k-2,k+1,k-1,k)
    })
  }
  function arc(r,a,b,width,tint){
    const n=Math.ceil((b-a)*22)
    stroke(Array.from({length:n+1},(_,i)=>polar(a+(b-a)*i/n,r)),width,tint)
  }
  draw(stroke,arc)
  const g=new BufferGeometry()
  g.setIndex(indices)
  g.setAttribute('position',new Float32BufferAttribute(vertices,3))
  g.setAttribute('color',new Float32BufferAttribute(colors,3))
  g.setAttribute('normal',new Float32BufferAttribute(vertices.map((_,i)=>i%3===2?1:0),3))
  kit.mesh(parent,g,'#ffffff',0,0,0).name=name
}

export function celestialSeal(kit,outer,inner){
  engrave(kit,outer,'haloCrown',-.013,(stroke,arc)=>{
    for(let i=0;i<8;i++){
      const a=i*step,tip=i%2 ? .996:1.066
      // A pointed arch reaches beyond each jewel. Alternate the long and
      // short spires so the four principal stars remain easy to follow.
      for(const s of [-1,1]){
        stroke(Array.from({length:11},(_,j)=>{
          const u=j/10
          return polar(a+s*.36*(1-u)**1.55,.795+(tip-.795)*(.38*u+.62*u*u))
        }),.010,gold)
        stroke([polar(a+s*.23,.795),polar(a+s*.095,.853),polar(a,tip-.069)],.007,pearl)
      }
      stroke([polar(a,tip-.067),polar(a+.027,tip-.008),polar(a,tip+.048),
        polar(a-.027,tip-.008),polar(a,tip-.067)],.011,pearl)
      const mid=a+step/2
      arc(.912,mid-.219,mid+.219,.009,iris)
      arc(.946,mid-.135,mid+.135,.007,gold)
      stroke([polar(mid-.058,.913),polar(mid,.85),polar(mid+.058,.913)],.012,pearl)
      stroke([polar(mid,.925),polar(mid,.979)],.012,gold)
      for(let j=-2;j<=2;j++){
        const t=mid+j*.052
        stroke([polar(t,.814),polar(t,j===0 ? .847:.834)],.009,iris)
      }
    }
  })
  engrave(kit,inner,'haloCompass',.011,(stroke,arc)=>{
    // Two interlaced squares over a central eight-leaf rosette.
    for(let i=0;i<8;i++){
      const a=i*step
      stroke([polar(a,.683),polar(a+2*step,.683)],.009,i%2?iris:gold)
      stroke([polar(a,.677),polar(a+.205,.426),polar(a,.165),
        polar(a-.205,.426),polar(a,.677)],.007,pearl)
      arc(.713,a+.065,a+step-.065,.007,iris)
      for(let j=1;j<8;j++){
        const t=a+step*j/8
        stroke([polar(t,.746),polar(t,j===4 ? .784:.766)],j===4 ? .014:.008,pearl)
      }
    }
    arc(.305,0,tau,.011,gold)
    arc(.166,0,tau,.008,iris)
  })
}
