// Dialogue tiers follow the village address table, not real ages.
const tiers=[
  ['ohwayo'],['churros','hasiyo'],['yui','youngyoung'],['ddddragon','siho'],
  ['aya','chaerin'],['mone','popo'],['rose'],['ziyu'],['kaya']
]
const juniors=new Set(['youngyoung','chaerin','ziyu','kaya'])
const alternatives={
  hasiyo:{popo:['포포포포야']},
  youngyoung:{kaya:['아가','카아가']},
  chaerin:{kaya:['카아가']},
  ziyu:{kaya:['야']}
}
const names={
  ohwayo:'화요',churros:'허츄',yui:'유이',ddddragon:'디용',aya:'아야',
  hasiyo:'시요',siho:'시호',mone:'모네',popo:'포포',rose:'로즈',
  youngyoung:'영영',chaerin:'채린',ziyu:'지유',kaya:'카야'
}
const roster=new Map()
tiers.forEach((members,tier)=>members.forEach(id=>roster.set(id,tier)))
const neutral=Object.freeze({address:'',polite:true})
export function vocative(name){
  const offset=name.charCodeAt(name.length-1)-0xac00
  return name+(offset>=0&&offset<11172&&offset%28?'아':'야')
}
function choices(from,to){
  const name=names[to]
  if(juniors.has(from)&&!juniors.has(to))return {polite:true,titles:[name+'선배','선배님','선배']}
  if(roster.get(from)>roster.get(to)&&!(from==='ddddragon'&&to==='yui'))
    return {polite:true,titles:[name+'언니','언니']}
  return {polite:false,titles:[vocative(name),...(alternatives[from]?.[to]??[])]}
}
const pairs=new Map()
for(const from of roster.keys()){
  const row=new Map()
  for(const to of roster.keys()){
    if(to===from)continue
    const {titles,polite}=choices(from,to)
    row.set(to,titles.map(address=>Object.freeze({address,polite})))
  }
  pairs.set(from,row)
}
export function addressFor(from,to,variant=0){
  const forms=pairs.get(from)?.get(to)
  return forms?.[variant%forms.length]??neutral
}

// Each authored line can have casual and polite versions. A single string
// is a shared interjection. Never conjugate by replacing Korean suffixes.
export function say(from,to,line,call=false,variant=0){
  const {address,polite}=addressFor(from,to,variant)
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
  const call=count%3
  const variant=Math.floor(count/3)
  return lines.map((line,i)=>i%2
    ?say(b,a,line,call===1&&i===1,variant)
    :say(a,b,line,call===0&&i===0,variant))
}
