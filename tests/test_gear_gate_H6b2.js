const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const noop=()=>{},el={textContent:'',style:{},querySelectorAll:()=>[]};
const c=vm.createContext({console,document:{},$:()=>el,MutationObserver:class{observe(){}},render:noop,shopPanel:noop,personPanel:noop,beginBattle:noop,finishBattleTurn:noop,Skills:{cast:noop,cost:noop},Story:{objective:noop}});
for(const file of ['world','jobs','combat','shop','sprite','preparation','onboarding','equipment_guidance','wardrobe_h3'])vm.runInContext(fs.readFileSync('static/'+file+'.js','utf8'),c);
const {C,J,S,A,G,O,P}=vm.runInContext('({C:Combat,J:Jobs,S:Shop,A:WardrobeArt,G:JobGuidance,O:Onboarding,P:Preparation})',c);
const p={sex:'male',presetId:'male3',outfit:'#53734e'};
const make=()=>({p:{...p},world:{day:1,minute:480,ap:3,apDay:1,hp:20,mp:8,quest:'done',firstAdventure:'prepare',gold:100,basicGear:[]},growth:{levels:1},stats:{},jobs:{current:null}});
const s=make(),initial=C.stats(s);assert.equal(O.missing(s).length,4);assert(!O.ready(s));
assert(C.buy(s,'sword'));assert(C.buy(s,'vest'));assert.equal(G.body(s),'vest');assert.equal(A.equipment(s)[2].key,'vest');assert.equal(C.stats(s).d,initial.d+4);assert.equal(C.stats(s).a,initial.a+4);
assert(S.wear(s,p.outfit));assert.equal(G.body(s),p.outfit);assert.equal(A.equipment(s)[2].key,null);assert.equal(C.stats(s).d,initial.d);assert.equal(C.stats(s).hp,initial.hp);
s.world.bodyGear='vest';assert(A.layers(s).some(x=>x.endsWith('_vest.png')));assert.equal(C.stats(s).d,initial.d+4);
for(const id of Object.keys(J.catalog))s.world.mentorVisited??={},s.world.mentorVisited[id]=true;s.world.preferredJob='ranger';s.growth.levels=2;assert(O.ready(s));assert.equal(O.missing(s).length,0);
for(const id of Object.keys(J.catalog)){
 const t=make();t.jobs.current=id;t.world.profGear={[id]:[]};const start=C.stats(t);
 for(let i=0;i<5;i++){const before=C.stats(t);t.world.profGear[id].push(i);const after=C.stats(t);assert.equal(A.equipment(t)[i].key,id+i);assert(A.layers(t).some(x=>x.endsWith('_'+id+i+'.png')));for(const [k,v] of Object.entries(P.gearStats[id][i]))assert.equal(after[k]-before[k],v+(i===4&&['a','ma','d','md'].includes(k)?2:0));assert(A.effect(t,A.equipment(t)[i],i));}
 assert(P.complete(t));const after=C.stats(t);for(const k of ['a','ma','d','md']){const expected=P.gearStats[id].reduce((n,g)=>n+(g[k]||0),0)+2;assert.equal(after[k]-start[k],expected);}
}
const game=fs.readFileSync('static/game.js','utf8');
const fn=game.slice(game.indexOf('function battleReasons'),game.indexOf('function battleChoice'));vm.runInContext(fn,c);
const why=c.battleReasons(make(),'slime');assert(why.some(x=>x.includes('Bram')));assert(why.some(x=>x.includes('Lv.2')));assert(why.some(x=>x.includes('志向')));assert.equal(c.battleReasons(s,'slime').length,0);s.world.ap=0;assert(c.battleReasons(s,'slime').some(x=>x.includes('行動力')));
console.log('H6b2: actual armor switch, 20 professional gear stat/art pairs, set bonus, novice battle requirements, and AP gate passed');
