const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm'),path=require('path');
const C=require('../static/cinema_h5');
assert.equal(Object.keys(C.assets).length,8);
for(const file of Object.values(C.assets))assert(fs.existsSync(path.join(__dirname,'../static/assets/cg_h5',file)));
for(let i=0;i<22;i++)assert.equal(C.master('recognition',i),i>=12&&i<=14?'reunion':null);
for(let i=0;i<24;i++)assert.equal(C.thread(34,i),i<10||i>=19?'three_chairs':null);
for(const [id,key] of [['dragon_after','book_restored'],['only_intro','confrontation'],['only_p2',null],['only_p3',null],['only_p4',null],['only_after',null],['breakfast',null]])assert.equal(C.master(id,0),key);
// Actual MasterNarrative trigger/render/next/back/finish, with a small DOM model that moves nodes.
function n(tag){const v={tag,textContent:'',children:[],parent:null,open:false,hidden:false,dataset:{},style:{setProperty(k,val){this[k]=val},removeProperty(k){delete this[k]}},classList:{s:new Set(),add(...x){x.forEach(y=>this.s.add(y))},remove(...x){x.forEach(y=>this.s.delete(y))},contains(x){return this.s.has(x)},toggle(x,b){b?this.add(x):this.remove(x)}},append(...x){for(const a of x){if(a.parent)a.parent.children=a.parent.children.filter(b=>a!==b);a.parent=this;this.children.push(a)}},replaceChildren(...x){this.children.forEach(a=>a.parent=null);this.children=[];this.append(...x)},addEventListener(){},showModal(){this.open=true},close(){this.open=false}};return v;}
const body=n('body'),log=n('button');log.parentNode=n('div');const doc={body,createElement:n,getElementById:id=>id==='novelLog'?log:n('div'),addEventListener(){}};
const state={p:{name:'Test',sex:'female'},world:{day:30},place:'旅館',storySeen:{}};
const ctx=vm.createContext({state,document:doc,render(){},beginBattle(){},setTimeout(){},Portraits:{apply(){}},console});
const load=f=>vm.runInContext(fs.readFileSync(path.join(__dirname,'../static',f),'utf8'),ctx,{filename:f});
for(const f of ['cinema_h5.js','story_master.js','master_narrative.js'])load(f);
vm.runInContext('this.M=MasterNarrative;this.S=MasterScenes;',ctx);
const d=body.children[0];const all=x=>[x,...x.children.flatMap(all)];const click=t=>{const b=all(d).find(x=>x.tag==='button'&&x.textContent===t);assert(b,t);b.onclick();};const art=()=>d.classList.contains('h5-cinema');let finish=0;
ctx.M.trigger('recognition',()=>finish++);for(let i=0;i<22;i++){assert.equal(art(),i>=12&&i<=14,'recognition '+i);if(i===12){click('上一段');assert(!art());click('繼續 ▾');assert(art());}click(i===21?'結束':'繼續 ▾');}
assert.equal(finish,1);assert(state.storySeen.recognition);assert.equal(state.world.recognitionDay,30);assert(!art());assert(!d.open);
ctx.M.trigger('dragon_after',()=>finish++);assert(art());assert(d.style['--h5-art'].includes('book_restored.webp'));click('略過本幕');assert(!art());assert(state.storySeen.dragon_after);assert.equal(finish,2);
// Replay a mapped event must not re-commit or retain full-screen for a later ordinary event.
ctx.M.play('recognition');click('略過本幕');assert.equal(finish,2);assert(!art());ctx.M.play('day5');assert(!art());click('略過本幕');
console.log('H5a.2: eight asset paths, scene gating, master controls/back/finish, recognition flag and ordinary scene restoration passed');
