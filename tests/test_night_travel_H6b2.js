const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../static/days.js'),'utf8');
function fixture(roll=.2){
 const dialogs=[],notices=[],state={place:'旅館',world:{day:1,minute:480,ap:3,gold:20},stats:{},growth:{xp:0},jobs:{unlocked:[]}};
 let rolls=0,moves=0,starts=[];
 function el(tag='div'){return {tag,children:[],textContent:'',hidden:false,open:false,append(...n){this.children.push(...n)},querySelectorAll(){return this.children.filter(x=>x.tag==='button')},showModal(){this.open=true},close(){this.open=false},addEventListener(){},remove(){}};}
 const elements={clock:el(),scene:el(),game:el(),trial:el(),choices:el()};elements.trial.hidden=true;elements.scene.dataset={};
 const sleepButton=el('button');sleepButton.textContent='睡到隔天早上';elements.choices.children=[sleepButton];
 const World={ap:w=>w.ap,sleep(w){w.day++;w.minute=480;w.ap=3;}};
 const math=Object.create(Math);math.random=()=>{rolls++;return roll;};
 const c=vm.createContext({state,World,Math:math,Combat:{monsters:{}},render(){},finishBattleTurn(){},beginBattle(id){starts.push(id);c.battle={id,done:false};World.spend(state.world,1);},battle:null,busy:false,Story:{objective:()=> '目標'},Guidance:{show:t=>notices.push(t)},Jobs:{init:s=>s.jobs},Onboarding:{bold:(e,t)=>e.textContent=t},Portraits:{apply(){}},document:{body:{append(d){dialogs.push(d)}},createElement:el,addEventListener(){},querySelector(){return dialogs.find(d=>d.open)||null}},$:id=>elements[id],setTimeout(){},addChoice(){}});
 vm.runInContext(src+'\nthis.D=Days;',c);c.render();
 const active=()=>dialogs.findLast(d=>d.open);
 const click=t=>{const d=active(),b=d?.children.find(x=>x.textContent===t);assert(b,t);b.onclick();};
 const go=loc=>c.D.travel(loc,()=>{moves++;state.place=loc;c.render();});
 function stayUp(){sleepButton.onclick();click('確認休息');assert.equal(state.world.ap,0);click('留在旅館活動（1 夜間 AP）');assert.equal(state.world.ap,1);}
 return {state,c,World,active,click,go,stayUp,notices,starts,rolls:()=>rolls,moves:()=>moves};
}
let f=fixture();
f.stayUp();assert.equal(f.rolls(),0);assert.equal(f.state.place,'旅館');assert(!f.active());assert.equal(f.c.D.phase(f.state.world),'夜晚');
f.go('村莊');assert(f.active());assert.equal(f.rolls(),0);f.click('留在旅館');assert.equal(f.rolls(),0);assert.equal(f.state.world.ap,1);assert.equal(f.state.place,'旅館');assert.equal(f.moves(),0);
f.go('村莊');f.click('確認外出');assert.equal(f.rolls(),1);assert.equal(f.moves(),1);assert.equal(f.state.place,'村莊');
f.go('旅館');assert(!f.active());assert.equal(f.rolls(),1);
f.go('村莊');f.click('確認外出');assert.equal(f.rolls(),1);assert.equal(f.state.place,'村莊');
f.World.sleep(f.state.world);assert.equal(f.state.world.nightEncounterDay,undefined);assert.equal(f.state.world.nightUsed,undefined);
f=fixture(.8);f.stayUp();f.go('村莊');f.click('確認外出');assert.equal(f.state.place,'旅館');assert.equal(f.rolls(),1);f.click('迎戰');assert.deepEqual(f.starts,['nightSlime']);assert.equal(f.state.place,'村莊');assert.equal(f.state.world.ap,0);
f=fixture(.98);f.stayUp();f.go('村莊');f.click('確認外出');f.click('退回旅館，結束夜晚');assert.equal(f.state.place,'旅館');assert.equal(f.state.world.day,2);assert.equal(f.state.world.ap,3);assert.equal(f.starts.length,0);
f=fixture();f.go('村莊');assert(!f.active());assert.equal(f.rolls(),0);assert.equal(f.state.place,'村莊');
f=fixture(.98);f.stayUp();assert(f.World.spend(f.state.world,1));assert.equal(f.rolls(),0);assert.equal(f.state.place,'旅館');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
assert(read('static/game.js').includes('Days.travel(loc,go)'));
assert(read('static/intro_lock.js').includes('Days.travel(loc,move)'));
assert(!read('static/loot_interaction.js').includes("b?.textContent.trim()==='趁夜色出去走走'"));
const css=read('static/ui_h6b1.css');
for(const selector of css.matchAll(/body\[data-h6-phase[^{}]*?\{/g))assert(!/#floatingGuide|\.compact-side|\.side-icons|\.side-money|\.side-top|>header/.test(selector[0]),selector[0]);
for(const animation of ['h6MorningMist','h6NoonLight','h6EveningRays','h6MoonLight','h6LanternGlow'])assert(css.includes('@keyframes '+animation));
assert(css.includes('prefers-reduced-motion:reduce'));assert(css.includes('pointer-events:none'));
console.log('H6b.2 night: indoor safety, cancel, confirm, one encounter roll/day, battle and retreat, sleep reset, daytime movement; central-only phase effects.');
