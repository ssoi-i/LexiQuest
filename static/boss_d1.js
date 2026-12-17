/* D1/D2: fixed independent core trials, bounded openings and three distinct bosses.
   Core questions are never reused within an encounter; extra shield questions are separate. */
const BossD1=(()=>{
const specs={king:{hp:100,a:10,d:4,md:3,s:3,sh:3,count:6,need:3,wait:4,len:3,p:.30,extra:6,domains:['vocabulary','vocabulary','reading','grammar','vocabulary','reading']},guardian:{hp:160,a:14,d:10,md:5,s:4,sh:4,count:8,need:4,wait:5,len:3,p:.25,extra:8,domains:['grammar','reading','grammar','vocabulary','grammar','reading','grammar','vocabulary']}};
specs.dragon={hp:240,a:16,d:9,md:9,s:6,sh:2,count:12,need:8,wait:5,len:3,p:.25,extra:12,domains:['vocabulary','grammar','reading']};
specs.elias={hp:260,a:16,d:9,md:9,s:7,sh:1,count:16,need:11,wait:4,len:3,p:.25,extra:16,domains:['reading','vocabulary','grammar']};
const eliasPhases=[{name:'第一幕・最後一場遊戲',stop:195,sh:1,a:16,d:9,md:9,p:.30,wait:4,len:3,period:5,special:'紙鳥飛散',bonus:3},{name:'第二幕・被遺忘的孩子',stop:130,sh:1,a:17,d:10,md:10,p:.25,wait:4,len:3,period:4,special:'記憶侵蝕',bonus:2},{name:'第三幕・唯一的孩子',stop:65,sh:2,a:19,d:11,md:11,p:.20,wait:5,len:3,period:5,special:'記憶覆寫',bonus:6},{name:'第四幕・沒有名字的孩子',stop:0,sh:2,a:19,d:10,md:10,p:.25,wait:4,len:3,period:4,special:'最後的回聲',bonus:4}];
const eliasOrder=[['reading','vocabulary','grammar','reading'],['grammar','reading','vocabulary','grammar'],['vocabulary','grammar','reading','vocabulary'],['reading','grammar','vocabulary','reading']];
const bookPhases=[{name:'第一頁・消失的文字',hp:240,stop:160,sh:2,a:15,d:9,md:9,p:.25,wait:5,len:3},{name:'第二頁・被改寫的往事',hp:160,stop:80,sh:2,a:17,d:10,md:10,p:.20,wait:5,len:3},{name:'第三頁・空白的名字',hp:80,stop:0,sh:3,a:20,d:11,md:11,p:.15,wait:6,len:3}];
const isBook=b=>b?.id==='dragon'&&b.dBoss;
const isElias=b=>b?.id==='elias'&&b.dBoss;
const staged=b=>isBook(b)||isElias(b);
const phases=b=>isElias(b)?eliasPhases:bookPhases;
const phase=b=>phases(b)[b.phase||0];
const lastPhase=b=>phases(b).length-1;
const specialDue=b=>isElias(b)&&(b.turn+1-(b.phaseStartTurn||0))%phase(b).period===0;
function repair(s,row){const w=s.world;if(s.place!=='圖書館'||!w.bookErosion||!row.evidence||!row.correct||!['study','review'].includes(row.activity))return 0;if(w.bookRepairDay!==w.day){w.bookRepairDay=w.day;w.bookRepairCount=0;}if((w.bookRepairCount||0)>=5)return 0;w.bookRepairCount=(w.bookRepairCount||0)+1;const n=Math.min(4,w.bookErosion);w.bookErosion-=n;return n;}
const quota=b=>staged(b)?4*(b.phase+1):rule(b).count;
const extraCount=b=>staged(b)?b.phaseExtra:b.extraAttempts;
const extraLimit=b=>staged(b)?4:rule(b).extra;
const rule=b=>b?.dBoss?specs[b.id]:null;
const passed=b=>{const r=rule(b);return !!r&&b.attempts===r.count&&b.correct>=r.need;};
const canAnswer=b=>!!rule(b)&&!b.done&&(!b.seals||b.weak>0)&&(b.attempts<quota(b)||b.seals>0);
function init(b,r){Object.assign(b,{dBoss:true,seals:r.sh,weak:0,wait:0,attempts:0,correct:0,coreIds:[],extraAttempts:0,split:false,adds:[],healed:false,rebuilt:0,phaseTurn:-1});if(staged(b)){b.phase=0;b.phaseExtra=0;b.phaseNote='';b.phaseStartTurn=0;}return b;}
// Called after every possible player/ally damage source, before C settles victory.
function bound(b,m,log){const r=rule(b);if(!r)return;
 if(staged(b)){const ph=phase(b);if(b.phaseTurn===b.turn){b.hp=Math.max(ph.stop+1,b.hp);return;}const ready=!b.seals&&b.attempts>=quota(b);if(b.phase<lastPhase(b)&&b.hp<=ph.stop){b.hp=ph.stop;if(ready){b.phase++;b.phaseTurn=b.turn;b.phaseStartTurn=b.turn;b.seals=phase(b).sh;b.weak=0;b.wait=0;b.phaseExtra=0;b.phaseNote=phase(b).name;log.push((isElias(b)?'他的神情變了——':'書頁翻動——')+phase(b).name+'。新的護盾出現。');}return;}if(b.phase===lastPhase(b)&&(!ready||!passed(b)))b.hp=Math.max(1,b.hp);return;}
 if(b.seals||!passed(b))b.hp=Math.max(1,b.hp);
 if(b.id==='king'){
  if(!b.split&&b.hp<=Math.ceil(r.hp*.65)){b.split=true;b.adds=[10,10];log.push('史萊姆之王分裂出兩隻小史萊姆！可優先清除牠們。');}
  if(!b.healed&&b.hp<=Math.ceil(r.hp*.30)){b.healed=true;b.hp=Math.min(r.hp,Math.max(1,b.hp)+20);log.push('史萊姆之王發動一次性再生，回復20 HP。');}
 }else if(b.id==='guardian'&&b.rebuilt<2&&b.phaseTurn!==b.turn&&b.hp<=Math.ceil(r.hp*[.65,.30][b.rebuilt])){
  b.hp=Math.max(1,b.hp,Math.ceil(r.hp*[.65,.30][b.rebuilt]));b.rebuilt++;b.phaseTurn=b.turn;b.seals++;b.weak=0;b.wait=0;log.push('石像重組！新增一層護盾（'+b.rebuilt+'/2）。');
 }
 if(b.id==='king'&&b.adds.some(x=>x>0))b.hp=Math.max(1,b.hp);
}
function outcome(s,b){const r=rule(b);if(!r||!b.done||b.fRecorded)return;b.fRecorded=true;(s.battleResults??=[]).push({id:b.id,name:{king:'史萊姆之王',guardian:'遺跡守護者',dragon:'無名之書',elias:'Elias'}[b.id],day:s.world.day,won:b.hp===0,reason:b.hp===0?'win':b.failReason||'hp',attempts:b.attempts,correct:b.correct,total:r.count,need:r.need,turns:b.turn,team:(b.team||[]).map(t=>t.n)});s.battleResults=s.battleResults.slice(-100);}
function install(C){C.monsters.elias??={name:'Elias・唯一的孩子',gold:0,seal:'reading',loc:'沉默高塔',reward:'獨立記憶',magic:true};for(const [id,r] of Object.entries(specs))Object.assign(C.monsters[id],{hp:r.hp,a:r.a,d:r.d,md:r.md,s:r.s,regen:0});
 C.monsters.dragon.magic=true;C.monsters.elias.magic=true;
 const oldStart=C.start;C.start=function(s,id){const b=oldStart.call(this,s,id);return b&&specs[id]?init(b,specs[id]):b;};
 const oldRescue=C.rescue;C.rescue=function(s,rng=Math.random){const w=s.world;const isLoss=!!w.bookEncounterActive;delete w.bookEncounterActive;if(isLoss)w.bookErosion=Math.min(100,(w.bookErosion||0)+20);return oldRescue.call(this,s,rng)+(isLoss?' 記憶侵蝕 '+w.bookErosion+'/100；可在圖書館修復。':'');};
 const oldRound=C.round;C.round=function(s,b,guard=false,rng=Math.random,action=null){const r=rule(b);if(!r||b.done)return oldRound.call(this,s,b,guard,rng,action);const m=this.monsters[b.id],base=m.a,baseD=m.d,baseMD=m.md,wasWeak=b.weak>0,notes=[];let msg;const ph=staged(b)?phase(b):r;
  // A bounded recovery option makes defensive turns meaningful for all four jobs.
  if(guard&&b.seals&&!b.weak&&!b.command){const w=s.world,p=C.stats(s);const hp=Math.min(3,Math.max(0,p.hp-w.hp),Math.max(0,24-(b.guardHeal||0)));const mp=Math.min(2,Math.max(0,p.mp-w.mp),Math.max(0,16-(b.guardMana||0)));w.hp+=hp;w.mp+=mp;b.guardHeal=(b.guardHeal||0)+hp;b.guardMana=(b.guardMana||0)+mp;if(hp||mp)notes.push('穩定護盾期間調息：HP +'+hp+'、MP +'+mp+'（本場剩餘恢復額度 '+(24-b.guardHeal)+' HP／'+(16-b.guardMana)+' MP）。');}
  const adds=b.adds.filter(x=>x>0).length;const heavy=b.id==='guardian'&&(b.turn+1)%5===0;const pulse=isBook(b)&&(b.turn+1)%5===0;const eliasSpecial=specialDue(b);
  m.a=Math.max(3,Math.round((staged(b)?ph.a:base)*(b.seals?.65:1)))+adds*2+(heavy?6:0)+(pulse?4:0)+(eliasSpecial?ph.bonus:0)+(isBook(b)?Math.floor((s.world.bookErosion||0)/40):0);
  if(isBook(b)){m.d=ph.d;m.md=ph.md;if(pulse){const protectedByNoctis=(b.team||[]).some(t=>t.n==='Noctis'&&t.hp>0);const n=guard||protectedByNoctis?0:2+b.phase;s.world.mp=Math.max(0,s.world.mp-n);notes.push('墨跡侵襲！'+(n?'魔力 −'+n+'。':'防禦或記憶屏障抵消魔力流失。'));}}
  if(isElias(b)){m.d=ph.d;m.md=ph.md;if(eliasSpecial){const noctis=(b.team||[]).some(t=>t.n==='Noctis'&&t.hp>0);if(b.phase===1){const n=guard||noctis?0:3;s.world.mp=Math.max(0,s.world.mp-n);notes.push(ph.special+'！'+(n?'魔力 −'+n+'。':'魔力流失已抵消。'));}else if(b.phase===2){if(!guard&&!noctis){b.partyFocus=0;b.mark=0;notes.push('記憶覆寫！攻擊強化與弱點標記消失。');}else notes.push('記憶覆寫！防禦或記憶屏障保住增益。');}else notes.push(ph.special+'！'+(guard?'你已提前防禦。':''));}}
  if(heavy)notes.push('石像施放蓄力重擊！'+(guard?'你已採取防禦。':''));
  try{if(isBook(b))s.world.bookEncounterActive=true;msg=oldRound.call(this,s,b,guard,rng,action);}finally{delete s.world.bookEncounterActive;m.a=base;m.d=baseD;m.md=baseMD;}if(isBook(b)&&b.done&&b.hp===0)s.world.bookErosion=0;
  if(!b.done){if(b.seals){if(wasWeak&&b.weak>0)b.weak--;else if(!b.weak&&b.phaseTurn!==b.turn){b.wait+=guard?2:1;if(b.wait>=ph.wait||rng()<ph.p){b.wait=0;b.weak=ph.len;notes.push('魔力紊亂！接下來 '+b.weak+' 回合可破解護盾。');}}}else{b.weak=0;b.wait=0;}if(b.id==='guardian'&&(b.turn+1)%5===0)notes.push('石像正在蓄力：下一回合將施放重擊，建議防禦。');}
  if(isElias(b)&&!b.done&&specialDue(b))notes.push('Elias 正在凝聚記憶：下一回合 '+phase(b).special+'，建議防禦。');if(isBook(b)&&!b.done&&(b.turn+1)%5===0)notes.push('書頁墨跡聚集：下一回合將發動墨跡侵襲，建議防禦。');outcome(s,b);return [msg,...notes].filter(Boolean).join(' ');
 };
 const fail=(s,b,rng)=>{if(isBook(b))s.world.bookEncounterActive=true;try{return C.rescue(s,rng);}finally{delete s.world.bookEncounterActive;}};
 const oldBreak=C.breakSeal;C.breakSeal=function(s,b,ok,rng=Math.random,qid){const r=rule(b);if(!r)return oldBreak.call(this,s,b,ok,rng);if(!canAnswer(b)||typeof qid!=='string'||!qid||b.coreIds.includes(qid))return '此題已作答或目前無法破解護盾。';b.coreIds.push(qid);if(b.attempts<quota(b)){b.attempts++;if(ok)b.correct++;}else{b.extraAttempts++;if(staged(b))b.phaseExtra++;}
  if((b.attempts===r.count&&!passed(b))||(extraCount(b)>=extraLimit(b)&&!ok&&b.seals)){b.done=true;b.failReason=b.attempts===r.count&&!passed(b)?'core':'extra';outcome(s,b);return '核心試煉未達要求或額外破盾機會用盡。請先複習錯題再挑戰。 '+fail(s,b,rng);}
  const msg=this.round(s,b,false,rng,(p,m,w,b,l)=>{if(ok&&b.seals&&b.weak){b.seals--;l.push('護盾破裂！剩餘 '+b.seals+' 層。');}else l.push(ok?'核心咒文正確。':'咒文未能生效。');});if(!b.done&&extraCount(b)>=extraLimit(b)&&b.seals){b.done=true;b.failReason='extra';outcome(s,b);return msg+' 額外破盾機會用盡。 '+fail(s,b,rng);}return msg;
 };
 C.clearSplit=function(s,b,index,rng=Math.random){if(b?.id!=='king'||b.done||!(b.adds?.[index]>0))return '';return this.round(s,b,false,rng,(p,m,w,b,l)=>{const n=Math.min(b.adds[index],Math.max(1,Math.round(Math.max(p.a,p.ma)*.75)));b.adds[index]-=n;l.push('攻擊分裂史萊姆 '+(index+1)+'：'+n+' 傷害'+(!b.adds[index]?'，已擊倒！':'。'));});};
}
function domain(b){const r=rule(b);if(isElias(b))return eliasOrder[b.phase][b.attempts<quota(b)?b.attempts%4:b.phaseExtra%4];if(isBook(b)){const weak=b.profile?.weak||'reading',others=r.domains.filter(x=>x!==weak);const order=[weak,others[0],weak,others[1]];return order[(b.attempts<quota(b)?b.attempts:b.attempts+b.phaseExtra)%4];}return r.domains[(b.attempts+b.extraAttempts)%r.domains.length];}
return {specs,rule,passed,canAnswer,init,bound,install,domain,isBook,phase,quota,bookPhases,repair,isElias,staged,eliasPhases,specialDue};})();
if(typeof module!=='undefined')module.exports=BossD1;
if(typeof Combat!=='undefined')BossD1.install(Combat);
if(typeof sealQuestion==='function')(()=>{
 const oldRecord=Adaptive.record;Adaptive.record=function(s,q,ok,opts){const r=oldRecord(s,q,ok,opts),n=BossD1.repair(s,r.row);if(n&&typeof $==='function')$('status').textContent='記憶修復 −'+n+'，剩餘侵蝕 '+s.world.bookErosion+'/100。';return r;};
 const oldRender=render;render=function(...args){const ret=oldRender(...args);if(state?.place==='圖書館'&&state.world.bookErosion>0&&!battle&&!$('game').hidden){const p=document.createElement('p');p.textContent='記憶侵蝕 '+state.world.bookErosion+'/100：圖書館獨立答對新題，每題修復4點，每日最多20點。';$('choices').append(p);}return ret;};
 const oldSeal=sealQuestion;sealQuestion=async function(){const b=battle;if(!BossD1.rule(b))return oldSeal();if(busy||!BossD1.canAnswer(b))return;busy=true;const ticket=serial;try{const q=await api('question',{skill:BossD1.domain(b),context:'boss:'+b.id,floor:BossD1.staged(b)?2:1,mastery:state.mastery,seen:seenQuestions(),exclude:b.coreIds});if(battle!==b||ticket!==serial)return;$('story').textContent=(b.attempts<BossD1.quota(b)?'核心試煉':'額外破盾')+' · '+Adaptive.labels[q.level]+'：'+q.question;mountCombatQuestion(b,ticket,q,(ok,explanation)=>finishBattleTurn(Combat.breakSeal(state,b,ok,Math.random,q.id)+' '+explanation),'取消');}catch(e){if(battle===b){$('status').textContent='本場題目載入失敗或題池不足。可重新嘗試或撤退。';battleStatus();battleMenu();}}finally{busy=false;}};
 const oldMenu=battleMenu;battleMenu=function(){oldMenu();const b=battle,r=BossD1.rule(b);if(!r||b.done)return;for(const btn of $('choices').querySelectorAll('button'))if(btn.textContent==='解除英文封印'){btn.disabled=!BossD1.canAnswer(b);btn.textContent=b.weak?'破解護盾（英文）':'護盾穩定・等待虛弱';}if(!b.seals&&b.attempts<BossD1.quota(b))addChoice('完成核心英文試煉',()=>sealQuestion());if(b.seals&&!b.weak)addChoice('防禦調息（剩餘 '+Math.max(0,24-(b.guardHeal||0))+' HP／'+Math.max(0,16-(b.guardMana||0))+' MP）',()=>{if(!busy&&battle===b)finishBattleTurn(Combat.round(state,b,true));});if(b.id==='king')b.adds.forEach((hp,i)=>{if(hp>0)addChoice('清除分裂史萊姆 '+(i+1)+'（HP '+hp+'/10）',()=>{if(!busy&&battle===b)finishBattleTurn(Combat.clearSplit(state,b,i));});});};
 const oldStatus=battleStatus;battleStatus=function(){oldStatus();const b=battle,r=BossD1.rule(b);if(!r)return;const status=$('story');status.textContent+=' ｜'+(b.seals?(b.weak?'虛弱 '+b.weak+' 回合':'防護・減傷70%'):'封印崩解・增傷50%')+' ｜核心 '+b.correct+'/'+b.attempts+'（共 '+r.count+' 題，至少答對 '+r.need+'）';if(BossD1.passed(b))status.textContent+='・已達標';if(BossD1.isBook(b))status.textContent+=' ｜ '+BossD1.phase(b).name+'（'+(b.phase+1)+'/3）｜本頁核心 '+(b.attempts-b.phase*4)+'/4'+' ｜ 記憶侵蝕 '+(state.world.bookErosion||0)+'/100'+((b.turn+1)%5===0?' ｜⚠ 下一回合墨跡侵襲':'');if(BossD1.isElias(b))status.textContent+=' ｜ '+BossD1.phase(b).name+'（'+(b.phase+1)+'/4）｜本幕核心 '+(b.attempts-b.phase*4)+'/4'+(BossD1.specialDue(b)?' ｜⚠ 下一回合 '+BossD1.phase(b).special:'');if(b.id==='king'&&b.adds.some(x=>x>0))status.textContent+=' ｜分裂史萊姆 '+b.adds.filter(x=>x>0).length+' 隻';if(b.id==='guardian'&&(b.turn+1)%5===0)status.textContent+=' ｜⚠ 下一回合重擊';};
})();
