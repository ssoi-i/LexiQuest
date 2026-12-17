const assert=require('node:assert/strict'),T=require('../static/traits'),W=require('../static/world');
for(let i=0;i<100;i++){const a=T.roll();assert.equal(new Set(a).size,3);const b=T.roll(a,[true,false,true]);assert.equal(b[0],a[0]);assert.equal(new Set(b).size,3);}
const s={traits:['curious','clumsy','night'],world:{minute:480}};assert.equal(T.harvest(s).bonus,.20);assert.ok(Math.abs(T.harvest(s).miss-.10)<1e-9);assert.equal(T.price({traits:['thrifty']},20),19);assert.deepEqual(T.init({}),[]);const w=W.init({});W.harvest(w,()=>.55,{bonus:.08,miss:0});assert.equal(w.herbs,2);console.log('traits OK');

const draft=T.createRoll();assert.equal(draft.remaining,5);T.toggleLock(draft,0);T.toggleLock(draft,2);assert.equal(draft.locked,2);const kept=draft.ids[2];for(let i=0;i<5;i++){assert.equal(T.reroll(draft),true);assert.equal(draft.ids[2],kept);assert.equal(new Set(draft.ids).size,3);}const final=[...draft.ids];assert.equal(T.reroll(draft),false);assert.deepEqual(draft.ids,final);T.toggleLock(draft,0);assert.equal(draft.locked,2);console.log("reroll limits OK");

// Exhaust the 100 equally spaced percentile bins of the production harvest function.
function yieldAt(traits,minute){
 const totals=[0,0,0];
 for(let i=0;i<100;i++){
  const s={traits},w=W.init(s);w.minute=minute;
  W.harvest(w,()=>(i+.5)/100,T.harvest(s));
  totals[0]+=w.herbs;totals[1]+=w.rareHerbs;totals[2]+=Number(!w.herbs&&!w.rareHerbs);
 }
 return totals;
}
for(const [id,m,herbs,empty] of [['careful',480,133,7],['clumsy',480,132,20],['night',480,120,20],['night',1200,145,15],['lost',1020,143,15],['lost',780,125,15],['sunrise',480,139,9],['sunrise',1200,125,15]]){
 assert.deepEqual(yieldAt([id],m),[herbs,5,empty]);
}
assert.deepEqual(yieldAt(['careful','sunrise','curious'],480),[155,5,1]);
for(const p of [1,8,12,15])assert.equal(T.price({traits:['thrifty']},p),Math.max(1,p-1));
