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
    # boots, greaves and split mantle
    for i in [-1,1]:
        x=.34*i
        ball(x,.04*i,.42,.255,.265,.39,dark,-.14*i)
        ball(x,-.14+.1*i,.21,.30,.415,.205,coat)
        ball(x,-.13+.1*i,.10,.315,.428,.09,dark)
        cone(x,.1*i,.4,.265,.285,.105,trim)
        ball(i*.49,.35,.99,.37,.28,.92,coat,-i*.45)
        ball(i*.58,.32,.87,.12,.29,.71,trim,-i*.45)
    ball(0,.05,1.12,.64,.47,.69,coat)
    cone(0,0,.83,.66,.47,.46,coat,12)
    cone(0,0,.63,.68,.66,.07,trim,12)
    cone(0,0,.99,.574,.59,.19,dark)
    for i in [-1,1]:
        ball(.24*i,-.365,1.37,.364,.16,.265,coat,i*.35)
        ball(.23*i,-.485,1.29,.29,.055,.05,trim,i*-.41)
    gem(0,-.6,1.3,.145,trim)
    gem(0,-.67,1.3,.094,glow)
    ring(0,0,1.64,.51,.125,trim,True)
    for i in [-1,1]:
        x=.69*i
        ball(x,-.05,1.26,.24,.26,.45,dark,-i*.42)
        size=.435 if tank else .32
        ball(x,0,1.48,size,size,size*.88,trim)
        ball(x,.012,1.56,size*.99,size,size*.8,coat)
        ball(x,-size,1.54,.08,.04,.085,glow)
        if tank or hat=='ram':rod((x,.0,1.68),(1.13*i,0,1.95),.14,trim,0,6)
        ball(.84*i,-.34,1.12,.263,.33,.24,steel)
        ball(.88*i,-.56,1.13,.22,.21,.22,dark)
        for j in range(3):ball(.88*i+(j-1)*.112,-.72,1.13,.066,.070,.134,trim)
    # helmet, recessed faceplate and luminous eyes
    ball(0,0,2.285,.82,.726,.80,coat)
    ball(0,-.409,2.202,.757,.43,.606,trim)
    ball(0,-.474,2.194,.704,.424,.549,black)
    for i in [-1,1]:
        ball(i*.285,-.86,2.17,.095,.054,.167,glow,.23*i)
        ball(i*.296,-.905,2.19,.04,.024,.085,ivory,.23*i)
        ball(i*.635,-.596,2.061,.115,.125,.378,coat,i*.31)
        ball(i*.36,-.802,2.47,.414,.083,.113,coat,-i*.345)
        ball(i*.335,-.863,2.416,.359,.04,.033,trim,-i*.345)
        ball(i*.78,0,2.23,.155,.18,.225,trim)
    gem(0,-.825,2.59,.158,trim)
    gem(0,-.902,2.59,.097,glow)
    for i in [-1,1]:
        if hat in ['ram','bull']:
            pts=[(.49*i,0,2.57),(1.02*i,0,2.76),(1.3*i,-.15,2.45),(1.04*i,-.27,2.1)] if hat=='ram' else [(.52*i,0,2.46),(1*i,0,2.52),(1.25*i,0,2.81),(1.34*i,0,3.34)]
            horn(pts,ivory)
        if hat in ['cat','wolf']:
            cone(.54*i,0,2.99,.37,0,.98,coat,4,i*.32)
            cone(.57*i,-.16,3,.20,0,.56,trim,4,i*.32)
            if hat=='wolf':
                for j in range(3):rod((.59*i,-.25,2.5-j*.19),(1.02*i,-.35,2.66-j*.3),.19,ivory,0,6)
        if hat in ['fins','wing','leaf']:
            for j in range(4):
                ball(i*(.68+j*.082),0,2.83-j*.184,.139,.136,.55-j*.038,[ivory if hat=='wing' else coat,trim][j%2],i*(.51+j*.27))
        if hat=='antler':
            line([(.54*i,0,2.61),(.85*i,0,3),(.96*i,0,3.52)],.085,trim)
            line([(.85*i,0,3),(1.22*i,0,3.22),(1.27*i,0,3.43)],.067,trim)
            gem(i*.96,0,3.51,.076,glow)
        if hat=='crown':
            for j in range(3):
                rod((i*j*.285,-.49,2.65),(i*j*.375,-.5,3.51-j*.16),.2,trim,0,6)
                gem(i*j*.375,-.5,3.51-j*.16,.065,glow)
        if hat=='goggle':
            ring(i*.325,-.84,2.19,.265,.055,gold)
            cone(i*.535,0,2.95,.13,.145,.49,steel)
            cone(i*.535,0,3.17,.163,.163,.09,trim)
    if hat=='witch':
        ball(0,0,2.76,1.13,.98,.117,trim)
        ball(0,0,2.825,1.16,.995,.129,coat)
        cone(0,0,3.075,.689,.306,.584,coat)
        cone(0,0,2.974,.635,.578,.112,dark)
        rod((0,0,3.32),(.58,0,3.565),.325,coat,0)
        gem(.56,0,3.48,.117,glow)
    if hat=='plume':
        for j in range(6):ball(0,j*.18-.36,3.11+.24*sin(j*.74),.17,.221,.29,coat if j%2 else trim)
    if u['cost']==5:
        ring(0,.44,2.4,1.25,.045,glow)
        for j in range(12):gem(1.25*cos(j*pi/6),.44,2.4+1.25*sin(j*pi/6),.09,trim)
    # weapons
    x,y=-1.027,-.68
    if w in ['sword','twins']:
        for i in ([-1,1] if w=='twins' else [-1]):
            a=i*1.04
            rod((a,y,.75),(a,y,1.55),.075,trim)
            ball(a,y,1.4,.38,.11,.09,trim)
            tip=(a*1.53,y,2.42 if w=='twins' else 2.96)
            rod((a,y,1.46),tip,.23,ice,0,4)
            rod((a,y-.15,1.46),tip,.075,glow,0,4)
    elif w=='bow':
        line([(x+.11,y,.32),(x-.4,y,.82),(x,y,1.3),(x-.4,y,1.94),(x+.11,y,2.53)],.072,trim)
        rod((x+.11,y,.32),(x+.11,y,2.53),.021,glow)
    elif w=='gun':
        for i in [-1,1]:
            for a,d,m in [(-.73,.2,trim),(-.87,.171,steel),(-1.18,.205,trim),(-1.22,.146,dark),(-1.24,.08,glow)]:
                rod((i*.94,-.56,1.22),(i*.94,a,1.22),d,m,n=10)
    else:
        rod((x,y,.22),(x,y,2.22),.068,trim)
        for z in [.24,.88,1.41,2.12]:ball(x,y,z,.115,.115,.11,trim)
        if w in ['mace','axe','scythe']:
            ball(x,y,2.14,.243,.217,.34,steel)
            for i in [-1,1]:
                if w=='scythe' and i>0:continue
                ball(x+i*.27,y,2.16,.16,.183,.46 if w!='mace' else .31,ice if w!='mace' else trim,i*.24)
                if w=='scythe':rod((x-.22,y,2.38),(x-.792,y,1.63),.174,ice,0,4)
            gem(x,y-.22,2.14,.117,glow)
        elif w in ['anchor','trident']:
            for j in [-1,0,1]:
                line([(x,y,1.84),(x+j*.32,y,1.96),(x+j*.32,y,2.35)],.05,trim)
                cone(x+j*.32,y,2.46,.125,0,.423,ice,5)
        else:
            ring(x,y,2.41,.348,.062,trim)
            gem(x,y,2.41,.211,glow)
            for j in range({'sun':10,'star':5,'bud':3,'moon':1,'bell':2}[w]):
                a=j*2*pi/{'sun':10,'star':5,'bud':3,'moon':1,'bell':2}[w]
                rod((x+.31*cos(a),y,2.41+.31*sin(a)),(x+.55*cos(a),y,2.41+.55*sin(a)),.096,trim,0,5)
for idx,u in enumerate(db['units']+[db['creep']]):
    if os.path.exists('art/%s.png'%idx):continue
    for o in list(s.objects):
        if o.type=='MESH':b.data.objects.remove(o,do_unlink=True)
    figure(u)
    s.render.filepath=os.path.abspath('art/%s.png'%idx)
    b.ops.render.render(write_still=True)
