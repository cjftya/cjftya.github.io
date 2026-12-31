// Dialogue policy, not a biography. Rows point from the speaker to the listener.
// Tiers follow the supplied LYMSLT order and the groups' reported sibling roles.
// A missing cross-group edge deliberately has no vocative.
const teams={
  honeyz:[['ohwayo'],['churros'],['yui'],['ddddragon'],['aya']],
  acaxia:[['hasiyo'],['siho'],['mone','popo'],['rose']],
  lymslt:[['youngyoung'],['chaerin'],['ziyu'],['kaya']]
}
const names={
  ohwayo:'화요',churros:'허츄',yui:'유이',ddddragon:'디용',aya:'아야',
  hasiyo:'시요',siho:'시호',mone:'모네',popo:'포포',rose:'로즈',
  youngyoung:'영영',chaerin:'채린',ziyu:'지유',kaya:'카야'
}
const roster=new Map()
for(const [team,tiers] of Object.entries(teams))
  tiers.forEach((members,tier)=>members.forEach(id=>roster.set(id,{team,tier,name:names[id]})))

// Broadcast titles and interview examples. Do not infer the reverse direction.
const sisters={
  aya:{ddddragon:'띠용',hasiyo:'하시요',siho:'시호'},
  popo:{ohwayo:'화요',churros:'허츄',ddddragon:'띠용',aya:'아야'},
  mone:{aya:'아야',hasiyo:'시요'},
  kaya:{youngyoung:'영'}
}
const neutral=Object.freeze({address:'',polite:true})
export function vocative(name){
  const offset=name.charCodeAt(name.length-1)-0xac00
  return name+(offset>=0&&offset<11172&&offset%28?'아':'야')
}
function relation(from,to){
  const a=roster.get(from),b=roster.get(to)
  if(!a||!b||from===to)return neutral
  const sister=sisters[from]?.[to]
  if(sister)return {address:sister+' 언니',polite:true}
  if(a.team!==b.team){
    if(a.team==='lymslt'){
      const named=(to==='churros'&&(from==='youngyoung'||from==='kaya'))||
        (from==='kaya'&&to==='popo')||(from==='ziyu'&&to==='mone')
      return {address:named?b.name+' 선배님':'선배님',polite:true}
    }
    if(from==='popo'&&to==='ziyu')return {address:'지유 양',polite:true}
    if(from==='churros'&&to==='kaya')return {address:'카야야',polite:false}
    return neutral
  }
  // Yui and DDDDragon agreed to speak as friends.
  if(a.tier>b.tier&&!(from==='ddddragon'&&to==='yui'))
    return {address:b.name+' 언니',polite:true}
  return {address:vocative(b.name),polite:false}
}
const pairs=new Map()
for(const from of roster.keys()){
  const row=new Map()
  for(const to of roster.keys())if(to!==from)row.set(to,Object.freeze(relation(from,to)))
  pairs.set(from,row)
}
export const addressFor=(from,to)=>pairs.get(from)?.get(to)??neutral

// Each authored line can have casual and polite versions. A single string
// is a shared interjection. Never conjugate by replacing Korean suffixes.
export function say(from,to,line,call=false){
  const {address,polite}=addressFor(from,to)
  const text=Array.isArray(line)?line[Number(polite)]:line
  if(!call||!address)return text
  const answer=/^(네|응|좋아|좋아요)[!,] (.+)$/.exec(text)
  const excited=from==='youngyoung'&&to==='ziyu'
  const spoken=answer
    ?answer[1]+', '+address+'! '+answer[2]
    :address+(excited?'!! ':', ')+text
  return spoken.length<=26?spoken:text
}
export function dialogue(a,b,lines,count=0){
  // One call at most per exchange. Alternate the caller and leave pauses.
  const turn=count%3
  let call=turn===2?-1:turn
  if(call===0&&!addressFor(a,b).address)call=1
  // Let the conversation carry familiar encounters without repeating a title.
  if(call>=0&&count>=3&&count%6!==0&&addressFor(call?b:a,call?a:b).address==='선배님')call=-1
  return lines.map((line,i)=>i%2?say(b,a,line,i===call):say(a,b,line,i===call))
}
