'use strict';
const DB = window.GAME_DB, R = DB.rules, units = DB.units, rounds = DB.rounds;
const half = R.columns * R.halfRows, field = half * 2;
const catalog=units.concat(DB.creep,DB.bosses,DB.sentry);
const unit = id => catalog[id] ?? DB.creep;
const effectiveAD=f=>Math.round(f.ad*factor(-(f.curse||0)));
const effectivePower=f=>factor(f.bonus.power||0)*factor(-(f.curse||0));
const controlDuration=(f,seconds)=>seconds*factor(-(f.u.passive?.control||0));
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
  const spec=rounds[state.round];
  if(spec.boss){
    state.enemy=[{id:catalog.indexOf(pick(DB.bosses)),pos:spec.pos,star:spec.star}];
    return;
  }
  state.enemy=spec.team.map(({model,pos,star,gear=[]})=>({
    id:model===DB.creep.model?units.length:units.findIndex(u=>u.model===model),
    pos,star,gear:[...gear]
  }));
}
const items=DB.items,itemKeys=Object.keys(items);
const materials=itemKeys.filter(k=>items[k].stat);
const recipes=itemKeys.filter(k=>items[k].recipe);
const relics=itemKeys.filter(k=>items[k].relic);
function initBag(s){
  // Keep existing crafted equipment and its stats when loading older saves.
  const migrate=key=>R.legacyGear[key]??key;
  if(s.bag)s.bag=s.bag.map(migrate);
  for(const p of [...(s.slots??[]),...(s.enemy??[])])if(p?.gear)p.gear=p.gear.map(migrate);
  // The creep portrait follows the last hero in every roster.
  const oldCreep=s.rosterSize??R.previousRosterSize;
  if(oldCreep!==units.length){
    for(const p of [...(s.enemy??[]),...(s.reports??[]).flat()]){
      if(p?.id===oldCreep)p.id=units.length;
    }
  }
  s.rosterSize=units.length;
  if(s.over && s.hp>0 && s.history?.[s.round] && rounds[s.round+1]?.boss){
    s.over=false;
    s.round++;
    enemy(s);
  }
  if(!s.bag){
    const pair=items[pick(recipes)].recipe;
    s.bag=[...pair,pick(materials.filter(k=>!pair.includes(k)))];
  }
  return s;
}
function unownedRelics(s){
  const owned=new Set([...s.bag,...s.slots.flatMap(p=>p?.gear??[])]);
  return relics.filter(k=>!owned.has(k));
}
function rewardItems(s,won){
  const number=s.round+1;
  const chance=rounds[s.round].creep?R.creepMaterialChance:R.materialChance;
  const loot=Math.random()*100<chance?[pick(materials)]:[];
  s.bag.push(...loot);
  if(won && R.relicRounds.includes(number) && !s.pendingRelics && !(s.relicRolls??=[]).includes(number)){
    s.relicRolls.push(number);
    if(Math.random()*100<R.relicChance){
      const pool=unownedRelics(s),choices=[];
      while(pool.length && choices.length<R.relicOptions){
        choices.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
      }
      if(choices.length)s.pendingRelics=choices;
    }
  }
  return loot;
}
function claimRelic(s,key){
  if(!s.pendingRelics?.includes(key) || !unownedRelics(s).includes(key))return false;
  s.bag.push(key);
  delete s.pendingRelics;
  return true;
}
function recipeLeft(bag,key){
  const recipe=items[key]?.recipe;
  if(!recipe)return null;
  const left=bag.slice();
  for(const k of recipe){
    const i=left.indexOf(k);
    if(i<0)return null;
    left.splice(i,1);
  }
  return left;
}
function craft(s,key){
  const rest=recipeLeft(s.bag,key);
  if(!rest)return false;
  s.bag=[...rest,key];
  return true;
}
function equip(s,index,key){
  const p=s.slots[index],slot=s.bag.indexOf(key);
  if(!p || slot<0 || !items[key])return false;
  const gear=(p.gear??=[]);
  if(gear.length>=R.gearSlots || gear.includes(key))return false;
  s.bag.splice(slot,1);gear.push(key);
  return true;
}
function unequip(s,index,key){
  const gear=s.slots[index]?.gear,i=gear?.indexOf(key)??-1;
  if(i<0)return false;
  s.bag.push(...gear.splice(i,1));
  return true;
}
function loadout(p){
  const stats={},gear={};
  for(const k of p.gear??[]){
    gear[k]=items[k];
    for(const part of items[k].recipe??[k]){
      const {stat,value}=items[part];
      if(stat)stats[stat]=(stats[stat]||0)+value;
    }
  }
  if(p.souls){
    stats.hp=(stats.hp||0)+p.souls*items.soul.hp;
    stats.ad=(stats.ad||0)+p.souls*items.soul.ad;
  }
  return {stats,gear};
}
function startGame(){
  const state = {rosterSize:units.length,level:R.level,gold:R.gold,xp:0,hp:R.health,streak:0,round:0,locked:false,
    slots:Array(half+R.bench).fill(null),over:false,history:[]};
  state.slots[Math.floor(R.columns/2)]={id:pick(roster(R.startCost)),star:1};
  refresh(state);
  enemy(state);
  return initBag(state);
}
function gainXP(s, amount){
  if(s.level===R.maxLevel)return;
  s.xp+=amount;
  while(s.level<R.maxLevel && s.xp>=R.levelXP[s.level]){
    s.xp-=R.levelXP[s.level++];
  }
  if(s.level===R.maxLevel)s.xp=0;
}
function combine(slots,piece,bag){
  while(piece.star<R.growth.length){
    const same=range(slots.length).filter(i=>slots[i]?.id===piece.id && slots[i].star===piece.star);
    if(same.length<R.merge)return;
    const gear=[];
    let souls=0;
    for(const i of same.slice(0,R.merge)){
      souls+=slots[i].souls||0;
      for(const k of slots[i].gear??[]){
        if(gear.includes(k) || gear.length>=R.gearSlots)bag.push(k);
        else gear.push(k);
      }
      slots[i]=null;
    }
    piece={id:piece.id,star:piece.star+1,gear,souls};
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
  s.bag.push(...(p.gear??[]));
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
  combine(s.slots,piece,s.bag);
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
  s.history[s.round]=won;
  s.over=!s.hp || (won && s.round===rounds.length-1);
  for(const {slot,gain} of result.souls??[]){
    const p=s.slots[slot];
    if(p)p.souls=(p.souls||0)+gain;
  }
  const cleared=s.over && won;
  const loot=cleared?[]:rewardItems(s,won);
  const xp=!cleared && s.level<R.maxLevel?R.passiveXP:0;
  gainXP(s,xp);
  if(!s.over){
    if(won){s.round++;enemy(s)}
    if(!s.locked)refresh(s);
    s.locked=false;
  }
  return {won,income,extra,bonus,reward,loss,loot,xp};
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
const rosterByTrait=lineup(units.map((_,id)=>({id})));
const fullTrait=(key,n)=>n===rosterByTrait[key]?.length;
const tier=(key,n)=>Math.max(0,n-R.synergyStart+1)+(fullTrait(key,n)?R.fullSynergyBonus:0);
function bonuses(u,team){
  const out={};
  for(const key of [u.origin,u.role]){
    const level=tier(key,team[key]?.length??0);
    if(level)for(const [k,v] of Object.entries(DB.synergies[key].per))out[k]=v*level;
  }
  return out;
}
const factor=percent=>1+percent/100;
const boost=f=>(f.bonus.damage||0)+(f.bonus.ambush||0)+Math.min(f.kills,R.killCap)*(f.bonus.hunter||0)
  +f.powerBonus+f.energy*items.rings.gain;
const critChance=f=>Math.min(100,(f.bonus.crit||0)+(f.gearFx.target?Math.min(f.combo,items.target.cap)*items.target.gain:0));
const propulsion=f=>f.gearFx.falcon?Math.min(items.falcon.cap,f.kills)*items.falcon.haste:0;
const spellDamageBonus=f=>(f.bonus.magic||0)+(f.gearFx.amplifier?.magic||0)+(f.gearFx.mindStone?.magic||0);
function attackSpeed(f){
  const haste=(f.bonus.haste||0)+Math.min(f.kills,R.killCap)*(f.bonus.hunter||0)+propulsion(f)
    +(f.overdrive?items.quantum.haste:0)+(f.gearFx.nano?items.nano.haste*(1-f.hp/f.max):0);
  return f.u.speed*factor(haste)*factor(f.slowTime?-items.web.slow:0);
}
function fighter(piece,pos,side,scale,team={}){
  const u=unit(piece.id), growth=R.growth[piece.star-1]*scale;
  const {stats,gear}=loadout(piece),bonus=bonuses(u,team);
  for(const k of ['haste','crit','power'])if(stats[k])bonus[k]=(bonus[k]||0)+stats[k];
  const max=Math.round((u.hp*growth+(stats.hp||0))*factor(bonus.health||0));
  const ad=Math.round((u.ad*growth+(stats.ad||0))*factor(u.range>1?bonus.ranged||0:0));
  const armor=u.armor+(bonus.resist||0)+(stats.armor||0);
  const resistance=(u.resistance??u.armor)+(bonus.resist||0)+(stats.resistance||0);
  const timers={};
  for(const [k,v] of Object.entries(gear))if(v.period)timers[k]=v.period;
  return {...piece,pos,slot:pos-half,side,u,max,hp:max,ad,armor,resistance,bonus,growth,mp:Math.min(u.mana,u.start+(stats.mana||0)),
    gearFx:gear,timers,burns:new Map(),hits:0,stored:0,soulsEarned:0,powerBonus:0,energy:0,small:0,overdrive:0,slowTime:0,
    shield:Math.round(max*(bonus.barrier||0)/100),kills:0,dealt:0,combo:0,streakTarget:null,
    wait:Math.random()*R.initiative,stun:0,giant:0,casting:0,from:pos,slide:0,swing:0,flash:0};
}
function battle(state, emit=()=>{}){
  const deployed=state.slots.slice(0,half);
  const teams=[lineup(deployed),lineup(state.enemy)];
  const fighters=state.enemy.map(p=>fighter(p,p.pos,1,rounds[state.round].scale,teams[1]));
  deployed.forEach((p,i)=>{if(p)fighters.push(fighter(p,i+half,0,1,teams[0]))});
  let time=0;
  const live=()=>fighters.filter(f=>f.hp>0 && (!f.clone || f.owner.hp>0));
  const byHP=(a,b)=>a.hp/a.max-b.hp/b.max;
  const around=(list,f,r)=>list.filter(t=>dist(f.pos,t.pos)<=r);
  function charge(t,amount){
    if(!t.clone && !t.u.summon)t.mp=Math.min(t.u.mana,t.mp+amount*factor(t.bonus.charge||0));
  }
  function foes(f){
    return live().filter(t=>t.side!==f.side);
  }
  function teleport(f,escape){
    const enemies=foes(f),occupied=new Set(live().map(t=>t.pos));
    if(!enemies.length)return;
    const choices=range(field).filter(i=>!occupied.has(i)).map(pos=>{
      const nearest=Math.min(...enemies.map(t=>dist(t.pos,pos)));
      const threats=enemies.filter(t=>dist(t.pos,pos)<=t.u.range).length;
      return {pos,nearest,threats};
    }).filter(v=>escape || v.nearest<=f.u.range);
    choices.sort((a,b)=>a.threats-b.threats || b.nearest-a.nearest || dist(a.pos,f.pos)-dist(b.pos,f.pos));
    if(choices.length){
      f.slide=0;f.from=f.pos=choices[0].pos;
      emit('cast',f,f,(escape?items.space:items.sling).name);
    }
  }
  function blockControl(f){
    if(!f.gearFx.cloak || f.cloakUsed)return false;
    f.cloakUsed=true;
    emit('cast',f,f,items.cloak.name);
    return true;
  }
  function onKill(f){
    f.kills++;
    if(f.gearFx.soul){
      f.soulsEarned++;
      f.max+=items.soul.hp;f.ad+=items.soul.ad;
      if(f.hp)f.hp+=items.soul.hp;
    }
  }
  function hurt(f,t,raw,ignore=0,kind='basic'){
    if(!t.hp)return 0;
    const source=f.owner??f,atk=f.gearFx,def=t.gearFx;
    if(def.reality && Math.random()*100<def.reality.chance){
      emit('cast',t,t,def.reality.name);
      return 0;
    }
    const spell=kind==='spell',magic=spell || kind==='energy';
    const defense=magic?t.resistance:t.armor;
    const pierce=!magic && atk.blade?atk.blade.pierce:0;
    const spellBonus=spellDamageBonus(f);
    const scale=factor(boost(source)+(spell?spellBonus:0));
    const reduction=(t.small?factor(-def.pym.reduce):1)*factor(-(t.u.passive?.reduction||0));
    const damage=Math.round(raw*scale*reduction*R.armorBase/(R.armorBase+defense*(1-ignore)*factor(-pierce)));
    const absorbed=Math.min(t.shield,damage),actual=Math.min(t.hp,damage-absorbed);
    t.shield-=absorbed;t.hp-=actual;
    source.dealt+=actual+absorbed;
    if(def.wakanda)t.stored+=actual;
    const revived=!t.hp && def.time && !t.revived;
    if(revived){
      t.revived=true;t.stun=t.slowTime=0;t.burns.clear();
      t.hp=Math.round(t.max*def.time.restore/100);
      emit('cast',t,t,def.time.name);
    }
    if(!t.hp && t.master)updateArmor();
    if(!t.hp && t===boss)for(const drone of fighters)if(drone.master===t)drone.hp=0;
    if(!t.hp && !t.clone)onKill(source);
    if(t.hp && def.gamma && !t.enraged && t.hp*100<=t.max*def.gamma.low){
      t.enraged=true;t.max+=def.gamma.hp;t.hp+=def.gamma.hp;t.ad+=def.gamma.ad;
      emit('cast',t,t,def.gamma.name);
    }
    if(t.hp && def.space && !t.escaped && t.hp*100<=t.max*def.space.low){
      t.escaped=true;teleport(t,true);
    }
    if(spell && !revived && t.hp && atk.dark)t.burns.set(f,{remaining:atk.dark.duration,next:time+R.recoveryInterval});
    charge(t,R.manaHurt);
    t.flash=R.hitTime;
    emit('hit',f,t,actual);
    return actual;
  }
  function blast(f,item,kind='energy'){
    for(const t of around(foes(f),f,item.radius))hurt(f,t,item.damage,0,kind);
  }
  function pulse(f){
    const eq=f.gearFx;
    for(const [attacker,burn] of f.burns){
      if(time<burn.next)continue;
      burn.next+=R.recoveryInterval;
      hurt(attacker,f,items.dark.damage,0,'energy');
      if(--burn.remaining<=0)f.burns.delete(attacker);
      if(!f.hp)return;
    }
    if(eq.wakanda && f.stored>=eq.wakanda.threshold){
      f.stored-=eq.wakanda.threshold;
      blast(f,eq.wakanda);
    }
    for(const k of Object.keys(f.timers)){
      if(time<f.timers[k])continue;
      f.timers[k]+=eq[k].period;
      if(k==='reactor')charge(f,eq[k].gain);
      if(k==='shield')guard(f,eq[k].amount);
      if(k==='pulse')blast(f,eq[k]);
      if(k==='power')f.powerBonus+=eq[k].gain;
    }
  }
  function stackRings(f){
    if(f.gearFx.rings)f.energy=Math.min(items.rings.cap,f.energy+1);
  }
  function afterSpell(f){
    const eq=f.gearFx;
    if(eq.quantum)f.overdrive=eq.quantum.duration;
    if(eq.ward)guard(f,eq.ward.amount);
    if(eq.storm)blast(f,eq.storm,'physical');
  }
  function basicAttack(f,t){
    const eq=f.gearFx;
    f.hits++;
    stackRings(f);
    f.combo=t===f.streakTarget?Math.min(f.combo+1,Math.max(R.comboCap,items.target.cap)):0;
    f.streakTarget=t;
    const crit=critChance(f);
    const critical=crit>0 && Math.random()*100<crit;
    const basic=effectiveAD(f)*(f.giant?f.u.multiplier:1)*factor(Math.min(f.combo,R.comboCap)*(f.bonus.combo||0));
    const dealt=hurt(f,t,basic*(critical?R.critMultiplier:1));
    if(eq.symbiote && dealt)heal(f,dealt*eq.symbiote.leech/100);
    if(eq.arm && f.hits<=eq.arm.cap)f.ad+=eq.arm.gain;
    if(eq.plasma && f.hits%eq.plasma.every===0)hurt(f,t,eq.plasma.damage,0,'energy');
    if(t.hp && eq.web && f.hits%eq.web.every===0 && !blockControl(t)){
      t.slowTime=controlDuration(t,eq.web.duration);
      t.wait=Math.max(t.wait,t.swing?1/attackSpeed(t):0);
    }
    if(eq.hammer && Math.random()*100<eq.hammer.chance){
      const remaining=foes(f);
      let last=t;
      for(let j=0;j<eq.hammer.count && remaining.length;j++){
        remaining.sort((a,b)=>dist(last.pos,a.pos)-dist(last.pos,b.pos));
        const victim=remaining.shift();
        emit('spell',last,victim,units.find(u=>u.effect==='thor'),f);
        hurt(f,victim,eq.hammer.damage,0,'energy');
        last=victim;
      }
    }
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
    f.from=f.pos; f.pos=pos; f.slide=f.moveTime=R.move/factor(propulsion(f)); f.wait=delay;
  }
  function stepToward(f,enemies){
    const taken=new Set(live().map(t=>t.pos));
    const queue=[{pos:f.pos}],seen=new Set([f.pos]);
    for(const node of queue){
      if(node.first!=null && enemies.some(t=>dist(node.pos,t.pos)<=f.u.range)){
        relocate(f,node.first,R.move/factor(propulsion(f)));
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
  const boss=fighters.find(t=>t.u.boss);
  const spec=rounds[state.round];
  function freeCells(f){
    const occupied=new Set(live().map(t=>t.pos));
    return range(field).filter(i=>!occupied.has(i)).sort((a,b)=>dist(f.pos,a)-dist(f.pos,b));
  }
  function reinforce(f,cells){
    for(const cell of cells){
      const free=freeCells(f);
      const pos=free.includes(cell)?cell:free[0];
      if(pos==null)break;
      const drone=fighter({id:catalog.indexOf(DB.sentry),star:spec.star},pos,f.side,1);
      drone.master=f;
      fighters.push(drone);
      emit('spell',f,drone,{effect:'summon',light:f.u.light});
    }
    updateArmor();
  }
  function updateArmor(){
    if(boss?.u.passive.effect==='legion'){
      boss.armor=boss.u.armor+boss.u.passive.armor*live().filter(t=>t.master===boss).length;
    }
  }
  function prime(f){
    const skill=f.u.ultimate;
    let cells=range(field);
    if(skill.effect==='rebuild')cells=freeCells(f).slice(0,skill.count);
    if(skill.effect==='collapse'){
      const centers=foes(f).sort((a,b)=>b.hp-a.hp).slice(0,skill.count);
      cells=cells.filter(i=>centers.some(t=>dist(i,t.pos)<=skill.radius));
    }
    f.warning={cells,remaining:spec.warning};
    f.ultimateUsed=true;
    f.slide=0;
  }
  function bossCast(f,enemies,skill,cells){
    const passive=f.u.passive;
    if(passive.gain)f.bonus.power=(f.bonus.power||0)+passive.gain;
    const multiplier=factor(f.bonus.power||0);
    f.casting=f.wait=R.castDelay;f.mp=0;
    emit('cast',f,f,skill.name);
    const fx={effect:skill.effect,light:f.u.light};
    function hit(t,kind='spell'){
      emit('spell',f,t,fx);
      if(skill.stun && !blockControl(t))t.stun=Math.max(t.stun,skill.stun);
      hurt(f,t,skill.power*multiplier,0,kind);
    }
    switch(skill.effect){
      case 'sweep':
      case 'beam':{
        const [x,y]=plane(f.pos),[a,b]=plane(enemies[0].pos);
        const dx=a-x,dy=b-y,len=Math.hypot(dx,dy);
        for(const t of enemies){
          const [tx,ty]=plane(t.pos),px=tx-x,py=ty-y,dot=px*dx+py*dy;
          if(skill.effect==='beam'){
            if(dot>0 && Math.abs(px*dy-py*dx)<=skill.width*len)hit(t,'energy');
          }else if(dist(f.pos,t.pos)<=skill.radius && dot>=Math.cos(skill.angle*Math.PI/360)*len*Math.hypot(px,py)-Number.EPSILON*len*Math.hypot(px,py))hit(t,'basic');
        }
        break;
      }
      case 'slam':around(enemies,f,skill.radius).forEach(t=>hit(t));break;
      case 'wave':
        enemies.forEach(t=>hit(t));f.ad=Math.round(f.ad*factor(skill.boost));break;
      case 'summon':reinforce(f,freeCells(f).slice(0,skill.count));break;
      case 'rebuild':guard(f,skill.shield);reinforce(f,cells);break;
      case 'wall':
        f.shield=0;guard(f,skill.shield*multiplier);f.barrierTime=skill.duration;
        emit('spell',f,f,fx);break;
      case 'curse':
        for(const t of enemies.slice(0,skill.count)){
          hit(t);
          if(t.hp){t.curseTime=skill.duration;t.curse=skill.weaken}
        }
        break;
      case 'collapse':
        for(const t of enemies)if(cells.includes(t.pos))hit(t);
        break;
    }
  }
  function bossTimers(f){
    if(f.barrierTime>0 && (f.barrierTime-=R.tick)<=0)f.shield=0;
    if(f.curseTime>0 && (f.curseTime-=R.tick)<=0)f.curse=0;
    if(!f.u.boss)return false;
    if(!f.ultimateUsed && f.hp*100<=f.max*spec.threshold)prime(f);
    if(!f.warning)return false;
    f.warning.remaining-=R.tick;
    if(f.warning.remaining<=0){
      bossCast(f,foes(f),f.u.ultimate,f.warning.cells);
      delete f.warning;
    }
    return true;
  }
  function cast(f,enemies){
    const u=f.u, spellPower=effectivePower(f), power=u.power*f.growth*spellPower;
    const reach=f.bonus.reach||0,targets=(u.count??1)+reach;
    const friends=live().filter(t=>t.side===f.side && !t.clone).sort(byHP);
    const target=enemies[0], far=enemies.at(-1);
    const area=t=>around(enemies,t,u.radius+reach);
    let resisted=false;
    const strike=(t,p=power,source=f)=>{
      emit('spell',source,t,u,f);
      resisted=u.stun && blockControl(t);
      if(u.stun && !resisted)t.stun=Math.max(t.stun,controlDuration(t,u.stun));
      return hurt(f,t,p,u.ignore,'spell');
    };
    const many=list=>list.forEach(t=>strike(t));
    const vacant=pos=>near[pos].filter(j=>!live().some(t=>t.pos===j));
    f.mp=0; f.wait=R.castDelay; f.casting=R.castDelay;
    emit('cast',f,f,u.skill);
    switch(u.effect){
      case 'wasp':{
        const spot=vacant(far.pos)[0];
        if(spot!=null)relocate(f,spot,R.castDelay);
        strike(far);guard(f,u.shield*f.growth*spellPower);break;
      }
      case 'rocket':
        area(target).forEach(t=>strike(t,t===target?power:power*u.ratio));break;
      case 'drax':{
        const group=area(f);
        many(group);guard(f,group.length*u.shield*f.growth*spellPower);break;
      }
      case 'groot':
        many(area(f));
        around(friends,f,u.radius+reach).forEach(t=>guard(t,u.shield*f.growth*spellPower));
        break;
      case 'wolverine':
        for(let i=0;i<u.count && target.hp && f.hp;i++){
          const damage=strike(target);
          if(f.hp)heal(f,damage*u.ratio);
        }
        break;
      case 'war-machine':
        guard(f,u.shield*f.growth*spellPower);
        many(area(target));break;
      case 'black-widow':strike(target);break;
      case 'hawkeye':many(enemies.slice(0,u.count));break;
      case 'falcon':many(area(far));break;
      case 'star-lord':
      case 'white-widow':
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
      case 'daredevil':
      case 'quicksilver':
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
        if(u.effect==='quicksilver'){
          const spot=vacant(last.pos)[0];
          if(spot!=null)relocate(f,spot,R.castDelay);
        }
        if(u.shield){emit('spell',last,f,u,f);guard(f,u.shield*f.growth*spellPower)}
        break;
      }
      case 'gamora':
      case 'black-panther':{
        const mark=enemies.slice().sort(byHP).find(t=>dist(t.pos,f.pos)===1 || vacant(t.pos).length);
        if(dist(mark.pos,f.pos)>1)relocate(f,vacant(mark.pos)[0],R.castDelay);
        strike(mark,power+(mark.max-mark.hp)*u.ratio);break;
      }
      case 'ant-man':
        f.giant=u.duration;guard(f,u.shield*f.growth*spellPower);many(area(f));break;
      case 'venom':heal(f,strike(target)*u.ratio);break;
      case 'spider-man':{
        const spot=vacant(f.pos).sort((a,b)=>dist(a,far.pos)-dist(b,far.pos))[0];
        strike(far);
        if(!resisted && far.hp && spot!=null && dist(f.pos,far.pos)>1)relocate(far,spot,Math.max(far.wait,R.move));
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
        many(group);heal(f,u.heal*f.growth*group.length*spellPower);break;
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
      case 'hela':
        enemies.slice().sort(byHP).slice(0,targets).forEach(t=>strike(t,power+(t.max-t.hp)*u.ratio));
        break;
      case 'ancient-one':
      case 'burst':many(area(target));break;
      default:throw new Error(u.effect);
    }
  }
  let nextRecovery=R.recoveryInterval;
  function tick(){
    if(!time){
      ambush();
      for(const f of fighters){
        if(f.gearFx.sling)teleport(f,false);
        if(f.gearFx.pym)f.small=items.pym.duration;
      }
    }
    time+=R.tick;
    for(const f of live())if(f.hp)pulse(f);
    if(time>=nextRecovery){
      nextRecovery+=R.recoveryInterval;
      for(const t of live()){
        const regen=(t.bonus.regen||0)+(t.gearFx.extremis?.regen||0);
        if(regen && t.hp<t.max)heal(t,t.max*regen/100);
        if(t.bonus.mana)charge(t,t.bonus.mana);
      }
    }
    for(const f of live().sort((a,b)=>a.wait-b.wait)){
      for(const k of ['wait','slide','stun','flash','swing','giant','casting','small','slowTime','overdrive'])f[k]=Math.max(0,f[k]-R.tick);
      if(!f.hp || (f.clone && !f.owner.hp) || bossTimers(f) || f.stun || f.wait)continue;
      const enemies=live().filter(t=>t.side!==f.side).sort((a,b)=>dist(f.pos,a.pos)-dist(f.pos,b.pos));
      if(!enemies.length)break;
      const t=enemies[0];
      if(dist(f.pos,t.pos)>f.u.range){stepToward(f,enemies);continue}
      f.swing=R.swingTime;
      if(f.u.boss && f.mp>=f.u.mana){
        const index=f.skillIndex??0;
        bossCast(f,enemies,f.u.skills[index]);
        f.skillIndex=(index+1)%f.u.skills.length;
        continue;
      }
      if(!f.u.summon && f.mp>=f.u.mana){stackRings(f);cast(f,enemies);afterSpell(f);continue}
      emit('attack',f,t,f.u);
      basicAttack(f,t);
      charge(f,R.manaHit);
      f.wait=1/attackSpeed(f);
    }
    for(const t of fighters)if(t.clone && !t.owner.hp)t.hp=0;
    const left=live().filter(f=>f.side && !f.clone && !f.master).length;
    if(!left || !live().some(f=>!f.side) || time>=R.seconds)return {win:!left,left,ranking:ranking(fighters),
      souls:fighters.filter(f=>!f.side && f.soulsEarned).map(f=>({slot:f.slot,gain:f.soulsEarned}))};
  }
  return {fighters,teams,tick,get time(){return time}};
}
