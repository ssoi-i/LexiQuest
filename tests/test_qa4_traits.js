const assert=require('assert');
global.World=require('../static/world');global.Shop=require('../static/shop');global.Jobs=require('../static/jobs');global.Growth=require('../static/growth');global.Books=require('../static/books');global.PartyCombat=require('../static/party_combat');global.Combat=require('../static/combat');global.Skills=require('../static/skills');global.Finale=require('../static/finale');
// Mirror the current game's 3 AP/day rule in the isolated core fixture.
World.ap=function(w){if(w.apDay!==w.day||!Number.isInteger(w.ap)){w.apDay=w.day;w.ap=3;}return w.ap;};
function make(job=null,pet='守護犬'){const s={p:{outfit:'#53734e',pet},place:'森林',bond:0,stats:{},mastery:{}};Shop.init(s);Jobs.init(s).current=job;Combat.sync(s);return s;}
const T=global.Traits=require('../static/traits'),s=make(),w=s.world;
s.traits=['lunch','tips','gossip','lid'];w.hp=w.maxHp-2;w.mp=0;
assert.deepEqual(T.wages(s,5,true),{tip:2,hp:2});
assert.deepEqual(T.wages(s,5,true),{tip:0,hp:0});
assert(Growth.interact(s));assert(!Growth.interact(s));assert.equal(w.mp,2);
const b=Combat.start(s,'slime');
Combat.round(s,b,true,()=>0);Combat.round(s,b,true,()=>0);assert.equal(w.mp,4);
assert.equal(new Set(T.catalog.map(t=>t.id)).size,20)
