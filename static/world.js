/* World state is stored alongside the existing character and learning save. */
const World={
 init(s){s.world??={day:1,minute:480,quest:'new',gold:20,herbs:0,visits:{},clues:[],hp:100};s.world.rareHerbs??=0;s.world.harvestDay??=s.world.day;s.world.harvestCount??=0;s.world.stoneReward??=false;this.ap(s.world);return s.world;},
 ap(w){if(w.apDay!==w.day||!Number.isInteger(w.ap)){w.apDay=w.day;w.ap=3;}w.ap=Math.max(0,Math.min(3,w.ap));return w.ap;},
 spend(w,cost,minutes){if(this.ap(w)<cost||w.minute+minutes>=1440)return false;w.ap-=cost;w.minute=Math.max(w.minute, [1200,1080,780,480][w.ap]);return true;},
 advance(w,n){const total=w.minute+n;w.day+=Math.floor(total/1440);w.minute=total%1440;this.ap(w);},
 remaining(w){return w.harvestDay===w.day?Math.max(0,5-w.harvestCount):5;},
 harvest(w,rng=Math.random,effect={bonus:0,miss:0}){if(!this.remaining(w))return '今天的藥草已採完，明天再來。';if(!this.spend(w,1,90))return '行動力不足或時間太晚。';if(w.harvestDay!==w.day){w.harvestDay=w.day;w.harvestCount=0;}w.harvestCount++;const r=rng();const miss=Math.min(.60,.15+effect.miss),bonus=Math.min(.45,effect.bonus);let n=r<miss?0:r<Math.max(miss,.60-bonus)?1:r<.85?2:r<.95?3:0;w.herbs+=n;if(r>=.95)w.rareHerbs++;return r>=.95?'發現稀有植物 ×1。':n?'獲得藥草 ×'+n+'。':'這次沒有收穫。';},
 settle(w,event){if(event.settled||event.count<event.limit)return '';event.settled=true;if(event.kind!=='stone')return '練習完成。';if(w.stoneReward)return '石碑複習完成，獎勵已領取。';if(event.correct<event.limit)return '石碑尚未完全解讀，可再次挑戰。';w.stoneReward=true;w.gold+=5;return '石碑解讀成功！獲得 5 金幣。';},
 sleep(w){w.day++;w.minute=480;w.hp=w.maxHp||100;w.mp=w.maxMp||10;this.ap(w);},
 clock(w){return `第 ${w.day} 日 · ${String(Math.floor(w.minute/60)).padStart(2,'0')}:${String(w.minute%60).padStart(2,'0')}`;},
 move(s,loc){const w=this.init(s);this.advance(w,typeof Traits!=='undefined'&&Traits.has(s,'lost')?15:10);s.place=loc;w.visits[loc]=(w.visits[loc]||0)+1;},
 accept(w){if(w.quest!=='new')return false;w.quest='accepted';return true;},
 deliver(w){if(w.quest!=='accepted')return false;w.quest='done';w.gold+=10;return true;}
};
if(typeof module!=='undefined')module.exports=World;
