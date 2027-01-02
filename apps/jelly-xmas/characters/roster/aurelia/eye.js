export function paintEye(c,curve,dot,style,h,gaze){
  c.scale(1,h)
  const opening='M-.105 .022 Q-.04 -.077 .111 -.047 Q.088 .045 .031 .052 Q-.068 .066 -.105 .022'
  curve(opening,'#fff9f6')
  c.save()
  c.clip(new Path2D(opening))
  c.translate(gaze,0)
  const iris=c.createLinearGradient(0,-.049,0,.055)
  for(const [t,col] of (style?.irisStops??[[0,'#250f35'],[.36,'#542475'],[.71,'#ab5bc6'],[1,'#ffcdaf']]))iris.addColorStop(t,col)
  dot(-.005,-.008,.069,.073,iris)
  dot(-.005,-.009,.019,.032,'#2f113d')
  for(let i=0;i<15;i++){
    const a=i*.17+.37
    dot(.05*Math.cos(a)-.005,.046*Math.sin(a),.002,.004,'#fff9e975')
  }
  dot(-.018,-.021,.023,.021,'#ffdfff42')
  dot(-.036,-.008,.004,.004,'#fffaff')
  dot(-.019,-.021,.012,.013,'#fff5ff')
  dot(.032,.023,.007,.006,'#ffddeb')
  dot(-.008,.042,.016,.005,'#ffeacc')
  c.restore()
  curve('M-.113 .023 C-.087 -.05 .012 -.086 .113 -.072 L.158 -.088 Q.13 -.063 .085 .015 L.093 -.037 Q-.01 -.06 -.113 .023','#291124')
  curve('M.056 -.06 L.091 -.096 L.081 -.059 L.129 -.09 L.11 -.051','#311529')
  curve('M-.071 -.049 Q-.012 -.093 .082 -.084','#914d67',.004)
  curve('M-.036 .056 Q.047 .065 .088 .027','#863d55',.004)
}
