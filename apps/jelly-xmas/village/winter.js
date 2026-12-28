// One four-minute winter evening. Continuous waves also handle throttled tabs.
const tau=Math.PI*2
export function weather(seconds){
  const a=tau*seconds/240
  const dusk=(.5+.5*Math.sin(a))**3
  const dawn=(.5-.5*Math.sin(a))**3
  const night=(.5-.5*Math.cos(a))**4
  const snow=.28+.72*(.5+.5*Math.cos(3*a-.96))**1.45
  const wind=Math.sin(4*a)*(.24+.93*snow)+.15*Math.sin(19*a)
  const lights=Math.max(0,Math.cos(4*a))**28
  return {dusk,dawn,night,snow,wind,lights}
}
export function winterLighting(scene){
  const sky=scene.children.find(m=>m.isHemisphereLight)
  const [sun,moon]=scene.children.filter(m=>m.isDirectionalLight)
  const fog=scene.fog.color.clone(),warm=fog.clone().setHex(0xe99cb1)
  const cool=fog.clone().setHex(0x91c6ed),blue=fog.clone().setHex(0x615898)
  return ({dusk,dawn,night,snow},distance)=>{
    sky.intensity=1.04+.22*dawn+.09*dusk-.09*night
    sun.intensity=1.04+.53*dusk+.24*dawn-.2*night
    moon.intensity=2.34+.24*night-.39*dusk
    scene.fog.color.copy(fog).lerp(warm,dusk*.7).lerp(cool,dawn*.75).lerp(blue,night*.85)
    scene.fog.far=distance+34-5*snow
  }
}

// A trail winds up the decorated tree, then the tip releases a shower of stars.
export function treeStars(root,glow,map){
  const sparks=Array.from({length:16},(_,i)=>{
    const m=glow(root,i%3?'#ffe592':'#ffafcb',0,0,0,.107,0)
    m.material.map=map
    return m
  })
  return seconds=>{
    const t=(seconds+4)%60
    for(let i=0;i<sparks.length;i++){
      const m=sparks[i],age=t-i*.105
      m.visible=age>=0&&age<9
      if(!m.visible)continue
      const u=Math.min(1,age/6),v=Math.max(0,(age-6)/3)
      const r=(.365-.254*u)*(1-u**14)+.6*v
      const a=u*12.56+v*(i*2.4-16)
      m.position.set(r*Math.sin(a),.15+.94*u+.69*v-1.39*v*v,r*Math.cos(a))
      m.material.opacity=Math.min(1,age*2)*(1-v*v)
      m.userData.flash=m.material.opacity
    }
  }
}

// Use the lighting clock for both the status display and the residents.
export function villageWeather({dawn,dusk,night,snow,wind}){
  const period=night>.36?'밤':dawn>.4?'새벽':dusk>.4?'노을':'낮'
  const cold=snow>.81||Math.abs(wind)>.88
  const sky=Math.abs(wind)>.88?'눈바람':snow>.81?'함박눈':snow<.42?'잔눈':'눈 내림'
  return {period,cold,label:period+' · '+sky}
}
const favorites={밤:['scope','chart','chapel'],새벽:['pond','flowers','bamboo'],노을:['piano','stage','dance'],낮:['market','ice','sled']}
export function weatherScore(climate,dest){
  if(!climate)return 0
  if(climate.cold)return ['tea','camp','cafe','spa','library'].includes(dest)?23:-4
  return favorites[climate.period]?.includes(dest)?16:0
}
