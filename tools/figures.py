"""Run blender -b -t 2 -P tools/figures.py from the repository root."""
import bpy as b, json, math, sys, os
from mathutils import Vector
from math import sin, cos, pi
db=json.loads(open("game-db.js").read().split('=',1)[1].strip().rstrip(';'))
s=b.context.scene
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES'
s.cycles.samples=18
s.cycles.max_bounces=3
s.cycles.use_denoising=False
s.render.resolution_x=s.render.resolution_y=400
s.render.resolution_percentage=100
s.render.film_transparent=True
s.render.image_settings.file_format='PNG'
s.view_settings.view_transform='AgX'
s.view_settings.look='AgX - Medium High Contrast'
s.world=b.data.worlds.new('mist')
s.world.color=(.24,.31,.48)
def aim(o,target=(0,0,1.56)):
    o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
b.ops.object.camera_add(location=(-3,-11,4.6))
s.camera=b.context.object
s.camera.data.type='ORTHO'
s.camera.data.ortho_scale=4.35
aim(s.camera)
for loc,energy,rgb,size in [((-4,-5,7),800,(1,.84,.68),4),((3,2,5),1350,(.45,.82,1),3),((1,-4,3),180,(.65,.8,1),4),((-3,2,3),580,(1,.52,.24),2)]:
    b.ops.object.light_add(type='AREA',location=loc)
    o=b.context.object
    aim(o)
    o.data.energy=energy
    o.data.color=rgb
    o.data.shape='DISK'
    o.data.size=size
def mat(c,metal=.35,e=0):
    m=b.data.materials.new(c)
    m.use_nodes=True
    p=m.node_tree.nodes['Principled BSDF'].inputs
    rgb=[(int(c[k:k+2],16)/255)**2.2 for k in (0,2,4)]+[1]
    p['Base Color'].default_value=rgb
    p['Metallic'].default_value=metal
    p['Roughness'].default_value=.33
    p['Emission Color'].default_value=rgb
    p['Emission Strength'].default_value=e
    return m
gold=mat('fdb342',.75)
dark=mat('15142b',.18)
steel=mat('6e83a3',.78)
ivory=mat('ffedc6',.45)
ice=mat('bbdafa',.65)
black=mat('08071a',.1)
def finish(m,scale,rot=(0,0,0),smooth=True):
    o=b.context.object
    o.scale=scale
    o.rotation_euler=rot
    o.data.materials.append(m)
    if smooth:
        for p in o.data.polygons:p.use_smooth=True
    return o
def ball(x,y,z,a,d,h,m,r=0):
    b.ops.mesh.primitive_uv_sphere_add(segments=36,ring_count=24,location=(x,y,z))
    return finish(m,(a,d,h),(0,r,0))
def cone(x,y,z,a,d,h,m,n=32,r=0):
    b.ops.mesh.primitive_cone_add(vertices=n,radius1=a,radius2=d,depth=h,location=(x,y,z))
    return finish(m,(1,1,1),(0,r,0),n>10)
def rod(p,q,a,m,d=None,n=24):
    v=Vector(q)-Vector(p)
    o=cone(*((Vector(p)+Vector(q))/2),a,a if d is None else d,v.length,m,n)
    o.rotation_euler=v.to_track_quat('Z','Y').to_euler()
def line(pts,a,m):
    for p,q in zip(pts,pts[1:]):rod(p,q,a,m)
    for p in pts[1:-1]:ball(*p,a,a,a,m)
def ring(x,y,z,a,w,m,flat=False):
    b.ops.mesh.primitive_torus_add(major_radius=a,minor_radius=w,major_segments=48,minor_segments=12,location=(x,y,z))
    return finish(m,(1,1,1),(0 if flat else pi/2,0,0))
def gem(x,y,z,a,m):
    for i in [-1,1]:rod((x,y,z),(x,y,z+i*a*1.65),a,m,0,5)
def horn(pts,m):
    for j,(p,q) in enumerate(zip(pts,pts[1:])):
        rod(p,q,.16-j*.05,m,max(0,.15-j*.06))
def figure(u):
    hat,w,c,g=u['art']
    coat=mat(c,.48)
    glow=mat(g,.15,2.5)
    trim=ice if hat in ['wolf','fins','wing','cat'] else gold
    tank=u['role']=='수호'
    if hat=='crab':
        ball(0,0,1,.85,.66,.6,coat)
        for i in [-1,1]:
            for j in range(3):
                x=i*(.89+j*.24)
                line([(0,0,1),(x,j*.48-.6,.81),(x*1.18,j*.5-.8,.04)],.1,steel)
                rod((.3*i,0,1.3),(.45*i,j*.33-.4,1.94-j*.13),.28,glow,0,5)
            ball(i*.27,-.63,1,.1,.08,.14,glow)
            ball(i*1.16,-.76,1.2,.38,.32,.4,coat)
            for j in [-1,1]:cone(1.16*i+j*.15,-.76,1.6,.17,0,.52,trim,8,-j*.36)
        return

for idx,u in [(len(db['units']),db['creep'])]:
    if os.path.exists('art/%s.png'%idx):continue
    for o in list(s.objects):
        if o.type=='MESH':b.data.objects.remove(o,do_unlink=True)
    figure(u)
    s.render.filepath=os.path.abspath('art/%s.png'%idx)
    b.ops.render.render(write_still=True)
