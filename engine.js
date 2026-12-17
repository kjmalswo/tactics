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
function autoSlot(s,id){
  if(count(s)>=s.level)return -1;
  const melee=unit(id).range===1;
  const score=i=>(melee?1:-1)*Math.floor(i/R.columns)*R.columns+Math.abs(i%R.columns-Math.floor(R.columns/2));
  return range(half).filter(i=>!s.slots[i]).sort((a,b)=>score(a)-score(b))[0]??-1;
}
function sell(s,i){
  const p=s.slots[i];
  if(!p)return;
  s.gold+=price(p);
  s.slots[i]=null;
}
function buy(s,index){
  const id=s.shop[index];
  if(id==null)return;
  if(s.gold<unit(id).cost)return 'poor';
  const dst=autoSlot(s,id);
  const i=dst<0?s.slots.findIndex((v,i)=>!v && i>=half):dst;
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
function ranking(fighters){
  return fighters.filter(f=>!f.clone).map(({id,star,side,dealt})=>({id,star,side,dealt})).sort((a,b)=>b.dealt-a.dealt);
}
function settle(s,result){
  (s.reports??=[])[s.round]=result.ranking;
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
// Freeze each lineup at round start. Copies share bonuses but add no tiers.
function lineup(pieces){
  const traits={};
  for(const id of new Set(pieces.filter(Boolean).map(p=>p.id))){
    const u=units[id];
    if(!u)continue;
    for(const k of [u.origin,u.role])(traits[k]??=[]).push(id);
  }
  return traits;
}
const tier=n=>Math.max(0,n-R.synergyStart+1);
function bonuses(u,team){
  const out={};
  for(const key of [u.origin,u.role]){
    const level=tier(team[key]?.length??0);
    if(level)for(const [k,v] of Object.entries(DB.synergies[key].per))out[k]=v*level;
  }
  return out;
}
const factor=percent=>1+percent/100;
const boost=f=>(f.bonus.damage||0)+(f.bonus.ambush||0)+f.kills*(f.bonus.hunter||0);
const attackSpeed=f=>f.u.speed*factor((f.bonus.haste||0)+f.kills*(f.bonus.hunter||0));
function fighter(piece,pos,side,scale,team={}){
  const u=unit(piece.id), growth=R.growth[piece.star-1]*scale;
  const bonus=bonuses(u,team), max=Math.round(u.hp*growth*factor(bonus.health||0));
  const ad=Math.round(u.ad*growth*factor(u.range>1?bonus.ranged||0:0));
  const armor=u.armor+(bonus.resist||0),resistance=(u.resistance??u.armor)+(bonus.resist||0);
  return {...piece,pos,side,u,max,hp:max,ad,armor,resistance,bonus,growth,mp:u.start,
    shield:Math.round(max*(bonus.barrier||0)/100),kills:0,dealt:0,combo:0,streakTarget:null,
    wait:Math.random()*R.initiative,stun:0,giant:0,casting:0,from:pos,slide:0,swing:0,flash:0};
}
function battle(state, emit=()=>{}){
  const deployed=state.slots.slice(0,half);
  const teams=[lineup(deployed),lineup(state.enemy)];
  const fighters=state.enemy.map(p=>fighter(p,p.pos,1,p.id===units.length?1+state.round*R.creepGrowth:R.botScale,teams[1]));
  deployed.forEach((p,i)=>{if(p)fighters.push(fighter(p,i+half,0,1,teams[0]))});
  let time=0;
  const live=()=>fighters.filter(f=>f.hp>0 && (!f.clone || f.owner.hp>0));
  const byHP=(a,b)=>a.hp/a.max-b.hp/b.max;
  const around=(list,f,r)=>list.filter(t=>dist(f.pos,t.pos)<=r);
  function charge(t,amount){
    if(!t.clone)t.mp=Math.min(t.u.mana,t.mp+amount*factor(t.bonus.charge||0));
  }
  function hurt(f,t,raw,ignore=0,spell=false){
    if(!t.hp)return 0;
    const source=f.owner??f;
    const defense=spell?t.resistance:t.armor;
    const scale=factor(boost(source)+(spell?f.bonus.magic||0:0));
    const damage=Math.round(raw*scale*R.armorBase/(R.armorBase+defense*(1-ignore)));
    const absorbed=Math.min(t.shield,damage),actual=Math.min(t.hp,damage-absorbed);
    t.shield-=absorbed;
    t.hp-=actual;
    source.dealt+=actual+absorbed;
    if(!t.hp && !t.clone && source.bonus.hunter)source.kills=Math.min(R.killCap,source.kills+1);
    charge(t,R.manaHurt);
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
  function ambush(){
    const taken=new Set(fighters.map(t=>t.pos));
    // Resolve against original positions so opposing infiltrators do not chase each other.
    const starts=fighters.map(({pos,side})=>({pos,side}));
    for(const f of fighters.filter(t=>t.bonus.ambush)){
      const depth=p=>Math.floor(p/R.columns)*(f.side?-1:1);
      const targets=starts.filter(t=>t.side!==f.side).sort((a,b)=>depth(a.pos)-depth(b.pos)||dist(a.pos,f.pos)-dist(b.pos,f.pos));
      const spot=targets.flatMap(t=>near[t.pos].filter(j=>!taken.has(j)).sort((a,b)=>depth(a)-depth(b)))[0];
      if(spot!=null){
        taken.add(spot);
        relocate(f,spot,R.move);
      }
    }
  }
  function cast(f,enemies){
    const u=f.u, spellPower=factor(f.bonus.power||0), power=u.power*f.growth*spellPower;
    const reach=f.bonus.reach||0,targets=(u.count??1)+reach;
    const friends=live().filter(t=>t.side===f.side && !t.clone).sort(byHP);
    const target=enemies[0], far=enemies.at(-1);
    const area=t=>around(enemies,t,u.radius+reach);
    const strike=(t,p=power,source=f)=>{
      emit('spell',source,t,u,f);
      if(u.stun)t.stun=Math.max(t.stun,u.stun);
      return hurt(f,t,p,u.ignore,true);
    };
    const many=list=>list.forEach(t=>strike(t));
    const vacant=pos=>near[pos].filter(j=>!live().some(t=>t.pos===j));
    f.mp=0; f.wait=R.castDelay; f.casting=R.castDelay;
    emit('cast',f,f,u.skill);
    switch(u.effect){
      case 'war-machine':
        guard(f,u.shield*f.growth);
        many(area(target));break;
      case 'black-widow':strike(target);break;
      case 'hawkeye':many(enemies.slice(0,u.count));break;
      case 'falcon':many(area(far));break;
      case 'star-lord':
      case 'deadpool':
        for(let i=0;i<u.count && target.hp;i++)strike(target);
        if(u.ratio)heal(f,(f.max-f.hp)*u.ratio);
        break;
      case 'wong':friends.slice(0,targets).forEach(t=>guard(t,power));break;
      case 'bucky':strike(target,power+target.armor*u.armorRatio*f.growth);break;
      case 'shang-chi':{
        const group=area(f);
        for(let i=0;i<u.count;i++){
          const survivors=group.filter(t=>t.hp);
          if(!survivors.length)break;
          strike(survivors[i%survivors.length]);
        }
        break;
      }
      case 'captain-america':
      case 'thor':{
        let last=f;
        const rest=enemies.slice();
        for(let i=0;i<u.count && rest.length;i++){
          rest.sort((a,b)=>dist(last.pos,a.pos)-dist(last.pos,b.pos));
          const next=rest.shift();
          strike(next,power*(u.falloff??1)**i,last);
          last=next;
        }
        if(u.shield){emit('spell',last,f,u,f);guard(f,u.shield*f.growth)}
        break;
      }
      case 'black-panther':{
        const mark=enemies.slice().sort(byHP).find(t=>dist(t.pos,f.pos)===1 || vacant(t.pos).length);
        if(dist(mark.pos,f.pos)>1)relocate(f,vacant(mark.pos)[0],R.castDelay);
        strike(mark,power+(mark.max-mark.hp)*u.ratio);break;
      }
      case 'ant-man':
        f.giant=u.duration;guard(f,u.shield*f.growth);many(area(f));break;
      case 'venom':heal(f,strike(target)*u.ratio);break;
      case 'spider-man':{
        const spot=vacant(f.pos).sort((a,b)=>dist(a,far.pos)-dist(b,far.pos))[0];
        strike(far);
        if(far.hp && spot!=null && dist(f.pos,far.pos)>1)relocate(far,spot,Math.max(far.wait,R.move));
        break;
      }
      case 'vision':
      case 'iron-man':{
        const [x,y]=plane(f.pos),[a,b]=plane(target.pos),dx=a-x,dy=b-y;
        for(const t of enemies){
          const [tx,ty]=plane(t.pos);
          if((tx-x)*dx+(ty-y)*dy>0 && Math.abs((tx-x)*dy-(ty-y)*dx)<=u.width*Math.hypot(dx,dy)){
            strike(t,power+(t===target?(u.bonus??0)*f.growth:0));
          }
        }break;
      }
      case 'hulk':{
        const group=area(f);
        many(group);heal(f,u.heal*f.growth*group.length);break;
      }
      case 'loki':{
        many(enemies.slice(0,targets));
        const old=fighters.find(t=>t.owner===f);
        if(old)old.hp=0;
        const pos=vacant(f.pos).sort((a,b)=>dist(a,target.pos)-dist(b,target.pos))[0];
        if(pos!=null){
          const image=fighter({id:f.id,star:f.star},pos,f.side,1);
          image.max=image.hp=Math.round(f.max*u.copyHP);
          image.ad=Math.round(f.ad*u.copyAD);
          image.mp=0;image.clone=true;image.owner=f;
          if(old)fighters[fighters.indexOf(old)]=image;
          else fighters.push(image);
          emit('spell',f,image,u);
        }
        break;
      }
      case 'scarlet-witch':{
        const group=enemies.map(area).sort((a,b)=>b.length-a.length)[0];
        group.forEach(t=>{strike(t);t.mp=Math.floor(t.mp*(1-u.drain))});break;
      }
      case 'doctor-strange':
        friends.slice(0,targets).forEach(t=>heal(t,(t.max-t.hp)*u.ratio*spellPower));
        many(enemies.slice(0,targets));break;
      case 'burst':many(area(target));break;
      default:throw new Error(u.effect);
    }
  }
  let nextRecovery=R.recoveryInterval;
  function tick(){
    if(!time)ambush();
    time+=R.tick;
    if(time>=nextRecovery){
      nextRecovery+=R.recoveryInterval;
      for(const t of live()){
        if(t.bonus.regen && t.hp<t.max)heal(t,t.max*t.bonus.regen/100);
        if(t.bonus.mana)charge(t,t.bonus.mana);
      }
    }
    for(const f of live().sort((a,b)=>a.wait-b.wait)){
      for(const k of ['wait','slide','stun','flash','swing','giant','casting'])f[k]=Math.max(0,f[k]-R.tick);
      if(!f.hp || (f.clone && !f.owner.hp) || f.stun || f.wait)continue;
      const enemies=live().filter(t=>t.side!==f.side).sort((a,b)=>dist(f.pos,a.pos)-dist(f.pos,b.pos));
      if(!enemies.length)break;
      const t=enemies[0];
      if(dist(f.pos,t.pos)>f.u.range){stepToward(f,enemies);continue}
      f.swing=R.swingTime;
      if(f.mp>=f.u.mana){cast(f,enemies);continue}
      emit('attack',f,t,f.u);
      if(f.bonus.combo){
        f.combo=f.streakTarget===t?Math.min(f.combo+1,R.comboCap):0;
        f.streakTarget=t;
      }
      const crit=f.bonus.crit && Math.random()*100<f.bonus.crit;
      const basic=f.ad*(f.giant?f.u.multiplier:1)*factor(f.combo*(f.bonus.combo||0));
      hurt(f,t,basic*(crit?R.critMultiplier:1));
      charge(f,R.manaHit);
      f.wait=1/attackSpeed(f);
    }
    for(const t of fighters)if(t.clone && !t.owner.hp)t.hp=0;
    const left=live().filter(f=>f.side && !f.clone).length;
    if(!left || !live().some(f=>!f.side) || time>=R.seconds)return {win:!left,left,ranking:ranking(fighters)};
  }
  return {fighters,teams,tick,get time(){return time}};
}
