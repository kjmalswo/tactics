"""Render Sculta GLBs as transparent portraits for cards and the Canvas fallback.
blender -b -t 2 -P tools/portraits.py [-- slug ...]
"""
import bpy as b, json, os, sys
from pathlib import Path
from mathutils import Vector
db=json.loads(Path('game-db.js').read_text().split('=',1)[1].strip().rstrip(';'))
slugs=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES'
s.cycles.samples=14
s.cycles.max_bounces=3
s.cycles.use_denoising=False
s.render.resolution_x=s.render.resolution_y=640
s.render.resolution_percentage=100
s.render.film_transparent=True
s.render.image_settings.file_format='PNG'
s.view_settings.view_transform='AgX'
s.view_settings.look='AgX - Medium High Contrast'
s.world=b.data.worlds.new('Sky')
s.world.color=(.42,.48,.67)
def aim(o,target=(0,0,9.08)):
    o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
b.ops.object.camera_add(location=(-6,-48,12.4))
s.camera=b.context.object
s.camera.data.type='ORTHO'
aim(s.camera)
for loc,energy,rgb,size in [((-4,-5,7),760,(1,.87,.71),5),((3,2,5),1400,(.42,.81,1),3),((2,-5,3),190,(.7,.81,1),4),((-3,2,4),750,(1,.48,.21),2)]:
    b.ops.object.light_add(type='AREA',location=tuple(4*v for v in loc))
    o=b.context.object
    aim(o)
    o.data.energy=energy*14
    o.data.color=rgb
    o.data.size=size*4
for idx,u in enumerate(db['units']+[db['creep']]+db['bosses']):
    slug=u['model']
    if slugs and slug not in slugs:continue
    b.ops.import_scene.gltf(filepath=os.path.abspath('models/'+slug+'.glb'))
    if u.get('boss'):
        for o in s.objects:
            if o.type=='MESH':
                o.scale/=u['visualScale']
                o.location/=u['visualScale']
    s.camera.data.ortho_scale=22.5 if slug in ["loki","hela"] else 25 if slug=="falcon" else 20.8 if slug in ["groot","wasp","doctor-doom","ultron"] else 19.65
    s.camera.location=(-6,-48,12.4)
    aim(s.camera,(0,0,10.55 if slug in ['loki','hela'] else 9.49 if slug in ['groot','wasp','doctor-doom','ultron'] else 9.11))
    if u is db['creep']:
        s.camera.location=(-7,-47,24)
        aim(s.camera,(0,0,6.55))
    s.render.filepath=os.path.abspath('art/%s.png'%idx)
    b.ops.render.render(write_still=True)
    for o in list(s.objects):
        if o.type=='MESH':b.data.objects.remove(o,do_unlink=True)
    b.data.orphans_purge(do_recursive=True)
