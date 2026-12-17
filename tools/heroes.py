"""Rebuild the human-scale Sculta roster. See anatomy/README.md."""
from pathlib import Path
from math import sin,cos,pi,atan2,degrees,hypot,copysign
import json, os, sys, struct, subprocess, tempfile
import numpy as np
from scipy.spatial.transform import Rotation
from scipy.spatial import cKDTree

db=json.loads(Path('game-db.js').read_text().split('=',1)[1].strip().rstrip(';'))
cache=np.load('tools/anatomy/morphs.npz')
base,faces,targets=cache['base'],cache['faces'],cache['targets']
ink='141827'; black='0a0b10'; suit='242b38'; iron='485264'; steel='90a2b6'; white='e6edf6'
gold='dfa641'; red='b31224'; wine='641426'; blue='1b3c64'; brown='58332a'; teal='09634b'
skin='d49675'; hair='251b1b'; cyan='83ecff'; fire='ffa42c'; silver='c5d1d9'
sides=(-1,1)
# Compression suit, leg panels, boots, face, hair
palette={
 'war-machine':('292d38',suit,ink,'141928',black),
 'black-widow':('191b24','171923',ink,'efb498','782719'),
 'hawkeye':('2f2239',suit,ink,'d49974','503224'),
 'falcon':('434655',suit,red,'894b30','1c1012'),
 'star-lord':('64172a','3c2530',ink,'db9975','8d5129'),
 'wong':('6f2134','312035',ink,'c48052','20191d'),
 'bucky':('191e28','222731',ink,'d8a482','332322'),
 'shang-chi':('ae2330','161722',ink,'d5976c','17131a'),
 'deadpool':('9c1724','921a25',ink,'9d1624',black),
 'captain-america':('1d4269','20395c','712430',skin,hair),
 'black-panther':('181a27','191b26','131520',ink,black),
 'ant-man':('252631',ink,'221f28',iron,black),
 'venom':('101626','101626','101626',ink,black),
 'spider-man':('c41024','161721',red,red,black),
 'vision':('21556d','204d66','651933','9f3252',black),
 'iron-man':('991123','a67132','961423',gold,black),
 'hulk':('67934b','3e4a65','618c43','699444','1b281d'),
 'loki':('212532','1a1b20',ink,'eab290','1d1520'),
 'thor':('252836',ink,ink,'da966d','704329'),
 'scarlet-witch':('8b182b','181628','431426','f0af8f','803317'),
 'doctor-strange':('1a385a','131e31',ink,'da9d79','27191a')
}
def clamp(a):return np.clip(a,0,1)
def ease(a):
    t=clamp(a)
    return t*t*(3-2*t)
def vec(*x):return np.array(x,float)
def unit(x):return x/np.linalg.norm(x)
def align(a,b):
    n=np.cross(unit(a),unit(b))
    return Rotation.from_rotvec(unit(n)*atan2(np.linalg.norm(n),unit(a)@unit(b))).as_matrix()
def fmt(x):
    if isinstance(x,(list,tuple,np.ndarray)):
        l,r=('(',')') if isinstance(x,tuple) else ('[',']')
        return l+','.join(map(fmt,x))+r
    return str(round(float(x),5))
def pt(p):return (p[0],-p[1],p[2])
def add(primitive,m,p=None,rot=None,scale=None,soft=False):
    mode=m[0] if m[0] in '*+' else ''
    c=m.lstrip('*+')
    rgb=fmt(tuple(int(c[i:i+2],16)/255 for i in (0,2,4)))
    st=joint+'_'+str(len(lines))+' = '+primitive
    for op,v in [('scale',scale),('rot',rot),('move',pt(p) if p is not None else None)]:
        if v is not None:st+=' | '+op+fmt(tuple(v))
    if soft:st+=' | smooth(angle=65)'
    st+=' | mat("'+c+('steel' if mode=='*' else 'lit' if mode else '')+'",color='+rgb
    if mode=='*':st+=',metallic=.72,roughness=.28'
    elif mode=='+':st+=',emissive='+rgb+',emissive_strength=1.4'
    else:st+=',roughness=.52'
    lines.append(st+')')
def orb(m,x,y,z,a,b,c,angle=0,n=24):
    add(f'sphere(1,segs={n},rings={max(8,n//2)})',m,(x,y,z),(0,angle,0),(a,b,c),True)
def box(m,x,y,z,w,d,h,angle=0,bevel=.034):
    r=min(bevel,w*.23,d*.23,h*.23)
    add('box'+fmt((w,d,h))+(f' | bevel(all,{r:.5f},segs=2)' if r else ''),m,(x,y,z),(0,angle,0))
def rod(m,p,q,r,end=None,n=20):
    a,b,c=np.subtract(pt(q),pt(p))
    length=hypot(a,b,c)
    if length<.0001:return
    add(f'cone({r:.5f},{r if end is None else end:.5f},{length:.5f},segs={n})',m,(np.array(p)+q)/2,(0,degrees(atan2(hypot(a,b),c)),degrees(atan2(b,a))),soft=n>9)
def cord(m,r,*pts):
    if len(pts)==2:rod(m,*pts,r,n=10)
    else:add('tube('+fmt([pt(p) for p in pts])+',r='+str(round(r,5))+')',m,soft=True)
def ring(m,x,y,z,r,t,rx=90,ry=0):
    add(f'torus({r},{t},segs=48,rings=10)',m,(x,y,z),(rx,ry,0),soft=True)
def plate(m,y,d,points):
    add('extrude2d('+fmt(points)+',0,'+str(d)+')',m,(0,y,0),(90,0,0))
def fabric(m,grid,t=.025):
    add('sheet('+fmt([[pt(p) for p in row] for row in grid])+',t='+str(t)+')',m,soft=True)
def shell(m,levels,n=48,e=.87):
    def sp(x):return copysign(abs(x)**e,x)
    rings=[]
    for z,w,d,*center in levels:
        x,y=center or (0,0)
        rings.append((z,[(x+w*sp(cos(i*2*pi/n)),-y+d*sp(sin(i*2*pi/n))) for i in range(n)]))
    add('loft('+fmt(rings)+f',segs={n})',m,soft=True)
def disk(m,x,y,z,r,depth=.05):
    add(f'cyl({r},{depth},segs=48,axis=y)',m,(x,y,z),soft=True)
def star(m,x,y,z,r):
    pts=[(x+sin(i*pi/5)*r*(.43 if i%2 else 1),z+cos(i*pi/5)*r*(.43 if i%2 else 1)) for i in range(10)]
    plate(m,y,.04,pts)
def bezier(*points,n=12):
    a=np.asarray(points,float);t=np.linspace(0,1,n)[:,None,None]
    while a.shape[-2]>1:a=a[...,1:,:]*t+a[...,:-1,:]*(1-t)
    return a[:,0,:]
def ribbon(m,pts,widths,t=.03):
    grid=[]
    for (x,y,z),w in zip(pts,widths):grid.append([(x-w,y,z),(x,y+.35*w,z),(x+w,y,z)])
    fabric(m,grid,t)
def handtargets(i):
    # Elbow and grip guide vectors, with lengths preserved by the rig.
    if brute:return (1.5,.05,-2.5),(.45,1.4,-2.5)
    if hero=='star-lord' and i>0:return (1.91,.317,-1.362),(.83,2.452,.24)
    if hero=='thor' and i<0:return (.41,.4,-2.5),(-.25,2.6,-.72)
    if hero=='hawkeye':return ((1,.4,-2.5),(-2.05,1.52,.04)) if i<0 else ((1.73,.7,-1.89),(.98,2,-.57))
    if hero=='spider-man':return ((1.6,.09,-2.23),(1.56,1.17,-1.75)) if i<0 else ((.92,.04,-2.44),(-.41,2.24,.47))
    if hero in ['doctor-strange','loki','wong','scarlet-witch','vision','iron-man','star-lord']:
        if i<0:return (.93,.18,-2.47),(.52,2.4,.23 if hero not in ['star-lord','iron-man'] else 1.08)
        if hero in ['loki','vision','scarlet-witch']:return (1.56,0,-2.2),(1.82,1.49,-.81)
    if hero=='shang-chi':return (1.04,.09,-2.36),(-1.55,1.87,.92 if i<0 else -.24)
    if hero=='captain-america' and i>0:return (.79,0,-2.5),(-.68,2.32,-.43)
    return (.76,.06,-2.52),(.18,.83,-2.67)
def anatomy():
    global arms,eyes,chin,figure,front,bones
    ethnic=4 if hero=='falcon' else 3 if hero in ['shang-chi','wong'] else 2 if female else 0
    morph=targets[ethnic].copy()
    age={'thor':.18,'doctor-strange':.35,'hawkeye':.25,'star-lord':.13,'wong':.18,'bucky':.09}.get(hero,0)
    morph+=age*(targets[1]-targets[0])
    strength=.55 if female else (1.52 if brute else .76 if hero in ['spider-man','loki','doctor-strange'] else 1.04)
    v=(base+morph+strength*targets[6 if female else 5])[:,[0,2,1]].astype(float)
    v[:,2]-=v[:-9,2].min();v*=18/v[:-9,2].max()
    x,y,z=v.T.copy()
    # Shoulder girdle and chest proportions transition smoothly into the neck.
    width=1.02 if female else (1.43 if brute else 1.16 if armor or hero=='thor' else 1.09)
    height=ease((z-9)/4)*(1-ease((z-14.6)/1.1))
    v[:,0]*=1+height*(width-1)
    v[:,1]*=1+height*(.42 if brute else .08 if not female else .03)
    if brute:
        v[:,0]*=1+.17*(1-height)*(1-ease((z-14.5)/1.3))
        v[:,1]*=1+.31*ease((z-14.8)/.9)
        v[:,1]+=ease((z-14.45)/1.35)*.67
        v[:,2]+=1.02*np.exp(-((abs(x)-1.03)/.95)**2)*ease((z-13.32)/1.51)*(1-ease((z-14.91)/.83))
        v[:,0]*=1+.135*ease((z-10.4)/2.5)*(1-ease((z-14.84)/.86))
    if hero=='wong':
        v[:,0]*=1+.19*ease((z-8)/2)*(1-ease((z-12)/3))
    if hero in ['doctor-strange','loki','bucky','star-lord','falcon','thor','hulk','wong','shang-chi','vision','black-widow','scarlet-witch','hawkeye','captain-america']:
        jaw={'loki':-.072,'thor':.086,'hulk':.13,'wong':.098,'doctor-strange':-.041,'star-lord':.054,'scarlet-witch':-.051}.get(hero,0)
        v[:,0]*=1+jaw*ease((z-15.4)/.5)*(1-ease((z-16.2)/.83))
    # Subtle contrapposto. Stagger the feet without narrowing the stance.
    v[:,1]+=np.sign(x)*ease((8.2-z)/5)*(.75 if hero in ['hawkeye','spider-man','black-panther'] else .36)
    v[:,0]+=np.sign(x)*ease((8.2-z)/5)*(.81 if hero in ['hawkeye','spider-man','black-panther'] else .23 if not female else -.03)
    if masked:
        shrink=ease((z-15.18)/.52)
        v[:,0]*=1-.19*shrink
        v[:,1]+=(.47-v[:,1])*.28*shrink
    sh,el,wr,eyes,up,down,chin,knee,ankle=v[-9:].copy()
    arms={}
    # Blend rigid bone rotations in the shoulder, elbow and wrist regions.
    for i in sides:
        side=vec(i,1,1)
        a,b=handtargets(i)
        e=sh+unit(a)*(2.93 if brute else 2.66)
        w=e+unit(b)*(2.93 if brute else 2.51)
        r1=align(el-sh,e-sh);r2=align(wr-el,w-e)
        rest=v*side
        mask=ease((x*i-1.72+(z-13.2)*.29)/.67)*ease((z-8.6)/.7)*(1-ease((z-14.59)/.71))
        # Keep torso vertices still below the armpit.
        mask*=ease((x*i-1.78)/.31)
        upper=(rest-sh)@r1.T+sh
        lower=(rest-el)@r2.T+e
        along=(rest-el)@unit(wr-sh)
        mix=ease((along+.57)/1.14)[:,None]
        posed=upper*(1-mix)+lower*mix
        fore=unit(w-e)
        hand=(rest-wr)@unit(wr-el)
        grip=hero not in ['vision','scarlet-witch','doctor-strange','black-panther','spider-man','venom','iron-man']
        if grip:
            short=w+(posed-w)*(.41 if not brute else .46)
            posed+=(short-posed)*ease((hand+.01)/.4)[:,None]
        if brute:
            for anchor,direction,factor,k in [(sh,unit(e-sh),.42,1-mix),(e,fore,.49,mix)]:
                offset=posed-anchor
                posed+=(offset-(offset@direction)[:,None]*direction)*factor*k
        v+=(posed*side-v)*mask[:,None]
        arms[i]=[p*side for p in (sh,e,w,w+fore*(.49 if not brute else .65))]
    if hero=='hulk':
        xx,yy,zz=v.T
        yy+=ease((yy-1.085)/.419)*ease((1.18-abs(xx))/.28)*ease((zz-10.37)/.48)*ease((13.58-zz)/.55)*(.15+.082*np.cos(zz*9.216))*(1-.67*np.exp(-(xx/.13)**2))
    figure=v[:-9]
    # Classify on the unposed body so a hand in front of the chest stays on its arm.
    bones=np.zeros(len(v),np.uint16)
    bones[z>15.21]=1
    for i in sides:
        bones[(x*i>1.97)&(z>7.86)&(z<15.21)]=2+int(i>0)
        bones[(z<9.26)&(x*i>0)&(bones==0)]=4+int(i>0)
    bones=bones[:-9]
    # Sample the posed front surface to bind small pieces of trim.
    q=figure[(figure[:,1]>.23)&(abs(figure[:,0])<2.1)]
    tree=cKDTree(q[:,[0,2]])
    def sample(x,z):
        d,idx=tree.query([x,z],k=5)
        return float(np.average(q[idx,1],weights=1/(.015+d)**2))
    front=sample

def finish(path):
    # Paint the subdivided suit and exposed face in glTF linear vertex colors.
    raw=path.read_bytes();size=struct.unpack_from('<I',raw,12)[0]
    scene=json.loads(raw[20:20+size]);binary=raw[28+size:]
    def values(part):
        a=scene['accessors'][part];b=scene['bufferViews'][a['bufferView']]
        return np.frombuffer(binary,dtype='<f4',count=a['count']*3,offset=b.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,3)
    def colors(p,bone):
        x,z,y=p.T;u=abs(x)
        rgb=np.empty(p.shape,float)
        def paint(where,col):
            rgb[where]=list(bytes.fromhex(col.lstrip('*+')))
        paint(slice(None),main)
        arm=(bone==2)|(bone==3)
        legs=(z<9.97)&~arm
        paint(legs,pants)
        if hero not in ('venom','hulk'):paint(legs&(z<3.76),boot)
        if hero=='hulk':paint(legs&(z<5.98+.28*np.sin(9*x)),main)
        if hero in ['shang-chi','hawkeye','falcon']:paint(arm&(z<(14.39 if hero=='hawkeye' else 12.49)),face)
        if hero=='scarlet-witch':paint(arm&(z>12.72),face)
        if hero=='captain-america':paint(arm&(z<12.86)&(z>11.61),white)
        if hero=='bucky':paint(arm&(x>0),steel)
        if hero=='deadpool':paint((arm&(z>13.55))|((u>1.13)&~arm&(z<13.72)&(z>10.24)),ink)
        if hero=='black-widow':paint((u>1.17)&(z<13.87)&(z>10.35),ink)
        if hero=='ant-man':paint((u<.57)&(z>10.21)&(z<13.74),red)
        if hero=='shang-chi':paint((z>9.87)&(z<12.13)&(y>1.898),face)
        if hero=='spider-man':paint(((arm&(z<13.77))|((u>.62)&(z<13.27)))&(z>10.25),ink)
        if hero=='iron-man':
            paint(arm&(z>11.92),gold)
            paint(legs&(z>8.75),main)
        if hero=='thor':paint(arm,iron)
        if hero=='venom':paint((u<.48*(1+.22*np.sin(6*z)))&(z>11.36)&(z<13.93)&(abs(y)>.65),white)
        for i,(a,b,w,h) in arms.items():
            hand=np.linalg.norm(p[:,[0,2,1]]-h,axis=1)<1.18
            glove=face if hero in ['wong','doctor-strange','shang-chi','star-lord','vision','thor','loki','scarlet-witch'] else ink
            if hero in ['spider-man','iron-man']:glove=red
            if hero=='captain-america':glove=wine
            if brute:glove=main
            paint((hand & (arm|(y>1.93))) | (arm & (z<9.41) & (u>2.48)),glove)
        if not masked:
            paint(z>15.15,face)
            if hero!='vision':
                ex,ey,ez=eyes
                lid=(z>ez-.17)&(z<ez+.089)&(abs(u-ex)<.195)&(y>ey)
                rgb[lid]*=.795
                rgb[(abs(u-.157)<.084)&(abs(z-(ez-.386))<.061)&(y>ey+.166)]*=.65
                rgb[(z>15.76)&(z<ez-.561)&(u>.248)&(y>ey-.194)]*=.914
                paint((z>16.63)&(y<.49),hc)
                paint((u<.95)&(z>17.69-.49*u*u)&(y>0),hc)
                paint((z>16.135+.059*u)&(z<16.216+.068*u)&(u<.253)&(y>1.474),('a64942' if female else 'af6855') if not brute else '41532e')
                if hero in ['thor','star-lord','doctor-strange','falcon']:
                    beard=(z<15.99+.79*u*u)&(z>15.56)&(y>.95)
                    if hero=='doctor-strange':beard&=u<.265
                    paint(beard,hc)
            if hero=='captain-america':paint(z>17.11,blue)
        if hero=='star-lord':paint((u<.56+.13*(z-10.4))&(y>.72)&(z>10.23)&(z<14.81),'c3babb')
        return np.round((rgb/255)**2.2*65535).astype('<u2')
    mesh=next(m for m in scene['meshes'] if m['name']=='figure')
    for p in mesh['primitives']:
        pts=values(p['attributes']['POSITION'])
        bone=bones[cKDTree(figure).query(pts[:,[0,2,1]])[1]]
        extras=np.stack((bone,np.zeros_like(bone)),axis=1).astype('<u2')
        p['attributes']['_BONE']=len(scene['accessors'])
        scene['accessors'].append(dict(bufferView=len(scene['bufferViews']),componentType=5123,count=len(bone),type='SCALAR'))
        scene['bufferViews'].append(dict(buffer=0,byteOffset=len(binary),byteLength=extras.nbytes,target=34962,byteStride=4))
        binary+=extras.tobytes()
        col=colors(pts,bone)
        col=np.column_stack([col,np.full(len(col),65535,dtype=np.uint16)]).astype('<u2')
        p['attributes']['COLOR_0']=len(scene['accessors'])
        scene['accessors'].append(dict(bufferView=len(scene['bufferViews']),componentType=5123,normalized=True,count=len(col),type='VEC4'))
        scene['bufferViews'].append(dict(buffer=0,byteOffset=len(binary),byteLength=col.nbytes,target=34962))
        binary+=col.tobytes()
    scene['buffers'][0]['byteLength']=len(binary)
    scene['asset']['copyright']='Anatomy derived from MakeHuman CC0. Sculta 0.4.7.'
    j=json.dumps(scene,separators=(',',':')).encode()
    j+=b' '*(-len(j)%4)
    path.write_bytes(struct.pack('<4sIIII',b'glTF',2,len(j)+28+len(binary),len(j),0x4e4f534a)+j+struct.pack('<II',len(binary),0x004e4942)+binary)
    return sum(n['extras']['sculta']['tris'] for n in scene['nodes'])

def path2(m,r,pairs,offset=.04):
    pts=[]
    for a,b in zip(pairs,pairs[1:]):
        for x,z in np.linspace(a,b,max(2,int(hypot(*np.subtract(a,b))*6)),endpoint=False):
            pts.append((x,front(x,z)+offset,z))
    x,z=pairs[-1];pts.append((x,front(x,z)+offset,z))
    cord(m,r,*pts)
def mirror(i,pts):return [(i*x,z) for x,z in pts]
def tint(c,f):
    return ''.join('%02x'%min(255,int(v*f)) for v in bytes.fromhex(c))
def lock(m,points,radii,n=10):
    # Tapered swept cross sections. Parallel transport prevents flips at the tip.
    p=np.asarray(points)
    tangents=np.gradient(p,axis=0)
    ref=vec(1,.1,0)
    rows=[]
    for c,v,r in zip(p,tangents,radii):
        s=unit(np.cross(v,ref))
        ref=unit(np.cross(s,v))
        rows.append([c+r*(ref*cos(t)+s*sin(t)) for t in np.linspace(0,2*pi,n+1)[:-1]])
    # Closed cross-section swept around the centreline, as a Sculta OBJ asset.
    verts=np.vstack(rows)
    polys=[]
    for k in range(len(rows)-1):
        for j in range(n):
            a=k*n+j;b=k*n+(j+1)%n
            polys.append([a,b,b+n,a+n])
    polys.extend([list(reversed(range(n))),list(range(len(verts)-n,len(verts)))])
    key=joint+m.lstrip('*+')+'.obj'
    if key not in assets:
        assets[key]=''
        add('load("'+key+'")',m,soft=True)
    start=assets[key].count('v ')
    assets[key]+=''.join('v %.6f %.6f %.6f\n'%pt(v) for v in verts)+''.join('f '+' '.join(str(i+1+start) for i in f)+'\n' for f in polys)
def hairdo():
    rng=np.random.default_rng(list(palette).index(hero))
    long=hero in ['bucky','scarlet-witch','loki']
    short=hero in ['falcon','wong']
    height=-.037 if short else .087 if not long else .019
    cy=.52 if not brute else 1.4
    depth=1.08 if not brute else 1.41
    if hero!='loki':
        cap=[]
        for a in np.linspace(.012,1,20):
            row=[]
            for t in np.linspace(-pi,pi,65):
                u=a*(1.74-.64*cos(t)+.071*sin(t*4)+.072*sin(t*7))
                row.append((.848*sin(t)*sin(u),cy+depth*sin(u)*cos(t),16.94+(1.08+height*.56)*cos(u)))
            cap.append(row)
        fabric(hc,cap,.058)
        for j in range(51):
            x=(j-25)/27;d=np.sqrt(1-x*x)
            p=bezier((x*.86,cy+depth*.82*d,17.47-.43*x*x),
                (x*.92-.22,cy+depth*1.14*d,17.72+.24*d+height-.52*x*x+rng.uniform(0,.14)),
                (x*.91+.26*d,cy-.58,18.21-.94*x*x+height),
                (x*.81+.18*d,cy-depth*d,17.28-.5*x*x),n=16)
            if short:p[:,2]-=.21
            if brute:
                p[:,0]+=.103*np.sin(np.linspace(0,8,16)+j)
                p[:,2]-=rng.uniform(.108,.29)
                p[0,2]-=.157*sin(j)
            if hero=='black-widow':p[:,2]-=.093
            if hero in ['thor','hawkeye','shang-chi']:p[:,2]-=.085+.118*cos(j*1.54)
            if hero in ['bucky','scarlet-witch']:
                p[:,0]+=.106*np.sign(x)*np.sin(np.linspace(.085,pi,16))
                p[:4,2]-=.167*np.exp(-x*x*4)
            if hero in ['thor','shang-chi','hawkeye','star-lord','doctor-strange']:
                p[:,0]-=.142*np.sin(np.linspace(.1,pi,16)+.122*j)
                p[:3,2]-=.13*cos(j*.65)+.071
            if short:continue
            lock(tint(hc,rng.choice([.84,1,1.24,1.45])),p,.016+(.048 if short else .083)*np.sin(np.linspace(.12,pi-.02,len(p))))
    if not short and hero!='loki':
        for i in sides:
            for j in range(18):
                d=j/18
                curve=bezier((.641*i,1.153-.75*d,17.574+.313*d),(.973*i,1.034-.71*d,17.277),(.84*i,.766-.54*d,16.64+.33*d))
                lock(tint(hc,1+.191*sin(j)),curve,np.linspace(.121,.019,len(curve)))
    if long:
        for j,t in enumerate(np.linspace(-2.13,2.13,57)):
            x=np.sin(t);y=-np.cos(t)
            length={'bucky':2.94,'loki':3.05,'scarlet-witch':5.45}[hero]*rng.uniform(.83,1.1)
            p=bezier((.6*x,cy+.64*y,17.8),(1.23*x,cy+1.4*y,16.8),(1.05*x,cy+1.4*y,15.4),
                     (1.55*x,.24+1.88*y+max(y,0)*1.22,17.68-length),n=20)
            p[:,0]+=.11*np.sin(np.linspace(0,length*2,20)+t*3)
            lock(tint(hc,rng.choice([.83,1,1.24,1.41])),p,np.interp(np.arange(20),[0,5,14,19],[.085,.17,.15,.012]))
    if hero=='black-widow':
        for j in range(3):
            p=np.array([(1.35*np.sin(t*1.6)+.12*sin(24*t+j*2),-.51+2.18*t*t+.14*cos(24*t+j*2),17.7-4.44*t) for t in np.linspace(0,1,48)])
            lock(tint(hc,1+.23*j),p,np.linspace(.23,.074,48))
    if hero=='doctor-strange':
        for i in sides:
            for j in range(9):
                cord('afa9a4',.035,*bezier((i*.73,1.12,17.37-j*.045),(i*.95,.59,17.6-j*.04),(i*.71,-.32,17.21-j*.07)))
def faceparts():
    global joint
    joint='head'
    if masked:
        helmet()
        return
    for i in sides:
        x,y,z=eyes
        x*=i
        y-=.016 if not brute else .012
        r=.18 if not brute else .235
        orb('ede6d9',x,y,z,.173,r,.154,n=32)
        orb('4c655c' if hero in ['thor','bucky','black-widow','hawkeye','scarlet-witch','loki'] else '412b20',x,y+r-.008,z,.068,.018,.072)
        orb(black,x,y+r+.005,z,.036,.012,.038,n=16)
        orb(white,x-.018,y+r+.015,z+.026,.012,.009,.012,n=12)
        if hero!='vision':
            bx=np.linspace(.09,.597,17)
            bz=z+.133+.072*np.sin(np.linspace(-.38,2.81,len(bx)))
            by=[front(i*t,k) for t,k in zip(bx,bz)]
            curve=np.polyval(np.polyfit(bx,by,2),bx)
            lock(tint(hc,.682),np.stack((i*bx,curve+(.095 if brute else .066),bz),1),np.interp(bx,[.09,.158,.41,.597],[.021,.063,.047,.009])*(1.27 if brute else .791 if female else 1))

        if hero in ['thor','doctor-strange','star-lord','falcon','wong']:
            path2(hc,.039,mirror(i,[(.019,16.32),(.168,16.306),(.293,16.238),(.32,16.14)]),.049)
            for j in range(6):
                x=i*(.03+j*.04)
                cord(hc,.032,*bezier((x,front(x,16.04)+.038,16.04),(x,1.68,15.85),(x*.72,1.41,15.7),n=6))
    if hero=='vision':
        for i in sides:
            path2('*287485',.127,mirror(i,[(.03,17.38),(.35,17.73),(.47,17.82)]))
            path2('*287485',.067,mirror(i,[(.68,17.3),(.71,16.84),(.58,16.35),(.42,16.04)]))
            disk('*287485',i*.805,.56,16.85,.2,.32)
        orb('+'+gold,0,1.585,17.32,.103,.068,.144)
    elif hero=='captain-america':
        shell(blue,[(17.04,.92,1.135,0,.54),(17.45,.84,1.06,0,.53),(17.81,.63,.84,0,.51),(18.04,.31,.42,0,.51),(18.1,.09,.13,0,.53)])
        for i in sides:
            path2(blue,.102,mirror(i,[(0,17.1),(.42,17.16),(.64,17.08),(.68,16.72),(.4,16.61),(.17,16.68),(.066,16.84),(0,17.1)]),.062)
            orb(blue,i*.769,.65,16.866,.167,.69,.67)
            cord(brown,.06,(i*.79,.85,16.62),(i*.46,1.15,15.79),(0,1.41,15.718))
        for i in sides:cord(white,.043,(0,1.69,17.735),(i*.166,1.73,17.297))
        box(white,0,1.73,17.46,.215,.04,.064)
    else:hairdo()
    if hero in ['loki','scarlet-witch']:
        m='*'+(gold if hero=='loki' else red)
        for i in sides:
            plate(m,1.58,.1,mirror(i,[(0,17.04),(.4,17.27),(.98,18.27),(.85,17.24),(.29,17.115),(0,16.96)]))
            cord(m,.068,(i*.115,1.661,17.18),(i*.61,1.57,17.34),(i*.865,.92,17.48),(i*.77,.35,17.45))
            if hero=='loki':
                p=bezier((i*.52,1.26,17.54),(i*1.11,2.37,18.7),(i*1.586,2.61,21.9),(i*.72,1.37,20.79),n=36)
                lock(m,p,np.linspace(.275,.012,36),24)
                cord(m,.084,(i*.83,1.061,17.4),(i*.74,1.032,16.352),(i*.42,1.19,15.81))
        if hero=='loki':
            shell('*946328',[(17.32,.927,1.14,0,.53),(17.82,.78,.9,0,.52),(18.18,.34,.39,0,.49),(18.22,.09,.16,0,.49)])
    if hero=='falcon':
        for i in sides:
            orb(ink,i*.37,1.44,16.91,.449,.224,.254,-i*9)
            orb('*ac1421',i*.37,1.486,16.91,.423,.235,.215,-i*9)
            cord(ink,.072,(i*.71,1.45,16.98),(i*.813,.62,16.99),(i*.8,.18,16.89))
def helmet():
    color='*'+(main if armor else silver) if armor or hero=='ant-man' else face
    ven=hero=='venom';pan=hero=='black-panther';sp=hero=='spider-man'
    scale=1.19 if ven else 1
    cy=.54 if not ven else 1.33
    levels=[(15.55,.24,.43,.39),(15.638,.482,.74,.213),(15.86,.63,.9,.129),(16.24,.777,1.038,.057),(16.78,.891,1.129,.02),(17.23,.88,1.1,0),(17.57,.81,1,-.03),(17.84,.64,.807,-.05),(18.045,.374,.48,-.055),(18.123,.09,.11,-.055)]
    shell(color,[(z,w*scale,d*scale,0,cy+dy) for z,w,d,dy in levels],64,.78 if armor else 1)
    def point(x,z,offset=.047):
        w,d,dy=[np.interp(z,[l[0]for l in levels],[l[j]for l in levels]) for j in (1,2,3)]
        e=2.56 if armor else 2
        return (x*scale,cy+dy+d*scale*max(.01,1-abs(x/w)**e)**(1/e)+offset,z)
    def panel(m,rings,offset=.048):
        fabric(m,[[point(x,z,offset) for x in np.linspace(a,b,13)] for z,a,b in rings],.046)
    if armor:
        goldplate='*'+(gold if hero=='iron-man' else silver)
        panel(goldplate,[(17.671,-.594,.594),(17.43,-.68,.68),(17.01,-.758,.758),(16.664,-.721,.721),(16.414,-.556,.556),(16.135,-.485,.485),(15.935,-.314,.314),(15.776,-.306,.306)])
        panel('*'+main,[(17.79,-.42,.42),(17.36,-.18,.18),(17.26,-.15,.15)],.129)
        cord(ink,.03,*[point(x,15.98-.09*abs(x),.107) for x in np.linspace(-.42,.42,16)])
    if hero=='ant-man':
        panel('*'+red,[(z,-.108,.108) for z in np.linspace(17.99,16.93,15)])
        for r,y,m in [(.287,1.65,ink),(.24,1.73,'*'+steel),(.18,1.804,black),(.13,1.83,'*'+iron)]:disk(m,0,y,15.996,r,.134)
    if sp:
        for t in np.arange(-1.32,1.4,.33):
            cord('64101e',.012,*[point(t*.591*np.sin((z-15.55)*1.15),z,.024) for z in np.linspace(15.61,18.047,23)])
        for z in np.arange(15.936,17.86,.318):
            cord('64101e',.013,*[point(x,z+.046*cos(x*21),.021) for x in np.linspace(-.59,.59,29)])
    for i in sides:
        def eye(m,rows,off):
            panel(m,[(z,i*l,i*r) for z,l,r in rows],off)
        if armor or pan:
            eye(black,[(17,.639,.73),(16.865,.089,.698),(16.696,.136,.526),(16.672,.217,.374)],.109)
            eye('+'+(red if hero=='war-machine' else white if pan else cyan),[(16.915,.575,.676),(16.84,.123,.59),(16.739,.171,.44)],.15)
            cord('*'+iron,.035,*[point(i*x,z,.065) for x,z in [(.68,16.62),(.54,16.315),(.45,16.055),(.262,15.75)]])
        if pan:
            lock(ink,[(i*.636,.44,17.455),(i*.678,.37,17.81),(i*.82,.29,18.36)],[.315,.237,.009],22)
            for pts in [[(.761,17.48),(.4,17.275),(.144,17.16),(0,16.976)],[(.735,16.51),(.377,16.469),(0,16.24)],[(.73,16.41),(.491,16.27),(.34,15.91)]]:
                cord('*'+steel,.022,*[point(i*x,z,.06)for x,z in pts])
        if armor or hero=='ant-man':
            rod('*'+iron,(i*.767,.412,16.88),(i*.971,.412,16.88),.414,n=40)
            rod('*'+(main if armor else silver),(i*.974,.412,16.88),(i*1.014,.412,16.88),.32,n=40)
        if hero=='ant-man':
            eye(ink,[(17.12,.17,.51),(17.04,.057,.663),(16.78,.091,.69),(16.623,.153,.482)],.06)
            eye('*cd1828',[(17.046,.18,.491),(16.976,.104,.59),(16.799,.135,.61),(16.706,.194,.465)],.122)
            cord('*'+steel,.078,(i*.251,1.694,16.01),(i*.75,1.17,16.33),(i*.947,.49,16.87),(i*1.058,.138,17.53))
        if hero=='deadpool':
            eye(ink,[(17.59,.455,.49),(17.37,.306,.666),(16.92,.087,.74),(16.554,.173,.604),(16.104,.316,.363)],.041)
            eye(white,[(16.94,.416,.535),(16.86,.179,.48),(16.766,.239,.401)],.087)
        if sp or ven:
            for k,m in enumerate([black,white]):
                t=.068*k
                eye(m,[(17.453-t*2,.667-t,.693-t),(17.18,.35+t,.74-t),(16.872,.067+t,.726-t),(16.644,.145+t,.607-t),(16.545+t,.29,.485)],.056+k*.071)
    if ven:
        panel('340e1c',[(16.55,-.764,.764),(16.286,-.681,.681),(15.851,-.51,.51),(15.502,-.31,.31)],.135)
        for i in sides:
            for j in range(10):
                x=i*(.036+j*.07)
                for k in sides:
                    z=16.47 if k==1 else 15.61+1.62*x*x
                    a=point(x,z,.175)
                    rod('fff3dd',a,np.add(a,(0,.086,-k*(.218-.17*abs(x)))),.057,.004,12)
        lock('c02241',bezier((0,2.745,15.944),(.19,3.648,15.623),(1.62,3.38,14.2),(1.61,3.35,15.41),n=27),np.linspace(.22,.013,27),18)
def leg(i):
    global joint
    joint='legL' if i>0 else 'legR'
    lateral,_,height=figure.T
    def at(h,f=.16):
        p=figure[(abs(height-h)<f)&(i*lateral>0)&(i*lateral<2.04 if h>=7.9 else True)]
        if not len(p):raise ValueError(f'No vertices for {hero} leg at {h}')
        assert np.ptp(p[:,0])<2.5 and np.ptp(p[:,1])<3.3, (hero,h)
        lo,hi=p.min(0),p.max(0)
        return (hi[:2]+lo[:2])/2,(hi[:2]-lo[:2])/2
    def band(m,h,width,extra=.044):
        p,r=at(h,.255)
        shell(m,[(h+u*width,*(r+extra+v),*p)for u,v in [(-.5,0),(-.39,.023),(.39,.023),(.5,0)]])
    if brute:
        if hero=='hulk':
            levels=[]
            for h in [5.82,6.12,6.5,7,7.78,8.28,8.68]:
                p,r=at(h,.24)
                levels.append((h,*(r+.088),*p))
            shell(pants,levels)
            h,w,d,x0,y0=levels[0]
            for j in range(13):
                a,b,c=np.linspace(2*pi*j/13,2*pi*(j+1)/13,3)
                fabric(pants,[[(x0+w*cos(t),y0+d*sin(t),h+.17) for t in [a,b,c]],
                       [(x0+w*cos(t),y0+d*sin(t),h-.089-(t==b)*(.24+.53*abs(cos(j*3.4)))) for t in [a,b,c]]])
        return
    m='*'+boot if armor or hero=='ant-man' else boot
    p,r=at(.244,.225)
    cx,cy=p
    shell(black,[(-.039,.519,r[1],cx,cy),(.03,.581,r[1]+.07,cx,cy),(.16,.582,r[1]+.075,cx,cy)],e=.66)
    shell(m,[(.127,.582,r[1]+.087,cx,cy),(.356,.574,r[1]+.07,cx,cy),(.478,.521,r[1]-.04,cx,cy-.06),(.68,.428,.817,cx,cy-.412),(.99,.38,.556,cx,cy-.601)],e=.73)
    if hero in ['spider-man','black-panther','vision']:
        band(m,3.76,.141)
        p,r=at(3.71,.22)
        cord('*'+(silver if hero!='spider-man' else ink),.029,(p[0]-i*.54,p[1]+.237,3.753),(p[0],p[1]+r[1]+.039,3.44),(p[0]+i*.529,p[1]+.231,3.756))
        if hero=='vision':
            cord('*'+steel,.048,*[(q[0],q[1]+r[1]+.015,z)for z in np.linspace(1,3.5,10) for q,r in [at(z,.219)]])
        return
    levels=[]
    for h in [1,1.42,2.34,3.18,3.67,3.93 if not armor else 4.6]:
        p,r=at(h,.27)
        levels.append((h,*(r+(.093 if armor else .051)),*p))
    shell(m,levels,e=.76)
    band(m if armor else tint(boot,1.55),3.725,.211)
    for h in [1.06,1.38]:
        band('*'+iron if armor else black,h,.115,.079)
    for j in range(3):
        chain=[]
        for z,w,d,x0,y0 in levels:
            a=i*(-.481+.491*j+.151*sin(z*1.64))
            chain.append((x0+w*a,y0+d*(1-abs(a)**2.65)**.38+.018,z))
        cord('*'+(iron if armor else tint(boot,1.891)),.026,*chain)
    for k in range(3):
        band(tint(boot,1.327),1.082+.177*k,.045,.092)
    if hero in ['wong','doctor-strange','loki','shang-chi','scarlet-witch']:return
    p,r=at(5,.27);cx,cy=p
    k='*'+gold if hero=='iron-man' else '*'+iron if armor else tint(pants,.76)
    orb(k,cx,cy+r[1]-.097,5,.488,.236,.604,-i*10)
    plate(k,cy+r[1]+.092,.11,[(cx+i*a,5+b)for a,b in [(-.371,.33),(-.234,.52),(.27,.44),(.4,.151),(.277,-.297),(.057,-.53),(-.231,-.367)]])
    if armor:
        levels=[]
        for h in [5.36,5.87,6.79,7.95,8.34,8.91]:
            p,r=at(h,.217)
            levels.append((h,*(r+.084),*p))
        shell('*'+pants,levels)
        for j in range(2):
            cord('*'+iron,.046,*[(x0+i*w*(.583+j*.186),y0+d*(.89-j*.171),h) for h,w,d,x0,y0 in levels])
        band('*'+main,8.524,.491,.122)
        for k in sides:
            cord('*'+steel,.031,*[(x0+k*w*.63,y0+d*.847,h)for h,w,d,x0,y0 in levels])
        for j in range(3):
            band('*'+iron,5.398+j*.119,.062,.096)
    elif hero in ['bucky','deadpool','black-widow','hawkeye','falcon','star-lord']:
        band(ink,7.27,.231)
        p,r=at(7.89,.21)
        cx,cy=p
        box(ink,cx+i*r[0]*.81,cy+.349,7.73,.471,.649,1.375,-i*9,.086)
        box(black,cx+i*r[0]*.81,cy+.387,8.47,.36,.417,.588,i*15)
        box('*'+iron,cx+i*r[0]*.81,cy+.693,7.917,.284,.064,.119)
def arm(i):
    global joint
    joint='armL' if i>0 else 'armR'
    sh,b,w,h=arms[i]
    def band(m,start,end,r,rr=None,upper=False,n=32):
        a,c=(sh,b) if upper else (b,w)
        rod(m,a+(c-a)*start,a+(c-a)*end,r,rr,n)
    if hero not in ['vision','scarlet-witch','doctor-strange','black-panther','spider-man','venom','iron-man']:
        glove=face if hero in ['wong','shang-chi','star-lord','thor','loki','hulk'] else wine if hero=='captain-america' else ink
        if hero=='bucky' and i>0:glove='*'+steel
        f=1.62 if brute else .94 if female else 1
        orb(glove,*h,.396*f,.447*f,.444*f)
        for j in range(4):
            pos=h+vec(-i*.126,.269,(j-1.5)*.185)*f
            orb(glove,*pos,.286*f,.168*f,.119*f,12,n=16)
        orb(glove,*(h+vec(-i*.285,.078,.18)*f),.166*f,.326*f,.212*f,18*i)
    if hero=='hulk':return
    if hero in ['black-panther','venom']:
        fore=unit(w-b);offset=(figure-w)@fore
        candidates=figure[(figure[:,0]*i>2.2)&(offset>.9)&(offset<2.445)&(figure[:,2]>6.31)]
        if len(candidates):
            for j in range(4):
                x0=np.percentile(candidates[:,0],12+j*24)
                pts=candidates[abs(candidates[:,0]-x0)<.118]
                if len(pts):
                    tip=pts[np.argmax(pts@fore)]
                    lock('*'+silver if not brute else ink,bezier(tip-fore*.08,tip+fore*.23,tip+fore*.339+vec(-i*.096,.06,0),n=7),np.linspace(.083,.006,7))
        if brute:return
    if hero=='shang-chi':
        for j in range(5):
            t=.223+.154*j
            r=.655-.3*t
            band('*'+gold,t,t+.111,r,r-.029)
            band('+'+fire,t+.045,t+.063,r+.002)
        return
    if hero=='black-widow':
        band('*'+gold,.59,.935,.47,.36)
        for j in range(7):band('*955b2a',.619+j*.05,.632+j*.05,.47-.016*j)
    elif hero=='bucky' and i>0:
        orb('*'+steel,*sh,.735,.791,.761)
        for upper in [True,False]:
            for j in range(10):
                r=np.interp(j,[0,3,6,10],[.734,.707,.571,.484] if upper else [.482,.622,.502,.331])
                band('*'+silver,j*.099,j*.099+.091,r,r-.01,upper)
        star('*'+red,sh[0]+.176,sh[1]+.78,sh[2]-.077,.335)
    elif armor or hero in ['thor','ant-man','deadpool','captain-america','falcon','war-machine','bucky','loki']:
        m='*'+(gold if hero=='iron-man' else red if hero=='ant-man' else iron if hero=='thor' else main if armor else '473433' if hero=='loki' else ink)
        if hero!='captain-america':
            orb(m,*sh,.772,.792,.768,0,36)
            band(m,.08,.25,.794,.719,True)
        if armor:band(m,.21,.82,.735,.532,True)
        if hero=='thor':
            for j in range(14):band('*'+steel,.272+j*.047,.298+j*.047,.703-.016*j,upper=True)
        m='*'+(red if hero in ['iron-man','ant-man','falcon'] else main if armor else wine if hero=='captain-america' else ink)
        band(m,.166,.418,.573,.596)
        band(m,.397,.941,.598,.342)
        for j in [.18,.438,.86]:
            band('*'+(gold if hero=='loki' else iron),j,j+.044,.608-max(0,j-.44)*.485)
        if armor:
            for j in [-1,1]:
                cord('*'+steel,.027,*[c+vec(j*.251,.574-.321*t,0) for t in np.linspace(0,.72,5)for c in [b+(w-b)*(.28+t*.79)]])
            for j in range(3):
                band('*'+iron,.82+j*.051,.848+j*.051,.522-.021*j,upper=True)
        if hero=='iron-man':
            disk('+'+cyan,*[h[0],h[1]+.171,h[2]],.179)
    else:
        m='*'+(brown if hero in ['wong','doctor-strange'] else boot if hero!='spider-man' else red)
        band(m,.457,.935,.556 if not female else .493,.317)
        for j in range(4):band('*'+(gold if hero=='wong' else iron if hero!='spider-man' else red),.5+j*.107,.522+j*.107,(.56 if not female else .5)-j*.049)
def coat(m,lower,back=False):
    grid=[]
    for u in np.linspace(0,1,20):
        row=[]
        for t in np.linspace(.485 if back else .04,2*pi-(.485 if back else .04),75):
            row.append(((1.905+u*(2.3 if back else .272 if hero=="shang-chi" else .961))*sin(t),.341+(1.287+(.122 if hero=="shang-chi" else .605)*u)*cos(t)-u*(1.49 if back else .041)+.139*u*sin(13*t),10.38-(10.38-lower)*u+.372*u*cos(t*3)))
        grid.append(row)
    fabric(m,grid,.087)
    for col in (0,-1):cord('*'+(gold if hero in ['loki','wong'] else ink),.055,*[row[col]for row in grid])
def cape(m):
    global joint
    joint='cape'
    grid=[]
    for u in np.linspace(0,1,32):
        row=[]
        for v in np.linspace(-1,1,65):
            z=14.881-u*14.163-.355*v*v+.16*u*sin(14*v)
            x=v*(2.09+u*3.23)+.841*u*u
            y=-1.224-1.633*u+.671*v*v+(.2+.36*u)*cos(21*v+1.46*u)+.211*sin(5*u)
            row.append((x,y,z))
        grid.append(row)
    fabric(m,grid,.077)
    for col in (0,-1):cord('*'+(gold if hero in ['vision','loki','doctor-strange'] else wine),.043,*[row[col] for row in grid])
    joint='body'
    for i in sides:
        orb(m,i*1.423,-.207,14.544,.91,1.2,.46,i*8)
def pattern(m,rows,off=.093):
    grid=[]
    for z,a,b in rows:
        grid.append([(x,front(x,z)+off,z)for x in np.linspace(a,b,15)])
    fabric(m,grid,.045)
def costume():
    global joint
    for i in sides:
        leg(i);arm(i)
    joint='body'
    if hero=='venom':
        for side in sides:
            for i in sides:
                for j in range(4):
                    pts=mirror(i,[(.09,13.83-.285*j),(1.064,14.76-.381*j),(2.198,14.055-.425*j),(2.76,14.47-.5*j)])
                    if side==1:path2(white,.111,pts)
                    else:cord(white,.122,*[(x,-1.46+.113*j,z)for x,z in pts])
                if side<0:continue
                for j in range(3):
                    lock(ink,bezier((i*(1+j*.35),-.77,13.4),(i*(4+j),-2,18.5-j*1.2),(i*(6.32+j*.52),-1,13.8-j*2),(i*(4.62+j*.3),-.7,14.34-j*1.7),n=30),np.linspace(.208,.014,30))
        return
    if hero=='hulk':
        shell('3d4966',[(8.05,2.292,1.14,0,.378),(9.16,2.281,1.266,0,.289),(10.13,2.08,1.205,0,.352)])
        for i in sides:
            path2('8a8067',.035,mirror(i,[(.827,9.992),(1.14,9.482),(1.83,9.36)]),.18)
    if hero in ['thor','vision','doctor-strange','loki']:
        cape({'thor':'9e0b22','vision':'bd883a','doctor-strange':'b21828','loki':'07513f'}[hero])
    if hero in ['wong','doctor-strange','loki','scarlet-witch','star-lord','shang-chi']:
        coat(teal if hero=='loki' else main,{'shang-chi':8.8,'wong':4.911,'star-lord':5.44,'doctor-strange':6.79}.get(hero,3.53),hero in ['loki','scarlet-witch','star-lord'])
    if hero not in ['spider-man','venom','black-panther','hulk','shang-chi','scarlet-witch']:
        shell(main,[(14.56,.98,.94,0,.105),(15.19,.691,.735,0,.206),(15.385,.683,.735,0,.222)])
    if hero not in ['black-panther','spider-man','shang-chi','vision','scarlet-witch']:
        w=2.07 if hero in ['hulk','wong'] else 1.77
        m='*'+main if armor else brown if hero in ['thor','deadpool','captain-america','wong','doctor-strange'] else ink
        for j in range(3 if hero in ['wong','doctor-strange'] else 1):
            z=10.124+j*.294
            shell(m,[(z-.184,w,1.21,0,.38),(z-.14,w+.04,1.275,0,.38),(z+.142,w+.039,1.276,0,.38),(z+.198,w,1.21,0,.38)])
        box('*'+(gold if hero in ['black-widow','loki','thor','doctor-strange'] else steel),0,1.69,10.13,.717,.129,.462)
        if hero=='deadpool':
            disk(red,0,1.794,10.125,.311)
            for i in sides:
                orb(black,i*.132,1.818,10.125,.108,.035,.193)
                orb(white,i*.115,1.851,10.145,.058,.012,.034)
        if hero=='black-widow':
            for i in sides:plate(red,1.773,.026,[(0,10.13),(.156,10.13+i*.203),(-.156,10.13+i*.203)])
        if hero in ['deadpool','bucky','black-widow','hawkeye','star-lord','captain-america','falcon','ant-man']:
            for i in sides:
                for j in range(3):
                    x=i*(.69+j*.428);y=1.57-.184*j**1.56
                    box(m,x,y,10.124,.393,.34,.56,bevel=.076)
                    box(tint(m,1.342),x,y+.174,10.237,.373,.055,.258)
                    disk('*'+steel,x,y+.21,10.181,.037)
    if armor:
        for j in range(4):
            z=10.445+.532*j
            shell('*'+main,[(z,1.389+.056*j,1.115,0,.383),(z+.474,1.52+.084*j,1.205,0,.377),(z+.56,1.528+.085*j,1.216,0,.37)],e=.72)
            cord('*'+iron,.043,(-1.41,1.02,z+.452),(-.65,1.609,z),(0,1.638,z-.017),(.65,1.609,z),(1.41,1.02,z+.452))
        shell('*'+main,[(8.474,.41,.673,0,.569),(8.704,1.042,1.081,0,.447),(9.228,1.943,1.248,0,.315),(9.879,1.849,1.252,0,.312),(10.16,1.68,1.13,0,.284)],e=.735)
        for i in sides:
            cord('*'+iron,.054,(i*.317,1.252,8.598),(i*.784,1.541,9.212),(i*1.623,1.258,9.8))
            cord('*'+steel,.028,(i*.495,1.286,8.733),(i*.851,1.568,9.23),(i*1.668,1.236,9.689))
            for j in range(4):
                cord('*'+iron,.043,(i*.385,-1.074,13.862-j*.472),(i*1.42,-.882,14.49-j*.472),(i*1.968,-.438,14.488-j*.472))
        shell('*'+main,[(12.513,1.59,1.389,0,.25),(13.222,1.963,1.51,0,.256),(14.28,2.021,1.351,0,.222),(14.65,1.591,1.149,0,.162),(14.94,1.165,.972,0,.152)],e=.755)
        for i in sides:
            for j in range(3):
                cord('*'+(gold if hero=='iron-man' else steel),.093,(i*.804,1.443,11.427+j*.486),(i*1.523,1.036,12.417+j*.47),(i*1.814,.646,12.679+j*.47))
            plate('*'+(steel if hero=='war-machine' else main),1.516,.1,mirror(i,[(.568,13.997),(1.695,14.501),(1.802,14.075),(.819,13.767)]))
        for j,m in enumerate([ink,'*'+silver,'+'+(cyan if hero=='iron-man' else 'ff5b52')]):
            r=.569-.099*j
            plate(m,1.762+j*.06,.088,[(a*r,13.594+b*r) for a,b in [(-.827,.61),(.827,.61),(1,.365),(.242,-.864),(-.242,-.864),(-1,.365)]])
        return
    if brute:return
    if hero=='shang-chi':
        for i in sides:
            for j in range(6):
                path2('591120',.023,mirror(i,[(.094*j,14.523-j*.194),(.806+j*.134,13.792-j*.211)]),.119)
            path2('431323',.051,mirror(i,[(.067,10.272),(.064,12.896),(.426,13.533),(.911,14.479)]),.108)
            for j in range(5):
                bandz=9.116+j*.241
                cord('531322',.026,(i*1.37,1.379,bandz),(i*1.756,.994,bandz+.085),(i*1.87,.723,bandz+.263))
    if hero=='captain-america':
        for j in range(-3,4):
            pattern(white if j%2 else red,[(z,.401*j-.204,.401*j+.2)for z in np.linspace(10.34,12.826-.134*abs(j),13)],.08)
        star('*'+white,0,1.662,13.734,.761)
    if hero=='thor':
        for i in sides:
            for j in range(3):
                x=i*(1.478-j*.258);z=14.167-j*1.435;y=front(x,z)+.119
                disk('*'+silver,x,y,z,.492-j*.042,.237)
                disk('*'+iron,x,y+.139,z,.421-j*.042,.093)
                ring('*'+steel,x,y+.203,z,.323-j*.046,.032)
    if hero in ['doctor-strange','wong']:
        for k in range(4):
            path2([brown,gold,wine,ink][k],.12 if not k else .052,[(.651+.088*k,14.92),(.142+.102*k,13.94),(-1.367+.108*k,11.407)],.164)
        if hero=='doctor-strange':
            for i in sides:
                plate('ae1125',-.333,.394,mirror(i,[(.509,14.218),(.609,15.509),(1.59,16.384),(1.312,14.737)]))
                path2(brown,.034,mirror(i,[(.667,14.789),(.32,13.874),(0,13.525)]),.278)
            orb('*'+gold,0,1.856,13.499,.382,.121,.273)
            ring('*'+brown,0,1.99,13.499,.18,.029)
            orb('+39e78b',0,2.02,13.499,.091,.034,.123)
    if hero in ['doctor-strange','thor','bucky','wong','black-widow','star-lord','hawkeye','scarlet-witch','deadpool','black-panther']:
        for i in sides:
            for j in range(4):
                path2(tint(main,1.791),.022,mirror(i,[(1.361,12.73-j*.404),(1.198,12.521-j*.404),(.821,12.365-j*.43),(.586,12.081-j*.424)]),.116)
            if hero in ['bucky','hawkeye','star-lord','black-widow','deadpool']:
                path2(tint(main,.639),.061,mirror(i,[(.778,14.693),(.583,14.088),(.17,13.844),(0,13.818)]),.143)
            if hero in ['thor','doctor-strange','wong','scarlet-witch']:
                path2('*'+(gold if hero in ['doctor-strange','wong'] else iron),.031,mirror(i,[(.781,14.71),(.632,14.221),(.314,13.811),(0,13.562)]),.14)
    if hero=='deadpool':path2(ink,.13,[(-1.39,10.388),(.862,13.842),(1.44,14.789)],.108)
    if hero=='spider-man':
        for i in sides:
            r=.056
            for j in range(4):
                cord(white,r,(0,-1.47 if brute else -1.051,13.58),(i*(.467+j*.097),-1.418 if brute else -1.014,13.914-.251*j),(i*(.523+j*.144),-1.406 if brute else -1.019,14.515-.556*j))
        orb(white,0,-1.423 if brute else -1.039,13.564,.193,.068,.431)
    if hero=='spider-man':
        for j in range(8):
            z=10.48+.522*j
            path2('661625',.017,[(-.634,z+.123),(0,z),(.634,z+.123)])
        for i in sides:
            for j in range(3):path2('661625',.014,mirror(i,[(.217*j,10.372),(.252*j,13.43),(.485*j,14.682)]))
            for j in range(4):
                cord(ink,.034,(i*.07,1.738,13.612),(i*(.21+j*.043),1.731,13.779-.11*j),(i*(.333+j*.045),1.69,14.043-.281*j))
        orb(ink,0,1.712,13.579,.13,.078,.23)
    for i in sides:
        if hero in ['bucky','hawkeye','black-widow','captain-america','falcon','star-lord']:
            m=brown if hero=='captain-america' else ink if hero!='star-lord' else wine
            path2(m,.135,mirror(i,[(1.424,14.601),(1.068,13.43),(.952,12.916)]),.108)
            box('*'+iron,i*1.277,front(i*1.277,14.17)+.252,14.17,.32,.064,.133,i*17)
            path2(tint(main,1.613),.028,mirror(i,[(1.431,13.146),(1.24,12.512),(.822,11.947),(.673,10.342)]))
        if hero in ['bucky','black-widow','star-lord','hawkeye']:
            path2(iron,.027,[(0,10.379),(0,12.587),(i*.042,13.28),(i*.064,14.8)] if hero!='star-lord' else mirror(i,[(.556,10.308),(.653,12.084),(1,13.432),(.679,14.838)]))
        if hero in ['vision','falcon','ant-man','shang-chi','scarlet-witch','black-panther','loki','thor']:
            m={'loki':gold,'vision':gold,'falcon':silver,'black-panther':steel,'ant-man':red,'thor':iron}.get(hero,ink)
            for j in range(4 if hero in ['shang-chi','scarlet-witch','falcon','ant-man'] else 1):
                path2('*'+(red if hero=='falcon' and j%2 else m),.132 if hero in ['ant-man','falcon'] else .059,mirror(i,[(0,13.914-j*.292),(.882,14.32-j*.259),(1.632,14.601-j*.242)]),.1)
            for j in range(3):
                path2('*'+(iron if hero!='shang-chi' else '541323'),.027,mirror(i,[(1.391,12.69-j*.414),(.607,12.142-j*.482),(.342,11.353-j*.43)]),.061)
            if hero=='black-panther':
                for j in range(5):
                    x=i*(.141+.303*j);z=13.99+j*.129
                    rod('*'+silver,(x,front(x,z)+.147,z),(x*.849,front(x,z-.388)+.106,z-.388),.092,.004)
            if hero=='loki':
                path2(teal,.163,mirror(i,[(.683,14.726),(1.144,13.814),(.848,11.371),(.477,10.399)]),.146)
                for j in range(4):
                    path2('*'+gold,.101,mirror(i,[(1.398,13.24-j*.421),(.963,12.607-j*.421)]),.222)
def sigil(x,y,z,r):
    lit='+'+fire
    for t in [1,.939,.823,.616,.402]:
        ring(lit,x,y,z,r*t,.018)
    for j in range(3):
        pts=[(x+r*.823*cos(j*.47+k*pi/2),y,z+r*.823*sin(j*.47+k*pi/2))for k in range(5)]
        cord(lit,.019,*pts)
    for a in np.arange(40)*pi/20:
        rod(lit,(x+r*.855*cos(a),y,z+r*.855*sin(a)),(x+r*.92*cos(a+.023),y,z+r*.92*sin(a+.023)),.023,n=8)
def gun(h,i,space):
    x,y,z=h
    m='*'+(steel if space else iron)
    box(ink,x,y,z+.164,.283,.436,.941,-13*i)
    box(m,x,y+.333,z+.602,.347,1.685,.379)
    box(ink,x,y+.309,z+.765,.213,1.546,.134)
    for j in range(7):box(black,x,y-.36+.065*j,z+.594,.369,.034,.197)
    for r,k in [(.147,iron),(.097,black),(.049,'+'+cyan if space else ink)]:disk(k,x,y+1.202,z+.59,r,.077)
    if space:
        box('*'+steel,x,y+.558,z-.443,.33,1.333,.274)
        box(ink,x,y+1.139,z+.067,.374,.263,1.038)
        for j in range(4):box('*'+gold,x,y+.456+j*.13,z+.283,.302,.075,.301)
        disk('+'+cyan,x,y+1.278,z-.327,.073)
def gear():
    global joint
    joint='body'
    if hero=='falcon':
        for i in sides:
            def wing(u,v):
                return (i*(1.36+u*10.31),-1.23-u*1.47-.42*v,14.524+u*4.08+1.34*u*u-v*(4.39*(1-u)**.59+.27))
            for k in range(13):
                a=k/13;b=(k+.984)/13
                for m,u,v in [('*'+iron,0,.205),('*'+red,.224,.584),('*'+silver,.601,.989)]:
                    fabric(m,[[wing(t,s) for t in [a,(a+b)/2,b]] for s in [u,v]],.132)
                cord(ink,.05,wing(a,0),wing(a,.584),wing(a,1))
            for v in [0,.21,.991]:cord('*'+ink,.114,*[wing(t,v)for t in np.linspace(0,1,30)])
            for k in range(5):
                a=k*.19
                rod('*'+ink,wing(a,.66),wing(a+.188,0),.082)
                disk('*'+steel,*wing(a,-.013),.176,.41)
        box('*'+ink,0,-1.184,13.13,2.5,1.01,3.402,bevel=.19)
    if hero=='war-machine':
        box(ink,0,-1.217,13.823,3.24,1.44,2.745)
        for i in sides:
            box('*'+ink,i*2.619,.098,15.433,1.769,2.515,1.017,bevel=.182)
            box('*'+iron,i*2.619,1.397,15.433,1.531,.113,.789)
            for j in range(4):
                for k in sides:
                    x=i*(2.096+j*.349)
                    disk(black,x,1.451,15.433+.168*k,.141)
                    disk('*'+red,x,1.483,15.433+.168*k,.092)
        for j in range(6):
            t=j*pi/3
            a=vec(-1.62+.255*cos(t),-1.36,15.882+.255*sin(t))
            b=a+vec(-.596,4.853,1.213)
            rod('*'+iron,a,b,.123)
            disk(black,*b,.103)
        for j in range(4):
            a=vec(-1.62,-1.36,15.882)+vec(-.596,4.853,1.213)*(.054+j*.289)
            rod('*'+ink,a,a+vec(-.02,.237,.059),.449)
    if hero=='hawkeye':
        box(ink,1.156,-1.18,13.35,1.26,.937,3.915,14,.139)
        for j in range(8):
            x=1.435+j*.126;z=16.542+.39*sin(j*7)
            rod(ink,(x-.803,-1.138,14.113),(x,-1.138,z),.038)
            box('583953',x-.076,-1.138,z-.248,.126,.186,.554,17)
    if hero=='bucky':
        a=vec(-2.47,-1.23,17.361);b=vec(1.621,-1.113,10.248)
        rod('*'+ink,a,b,.147)
        for j in range(7):rod('*'+iron,a+(b-a)*(.163+j*.033),a+(b-a)*(.181+j*.033),.261)
        box(ink,.471,-1.14,12.413,.781,.627,4.355,-30)
    for i in sides:
        if hero in ['deadpool','black-widow']:
            joint='body'
            a=vec(i*1.893,-1.161,16.885);b=vec(-i*1.97,-1.083,9.183)
            rod(black,a,b,.144)
            if hero=='deadpool':
                rod('*'+iron,a+(b-a)*.218,a+(b-a)*.248,.436)
                for j in range(11):
                    rod('*'+iron,a+(b-a)*(.012+j*.018),a+(b-a)*(.018+j*.018),.158)
            else:
                rod('*'+red,a,a+(b-a)*.022,.155)
        joint='armL' if i>0 else 'armR'
        h=arms[i][-1];x,y,z=h
        if hero in ['deadpool','black-widow','star-lord']:
            start=len(lines)
            gun(h,i,hero=='star-lord')
            for idx in range(start,len(lines)):
                transform=' | move'+fmt(pt(-h))+' | rot'+fmt((0,0,42*i))+' | move'+fmt(pt(h))
                lines[idx]=lines[idx].replace(' | mat(',transform+' | mat(')
        if hero=='scarlet-witch':
            for j in range(5):
                p=[(x+.78*cos(t+j*.64),y+.41*sin(t+j*2),z+.899*sin(t+j*.64)) for t in np.linspace(0,3.149,23)]
                lock('+ff1743',p,np.linspace(.048,.007,23))
        if i==1:
            if hero=='captain-america':
                x+=.572;y+=.854;z+=.096
                for j,(r,m) in enumerate([(2.957,iron),(2.908,red),(2.406,silver),(1.93,red),(1.379,blue)]):
                    disk('*'+m,x,y+.085*j,z,r,.124)
                star('*'+white,x,y+.414,z,1.334)
            if hero=='hawkeye':
                for k in sides:
                    p=bezier(h,h+vec(.854,.513,k*2.497),h+vec(.196,-.39,k*3.373),h+vec(-.752,-.241,k*4.158),h+vec(-.643,.09,k*4.76),n=29)
                    lock('*'+ink,p,np.linspace(.161,.052,29))
                    rod(steel,p[-1],h+vec(-1.582,-.72,0),.021)
                    disk('*'+iron,*p[12],.201,.286)
            if hero=='wong':
                box(brown,x,y+.264,z+.43,1.432,.538,1.835,11,.062)
                box('*'+gold,x,y+.543,z+.43,1.36,.048,1.77,11)
                box(wine,x,y+.59,z+.43,1.267,.052,1.637,11)
                ring('*'+gold,x,y+.647,z+.43,.392,.046)
            continue
        if hero=='hawkeye':
            rod('*'+steel,h+vec(-1.15,0,-.34),h+vec(4.22,.34,1.24),.047)
        if hero in ['doctor-strange','wong']:sigil(x,y+.984,z,1.625)
        if hero=='thor':
            a=h+vec(.648,0,-3.96);b=h+vec(-.758,0,4.3)
            rod(brown,a,b,.184,.208,26)
            for t in np.arange(.053,.891,.071):
                rod('371c18',a+(b-a)*t,a+(b-a)*(t+.017),.216)
            x,y,z=b
            for j in range(4):
                cord('*'+silver,.029,(x+.191,y+.723,z+.642-j*.147),(x+.683,y+.723,z+.644-j*.147),(x+.992,y+.729,z+.241-j*.146))
            box('*'+iron,x+.514,y,z,1.59,1.4,1.638,8,.206)
            box('*'+silver,x+1.218,y,z-.081,.242,1.428,1.652,8,.1)
            for j in range(3):
                box('*'+steel,x+.183*j,y,z,.084,1.421,1.69,8)
            for m,off in [(steel,0),(silver,.098)]:
                plate('*'+m,y-.442+off,.94,[(x+a,z+b)for a,b in [(-.252,.738),(-1.406,1.037),(-2.071,1.796),(-2.348,.944),(-2.502,-.28),(-2.167,-1.297),(-1.713,-1.897),(-1.119,-.894),(-.184,-.633)]])
            for j in range(5):cord(brown,.054,(x-.534+j*.174,y+.551,z+.81),(x+.423-j*.102,y+.767,z-.773),(x+.225,y+.146,z-1.123))
        if hero=='loki':
            a=h+vec(3.473,0,-9.157);b=h+vec(-2.277,0,6.74)
            rod('*'+gold,a,b,.076,.112)
            for t in [.281,.41,.723,.812,.958]:
                rod('*8b5c2d',a+(b-a)*t,a+(b-a)*(t+.022),.137)
            for j in sides:
                p=bezier(b-vec(0,0,.6),b+vec(j*.763,0,.13),b+vec(-.216+j*.468,0,1.472),b+vec(-1.17+j*.405,0,1.76-j*.421),n=21)
                lock('*'+(gold if j==1 else iron),p,np.linspace(.181,.008,21),16)
            orb('+26aaff',*(b+vec(-.17,.02,.61)),.31,.324,.415,-27)
def generate(u):
    global hero,main,pants,boot,face,hc,lines,female,brute,masked,armor,accent,joint,assets
    hero=u['model'];main,pants,boot,face,hc=palette[hero];accent=u['light']
    female=hero in ['black-widow','scarlet-witch'];brute=hero in ['hulk','venom'];armor=hero in ['war-machine','iron-man']
    masked=armor or hero in ['ant-man','deadpool','venom','black-panther','spider-man']
    lines=['figure = load("figure.obj") | subsurf(1) | smooth(angle=80) | mat("Suit",color=(1,1,1),roughness=.49)']
    assets={}
    joint='body'
    anatomy();faceparts()
    costume()
    gear()
    with tempfile.TemporaryDirectory() as td:
        with Path(td,'figure.obj').open('w') as f:
            np.savetxt(f,figure*[1,-1,1],fmt='v %.5f %.5f %.5f')
            np.savetxt(f,faces+1,fmt='f %d %d %d %d')
        for k,v in assets.items():Path(td,k).write_text(v)
        Path(td,'scene.sculta').write_text('\n'.join(lines))
        dest=Path('models')/(hero+'.glb')
        p=subprocess.run(['node','tools/sculta.mjs',td,str(dest)],capture_output=True,text=True)
        if p.returncode:
            print(hero,p.stderr[:370],flush=True)
            Path('/tmp/'+hero+'.sculta').write_text('\n'.join(lines))
            return False
        tris=finish(dest)
        print(hero,tris,len(lines),'parts',flush=True)
        return True
if __name__=='__main__':
    results=[generate(u) for u in db['units'] if len(sys.argv)==1 or u['model'] in sys.argv]
    sys.exit(int(not all(results)))
