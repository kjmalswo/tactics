'use strict';
const DB = window.GAME_DB, R = DB.rules, units = DB.units, rounds = DB.rounds;
const half = R.columns * R.halfRows, field = half * 2;
const unit = id => units[id] ?? DB.creep;
const pick = list => list[Math.floor(Math.random() * list.length)];
const roster = cost => units.map((u,i)=>i).filter(i=>units[i].cost===cost);
const count = state => state.slots.slice(0,half).filter(Boolean).length;
const price = piece => unit(piece.id).cost * R.merge ** (piece.star-1);
const range = n => Array.from({length:n},(_,i)=>i);
const odds = state => R.odds[state.level];
function refresh(state) {
  state.shop = range(R.offers).map(()=>{
    let value = Math.random()*odds(state).reduce((a,b)=>a+b);
    const tier = odds(state).findIndex(weight=>(value-=weight)<0)+1;
    return pick(roster(tier));
  });
}
function enemy(state) {
  const spec = rounds[state.round];
  const team = spec.team ?? Array(spec.creep).fill(0);
  const used = new Set();
  const positions = range(half);
  state.enemy = team.map((cost,i)=>{
    const pool = roster(cost);
    const id = pick(pool.filter(j=>!used.has(j))) ?? pick(pool) ?? units.length;
    used.add(id);
    const front = unit(id).range === 1;
    const score = j => (front ? -1 : 1)*Math.floor(j/R.columns)*R.columns+Math.abs(j%R.columns-Math.floor(R.columns/2));
    positions.sort((a,b)=>score(a)-score(b));
    return {id,star:i<spec.elite?2:1,pos:positions.shift()};
  });
}
function startGame(){
  const state = {level:R.level,gold:R.gold,xp:0,hp:R.health,streak:0,round:0,locked:false,
    slots:Array(half+R.bench).fill(null),over:false,history:[]};
  state.slots[Math.floor(R.columns/2)]={id:pick(roster(R.startCost)),star:1};
  refresh(state);
  enemy(state);
  return state;
}
function gainXP(s, amount){
  if(s.level===R.maxLevel)return;
  s.xp+=amount;
  while(s.level<R.maxLevel && s.xp>=R.levelXP[s.level]){
    s.xp-=R.levelXP[s.level++];
  }
  if(s.level===R.maxLevel)s.xp=0;
}
function combine(slots, piece){
  while(piece.star<R.growth.length){
    const same=range(slots.length).filter(i=>slots[i]?.id===piece.id && slots[i].star===piece.star);
    if(same.length<R.merge)return;
    for(const i of same.slice(0,R.merge))slots[i]=null;
    piece={id:piece.id,star:piece.star+1};
    slots[same[0]]=piece;
  }
}
function buy(s,index){
  const id=s.shop[index];
  if(id==null)return;
  if(s.gold<unit(id).cost)return 'poor';
  const i=s.slots.findIndex((v,i)=>!v && i>=half);
  const piece={id,star:1};
  if(i<0 && s.slots.filter(v=>v?.id===id && v.star===1).length<R.merge-1)return 'full';
  s.slots[i<0?s.slots.length:i]=piece;
  combine(s.slots,piece);
  s.slots.length=half+R.bench;
  s.gold-=unit(id).cost;
  s.shop[index]=null;
}
function move(s,a,b){
  if(!s.slots[a] || b<0 || b>=s.slots.length)return;
  if(a>=half && b<half && !s.slots[b] && count(s)>=s.level)return 'limit';
  [s.slots[a],s.slots[b]]=[s.slots[b],s.slots[a]];
}
const interest=s=>Math.min(R.maxInterest,Math.floor(s.gold/R.interestEvery));
function settle(s,result){
  const won=result.win;
  s.streak=(won?1:-1)*((won===(s.streak>0)?Math.abs(s.streak):0)+1);
  const bonus=Math.min(R.maxStreak,Math.floor(Math.abs(s.streak)/R.streakEvery));
  const reward=won?(rounds[s.round].creep?R.creepBonus:R.winBonus):0;
  const extra=interest(s), income=R.income+extra+bonus+reward;
  const loss=won?0:R.lossBase+Math.floor(s.round/R.lossStep)+result.left;
  s.gold+=income;
  s.hp=Math.max(0,s.hp-loss);
  s.history.push(won);
  s.over=!s.hp || s.round===rounds.length-1;
  if(!s.over){
    s.round++;
    gainXP(s,R.passiveXP);
    if(!s.locked)refresh(s);
    s.locked=false;
    enemy(s);
  }
  return {won,income,extra,bonus,reward,loss};
}
// Odd-row offset board. Distances and paths use cube coordinates.
const coords=range(field).map(i=>{
  const r=Math.floor(i/R.columns),q=i%R.columns-Math.floor(r/2);
  return [q,r,-q-r];
});
const dist=(i,j)=>Math.max(...coords[i].map((v,k)=>Math.abs(v-coords[j][k])));
const near=coords.map((_,i)=>range(field).filter(j=>dist(i,j)===1));
const plane=i=>[coords[i][0]+coords[i][1]/2,coords[i][1]*Math.sqrt(3)/2];
function fighter(piece,pos,side,scale){
  const u=unit(piece.id), growth=R.growth[piece.star-1]*scale;
  const max=Math.round(u.hp*growth);
  return {...piece,pos,side,u,max,hp:max,ad:Math.round(u.ad*growth),growth,mp:u.start,shield:0,
    wait:Math.random()*R.initiative,stun:0,haste:0,buff:1,from:pos,slide:0,swing:0,flash:0};
}
function battle(state, emit=()=>{}){
  const fighters=state.enemy.map(p=>fighter(p,p.pos,1,p.id===units.length?1+state.round*R.creepGrowth:R.botScale));
  state.slots.slice(0,half).forEach((p,i)=>{if(p)fighters.push(fighter(p,i+half,0,1))});
  let time=0;
  const live=()=>fighters.filter(f=>f.hp>0);
  const byHP=(a,b)=>a.hp/a.max-b.hp/b.max;
  const around=(list,f,r)=>list.filter(t=>dist(f.pos,t.pos)<=r);
  function hurt(f,t,raw){
    const damage=Math.round(raw*R.armorBase/(R.armorBase+t.u.armor));
    const actual=Math.min(t.hp,Math.max(0,damage-t.shield));
    t.shield=Math.max(0,t.shield-damage);
    t.hp-=actual;
    t.mp=Math.min(t.u.mana,t.mp+R.manaHurt);
    t.flash=R.hitTime;
    emit('hit',f,t,actual);
    return actual;
  }
  function heal(t,h){
    const a=Math.min(t.max-t.hp,Math.round(h));
    t.hp+=a;
    emit('heal',t,t,a);
  }
  function guard(t,h){
    t.shield+=Math.round(h);
    emit('guard',t,t,Math.round(h));
  }
  function relocate(f,pos,delay){
    f.from=f.pos; f.pos=pos; f.slide=R.move; f.wait=delay;
  }
  function stepToward(f,enemies){
    const taken=new Set(live().map(t=>t.pos));
    const queue=[{pos:f.pos}],seen=new Set([f.pos]);
    for(const node of queue){
      if(node.first!=null && enemies.some(t=>dist(node.pos,t.pos)<=f.u.range)){
        relocate(f,node.first,R.move);
        return;
      }
      const score=i=>dist(i,enemies[0].pos);
      for(const j of near[node.pos].slice().sort((a,b)=>score(a)-score(b))){
        if(!taken.has(j) && !seen.has(j)){
          seen.add(j);
          queue.push({pos:j,first:node.first??j});
        }
      }
    }
    f.wait=R.move;
  }
  function cast(f,enemies){
    const u=f.u, power=u.power*f.growth;
    const friends=live().filter(t=>t.side===f.side).sort(byHP);
    const target=enemies[0];
    const buff=t=>{t.haste=u.duration;t.buff=u.buff??u.power;};
    const strike=(t,p=power,source=f)=>{
      emit('spell',source,t,u);
      if(u.duration && u.effect!=='sky')t.stun=Math.max(t.stun,u.duration);
      return hurt(f,t,p);
    };
    const area=(t,list)=>around(list,t,u.radius);
    const many=list=>list.forEach(t=>strike(t));
    const close=enemies.slice(0,u.count);
    const weak=friends.slice(0,u.count);
    f.mp=0; f.wait=R.castDelay;
    emit('cast',f,f,u.skill);
    switch(u.effect){
      case 'quake':guard(f,u.shield*f.growth);many(area(f,enemies));break;
      case 'volley':many(close);break;
      case 'burst':many(area(target,enemies));break;
      case 'drain':heal(f,strike(target)*u.ratio);break;
      case 'heal':weak.forEach(t=>heal(t,power));break;
      case 'stun':strike(target);break;
      case 'boost':buff(f);break;
      case 'ward':weak.forEach(t=>guard(t,power));break;
      case 'roar':many(area(f,enemies));break;
      case 'execute':
      case 'jump':{
        const mark=u.effect==='jump'?enemies.at(-1):enemies.slice().sort(byHP)[0];
        const spot=near[mark.pos].filter(j=>!live().some(t=>t.pos===j)).sort((a,b)=>f.side?b-a:a-b)[0];
        if(spot!=null)relocate(f,spot,R.castDelay);
        strike(mark,power+(mark.max-mark.hp)*(u.ratio??0));break;
      }
      case 'chain':{
        let last=f;
        const rest=enemies.slice();
        for(let i=0;i<u.count && rest.length;i++){
          rest.sort((a,b)=>dist(last.pos,a.pos)-dist(last.pos,b.pos));
          const next=rest.shift();
          strike(next,power*u.falloff**i,last);
          last=next;
        }break;
      }
      case 'tree':guard(f,power);heal(f,(f.max-f.hp)*u.ratio);break;
      case 'spin':{
        const group=area(f,enemies);
        many(group);heal(f,u.heal*f.growth*group.length);break;
      }
      case 'pierce':{
        const [x,y]=plane(f.pos),[a,b]=plane(target.pos),dx=a-x,dy=b-y;
        many(enemies.filter(t=>{
          const [tx,ty]=plane(t.pos);
          return (tx-x)*dx+(ty-y)*dy>0 && Math.abs((tx-x)*dy-(ty-y)*dx)<=u.width*Math.hypot(dx,dy);
        }));break;
      }
      case 'stars':strike(target);if(enemies.length>1)strike(enemies.at(-1));break;
      case 'frost':guard(f,u.shield*f.growth);many(close);break;
      case 'bloom':weak.forEach(t=>{heal(t,power);buff(t)});break;
      case 'dawn':{
        const group=area(f,enemies);
        guard(f,u.shield*f.growth*group.length);many(group);break;
      }
      case 'void':many(enemies.map(t=>area(t,enemies)).sort((a,b)=>b.length-a.length)[0]);break;
      case 'sky':many(enemies);buff(f);break;
    }
  }
  function tick(){
    time+=R.tick;
    for(const f of live().sort((a,b)=>a.wait-b.wait)){
      for(const k of ['wait','slide','stun','flash','swing','haste'])f[k]=Math.max(0,f[k]-R.tick);
      if(!f.hp || f.stun || f.wait)continue;
      const enemies=live().filter(t=>t.side!==f.side).sort((a,b)=>dist(f.pos,a.pos)-dist(f.pos,b.pos));
      if(!enemies.length)break;
      const t=enemies[0];
      if(dist(f.pos,t.pos)>f.u.range){stepToward(f,enemies);continue}
      f.swing=R.swingTime;
      if(f.mp>=f.u.mana){cast(f,enemies);continue}
      emit('attack',f,t,f.u);
      hurt(f,t,f.ad);
      f.mp=Math.min(f.u.mana,f.mp+R.manaHit);
      f.wait=1/(f.u.speed*(f.haste?f.buff:1));
    }
    const left=live().filter(f=>f.side).length;
    if(!left || !live().some(f=>!f.side) || time>=R.seconds)return {win:!left,left};
  }
  return {fighters,tick,get time(){return time}};
}
