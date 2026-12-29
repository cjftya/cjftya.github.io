// All paths use world-space [x, foot height, z]. Heights include deck surfaces.
// The same centre lines drive the bridge meshes, map and traversal.
export const nodes={
  camp:[-2.33,.17,7.18], gate:[-1.03,.26,8.48], arch:[0,.84,11.06],
  stage:[0,.844,14.83], westStage:[-6.65,.816,14.83],eastStage:[6.65,.816,14.83],
  sw:[-16,.75,13],se:[16,.49,13],nw:[-17,1.37,-16],ne:[17,1.37,-16],
  landing:[-24.57,1.06,11.7],
  station:[31.18,1.06,-6.67],rinkGate:[14.23,.49,15.71],rink:[12.45,.49,18.43],slope:[20.42,1.59,16.3],
  lodge:[23.76,.61,9.72],springs:[22.05,.61,10.69],camping:[25.96,.61,10.39],
  fork:[-24.57,1.06,13.32],workshop:[-26.65,1.06,13.4],snowGarden:[-23.13,1.06,13.74],
  westFoot:[-22.68,1.06,8.28],west:[-23.9,1.06,4.05],piano:[-27.35,1.06,4.61],
  cafe:[-27.4,1.06,2.21],ice:[-24,1.06,2.21],flowers:[-20.6,1.06,2.21],
  westGate:[-29.68,1.06,2.21],westRim:[-29.68,1.06,.22],
  alley:[-17.15,1.06,1.56],market:[-13.47,1.06,1.92],
  eastFoot:[20.08,.61,3.58],east:[23.78,.61,-.31],chart:[20.73,.61,.43],chartBypass:[19.37,.61,.54],
  fountain:[23.86,.61,.91],spa:[25.56,.61,-.31],eastLane:[23.78,.61,-1.77],
  library:[21.7,.61,-1.77],chapel:[25.8,.61,-1.77],eastRim:[23.78,.61,-6.67],
  pondGate:[16.94,.8,-1.78],pond:[12.32,.8,-1.78],
  westGarden:[-8.18,.58,-23.86],eastGarden:[8.18,.58,-23.86],
  bamboo:[-5.54,.58,-23.86],scope:[-5.36,.58,-25.21],
  garden:[0,.58,-23.86],dance:[0,.58,-21.46],tea:[5.39,.58,-24.86],
  eastGardenPath:[5.39,.58,-23.86],snowGate:[0,.58,-18.87],sled:[-2.52,.58,-18.87]
}

export const dualLane=edge=>['bridge','existing','ramp'].includes(edge.kind)
export const deckWidth=3.18
export const edges=[]
function link(kind,...ids){
  for(let i=1;i<ids.length;i++)edges.push({from:ids[i-1],to:ids[i],kind})
}
link('trail','camp','gate')
link('ramp','gate','arch')
link('floor','arch','stage')
link('floor','westStage','stage','eastStage')
link('bridge','westStage','sw','westFoot')
link('trail','westFoot','west','ice')
link('trail','west','piano','cafe')
link('trail','westRim','westGate','cafe','ice','flowers','alley','market')
link('bridge','westRim','nw','westGarden')
link('trail','westGarden','bamboo','garden','eastGardenPath','eastGarden')
link('trail','bamboo','scope')
link('trail','eastGardenPath','tea')
link('trail','garden','dance','snowGate','sled')
link('bridge','eastGarden','ne','eastRim')
link('trail','eastRim','eastLane','east','fountain')
link('trail','east','spa')
link('trail','library','eastLane','chapel')
link('trail','library','chart','chartBypass','eastFoot')
link('trail','chart','east')
link('trail','library','pondGate')
link('existing','pondGate','pond')
link('bridge','eastFoot','se','eastStage')

link('ramp','westFoot','landing')
link('trail','landing','fork')
link('bridge','eastFoot','lodge')
link('trail','springs','lodge','camping')
link('ramp','se','slope')
link('ramp','se','rinkGate')
link('existingIce','rinkGate','rink')
link('trail','eastRim','station')
link('trail','workshop','fork','snowGarden')

export function pointOn(edge,t){
  const a=nodes[edge.from],b=nodes[edge.to]
  if(t===0||t===1)return (t===0?a:b).slice()
  const xyz=a.map((v,i)=>v+(b[i]-v)*t)
  if(edge.kind==='bridge')xyz[1]+=.48*Math.sin(Math.PI*t)
  if(edge.kind==='existing')xyz[1]+=.46*Math.sin(Math.PI*t)
  return xyz
}

// Companion positions along the front of each shop, clear of the main door.
// Preserve the original centre position as the primary home slot.
const companion={
  slope:[21.1,16.3],rink:[13.15,18.43],workshop:[-25.96,13.63],
  snowGarden:[-21.77,13.74],
  cafe:[-26.04,2.05],ice:[-22.64,2.05],
  flowers:[-19.18,2.21],piano:[-25.88,4.61],market:[-13.47,3.2],
  bamboo:[-4.07,-23.86],scope:[-3.94,-25.21],tea:[3.95,-24.86],
  dance:[1.46,-21.46],sled:[-1.12,-18.87],chart:[19.37,.43],
  chapel:[24.41,-1.77],spa:[25.56,1.08],fountain:[22.46,.91],library:[20.3,-1.77]
}
export const stops=[
  ['camp','디디디용','모닥불','캠핑','campfire',[-2.45,5.5]],
  ['cafe','허니츄러스','츄러스 카페','디저트 만들기','honeyz',[-27.4,.55]],
  ['ice','담유이','아이스크림 가게','아이스크림 고르기','honeyz',[-24,.55]],
  ['flowers','아야','꽃집','꽃다발 만들기','honeyz',[-20.6,.55]],
  ['piano','오화요','야외 피아노','연주','honeyz',[-27.35,5.67]],
  ['chart','하시요','작전 테이블','지도 보기','acaxia',[21.36,1.65]],
  ['chapel','류시호','별빛 성당','기도','acaxia',[25.8,-4.25]],
  ['spa','비올레타 모네','보랏빛 온천','입욕제 넣기','acaxia',[27.8,-.43]],
  ['library','블레어 로즈','달빛 서재','마법책 읽기','acaxia',[21.7,-4.25]],
  ['fountain','포포포포','수정 분수','물장구','acaxia',[24.5,3.13]],
  ['bamboo','지유','대나무 연무장','검술 연습','lymslt',[-5.5,-21.21]],
  ['dance','채린','설화정','부채춤','lymslt',[0,-25]],
  ['scope','카야','별 관측대','천체 관측','lymslt',[-5.36,-26.34]],
  ['tea','영영','교자 찻집','만두 빚기','lymslt',[5.39,-26.21]],
  ['stage',null,'별빛 공연 광장','공연','stage',[0,19]],
  ['market',null,'크리스마스 시장','장보기','market',[-15.86,3.68]],
  ['pond',null,'얼음 연못','얼음 구경','pond',[14.63,-1.78]],
  ['station',null,'크리스마스 열차역','별빛 순환 열차 타기','station',[32.5,-6.67]],
  ['rink',null,'아이스링크','빙판 위 활주','rink',[12.45,21]],
  ['slope',null,'눈썰매장','눈썰매 타기','slope',[20.42,20]],
  ['camping',null,'겨울 캠핑장','마시멜로 굽기','camping',[26,9.24]],
  ['springs',null,'겨울 온천','노천 족욕','springs',[22.05,11.8]],
  ['workshop',null,'별빛 선물 공방','선물에 리본 묶기','workshop',[-26.65,11.91]],
  ['snowGarden',null,'눈꽃 정원','꽃 아치 앞에서 기념사진 찍기','snowGarden',[-22.45,15.5]],
  ['sled',null,'썰매 정류장','선물 배달','sled',[-1.41,-17.63]]
].map(([id,member,name,action,view,[x,z]])=>{
  const position=nodes[id],yaw=Math.atan2(x-position[0],z-position[2])
  const slots=id==='stage'?Array.from({length:14},(_,i)=>({
    position:[(i%7-3)*1.48+(i<7?-.29:.29),.844,i<7?13.88:15.78],yaw
  })):[{position,yaw}]
  if(id==='camp')slots.push({position:[-3.65,.17,6.83],yaw:yaw-.68})
  if(id==='camp')slots.push({position:[-1.02,.17,7.24],yaw:yaw+.38})
  if(id==='pond')slots.push({position:[position[0],position[1],position[2]+1.36],yaw:yaw+.32})
  const half={slope:.68,rink:.7,workshop:.69}[id]
  if(half)slots[0]={position:[position[0]-half,position[1],position[2]],yaw}
  if(id==='station'){
    slots[0]={position:[31.18,1.06,-5.88],yaw}
    slots.push({position:[31.04,1.06,-7.46],yaw})
  }
  if(companion[id]){
    const [sx,sz]=companion[id]
    slots.push({position:[sx,position[1],sz],yaw:half?yaw:Math.atan2(x-sx,z-sz)})
  }
  return {id,member,name,action,view,position,slots}
})
