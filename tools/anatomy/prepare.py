"""Create the compact CC0 vertex and joint cache used by heroes.py."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from urllib.request import urlopen
import numpy as np
import sys
src=Path(sys.argv[1])
src.mkdir(exist_ok=True,parents=True)
assets=['caucasian-male-young','caucasian-male-old','caucasian-female-young','asian-male-young','african-male-young','universal-male-young-maxmuscle-averageweight','universal-female-young-maxmuscle-averageweight']
def source(file):
    p=src/file
    if not p.exists():
        folder='3dobjs/' if file.endswith('.obj') else 'targets/macrodetails/'
        p.write_bytes(urlopen('https://raw.githubusercontent.com/makehumancommunity/makehuman/master/makehuman/data/'+folder+file).read())
    assert 'released as CC0' in p.read_text()[:400]
    return p
def shape(name):
    d=np.loadtxt(source(name+'.target'))
    v=np.zeros_like(base)
    v[d[:,0].astype(int)]=d[:,1:]
    return v
lines=source('base.obj').read_text().splitlines()
base=np.array([l.split()[1:4] for l in lines if l.startswith('v ')],np.float32)
faces=[];joints={};group=''
for l in lines:
    if l.startswith('g '):group=l[2:].strip()
    if l.startswith('f '):
        f=[int(x.split('/')[0])-1 for x in l.split()[1:]]
        if group=='body':faces.append(f)
        if group.startswith('joint-'):joints[group[6:]]=list(set(joints.get(group[6:],[])+f))
names=['l-shoulder','l-elbow','l-hand','l-eye','l-upperlid','l-lowerlid','jaw','l-knee','l-ankle']
def strip(v):return np.vstack([v[:np.max(faces)+1],*[v[joints[n]].mean(0) for n in names]])
with ThreadPoolExecutor(5) as pool:targets=[strip(v) for v in pool.map(shape,assets)]
np.savez_compressed(Path(__file__).with_name('morphs.npz'),base=strip(base),faces=np.array(faces,np.uint16),targets=targets)
