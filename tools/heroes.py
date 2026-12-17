"""Generate the miniature collection with sculta-3d@0.4.7.
Run python tools/heroes.py [hero-slug ...] from the project root.
Pass SCULTA_SOURCE=path to keep the individual Sculta-Pipe scenes.
"""
from math import pi, sin, cos, atan2, degrees, hypot, copysign
from pathlib import Path
import subprocess, json, os, sys

db=json.loads(Path('game-db.js').read_text().split('=',1)[1].strip().rstrip(';'))
ink='101220'; black='080911'; suit='242b3d'; iron='49546b'; steel='a2b5c8'; white='f3f7ff'
gold='edaa37'; red='be1731'; wine='72152b'; blue='1b477c'; brown='64372a'; teal='147158'
skin='ecab7a'; hair='251a24'; cyan='8afaff'; fire='ffac28'; silver='d9e6ec'
sides=(-1,1)
def fmt(x):
    if isinstance(x,list):return '['+','.join(map(fmt,x))+']'
    if isinstance(x,tuple):return '('+','.join(map(fmt,x))+')'
    return str(round(float(x),5))
def add(prim,m,pos=None,rot=None,scale=None,soft=False):
    mode=m[0] if m[0] in '*+' else ''
    c=m.lstrip('*+')
    rgb=fmt(tuple(int(c[i:i+2],16)/255 for i in (0,2,4)))
    shader='m'+c+str(mode=='*')+str(mode=='+')
    st=joint+'_'+str(len(lines))+' = '+prim
    for op,v in [('scale',scale),('rot',rot),('move',pos)]:
        if v:st+=' | '+op+fmt(v)
    if soft:st+=' | smooth(angle=66)'
    st+=' | mat("'+shader+'",color='+rgb
    if mode=='*':st+=',metallic=.69,roughness=.27'
    elif mode=='+':st+=',emissive='+rgb+',emissive_strength=1.8'
    else:st+=',roughness=.47'
    lines.append(st+')')
def orb(m,x,y,z,a,b,c,angle=0,n=18):
    add(f'sphere(1,segs={n},rings={max(7,n//2)})',m,(x,y,z),(0,angle,0) if angle else None,(a,b,c),True)
def box(m,x,y,z,w,d,h,angle=0,bevel=.025):
    bevel=min(bevel,w*.23,d*.23,h*.23)
    add('box'+fmt((w,d,h))+(f' | bevel(all,{bevel:.5f},segs=2)' if bevel else ''),m,(x,y,z),(0,angle,0))
def rod(m,p,q,r,end=None,n=14):
    a,b,c=[v-u for u,v in zip(p,q)]
    length=hypot(a,b,c)
    add(f'cone({r:.5f},{r if end is None else end:.5f},{length:.5f},segs={n})',m,tuple((v+u)/2 for u,v in zip(p,q)),(0,degrees(atan2(hypot(a,b),c)),degrees(atan2(b,a))),soft=True)
def cord(m,r,*pts):
    if len(pts)==2:rod(m,*pts,r)
    else:add('tube('+fmt(list(pts))+',r='+str(r)+')',m,soft=True)
def ring(m,x,y,z,r,t,rx=90,ry=0):
    add(f'torus({r},{t},segs=36,rings=8)',m,(x,y,z),(rx,ry,0),soft=True)
def plate(m,y,d,points):
    add('extrude2d('+fmt(points)+',0,'+str(d)+')',m,(0,y,0),(90,0,0))
def fabric(m,grid,t=.028):
    add('sheet('+fmt(grid)+',t='+str(t)+')',m,soft=True)
def shell(m,levels,n=28,e=.84):
    def sp(x):return copysign(abs(x)**e,x)
    rings=[]
    for z,w,d,*center in levels:
        x,y=center or (0,0)
        rings.append((z,[(x+w*sp(cos(i*2*pi/n)),y+d*sp(sin(i*2*pi/n))) for i in range(n)]))
    add('loft('+fmt(rings)+f',segs={n})',m,soft=True)
def disk(m,x,y,z,r,depth=.06):
    add(f'cyl({r},{depth},segs=40,axis=y)',m,(x,y,z),soft=True)
def star(m,x,y,z,r):
    pts=[(x+sin(i*pi/5)*r*(.445 if i%2 else 1),z+cos(i*pi/5)*r*(.445 if i%2 else 1)) for i in range(10)]
    plate(m,y,.025,pts)
def faceplate(m,points,side=1,depth=.022,y=-.74):
    plate(m,y,depth,[(x*side,z) for x,z in points])
def sigil(x,y,z,r):
    for i in (1,.86,.62,.35):ring('+'+fire,x,y,z,r*i,.014)
    for i in range(8):
        a=i*pi/4
        cord('+'+fire,.009,(x+cos(a)*r*.86,y,z+sin(a)*r*.86),(x+cos(a+pi/2)*r*.86,y,z+sin(a+pi/2)*r*.86))
        orb('+'+fire,x+cos(a)*r,y,z+sin(a)*r,.025,.02,.025,n=8)
def cloak(m):
    global joint
    joint='cape'
    grid=[]
    for j in range(13):
        v=j/12
        row=[]
        for k in range(33):
            u=k/16-1
            row.append((u*(.95+.51*v)+.21*v*v,.31+.63*v+.12*sin(u*14+v*3)*(.2+v)-.29*u*u,2.85-2.64*v+.19*v*u*u+.09*cos(u*10)*v**4))
        grid.append(row)
    fabric(m,grid,.055)
    for i in [0,32]:cord(wine if m==red else '*'+gold,.024,*[row[i] for row in grid])
    joint='body'
def human_face():
    global joint
    joint='head'
    c=face
    shell(c,[(2.91,.26,.33,0,-.09),(2.97,.48,.49,0,-.075),(3.14,.666,.61,0,-.05),(3.41,.8,.70),(3.68,.84,.718),(3.99,.81,.702),(4.23,.71,.625),(4.39,.49,.46),(4.48,.21,.23)],36)
    for i in sides:
        if not masked:
            orb(c,i*.79,0,3.4,.109,.128,.185)
            if hero=='vision':orb('*'+teal,.82*i,0,3.4,.1,.14,.17)
        if hero in ['iron-man','war-machine','ant-man','black-panther','spider-man','deadpool','venom']:continue
        if hero=='captain-america':
            orb(blue,.36*i,-.615,3.64,.455,.15,.31,8*i)
            orb(c,.347*i,-.72,3.595,.237,.064,.163,10*i)
        y=-.766 if masked else -.694
        orb(black,i*.347,y,3.557,.175,.069,.209,9*i,24)
        orb('654039' if hero not in ('thor','vision','scarlet-witch','hulk') else accent,i*.345,y-.047,3.535,.129,.035,.153,10*i)
        orb(black,i*.335,y-.069,3.563,.101,.022,.132,9*i)
        orb('+'+white,i*.339-.041,y-.09,3.63,.034,.013,.038,n=12)
        orb(hair if hero!='hulk' else '12331f',i*.365,y-.04,3.793,.24,.045,.052,-i*(22 if big else 14))
        if female:cord(black,.021,(i*.5,-.72,3.64),(i*.595,-.692,3.73))
    if masked:return
    orb(c,0,-.705,3.365,.069,.058,.052)
    if hero in ['thor','star-lord','doctor-strange','falcon']:
        beard={'thor':'875033','star-lord':'814b28','falcon':'251820','doctor-strange':'281d23'}[hero]
        for i in sides:
            orb(beard,.101*i,-.699,3.239,.128,.036,.043,i*16)
            cord(beard,.043,(i*.203,-.67,3.22),(i*.187,-.667,3.092),(i*.07,-.62,3.019))
            if hero=='thor':
                for j in range(10):
                    u=j/10
                    orb(beard,i*(.11+u*.51),-.61+.175*u**2,3.003+u*.199,.139,.116,.179+.102*u,23*i)
        orb(beard,0,-.605,3.01,.193,.102,.106)
    if hero=='hulk':
        box('384525',0,-.658,3.177,.53,.09,.142,bevel=.04)
        box('fff2d2',0,-.705,3.17,.46,.04,.081,bevel=.03)
    else:
        cord('9d2939' if female else '50282b',.023 if female else .015,(-.137,-.694,3.158),(0,-.698,3.177),(.137,-.694,3.158))
    if hero=='vision':
        for i in sides:
            cord('*'+gold,.036,(.05*i,-.735,3.98),(.324*i,-.69,4.263),(.684*i,-.43,4.15),(.824*i,-.245,3.76))
            cord('*'+teal,.052,(.07*i,-.673,4.038),(.11*i,-.61,4.305),(.23*i,-.337,4.43))
            cord('*'+suit,.02,(.67*i,-.492,3.64),(.553*i,-.61,3.405),(.538*i,-.543,3.16))
        orb('+'+'ffe668',0,-.745,3.985,.083,.059,.116)
        return
    if hero=='loki':
        for i in sides:orb(ink,i*.749,.12,3.15,.248,.478,.673,-i*11)
        return
    hc={'black-widow':'8f291c','scarlet-witch':'762915','star-lord':'a8662b','hawkeye':'68412d','thor':'805132','bucky':'32212a','hulk':'122621'}.get(hero,hair)
    long=hero in ['scarlet-witch','bucky','black-widow']
    short=hero in ['falcon','wong']
    orb(hc,0,.096,4.149 if short else 4.077,.85 if short else .92,.78 if short else .832,.397 if short else .577,n=30)
    for i in sides:
        orb(hc,i*.755,.043,3.97,.125 if short else .18,.45,.316 if short else .448)
        if hero=='doctor-strange':orb('cfd0d3',i*.793,-.39,3.928,.122,.166,.271,i*19)
        if long:
            for j in range(5):
                orb(hc,i*(.8+.053*j),.066+j*.082,3.54-.17*j,.206,.58,.784,i*(12 if j%2 else -8))
                if hero=='scarlet-witch':
                    orb('963c1f',i*(.78+.071*j),-.196+j*.081,3.47-.17*j,.163,.394,.538,i*(24 if j%2 else -18))
    if hero=='thor':
        for i in range(-4,5):
            orb(hc,.181*i,-.391+.01*i*i,4.324-.021*i*i,.172,.396,.288+.042*(i%2),-23+i*4)
            rod(hc,(i*.155,-.474,4.457-i*i*.014),(i*.201-.087,-.45,4.697-.015*i*i+.079*(i%2)),.147,0,9)
    elif not short:
        for j in range(-4,5):
            a=j/4
            color=hc if j%3 else ''.join(f'{int(v,16)+13:02x}' for v in [hc[:2],hc[2:4],hc[4:]])
            if long:
                orb(color,a*.69,-.488+.173*abs(a),4.359-.22*abs(a),.228,.278,.46,-(1 if a>0 else -1)*49)
            else:
                orb(color,a*.717,-.393+.21*a*a,4.369-.237*a*a,.203,.426,.345 if hero!='hulk' else .278,30+12*a)
    if hero=='black-widow':
        for j in range(10):orb(hc,.714+.049*(j%2),-.476-.01*j,3.49-.123*j,.122-.004*j,.122,.154,25*(-1)**j)
    if hero=='falcon':
        for i in sides:
            orb('*'+ink,i*.366,-.688,3.61,.433,.171,.293,14*i)
            orb('*'+red,i*.366,-.744,3.61,.377,.142,.232,14*i)
            orb('+'+'ff6666',i*.404,-.873,3.674,.228,.021,.027,11*i)
        box(iron,0,-.784,3.63,.21,.089,.085)
def helmets():
    global joint
    joint='head'
    if hero in ('war-machine','iron-man'):
        rim='*'+(gold if hero=='iron-man' else steel)
        faceplate(rim,[(-.51,4.285),(-.26,4.33),(-.14,4.084),(.14,4.084),(.26,4.33),(.51,4.285),(.664,3.952),(.595,3.42),(.36,3.218),(.274,3.04),(-.274,3.04),(-.36,3.218),(-.595,3.42),(-.664,3.952)],y=-.687,depth=.078)
        for i in sides:
            orb(rim,.794*i,0,3.62,.089,.248,.266)
            faceplate(ink,[(.042,3.719),(.638,3.861),(.493,3.558),(.14,3.55)],i,.047,-.758)
            faceplate('+'+accent,[(.098,3.688),(.565,3.79),(.46,3.61),(.167,3.603)],i,.022,-.807)
            cord(rim,.04,(.53*i,-.69,4.23),(.746*i,-.451,4.039),(.8*i,-.36,3.74))
            cord(ink,.02,(.32*i,-.769,3.19),(.46*i,-.769,3.39),(.583*i,-.764,3.42))
            cord(rim,.065,(.328*i,-.653,3.17),(.625*i,-.538,3.295),(.776*i,-.37,3.48))
        cord(ink,.029,(-.308,-.779,3.179),(-.23,-.779,3.227),(.23,-.779,3.227),(.308,-.779,3.179))
    elif hero=='ant-man':
        for i in sides:
            orb('*'+ink,i*.349,-.67,3.636,.356,.142,.211,-17*i)
            orb('*'+red,i*.349,-.721,3.636,.302,.121,.154,-17*i)
            cord('*'+steel,.069,(i*.11,-.757,3.27),(i*.653,-.609,3.416),(i*.822,0,3.786),(i*.96,.155,4.26))
            disk('*'+ink,.406*i,-.696,3.29,.133)
            disk('*'+steel,.406*i,-.738,3.29,.097)
            orb('*'+ink,.815*i,0,3.677,.119,.256,.328)
        cord(red,.074,(0,-.757,3.843),(0,-.697,4.16),(0,-.403,4.411),(0,.05,4.46),(0,.5,4.324))
        for r,y,m in [(.225,-.742,iron),(.18,-.809,steel),(.119,-.869,ink),(.079,-.916,steel)]:disk('*'+m,0,y,3.207,r,.103)
    elif hero in ('deadpool','spider-man','black-panther','venom'):
        if hero=='spider-man':
            for z,w,d in [(3.287,.744,.66),(3.885,.822,.708),(4.146,.753,.664)]:
                cord(ink,.012,*[(w*cos(j*pi/16),-d*sin(j*pi/16)-.029,z-.081*abs(cos(j*pi/8))) for j in range(17)])
            cord(ink,.013,(0,-.601,3.028),(0,-.721,3.4),(0,-.737,3.73),(0,-.709,4.02),(0,-.653,4.215),(0,-.428,4.412),(0,.01,4.49))
        for i in sides:
            if hero=='deadpool':
                orb(black,i*.372,-.63,3.63,.316,.149,.56,i*11)
                orb(white,i*.343,-.777,3.605,.185,.05,.107,-i*18)
            elif hero=='spider-man':
                for j in [-1,1]:
                    cord(ink,.013,(.039*i,-.725,3.61),(.317*i,-.687,3.61+j*.31),(.562*i,-.478,3.61+j*.556),(.626*i,-.16,3.61+j*.676))
                for r,m,y in [(1.21,ink,-.681),(.966,white,-.747)]:
                    faceplate(m,[(.346+(x-.346)*r,3.6+(z-3.6)*r) for x,z in [(.101,3.49),(.648,3.927),(.594,3.545),(.506,3.405),(.381,3.333),(.246,3.338)]],i,.069,y)
            elif hero=='black-panther':
                rod('*'+suit,(.593*i,0,4.175),(.81*i,-.023,4.735),.25,0,7)
                cord('*'+steel,.021,(.119*i,-.74,3.787),(.653*i,-.513,4.156),(.796*i,-.17,4.461))
                cord('*'+iron,.036,(.104*i,-.709,3.36),(.563*i,-.576,3.442),(.77*i,-.365,3.68))
                orb('+'+white,i*.347,-.693,3.605,.255,.092,.066,-i*21)
                cord('*'+steel,.017,(.105*i,-.733,3.087),(.32*i,-.713,3.343),(.488*i,-.634,3.406))
            else:
                faceplate(white,[(.057,3.686),(.289,3.874),(.212,3.945),(.52,4.097),(.688,4.233),(.61,3.916),(.688,3.971),(.519,3.699),(.242,3.568)],i,.061,-.698)
        if hero=='venom':
            orb('4c1026',0,-.591,3.248,.697,.232,.336)
            orb(black,0,-.652,3.248,.669,.193,.289)
            for j in range(-7,8):
                x=j*.079
                for i in sides:
                    a=(x,-.822+.18*x*x,3.25+i*(.209-.255*x*x)+.25*x*x)
                    rod('fff3c7',a,(x*.95,a[1]-.046,a[2]-i*(.133+.034*(j%2))),.041,0,9)
            cord('e0254f',.091,(0,-.827,3.152),(.092,-1.018,3.206),(.39,-1.076,3.102),(.67,-1.045,2.907),(.901,-1,2.977))
            rod('e0254f',(.88,-1,2.967),(1.052,-.957,3.206),.093,0)
    elif hero=='captain-america':
        orb(blue,0,.009,3.991,.879,.799,.594,n=30)
        for i in sides:
            orb(blue,i*.723,-.285,3.536,.113,.372,.363,14*i)
            cord(white,.044,(.167*i,-.794,3.921),(0,-.771,4.249))
        box(white,0,-.785,4.032,.216,.047,.06)
    elif hero=='loki':
        orb('*'+'af752b',0,.039,4.11,.899,.784,.569,n=32)
        for i in sides:
            pts=[(.425*i,-.652,4.075),(.674*i,-.615,4.38),(.876*i,-.693,4.808),(.845*i,-.93,5.163),(.667*i,-1.145,5.298),(.512*i,-1.235,5.16)]
            for j in range(len(pts)-1):rod('*'+gold,pts[j],pts[j+1],.181-.032*j,.153-.032*j if j<4 else 0)
            cord('*'+gold,.061,(0,-.773,3.879),(.281*i,-.76,4.009),(.723*i,-.513,4.064),(.814*i,-.364,3.187))
    elif hero=='scarlet-witch':
        for i in sides:
            faceplate('*'+wine,[(0,3.82),(.42,4.078),(.761,4.089),(.91,4.739),(.56,4.423),(.25,4.329),(0,4.138)],i,.069,-.744)
            for j in range(2):cord('*'+red,.033,(.023*i,-.829,3.91+j*.138),(.32*i,-.831,4.153+j*.105),(.669*i,-.824,4.229+j*.082),(.831*i,-.811,4.554))
def trunk():
    global joint
    joint='body'
    w=1.31 if big else (.855 if female else (1.12 if tank else 1))
    if hero in ['vision','doctor-strange','thor','loki','scarlet-witch']:
        cloak({'vision':'d5a544','loki':teal,'scarlet-witch':wine}.get(hero,red))
    if hero in ['wong','doctor-strange','star-lord','loki','scarlet-witch']:
        for i in sides:
            fabric(main,[[((.08+k*.11+.14*j)*i,-.373+.029*k*k+.02*j,1.72-.48*j+.055*k) for k in range(6)] for j in range(3)],.065)
    shell(main,[(1.21,.442*w,.297),(1.5,.536*w,.364),(1.741,.526*w,.354),(2.04,.602*w,.401),(2.48,.774*w,.469),(2.703,.757*w,.419),(2.854,.407*w,.313),(3.059,.281,.262)])
    if hero not in ['venom','hulk','black-panther','vision','shang-chi']:
        belt=gold if hero=='black-widow' else steel if hero=='ant-man' else brown if hero in ['deadpool','doctor-strange','wong','captain-america'] else ink
        shell(belt,[(1.421,w*.552,.392),(1.637,w*.554,.393)],24)
        box('*'+steel,0,-.41,1.53,.3,.08,.17)
        if hero in ['deadpool','ant-man','black-widow']:
            disk(red,0,-.47,1.534,.112)
            disk(black,0,-.514,1.534,.081)
            box(red,0,-.55,1.534,.027,.019,.16)
        if hero in ['bucky','black-widow','deadpool','captain-america','falcon','hawkeye']:
            for i in sides:
                for j in range(2):box(belt,(.29+j*.205)*i,-.374+j*.076,1.555,.192,.173,.253)
    if hero=='hulk':
        for i in sides:
            orb(main,i*.47,-.317,2.51,.556,.273,.366,-i*8)
            for j in range(3):orb(main,.202*i,-.356,2.139-j*.218,.238,.158,.158,10*i)
        shell(pants,[(1.185,.59,.4),(1.452,.692,.42),(1.647,.694,.427)])
        shell(brown,[(1.53,.707,.436),(1.636,.706,.435)])
        box('*'+gold,0,-.438,1.571,.242,.076,.11)
    if hero in ['venom','spider-man']:
        for a in [1,-1]:
            r=1 if hero=='venom' else .46
            color=ink if hero=='spider-man' and a==1 else white
            orb(color,0,-a*.46,2.323,.136*r,.056,.359*r)
            for i in sides:
                for j in range(4):
                    z=2.36+r*(.153-j*.115)
                    cord(color,.049*r,(i*.09*r,-a*.49,z),(i*.459*r,-a*(.488-j*.024),z+.233*r),(i*.78*r,-a*.382,z+r*(.083-j*.083)))
        if hero=='venom':
            for i in sides:
                for j in range(2):
                    pts=[(.714*i,.31,2.202),(1.286*i,.384,2.481),(i*(1.432+.199*j),.173,3.231-j*.536),(1.216*i,.281,3.671-j*.571),(1.37*i,.29,3.941-j*.541)]
                    cord('*'+ink,.063,*pts)
                    rod('*'+ink,pts[-1],(i*1.621,.315,pts[-1][2]-.072),.063,0)
        else:
            for i in sides:orb(ink,.525*i,-.167,1.944,.145,.184,.524,13*i)
            for j in range(-2,3):cord(wine,.012,(j*.172,-.442,2.701),(j*.148,-.481,2.44),(j*.116,-.388,1.748))
    if hero in ('war-machine','iron-man'):
        for i in sides:
            orb(main,.359*i,-.307,2.493,.479,.222,.334,-i*13)
            cord('*'+steel,.045,(i*.214,-.518,2.375),(i*.532,-.476,2.257),(i*.753,-.35,2.316))
            cord('*'+steel,.046,(i*.282,-.432,1.706),(i*.55,-.324,2.117),(i*.754,-.267,2.277))
        for j in range(3):orb(main,0,-.372-j*.025,1.738+j*.178,.364+j*.035,.085,.136)
        for j,(r,m) in enumerate([(.242,ink),(.206,'*'+silver),(.161,'+'+accent)]):
            plate(m,-.511-j*.043,.05,[(-r,2.55+r*.48),(r,2.55+r*.48),(.313*r,2.55-r*.971),(-.313*r,2.55-r*.971)])
        if hero=='war-machine':
            for i in sides:
                box(main,i*1.191,.092,3.03,.592,.736,.434,bevel=.083)
                for k in sides:
                    for l in sides:disk(ink,1.191*i+k*.119,-.302,3.03+l*.092,.078);disk('+'+red,1.191*i+k*.119,-.339,3.03+l*.092,.045)
            rod(ink,(.537,.67,2.659),(1.178,.282,4.009),.188)
            rod('*'+iron,(1.066,.346,3.774),(1.255,.243,4.14),.208)
    if hero in ('thor','loki','vision','black-panther','shang-chi','ant-man','falcon'):
        trim={'loki':gold,'vision':gold,'black-panther':steel,'shang-chi':ink,'ant-man':red,'falcon':silver}.get(hero,iron)
        for i in sides:
            for j in range(2):
                cord('*'+trim,.048,(0,-.489,2.463-j*.16),(.462*i,-.46,2.652-j*.16),(.672*i,-.311,2.694-j*.159))
            if hero=='thor':
                for j in range(3):
                    x=i*(.532-j*.094);z=2.596-j*.415
                    disk('*'+steel,x,-.435+j*.031,z,.153-j*.014)
                    orb('*'+iron,x,-.485+j*.031,z,.129-j*.015,.059,.124-j*.013)
            if hero=='loki':
                cord(teal,.082,(i*.55,-.333,2.715),(i*.494,-.41,2.227),(.313*i,-.427,1.63))
                for j in range(3):cord('*'+gold,.041,(i*.11,-.41,1.81+j*.174),(i*.56,-.35,1.994+j*.174))
            if hero=='black-panther':
                for j in range(4):
                    x=i*(.067+j*.16)
                    rod('*'+silver,(x,-.515+.016*j,2.6+j*.057),(x*1.22,-.541+.015*j,2.368+j*.046),.059,0,6)
            if hero=='vision':orb('*'+wine,i*.33,-.419,2.371,.075,.048,.426,29*i)
        if hero=='vision':orb('*'+gold,0,-.509,2.452,.134,.054,.213)
    if hero in ['doctor-strange','wong','shang-chi','star-lord','scarlet-witch','captain-america','bucky','deadpool','hawkeye','black-widow']:
        if hero=='captain-america':
            shell(white,[(1.642,.571,.39),(2.113,.647,.435)])
            for j in [-1,0,1]:box(red,.302*j,-.406+.057*abs(j),1.877,.164,.085,.464)
            star('*'+white,0,-.481,2.494,.283)
        if hero=='doctor-strange':
            for i in sides:
                plate(red,.04,.132,[(i*.45,2.5),(i*1.123,3.471),(i*.594,3.311)])
                cord(red,.094,(0,-.447,2.673),(i*.55,-.32,2.831),(i*.794,.017,2.842))
            ring('*'+gold,0,-.548,2.37,.181,.04)
            disk('*'+gold,0,-.528,2.37,.147)
            orb('+'+'87ff6c',0,-.602,2.37,.072,.039,.078)
        if hero=='star-lord':plate('b3ad9e',-.456,.041,[(-.244,2.763),(.244,2.763),(.185,1.666),(-.17,1.666)])
        if hero in ['wong','shang-chi','doctor-strange']:
            cord('*'+(gold if hero=='wong' else ink),.049,(.411,-.38,2.747),(.001,-.519,2.321),(-.528,-.308,1.677))
        for i in sides:
            if i==1 and hero=='deadpool':continue
            m=gold if hero=='wong' else red if hero=='scarlet-witch' else brown if hero=='captain-america' else iron if hero=='black-widow' else ink
            cord(m,.022 if hero in ['wong','black-widow'] else .049,(i*.57,-.326,2.784),(i*.428,-.472,2.51),((-.399 if hero=='deadpool' else .288)*i,-.461,1.698))
            if hero in ['deadpool','black-widow']:
                rod(ink,(-.54*i,.331,1.192),(i*1.039,.437,3.454),.068)
                rod(iron,(i*.799,.414,3.123),(i*1.118,.436,3.596),.072)
            if hero=='hawkeye':
                for j in range(4):
                    x=.925+j*.088
                    rod(iron,(x-.633,.364,2.205),(x,.423,3.716+j*.083),.025)
                    orb('875bbd',x-.055,.423,3.636+j*.083,.051,.054,.152,24)
    if hero=='falcon':
        for i in sides:
            for j in range(5):
                x=i*(.567+.316*j)
                plate('*'+iron,.289,.131,[(x,2.521+j*.255),(x+i*.423,2.879+.244*j),(x+i*.265,1.806+j*.204),(x,1.724+.201*j)])
                cord(red,.069,(x,.127,2.35+j*.225),(x+i*.32,.127,2.589+j*.234))
                cord(steel,.06,(x,.144,1.839+j*.212),(x+i*.255,.144,1.951+j*.214))
            cord(ink,.071,(i*.566,.123,2.587),(i*1.59,.123,3.505),(i*2.286,.123,3.913))
def limbs():
    global joint
    for i in sides:
        joint='legR' if i<0 else 'legL'
        x=i*(.487 if big else .361)
        vol=1.18 if big else (.91 if female else 1)
        orb(pants,x*.925,0,1.023,.314*vol,.318,.566,i*-8)
        orb(boot,x,-.019,.496,.265*vol,.268,.433)
        orb(boot,x,-.137,.198,.293*vol,.437,.185)
        orb(ink if hero not in ['hulk','venom'] else boot,x,-.133,.088,.305*vol,.436,.076)
        if hero in ('hulk','venom'):
            for j in range(4):orb(boot,x+(j-1.5)*.135,-.467,.146,.091,.177,.104)
            if hero=='hulk':
                for j in range(4):rod(pants,(x+(j-1.5)*.143,-.215,.95),(x+(j-1.5)*.155,-.223,.654+.122*(j%2)),.113,0,6)
        else:
            orb('*'+steel if hero in ('war-machine','iron-man') else boot,x,-.24,.769,.205,.106,.174)
            rod(boot,(x,0,.472),(x,0,.562),.283,.281)
            if hero in ['bucky','black-widow','deadpool','hawkeye','star-lord','falcon']:
                box(ink,x+i*.268,-.027,1,.143,.226,.445,-i*7)
                rod(iron,(x,0,.946),(x,0,1.018),.321)
        joint='armR' if i<0 else 'armL'
        scale=1.4 if big else (.89 if female else (1.12 if tank else 1))
        sx=(.981 if big else (.675 if female else .797))*i
        x=sx+i*(.387 if big else .241)
        y=-.411
        z=1.664
        if hero in ['scarlet-witch','vision','loki','star-lord','doctor-strange','shang-chi','hawkeye','wong']:
            x+=i*.237;z+=.385 if hero!='vision' else .213
        if hero=='thor' and i==-1:x=-1.124;z=1.851
        a=(sx,0,2.514);b=(sx+.239*i,-.082,2.045);p=(x,y,z)
        upper=main
        lower=boot
        if hero in ['hulk','venom','doctor-strange','wong','star-lord','spider-man']:lower=main
        if hero in ['hawkeye','scarlet-witch']:upper=skin
        if hero=='shang-chi':
            lower=skin
            x+=i*.183
            z+=.164
            p=(x,y,z)
        if hero=='iron-man':upper='*'+gold
        if hero=='thor':upper='*'+iron
        if hero=='bucky' and i>0:upper=lower='*'+steel
        if hero=='spider-man':upper=lower=ink
        if hero=='black-widow':lower=ink
        rod(upper,a,b,.251*scale,.224*scale)
        orb(upper,*a,.292*scale,.306*scale,.31*scale)
        orb(upper,(a[0]+b[0])/2,-.065,2.283,.265*scale,.275*scale,.34*scale,-i*22)
        orb(upper,*b,.226*scale,.239*scale,.226*scale)
        rod(lower,b,p,.23*scale,.158*scale)
        if big:orb(lower,(x+b[0])/2,-.225,1.854,.311,.331,.342)
        if tank or hero in ['loki','deadpool','captain-america','falcon']:
            orb('*'+gold if hero=='loki' else '*'+iron if hero in ['deadpool','war-machine'] else main,sx,0,2.636,.339*scale,.33*scale,.241*scale)
        if hero in ['black-widow','shang-chi','bucky','thor','falcon','war-machine']:
            for j in range(5):
                v=.114+j*.143
                def at(t):return tuple(b[k]+(p[k]-b[k])*t for k in range(3))
                mat='*'+gold if hero in ['shang-chi','black-widow'] else '*'+iron if hero!='falcon' else red
                rod(mat,at(v),at(v+.089),(.275-.055*v)*scale)
            if hero=='bucky' and i>0:star(red,sx,-.324,2.55,.171)
        glove=face if hero in ['vision','star-lord','wong','doctor-strange','hulk','shang-chi','loki','thor'] else red if hero=='spider-man' else lower
        size=scale*(1.18 if big else 1)
        orb(glove,x,y,z,.207*size,.224*size,.215*size)
        for j in range(4):orb(glove,x+(j-1.5)*.078*size,y-.146*size,z-.031,.053*size,.084*size,.117*size,n=12)
        orb(glove,x-i*.164*size,y-.099*size,z+.065,.092*size,.094*size,.126*size,i*35)
        if hero=='black-panther':
            for j in range(3):rod('*'+silver,(x+.093*(j-1),y-.15,z-.065),(x+.11*(j-1),y-.25,z-.294),.038,0)
        if hero=='captain-america' and i==1:
            for j,(r,m) in enumerate([(.775,red),(.617,silver),(.487,red),(.343,blue)]):disk('*'+m,x-.091,-.745-.055*j,z+.17,r,.078)
            star(white,x-.091,-.962,z+.17,.31)
        if hero=='doctor-strange' and i==-1:sigil(x,-.796,z,.536)
        if hero=='scarlet-witch' and i==-1:
            for u in sides:cord(red,.03,(u*.172,-.43,1.67),(u*.248,-.452,2.187),(u*.159,-.493,2.609))
        if hero=='wong' and i==1:sigil(x,-.733,z,.391)
        if hero=='wong' and i==-1:
            box(brown,x,-.649,z,.46,.176,.621,19)
            ring('*'+gold,x,-.745,z,.139,.021)
        if hero=='scarlet-witch':
            orb('+'+'ff1254',x,-.611,z,.163,.166,.173)
            for j in range(5):orb('+'+'ff194d',x+.279*cos(j*1.26),-.632,z+.269*sin(j*1.26),.034,.04,.076,22*j,n=10)
        if hero=='iron-man':disk('+'+cyan,x,y-.239,z,.084)
        if hero=='hawkeye' and i==-1:
            for j in sides:
                cord('*'+ink,.062,(x,y-.173,z),(x-.438,y-.12,z+j*.42),(x-.267,y-.1,z+j*1.048),(x-.069,y-.094,z+j*1.263))
                cord(steel,.015,(x-.069,y-.094,z+j*1.263),(x+.119,y-.051,z))
        if hero in ['star-lord','black-widow','falcon'] or (hero=='bucky' and i==-1):
            gun='*'+(steel if hero=='star-lord' else iron)
            box(gun,x,-.625,z+.246,.214,.754,.201,-i*8)
            if hero=='bucky':
                box(ink,x,-.701,z+.361,.112,.343,.078)
                rod(iron,(x,-.899,z+.243),(x,-1.31,z+.243),.071)
            rod(ink,(x,-1,z+.248),(x,-1.039,z+.248),.081)
            if hero=='star-lord':
                box(gun,x,-.686,z-.182,.211,.719,.152)
                box(ink,x,-.866,z+.02,.176,.14,.41)
                for j in sides:disk('+'+cyan,x,-1.056,z+.03+.212*j,.058)
        if hero=='loki' and i==-1:
            rod('*'+gold,(-.89,-.457,.275),(-1.671,-.511,3.371),.056)
            orb('+'+cyan,-1.652,-.519,3.291,.125,.128,.178,-18)
            for j in sides:
                cord('*'+gold,.047,(-1.563,-.487,2.906),(-1.668+.214*j,-.521,3.283),(-1.827+.163*j,-.519,3.551))
                rod('*'+steel,(-1.827+.163*j,-.519,3.551),(-1.969,-.536,3.802),.075,0)
        if hero=='thor' and i==-1:
            rod(brown,(-.555,-.589,.529),(-1.667,-.55,3.048),.087,.068)
            plate('*'+steel,-.448,.292,[(-1.649,2.767),(-2.252,2.768),(-2.051,2.371),(-1.608,2.098),(-1.661,2.519),(-1.461,2.57)])
            plate('*'+silver,-.751,.024,[(-2.252,2.768),(-2.051,2.371),(-1.608,2.098),(-1.779,2.367),(-2.074,2.636)])
            box('*'+steel,-1.411,-.536,2.798,.608,.319,.381,-23,.051)
            cord(brown,.046,(-1.69,-.781,2.573),(-1.486,-.799,2.788),(-1.755,-.78,2.989))
# Torso, trousers, boot, face. Asterisk marks reflective finishes.
palette={
 'war-machine':('*'+suit,'*'+iron,'*'+suit,'*'+ink),
 'black-widow':(suit,ink,ink,skin),'hawkeye':('362b47',suit,ink,skin),
 'falcon':(red,iron,red,'905137'),'star-lord':(wine,'442736',ink,skin),
 'wong':('76263a','41243a',ink,'cb8553'),'bucky':(suit,ink,ink,skin),
 'shang-chi':(red,ink,ink,'db9765'),'deadpool':('a82034','a82034',ink,'b42136'),
 'captain-america':(blue,blue,wine,skin),'black-panther':('*'+ink,suit,'*'+ink,'*'+ink),
 'ant-man':(suit,ink,'*'+wine,'*'+steel),'venom':('*'+ink,'*'+ink,'*'+ink,'*'+ink),
 'spider-man':(red,ink,red,red),'vision':('245778','245778','*'+wine,'ae345b'),
 'iron-man':('*'+red,'*'+gold,'*'+red,'*'+red),'hulk':('6aaf42','374374','6aaf42','6aaf42'),
 'loki':(suit,ink,ink,skin),'thor':('*'+suit,ink,'*'+ink,skin),
 'scarlet-witch':(wine,ink,wine,skin),'doctor-strange':('234674',ink,ink,skin)
}
def generate(u):
    global hero,main,pants,boot,face,lines,female,big,masked,tank,accent
    hero=u['model']
    main,pants,boot,face=palette[hero]
    accent=u['light']
    female=hero in ['black-widow','scarlet-witch']
    big=hero in ['hulk','venom']
    tank=hero in ['thor','war-machine','iron-man','ant-man']
    masked=hero in ['war-machine','iron-man','black-panther','deadpool','spider-man','captain-america','ant-man','venom']
    lines=[]
    trunk()
    limbs()
    human_face()
    helmets()
    source='\n'.join(lines)+'\n'
    if 'SCULTA_SOURCE' in os.environ:
        (Path(os.environ['SCULTA_SOURCE'])/(hero+'.sculta')).write_text(source)
    dest=Path('models')/(hero+'.glb')
    proc=subprocess.run(['sculta','eval','--strict','--scene','--out',str(dest),'-'],input=source,text=True,capture_output=True)
    if proc.returncode:
        print(hero,(proc.stderr+proc.stdout)[:370],flush=True)
        return False
    print(hero,len(lines),dest.stat().st_size,flush=True)
    return True
if __name__=='__main__':
    Path('models').mkdir(exist_ok=True)
    if not all([generate(u) for u in db['units'] if len(sys.argv)==1 or u['model'] in sys.argv]):
        sys.exit(1)
