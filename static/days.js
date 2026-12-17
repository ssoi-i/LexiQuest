const Days=(()=>{
let pending=false,nightFight=null;const phase=w=>w.nightDay===w.day||w.ap===0?'夜晚':['夜晚','下午','中午','上午'][w.ap];
World.clock=w=>`第 ${w.day} 日 · ${phase(w)}`;
World.advance=function(w,n){this.ap(w);};
World.spend=function(w,cost){if(this.ap(w)<cost)return false;w.ap-=cost;w.minute=w.nightDay===w.day?1200:[1200,1020,780,480][w.ap];return true;};
const sleep=World.sleep;World.sleep=function(w){sleep.call(this,w);delete w.dayStart;delete w.nightDay;delete w.nightUsed;delete w.nightEncounterDay;};
function snapshot(){const w=state.world;return {xp:state.growth?.xp||0,gold:w.gold,stats:{...state.stats},objective:Story.objective(w,state)};}
function modal(title,lines,choices){const d=document.createElement('dialog');d.className='master-dialog days-dialog';const h=document.createElement('h3');h.textContent=title;d.append(h);for(const [speaker,line] of lines){const row=document.createElement('div');row.className=speaker?'master-line':'day-note';if(speaker){const img=document.createElement('img');Portraits.apply(img,speaker,line);row.append(img);}const p=document.createElement('p');Onboarding.bold(p,(speaker?speaker+'：':'')+line);row.append(p);d.append(row);}for(const [label,fn] of choices){const b=document.createElement('button');b.textContent=label;b.onclick=()=>{d.close();fn();};d.append(b);}d.addEventListener('cancel',e=>e.preventDefault());d.addEventListener('close',()=>d.remove(),{once:true});document.body.append(d);d.showModal();}
function morning(){const w=state.world;World.sleep(w);state.place='旅館';render();}
function review(){const w=state.world;if(w.nightDay===w.day)return morning();w.nightDay=w.day;w.ap=0;w.minute=1200;state.place='旅館';const a=w.dayStart||snapshot(),b=snapshot();render();const delta=n=>(n>=0?'+':'')+n;const changes=Object.keys(b.stats).filter(k=>b.stats[k]!==a.stats[k]).map(k=>k+' '+delta(b.stats[k]-a.stats[k]));modal('一天的尾聲',[[null,'你回到房間，把背包放在床邊。窗外的燈火逐漸亮起。'],[null,'（今天也走了不少路啊……'+(a.objective!==b.objective?'至少離目標又近了一步。':'明天再繼續努力吧。')+'）'],[null,'今日紀錄：學習經驗 '+delta(b.xp-a.xp)+' XP；金幣 '+delta(b.gold-a.gold)+' G。'+changes.join('、')],[null,'明日目標：'+b.objective]], [['躺下休息',morning],['留在旅館活動（1 夜間 AP）',night]]);}
function night(){const w=state.world;if(w.nightUsed===w.day)return morning();w.nightUsed=w.day;w.ap=1;w.minute=1200;render();Guidance.show('你有 1 點夜間行動力。可安全留在旅館看信、交談或活動；若前往廣場，夜路可能遭遇魔物。');}
// Only a confirmed departure from the inn checks danger. Indoors, declining
// the prompt, or returning from the village never rolls an encounter.
function travel(loc,move){
 const s=state,w=s.world,day=w.day;
 if(s.place!=='旅館'||loc==='旅館'||w.nightDay!==day||w.ap<=0){move();return;}
 const stillHere=()=>state===s&&w.day===day&&w.nightDay===day&&s.place==='旅館'&&w.ap>0;
 modal('夜晚外出',[[null,'夜晚的小鎮可能並不安全。離開白鹿旅館前往'+(loc==='村莊'?'艾德米爾廣場':loc)+'，可能遇到魔物。確定要出去嗎？']],[['確認外出',()=>{
  if(!stillHere())return;
  if(w.nightEncounterDay===day){move();return;}
  w.nightEncounterDay=day;
  const roll=Math.random();
  if(roll<.65){move();return;}
  const id=roll<.95?'nightSlime':'nightBeast';
  modal('夜色中的異動',[[null,'你走到旅館門前，遠處傳來低沉的聲響。一隻魔物擋住通往廣場的路。']],[['迎戰',()=>{if(!stillHere())return;move();nightFight=id;beginBattle(id);if(!battle){nightFight=null;morning();}}],['退回旅館，結束夜晚',()=>{if(stillHere())morning();}]]);
 }],['留在旅館',()=>{}]]);
}

Combat.monsters.nightSlime={name:'夜影史萊姆',hp:32,a:9,d:3,s:4,gold:9};Combat.monsters.nightBeast={name:'深夜的無名魔獸',hp:95,a:24,d:10,md:10,s:14,gold:35};
const finish=finishBattleTurn;finishBattleTurn=function(msg){const lost=nightFight&&battle?.done&&battle.hp>0,won=nightFight&&battle?.done&&battle.hp===0;if(lost||won)nightFight=null;finish(msg);if(lost){const w=state.world;w.ap=3;modal('清晨的暖湯',[['Mira','醒了？慢一點，孩子。你的傷口才剛包紮好。昨晚你被送回來時，我可擔心壞了。'],['Mira','夜晚的森林比白天危險得多。等你的等級和裝備足夠，再去探索也不遲。先喝點湯，好嗎？'],[null,'（她把被角掖好。我忽然有些想家了。）'+(w.lastRescue?.includes('遺失')?' 你察覺背包輕了一些。'+(w.lastRescue.match(/遺失[^。]+/)?.[0]||'')+'。':' 你檢查背包，沒有財物損失。')]],[['好好休息',render]]);}else if(won){state.world.ap=1;render();Guidance.show('你擊退了魔物，可以繼續夜遊一次。');}};
function check(){pending=false;if(!state?.world||$('game').hidden||busy||battle||!$('trial').hidden||document.querySelector('dialog[open]'))return;const w=state.world;const j=Jobs.init(state);if(j.unlocked.length&&!w.profShopDay){w.profShopDay=w.day+1;}if(w.ap===0){if(w.nightDay===w.day){morning();return;}const local=typeof Threads!=='undefined'&&Threads.events.some(e=>!w.threadsSeen?.[e[0]]&&e[3]===state.place&&Threads.ready(e));if(local){if(![...$('choices').querySelectorAll('button')].some(b=>b.textContent==='結束今日行動（回房休息）'))addChoice('結束今日行動（回房休息）',review);return;}review();return;}if(w.profShopDay&&w.day>=w.profShopDay&&!w.profShopOpen){w.profShopOpen=true;const id=j.current||j.unlocked[0];modal('鐵匠的新商品',[['Bram','聽說你開始跟 '+Jobs.catalog[id].mentor+' 學習了？既然要成為'+Jobs.catalog[id].name+'，就該換些可靠的裝備。'],['Bram','廣場的商店現在有職業專屬裝備。缺錢的話，也可以來幫我整理貨物。']],[['知道了',render]]);}}
const oldRender=render;render=function(){oldRender();if(!state?.world||$('game').hidden)return;const w=state.world;w.dayStart??=snapshot();$('clock').textContent=World.clock(w);$('scene').dataset.light=phase(w)==='夜晚'?'night':phase(w)==='下午'?'dusk':'day';for(const b of $('choices').querySelectorAll('button')){if(/睡到隔天早上/.test(b.textContent))b.onclick=()=>{if(w.nightDay===w.day)return morning();if(w.ap>0)modal('今天要休息了嗎？',[[null,'仍剩 '+w.ap+' 點行動力。提前休息將放棄剩餘白天行動力。']],[['再活動一下',()=>{}],['確認休息',review]]);else review();};}if(!pending){pending=true;setTimeout(check,30);}};
// Recheck after story and work dialogs finish, without interrupting an active activity.
document.addEventListener('close',()=>{if(!pending){pending=true;setTimeout(check,60);}},true);
return {phase,travel};})();
