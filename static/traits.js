const Traits={
 catalog:[
 {id:'pudding',name:'布丁外交官',kind:'positive',desc:'每天首次成功送藥草給村民，好感多 1。',thought:'布丁我吃了。這是配菜。'},
 {id:'lunch',name:'剩菜救星',kind:'positive',desc:'每天首次領到薪水，回復最多 3 HP。',thought:'員工餐？我以為這是我的薪水。'},
 {id:'tips',name:'小費吸鐵石',kind:'positive',desc:'每天首次打工全對，另收 2 G。',thought:'客人說不用找。我找了好久才懂。'},
 {id:'lid',name:'盾牌也是鍋蓋',kind:'positive',desc:'每場戰鬥首次防禦，回復最多 2 MP。',thought:'小火，燜兩回合。'},
 {id:'lateFee',name:'起床氣',kind:'positive',desc:'每場首回合若用普通攻擊，傷害 +1。',thought:'我明明還有五分鐘。'},
 {id:'gossip',name:'旅伴是我的枕頭',kind:'positive',desc:'每天陪伴旅伴時回復最多 2 MP。',thought:'牠聽我講到一半就睡了。正好。'},
 {id:'curious',name:'好奇心過剩',kind:'positive',desc:'森林採集額外收穫機率 +8%（直接加成）',bonus:.08,thought:'那條小徑通往哪裡？真想去看看。'},
 {id:'careful',name:'細節觀察家',kind:'positive',desc:'森林採集落空率降低 8 個百分點。',miss:-.08},
 {id:'clumsy',name:'粗心大意',kind:'mixed',desc:'採集落空率增加 5 個百分點，多採一株的機率增加 12 個百分點。',miss:.05,bonus:.12,thought:'我只是絆了一跤。這整叢藥草是自己跟來的。'},
 {id:'animal',name:'動物親和',kind:'positive',desc:'觀察史萊姆時旅伴默契 +2（每日一次）'},
 {id:'thrifty',name:'財迷',kind:'positive',desc:'一般服裝每件折 1 G，最低 1 G。'},
 {id:'night',name:'夜行生物',kind:'mixed',desc:'夜間採集多收一株的機率增加 20 個百分點，上午落空率增加 5 個百分點。',thought:'月亮都上工了，我也差不多該醒了。'},
 {id:'lost',name:'方向感離家出走',kind:'positive',desc:'下午採集多收一株的機率增加 18 個百分點。',thought:'回旅館要左轉……咦，這裡怎麼又有藥草？'},
 {id:'fleet',name:'追風腳程',kind:'positive',desc:'速度 +1，同速時先出手。'},
 {id:'patient',name:'穩紮穩打',kind:'mixed',desc:'防禦 +1，速度 −1。'},
 {id:'duelist',name:'劍尖上的舞步',kind:'mixed',desc:'暴擊率 +5 個百分點，防禦 −1（最低 0）。'},
 {id:'nimble',name:'貓步',kind:'positive',desc:'閃避率 +3 個百分點（戰鬥上限 40%）。'},
 {id:'closeFriend',name:'旅伴知己',kind:'positive',desc:'每日第一次陪伴旅伴時，多增加 1 點默契。'},
 {id:'sunrise',name:'晨露採集者',kind:'positive',desc:'上午採集落空率降低 6 個百分點，多收一株的機率增加 8 個百分點。'},
 {id:'resonance',name:'魔法共鳴',kind:'positive',desc:'森林採集多收一株的機率增加 15 個百分點。',bonus:.15},
 ],
 maxRerolls:5,
 createRoll(rng=Math.random){return {ids:this.roll([],[],rng),locked:-1,remaining:this.maxRerolls};},
 toggleLock(s,i){if(s.remaining>0&&Number.isInteger(i)&&i>=0&&i<3)s.locked=s.locked===i?-1:i;return s;},
 reroll(s,rng=Math.random){if(s.remaining<=0)return false;s.ids=this.roll(s.ids,s.ids.map((_,i)=>i===s.locked),rng);s.remaining--;return true;},
 draw(exclude=[],rng=Math.random){const pool=this.catalog.filter(t=>!exclude.includes(t.id));return pool[Math.floor(rng()*pool.length)].id;},
 roll(ids=[],locks=[],rng=Math.random){const locked=locks.findIndex(Boolean);const out=Array.from({length:3},(_,i)=>i===locked&&this.catalog.some(t=>t.id===ids[i])?ids[i]:null);for(let i=0;i<3;i++)if(!out[i])out[i]=this.draw(out,rng);return out;},
 init(s){s.traits??=[];return s.traits;},
 has(s,id){return this.init(s).includes(id);},
 combat(s,p){
  if(this.has(s,'fleet'))p.speed++;
  if(this.has(s,'patient')){p.d++;p.speed--;}
  if(this.has(s,'duelist')){p.crit+=5;p.d=Math.max(0,p.d-1);}
  if(this.has(s,'nimble'))p.eva+=3;
  return p;
 },
 harvest(s){
  let bonus=0,miss=0;
  for(const t of this.catalog)if(this.has(s,t.id)){bonus+=t.bonus||0;miss+=t.miss||0;}
  const m=s.world?.minute??480,morning=m>=360&&m<720;
  if(this.has(s,'night')){
   if(m>=1140||m<360)bonus+=.20;
   else if(morning)miss+=.05;
  }
  if(this.has(s,'lost')&&m>=900&&m<1140)bonus+=.18;
  if(this.has(s,'sunrise')&&morning){bonus+=.08;miss-=.06;}
  return {bonus,miss};
 },
 wages(s,pay,perfect){
  const w=s.world;
  let tip=0,hp=0;
  if(pay>0&&this.has(s,'lunch')&&w.lunchDay!==w.day){
   w.lunchDay=w.day;hp=Math.max(0,Math.min(3,w.maxHp-w.hp))||0;if(hp)w.hp+=hp;
  }
  if(perfect&&this.has(s,'tips')&&w.tipDay!==w.day){tip=2;w.tipDay=w.day;}
  return {tip,hp};
 },
 price(s,p){return this.has(s,'thrifty')?Math.max(1,p-1):p;}
};if(typeof module!=='undefined')module.exports=Traits;
