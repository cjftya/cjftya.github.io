// Eyelids are drawn in mirrored coordinates, with the outer corner at +x.
// Iris, reflected light and gaze stay inside the animated opening.
const palettes={
  hasiyo:['#261a20','#522c19','#e69128','#fff38a','#321c14'],
  mone:['#37203f','#693cab','#cb65ef','#ffc0eb','#a137a7'],
  popo:['#2f2445','#364bba','#4ad6f7','#e1ffa4','#355db5'],
  siho:['#312234','#15548c','#40c4ff','#ceffff','#173b69'],
  rose:['#280e22','#772037','#df354f','#ffb097','#540f2a']
}
export function acaxiaEye(c,curve,dot,style,h,gaze,startled){
  const [line,top,mid,light,core]=palettes[style]
  const cat=style==='hasiyo',rose=style==='rose',mone=style==='mone',fox=style==='siho'
  c.scale(1,h)
  const lid=cat?'M-.101 -.012 C-.075 -.09 .05 -.102 .113 -.01':
    mone?'M-.1 .001 C-.06 -.082 .033 -.075 .104 -.031':
    rose?'M-.1 .002 Q-.018 -.069 .107 -.019':
    fox?'M-.099 -.009 Q-.022 -.065 .11 -.042':
    'M-.102 .006 C-.079 -.081 .035 -.101 .106 -.032'
  const base=cat?'Q.096 .079 -.074 .061 L-.101 -.012':
    rose?'Q.078 .048 -.074 .038 L-.1 .002':
    'Q.087 .087 -.071 .06 Q-.102 .04 -.1 0'
  const opening=new Path2D(lid+base)
  c.save()
  c.clip(opening)
  const white=c.createLinearGradient(0,-.07,0,.037)
  white.addColorStop(0,'#c49cb8');white.addColorStop(.77,'#fffafc')
  c.fillStyle=white;c.fillRect(-.13,-.12,.26,.23)
  c.translate(gaze-.006,rose?-.009:0)
  const radius=cat?.074:mone?.069:.073
  const fill=c.createLinearGradient(0,-.062,0,.068)
  fill.addColorStop(0,line);fill.addColorStop(.3,top);fill.addColorStop(.68,mid);fill.addColorStop(1,light)
  dot(0,0,radius+.004,.091,top)
  dot(0,0,radius,.086,fill)
  const pupil=startled?.016:cat?.036:mone?.029:rose?.022:.027
  dot(0,-.009,pupil,pupil*1.12,core)
  dot(0,.05,.026,.009,light)
  for(const s of [-1,1])dot(s*.046,.026,.005,.008,'#fff6dfad')
  dot(-.018,-.032,.016,.014,'#fffefa')
  dot(.03,-.019,.007,.007,'#fff4f8')
  if(!mone){
    // A small reflected crescent stays clipped to the opening during blinks.
    curve('M-.054 .021 Q-.024 .066 .044 .03 Q.007 .073 -.054 .021',rose?'#ffc0a866':'#fff7d98a')
    dot(-.027,-.023,.012,.011,'#fffefa')
    dot(.026,.017,.005,.005,'#fff9ed')
  }
  if(mone)curve('M-.023 -.009 Q-.015 -.024 0 -.013 Q.021 -.025 .022 -.01 Q.021 0 0 .013 Q-.023 0 -.023 -.009','#ffc1e2bd')
  c.restore()
  curve(lid,line,cat?.016:.014)
  const corner=cat?-.01:rose?-.019:fox?-.042:-.031
  c.save();c.translate(.104,corner)
  curve('M-.048 -.021 Q-.012 -.01 .036 -.029 L.009 .012 L-.012 .035 Q.002 .007 -.048 -.021',line)
  curve('M-.013 -.006 L.008 -.038 L.004 .002',line)
  c.restore()
  if(fox||mone)curve('M-.066 .055 Q.001 .076 .065 .043','#99577690',.004)
  if(!rose)curve(cat?'M-.071 .061 Q-.011 .071 .055 .05':'M-.064 .063 Q.007 .082 .054 .057','#a5667780',.004)
}
