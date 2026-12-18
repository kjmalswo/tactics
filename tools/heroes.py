"""Rebuild the human-scale Sculta roster. See anatomy/README.md."""
from pathlib import Path
from math import sin,cos,pi,atan2,degrees,hypot,copysign
import json, os, sys, struct, subprocess, tempfile
import numpy as np
from scipy.spatial.transform import Rotation
from scipy.spatial import cKDTree

db=json.loads(Path('game-db.js').read_text().split('=',1)[1].strip().rstrip(';'))
bosses={u['model'] for u in db['bosses']}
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
 'doctor-strange':('1a385a','131e31',ink,'da9d79','27191a'),
 'wasp':('121828','121624','10101b','111626',black),
 'rocket':('e87715','d56a12','372b25','77513a','b39170'),
 'daredevil':('901127','261821','43101d','d49572','751126'),
 'gamora':('1d2232','191722','17131c','78ae42','201526'),
 'drax':('95a099','15202e','161821','95a099','95a099'),
 'groot':('785438','785438','785438','785438','765238'),
 'quicksilver':('748393','18191d','484f58','d69d79','c6bbaa'),
 'thanos':('292126','2a252e','66533d','89568e','432348'),
 'ultron':('586477','454f5e','414956','303846',ink),
 'doctor-doom':('134330','133c2c','454d5b','323a43',ink),
 'white-widow':('18212c','e4e8ed','c6ccd4','edba97','a3794f'),
 'ancient-one':('dc9319','27212b','19141c','e8ad88','e8ad88'),
 'hela':('0b151b','0a121a','0a1415','ecb69e','10161b'),
 'wolverine':('ffc116','edab0c','123160','c6865e','362628')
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
    if hero=='ancient-one':return (1.36,.053,-2.149),(1.476,1.531,-1.94)
    if hero=='hela':return (1.032,.127,-2.442),(.923,1.617,-1.88)
    if hero=='thanos':return (1.216,.08,-2.39),(.233,2.149,-1.116) if i<0 else (.487,1.11,-2.377)
    if hero=='doctor-doom':return (1.332,.031,-2.348),(.51,2.37,1.181 if i>0 else -.71)
    if hero=='wasp':return ((1.93,.05,-1.3),(1.65,1.38,-.47)) if i<0 else ((1.34,-.4,-1.99),(1.33,1.55,-1.4))
    if hero=='quicksilver':return ((.67,1.82,-1.7),(-1.37,1.56,1.8)) if i<0 else ((.84,-1.76,-1.92),(.23,1.67,-1.97))
    if hero in ['drax','wolverine','groot']:return (1.03,-.14,-2.4),(.63,1.13,-2.27)
    if hero=='gamora' and i<0:return (.79,0,-2.5),(1.02,1.17,-1.86)
    if hero=='daredevil' and i>0:return (.98,-.25,-2.39),(-.09,2.12,-1.78)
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
    if hero in ['drax','wolverine','groot']:strength=1.41
    if hero=='quicksilver':strength=.84
    if hero in bosses:strength=1.58 if hero=="thanos" else 1.32
    v=(base+morph+strength*targets[6 if female else 5])[:,[0,2,1]].astype(float)
    v[:,2]-=v[:-9,2].min();v*=18/v[:-9,2].max()
    x,y,z=v.T.copy()
    # Shoulder girdle and chest proportions transition smoothly into the neck.
    width=1.02 if female else (1.43 if brute else 1.16 if armor or hero=='thor' else 1.09)
    if hero in ['drax','wolverine','groot']:width=1.21
    if hero in bosses:width=1.375 if hero=='thanos' else 1.211
    height=ease((z-9)/4)*(1-ease((z-14.6)/1.1))
    v[:,0]*=1+height*(width-1)
    v[:,1]*=1+height*(.42 if brute else .08 if not female else .03)
    if brute:
        v[:,0]*=1+.17*(1-height)*(1-ease((z-14.5)/1.3))
        v[:,1]*=1+.31*ease((z-14.8)/.9)
        v[:,1]+=ease((z-14.45)/1.35)*.67
        v[:,2]+=1.02*np.exp(-((abs(x)-1.03)/.95)**2)*ease((z-13.32)/1.51)*(1-ease((z-14.91)/.83))
        v[:,0]*=1+.135*ease((z-10.4)/2.5)*(1-ease((z-14.84)/.86))
    if hero=='thanos':
        v[:,0]*=1+.135*ease((z-15.27)/.6)*(1-ease((z-16.38)/.67))
        v[:,0]*=1+.095*ease((9.41-z)/1.21)
    if hero=='wong':
        v[:,0]*=1+.19*ease((z-8)/2)*(1-ease((z-12)/3))
    if hero in ['doctor-strange','loki','bucky','star-lord','falcon','thor','hulk','wong','shang-chi','vision','black-widow','scarlet-witch','hawkeye','captain-america']:
        jaw={'loki':-.072,'thor':.086,'hulk':.13,'wong':.098,'doctor-strange':-.041,'star-lord':.054,'scarlet-witch':-.051}.get(hero,0)
        v[:,0]*=1+jaw*ease((z-15.4)/.5)*(1-ease((z-16.2)/.83))
    # Subtle contrapposto. Stagger the feet without narrowing the stance.
    v[:,1]+=np.sign(x)*ease((8.2-z)/5)*(.75 if hero in ['hawkeye','spider-man','black-panther'] else .36)
    v[:,0]+=np.sign(x)*ease((8.2-z)/5)*(.81 if hero in ['hawkeye','spider-man','black-panther'] else .23 if not female else -.03)
    if hero=='quicksilver':
        v[:,1]-=np.sign(x)*ease((9-z)/7)*2.32
        v[:,0]-=np.sign(x)*ease((8-z)/4)*.49
        v[:,1]+=ease((z-10)/7)*.027
    if hero=='groot':
        v[:,0]*=1+.105*ease((15-z)/2)
        v[:,2]+=ease((z-16.9)/1.1)*.49
        bark=.047*np.sin(13*x+4*y+np.sin(3*z))+.03*np.sin(23*x+3*y-z)
        v[:,1]+=bark*(1-ease((z-15)/1.6))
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
        grip=hero not in ['vision','scarlet-witch','doctor-strange','black-panther','spider-man','venom','iron-man','groot','quicksilver','wasp','ancient-one']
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
        if hero=='white-widow':
            paint((arm&(z>9.46))|((z>9.85)&(z<10.83)&~arm),white)
        if hero=='ancient-one':
            paint(arm&(z<12.315),face)
            paint(z>17.431,face)
        if hero=='hela':
            paint((z>14.659)&(u>1.077)&(z<15.195),face)
            paint((z>16.133)&(z<16.22)&(u<.253)&(y>1.461),'712831')
        if hero=='gamora':
            paint(arm&(z>10.75),face)
            paint((z>14.11+u*.77)&(z<15.32)&(y>.36),face)
            paint((z>16.116)&(z<16.214)&(u<.24)&(y>1.48),'48512b')
        if hero=='daredevil':
            paint((arm&(z<11.89))|((z>10.2)&(z<12.78+.38*u)&~arm),ink)
            paint(legs&(u>1.36)&(z>4.14),main)
            paint((z>16.59)|(arm&(z<9.72)),main)
        if hero=='wolverine':
            paint((arm&(z<11.88))|(legs&(z>5.45)&(u>1.46+.16*np.sin(3*z))),boot)
            paint((z>16.61)|(z>15.56)&(u>.49)&(z>16.31-.57*u),black)
            rgb[(z>15.56)&(z<16.38)&(y>1.12)]*=.86
        if hero=='wasp':paint(legs&(u>1.54+.19*np.sin(z*1.7))&(z>4.12),blue)
        if hero=='quicksilver':
            paint(arm&(z<13.33),'172845')
            paint(arm&(z<10.41),'8897ae')
            paint(legs&(z>1.04),pants)
            paint(arm&(y>2.61),face)
            rgb[(z>10.15)&(z<15.05)]*=(.943+.052*np.sin(z*51))[(z>10.15)&(z<15.05),None]
            paint((z>15.59)&(z<16+.98*u*u)&(y>1.05)&(z<16.5),'754e3b')
        if hero=='thanos':
            paint(arm,face)
            paint(z>17.15,gold)
            paint((z>16.129)&(z<16.223)&(u<.274)&(y>1.411),'462641')
        if hero=='drax':
            paint(~legs,face)
            a=np.hypot(u-1.19,(z-13.5)*1.26)+.09*np.sin(8*z+u*3)
            swirl=np.sin(17*a+3*np.arctan2(z-13.5,u-1.19)+2*np.sin(6*y))
            paint(((swirl>.1)&(np.cos(a*7+z)>.02)|(np.sin(u*5+z*2+y*4)>.79))&(z<15.22)&(z>10.26)&(u>.27),'994533')
            paint((z>16.48)&(z<17.64)&(y>.93)&(abs(u-.36-.13*(z-16.83))<.234-.29*abs(z-16.84)),'914532')
        if hero=='groot':
            grain=np.sin(23*x+8*y+2*np.sin(2*z)+np.sin(x*8+z*4))
            paint(slice(None),main)
            paint((np.sin(x*5+y*2+z*3)+np.sin(y*8+z*5)+.37*grain)>1.48,'58732c')
            rgb*=(.89+.18*grain+.086*np.sin(59*x+y*53+z*19))[:,None]
        return np.round((rgb/255)**2.2*65535).astype('<u2')
    if hero=='rocket':return sum(n['extras']['sculta']['tris'] for n in scene['nodes'])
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
    if hero in bosses:
        # Keep every rigid component in the same world scale in standalone GLBs.
        scale=next(u['visualScale'] for u in db['bosses'] if u['model']==hero)
        scene['asset']['extras']={'rigScale':scale}
        for node in scene['nodes']:
            node['scale']=[v*scale for v in node.get('scale',[1,1,1])]
            if 'translation' in node:node['translation']=[v*scale for v in node['translation']]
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
    long=hero in ['bucky','scarlet-witch','loki','gamora']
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
            length={'bucky':2.94,'loki':3.05,'scarlet-witch':5.45,'gamora':5.13}[hero]*rng.uniform(.83,1.1)
            p=bezier((.6*x,cy+.64*y,17.8),(1.23*x,cy+1.4*y,16.8),(1.05*x,cy+1.4*y,15.4),
                     (1.55*x,.24+1.88*y+max(y,0)*1.22,17.68-length),n=20)
            p[:,0]+=.11*np.sin(np.linspace(0,length*2,20)+t*3)
            if hero=='gamora':
                lock(tint('922453',rng.uniform(.61,1.15)),p[12:]+vec(.041,.01,.015),np.linspace(.149,.011,8))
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
    elif hero in ['daredevil','wolverine']:cowl()
    elif hero not in ['groot','drax','ancient-one','hela','thanos']:hairdo()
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
    color='*'+(main if armor else silver) if armor or hero=='ant-man' or hero in bosses else face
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
    if hero in bosses:return
    if hero=='wasp':
        panel('*'+iron,[(17.96,-.32,.32),(17.5,-.63,.63),(17.19,-.48,.48),(17.02,-.025,.025)])
        for i in sides:
            panel('*ffbd22',[(z,i*a,i*b)for z,a,b in [(17.26,.48,.62),(17.11,.19,.76),(16.963,.025,.793),(16.713,.06,.695),(16.56,.17,.52),(16.51,.28,.313)]],.088)
            cord('+'+gold,.019,*[point(x*i,z,.135)for x,z in [(.03,16.98),(.5,17.21),(.71,17.12)]])
            cord('*'+gold,.056,*[point(x*i,z,.09)for x,z in [(.73,16.69),(.661,16.39),(.29,16.06)]])
            rod('*'+silver,(i*.78,.49,16.91),(i*.973,.49,16.91),.4,n=56)
            rod('*'+ink,(i*.97,.49,16.91),(i*1.035,.49,16.91),.315,n=48)
            rod('*'+iron,(i*.86,.49,17.07),(i*1.013,.039,17.82),.11,.023)
        panel('*'+steel,[(16.75,-.052,.052),(16.46,-.29,.29),(16.21,-.37,.37),(15.91,-.209,.209)],.119)
        for k in range(3):box(ink,0,1.712,16.25-.082*k,.46-.06*k,.074,.045)
        return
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
    if hero=='quicksilver':
        band(ink,1.14,.277)
        shell('aeed44',[(.048,.59,r[1]+.088,cx,cy),(.133,.61,r[1]+.099,cx,cy)],e=.7)
        for j in range(4):box(steel,cx,cy+.667-j*.142,.477+j*.059,.687,.071,.05,i*7)
        return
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
    if hero in ['ancient-one','wong','doctor-strange','loki','shang-chi','scarlet-witch']:return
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
    if hero not in ['vision','scarlet-witch','doctor-strange','black-panther','spider-man','venom','iron-man','groot','quicksilver','wasp','ancient-one']:
        glove=face if hero in ['wong','shang-chi','star-lord','thor','loki','hulk'] else wine if hero=='captain-america' else ink
        if hero=='bucky' and i>0:glove='*'+steel
        if hero in ['drax','gamora']:glove=face
        if hero=='thanos':glove=face
        if hero=='daredevil':glove=wine
        if hero=='wolverine':glove=boot
        f=1.62 if brute else .94 if female else 1
        orb(glove,*h,.396*f,.447*f,.444*f)
        for j in range(4):
            pos=h+vec(-i*.126,.269,(j-1.5)*.185)*f
            orb(glove,*pos,.286*f,.168*f,.119*f,12,n=16)
        orb(glove,*(h+vec(-i*.285,.078,.18)*f),.166*f,.326*f,.212*f,18*i)
    if hero in trio or hero in bosses:return
    if hero in ['drax','gamora','daredevil','wolverine','wasp','quicksilver']:
        if hero=='drax':return
        m={'gamora':'34202a','daredevil':'261721','wolverine':boot,'wasp':iron,'quicksilver':'7e90a7'}[hero]
        if hero in ['wolverine','daredevil','wasp']:
            col=boot if hero=='wolverine' else main if hero=='daredevil' else '*'+gold
            orb(col,*sh,.77,.782,.746,n=48)
            band(col,.116,.259,.793,.72,True)
            band('*'+ink,.258,.291,.728,upper=True)
        band(m,.34,.974,.58,.335)
        for j in range(6):
            t=.38+.095*j
            band(('*'+gold if hero in ['wolverine','wasp'] else main if hero=='daredevil' else iron) if j in (0,5) else tint(m,1.25),t,t+.038,.606-.037*j)
        return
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
    for col in (0,-1):cord('*'+(gold if hero in ['vision','loki','doctor-strange'] else teal if hero=='hela' else wine),.043,*[row[col] for row in grid])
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
    if hero not in ['drax','gamora','quicksilver','spider-man','venom','black-panther','hulk','shang-chi','scarlet-witch']:
        shell(main,[(14.56,.98,.94,0,.105),(15.19,.691,.735,0,.206),(15.385,.683,.735,0,.222)])
    if hero not in ['quicksilver','black-panther','spider-man','shang-chi','vision','scarlet-witch']:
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
def cowl():
    w=hero=='wolverine'
    m=main
    shell(m,[(16.87,.897,1.1,0,.517),(17.21,.916,1.115,0,.535),(17.56,.82,1.067,0,.51),(17.86,.64,.855,0,.51),(18.048,.331,.45,0,.54),(18.127,.067,.113,0,.51)],n=72)
    for i in sides:
        col=black if w else m
        orb(col,i*.774,.53,16.845,.186,.771,.728,n=44)
        # Eye guard follows the cheek, with a separate inset lens.
        pattern(col,[(z,i*a,i*b) for z,a,b in [(17.47,.49,.711),(17.18,.196,.787),(16.962,.036,.843),(16.753,.044,.79),(16.53,.158,.682),(16.33,.561,.614)]],.127)
        plate(black if w else '460f1b',1.778,.052,mirror(i,[(.037,16.89),(.683,17.163),(.582,16.781),(.12,16.667)]))
        plate('+'+white if w else '*19090f',1.837,.028,mirror(i,[(.15,16.854),(.543,16.976),(.398,16.812),(.202,16.783)]))
        if w:
            blade=[(.068,16.927),(.611,17.55),(1.32,18.44),(1.293,17.353),(.761,16.655),(.631,16.322),(.444,16.619)]
            plate(black,1.334,.391,mirror(i,blade))
            cord(ink,.038,(i*.12,1.771,16.98),(i*.709,1.721,17.57),(i*1.293,1.69,18.394))
        else:
            lock(m,bezier((i*.502,1.195,17.514),(i*.56,1.56,17.52),(i*.621,1.63,17.982)),np.linspace(.161,.01,12),28)
            cord('530e19',.024,(i*.134,1.784,17.054),(i*.41,1.618,17.26),(i*.781,1.15,17.456))
    plate(m,1.825,.083,[(-.166,17.1),(0,16.982),(.166,17.1),(.086,16.44),(0,16.38),(-.086,16.44)])

def edge(h,i,length,breadth,angle):
    # Forged blade with separate central fuller, cutting edges and guard.
    axis=vec(i*sin(angle),.08,-cos(angle))
    normal=vec(i*cos(angle),0,sin(angle))
    grip=h+axis*.64
    rod(ink,h-axis*.89,grip,.113,n=32)
    rod('*'+steel,h-axis*.879,h-axis*.671,.155)
    rod('*'+iron,grip-.55*normal,grip+.55*normal,.114)
    for j in range(5):rod('*'+steel,h-axis*(.42+j*.084),h-axis*(.462+j*.084),.128)
    line=bezier(grip,grip+axis*length*.4,grip+axis*length*.78-normal*.49,grip+axis*length,n=32)
    widths=np.interp(np.arange(32),[0,4,19,31],[.13,breadth,breadth*.72,.005])
    fabric('*'+silver,[[p-normal*r,p+vec(0,.115,0),p+normal*r]for r,p in zip(widths,line)],.064)
    for sign in sides:
        cord('*355262',.027,*[p+vec(0,.102,0)+normal*r*sign*.32 for r,p in zip(widths[:-6],line[:-6])])

def wings():
    global joint
    joint='body'
    for i in sides:
        for n,(root,tip,elbow,basepoint) in enumerate([
                ((1.24,14.18),(9.28,18.56),(6.56,15.492),(2.6,13.52)),
                ((1.36,13.71),(7.47,14.954),(5.49,12.769),(2.61,12.57))]):
            corners=mirror(i,[root,tip,elbow,basepoint])
            plate('*36475f',-1.49,.102,corners)
            def mix(t,k):
                a,b,c,d=map(np.array,corners)
                x,z=((1-t)*a+t*b)*(1-k)+((1-t)*d+t*c)*k
                return (x,-1.35,z)
            for t in [0,.24,.57,.83,1]:cord('*'+steel,.033,mix(t,0),mix(t,1))
            for k in [0,.25,.61,1]:
                cord('*'+gold if k==0 else '*'+silver,.071 if k==0 else .027,mix(0,k),mix(1,k))
            for t in [.13,.47,.72]:cord('*'+steel,.027,mix(t,1),mix(t+.14,.25))
            rod(iron,(i*.67,-.54,13.61),mix(.04,.41),.177,.244)
            disk('*'+gold,*mix(.07,.41),.237,.21)

def special_gear():
    global joint
    if hero=='wasp':wings()
    if hero=='wolverine':
        box('*'+gold,0,1.785,10.124,.827,.104,.483)
        box(red,0,1.864,10.124,.73,.066,.399)
    if hero=='quicksilver':
        joint='head'
        for i in sides:
            path2('633d2e',.038,mirror(i,[(.035,16.325),(.136,16.309),(.316,16.19)]),.066)
            path2('775742',.051,mirror(i,[(.071,17.024),(.398,17.107),(.568,17.068)]),.083)
        for j in range(28):
            t=j/28
            p=bezier((.19,.91+.46*t,17.883),(-.826+.26*t,1.66,18.345-.46*t),(-.912+.18*t,1.042+t*.61,17.252),(-.598+t*.47,1.237+.55*t,16.981+.312*sin(t*4)))
            lock(tint(hc,.83+.28*sin(2*j)),p,np.linspace(.097,.007,len(p)))
    for i in sides:
        joint='body'
        def trim(m,r,pts,off=.081):path2(m,r,mirror(i,pts),off)
        def patch(m,rows):pattern(m,[(z,i*a,i*b) for z,a,b in rows])
        if hero=='wasp':
            patch('*edb733',[(14.94,.948,1.24),(14.67,.43,1.67),(14.37,.08,1.78),(14.26,.01,1.21),(13.93,.02,.116)])
            patch('*d7a434',[(14.202,1.47,1.742),(13.92,.37,1.788),(13.58,.14,1.807),(13.21,.28,1.608),(12.93,.583,1.32),(12.81,.902,1.11)])
            trim(ink,.041,[(.09,13.96),(.41,13.291),(.99,12.746),(1.49,12.919)],.152)
            trim('*'+gold,.047,[(1.67,13.049),(1.153,12.31),(.936,10.646),(0,9.565)])
            for k in range(4):
                z=12.51-k*.592
                patch('*'+gold,[(z+.356,.613,.759),(z,.18,.598),(z-.312,.031,.236),(z-.454,.013,.056)])
            if i==1:
                disk(ink,0,1.749,13.934,.34,.123)
                disk('*'+iron,0,1.821,13.934,.231,.066)
        if hero=='wolverine':
            trim(ink,.028,[(.1,13.47),(.217,14.093),(1.149,14.455),(1.472,14.685)])
            patch(boot,[(14.972,1.129,1.302),(14.764,1.258,1.798),(14.375,1.471,1.602)])
            for k in range(3):
                z=13.218-k*.923
                patch(boot,[(z,1.71,1.78),(z-.297,.876,1.73),(z-.746,1.378,1.628),(z-.914,1.52,1.58)])
                trim('bd6c14',.022,[(0,z-.592),(.61,z-.57),(1.082,z-.34)])
            rod('*'+gold,(-.34,1.935,10.124+i*.184),(.34,1.935,10.124-i*.184),.038)
        if hero=='daredevil':
            patch('241922',[(13.941,1.614,1.834),(13.518,.395,1.811),(13.107,.169,1.684),(12.853,.203,1.203)])
            trim('cc3642',.029,[(.075,13.55),(.099,14.34),(.636,14.672),(1.151,14.682)])
            for j in range(3):
                z=12.787-j*.771
                patch('30212a',[(z,.121,1.141),(z-.39,.085,1.369),(z-.68,.131,1.03)])
                trim(wine,.05,[(.12,z-.702),(1.106,z-.729),(1.391,z-.508)])
            trim(main,.095,[(1.252,10.24),(1.354,11.634),(1.776,12.77)])
        if hero=='gamora':
            trim(black,.142,[(.28,10.233),(.586,11.667),(.52,12.717),(.92,14.342),(1.112,14.734)])
            trim('*'+iron,.038,[(.26,10.182),(.547,11.518),(.466,12.721),(.831,14.328)])
            trim('304057',.133,[(1.159,10.379),(1.258,12.528),(1.71,13.402),(1.628,14.539)])
            for j in range(4):disk('*'+steel,i*(.586+.115*j),front(i*(.586+.115*j),14.396)+.146,14.396,.048)
        if hero=='quicksilver':
            trim('2455ac',.061,[(.762,14.933),(1.495,14.37),(1.945,13.27)])
            patch('d1dbe4',[(13.181,1.342,1.401),(12.551,.839,.951),(12.349,.738,1.021),(11.501,1.213,1.27)])
            trim(steel,.046,[(1.222,11.553),(.855,10.949),(.872,10.218)])
        if hero=='drax':
            for j in range(6):
                x=1.04+.061*j
                trim('8d3828',.032,[(x,14.689),(x-.46,14.147),(x-.488,13.826),(x-.135,13.439),(x+.28,13.698)],.042)
            for j in range(5):box('*'+iron,i*(.449+j*.23),1.669-.022*j*j,10.13,.136,.115,.343)
        joint='armL' if i>0 else 'armR'
        sh,b,w,h=arms[i]
        if hero=='wolverine':
            for j in [-1,0,1]:
                p=h+vec(i*(.082+j*.228),.266,.16)
                d=vec(i*(1.16+.33*j),1.116,-2.713+.12*j)
                orb('*'+iron,*p,.132,.145,.144)
                curve=bezier(p,p+d*.58+vec(i*.067,.41,.047),p+d,n=27)
                lock('*'+silver,curve,np.interp(np.arange(27),[0,3,19,26],[.059,.098,.071,.006]),16)
                cord(white,.014,*[q+vec(0,.084,0)for q in curve[:21]])
        if hero=='drax':edge(h,i,3.18,.348,1.018)
        if hero=='gamora' and i<0:edge(h,i,6.414,.217,1.078)
        if hero=='daredevil':
            d=unit(vec(i,0,-.19 if i<0 else .24))
            rod('*a91828',h-d*.84,h+d*2.9,.103,n=32)
            for t in [-.86,2.677]:rod('*'+iron,h+d*t,h+d*(t+.275),.114)
        if hero=='wasp':
            rod('*'+silver,w+vec(0,.354,.11),b*.3+w*.7+vec(0,.492,.021),.204,.242)
            orb('+ff5322',*(w+vec(0,.461,.148)),.135,.088,.089)
        if hero in ['drax','gamora','daredevil']:
            joint='legL' if i>0 else 'legR'
            for j in range(5):
                z=1.86+.411*j
                group=figure[(abs(figure[:,2]-z)<.206)&(i*figure[:,0]>0)]
                lo,hi=group.min(0),group.max(0)
                x,y,_=(lo+hi)/2
                a,b,_=(hi-lo)/2+.098
                shell(black,[(z-.089,a,b,x,y),(z+.089,a,b,x,y)])
                box('*'+iron,x+i*.32,y+b-.039,z,.191,.1,.16)
            if i<0 or hero=='drax':
                m=wine if hero=='daredevil' else ink
                shell(m,[(7.26,1,.968,i*1.235,.481),(7.516,1,.968,i*1.235,.481)])
                box(m,i*2.02,.934,7.926,.46,.582,1.416,i*8)
                box('*'+steel,i*2.02,1.237,7.709,.306,.062,.169)

def tree_body():
    global joint
    rng=np.random.default_rng(68)
    bark=['483828','71573c','614d38','866945','51402c','695338','586327']
    def growth(path,r,shade,steps=21):
        p=bezier(*path,n=steps)
        wave=np.linspace(0,pi,steps)
        p[:,0]+=.05*np.sin(5*wave+path[0][0])
        widths=np.interp(wave,[0,.82,2.48,pi],[r*.48,r,r*.71,.013])
        widths*=1+.126*np.sin(wave*7+shade)
        lock(bark[shade%len(bark)],p,widths,12)
    joint='head'
    for i in sides:
        orb('281d12',i*.352,1.465,16.887,.358,.207,.248,-i*13,n=36)
        orb('0e0a09',i*.344,1.603,16.859,.197,.108,.166,n=32)
        orb('+'+'d7ba6c',i*.328,1.706,16.867,.064,.018,.051)
        growth([(i*.027,1.631,16.97),(i*.427,1.724,17.262),(i*.829,1.115,17.493)],.141,2)
        growth([(i*.099,1.57,16.581),(i*.69,1.451,16.611),(i*.786,.814,17.011)],.119,3)
        for j in range(4):
            growth([(i*.369,1.33,15.711),(i*.724,1.319-j*.12,16.332),(i*.861,.444-j*.112,17.677)],.108,j)
    path2('221508',.041,[(-.393,16.16),(0,16.104),(.385,16.156)],.077)
    for j,t in enumerate(np.linspace(0,2*pi,27,endpoint=False)):
        x,y=sin(t),cos(t)
        h=17.96+rng.random()*.638-.25*y
        growth([(.719*x,.49+.97*y,17.155),(.931*x,.451+1.134*y,17.787),(.785*x,.52+.799*y,h),(.994*x,.562+.977*y,h+.184)],.208,j)
        for k in range(3):
            t2=t+.046*k
            growth([(.823*sin(t2),.523+1.042*cos(t2),17.293),(.926*sin(t2),.46+1.089*cos(t2),17.943),(.963*x,.542+.987*y,h+.072)],.042,j+k,13)
    for i in sides:
        joint='body'
        for j in range(54):
            x=rng.uniform(.15,1.78)*i
            z=rng.uniform(10.7,14.37)
            y=front(x,z)
            orb('566f26' if j%2 else '779334',x,y+.05,z,.062,.069,.121,i*18,n=12)
        for j in range(7):
            t=j*.093
            growth([(i*.085,1.33,12.82-t),(i*.475,1.692,13.31-t),(i*1.357,1.829,13.456+t),(i*2.152,.529,14.619+t*.23)],.191,j)
            growth([(i*.126,1.229,9.42+t),(i*(.554+t),1.781,11.247+t),(i*(1.079+t),1.067,11.178+t),(i*1.808,.773,12.991+t)],.159,j+2)
            growth([(i*.243,-.81,10.1+t),(i*.893,-1.18,12.5+t),(i*1.839,-.97,13.889+t),(i*2.309,-.118,14.671)],.225,j)
            growth([(i*1.786,.596,14.082),(i*.963,.584+t,15.108),(i*.56,.182+t,16.289)],.162,j)
        for j in range(3):
            growth([(i*1.744,-.5,13.9),(i*2.377,-.986,15.785),(i*(2.415+j*.341),-1.091,16.842-j*.42)],.115,2)
        for limb in ['leg','arm']:
            joint=limb+('R' if i<0 else 'L')
            for j,t in enumerate(np.linspace(0,2*pi,18,endpoint=False)):
                shade=(j*3)%7
                if limb=='leg':
                    rows=[]
                    for z in np.linspace(.11,9.4,32):
                        v=figure[(i*figure[:,0]>.01)&(abs(figure[:,2]-z)<.262)&(abs(figure[:,0])<2.48)]
                        low,high=v.min(0)[:2],v.max(0)[:2]
                        a=t+z*.393+.42*sin(z*1.306+j*.43)
                        x,y=(high+low)*.5+((high-low)*.47+max(0,1.38-z)*.425)*[cos(a),sin(a)]
                        rows.append((x,y,z))
                    lock(bark[shade],rows,np.interp(np.arange(32),[0,6,11,17,24,31],[.289,.129,.21,.104,.194,.051]),14)
                    growth([rows[5],rows[9],(rows[9][0]+i*.306,rows[9][1],3.793)],.096,j)
                else:
                    sh,b,w,h=arms[i]
                    v=vec(.84*i*cos(t),sin(t),.257*cos(t))
                    stem=bezier(sh+.49*v+vec(0,0,.479),sh+v*1.033,b+v*.622,w+v*.32,h+v*.154,n=29)
                    u=np.linspace(0,1,29)
                    stem[:,0]+=.127*np.sin(u*12+t)
                    stem[:,1]+=.095*np.cos(u*18+t)
                    lock(bark[shade],stem,np.interp(u,[0,.24,.51,.69,.91,1],[.18,.198,.098,.251,.086,.012]),14)
                    for k in range(2):
                        fiber=stem+(v*.127)+vec(.067*k,.029,0)
                        fiber[:,0]+=.053*np.cos(u*25+t)
                        lock(bark[(j+k*3)%7],fiber,np.interp(u,[0,.42,.81,1],[.009,.04,.049,.009]),7)
                    if j%3==0:growth([b+v*.301,b+v*.685,(b+v*1.036)+vec(.23*i,0,1.073)],.115,j)
            if limb=='arm':
                for j in range(4):
                    u=(j-1.5)*.223
                    base=h+vec(u,.184,.021)
                    growth([base,base+vec(u*.732,.518,-.874),base+vec(.154*i,.405,-1.557),base+vec(-i*.211,.426,-1.889+.23*abs(j-1))],.136,j)
                for j in range(3):
                    a=b+vec(i*.523,0,.502)
                    growth([a,a+vec(i*.28,0,.553),a+vec(i*(.391+.16*j),.073,1.12-.265*j)],.083,j)

def rocket():
    global joint
    rng=np.random.default_rng(82)
    cream='e2c9a7';umber='362521';coal='1a1415';vest='342d2a'
    joint='body'
    # Raccoon proportions, raised heels and a heavy counterbalancing tail.
    shell(main,[(6.52,1.31,1.32),(6.9,1.92,1.49),(7.86,1.91,1.522),(8.51,1.713,1.31),(9.8,1.599,1.264),(11.23,2.14,1.399),(12.19,2.38,1.305),(12.57,1.95,1.173),(12.893,1.342,1.188)],n=80)
    orb(face,0,.079,13.112,1.479,1.244,1.186,n=56)
    box('*'+iron,0,-1.318,10.744,3.13,1.16,3.811,bevel=.256)
    disk('*'+teal,0,-1.987,11.71,.676,.218)
    for j in range(4):
        z=8.157+j*1.123
        shell(vest,[(z,1.84+.087*j,1.45),(z+.393,1.86+.083*j,1.487)])
        box(main,0,1.489,z+.184,1.21,.261,.94,bevel=.082)
        for i in sides:box('*'+steel,i*.766,1.447,z+.18,.212,.114,.475)
    disk('*'+iron,0,1.56,12.04,.279,.21)
    joint='cape'
    tail=bezier((0,-.85,7.392),(1.51,-4.72,-.5),(5.621,-3.226,2.388),(8.345,-1.882,7.795),n=65)
    thick=np.interp(np.arange(65),[0,15,43,55,64],[.522,.955,1.356,1.065,.112])
    for j in range(8):
        a=j*8
        col=umber if j%2==0 else 'b08d6e'
        lock(col,tail[a:a+9],thick[a:a+9],32)
        for k in range(52):
            t=rng.uniform(0,2*pi)
            q=a+rng.integers(0,7)
            v=unit(tail[q+1]-tail[q])
            out=unit(np.cross(v,[0,1,0]))*cos(t)+vec(0,sin(t),0)
            pos=tail[q]+out*thick[q]*.87
            lock(tint(col,[.86,1.15][k%2]),bezier(pos,pos+out*.38+v*.36,pos+out*.245+v*.864,n=8),np.linspace(.145,.009,8),8)
    for i in sides:
        joint='body'
        lock(vest,bezier((i*1.59,-1.26,10.773),(i*2.44,-.37,14.427),(i*1.32,1.435,13.224),(i*1.337,1.132,8.172),n=24),np.linspace(.438,.273,24),24)
        orb(vest,i*1.97,.117,12.219,.747,1.346,.638,25*i,n=40)
        joint='legL' if i>0 else 'legR'
        knee=vec(i*2.14,.817,4.707)
        heel=vec(i*2.286,-.306,1.533)
        hip=vec(i*1.021,.026,7.392)
        rod(pants,hip,knee,1.112,.823,48)
        rod(vest,knee+vec(-i*.129,0,.334),knee+vec(.083*i,0,-.274),.98,.887,56)
        orb(ink,*knee,.877,.91,.858,n=44)
        box(vest,i*2.092,.421,6.811,.741,1.17,1.573,i*-23,.15)
        for j in range(4):
            cord(iron,.062,*[(i*2.132+.796*cos(a),.828+.885*sin(a),4.461+.165*j) for a in np.linspace(.142,3,24)])
        lock(face,bezier(knee,knee+vec(.314*i,-.595,-.892),heel,n=18),np.linspace(.68,.349,18),36)
        foot=heel+vec(i*.217,1.017,-1.061)
        rod(umber,heel,foot,.35,.471,32)
        for j in range(4):
            a=foot+vec((j-1.5)*.239,.046,0)
            b=a+vec((j-1.5)*.191,.839,-.248)
            rod(umber,a,b,.198,.117)
            rod(black,b,b+vec(0,.312,-.201),.112,.015)
        joint='armL' if i>0 else 'armR'
        sh=vec(i*2.094,.123,11.995)
        elbow=vec(i*3.832,.501,10.061)
        paw=vec(4.513,1.267,7.521) if i>0 else vec(-4.278,2.143,8.513)
        lock(face,bezier(sh,elbow+(elbow-sh)*.323,paw,n=30),np.interp(np.arange(30),[0,9,16,20,29],[.79,.761,.595,.684,.382]),36)
        for j in range(44):
            t=j*2*pi/44
            v=vec(i*cos(t),sin(t),.335*cos(t))
            lock(tint(hc,[.61,.77,1][j%3]),bezier(sh+v*.68,elbow+v*.842,paw+v*.36),np.linspace(.098,.013,12),9)
        orb(umber,*paw,.554,.528,.656,n=40)
        for j in range(4):
            a=paw+vec((j-1.39)*.228,.375,-.14)
            lock(coal,bezier(a,a+vec(0,.379,-.771),a+vec(-i*.11,-.24,-.801)),np.linspace(.179,.068,12))
        orb(umber,*(paw+vec(-i*.443,.124,-.034)),.265,.334,.381)
    # Layered fur mask, separate brow tufts and muzzle whiskers.
    joint='head'
    orb(face,0,.373,15.531,2.173,1.821,2.035,n=80)
    for i in sides:
        orb(face,i*1.329,.623,14.857,1.096,1.348,1.137,18*i,n=56)
        lock(hc,bezier((i*1.199,.02,16.204),(i*1.894,.333,16.948),(i*2.33,.199,17.992)),np.linspace(.918,.058,12),42)
        orb(umber,i*1.796,.664,17.107,.462,.253,.804,36*i,n=44)
        orb(coal,i*1.144,1.864,15.382,1.114,.39,.483,13*i,n=52)
        orb(cream,i*1.102,1.914,15.893,.945,.299,.218,-13*i,n=40)
        orb(black,i*.799,2.18,15.509,.289,.186,.191,-9*i,n=48)
        orb('*76431b',i*.791,2.324,15.508,.168,.089,.151,n=32)
        orb(black,i*.791,2.393,15.51,.108,.059,.129)
        orb(white,i*.76,2.451,15.565,.047,.029,.039)
        orb(cream,i*.438,2.039,14.903,.608,.607,.454,12*i,n=52)
        for j in range(188):
            x=rng.uniform(.28,2.034)
            z=rng.uniform(14.039,16.474)
            d=(z-15.526)+.222*x
            col=coal if abs(d)<.42 else cream if .42<d<.761 or -.718<d<-.484 else hc
            y=2.119-.114*x*x-.419*(z-15.224)**2
            if z>15.948:y-=.18
            if x<1.124 and abs(z-15.521)<.238:continue
            a=vec(i*x,y,z)
            lock(tint(col,[.84,1,1.07][j%3]),bezier(a,a+vec(i*.392,.295,-.052),a+vec(i*rng.uniform(.292,.61),-.072,-.285),n=9),np.linspace(.116,.009,9),9)
        for j in range(9):
            a=(i*.727,2.526,14.928-j*.032)
            cord('d9c0a1',.012,*bezier(a,(i*1.542,2.789,15.206-j*.086),(i*2.611,2.566,15.381-.168*j)))
    orb(umber,0,1.972,14.36,.926,.59,.481,n=48)
    orb(hc,0,2.172,14.277,.701,.491,.297,n=44)
    orb('bb9573',0,1.983,15.204,.465,.536,.713,n=40)
    orb('*181419',0,2.684,15.036,.425,.294,.292,n=56)
    for i in sides:orb(black,i*.2,2.932,15.077,.103,.046,.071)
    cord(coal,.059,*bezier((-.69,2.495,14.475),(0,2.828,14.548),(.69,2.495,14.475)))
    # Stock, grip, heat shield, power rails, vented receiver and lit barrel.
    joint='armR'
    x,y=-4.574,1.865
    box('*'+ink,x,y,7.009,1.249,1.014,2.302,bevel=.15)
    box('*'+iron,x-.443,y,9.551,.591,1.148,4.212,bevel=.11)
    box('*'+suit,x,y,12.497,1.84,1.392,5.69,bevel=.212)
    box('*'+steel,x-.712,y+.721,12.134,.276,.24,4.045)
    box('*'+brown,x+.42,y+.681,11.881,.637,.26,3.361)
    for j in range(7):box('*'+black,x+.397,y+.82,11.126+j*.318,.559,.117,.167,14)
    for j in range(4):
        box('*'+iron,x,y,9.846+1.757*j,2.007,1.535,.201)
        disk('*'+steel,x-.576,y+.806,9.846+1.757*j,.076,.084)
    for a,b,r,c in [(15.07,15.916,.78,iron),(15.96,16.79,.69,black),(16.73,17.462,.857,suit)]:
        rod('*'+c,(x,y,a),(x,y,b),r,n=60)
    for z in [15.721,15.918,16.344,17.451]:rod('+'+cyan,(x,y,z),(x,y,z+.098),.775,n=52)
    for i in sides:
        box('*'+iron,x+i*.816,y,16.59,.248,.812,2.785,bevel=.092)
        box('*'+steel,x+i*.833,y,15.818,.326,.943,.163)
    for j in range(4):
        orb(umber,x-.215,y+.871,8.043+.26*j,.429,.197,.173,-9,n=24)
    box('*'+ink,x+.817,y,8.742,.237,.484,2.462)
    box('*'+iron,x+.398,y,7.749,1.217,.481,.253)
    disk('+'+cyan,x,y+.912,14.626,.322,.073)

def widow():
    global joint
    joint='head'
    # Swept braided bun with interleaved strands and escaped wisps.
    orb(hc,0,-.591,17.228,.634,.556,.548,n=56)
    for j in range(56):
        t=j*pi/28
        p=bezier((.11*sin(t),-.523+.061*cos(t),18.019),(.931*sin(t),-1.569,18.1+.51*cos(t)),(.717*sin(t+.78),-1.24,17.043+.48*cos(t)),(.286*sin(t),-.47,17.24),n=22)
        lock(tint(hc,1+.204*sin(j)),p-vec(0,0,.32),.029+.066*np.sin(np.linspace(.1,3.1,len(p))))
    joint='body'
    for j in range(34):box('*'+steel,0,front(0,10.96+j*.117)+.093,10.96+j*.117,.11,.087,.045)
    for i in sides:
        joint='head'
        for j in range(5):
            p=bezier((i*(.63+.019*j),1.106,17.657-.024*j),(i*.974,1.11,16.799),(i*.79,.91,16.066),(i*(.951+.034*j),1.172,15.19+.165*j),n=24)
            lock(hc,p,np.linspace(.021,.004,len(p)))
        joint='body'
        for j in range(3):
            path2('364353',.031,mirror(i,[(.155,11.17+j*.198),(1.143,11.837+j*.198),(1.534,12.33+.148*j)]))
        path2(ink,.134,mirror(i,[(1.385,11.265),(1.696,13.88),(1.414,14.774)]))
        path2(iron,.033,mirror(i,[(.061,14.237),(.539,14.569),(1.34,14.788)]))
        for j in range(3):
            box(ink,i*(.55+.403*j),1.616-.143*j,10.136,.358,.182,.426)
        # Twin batons mounted across the back.
        rod(ink,(-i*1.197,-1.25,10.74),(i*2.174,-1.27,16.442),.115)
        for j in range(6):
            p=vec(i*(1.612+.09*j),-1.27,15.48+.153*j)
            rod('*'+steel,p,p+vec(i*.034,0,.057),.12)
        joint='armL' if i>0 else 'armR'
        sh,b,w,h=arms[i]
        orb('*'+silver,*sh,.697,.692,.793,n=48)
        for j in [.238,.801,.902]:
            rod(steel,sh+(b-sh)*j,sh+(b-sh)*(j+.075),.657 if j<.4 else .496)
        rod(white,b,w,.531,.319,n=48)
        for j in range(24):
            t=j*pi/12
            v=vec(cos(t),sin(t),0)
            rod('*'+ink,b*.259+w*.741+v*.442,w+v*.396,.063,n=16)
        if i<0:gun(h,i,False)
        joint='legL' if i>0 else 'legR'
        for z in ([6.91,7.88] if i<0 else [7.59]):
            q=figure[(abs(figure[:,2]-z)<.202)&(i*figure[:,0]>0)&(i*figure[:,0]<2.211)]
            lo,hi=q.min(0),q.max(0)
            x,y,_=(lo+hi)/2
            a,d,_=(hi-lo)/2+.076
            shell(iron,[(z-.099,a,d,x,y),(z+.099,a,d,x,y)])
            box(ink,x+i*a*.895,y+.272,z,.462,.63,1.214,-i*7)
            box('*'+steel,x+i*a*.895,y+.61,z,.254,.085,.161)
        cord(steel,.031,*[(i*(1.455+.071*j),1.202-.02*j,9.886-j*.281)for j in range(7)])

def sorcerer():
    global joint
    joint='body'
    # Pleated skirt and raised collar.
    for layer in range(2):
        grid=[]
        for u in np.linspace(0,1,56):
            row=[]
            for t in np.linspace(.132+.321*layer,2*pi-.132-.321*layer,91):
                fold=.153*u*cos(16*t+2*u)+.077*sin(t*11-u)
                x=(1.78+u*(1.64+.59*layer)+fold+.184*layer)*sin(t)
                y=.39+(1.426+1.36*u+fold+.236*layer)*cos(t)-u*.233
                row.append((x,y,10.147-u*(9.06-.61*layer)+.291*u*cos(4*t)))
            grid.append(row)
        fabric(['96511a','d68d19'][layer],grid,.057)
        for k in [0,-1]:cord(gold,.047,*[r[k]for r in grid])
    fabric(main,[[(r*sin(t),.321+r*cos(t),z)for t in np.linspace(.774,5.51,54)] for z,r in [(14.63,.951),(15.09,.897),(15.637,.957),(15.778,1.016)]],.069)
    for j in range(10):
        z=9.72+.119*j
        shell('321e20',[(z,1.84,1.334,0,.356),(z+.098,1.851,1.357,0,.356)])
    for i in sides:
        joint='body'
        for j in range(5):
            path2('ffc440' if j%2 else 'b77514',.089,mirror(i,[(.025,11.11+j*.531),(.67,12.582+.421*j),(1.02,14.62+.049*j)]),.124)
        # Separate silk lapels flow out from the shoulders.
        cloth=bezier((i*1.36,.663,14.841),(i*1.04,2.34,12.343),(i*2.631,1.8,6.615),(i*3.921,.36,2.839),(i*4.215,-1.361,2.061),n=54)
        ribbon('efaa24',cloth,np.linspace(.345,.536,len(cloth)),.066)
        for j in sides:
            cord('ffcd59',.032,*[(x+j*r,y,z)for (x,y,z),r in zip(cloth,np.linspace(.325,.514,len(cloth)))])
        joint='armL' if i>0 else 'armR'
        sh,b,w,h=arms[i]
        orb(main,*sh,.811,.817,.721,n=52)
        lock('d68c18',np.linspace(sh,b,35),[.785-.183*t+.068*sin(41*t) for t in np.linspace(0,1,35)],48)
        for j in range(5):
            p=b+(sh-b)*.081*j
            rod('be7515' if j%2 else 'efa41b',p,p+(sh-b)*.071,.622+.064*sin(j*4),.651,n=44)
        rod('ac6414',b,b+(w-b)*.121,.609,.526)
        sigil(*(h+vec(.237*i,.926,-.189)),1.367)

def goddess():
    global joint
    cape('05332e')
    joint='head'
    metal='*10554e'
    shell('*102425',[(17.101,.932,1.157,0,.48),(17.438,.911,1.112,0,.49),(17.836,.713,.963,0,.469),(18.082,.418,.62,0,.46),(18.16,.121,.148,0,.412)],n=80)
    for i in sides:
        joint='head'
        orb('*152527',i*.813,.448,16.98,.194,.758,.718,n=48)
        for j in range(3):
            path2(metal,.052,mirror(i,[(.025,16.917+j*.16),(.335,17.394+j*.156),(.701,17.615+.066*j)]),.152)
        # Bladed, branching crown, each ridge follows its own curved spine.
        for k,points in enumerate([
            [(.63,16.99),(1.313,16.397),(2.223,15.762),(2.374,17.676),(2.956,18.912)],
            [(.624,17.424),(2.222,17.754),(4.68,16.02),(5.712,18.552),(5.891,18.88)],
            [(.518,17.728),(1.811,18.014),(3.842,18.307),(2.512,19.414),(2.133,19.611)],
            [(.532,17.515),(.941,17.998),(1.608,18.551),(1.001,18.631),(.763,19.044)],
            [(1.937,16.448),(2.656,16.641),(3.479,15.768),(4.809,15.302),(5.637,17.617)]]):
            p=bezier(*[(i*x,.567-.233*k-.071*x,z)for x,z in points],n=46)
            widths=np.interp(np.arange(46),[0,15,22,39,45],[.194,.156,.179,.064,.008])*(.68 if k==3 else 1)
            lock('*092825',p,widths,28)
            lock(metal,p+np.outer(widths,[0,.923,.221]),widths*.173,10)
            tip=p[18]
            rod('*092825',tip,tip+vec(.093*i,0,-.439),.179,.006)
        joint='body'
        for j in range(3):
            path2(metal,.046,mirror(i,[(.137+j*.068,10.353),(.15+j*.121,12.147),(.421+j*.278,12.563),(1.496,13.221+.123*j)]),.087)
            path2(metal,.045,mirror(i,[(.116+j*.066,12.876),(.191+j*.128,13.966),(.882+j*.074,14.674),(1.61,14.132+.131*j)]),.099)
        joint='armL' if i>0 else 'armR'
        sh,b,w,h=arms[i]
        rod(metal,b+(w-b)*.28,w,.564,.329,n=44)
        # Openwork twin necroswords.
        d=unit(vec(i*.68,.135,-.91))
        side=vec(.8*i,0,.596)
        rod('*152829',h-d*.967,h+d*.838,.111)
        for j in sides:
            guard=bezier(h+d*.286,h+d*.86+side*j*.864,h+d*1.391+side*j*.315,h+d*1.53,n=24)
            lock(metal,guard,np.linspace(.127,.047,len(guard)),16)
            rail=bezier(h+d*.732,h+d*2.748+side*j*.121,h+d*3.927+side*j*.327,h+d*5.628,n=45)
            lock('*173534',rail,np.interp(np.arange(45),[0,12,27,39,44],[.129,.183,.109,.086,.005]),20)
            cord('*428b82',.016,*[v+vec(0,.111,0)for v in rail[:38]])
        joint='legL' if i>0 else 'legR'
        for j in sides:
            curve=[]
            for z in np.linspace(1.58,8.92,37):
                q=figure[(abs(figure[:,2]-z)<.235)&(figure[:,0]*i>0)&(abs(figure[:,0])<2.33)]
                x=(q[:,0].max()+q[:,0].min())/2
                curve.append((x+j*(.276+.112*cos(2*z)),q[:,1].max()+.064,z))
            cord(metal,.045,*curve)

trio={'white-widow':widow,'ancient-one':sorcerer,'hela':goddess}

def write_body(f):
    # Densify facial and upper body contours before Sculta subdivision.
    # Share split edges with their neighbours, including transition polygons.
    verts=list(figure)
    edges={}
    quads=[]
    rest=[]
    for faceids in faces:
        if figure[faceids,2].mean()<(6.55 if hero in trio or hero in bosses else 12.61):
            rest.append(faceids)
            continue
        mid=len(verts)
        verts.append(figure[faceids].mean(0))
        ring=[]
        for j,a in enumerate(faceids):
            b=faceids[(j+1)%4]
            key=min(a,b),max(a,b)
            if key not in edges:
                edges[key]=len(verts)
                verts.append((figure[a]+figure[b])/2)
            ring.append(edges[key])
        for j,a in enumerate(faceids):
            quads.append((a,ring[j],mid,ring[j-1]))
    np.savetxt(f,np.array(verts)*[1,-1,1],fmt='v %.6f %.6f %.6f')
    np.savetxt(f,np.array(quads)+1,fmt='f %d %d %d %d')
    for faceids in rest:
        ids=[]
        for j,a in enumerate(faceids):
            b=faceids[(j+1)%4]
            ids.append(str(a+1))
            k=edges.get((min(a,b),max(a,b)))
            if k is not None:ids.append(str(k+1))
        print('f',' '.join(ids),file=f)

def boss_armor():
    global joint
    titan=hero=='thanos'
    bot=hero=='ultron'
    doom=hero=='doctor-doom'
    trim='*d6a44e' if titan else '*acbac9'
    dark='*58381e' if titan else '*313743'
    green='0c4836'
    joint='head'
    if titan:
        shell(trim,[(17.07,.961,1.232,0,.47),(17.52,.947,1.187,0,.455),(17.993,.722,.96,0,.416),(18.254,.383,.497,0,.407),(18.29,.09,.143,0,.419)],n=72)
        for j in range(-4,5):
            x=j*.075
            cord('573661',.019,*bezier((x,front(x,16.043)+.019,16.043),(x,1.658,15.87),(x*.87,1.421,15.694)))
    if doom:
        hood=[]
        for z,w,d,gap in [(14.41,2.35,1.79,.2),(14.93,1.837,1.62,.46),(15.47,1.316,1.55,.659),(16.43,1.211,1.537,.741),(17.32,1.24,1.521,.592),(17.96,1.063,1.441,.28),(18.48,.772,1.063,.064),(18.718,.41,.52,.035),(18.796,.091,.114,.012)]:
            hood.append([(w*sin(t),.46+d*cos(t),z+.166*cos(3*t)) for t in np.linspace(gap,2*pi-gap,86)])
        fabric(green,hood,.117)
        for k in [0,-1]:cord('1a634d',.066,*[row[k]for row in hood])
        plate('*'+silver,1.721,.113,[(-.071,16.992),(.072,16.992),(.204,16.444),(0,16.392),(-.204,16.444)])
        for j in range(7):box(black,(j-3)*.078,1.686,16.189,.048,.089,.156)
    for i in sides:
        joint='head'
        if titan:
            orb(trim,i*.822,.671,16.824,.259,.821,.711,n=48)
            plate(trim,1.568,.174,mirror(i,[(.002,16.874),(.336,17.202),(.807,17.42),(.659,17.05),(.332,17.088)]))
            for j in range(4):
                cord(dark,.039,*bezier((i*(.09+j*.167),1.738-j*.078,17.133+j*.082),(i*(.161+j*.213),1.55,18.289),(i*(.139+j*.174),-.562,18.191-.137*j),n=23))
            cord(trim,.128,(i*.863,.881,17.428),(i*.739,1.376,16.573),(i*.544,1.188,16.141))
        else:
            plate(black,1.635,.113,mirror(i,[(.082,16.993),(.69,17.111),(.578,16.721),(.149,16.692)]))
            plate('+ff2816' if bot else '57232a',1.759,.036,mirror(i,[(.142,16.861),(.576,17.012),(.496,16.869),(.184,16.766)]))
            for a,b in [(.212,16.52),(.45,16.299),(.473,16.061)]:
                orb(dark,i*a,1.621,b,.056,.084,.054,n=20)
            cord(dark,.041,(i*.654,1.4,16.58),(i*.239,1.719,16.411),(i*.409,1.586,15.991))
            if bot:
                lock(trim,bezier((i*.618,.431,16.371),(i*1.029,.141,17.15),(i*1.36,-.587,18.872),n=32),np.linspace(.289,.009,32),28)
                orb(dark,i*.532,1.268,16.27,.268,.307,.449,22*i,n=40)
                for j in range(3):cord(dark,.024,*bezier((i*(.081+j*.038),1.723,17.033),(i*.614,1.398,17.655+j*.09),(i*.76,.414,17.688+j*.062)))
        joint='body'
        if not doom:
            for j in range(6):
                z=10.216+j*.535
                a=1.33+.078*j
                pattern(trim if titan or j%2 else '*68778a',[(z+.845,i*(a-.144),i*a),(z+.485,i*.72,i*a),(z+.265,i*.067,i*(a-.22)),(z-.135,i*.079,i*.493)],.141)
                path2(dark,.062,mirror(i,[(.065,z-.117),(.56,z+.008),(a,z+.613)]),.186)
            for j in range(3):
                z=13.241+j*.41
                path2(trim,.165,mirror(i,[(.18,z),(.676,z+.514),(1.665,z+.793),(1.993,z+.927)]),.21)
            for j in range(3):
                disk('+ff2711' if bot else '*774633',0,1.864,13.091+j*.512,.135+j*.045,.185)
        else:
            for j in range(5):
                for k in range(3):
                    x=i*(.134+.269*k)
                    z=11.122+.492*j
                    y=front(x,z)+.096
                    box('16362b',x,y,z,.258,.125,.461)
                    box('*2f5143',x,y+.081,z,.177,.047,.331)
            path2('19684e',.113,mirror(i,[(.725,10.25),(.91,12.291),(1.058,14.163),(1.684,14.76)]),.186)
            for r,y,m in [(.483,1.52,dark),(.413,1.606,trim),(.308,1.689,'*'+iron),(.21,1.76,trim)]:disk(m,1.481*i,y,14.324,r,.14)
            for j in range(10):
                a=(j+.5)/10
                ring('*'+steel,i*1.424*a,1.938-.194*a,13.697+.611*a*a,.086,.019,90 if j%2 else 33)
        joint='armL' if i>0 else 'armR'
        sh,b,w,h=arms[i]
        orb(trim,*sh,.961,.947,.918,n=64)
        for j in range(3):
            t=.12+j*.092
            rod(dark if j==1 else trim,sh+(b-sh)*t,sh+(b-sh)*(t+.081),.957-j*.071,.901-j*.067,n=52)
        if not doom:
            x,y,z=sh
            plate(trim,y+.814,.214,[(x+i*a,z+bz)for a,bz in [(-1.113,.326),(-.67,.86),(1.573,1.305),(.904,.475),(.356,-.977),(.118,.074)]])
            cord(dark,.064,(x-i*.66,y+1.074,z+.686),(x+i*1.157,y+1.074,z+1.063),(x+i*.54,y+1.074,z+.415))
        orb(dark,*b,.591,.604,.616,n=42)
        rod(trim,b+.17*(w-b),w,.692,.433,n=56)
        if titan:
            rod(dark,sh+.711*(b-sh),sh+.838*(b-sh),.69,.637,n=48)
            rod(trim,sh+.743*(b-sh),sh+.804*(b-sh),.713,.685,n=48)
            joint='body'
            for j in range(6):
                x=i*(.084+.156*j)
                box(ink,x,1.664,8.941,.151,.172,2.538-.094*j)
                box(trim,x,1.789,7.76+.047*j,.157,.087,.206)
            joint='armL' if i>0 else 'armR'
        for j in range(9):
            t=.225+j*.082
            rod(dark,b+(w-b)*t,b+(w-b)*(t+.019),.719-.246*t,n=42)
        if bot:
            orb('+ff3023',*(b+vec(0,.559,0)),.171,.106,.167)
            lock(trim,bezier(w,b+vec(i*1.395,0,.252),b+vec(i*.75,0,1.56),n=32),np.linspace(.349,.003,32),32)
            for j in range(4):
                o=h+vec((j-1.5)*.233,.189,-.174)
                lock(trim,bezier(o,o+vec(i*.31,.02,-1.553),o+vec(-i*.451,.481,-.979)),np.linspace(.138,.012,12),16)
        if doom:
            for j in range(12):
                t=j*pi/6
                p=h+vec(.539*sin(t),.42,.571*cos(t))
                lock('+49ef75' if j%3 else '+c6ff66',bezier(p,p+vec(.487*cos(t),.4,.426),p+vec(.495*sin(t),.444,.891+.322*cos(4*t))),np.linspace(.096,.008,12))
        if titan and i<0:
            axis=unit(vec(-.575,.184,.804))
            across=unit(vec(.804,0,.575))
            rod(dark,h-axis*1.87,h+axis*1.87,.156,n=42)
            for k in sides:
                grip=h+axis*k*1.124
                rod(trim,grip-across*.812,grip+across*.812,.128)
                for j in range(6):
                    p=h+k*axis*(.421+j*.096)
                    rod(trim,p,p+axis*.043,.184)
                for j in sides:
                    grid=[]
                    for d,r in [(1.132,.371),(1.549,.535),(5.677,.659),(6.679,.719),(7.551,.014)]:
                        p=h+axis*d*k
                        grid.append([p+across*r*t*j+vec(0,.184*(1-t),0)for t in [0,.77,1]])
                    fabric('*6c6056' if j<0 else '*bda381',grid,.093)
                    cord(trim,.037,*[row[1]+vec(0,.083,0)for row in grid])
        joint='legL' if i>0 else 'legR'
        if not doom:
            for j in range(4):
                rows=[]
                for z in np.linspace(5.51+j*.31,7.98+j*.32,17):
                    q=figure[(i*figure[:,0]>.038)&(abs(figure[:,2]-z)<.241)&(abs(figure[:,0])<2.59)]
                    a,b=q.min(0),q.max(0)
                    x,y,_=(a+b)/2
                    r,d,_=(b-a)/2+.139
                    rows.append([(x+i*r*sin(t),y+d*cos(t),z-.364*cos(t))for t in np.linspace(-.922+.38*j,-.569+.38*j,10)])
                fabric(trim if (j>1 or bot) else dark,rows,.054)
                cord(dark,.029,*[row[-1]for row in rows])
        q=figure[(i*figure[:,0]>0)&(abs(figure[:,2]-5)<.24)]
        x=(q[:,0].min()+q[:,0].max())/2
        y=q[:,1].max()
        orb(dark,x,y,5,.613,.335,.812,n=44)
        plate(trim,y+.286,.119,[(x+i*u,5+v)for u,v in [(-.5,.513),(0,.281),(.56,.581),(.411,-.276),(0,-.714),(-.397,-.235)]])
        for j in range(5):
            z=1.283+j*.53
            v=figure[(figure[:,0]*i>0)&(abs(figure[:,2]-z)<.263)]
            lo,hi=v.min(0),v.max(0)
            x,y,_=(lo+hi)/2
            a,d,_=(hi-lo)/2+.164
            shell(trim,[(z-.192,a,d,x,y),(z+.167,a+.059,d+.05,x,y),(z+.241,a,d,x,y)],n=56)
            cord(dark,.046,(x-a*.84,y+d*.66,z+.21),(x,y+d+.109,z-.14),(x+a*.84,y+d*.66,z+.21))
    if doom:
        joint='body'
        coat(green,7.032)
        cape('082f24')
        for j in range(4):cord(green,.19,*bezier((-2.343,.719,14.537+j*.139),(-.682,2.7,13.889+j*.191),(1.084,1.693,15.379+j*.11),(2.292,.543,14.669+j*.09),n=42))


def generate(u):
    global hero,main,pants,boot,face,hc,lines,female,brute,masked,armor,accent,joint,assets
    hero=u['model'];main,pants,boot,face,hc=palette[hero];accent=u['light']
    female=hero in trio or hero in ['black-widow','scarlet-witch','gamora','wasp'];brute=hero in ['hulk','venom'];armor=hero in ['war-machine','iron-man']
    masked=armor or hero in ['ultron','doctor-doom','wasp','ant-man','deadpool','venom','black-panther','spider-man']
    lines=['figure = load("figure.obj") | subsurf(1) | smooth(angle=80) | mat("Suit",color=(1,1,1),roughness=.49)']
    assets={}
    joint='body'
    if hero=='rocket':
        lines=[]
        rocket()
    else:
        anatomy()
        if hero=='groot':tree_body()
        else:
            faceparts()
            costume()
            if hero in bosses:boss_armor()
            elif hero in trio:trio[hero]()
            elif hero in ['gamora','wasp','daredevil','quicksilver','wolverine','drax']:special_gear()
            else:gear()
    with tempfile.TemporaryDirectory() as td:
        if hero!='rocket':
            with Path(td,'figure.obj').open('w') as f:
                if hero in trio or hero in bosses or hero in ['gamora','wasp','daredevil','quicksilver','wolverine','drax','groot']:write_body(f)
                else:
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
    results=[generate(u) for u in db['units']+db['bosses'] if len(sys.argv)==1 or u['model'] in sys.argv]
    sys.exit(int(not all(results)))
