"""Run with blender -b --python-exit-code 1 -P scripts/aurelia.py -- OUTPUT_DIR."""
from pathlib import Path
import sys
import bpy,numpy as np
out=Path(sys.argv[sys.argv.index('--')+1]).resolve()
igna="igna" in sys.argv[sys.argv.index("--")+2:]
name="Igna" if igna else "Aurelia"
out.mkdir(parents=True,exist_ok=True)
from mathutils import Vector
from math import sin,cos,pi
bpy.ops.wm.read_factory_settings(use_empty=True)
# a strand is sampled along an editable 3D guide with a variable cross section
rear=False
verts=[];faces=[];uv=[]
def lock(points,tone=0,bank=0):
 p=[Vector(v) for v in points];rows=(len(p)-1)*(6 if rear else 5)
 cols=8 if max(v.w for v in p)<15 else (16 if rear else 12)
 phase=p[1].x*.041+p[1].z*.023
 def sample(t):
  f=max(0,min(.999999,t))*(len(p)-1);i=int(f);u=f-i
  a,b,c,d=p[max(0,i-1)],p[i],p[i+1],p[min(i+2,len(p)-1)]
  return b+.5*u*((c-a)+u*((2*a-5*b+4*c-d)+u*(3*(b-c)+d-a)))
 for j in range(rows+1):
  t=j/rows;x,y,z,r=sample(t);dx,dy,dz,_=sample(t+.001)-sample(t-.001)
  line=Vector((dx,-dy,dz)).normalized();width=Vector((dy,dx,0)).normalized();normal=line.cross(width)
  # Follow the tangent with a rolling elliptical section. Keep the
  # hairline still and taper secondary locks independently near their tips.
  roll=bank+(.17 if rear else .16)*sin(phase+t*6)*sin(pi*t)
  width=width*cos(roll)+normal*sin(roll)
  normal=line.cross(width)
  if rear:
   if igna:y-=max(0,y-440)*.155
   fall=.34*max(0,min(1,(y-405)/400))
   x+=fall*(12*sin(phase+5*t)+9*cos(t*10+phase*.33))
   y+=fall*(15*sin(phase+t*4)+8*cos(t*6))
   z+=fall*10*sin(phase+t*8)
  for i in range(cols+1):
   u=i/cols;angle=(u-.25)*2*pi
   h=sin(angle)*((.41 if rear else (.68 if tone==2 else .57))+.04*cos(t*7+phase))
   q=Vector((x-558,368-y,z*.91))+max(.3,r)*(width*cos(angle)+normal*h)
   a=0 if rear else -.17
   verts.append(((cos(a)*q.x-sin(a)*q.y)/370,-q.z/395,(sin(a)*q.x+cos(a)*q.y)/395))
   uv.append((u,(tone+.01+t*.98+.045*sin(pi*t)*sin(phase))/4))
   k=len(verts)-1
   if i and j: faces.append((k-cols-2,k-cols-1,k,k-1))
lock([(525,258,146,4),(531,204,126,35),(564,182,40,30),(614,199,23,14),(651,262,-84,2)],2)
lock([(437,259,72,6),(408,328,112,34),(398,406,119,42),(427,481,113,25),(481,520,117,2)],2)
lock([(660,253,78,4),(709,315,114,41),(710,368,99,40),(702,411,92,19),(682,465,74,1)],2)
# Fan across the temples into the back hair, with the wide axis
# turning toward the profile instead of a row of parallel bangs.
for side in [-1,1]:
 for i in range(2):
  def temple(x,y,z,r):
   return (548+side*x,y-(26 if side==1 and x>130 else 0),z,r)
  lock([temple(6,265-23*i,145-82*i,4),temple(54,207-19*i,144-89*i,44),
        temple(135,252-10*i,119-98*i,71),temple(174,327,71-99*i,80),
        temple(182,395,40-102*i,73),temple(181,461,-12-92*i,48),
        temple(169,517,-70-77*i,1)],2,-side*(.84+.25*i))
if igna:
 # Off-centre pointed fringe and loose temple curls.
 lock([(552,266,175,2),(507,219,202,29),(448,257,209,48),(390,353,181,46),
       (328,411,151,32),(335,470,121,19),(377,484,107,1)])
 lock([(535,246,188,3),(496,237,214,21),(460,300,222,38),(409,361,212,26),
       (358,405,185,17),(338,463,173,7),(366,484,146,1)],1)
 lock([(530,240,189,2),(493,250,216,17),(489,306,224,23),(511,354,219,17),(547,379,219,1)],0)
 lock([(529,238,178,2),(460,210,192,15),(380,277,169,22),(305,340,121,12),
       (294,388,109,6),(321,410,89,1)],1)
 lock([(388,385,104,18),(403,461,129,38),(453,510,141,32),(426,567,111,18),
       (366,584,62,13),(374,633,13,1)],2)
 lock([(545,268,163,4),(574,229,207,31),(640,256,199,44),(701,311,164,34),
       (754,305,125,22),(775,275,99,1)],0)
 lock([(567,241,165,11),(606,219,172,38),(677,242,131,46),(737,278,116,29),
       (771,251,94,1)],1)
 lock([(610,266,164,3),(657,336,163,30),(714,366,133,28),(769,341,116,12),
       (780,319,81,1)],1)
 lock([(715,342,85,26),(703,410,121,24),(659,442,145,11),(630,442,134,1)],2)
 lock([(695,337,65,7),(724,431,76,38),(688,506,96,26),(700,577,78,14),(733,593,66,1)],1)
else:
 lock([(542,269,164,2),(505,228,188,20),(458,251,184,37),(414,355,187,35),(343,419,156,34),(317,484,133,16),(343,518,119,10),(369,507,109,1)])
 lock([(541,269,176,2),(512,236,204,11),(476,263,212,23),(460,347,211,26),(394,404,183,24),(362,482,163,21),(392,529,136,14),(427,522,110,1)],1)
 lock([(534,265,187,3),(501,240,213,7),(482,283,207,4),(494,353,197,3),(481,390,189,.2)],1)
 lock([(539,242,188,5),(487,216,202,7),(445,247,211,8),(413,319,233,6),(364,384,208,4),(301,458,167,4),(309,507,145,2),(347,522,112,.4)],1)
 lock([(520,218,167,1),(453,232,184,10),(392,312,174,8),(333,394,148,8),(348,426,144,1)],1)
 lock([(406,351,114,14),(411,448,122,33),(449,496,154,26),(498,518,152,19),(505,553,143,8),(477,574,134,5),(460,563,122,1)],2)
 lock([(538,268,181,2),(571,240,204,22),(624,274,201,32),(666,324,174,29),(719,338,137,24),(762,311,117,2)],0)
 lock([(545,244,182,4),(587,213,207,23),(646,237,192,27),(708,289,150,27),(763,308,97,3)],1)
 lock([(623,289,152,5),(664,355,140,24),(728,377,121,26),(775,346,94,15),(759,310,91,2)],2)
 lock([(674,367,136,19),(676,417,129,15),(655,442,141,8),(626,448,148,.3)],1)
 lock([(693,353,92,17),(690,433,98,26),(648,495,120,11),(640,536,132,6),(669,555,111,1)],1)
 # Raised, tapered wisps framing the part and crossing the wider locks.
 lock([(535,250,200,1),(481,208,208,8),(429,241,205,11),(398,310,222,7),
       (330,383,175,5),(303,445,149,3),(313,475,140,.2)],0)
 lock([(545,254,192,1),(572,228,222,6),(606,241,222,10),(666,308,204,9),
       (725,327,159,6),(758,303,125,1)],0)
 lock([(485,302,213,1),(455,364,232,5),(401,401,211,7),(362,451,191,4),
       (357,495,177,2),(379,518,151,.2)],0)
 lock([(400,382,152,1),(413,454,171,11),(447,486,181,9),(492,508,173,7),
       (511,533,169,4),(501,554,147,.2)],1)
 for i in range(5):
  x=741+40*sin(i*.8);y=243+i*29
  lock([(x-40,y+23,89,4),(x-4,y+8,131,19),(x,y-12,146,17),(x-27,y-27,158,13),(x-44,y-16,165,2)],2)
mesh=bpy.data.meshes.new('Fringe');mesh.from_pydata(verts,[],faces);mesh.update()
obj=bpy.data.objects.new(name+'_Fringe',mesh);bpy.context.collection.objects.link(obj)
layer=mesh.uv_layers.new()
for l in mesh.loops: layer.data[l.index].uv=uv[l.vertex_index]
for f in mesh.polygons:f.use_smooth=True
res=768
y,x=np.mgrid[:res,:res]/res
t=(y*4)%1;idx=np.floor(4*y);u=np.cos(2*pi*(x-.25))
edge=(1-u*u)**.65
v=t+.033*np.sin(u*4)+.024*np.cos(8*u+6*t)
ridges=.032*np.sin(35*u+3*t)+.016*np.sin(75*u+5*t)+.016*np.sin(133*u-2*t)
base=(.31+.50*edge+.052*np.cos(11*u+3*t)+ridges-.046*idx)*(.65+.35*np.sin(pi*t)**.35)
spec=(np.exp(-((v-.29)/.08)**2)+.57*np.exp(-((v-.72)/.125)**2))*(.42+.22*np.sin(11*u+1)**2)
k=np.clip(base+spec+.13*np.exp(-((u-.28)/.075)**2),0,1.2)[:,:,None]
pixels=np.ones((res,res,4),dtype='f')
pixels[:,:,:3]=np.clip((np.array([.51,.355,.49])+np.array([.619,.672,.628])*k**.86),0,1)
if igna:
 pixels[:,:,:3]=np.clip(np.array([.16,.009,.052])+np.array([.74,.095,.192])*k**1.45+
   np.array([.15,.17,.18])*np.maximum(0,k-.83)**1.4,0,1)
im=bpy.data.images.new('Silver',width=res,height=res);im.pixels.foreach_set(pixels.ravel());im.filepath_raw=str(out/'silver.png');im.file_format='PNG';im.save();im.pack()
mat=bpy.data.materials.new('Pearl');mat.use_nodes=True;mat.use_backface_culling=True
n=mat.node_tree.nodes;tex=n.new('ShaderNodeTexImage');tex.image=im
mat.node_tree.links.new(tex.outputs[0],n.get('Principled BSDF').inputs[0]);obj.data.materials.append(mat)
rear=True
verts=[];faces=[];uv=[]
def wave(points,tone=1,bank=0):
 lock([(558+x,y,z,w) for x,y,z,w in points],tone,bank)

if igna:
 # High side ponytail. The root remains inside the clasp during head turns.
 for i in range(5):
  d=i-2
  z=-135+d*50
  h=28*d
  wave([(106,198,-87,24),(174,145,-106+27*d,66),(256,189+h*.3,z,75),
        (292+12*d,315+h,z-11,69),(237+7*d,460+h,z-12,72),
        (289-10*d,590+h,z-5,68),(259-12*d,710+h,z+8,51),
        (219-15*d,789+h,z+13,36),(264,866+h,z+32,20),(314+11*d,826+h,z+39,1)],i%3,.16*d)
 wave([(118,185,-49,7),(204,158,-7,41),(282,228,12,56),(290,348,29,46),
       (212,462,39,43),(235,559,51,49),(298,648,27,33),(267,749,28,18),(232,777,31,1)],0)
 wave([(153,175,-63,2),(290,199,-52,18),(362,332,-78,24),(305,464,-87,21),
       (353,574,-79,20),(368,650,-68,13),(330,719,-65,1)],1)
 wave([(239,652,16,16),(223,738,21,39),(279,812,24,32),(342,817,34,20),
       (354,769,35,1)],0)
 for i in range(4):
  z=-142+i*51
  wave([(-132,277,z,16),(-151,384,z,61),(-115,487,z-31,53),
        (-155,564,z-54,37),(-211,618,z-66,23),(-195,671,z-77,2)],2)
 for i in range(-2,3):
  x=71*i
  wave([(x*.56,174,-84,22),(x,242,-155,59),(x,354,-220+14*i*i,64),
        (x*.88,445,-215+15*i*i,41),(x*.64,491,-164,1)],2)
else:
 # Overlap broad sheets along shared S-curves. Stagger the ends so that
 # they merge into the neighbouring layer instead of curling back in rows.
 for s in [-1,1]:
  for i in range(3):
   x=s*(33+65*i)
   z=-251+23*i*i
   h=23*s+18*i
   wave([(x*.12,172,-40,16),(x*.5,206,-139+14*i,54),
         (x*.88,302,z*.86,68),(x,420,z,70),
         (x*1.18+29,552+h,z-12,78),(x*1.29-28,723+h,z-20,80),
         (x*1.28-8,838+h,z-10,59),(x*1.19+18,908+h,z+6,32),
         (x*1.1-27,967+h,z+16,1)],2)
  # The top layer follows the same sweep with a shallow relief.
  for i in range(2):
   x=s*(40+98*i)
   z=-292+29*i
   h=i*37+28*s
   wave([(x*.12,173,-64,4),(x*.59,222,-169,41),(x,352,z+8,63),
         (x*1.1+38,522+h,z-21,67),(x*1.4-29,705+h,z-26,59),
         (x*1.46+4,825+h,z-12,42),(x*1.27+13,895+h,z,20),
         (x*1.12-36,944+h,z+18,1)],i)
  # Orient the inner sheet around the skull rather than across the face.
  wave([(s*78,195,-20,8),(s*152,284,-37,83),(s*168,398,-44,106),
        (s*180,487,-59,114),(s*221,560,-62,112),(s*260,649+h,-71,108),
        (s*222,775+h,-65,92),(s*238,879+h,-53,61),(s*216,947+h,-38,1)],2,-s*1.28)
  # A supporting layer behind the shoulder, a cheek-side wave and two
  # open arcs leave negative space at the outside of the silhouette.
  h=24*s
  wave([(s*124,228,-54,10),(s*169,374,-94,68),(s*177,482,-105,66),
        (s*259,580+h,-118,73),(s*286,682+h,-105,61),
        (s*231,801+h,-88,60),(s*257,898+h,-72,47),
        (s*242,971+h,-55,22),(s*197,993+h,-34,1)],2)
  wave([(s*145,319,5,9),(s*164,475,7,49),(s*222,559,28,58),
        (s*298,613+h,41,56),(s*295,698+h,46,48),(s*241,784+h,37,44),
        (s*273,864+h,26,32),(s*308,907+h,11,16),(s*348,883+h,2,1)],0)
  wave([(s*152,415,25,3),(s*189,523,63,17),(s*312,585+h,52,24),
        (s*384,681+h,19,21),(s*364,752+h,7,14),(s*301,767+h,-8,1)],0)
  wave([(s*294,665,-21,2),(s*278,731,-17,29),(s*337,793,-2,21),
        (s*371,849,12,14),(s*347,896,9,8),(s*310,895,4,1)],1)
  wave([(s*281,719,10,5),(s*229,809,12,34),(s*253,919,17,32),
        (s*266,970,16,21),(s*232,1004,12,12),(s*189,981,1,1)],1)
mesh=bpy.data.meshes.new('Waves');mesh.from_pydata(verts,[],faces);mesh.update()
obj=bpy.data.objects.new(name+'_Waves',mesh);bpy.context.collection.objects.link(obj)
layer=mesh.uv_layers.new()
for l in mesh.loops: layer.data[l.index].uv=uv[l.vertex_index]
for f in mesh.polygons:f.use_smooth=True
obj.data.materials.append(mat)
bpy.ops.wm.save_as_mainfile(filepath=str(out/(name.lower()+'.blend')))
bpy.ops.export_scene.gltf(filepath=str(out/(name.lower()+'.glb')),export_format='GLB')
print('Hair triangles:',sum(2*len(o.data.polygons) for o in bpy.context.scene.objects))
