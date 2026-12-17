const assert=require('node:assert/strict');
const T=global.Traits=require('../static/traits'),G=global.Growth=require('../static/growth');
global.Jobs=require('../static/jobs');
const C=require('../static/combat'),A=require('../static/adaptive'),R=require('../static/report');
const base=C.stats({world:{},traits:[]});
for(const [id,changes] of Object.entries({fleet:{speed:1},patient:{d:1,speed:-1},duelist:{d:-1,crit:5},nimble:{eva:3}})){
 const wanted={...base};
 for(const k in changes)wanted[k]+=changes[k];
 assert.deepEqual(C.stats({world:{},traits:[id]}),wanted);
}
const s={traits:['sunrise','closeFriend'],world:{day:1,minute:480},p:{pet:'矮人'}};
assert.equal(T.harvest(s).bonus,.08);
s.world.minute=780;
assert.equal(T.harvest(s).bonus,0);
assert(G.interact(s));assert(!G.interact(s));assert.equal(s.bond,3);
for(const pet of ['矮人','史萊姆','守護犬','魔法貓']){
 s.p.pet=pet;
 assert.match(G.companionEffect(s),/5%/);
}
for(const [id,opts] of [['a',{}],['b',{assisted:true}],['c',{timeout:true}],['a',{}]]){
 A.record(s,{id,point:'third_person',difficulty:'easy'},true,opts);
}
const a=R.analyze(s);
assert.equal(a.all.length,4);assert.equal(a.ind.length,1);
assert.equal(a.aid.length,1);assert.equal(a.wrong,1);
assert.match(R.csv(s),/逾時/);
assert.equal(R.activity({activity:'work:森林調查與採集'}),'森林調查與採集');
console.log('Traits, companion and learning checks passed');
