'use strict';
const canvas=document.getElementById('arena'), sky=document.getElementById('sky');
const ctx=canvas.getContext('2d'), bg=sky.getContext('2d');
const portraits=units.concat(DB.creep).map((_,id)=>{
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
  size=Math.min(room/4.44,W/(R.columns+(narrow?1.83:2.65)));
  const centerY=(narrow?(H-8):H+27)/2;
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
function drawFigure(f,now){
  if(f.hp<=0)return;
  let {x,y,w}=centers[f.pos];
  if(f.slide){
    const t=f.slide/R.move;
    x+=(centers[f.from].x-x)*t;
    y+=(centers[f.from].y-y)*t-Math.sin(t*Math.PI)*w*.11;
  }
  const sign=f.side?1:-1;
  const swing=Math.sin(Math.PI*(f.swing||0)/R.swingTime);
  const img=portraits[f.id],scale=1+(f.star-1)*.065;
  const h=w*1.04*scale;
  const chosen=!f.side && selected===f.pos-half;
  ellipse(ctx,x,y,w*.34,w*.125,'#060b2099',chosen?'#ffde75':f.side?'#ff878c':'#7ce8f4',chosen?3:1);
  if(f.shield)glow(ctx,x,y-h*.3,w*.59,'#79d9ffdb');
  ctx.save();
  ctx.translate(x+w*.062*swing,y+sign*w*.12*swing+Math.sin(now/450+f.pos)*w*.011);
  ctx.scale(-sign,1);ctx.rotate(-swing*.14);
  if(f.flash)ctx.filter='brightness(1.8)';
  if(img.naturalWidth)ctx.drawImage(img,-h/2,-h*.88,h,h);
  ctx.restore();
  if(f.shield)ellipse(ctx,x,y-h*.33,w*.416,h*.456,null,'#a5eeff',1.7);
  const l=w*.61, by=y-h*(f.id===units.length?.59:.79),bh=Math.max(3,w*.046);
  ctx.fillStyle='#070e21';ctx.fillRect(x-l/2-1,by-1,l+2,bh*1.66+3);
  ctx.fillStyle=f.side?'#ff7779':'#57efb5';ctx.fillRect(x-l/2,by,l*(f.hp/f.max),bh);
  if(f.shield){ctx.fillStyle='#e1faff';ctx.fillRect(x-l/2,by,l*Math.min(1,f.shield/f.max),bh)}
  ctx.fillStyle='#55aaff';ctx.fillRect(x-l/2,by+bh+1,l*f.mp/f.u.mana,bh*.66);
  if(f.id!==units.length)label(x,by-2,'★'.repeat(f.star),'#ffdf80',Math.max(9,w*.113));
  if(f.stun)label(x,by+w*.24,'✦ ✦','#ffdd79',14);
}
function emit(type,f,t,value){
  const a=centers[f.pos],b=centers[t.pos];
  const color=type==='heal'?'#81ffa7':type==='guard'?'#77dfff':type==='hit'?'#ffdda2':'#'+(type==='spell'?value:f.u).art[3];
  if(type==='cast')tone('spell');
  effects.push({type,a,b,color,value,skill:f.u.effect,age:0,life:['attack','spell'].includes(type)?R.burstTime:R.fxDuration});
}
function signature(e,t){
  const c=ctx,u=e.value,fx=u.effect,r=size*(.14+t*.56);
  c.save();
  c.translate(e.b.x,e.b.y-size*.26);
  c.strokeStyle=e.color;c.lineWidth=2;
  if(['void','stars','burst','sky','frost'].includes(fx)){
    if(fx==='void'){
      ellipse(c,0,0,r*.8,r*.58,'#160635de',e.color,3);
      c.rotate(-t*tau);
      ellipse(c,0,0,r,r*.36,null,'#fff7ff',2);
    }else{
      const x=fx==='stars'?size*(t-1):0;
      const y=-size*1.65*(1-t);
      c.beginPath();c.moveTo(x*1.3,y-size);c.lineTo(x,y);c.stroke();
      path(c,[[x,y-size*.45],[x+size*.12,y-size*.14],[x,y],[x-size*.12,y-size*.14]],e.color,'#ffffff',1);
      glow(c,x,y,size*.38,e.color);
    }
  }else if(['jump','execute','drain','spin'].includes(fx)){
    c.rotate(fx==='spin'?tau*t:-1);
    c.beginPath();c.ellipse(0,0,r,r*.42,0,0,Math.PI*1.55);
    c.lineWidth=6;c.stroke();
    path(c,[[-r,-3],[r*1.3,0],[-r,3]],'#ffffff');
  }else if(['quake','roar','dawn'].includes(fx)){
    for(let j=1;j<=3;j++)ellipse(c,0,size*.22,r*j/2,r*j/4,null,e.color,3);
  }else if(fx==='chain' || fx==='stun'){
    const dx=e.a.x-e.b.x,dy=e.a.y-e.b.y;
    c.beginPath();c.moveTo(0,0);
    for(let i=1;i<=8;i++)c.lineTo(dx*i/8+Math.sin(t*15+i*3)*size*.15,dy*i/8);
    c.strokeStyle='#fefbff';c.stroke();
  }else{
    c.rotate(t*tau);
    path(c,hex(0,0,r*1.4,r*1.6),e.color+'38',e.color,2);
  }
  c.restore();
}
function animateFx(dt){
  for(const e of effects){
    e.age+=dt;
    const {type,a,b,color,value}=e,t=Math.min(1,e.age/e.life);
    ctx.save();ctx.globalAlpha=1-t*t;
    if(type==='attack'||type==='spell'){
      const spell=type==='spell', x=a.x+(b.x-a.x)*t,y=a.y+(b.y-a.y)*t-size*.34;
      const end=spell?b:{x,y:y+size*.34};
      ctx.lineCap='round';ctx.shadowBlur=10;ctx.shadowColor=color;
      ctx.beginPath();ctx.moveTo(spell?a.x:x-(b.x-a.x)*.22,spell?a.y-size*.34:y-(b.y-a.y)*.22);
      ctx.lineTo(end.x,end.y-size*.34);ctx.lineWidth=spell?5:2;ctx.strokeStyle=color;ctx.stroke();
      glow(ctx,x,y,size*.14,color);
      if(spell){
        signature(e,t);
        const radius=size*(.12+t*.41);
        path(ctx,hex(b.x,b.y,radius*2,radius),color+'38',color,2);
        for(let j=0;j<7;j++)ellipse(ctx,b.x+Math.cos(j*2.4)*radius,b.y-size*.32+Math.sin(j*2.4)*radius,3,3,color);
      }
    }else{
      const cast=type==='cast';
      if(type==='heal'||type==='guard'||(cast && e.skill==='boost')){
        const r=size*(.22+t*.24);
        ellipse(ctx,b.x,b.y-size*.25*t,r,r*.48,null,color,2);
        glow(ctx,b.x,b.y-size*.3,r,color+'aa');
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
  list.slice().sort((a,b)=>a.pos-b.pos).forEach(f=>drawFigure(f,now));
  animateFx(dt);
}
