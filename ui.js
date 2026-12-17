'use strict';
const $=id=>document.getElementById(id), T=DB.text;
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const coin=n=>'<span class="cost"><i class="coin"></i>'+n+'</span>';
const nameOf=p=>unit(p.id).name+' '+'★'.repeat(p.star);
const modal=$('modal'), info=$('inspector'), tip=$('tooltip');
let state,selected=-1,preview=[],fight=null,finished=false,speed=0,audio,sound=true,drag=null,toastTimer;
try{state=JSON.parse(localStorage.getItem(R.save))}catch{}
if(!state)state=startGame();
function save(){
  try{localStorage.setItem(R.save,JSON.stringify(state))}catch{toast(T.unsaved)}
}
function toast(msg){
  clearTimeout(toastTimer);
  $('toast').textContent=msg;$('toast').hidden=false;
  toastTimer=setTimeout(()=>$('toast').hidden=true,R.toastTime);
}
function tone(key){
  if(!sound || !window.AudioContext)return;
  audio??=new AudioContext();
  if(audio.state==='suspended')audio.resume();
  const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime;
  osc.connect(gain);gain.connect(audio.destination);
  osc.frequency.value=R.tones[key];
  gain.gain.setValueAtTime(R.volume,t);
  gain.gain.exponentialRampToValueAtTime(.0001,t+.28);
  osc.start();osc.stop(t+.3);
}
function setButton(id,svg,key,handler){
  $(id).innerHTML=icon(svg);$(id).title=T[key];$(id).setAttribute('aria-label',T[key]);$(id).onclick=handler;
}
function card(id,index,merge=false){
  if(id==null)return '<div class="empty" aria-label="'+T.sold+'">'+icon('star')+'</div>';
  const u=unit(id);
  return '<button class="card" data-index="'+index+'" data-id="'+id+'" style="--tier:'+R.colors[u.cost]+';--accent:#'+u.color+'"><img alt="" draggable="false" src="'+portraits[id].src+'">'+coin(u.cost)+'<span class="name">'+u.name+'<small>'+identity(u)+'</small></span>'+(merge?'<span class="badge">'+T.merge+'</span>':'')+'</button>';
}
const identity=u=>u.origin?u.origin+' · '+u.role:u.role;
let watching=null,lastPanel=-Infinity;
function traitText(key,level){
  const {desc,per}=DB.synergies[key];
  return desc.replace(/\{(\w+)\}/g,(_,k)=>k in per?per[k]*level:R[k]);
}
function traitsFor(u,team){
  if(!u.origin)return '';
  return [u.origin,u.role].map(key=>{
    const n=team?.[key]?.length||0,level=tier(n);
    const label=team?(level?n+T.teamCount+' · '+T.active:n+'/'+R.synergyStart+' · '+T.reserve):T.initial;
    return '<div class="trait-note"><b class="'+(level?'lit':'')+'">'+key+' · '+label+'</b> '+traitText(key,level||1)+'</div>';
  }).join('');
}
function statGrid(p,f){
  const u=unit(p.id),g=R.growth[p.star-1];
  const stats=f?{
    hp:f.hp+'/'+f.max,mana:Math.floor(f.mp)+'/'+u.mana,barrier:f.shield,
    ad:f.ad,speed:+attackSpeed(f).toFixed(2),range:u.range,armor:f.armor,resistance:f.resistance,dealt:f.dealt
  }:{hp:Math.round(u.hp*g),ad:Math.round(u.ad*g),armor:u.armor,range:u.range,speed:u.speed,mana:u.start+'/'+u.mana};
  if(f){
    if(f.bonus.hunter)stats.kills=f.kills+'/'+R.killCap;
    if(f.bonus.combo)stats.stacks=f.combo+'/'+R.comboCap;
    if(boost(f))stats.amplify='+'+boost(f)+'%';
    if(f.bonus.crit)stats.critical=f.bonus.crit+'%';
    if(f.bonus.power)stats.ability='+'+f.bonus.power+'%';
    if(f.bonus.magic)stats.skillDamage='+'+f.bonus.magic+'%';
  }
  return Object.entries(stats).map(([k,v])=>'<span><small>'+T[k]+'</small>'+v+'</span>').join('');
}
function details(p,f=null,team=null){
  const u=unit(p.id);
  const who=f?(f.side?T.enemy:T.ally)+(f.clone?' · '+T.clone:''):u.cost+T.cost;
  return '<div class="profile" style="--tier:'+R.colors[u.cost]+'"><img src="'+portraits[p.id].src+'" alt=""><div><b>'+nameOf(p)+'</b><br>'+identity(u)+' · '+who+'</div></div><div class="stats">'+statGrid(p,f)+'</div><small>'+T.basic+'</small> '+u.basic+' &nbsp; <small>'+T.spell+'</small> <em>'+u.skill+'</em><p>'+u.desc+'</p>'+traitsFor(u,team);
}
function synergyBar(){
  const team=fight?.teams[0]??lineup(state.slots.slice(0,half));
  const keys=Object.keys(team).sort((a,b)=>team[b].length-team[a].length);
  $('traitList').innerHTML=keys.map(key=>{
    const n=team[key].length;
    return '<button data-trait="'+key+'" class="'+(tier(n)?'lit':'')+'">'+key+' <b>'+n+'</b></button>';
  }).join('');
}
function showTraits(first){
  const team=fight?.teams[0]??lineup(state.slots.slice(0,half));
  const keys=Object.keys(DB.synergies).sort((a,b)=>Number(b===first)-Number(a===first)||(team[b]?.length||0)-(team[a]?.length||0));
  const list=keys.map(key=>{
    const ids=team[key]||[],n=ids.length,level=tier(n);
    const members=units.map((u,i)=>(u.origin===key || u.role===key)?'<span class="'+(ids.includes(i)?'lit':'')+'">'+u.name+'</span>':'').filter(Boolean);
    const next=Math.max(R.synergyStart,n+1);
    return '<section class="trait-row"><strong class="'+(level?'lit':'')+'">'+key+' · '+n+T.teamCount+'</strong><div>'+members.join(' · ')+'</div>'+
      (level?'<p>'+traitText(key,level)+'</p>':'')+
      (next<=members.length?'<small>'+T.next+' '+next+T.teamCount+' · '+traitText(key,level+1)+'</small>':'')+'</section>';
  }).join('');
  dialog('<h2>'+T.synergy+'</h2><p>'+T.traitRule+'</p>'+list);
  modal.scrollTop=0;
}
function bars(rows){
  if(!rows?.length)return '<p>'+T.emptyRanks+'</p>';
  const top=rows[0].dealt||1;
  return rows.map((r,i)=>'<div class="damage-row '+(r.side?'opponent':'')+'"><small>'+(i+1)+'</small><span>'+nameOf(r)+'</span><small>'+(r.side?T.enemy:T.ally)+'</small><b>'+r.dealt.toLocaleString()+'</b><div><i style="width:'+100*r.dealt/top+'%"></i></div></div>').join('');
}
function rankPanel(){
  const choices=[];
  (state.reports||[]).forEach((rows,i)=>{if(rows)choices.unshift('<option value="'+i+'">'+T.round+' '+(i+1)+'</option>')});
  if(fight)choices.unshift('<option value="live">'+T.round+' '+(state.round+1)+' · '+T.live+'</option>');
  return '<section class="ranking"><div><strong>'+T.rank+'</strong>'+(choices.length?'<select id="rankRound" aria-label="'+T.round+'">'+choices.join('')+'</select>':'')+'</div><div id="rankRows"></div><small>'+T.rankNote+'</small></section>';
}
function drawRanks(){
  const key=$('rankRound')?.value;
  $('rankRows').innerHTML=bars(key==='live' && fight?ranking(fight.fighters):state.reports?.[key]);
}
function bindRanks(){
  if($('rankRound'))$('rankRound').onchange=drawRanks;
  drawRanks();
}
function openPanel(html,right=false){
  select(-1);
  info.innerHTML=closeBtn()+html;
  info.hidden=false;
  info.style.left=right?'auto':'2vw';
  info.style.right=right?'2vw':'auto';
  info.scrollTop=0;
  $('close').onclick=()=>select(-1);
}
function inspectFighter(f){
  if(!f || f===watching)return select(-1);
  openPanel(details(f,f,f.clone?null:fight.teams[f.side]),centers[f.pos].x<W/2);
  watching=f;
}
function updatePanel(){
  if(fight.time-lastPanel<R.panelInterval)return;
  lastPanel=fight.time;
  if(watching){
    const grid=info.querySelector('.stats');
    grid.innerHTML=statGrid(watching,watching);
    if(!watching.hp){
      grid.insertAdjacentHTML('beforebegin','<em>'+T.fallen+'</em>');
      watching=null;
    }
  }
  if($('rankRound')?.value==='live')drawRanks();
}
function sellPiece(i){
  if(fight || !state.slots[i])return;
  const piece=state.slots[i];
  sell(state,i);
  commit('buy');
  toast(unit(piece.id).name+' · '+T.soldUnit+' +'+price(piece)+' '+T.gold);
}
function showTip(el,html){
  if(!matchMedia('(hover:hover)').matches || drag || fight || modal.open)return;
  tip.innerHTML=html;tip.hidden=false;
  const b=el.getBoundingClientRect();
  tip.style.left=Math.max(6,Math.min(innerWidth-tip.offsetWidth-6,b.left+b.width/2-tip.offsetWidth/2))+'px';
  tip.style.top=Math.max(4,b.top-tip.offsetHeight-8)+'px';
}
function hideTip(){tip.hidden=true}
function closeBtn(){
  return '<button id="close" aria-label="'+T.close+'">×</button>';
}
function select(i){
  hideTip();
  watching=null;selected=i;
  const p=state.slots[i];
  info.hidden=!p;
  document.querySelectorAll('.slot').forEach(el=>el.classList.toggle('chosen',+el.dataset.slot===i));
  if(!p){info.innerHTML='';return}
  const deployed=i<half?preview.find(f=>!f.side && f.pos===i+half):null;
  info.innerHTML=closeBtn()+details(p,deployed,deployed?lineup(state.slots.slice(0,half)):null)+'<small>'+T.pick+'</small><div class="controls"><button id="place">'+(i<half?T.back:T.put)+'</button><button id="sell">'+T.sell+coin(price(p))+'</button></div>';
  info.style.left=i<half && centers[i+half].x<W/2?'auto':'2vw';
  info.style.right=info.style.left==='auto'?'2vw':'auto';
  $('close').onclick=()=>select(-1);
  $('sell').onclick=()=>sellPiece(i);
  $('place').onclick=()=>{
    const dst=i<half?state.slots.findIndex((v,j)=>!v && j>=half):autoSlot(state,p.id);
    if(dst<0)return toast(i<half?T.full:T.limit);
    change(i,dst);
  };
}
function commit(key='select'){
  select(-1);tone(key);save();render();
}
function change(src,dst){
  const error=move(state,src,dst);
  if(error)return toast(T[error]);
  commit();
}
function press(index){
  if(selected===index)select(-1);
  else if(selected>=0)change(selected,index);
  else if(state.slots[index]){select(index);tone('select')}
}
function shopClick(i){
  if(fight || state.shop[i]==null)return;
  const id=state.shop[i];
  const merged=state.slots.filter(p=>p?.id===id && p.star===1).length===R.merge-1;
  const error=buy(state,i);
  if(error)return toast(T[error]);
  commit(merged?'upgrade':'buy');
  if(merged)toast(unit(id).name+' · '+T.up);
}
function render(){
  const s=state, r=rounds[s.round], max=s.level===R.maxLevel;
  if(!fight)preview=battle(s).fighters;
  synergyBar();
  $('health').innerHTML=icon('heart')+s.hp+'<span class="meter"><i style="width:'+s.hp/R.health*100+'%"></i></span>';
  $('round').innerHTML=T.round+' <strong>'+(s.round+1)+'</strong><small>/ '+rounds.length+'</small>';
  $('track').innerHTML=rounds.map((r,i)=>'<i class="'+(i===s.round?'current':i<s.round?s.history[i]?'won':'lost':r.creep?'monster':'')+'"></i>').join('');
  $('foe').innerHTML=icon(r.creep?'skull':'swords')+'<small>'+(r.creep?T.creep:T.match)+'</small>'+r.foe;
  $('team').innerHTML=icon('people')+T.team+' <strong>'+count(s)+' / '+s.level+'</strong>';
  $('play').innerHTML=icon('swords')+(fight?T.fighting:T.fight);
  $('speed').hidden=!fight;$('speed').textContent='× '+R.speeds[speed];
  $('bench').innerHTML=s.slots.slice(half).map((p,i)=>'<button class="slot" data-slot="'+(half+i)+'" aria-label="'+(p?nameOf(p):T.bench)+'">'+(p?'<img draggable="false" src="'+portraits[p.id].src+'" alt=""><b>'+'★'.repeat(p.star)+'</b>':'')+'</button>').join('');
  $('level').innerHTML='<span>'+T.level+' '+s.level+'</span><small>'+(max?T.max:s.xp+' / '+R.levelXP[s.level]+' XP')+'</small>';
  $('xpBar').style.width=(max?100:s.xp*100/R.levelXP[s.level])+'%';
  $('odds').innerHTML=odds(s).map((v,i)=>'<span style="color:'+R.colors[i+1]+'">'+v+'%</span>').join('');
  const extra=interest(s),next=(extra+1)*R.interestEvery-s.gold;
  const hint=extra===R.maxInterest?T.maxInterest:T.nextInterest+' '+next+T.gold;
  $('cash').innerHTML='<i class="coin"></i>'+s.gold+'<span><b>'+T.interest+' +'+extra+'</b><small>'+hint+'</small><small class="short">'+(extra===R.maxInterest?T.max:T.next+' +'+next+T.gold)+'</small></span>';
  $('cash').title=T.projected+' +'+extra+' · '+hint;
  $('xpBtn').innerHTML=icon('up')+(max?T.max:T.xp+' '+coin(R.xpCost));
  $('roll').innerHTML=icon('refresh')+T.reroll+coin(R.reroll);
  $('lock').innerHTML=icon(s.locked?'locked':'open')+(s.locked?T.unlock:T.lock);
  $('lock').classList.toggle('active',s.locked);
  $('shop').innerHTML=s.shop.map((id,i)=>card(id,i,id!=null && s.slots.filter(p=>p?.id===id && p.star===1).length===R.merge-1)).join('');
  for(const el of document.querySelectorAll('footer button,.slot,#play,#helpBtn,#bookBtn'))el.disabled=!!fight || (el.id==='xpBtn' && max);
  document.querySelectorAll('#shop .card').forEach(el=>{
    el.onclick=()=>shopClick(+el.dataset.index);
    el.onpointerenter=()=>showTip(el,details({id:+el.dataset.id,star:1}));
    el.onpointerleave=hideTip;
  });
  document.querySelectorAll('.slot').forEach(el=>{
    const i=+el.dataset.slot;
    el.onpointerdown=e=>down(e,i);
    el.onclick=e=>{if(!e.detail && !fight)press(i)};
    el.onpointerenter=()=>{if(state.slots[i] && selected<0)showTip(el,details(state.slots[i]))};
    el.onpointerleave=hideTip;
  });
}
function down(e,index){
  if(fight || !e.isPrimary || e.button!==0)return;
  hideTip();
  if(index<0){select(-1);return}
  e.preventDefault();
  e.currentTarget.setPointerCapture?.(e.pointerId);
  drag={index,x:e.clientX,y:e.clientY,active:false,id:e.pointerId};
}
function destination(e){
  const el=document.elementFromPoint(e.clientX,e.clientY)?.closest('.slot');
  return el?+el.dataset.slot:hit(e.clientX,e.clientY)-half;
}
canvas.onpointerdown=e=>{
  if(!e.isPrimary || e.button!==0)return;
  if(fight)return inspectFighter(figureAt(fight.fighters,e.clientX,e.clientY));
  const cell=hit(e.clientX,e.clientY);
  const piece=selected<0?figureAt(preview,e.clientX,e.clientY):null;
  down(e,(piece && !piece.side?piece.pos:cell)-half);
};
function overShop(e){
  const rect=$('shop').getBoundingClientRect();
  return e.clientX>=rect.left && e.clientX<rect.right && e.clientY>=rect.top && e.clientY<rect.bottom;
}
window.addEventListener('pointermove',e=>{
  hover=e.target===canvas?hit(e.clientX,e.clientY):-1;
  if(!drag || drag.id!==e.pointerId || !state.slots[drag.index])return;
  if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<R.drag && !drag.active)return;
  if(!drag.active){
    drag.active=true;
    select(-1);
    $('shop').dataset.sell=T.drop+'  +'+price(state.slots[drag.index])+' '+T.gold;
  }
  $('shop').classList.toggle('selling',overShop(e));
  const g=$('ghost');g.hidden=false;
  g.style.backgroundImage='url('+portraits[state.slots[drag.index].id].src+')';
  g.style.left=e.clientX+'px';g.style.top=e.clientY+'px';
});
function cancelDrag(){
  drag=null;$('ghost').hidden=true;
  delete $('shop').dataset.sell;
  $('shop').classList.remove('selling');
}
window.addEventListener('pointercancel',cancelDrag);
window.addEventListener('blur',cancelDrag);
window.addEventListener('pointerup',e=>{
  if(!drag || drag.id!==e.pointerId)return;
  const {index,active}=drag,selling=active && overShop(e),dst=selling?-1:destination(e);
  cancelDrag();
  if(selling)return sellPiece(index);
  if(active && dst>=0 && index!==dst)change(index,dst);
  else if(!active)press(index);
});
function dialog(content,book=false,forced=false){
  select(-1);
  modal.className=book?'book':'';
  modal.innerHTML=(forced?'':closeBtn())+content;
  modal.oncancel=e=>{if(forced)e.preventDefault()};
  if(!forced)$('close').onclick=()=>modal.close();
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
}
function guide(){
  dialog('<h2>'+T.help+'</h2>'+T.guide.map(([k,v])=>'<em>'+k+'</em><p>'+v+'</p>').join('')+'<small>'+T.saved+'</small><div class="controls"><button id="reset">'+T.reset+'</button></div>');
  $('reset').onclick=()=>{
    dialog('<p>'+T.confirm+'</p><div class="controls"><button id="cancel">'+T.cancel+'</button><button id="restart">'+T.reset+'</button></div>');
    $('cancel').onclick=()=>modal.close();$('restart').onclick=restart;
  };
}
let bookId=0;
function showHero(id){
  bookId=id;
  const u=unit(id),key=u.model;
  const url=window.EmbeddedGLB?'#':'models/'+key+'.glb';
  $('info').innerHTML='<div class="showcase" style="--accent:#'+u.color+'"><div id="turntable"><img src="'+portraits[id].src+'" alt="'+u.name+'"></div><small>'+ (heroStage?T.turn:'')+'</small></div><section>'+details({id,star:1})+'<a download="'+key+'.glb" href="'+url+'">↓ '+T.modelFile+'</a></section>';
  if(window.EmbeddedGLB){
    const link=$('info').querySelector('a[download]');
    link.onclick=async event=>{
      event.preventDefault();
      const data=await embeddedModel(key);
      const file=document.createElement('a');
      file.href=URL.createObjectURL(new Blob([data],{type:'model/gltf-binary'}));
      file.download=link.download;file.click();
      setTimeout(()=>URL.revokeObjectURL(file.href),30000);
    };
  }
  modal.querySelectorAll('.card').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.id===id));
  modal.scrollTop=0;
}
function book(){
  dialog('<h2>'+T.book+'</h2><div id="info"></div><div class="catalog">'+units.map((u,i)=>card(i,i)).join('')+'</div>',true);
  modal.querySelectorAll('.card').forEach(el=>el.onclick=()=>showHero(+el.dataset.id));
  showHero(bookId);
}
function restart(){
  modal.close();state=startGame();commit('upgrade');
}
function results(result){
  const over=state.over;
  const row=(k,v)=>'<div class="topline"><span>'+T[k]+'</span><em>'+v+'</em></div>';
  const headline=over?(state.hp?T.clear:T.end):result.won?T.win:T.lose;
  dialog('<h2>'+headline+'</h2>'+(over?row('count',state.history.filter(Boolean).length+' / '+state.history.length):'')+
    (result?row('income',R.income)+row('interest',result.extra)+row('streak',result.bonus)+row('bonus',result.reward)+row('total',coin(result.income)):'')+
    row('left',state.hp+(result?.loss?' (−'+result.loss+')':''))+rankPanel()+'<div class="controls"><button class="primary" id="next">'+(over?T.again:T.next)+'</button></div>',false,true);
  bindRanks();
  $('next').onclick=over?restart:()=>modal.close();
  modal.onclose=()=>{modal.innerHTML='';modal.onclose=null};
}
function play(){
  if(fight || state.over)return;
  if(!count(state))return toast(T.empty);
  cancelDrag();select(-1);tone('go');
  lastPanel=-Infinity;
  fight=battle(state,emit);finished=false;accumulator=0;
  render();
}
function endBattle(result){
  finished=true;
  setTimeout(()=>{
    const receipt=settle(state,result);
    fight=null;effects=[];commit(receipt.won?'win':'lose');results(receipt);
  },R.resultDelay);
}
let last=performance.now(),accumulator=0;
function frame(now){
  const delta=Math.min((now-last)/1000,R.maxDelta)*R.speeds[speed];last=now;
  if(fight && !finished){
    accumulator+=delta;
    while(accumulator>=R.tick){
      accumulator-=R.tick;
      const result=fight.tick();
      if(result){endBattle(result);break}
    }
    updatePanel();
    $('play').textContent=T.fighting+' · '+Math.max(0,Math.ceil(R.seconds-fight.time));
  }
  if(modal.open && modal.classList.contains('book'))heroStage?.inspect(bookId,now);
  else draw(now,delta);
  requestAnimationFrame(frame);
}
document.title=T.title;
document.querySelectorAll('[data-t]').forEach(el=>el.textContent=T[el.dataset.t]);
$('logo').innerHTML=icon('star');
setButton('helpBtn','help','help',guide);setButton('bookBtn','book','book',book);
setButton('sound','volume','sound',()=>{sound=!sound;$('sound').innerHTML=icon(sound?'volume':'mute');tone('select')});
$('traits').onclick=()=>showTraits();
$('traitList').onclick=e=>{
  const button=e.target.closest('[data-trait]');
  if(button)showTraits(button.dataset.trait);
};
$('report').onclick=()=>{
  if(info.querySelector('.ranking'))return select(-1);
  openPanel(rankPanel(),true);
  bindRanks();
};
$('play').onclick=play;
$('speed').onclick=()=>{speed=(speed+1)%R.speeds.length;$('speed').textContent='× '+R.speeds[speed]};
$('roll').onclick=()=>{
  if(state.gold<R.reroll)return toast(T.poor);
  state.gold-=R.reroll;refresh(state);state.locked=false;commit();
};
$('lock').title=T.locktip;
$('lock').onclick=()=>{state.locked=!state.locked;commit()};
$('odds').title=T.odds;
$('xpBtn').onclick=()=>{
  if(state.gold<R.xpCost)return toast(T.poor);
  state.gold-=R.xpCost;gainXP(state,R.xpPack);commit('upgrade');
};
window.addEventListener('keydown',e=>{if(e.key==='Escape' && !modal.open)select(-1)});
window.addEventListener('resize',resize);
resize();render();save();if(state.over)results(null);
requestAnimationFrame(frame);
