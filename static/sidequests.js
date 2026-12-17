/* G1c.2: chapter-aware optional requests; no changes to main story flags. */
const Sidequests=(()=>{
const extra=typeof BoardCatalogG1c!=='undefined'?BoardCatalogG1c:typeof require==='function'?require('./board_catalog_g1c.js'):[];
const legacy=[['herbs','今日的晚餐','Mira','herbs',3,6,3,2],['rare','稀有香草','Mira','rareHerbs',1,12,3,0],['slime','森林清掃行動','Finn','slime',2,10,3,2],['patrol','守衛的休息日','Rowan','visit',3,8,3,2],['grammar','逃跑的文法書','Lucien','third_person',3,10,3,0],['reading','被遺忘的借書人','Lucien','reading_detail',3,8,3,0],['words','一封沒有地址的信','Elias','place_words',2,8,4,2],['research','不穩定的魔藥','Selene','context_words',3,12,3,0],['smith','鐵匠的補給','Bram','herbs',2,5,2,0],['tea','執政官的下午茶','Aldric','deliver',1,4,5,2],['animals','森林生物筆記','Finn','animal_words',3,8,3,0],['inference','古書的疑問','Lucien','reading_inference',2,10,3,0]];
const catalog=[...legacy,...extra.map(x=>['g1c_'+x.id,x.title,x.npc,x.kind,x.count,x.gold,x.aff,0])];
const meta=id=>extra.find(x=>'g1c_'+x.id===id);
const phase=s=>{const w=s.world,t=w.threadsSeen||{};return t[36]?5:t[34]||s.storySeen?.recognition?4:t[30]||t[32]||w.bossWins?.king?3:t[22]||t[24]?2:t[16]||t[17]?1:0;};
const phases=['小鎮的日常','消失的文字','森林異象','失落的紀錄','出征準備','最後的準備'];
const stopped=w=>!!(w.onlyEnding||w.finalPending||w.bossWins?.elias);
function setup(w){const q=w.sidequests??={day:0,offers:[],active:[],archive:[],cool:{}};q.used??=[];q.bonus??={};q.extraGold??=0;q.claimDay??=0;q.claims??=0;q.newClaims??=0;q.signature??='';q.notes??=[];return q;}
function valid(s,d,q){const w=s.world,p=phase(s),m=meta(d[0]);if(stopped(w))return false;if(d[2]==='Elias'&&p>=4)return false;if(!m)return true;return p>=m.min&&p<=m.max&&!!w.threadsSeen?.[m.event]&&(!m.after||q.archive.some(a=>a.id==='g1c_'+m.after&&a.status==='完成'));}
function rows(s,a,k,q){return [...new Set((s.history||[]).slice(a.start).filter(h=>h.point===k&&h.correct===true&&h.evidence===true&&!h.assisted&&!h.timeout&&!h.repeat&&h.activity!=='review'&&!q.used.includes(h.id)).map(h=>h.id))];}
const api={catalog,extra,meta,phase,phaseName:s=>phases[phase(s)],
 get(id){return catalog.find(d=>d[0]===id);},
 init(s,rng=Math.random){const w=s.world,q=setup(w);if(q.claimDay!==w.day){q.claimDay=w.day;q.claims=0;q.newClaims=0;}for(const a of [...q.active]){const d=this.get(a.id);const invalid=!d||!valid(s,d,q),late=a.until&&w.day>a.until;if(invalid||late){q.active=q.active.filter(x=>x!==a);q.archive.push({...a,status:invalid?'情境已結束':'期限已過'});if(d)q.cool[a.id]=w.day+2;}}
 if(stopped(w)){q.offers=[];return q;}
 // Refresh on story changes as well as day changes. Do not regenerate after accepting or cancelling.
 const signature=[phase(s),...extra.map(m=>Number(!!w.threadsSeen?.[m.event])),...extra.filter(m=>m.after).map(m=>Number(q.archive.some(a=>a.id==='g1c_'+m.after&&a.status==='完成')))].join(',');
 const pool=catalog.filter(d=>valid(s,d,q)&&!q.active.some(a=>a.id===d[0])&&(q.cool[d[0]]||0)<=w.day&&(!meta(d[0])||!q.archive.some(a=>a.id===d[0]&&a.status==='完成')));
 if(q.day!==w.day||q.signature!==signature){q.day=w.day;q.signature=signature;const fresh=pool.filter(d=>meta(d[0]));const old=pool.filter(d=>!meta(d[0]));q.offers=[];const draw=(arr,n)=>{while(arr.length&&n-->0){const i=Math.min(arr.length-1,Math.max(0,Math.floor(rng()*arr.length)));q.offers.push(arr.splice(i,1)[0][0]);}};
 // Letter-linked and chain follow-ups lead, with at least two ordinary offers when available.
 const priority=fresh.filter(d=>{const m=meta(d[0]);return m.after||m.mail&&w.mail?.[m.mail];});const rest=fresh.filter(d=>!priority.includes(d));draw(priority,2);draw([...priority,...rest],Math.max(0,3-q.offers.length));draw(old,5-q.offers.length);
 }else q.offers=q.offers.filter(id=>pool.some(d=>d[0]===id));return q;},
 accept(s,id){const q=this.init(s),d=this.get(id);if(!d||!q.offers.includes(id)||q.active.length>=5)return false;q.offers=q.offers.filter(x=>x!==id);q.active.push({id,day:s.world.day,until:d[7]?s.world.day+d[7]-1:0,count:0,visits:[],start:s.history?.length||0,solved:0});return true;},
 abandon(s,id){const q=this.init(s),a=q.active.find(x=>x.id===id);if(!a)return false;q.active=q.active.filter(x=>x!==a);q.archive.push({...a,status:'已放棄'});q.cool[id]=s.world.day+2;return true;},
 progress(s,a){const q=setup(s.world),d=this.get(a.id);if(!d)return 0;const k=d[3];if(k==='herbs'||k==='rareHerbs')return s.world[k]||0;if(k==='visit')return (a.visits||[]).length;if(k==='slime'||k==='deliver')return a.count||0;if(k==='puzzle')return a.solved||0;return rows(s,a,k,q).length;},
 event(s,k,v){for(const a of this.init(s).active){const d=this.get(a.id);if(d[3]!==k)continue;if(k==='visit'){if(!a.visits.includes(v))a.visits.push(v);}else a.count++;}},
 puzzle(s,id){const a=this.init(s).active.find(x=>x.id===id);const m=meta(id);return a&&m?.questions?.[a.solved||0]||null;},
 answer(s,id,index){const a=this.init(s).active.find(x=>x.id===id),p=this.puzzle(s,id);if(!a||!p||!Number.isInteger(index)||!p.options[index])return null;const ok=index===p.answer;if(ok)a.solved=(a.solved||0)+1;return {ok,why:p.why};},
 reward(s,id){const q=setup(s.world),d=this.get(id),m=meta(id);if(!d)return {gold:0,aff:0};return {gold:m?Math.max(0,Math.min(d[5],60-q.extraGold)):d[5],aff:Math.max(0,Math.min(d[6],100-(s.world.affinity?.[d[2]]||0),m?6-(q.bonus[d[2]]||0):100))};},
 reason(s,id,n){const q=this.init(s),a=q.active.find(x=>x.id===id),d=this.get(id);if(!a||!d||d[2]!==n)return '委託已不在進行中。';if(this.progress(s,a)<d[4])return '條件尚未達成。';if(q.claims>=2)return '今日已回報兩項委託，明日可再回報。';if(meta(id)&&q.newClaims>=1)return '今日已回報一項階段委託，明日可再回報。';return '';},
 claim(s,id,n){if(this.reason(s,id,n))return false;const q=setup(s.world),a=q.active.find(x=>x.id===id),d=this.get(id),w=s.world,m=meta(id),r=this.reward(s,id);if(['herbs','rareHerbs'].includes(d[3]))w[d[3]]-=d[4];else if(['third_person','reading_detail','place_words','context_words','animal_words','reading_inference'].includes(d[3]))q.used.push(...rows(s,a,d[3],q).slice(0,d[4]));w.gold=(w.gold||0)+r.gold;w.affinity??={};w.affinity[n]=(w.affinity[n]||0)+r.aff;q.claims++;if(m){q.newClaims++;q.extraGold+=r.gold;q.bonus[n]=(q.bonus[n]||0)+r.aff;if(m.note)q.notes.push({id:'board_'+m.id,npc:n,day:w.day+1,max:m.max,body:m.note});}q.active=q.active.filter(x=>x!==a);q.archive.push({...a,status:'完成',reward:r,reply:m?.reply||'委託完成。'});q.cool[id]=w.day+3;return true;},
 desc(d){return ({herbs:'交付普通藥草',rareHerbs:'交付稀有植物',slime:'擊敗普通史萊姆',visit:'走訪不同地點',deliver:'向 Aldric 交付茶點',third_person:'獨立答對不同第三人稱單數題',reading_detail:'獨立答對不同閱讀細節題',place_words:'獨立答對不同場所單字題',context_words:'獨立答對不同上下文詞義題',animal_words:'獨立答對不同動物單字題',reading_inference:'獨立答對不同閱讀推論題',puzzle:'完成公告欄英文調查'})[d[3]]+' ×'+d[4];},
};return api;})();if(typeof module!=='undefined')module.exports=Sidequests;
