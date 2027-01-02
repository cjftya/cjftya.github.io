"""Run with blender -b --python-exit-code 1 -P scripts/aurelia.py -- OUTPUT_DIR."""
from pathlib import Path
import sys
import bpy,numpy as np
out=Path(sys.argv[sys.argv.index('--')+1]).resolve()
out.mkdir(parents=True,exist_ok=True)
from mathutils import Vector
from math import sin,cos,pi
bpy.ops.wm.read_factory_settings(use_empty=True)
# a strand is sampled along an editable 3D guide with a variable cross section
rear=False
verts=[];faces=[];uv=[]
def lock(points,tone=0):
 p=[Vector(v) for v in points];rows=(len(p)-1)*(4 if rear or tone==2 else 5)
 cols=8 if max(v.w for v in p)<15 else (10 if rear and tone==2 else 12)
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
  roll=(.41 if rear else .24)*sin(phase+t*6)*sin(pi*t)
  width=width*cos(roll)+normal*sin(roll)
  normal=line.cross(width)
  if rear:
   fall=max(0,min(1,(y-405)/400))
   x+=fall*(12*sin(phase+5*t)+9*cos(t*10+phase*.33))
   y+=fall*(15*sin(phase+t*4)+8*cos(t*6))
   z+=fall*10*sin(phase+t*8)
  for i in range(cols+1):
   u=i/cols;angle=(u-.25)*2*pi
   h=sin(angle)*(.76+.09*cos(t*7+phase))*(1+.036*cos(5*angle+3*t))
   q=Vector((x-558,368-y,z*.91))+max(.3,r)*(width*cos(angle)+normal*h)
   a=0 if rear else -.17
   verts.append(((cos(a)*q.x-sin(a)*q.y)/370,-q.z/395,(sin(a)*q.x+cos(a)*q.y)/395))
   uv.append((u,(tone+.01+t*.98+.045*sin(pi*t)*sin(phase))/4))
   k=len(verts)-1
   if i and j: faces.append((k-cols-2,k-cols-1,k,k-1))
lock([(523,248,116,3),(524,193,81,28),(564,182,40,30),(614,199,23,14),(651,262,-84,2)],2)
lock([(437,259,72,6),(408,328,112,34),(398,406,119,42),(427,481,113,25),(481,520,117,2)],2)
lock([(660,253,78,4),(709,315,114,41),(710,368,99,40),(702,411,92,19),(682,465,74,1)],2)
for i in range(4):
 lock([(544,271-16*i,143-38*i,5),(497,219-10*i,149-44*i,31),(417,270-8*i,126-54*i,54),(374,363,92-53*i,46),(380,469,75-44*i,23),(412,516,47-44*i,1)],2)
 lock([(537,266-14*i,156-42*i,4),(592,214-10*i,167-46*i,35),(676,241-10*i,151-50*i,53),(738,297,96-47*i,49),(742,387,51-50*i,25),(720,467,12-46*i,2)],2)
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
obj=bpy.data.objects.new('Aurelia_Fringe',mesh);bpy.context.collection.objects.link(obj)
layer=mesh.uv_layers.new()
for l in mesh.loops: layer.data[l.index].uv=uv[l.vertex_index]
for f in mesh.polygons:f.use_smooth=True
res=768
y,x=np.mgrid[:res,:res]/res
t=(y*4)%1;idx=np.floor(4*y);u=np.cos(2*pi*(x-.25))
edge=(1-u*u)**.65
v=t+.033*np.sin(u*4)+.024*np.cos(8*u+6*t)
ridges=.053*np.sin(35*u+3*t)+.016*np.sin(75*u+5*t)+.016*np.sin(133*u-2*t)
base=(.19+.60*edge+.086*np.cos(11*u+3*t)+ridges-.066*idx)*(.5+.5*np.sin(pi*t)**.35)
spec=(np.exp(-((v-.29)/.08)**2)+.57*np.exp(-((v-.72)/.125)**2))*(.42+.22*np.sin(11*u+1)**2)
k=np.clip(base+spec+.13*np.exp(-((u-.28)/.075)**2),0,1.2)[:,:,None]
pixels=np.ones((res,res,4),dtype='f')
pixels[:,:,:3]=np.clip((np.array([.46,.307,.478])+np.array([.619,.672,.628])*k**.86),0,1)
im=bpy.data.images.new('Silver',width=res,height=res);im.pixels.foreach_set(pixels.ravel());im.filepath_raw=str(out/'silver.png');im.file_format='PNG';im.save();im.pack()
mat=bpy.data.materials.new('Pearl');mat.use_nodes=True;mat.use_backface_culling=True
n=mat.node_tree.nodes;tex=n.new('ShaderNodeTexImage');tex.image=im
mat.node_tree.links.new(tex.outputs[0],n.get('Principled BSDF').inputs[0]);obj.data.materials.append(mat)
rear=True
verts=[];faces=[];uv=[]
def wave(points,tone=1):
 lock([(558+x,y,z,w) for x,y,z,w in points],tone)

# Broad supporting locks behind the head, with alternating arcs and tails.
for i in range(-4,5):
 x=i*39
 z=-239+6*i*i
 d=sin(1.72*i+.4)
 h=865+67*d
 wave([(x*.17,171,-35,23),(x*.47,198,-131+3*i*i,40),(x*.85,284,z*.84,54),(x,411,z,61),
       (x*1.27+40*d,558+32*d,z-17,58),(x*1.13-44*d,717+28*d,z-31,51),
       (x*1.53+26*d,h-105,z-15,44),(x*1.16-21*d,h,z-18,24),
       (x*1.16+32*d,h+28,z-26,11),(x*1.2+69*d,h-23,z-32,1)],2)
for s in [-1,1]:
 for i in range(4):
  x=s*(22+i*47)
  z=-308+6*i*i
  phase=sin(i*1.7+s*.92)*39
  wave([(x*.2,173,-53,2),(x*.59,223,-169+i*i*7,22),(x,352,z+11,33),
        (x*1.22+24*s-phase*.45,483+19*i+phase,z-22,29),(x*1.06-23*s+phase*.48,632+25*i+phase,z-28,36),
        (x*1.45+21*s+phase*.42,758+22*i+phase,z-10,27),(x*1.21-11*s,855+20*i+phase,z-20,12),
        (x*1.1+45*s,901+15*i+phase,z-14,1)],i%2+1)
 wave([(s*150,405,-23,6),(s*205,495,-39,40),(s*275,553,-61,36),
       (s*248,692,-27,41),(s*201,823,8,36),(s*245,934,13,27),
       (s*252,988,17,18),(s*211,1014,16,9),(s*191,1006,2,1)],1)
 for i in range(3):
  z=-34-i*66
  h=39*i+23*s
  wave([(s*120,237,z*.47,7),(s*179,371,z,48),(s*168,472+h*.5,z-15,45),
        (s*207,535+h,z-14,48),(s*283,598+h,z-17,51),(s*294,690+h,z-6,42),
        (s*238,787+h,z,36),(s*272,863+h,z+17,30),(s*281,911+h,z+30,16),
        (s*225,931+h,z+58,7),(s*210,909+h,z+62,1)],i%2+1)
 wave([(s*143,358,7,7),(s*155,486,9,39),(s*208,558,14,49),
       (s*295,603,29,45),(s*310,682,34,39),(s*242,776,25,37),
       (s*271,855,14,32),(s*292,926,9,23),(s*337,959,8,13),(s*370,919,3,1)],0)
 wave([(s*147,392,28,2),(s*190,518,28,16),(s*307,554,-29,18),
       (s*350,618,-42,13),(s*322,664,-34,8),(s*305,650,-22,1)],0)
 wave([(s*156,469,17,5),(s*235,565,40,20),(s*351,615,17,27),
       (s*392,700,2,22),(s*352,761,-3,16),(s*306,735,10,1)],1)
 wave([(s*201,534,-18,5),(s*310,616,-34,26),(s*290,738,-61,24),
       (s*370,813,-8,21),(s*369,869,17,14),(s*327,895,11,7),(s*293,860,13,1)],0)
 # Staggered loops and shorter strands break the outer silhouette.
 h=31*s
 wave([(s*160,447,22,1),(s*185,520,52,10),(s*241,579+h,74,15),
       (s*306,623+h,69,13),(s*319,684+h,74,10),(s*263,764+h,69,8),
       (s*252,813+h,56,5),(s*277,846+h,46,1)],0)
 wave([(s*181,500,-42,3),(s*281,579,-30,14),(s*372,645+h,-22,9),
       (s*388,689+h,2,6),(s*360,747+h,21,3),(s*325,754+h,34,.4)],1)
 wave([(s*257,615,53,2),(s*283,701,66,14),(s*215,786,56,16),
       (s*230,854,57,13),(s*271,925,51,7),(s*234,974,34,1)],1)
 # Fine strands crossing the broader waves.
 wave([(s*143,418,69,1),(s*181,529,66,7),(s*303,589,78,9),
       (s*350,682,61,8),(s*301,757,58,7),(s*297,829,51,4),(s*343,855,37,1)],0)
mesh=bpy.data.meshes.new('Waves');mesh.from_pydata(verts,[],faces);mesh.update()
obj=bpy.data.objects.new('Aurelia_Waves',mesh);bpy.context.collection.objects.link(obj)
layer=mesh.uv_layers.new()
for l in mesh.loops: layer.data[l.index].uv=uv[l.vertex_index]
for f in mesh.polygons:f.use_smooth=True
obj.data.materials.append(mat)
bpy.ops.wm.save_as_mainfile(filepath=str(out/'aurelia.blend'))
bpy.ops.export_scene.gltf(filepath=str(out/'aurelia.glb'),export_format='GLB')
print('Hair triangles:',sum(2*len(o.data.polygons) for o in bpy.context.scene.objects))
