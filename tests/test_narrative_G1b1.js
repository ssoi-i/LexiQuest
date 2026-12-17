// Real G1a harness reused to establish game state, render functions and all previous gates.
// Isolated real modules: chapter/learning tutorial re-entry, ordered mandatory events, optional knowledge gates.
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const load=(c,f)=>vm.runInContext(fs.readFileSync(__dirname+'/../static/'+f,'utf8'),c,{filename:f});
const allFiles=['threads.js','chapters.js','story_master.js','master_narrative.js','onboarding.js','personal_data.js','personal.js'];
function node(tag){return {tag,children:[],textContent:'',open:false,hidden:false,style:{},dataset:{},classList:{toggle(){},remove(){},add(){}},append(...xs){this.children.push(...xs)},replaceChildren(...xs){this.children=xs},addEventListener(){},showModal(){this.open=true},close(){this.open=false},remove(){},querySelectorAll(){return []}}}
const dialogs=[];const body=node('body');body.append=(...xs)=>{for(const x of xs)if(x.tag==='dialog')dialogs.push(x);};
const elements={game:node('section'),trial:node('section'),novelLog:node('button')};elements.trial.hidden=true;elements.novelLog.parentNode=node('div');
const doc={body,createElement:node,createTextNode:t=>({textContent:t}),getElementById:id=>elements[id]??(elements[id]=node('div')),querySelector:()=>dialogs.find(d=>d.open)||null,addEventListener(){}};
const w={day:40,quest:'done',firstAdventure:'done',finnApology:true,magicExplored:true,basicGear:['sword','vest'],main:{reported:true,deep:true,briefing:true,ruins:true,archive:true,tower:true,seal:true},bossWins:{king:true,guardian:true},stoneReward:true,clues:['blank'],mentorVisited:{knight:true,ranger:true,arcanist:true,elementalist:true},threadsSeen:{},affinity:{Mira:100,Elias:100,Aldric:100,Noctis:100,Rowan:100},recognitionDay:32};
const state={world:w,place:'旅館',p:{name:'Test',sex:'female'},storySeen:{mira:true,guardian:true,recognition:true},growth:{levels:5},jobs:{current:'knight'},stats:{勇氣:100,毅力:100,智慧:100},history:[{}]};
const catalog={knight:{stat:'勇氣',mentor:'Rowan'},ranger:{stat:'探索',mentor:'Finn'},arcanist:{stat:'智慧',mentor:'Lucien'},elementalist:{stat:'智慧',mentor:'Selene'}};
const c=vm.createContext({state,document:doc,console,render(){},personPanel(){},addChoice(){},$:id=>doc.getElementById(id),setTimeout(){},battle:null,busy:false,World:{init:s=>s.world},Combat:{stats:()=>({hp:20,mp:8,a:3,d:3,ma:3,md:3}),eligible:()=>true},Jobs:{catalog,init:s=>s.jobs,eligible:()=>true},Books:{init:()=>({owned:[],learned:[]})},Skills:{cast(){},cost(){return 1}},Story:{objective(){return ''},ready(){return true}},Preparation:{complete:()=>true},Portraits:{apply(){}},Schedule:{present:()=>true},Guidance:{show(){}},Growth:{init:s=>s.growth},beginBattle(){},finishBattleTurn(){}});
// Keep UI wrappers from interfering with isolated calls, but run the real module bodies.
for(const file of allFiles)load(c,file);
vm.runInContext('this.T=Threads;this.C=Chapters;this.M=MasterNarrative;this.S=MasterScenes;this.O=Onboarding;this.P=PersonalStories;this.PD=PersonalData;',c);
for(const e of c.T.events)if(e[0]!==36)w.threadsSeen[e[0]]=1;
assert.equal(c.C.current(),10);w.basicGear=[];assert.equal(c.C.current(),10,'selling starter gear must not regress chapter');assert.deepEqual(Array.from(w.basicGearPurchased).sort(),['sword','vest']);
// Real lesson review: capture render chain, click exit; no replay injury state or advancement reset.
vm.runInContext('render=()=>{}',c);c.O.lesson();let d=dialogs.find(x=>x.open);assert(d);assert(d.children.some(x=>x.textContent==='結束複習'));d.children.find(x=>x.textContent==='結束複習').onclick();assert.equal(w.firstAdventure,'done');assert.equal(c.C.current(),10);
// First-time onboarding still reaches prepare only after the actual introductory sequence.
w.firstAdventure='lesson';c.O.lesson();d=dialogs.find(x=>x.open);for(let i=0;i<6;i++){assert.equal(w.firstAdventure,'lesson');d.children.find(x=>x.textContent==='繼續').onclick();}d.children.find(x=>x.textContent==='我了解了').onclick();d.children.find(x=>x.textContent==='踏上旅途').onclick();assert.equal(w.firstAdventure,'prepare');w.firstAdventure='done';
// Actual event predicates: no late research/paper reveal before appropriate boss aftermath.
delete w.threadsSeen[32];delete state.storySeen.guardian;assert(!c.T.ready(c.T.events.find(x=>x[0]===32)));state.storySeen.guardian=true;assert(c.T.ready(c.T.events.find(x=>x[0]===32)));w.threadsSeen[32]=1;
w.dragonWon=true;state.place='沉默高塔';assert(!c.T.ready(c.T.events.find(x=>x[0]===36)));state.storySeen.dragon_after=true;assert(c.T.ready(c.T.events.find(x=>x[0]===36)));
// Actual optional story gate; no old-name references in active data.
delete state.storySeen.recognition;assert(c.P.gateReason('Mira',3));assert(c.P.gateReason('Elias',3));assert(!c.P.gateReason('Mira',0));state.storySeen.recognition=true;assert.equal(c.P.gateReason('Mira',3),'');assert.equal(c.P.gateReason('Elias',3),'');assert(!JSON.stringify(c.PD).includes('Arlen'));assert(!JSON.stringify(c.S).includes('Arlen'));
// Verify exact revised text was inserted in active event arrays, not only in superseded draft blocks.
const content=id=>c.T.events.find(x=>x[0]===id)[7].map(x=>x[1]).join('\n');assert(content(17).includes('GNIGNOL'));assert(content(33).includes('Noctis'));assert(content(32).includes('無字之夜早於實驗數年'));assert(content(36).includes('Come back when you are ready.'));assert(content(36).includes('手足'));assert(c.S.recognition.lines.some(x=>x[1].includes('{kinship}')));assert(!content(34).includes('相認後的第一個早晨'));
// Automatic reunion: no trigger before day 30; at day 30 only after required evidence and affinity.
state.place='旅館';for(const k of Object.keys(c.S))state.storySeen[k]=true;delete state.storySeen.recognition;w.day=29;c.M.check();assert(!dialogs.some(x=>x.open));w.day=30;w.affinity.Mira=39;c.M.check();assert(!dialogs.some(x=>x.open));w.affinity.Mira=40;c.M.check();d=dialogs.find(x=>x.open);assert(d);assert(d.children.some(x=>x.textContent.startsWith('原來你在這裡')));let shown='';const flatten=n=>[n.textContent,...(n.children||[]).map(flatten)].join(' ');for(let i=0;i<c.S.recognition.lines.length;i++){shown+=flatten(d)+'\n';const ctrl=d.children.find(x=>x.className==='master-controls');assert(ctrl);ctrl.children.find(x=>['繼續 ▾','結束'].includes(x.textContent)).onclick();}assert(shown.includes('妹妹'));assert(!shown.includes('{kinship}'));assert(state.storySeen.recognition);assert.equal(w.recognitionDay,30);
console.log('G1a: chapter persistence, real tutorial review + first-run, ordered reveals, optional story gates, active text checks passed');
const L=require('../static/npc_life.js');
// Test actual chat selection, not only data; completed thread flags (not a late date) select the phase.
const chatWorld={day:50,minute:800,affinity:{Elias:60,Mira:60},threadsSeen:{}};
assert.equal(L.phase(chatWorld,'Elias').key,'base');assert.equal(L.phase(chatWorld,'Mira').key,'base');
chatWorld.threadsSeen[19]=1;assert.equal(L.phase(chatWorld,'Elias').key,'19');assert(L.chat(chatWorld,'Elias').line.includes('紙鳥'));
chatWorld.threadsSeen[22]=1;assert.equal(L.phase(chatWorld,'Elias').key,'22');assert(L.chat(chatWorld,'Elias').line.includes('補好了'));
chatWorld.threadsSeen[30]=1;assert.equal(L.phase(chatWorld,'Elias').key,'30');assert(L.chat(chatWorld,'Elias').line.includes('比較晚'));
chatWorld.threadsSeen[23]=1;assert.equal(L.phase(chatWorld,'Mira').key,'23');assert(L.chat(chatWorld,'Mira').line.includes('絲帶'));
chatWorld.recognitionDay=50;assert.equal(L.phase(chatWorld,'Mira').key,'reunion');assert.equal(L.phase(chatWorld,'Elias').key,'reunion');chatWorld.threadsSeen[36]=1;assert.equal(L.phase(chatWorld,'Elias').key,'truth');
for(const [name,id] of Object.entries({Bram:13,Rowan:26,Finn:25,Aldric:27,Lucien:28,Selene:21,Noctis:29})){const x={day:50,minute:800,affinity:{[name]:50},threadsSeen:{[id]:1}};assert.equal(L.phase(x,name).key,String(id));const seen=new Set();for(let i=0;i<3;i++){const res=L.chat(x,name);seen.add(res.line);assert(res.line.includes(L.phase(x,name).lines[i]));}assert.equal(seen.size,3);}
// Active mandatory text: continuity across paper-bird, soup, records and reunion.
assert(content(22).includes('紙鳥比賽留下'));assert(content(22).includes('焦糖'));assert(content(30).includes('交接單'));assert(content(32).includes('Elias 先前交給你'));assert(content(25).includes('猜測'));assert(content(11).includes('問你本人'));assert(content(18).includes('永遠長什麼樣'));
// Execute both actual choices of all 45 private stories, not just inspect strings.
vm.runInContext('this.PR=PersonalReplies;',c);const offers=[];c.addChoice=(t,f)=>offers.push([t,f]);c.Affinity={touch(){}};c.NPC={image(){return 'portrait.svg'}};w.gold=0;w.affinity=Object.fromEntries(Object.keys(c.PD).map(n=>[n,100]));
const textOf=n=>[n.textContent,...(n.children||[]).map(textOf)].join(' ');
let tested=0;
for(const [name,rows] of Object.entries(c.PD)){for(let index=0;index<rows.length;index++){for(let choice=0;choice<2;choice++){w.personalStories={};for(let j=0;j<index;j++)w.personalStories[name+':'+j]={answer:'之前的選擇'};offers.length=0;c.P.offer(name);assert.equal(offers.length,1);assert(offers[0][0].startsWith('個人故事：'));offers[0][1]();const dlg=dialogs.find(x=>x.open);assert(dlg);const click=t=>{const b=dlg.children.find(x=>x.textContent===t);assert(b,t);b.onclick();};for(let j=0;j<3;j++)click('繼續');click(rows[index][3+choice]);assert(textOf(dlg).includes(c.PR[name][index][choice]),name+index+choice);click('繼續');assert(textOf(dlg).includes(rows[index][5]));const gold=w.gold;click('完成故事');assert.equal(w.personalStories[name+':'+index].choice,choice);assert.equal(w.gold-gold,choice===0?2:4);tested++;}}}
assert.equal(tested,90);console.log('G1b.1: actual phase chat, cross-scene links, 90 private dialogue branches and unchanged rewards passed');
