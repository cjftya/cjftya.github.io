// These are village performances based on the supplied poses.
import {ensemblePose} from './festival.js'
import {handling,holdItem,occupiedHand} from './facilities.js'
import {stops} from './routes.js'
import {createMind} from './autonomy.js'

const profiles={
  ddddragon:{performance:{finish:1.33,release:1.35},color:'#ffb26c',hello:'roar',reply:'surprise',verb:'공룡 흉내',favorites:['stage','camp','fountain','bamboo']},
  aya:{color:'#daafff',hello:'fold',reply:'fold',verb:'두 손 모아 인사',favorites:['market','flowers','tea','chapel']},
  churros:{color:'#ff92b7',hello:'wink',reply:'wink',verb:'윙크 인사',favorites:['stage','cafe','dance','sled'],lead:true},
  ohwayo:{color:'#d2ccd9',hello:'present',reply:'present',verb:'손 내밀며 웃기',favorites:['stage','piano','library','chart']},
  yui:{performance:{finish:.78},color:'#95dcff',hello:'cheek',reply:'hug',verb:'볼 콕',favorites:['stage','ice','pond','scope']}
}
const activities={
  camp:['손 녹이기','warm'],cafe:['디저트 건네기','offer'],ice:['아이스크림 고르기','choose'],
  flowers:['꽃향기 맡기','smell'],piano:['건반 두드리기','keys'],chart:['지도 짚어 보기','choose'],
  chapel:['눈 감고 소원 빌기','wish'],spa:['따뜻한 김 쐬기','warm'],library:['책장 넘기기','read'],
  fountain:['물장구치기','splash'],bamboo:['팔 뻗어 기지개','stretch'],dance:['박자 맞춰 춤추기','dance'],
  scope:['별자리 가리키기','stars'],tea:['차 향기 맡기','drink'],stage:['공연','dance'],
  station:['별빛 순환 열차 타기','look'],rink:['빙판 위 활주','stretch'],slope:['눈썰매 타기','look'],
  camping:['마시멜로 굽기','offer'],springs:['노천 족욕','warm'],
  workshop:['선물에 리본 묶기','choose'],snowGarden:['눈꽃 정원에서 사진 찍기','stretch'],
  market:['선물 고르기','choose'],pond:['얼음 들여다보기','peek'],sled:['선물 싣는 시늉','parcel']
}
export function withVillageLife(design){
  const profile=design.profile??profiles[design.id]
  if(!profile)return design
  const original=design.routine
  const extra=Object.fromEntries(stops.map(({id,slots})=>{
    const [label,motion]=activities[id]
    const favorite=profile.favorites.includes(id)
    return [id,{label,motion,duration:favorite?8.2:5.6,angle:slots[0].yaw+1.04}]
  }))
  for(const id of [original.home,'stage'])Object.assign(extra[id],original.activities[id])
  // Reserve the first few seconds for the initial individual view.
  extra[original.home].duration=5.5+(profile.order??profilesOrder(design.id))*.86
  extra.stage.duration=profile.lead?12:10
  return {...design,profile,routine:{...original,activities:extra,createMind:(random,start)=>createMind(design.id,profile,start?.at??original.home,random,start)},
    outingPose(p,state){
      p.visit=null
      p.rehearsing=!!state.pause&&state.at==='stage'
      p.held=handling(design,state)
      const native=state.at==='stage'||(state.at===original.home&&!original.activities[state.at]?.motion)||
        (design.id==='ddddragon'&&original.activities[state.at])
      if(state.ensemble){
        ensemblePose(p,state,design,visitPose)
        return
      }
      if(state.pause?.life&&!state.social&&!state.showcase){
        const {age,motion,fade=1}=state.pause
        const w=Math.min(1,age/.75,(4-age)/.75)*fade
        p.life={motion,age,w:w*w*(3-2*w)}
        p.held=null
        return
      }
      design.outingPose?.(p,state)
      if(state.pet&&!p.wave&&!p.special&&!p.laugh&&!p.surprise){
        const {age,w,kind}=state.pet
        visitPose(p,{activity:{motion:state.pet.variant===2?'stretch':kind==='rabbit'?'offer':'choose'},age,weight:.84*w},profile)
        p.visit.grip=occupiedHand(design)
      }else if(state.pause&&!state.social&&!p.wave&&!p.laugh&&!p.surprise&&!p.special){
        const {age,fade=1}=state.pause
        const weight=.76*fade*Math.sin(Math.PI*(age%4)/4)**2
        if(state.pause.motion==='look')p.tilt+=.17*weight*Math.sin(2*age)
        else {
          visitPose(p,{activity:state.pause,age,weight},profile)
          p.visit.grip=occupiedHand(design)
        }
      }else if(!native&&state.activity&&state.weight>0)visitPose(p,state,profile)
    },
    poseArms(part,p,t){
      design.poseArms?.(part,p,t)
      if(p.visit&&part.sign!==(p.visit.grip??(p.rehearsing?occupiedHand(design):0)))visitArms(part,p)
      if(p.held)holdItem(part,p.held)
    }}
}
function profilesOrder(id){return ['churros','yui','ddddragon','aya','ohwayo'].indexOf(id)}

function visitPose(p,{activity,age,weight:w},profile){
  const mode=activity.motion
  const beat=Math.sin(age*(profile.lead?6:4.8)),slow=Math.sin(age*2.45)
  p.visit={mode,w,beat,slow}
  if(mode==='dance'){
    p.roll+=.16*w*beat;p.tilt-=.21*w*beat;p.lift+=.077*w*Math.max(0,beat);p.smile+=.46*w
  }else if(mode==='stars'||mode==='stretch'){
    p.nod-=.29*w;p.tilt+=.09*w*slow;p.smile+=.37*w
  }else if(['warm','wish','smell','drink'].includes(mode)){
    p.nod+=w*(.13+.055*slow);p.blink*=1-.97*w;p.smile+=.2*w
  }else{
    const low=mode==='peek'||mode==='splash'
    p.nod+=w*((low?.25:.107)+.051*beat);p.crouch+=low?w*(.1+.047*beat):0
    p.roll+=.065*w*slow
    if(mode==='splash')p.laugh+=w*Math.max(0,-beat)
  }
}
function visitArms({arm,elbow,wrist,sign:s},{visit:{mode,w,beat,slow,throwArm,release}}){
  const pose=(x,z,bend,inside=0,hand=0)=>{
    arm.rotation.x+=(x-arm.rotation.x)*w
    arm.rotation.z+=(s*z-arm.rotation.z)*w
    elbow.rotation.x+=(bend-elbow.rotation.x)*w
    elbow.rotation.z+=(s*inside-elbow.rotation.z)*w
    wrist.rotation.x+=(hand-wrist.rotation.x)*w
  }
  switch(mode){
    case 'throw':return s===throwArm?pose(-2.4+release*1.24,.56,-1.2+release*1.06):pose(-.41,.62,-.65)
    case 'keys':return pose(-1.4-.23*s*beat,.09,-.45,0,.52)
    case 'splash':return pose(-.91+.65*beat,.23,-.55,0,.25)
    case 'dance':return pose(-.4,1.22+s*.83*beat,-.56,.14)
    case 'stars':return s>0?pose(-2.14,.64,-.32):pose(-.33,.53,-1.25,-1.2)
    case 'stretch':return pose(.55,2.22+.16*slow,-.41,.2)
    case 'warm':return pose(-.89,.19,-.49+.19*beat,-.38)
    case 'choose':return s>0?pose(-1.25,.33+.28*slow,-.49):pose(-.36,.37,-.68)
    case 'read':return pose(-.86,.12,-.94,-.48+(s>0?.41*slow:0))
    case 'offer':return pose(-1.08-.21*slow,.04,-.36,-.51)
    case 'parcel':return pose(-.83-.43*slow,.15,-.84,-.27)
    case 'peek':return pose(-.19,.72,-.86,-1.43)
    default:return pose(-.91,.12,-1.38+.12*slow,-.91)
  }
}
