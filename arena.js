'use strict';
const canvas=document.getElementById('arena'), sky=document.getElementById('sky');
const ctx=canvas.getContext('2d'), bg=sky.getContext('2d');
const portraits=catalog.map((u,id)=>{
  if(u.summon)id=catalog.findIndex(other=>other.model===u.model);
  const im=new Image();
  im.src='art/'+id+'.png';
  return im;
});
let W,H,size,centers=[],effects=[],hover=-1;
const tau=Math.PI*2;
function path(c,pts,fill,stroke,width=1){
  c.beginPath();
  pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
  c.closePath();
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
}
function ellipse(c,x,y,a,b,fill,stroke,width=1){
  c.beginPath();c.ellipse(x,y,a,b,0,0,tau);
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
}
function grad(c,y,h,...colors){
  const g=c.createLinearGradient(0,y,0,y+h);
  colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));
  return g;
}
function glow(c,x,y,r,color){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
  ellipse(c,x,y,r,r,g);
}
function hex(x,y,w,h=w*.76){
  return range(6).map(i=>[x+Math.sin(i*tau/6)*w/Math.sqrt(3),y+Math.cos(i*tau/6)*h/2]);
}
function drawWorld(){
  const c=bg;
  let seed=139;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  c.fillStyle=grad(c,0,H,'#0d1a44','#393679','#d88199','#724685','#17193e');
  c.fillRect(0,0,W,H);
  glow(c,W*.22,H*.41,H*.7,'#448cff94');
  glow(c,W*.85,H*.38,H*.64,'#fca1c987');
  for(let i=0;i<490;i++){
    const x=random()*W,y=random()*H*.45,r=random()**5*1.5+.28;
    ellipse(c,x,y,r,r,'#ffffff9c');
    if(r>1.66)glow(c,x,y,10,'#a6e7ffcc');
  }
  const mx=W*.855,my=H*.2,rad=H*.092;
  glow(c,mx,my,rad*2.8,'#ffe6bfaa');
  ellipse(c,mx,my,rad,rad,grad(c,my-rad,rad*2,'#fffadf','#ffbdcb'));
  for(let n=1;n<4;n++)ellipse(c,mx,my,rad*(1+n*.22),rad*(1+n*.22),null,'#efcbfb3d');
  for(let i=0;i<65;i++){
    const x=random()*W,y=(.18+random()*.5)*H;
    ellipse(c,x,y,random()*H*.37,random()*H*.012,'#ffd2da14');
  }
  for(let n=0;n<4;n++){
    const color=['#7a6099','#524a89','#313766','#17244b'][n];
    const step=H*(.12+n*.07);
    for(let x=-step;x<W+step;x+=step*.47){
      const y=H*(.21+.128*n+random()*.22);
      path(c,[[x-step,H],[x-step*.38,y+step*.62],[x-step*.12,y+step*.28],[x,y],[x+step*.16,y+step*.19],[x+step,H]],grad(c,y,H*.45,color,'#252b58'));
      path(c,[[x,y],[x+step*.16,y+step*.19],[x+step*.67,y+step*.87],[x+.12*step,y+.33*step]],'#ebbaff23');
    }
  }
  function spire(x,y,h){
    c.fillStyle='#1a234c';c.fillRect(x-h*.105,y,h*.21,h);
    path(c,[[x-h*.16,y],[x,y-h*.52],[x+h*.16,y]],'#19224a');
    for(let i=0;i<3;i++){c.fillStyle='#ffcda6';c.fillRect(x-h*.022,y+h*(.08+.16*i),h*.044,h*.084)}
    glow(c,x,y-h*.52,8,'#fff6c9');
  }
  for(const [x,y] of [[.107,.33],[.924,.5],[.239,.22]]){
    for(let j=-2;j<=2;j++)spire(W*x+j*H*.045,H*(y+.04*Math.abs(j)),H*(.18-Math.abs(j)*.035));
    path(c,[[x*W-.19*H,H*(y+.15)],[x*W+.19*H,H*(y+.15)],[x*W+.023*H,H*(y+.52)]],grad(c,H*(y+.15),H*.38,'#1a234c','#44468200'));
  }
  for(const sign of [-1,1]){
    c.save();if(sign===1){c.translate(W,0);c.scale(-1,1)}
    for(let j=0;j<70;j++){
      const x=random()*W*.36, y=H*(.53+x/W+random()*.29), h=H*(random()*.28+.12);
      const color=y>H*.74?'#0b142e':'#162147';
      for(let k=0;k<7;k++){
        const r=h*(k+1)*.032;
        path(c,[[x,y-h+k*h*.116],[x-r,y-h*.72+k*h*.116],[x+r,y-h*.72+k*h*.116]],color);
      }
      c.fillStyle=color;c.fillRect(x-h*.02,y-h*.22,h*.04,H);
    }
    c.restore();
  }
  for(let i=0;i<3;i++){
    const edge=range(80).map(j=>[W*j/79,H*(.72+i*.09+Math.sin(j*.31+i)*.06+random()*.028)]);
    path(c,[[0,H],...edge,[W,H]],['#162350','#131c40','#0d162d'][i]);
  }
  c.fillStyle=grad(c,0,H,'#060e2200','#060e2200','#080e25b3');c.fillRect(0,0,W,H);
  // A suspended stone table with layered brass edges and glowing corner obelisks.
  const top=centers[0].y-size*.54,bottom=centers.at(-1).y+size*.57;
  const a=size*(R.columns/2+.27), b=size*(R.columns/2+.85),mid=W/2;
  const rim=[[mid-a,top],[mid+a,top],[mid+b,bottom-size*.21],[mid+b-size*.28,bottom],[mid-b+size*.28,bottom],[mid-b,bottom-size*.21]];
  for(const [offset,color,edge] of [[.29,'#0a1227','#110e21'],[.21,'#283754','#937650'],[.15,'#121d35','#31405d'],[0,'#354665','#f5d58d']]){
    path(c,rim.map(([x,y])=>[x,y+size*offset]),color,edge,2);
  }
  path(c,rim.map(([x,y])=>[mid+(x-mid)*.978,(top+bottom)/2+(y-(top+bottom)/2)*.96]),'#142039','#b89759',1.5);
  for(let i=0;i<field;i++){
    const {x,y,w}=centers[i], h=w*.759;
    const friendly=i>=half,odd=(i+Math.floor(i/R.columns))%3;
    const shade=friendly?['#38647b','#365975','#3c627b']:['#504c6d','#4c506c','#54536f'];
    path(c,hex(x,y+2,w*.99,h),'#101c35');
    path(c,hex(x,y,w*.986,h*.985),grad(c,y-h/2,h,shade[odd],friendly?'#213c56':'#333550'),friendly?'#6d9ab0':'#847697',1);
    path(c,hex(x,y,w*.91,h*.907),null,'#dbe9ff17');
    for(let j=0;j<9;j++)ellipse(c,x+(random()-.5)*w*.74,y+(random()-.5)*h*.6,random()*1.6,.7,'#ddecff1c');
    path(c,[[x-4,y],[x,y-2.6],[x+4,y],[x,y+2.6]],'#cfdeff35');
  }
  for(const side of [-1,1]){
    for(const nearSide of [false,true]){
      const x=mid+side*(nearSide?b:a), y=nearSide?bottom-size*.4:top+size*.27;
      const col=nearSide?'#42e6ff':'#df88ff';
      c.save();c.translate(x,y);const scale=nearSide?size:Math.min(size*.78,(y-6)/1.17);c.scale(scale,scale);
      for(const [dy,w] of [[.1,.56],[0,.49],[-.34,.44]]){
        path(c,hex(0,dy,w,w*.58),'#435072','#efc577',.018);
        if(dy===0)path(c,[[-.2,0],[-.16,-.34],[.16,-.34],[.2,0],[0,.113]],'#182944','#c19858',.014);
      }
      glow(c,0,-.69,.73,col+'96');
      path(c,[[-.16,-.73],[0,-1.17],[.16,-.73],[0,-.4]],col,'#f1ffff',.014);
      path(c,[[0,-1.17],[.16,-.73],[0,-.4]],'#21188477');
      path(c,[[-.16,-.73],[0,-1.17],[0,-.73]],'#ffffffa6');
      ellipse(c,0,-.7,.25,.07,null,'#ffebb8bb',.014);
      c.restore();
    }
    for(let i=0;i<13;i++){
      const x=mid+side*b*i/14;
      path(c,[[x-4,bottom+8],[x,bottom+4],[x+4,bottom+8],[x,bottom+12]],'#ffd483a6');
    }
  }
}
function resize(){
  W=canvas.clientWidth;H=canvas.clientHeight;
  const dpi=Math.min(devicePixelRatio||1,2);
  for(const c of [canvas,sky]){
    c.width=Math.round(W*dpi);c.height=Math.round(H*dpi);
    c.getContext('2d').scale(dpi,dpi);
  }
  const narrow=W<=740;
  const room=H-(narrow?106:50);
  const finale=rounds[state.round].boss;
  size=Math.min(room/(finale?5.6:4.44),W/(R.columns+(narrow?1.83:2.65)));
  const centerY=finale?H*.57:(narrow?(H-8):H+27)/2;
  centers=range(field).map(i=>{
    const row=Math.floor(i/R.columns),v=row-(R.halfRows-.5);
    const w=size*(1+v*.025);
    return {x:W/2+w*(i%R.columns-(R.columns-1)/2+(row%2-.5)*.5),y:centerY+size*(v*.572+.007*v*v),w};
  });
  drawWorld();
}
function hit(x,y){
  const box=canvas.getBoundingClientRect();
  const index=centers.findIndex(p=>{
    const dx=Math.abs(x-box.left-p.x)/p.w, dy=Math.abs(y-box.top-p.y)/p.w;
    return dx<=.5 && dy+.38*dx<=.38;
  });
  return index;
}
function label(x,y,text,color,font){
  ctx.font='bold '+font+'px sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#060f24';
  ctx.strokeText(text,x,y);ctx.fillStyle=color;ctx.fillText(text,x,y);
}
function figureBox(f){
  let {x,y,w}=centers[f.pos];
  if(f.slide){
    const t=f.slide/(f.moveTime||R.move);
    x+=(centers[f.from].x-x)*t;
    y+=(centers[f.from].y-y)*t-Math.sin(t*Math.PI)*w*.11;
  }
  const scale=(1+(f.star-1)*.065)*(f.u.visualScale??1);
  const h=w*(f.id===units.length?1.04:1.18)*scale*(f.giant?f.u.scale:1)*(f.small?items.pym.scale:1);
  return {x,y,w,h};
}
function figureAt(list,clientX,clientY){
  const box=canvas.getBoundingClientRect(),px=clientX-box.left,py=clientY-box.top;
  let best=null,distance=Infinity;
  for(const f of list){
    if(!f.hp)continue;
    const {x,y,w,h}=figureBox(f);
    const dx=Math.abs(px-x)/w,dy=(y-py)/h;
    const score=dx*dx+(dy-.42)**2;
    if(dx<(f.u.boss?.57:.35) && dy>=-.07 && dy<=.97 && score<distance){best=f;distance=score}
  }
  if(best)return best;
  const cell=hit(clientX,clientY);
  return list.find(f=>f.hp && f.pos===cell);
}
const itemPaths=new Map();
function drawItemBadge(key,x,y,w){
  const item=items[key];
  if(!itemPaths.has(key))itemPaths.set(key,new Path2D(item.glyph));
  const color=item.color||(item.stat?'#9bceff':'#ffdb84');
  ctx.save();
  ctx.translate(Math.round(x),Math.round(y));
  ctx.fillStyle=item.relic?'#190e2d':item.stat?'#09182b':'#25190b';
  ctx.fillRect(0,0,w,w);
  ctx.strokeStyle=color;ctx.lineWidth=1;
  ctx.strokeRect(.5,.5,w-1,w-1);
  ctx.translate(1,1);ctx.scale((w-2)/24,(w-2)/24);
  ctx.lineWidth=2.4;ctx.lineJoin='round';ctx.lineCap='round';
  if(item.relic){ctx.fillStyle=color;ctx.fill(itemPaths.get(key))}
  ctx.stroke(itemPaths.get(key));ctx.restore();
}
function drawFigure(f,now){
  if(f.hp<=0)return;
  const {x,y,w,h}=figureBox(f),sign=f.side?1:-1;
  const swing=Math.sin(Math.PI*(f.swing||0)/R.swingTime);
  const img=portraits[f.id];
  const chosen=f===watching || (!f.side && (selected===f.slot || drag?.key && drag.target===f.slot));
  ellipse(ctx,x,y,w*.34,w*.125,'#060b2099',chosen?'#ffde75':f.side?'#ff878c':'#7ce8f4',chosen?3:1);
  if(f.shield)glow(ctx,x,y-h*.3,w*.59,'#79d9ffdb');
  ctx.save();
  ctx.translate(x+w*.062*swing,y+sign*w*.12*swing+Math.sin(now/450+f.pos)*w*.011);
  ctx.scale(-sign,1);
  if(f.clone)ctx.globalAlpha=.61;
  if(f.flash)ctx.filter='brightness(1.8)';
  if(!heroStage?.sprite(f,ctx,h) && img.naturalWidth){
    ctx.rotate(-swing*.14);
    ctx.drawImage(img,-h/2,-h*(f.id!==units.length?(f.u.model==="falcon"?.85:.94):.88),h,h);
  }
  ctx.restore();
  if(f.shield)ellipse(ctx,x,y-h*.33,w*.416,h*.456,null,'#a5eeff',1.7);
  const l=w*(f.u.boss?1.45:.61),bh=Math.max(3,w*.046);
  const gear=f.gear??[],badge=Math.round(Math.max(12,Math.min(w*.18,22)));
  const by=Math.max(14,y-h*(f.id===units.length?.59:.912)-(gear.length?badge+2:0));
  ctx.fillStyle='#070e21';ctx.fillRect(x-l/2-1,by-1,l+2,bh*1.66+3);
  ctx.fillStyle=f.side?'#ff7779':'#57efb5';ctx.fillRect(x-l/2,by,l*(f.hp/f.max),bh);
  if(f.shield){ctx.fillStyle='#e1faff';ctx.fillRect(x-l/2,by,l*Math.min(1,f.shield/f.max),bh)}
  ctx.fillStyle='#55aaff';ctx.fillRect(x-l/2,by+bh+1,l*f.mp/f.u.mana,bh*.66);
  if(units[f.id])label(x,by-2,'★'.repeat(f.star),'#ffdf80',Math.max(9,w*.113));
  const start=x-(gear.length*(badge+1)-1)/2;
  gear.forEach((key,i)=>drawItemBadge(key,start+i*(badge+1),by+bh*1.66+3,badge));
  if(f.stun)label(x,by+w*.24,'✦ ✦','#ffdd79',14);
}
function emit(type,f,t,value,caster=f){
  const a=centers[f.pos],b=centers[t.pos];
  const skill=type==='spell'?value.effect:f.u.effect;
  const color=type==='heal'?'#81ffa7':type==='guard'?'#77dfff':type==='hit'?'#ffdda2':'#'+(type==='spell'?value:f.u).light;
  if(type==='cast'){tone('spell');f.sequence=0}
  if(type==='hit'){
    const previous=effects.find(e=>e.type==='hit' && e.b===b && e.age===0);
    if(previous){previous.value+=value;return}
  }
  const index=type==='spell'?(caster.sequence||0):0;
  if(type==='spell')caster.sequence=index+1;
  const delay=type==='spell'?(value.delay||0)*index:0;
  effects.push({type,a,b,color,value,skill,index,age:-delay,
    life:type==='attack'?R.burstTime:type==='spell'?R.castDelay:R.fxDuration});
}
function streak(points,color,width){
  ctx.beginPath();ctx.moveTo(...points[0]);
  for(const p of points.slice(1))ctx.lineTo(...p);
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
}
function circleSigil(c,r,color,clock){
  for(const s of [1,.86,.52])ellipse(c,0,0,r*s,r*s,null,color,1.6);
  c.rotate(clock);
  for(let i=0;i<3;i++){
    c.rotate(tau/12);
    c.strokeStyle=color;c.lineWidth=1;c.strokeRect(-r*.61,-r*.61,r*1.22,r*1.22);
  }
  for(let i=0;i<12;i++){
    c.rotate(tau/12);streak([[0,-r*.91],[0,-r]],color,2);
  }
}
function signature(e,t){
  const {a,b,color,skill,index}=e,c=ctx, dx=a.x-b.x,dy=a.y-b.y;
  const r=size*(.14+t*.52),travel=Math.min(1,t*1.7);
  const x=dx*(1-travel),y=dy*(1-travel);
  c.save();c.translate(b.x,b.y-size*.33);
  c.lineCap='round';c.shadowColor=color;c.shadowBlur=8;
  switch(skill){
    case 'daredevil':
      c.translate(x,y);c.rotate(travel*tau);
      streak([[-size*.23,0],[size*.23,0]],color,5);
      streak([[-size*.15,0],[size*.15,0]],'#fff',1.5);break;
    case 'wasp':
    case 'quicksilver':
      for(const j of [-1,0,1]){
        const h=j*size*.072;
        streak([[dx,dy+h],[dx*.52+h,dy*.52-h],[x,y+h]],color,2);
      }
      glow(c,x,y,r*.65,color);break;
    case 'groot':
      for(const j of [-1,1]){
        streak([[j*r,size*.3],[j*r*.35,0],[j*r*.62,-r*.64],[0,-r]],color,4);
        streak([[j*r*.35,0],[j*r*.81,-r*.11],[j*r,-r*.42]],color,2);
      }
      break;
    case 'captain-america':{
      c.translate(x,y-Math.sin(travel*Math.PI)*size*.37);
      c.rotate(t*tau);
      const radius=size*.21;
      for(const [s,m] of [[1,'#ea2137'],[.78,'#fff'],[.62,'#e92135'],[.45,'#106fbe']])ellipse(c,0,0,s*radius,s*radius,m);
      path(c,range(10).map(j=>[Math.sin(tau*j/10)*radius*(j%2?.19:.43),Math.cos(tau*j/10)*radius*(j%2?.19:.43)]),'white');
      break;
    }
    case 'spider-man':
      streak([[dx,dy],[0,0]],color,2);
      for(let j=0;j<3;j++)path(c,hex(0,0,r*(j+1)*.51,r*(j+1)*.57),null,color,1.35);
      for(const pt of hex(0,0,r*1.63,r*1.88))streak([[0,0],pt],color,1.4);
      break;
    case 'thor':
    case 'white-widow':
    case 'black-widow':{
      const from=skill==='thor'?[size*.42,-size*2]:[dx,dy];
      const pts=range(11).map(j=>[from[0]*j/10+(j%2?Math.sin(t*34+j)*size*.17:0),from[1]*j/10+Math.sin(j*6)*size*.05]);
      streak(pts,color,5);streak(pts,'#ffffff',2);
      glow(c,0,0,r,color);
      break;
    }
    case 'shang-chi':
      c.translate(x,y+size*Math.sin(travel*Math.PI)*Math.sin(index*2.3)*.52);
      c.rotate(index+t*tau);ellipse(c,0,0,size*.155,size*.088,null,color,4);
      ellipse(c,0,0,size*.155,size*.088,null,'#fff3c2',1);
      break;
    case 'iron-man':
    case 'beam':
    case 'vision':{
      const origin=[dx,dy-size*(skill==='vision'?.42:.17)];
      const width=size*(.052+Math.sin(t*Math.PI)*.125);
      streak([origin,[0,0]],color,width);streak([origin,[0,0]],'#ffffff',width*.37);
      glow(c,0,0,r*1.2,color);
      break;
    }
    case 'venom':
      for(const side of [-1,1]){
        const strand=range(14).map(i=>[dx*i/13,dy*i/13+side*Math.sin(i*.74+t*9)*.117*size]);
        streak(strand,'#0b1122',7);streak(strand,'#6c83ab',1);
        for(let k=-3;k<=3;k++){
          const u=k*.067*size,v=side*size*(.08+.35*(1-t));
          path(c,[[u-3,v],[u+3,v],[u,v-side*size*.109]],'#fff1dd');
        }
      }break;
    case 'sweep':
    case 'gamora':
    case 'drax':
    case 'wolverine':
    case 'black-panther':
    case 'deadpool':
    case 'bucky':
      c.rotate((skill==='deadpool'||skill==='wolverine') && index%2?1.1:-.85);
      for(let i=0;i<(skill==='black-panther'||skill==='wolverine'?3:skill==='drax'?2:1);i++){
        c.translate(0,size*.085);
        path(c,[[-r,0],[r*.02,-size*.067],[r*1.21,0],[0,size*.025]],'#fff',color,1.6);
      }
      break;
    case 'slam':
    case 'wave':
    case 'hulk':
    case 'ant-man':
      for(let j=1;j<=3;j++)ellipse(c,0,size*.28,r*j/2,r*j/4,null,color,2);
      for(let j=0;j<9;j++){
        const q=tau*j/9;
        streak([[0,size*.28],[r*.65*Math.cos(q+.21),size*.28+r*.34*Math.sin(q+.21)],[r*Math.cos(q),size*.28+r*.5*Math.sin(q)]],color,2);
      }
      break;
    case 'hela':
      for(const j of [-1,0,1]){
        c.save();c.translate(j*size*.17,-(1-travel)*size);
        c.rotate(.32);
        path(c,[[0,0],[-size*.046,-r],[0,-r*1.7],[size*.046,-r]],'#143f36',color,2);
        c.restore();
      }
      break;
    case 'wall':
    case 'curse':
    case 'collapse':
    case 'ancient-one':
      circleSigil(c,r,color,t*tau);
      for(const j of [-1,1])path(c,hex(j*r*.6,0,r,r),color+'25',color,2);
      break;
    case 'doctor-strange':
      circleSigil(c,r,color,-t*tau);
      streak([[0,-r*.73],[0,0],[r*.46,0]],'#fff9cf',3);break;
    case 'scarlet-witch':
      glow(c,0,0,r*1.7,'#f20051ba');
      for(let j=0;j<3;j++){c.rotate(t*3+.72);path(c,hex(0,0,r*1.66,2*r),'#ca06301f',color,2)}
      break;
    case 'loki':
      glow(c,0,0,r,color);c.rotate(t*tau);
      path(c,[[0,-r],[r*.55,0],[0,r],[-r*.55,0]],'#22ff8044',color,3);
      break;
    case 'star-lord':
      streak([[dx,dy],[x,y]],index?'#6fefff':'#ff8749',4);
      glow(c,x,y,size*.32,index?'#6fefff':'#ff8749');break;
    case 'hawkeye':
    case 'rocket':
    case 'war-machine':
    case 'falcon':{
      const lift=skill==='hawkeye'?0:Math.sin(travel*Math.PI)*size*.89;
      streak([[x+dx*.27,y+dy*.27-lift],[x,y-lift]],color,skill==='hawkeye'?2:5);
      ellipse(c,x,y-lift,size*.046,size*.046,'white');
      if(travel===1)glow(c,0,0,r,'#ffb55e');
      break;
    }
    default:path(c,hex(0,0,r*1.4,r*1.6),color+'38',color,2);
  }
  c.restore();
}
function animateFx(dt){
  for(const e of effects){
    e.age+=dt;
    if(e.age<0)continue;
    const {type,a,b,color,value}=e,t=Math.min(1,e.age/e.life);
    ctx.save();ctx.globalAlpha=1-t*t;
    if(type==='attack'){
      const dx=b.x-a.x,dy=b.y-a.y,x=a.x+dx*t,y=a.y+dy*t-size*.34;
      ctx.lineCap='round';ctx.shadowBlur=7;ctx.shadowColor=color;
      if(value.range>1){
        streak([[x-dx*.19,y-dy*.19],[x,y]],color,2.3);
        glow(ctx,x,y,size*.136,color);
      }else{
        ctx.translate(b.x,b.y-size*.35);ctx.rotate(Math.atan2(dy,dx)+.52);
        path(ctx,[[-size*.24,0],[0,-size*.045],[size*.24,0],[0,size*.045]],color);
      }
    }else if(type==='spell')signature(e,t);
    else{
      const cast=type==='cast';
      if(type==='heal'||type==='guard'){
        const r=size*(.22+t*.24);
        ellipse(ctx,b.x,b.y-size*.25*t,r,r*.48,null,color,2);
        glow(ctx,b.x,b.y-size*.3,r,color+'aa');
        if(e.skill==='wong'||e.skill==='doctor-strange'){
          ctx.save();ctx.translate(b.x,b.y-size*.31);
          circleSigil(ctx,r,e.skill==='wong'?'#ffb44d':color,t*tau);
          ctx.restore();
        }
      }
      label(b.x+(cast?0:size*.23),b.y-size*((cast?.87:.45)+t*.49),(type==='heal'?'+':'')+value,color,Math.max(11,size*(cast?.16:.145)));
    }
    ctx.restore();
  }
  effects=effects.filter(e=>e.age<e.life);
}
function draw(now,dt){
  ctx.clearRect(0,0,W,H);
  for(let i=0;i<48;i++){
    const x=(i*179+Math.cos(now/1600+i)*18+W)%W,y=H-((now*.013+i*83)%H);
    ellipse(ctx,x,y,1.2,1.2,'#ffe9a3b0');
  }
  if(!fight){
    for(let i=half;i<field;i++){
      const {x,y,w}=centers[i];
      if(selected>=0 || hover===i)path(ctx,hex(x,y,w*.96),hover===i?'#fff5a944':'#00ecff0c',hover===i?'#fff4a6':'#88e1ff9a',1.6);
    }
  }
  const list=fight?fight.fighters:preview;
  const boss=list.find(f=>f.u.boss && f.hp);
  const warning=boss?.warning;
  if(warning){
    const color=boss.u.ultimate.effect==='rebuild'?'#ff993c':'#ff374d';
    const progress=1-warning.remaining/rounds[state.round].warning;
    for(const i of warning.cells){
      const {x,y,w}=centers[i];
      path(ctx,hex(x,y,w*.98),color+'54',color,2);
      path(ctx,hex(x,y,w*(.12+.82*progress)),color+'38','#ffdec7',1.2);
    }
  }
  heroStage?.prepare(list,now);
  list.slice().sort((a,b)=>a.pos-b.pos).forEach(f=>drawFigure(f,now));
  animateFx(dt);
  if(boss){
    const banner=warning?boss.u.ultimate.name+'  '+warning.remaining.toFixed(1)+'s':boss.u.name+'  '+boss.hp.toLocaleString()+' / '+boss.max.toLocaleString();
    const node=document.getElementById('foe');
    if(node.textContent!==banner)node.textContent=banner;
    node.classList.toggle('charging',!!warning);
  }
}
