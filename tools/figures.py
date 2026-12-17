"""Build the Sculta crystal crab used for neutral opponents."""
import heroes as h
from heroes import vec, rod, orb, lock, shell, bezier, np, ink, steel, black, silver, sides, Path, tempfile, subprocess

def crystal_crab():
    h.lines=[]
    h.assets={}
    h.joint='body'
    u=h.db['creep']
    ruby='*'+u['art'][2]
    magenta='+'+u['light']
    shell('*311934',[(2.13,1.92,1.67),(2.5,2.86,2.25),(3.28,3.63,2.66),(4.11,3.244,2.507),(4.9,2.27,1.89)],48)
    for j in range(6):
        orb('*66315b',0,1.971-j*.533,3.021,2.62,.58,.962)
    for j in range(9):
        t=j*.756
        p=vec(1.872*np.sin(t),1.467*np.cos(t),4.377)
        q=p*vec(1.48,1.454,1)+vec(0,0,1.362+.636*np.cos(j*4))
        rod('*cd4786',p,q,.672,.31,6)
        rod(magenta,q,q+vec(0,0,.537),.315,.003,6)
    rod(ruby,(0,0,4.562),(0,0,7.63),1.2,.62,7)
    rod(magenta,(0,0,7.629),(0,0,8.671),.62,.002,7)
    for i in sides:
        orb(ruby,i*1.68,.15,4.39,2.201,2.415,.956,17*i,40)
        for j in range(3):
            a=vec(i*(.822+j*.564),2.51-j*.216,3.631+.201*j)
            orb(ink,*a,.49,.42,.482)
            orb(magenta,*(a+vec(0,.28,0)),.29,.271,.304)
        for j in range(4):
            a=vec(i*2.41,1.761-1.21*j,3.064)
            b=vec(i*(5.342+.79*np.sin(j)),2.561-j*2.176,3.414-.041*j)
            c=vec(i*(7.798-.244*j),2.886-j*2.668,.04)
            rod('*'+steel,a,b,.472,.352,12)
            orb('*'+ink,*b,.532,.551,.554)
            lock(ruby,bezier(b,b+vec(i*1.747,0,-1.21),c),np.linspace(.456,.025,12),12)
            for t in [.401,.552,.703]:
                rod('*'+ink,a+(b-a)*t,a+(b-a)*(t+.09),.476,.462,12)
        a=vec(i*2.44,.256,3.41);b=vec(i*5.195,2.616,3.256)
        rod('*'+ink,a,b,.761,.637)
        orb(ruby,*b,1.157,1.377,1.167,-i*13,40)
        for k in sides:
            p=bezier(b,b+vec(i*k*1.837,1.517,.284),b+vec(i*k*1.61,2.627,1.633),b+vec(i*k*.276,2.651,2.816))
            lock('*b54285',p,np.linspace(.768,.046,len(p)),18)
            for t in [5,7,9]:
                rod('*'+silver,p[t],p[t]+vec(-i*k*.592,0,.321),.195,.005,7)
    with tempfile.TemporaryDirectory() as td:
        for k,v in h.assets.items():Path(td,k).write_text(v)
        Path(td,'scene.sculta').write_text('\n'.join(h.lines))
        subprocess.run(['node','tools/sculta.mjs',td,'models/'+u['model']+'.glb'],check=True)
if __name__=='__main__':crystal_crab()
