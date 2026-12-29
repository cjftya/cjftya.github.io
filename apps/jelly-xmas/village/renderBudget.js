export function drawingRatio(width,height,dpr,scale){
  return scale*Math.min(dpr,1.65,Math.sqrt(2400000/Math.max(1,width*height)))
}

// Ignore background tab gaps and use separate thresholds to avoid resize oscillation.
export function frameBudget(){
  let level=0,sum=0,count=0,fast=0,recovering=false
  const scales=[1,.92,.84,.76,.68]
  return dt=>{
    if(dt<=0||dt>.5){sum=count=fast=0;recovering=false;return scales[level]}
    sum+=dt
    count++
    if(sum<1.8||count<12)return scales[level]
    const fps=count/sum
    // Avoid a 16% resize on a single slow window. Back off longer
    // if the previous increase immediately exhausted the frame budget.
    if(fps<34){
      level=Math.min(scales.length-1,level+1)
      fast=recovering?-3:0
      recovering=false
    }else if(fps>54&&level>0){
      if(++fast>=3){level--;recovering=true}
    }else{
      fast=Math.min(0,fast+1)
      recovering=false
    }
    count=sum=0
    return scales[level]
  }
}

export function reflectionDue(lake,moving,elapsed){
  return lake?elapsed>=(moving?1/15:1/6):moving&&elapsed>=1/12
}

// Only split substantial static batches. The shape of each chunk is measured
// from its actual vertices by Three, even for pieces that span cell boundaries.
export function districts(pieces,cell){
  if(pieces.reduce((n,g)=>n+g.attributes.position.count,0)<12000)return [pieces]
  const tiles=new Map()
  for(const g of pieces){
    const p=g.attributes.position
    const key=Math.floor(p.getX(0)/cell)+':'+Math.floor(p.getZ(0)/cell)
    if(!tiles.has(key))tiles.set(key,[])
    tiles.get(key).push(g)
  }
  return tiles.values()
}

// Keep movement at the simulation rate. Only sample small, distant poses.
// Different phases spread the rig work evenly, even on the first wide shot.
export function poseRate(state,screenHeight){
  if(screenHeight>=.13||state.ensemble)return 0
  if(state.trip){
    // Hand-held items track the animated palm. Never decimate those poses.
    if(screenHeight>=.075||['camping','workshop'].includes(state.trip.kind))return 0
    return screenHeight<.045?20:30
  }
  // Tiny figures still move every frame. Only the skeleton and face are sampled.
  if(screenHeight<.045&&!state.pet&&!state.social&&!state.craft)return state.moving?20:12
  if(state.social||state.pet||state.craft)return 0
  return state.moving||screenHeight>.075?30:20
}
export function poseDue(entry,t,rate){
  const slot=Math.floor(t*rate+entry.phase)
  const refresh=!rate||rate!==entry.rate||slot!==entry.slot
  entry.rate=rate
  entry.slot=slot
  return refresh
}
