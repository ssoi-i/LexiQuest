const assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const H=require('../static/ui_h6b.js');
assert.deepEqual(H.parseVitals('血量 78/100 ｜魔力 16/20 ｜攻擊力 8','HP 100/100 · MP 20/20'),{hp:{current:78,max:100},mp:{current:16,max:20}});
assert.deepEqual(H.parseVitals('','HP 0/100 · MP 3/10'),{hp:{current:0,max:100},mp:{current:3,max:10}});
assert.equal(H.parseVitals('血量 0/0 ｜魔力 3/10',''),null);
assert.equal(H.parseAP('行動力 0/3 ｜◇◇◇'),0);
assert.equal(H.parseAP('行動力 2/3 ｜◆◆◇'),2);
assert.equal(H.parseAP('行動力 4/3'),null);
assert.equal(H.inventoryGroup('騎士長劍','gear'),0);
assert.equal(H.inventoryGroup('森林旅裝','gear'),0);
assert.equal(H.inventoryGroup('普通藥草 ×8','material'),1);
assert.equal(H.inventoryGroup('邀請信','story'),1);
assert.equal(H.inventoryGroup('故事紀錄 · 智慧之書','story',['智慧之書']),1);
assert.equal(H.inventoryGroup('智慧之書','book',['智慧之書']),2);
assert.equal(H.inventoryGroup('技能書與研讀',undefined),2);
assert.equal(H.inventoryGroup('⚔ 皮革護甲',undefined),0);
assert.equal(H.inventoryGroup('穿戴皮革護甲',undefined),0);
assert.equal(H.inventoryGroup('其他技能書',undefined,['其他技能書']),2);

// Mock the exact source/output nodes to check visual HUD updates and fallback.
function node(text=''){
 const cs=new Set();return {textContent:text,hidden:false,attrs:{},dataset:{},classList:{toggle(n,v){if(v)cs.add(n);else cs.delete(n)},contains:n=>cs.has(n)},setAttribute(n,v){this.attrs[n]=String(v)},querySelectorAll(){return []},querySelector(){return null}};
}
const elems={vitals:node('HP 90/100 · MP 12/15'),stats:node(),ap:node('行動力 3/3 ｜◆◆◆'),h6VitalBars:node(),h6APMeter:node(),h6HP:node(),h6MP:node(),h6HPValue:node(),h6MPValue:node(),h6APValue:node(),relationSummary:node()};
const seg=[node(),node(),node()];elems.h6APMeter.querySelectorAll=()=>seg;
const card=node('Mira · 42 / 100 · 友人'),relbar=node();card.querySelector=()=>relbar;elems.relationSummary.querySelectorAll=()=>[card];
elems.stats.firstElementChild=node('血量 90/100 ｜魔力 12/15 ｜攻擊力 9');
const watched=[];class Observer{constructor(fn){this.fn=fn}observe(n,opts){watched.push([n,opts])}}
const ui=H.mount({getElementById:n=>elems[n]},Observer);
assert(ui&&watched.length===4);
assert.equal(elems.h6HP.value,90);assert.equal(elems.h6HP.max,100);
assert.equal(elems.h6HPValue.textContent,'90 / 100');
assert.equal(elems.h6MP.value,12);assert.equal(elems.h6MPValue.textContent,'12 / 15');
assert.equal(elems.h6APValue.textContent,'3 / 3');
assert(seg.every(s=>s.classList.contains('h6-active')));
assert.equal(card.dataset.h6Npc,'Mira');assert.equal(relbar.attrs['aria-label'],'Mira 好感度');
assert(elems.vitals.classList.contains('h6-hud-replaced'));
elems.stats.firstElementChild.textContent='血量 37/100 ｜魔力 0/15 ｜攻擊力 9';
elems.ap.textContent='行動力 1/3 ｜◆◇◇';ui.observer.fn();
assert.equal(elems.h6HP.value,37);assert.equal(elems.h6MP.value,0);
assert.equal(elems.h6HPValue.textContent,'37 / 100');assert.equal(elems.h6APValue.textContent,'1 / 3');
assert(seg[0].classList.contains('h6-active')&&!seg[1].classList.contains('h6-active'));
elems.stats.firstElementChild.textContent='';elems.vitals.textContent='';elems.ap.textContent='';ui.refresh();
assert(elems.h6VitalBars.hidden&&elems.h6APMeter.hidden);
assert(!elems.vitals.classList.contains('h6-hud-replaced'));
assert(!elems.ap.classList.contains('h6-hud-replaced'));

// Template and local assets; no remote font/image dependencies.
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const html=read('templates/index.html'),css=read('static/ui_h6b.css'),cont=read('static/continuity.js');
for(const id of ['vitals','stats','ap','h6VitalBars','h6APMeter','h6HP','h6MP','h6HPValue','h6MPValue','h6APValue','new','resume','bag','atlas','relations'])assert.equal((html.match(new RegExp('id="'+id+'"','g'))||[]).length,1,id);
assert(html.includes('ui_h6b.css?v=H6b')&&html.includes('ui_h6b.js?v=H6b'));
assert(html.includes('continuity.js?v=H6b'));
assert(html.includes('ui_h6a_world.css?v=H6a')&&html.includes('home_ending.js?v=H5c2'));
assert(css.includes('title_edemir.webp'));assert(css.includes('prefers-reduced-motion'));
assert(!/https?:\/\//.test(css));
for(const m of css.matchAll(/url\(['"]?([^'")]+)['"]?\)/g))assert(fs.existsSync(path.join(root,'static',m[1])),m[1]);
assert(cont.includes('H6Hud.inventoryGroup(t,b.dataset.h2Group,names)'));
assert(cont.includes('if(tab===2)groups[2].push(b);else if(tab===0)groups[0].push(b)'));
assert(cont.includes('pane.replaceChildren(...groups[i])')); // move original buttons, preserve handlers
console.log('H6b: HUD display and battle updates, fallback, AP, relationships, real inventory groups, local assets and template passed');
