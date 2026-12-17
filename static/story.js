const Story={
 init(w){w.main??={reported:false,deep:false};return w.main;},
 ready(w){return w.quest==='done'&&w.firstAdventure==='done'&&w.stoneReward&&w.clues.includes('blank')&&[14,15,16].every(id=>w.threadsSeen?.[id]);},
 report(w){const m=this.init(w);if(!this.ready(w)||m.reported)return false;m.reported=true;return true;},
 unlocked(w,loc){const m=this.init(w);if(loc==='古代遺跡')return !!m.ruins;if(loc==='沉默高塔')return !!m.tower;if(loc==='訓練場')return ['prepare','done'].includes(w.firstAdventure)||!!m.reported;return loc==='森林深處'?!!m.reported:true;},
 investigate(w){const m=this.init(w);if(!m.reported||m.deep)return false;m.deep=true;return true;},
 canAdvance(s,step){const w=s.world,m=this.init(w),e=w.threadsSeen||{},b=w.bossWins||{},v=s.storySeen||{};const gates={briefing:()=>m.deep&&s.jobs?.current&&b.king&&e[25]&&e[26],ruins:()=>m.briefing&&e[27],archive:()=>m.ruins&&e[28]&&e[29]&&e[30],tower:()=>m.archive&&b.guardian&&v.guardian&&e[32],seal:()=>m.tower&&v.recognition&&e[34]};return !m[step]&&!!gates[step]?.();},
 advance(s,step){if(!this.canAdvance(s,step))return false;this.init(s.world)[step]=true;return true;},
 objective(w,s){const m=this.init(w);if(w.quest==='new')return '接受 Aldric 的送信委託';if(w.quest==='accepted')return '將信交給 Lucien';if(w.firstAdventure!=='done')return '完成新手冒險及準備';if(!w.clues.includes('blank'))return '閱讀城鎮歷史';if(!w.stoneReward)return '解讀森林石碑';if(!m.reported)return '完成相關人物故事，向 Finn 回報';if(!m.deep)return '探索森林深處';if(!s?.jobs?.current)return '完成職業試煉';if(!w.bossWins?.king)return '準備挑戰史萊姆之王';if(!m.briefing)return '完成戰後故事，向 Rowan 詢問異象';if(!m.ruins)return '查閱遺跡地圖';if(!m.archive)return '完成研究相關故事，調查遺跡外室';if(!w.bossWins?.guardian)return '準備挑戰遺跡守護者';if(!m.tower)return '完成研究紀錄，詢問 Mira';if(!m.seal)return '完成相認與早餐故事，再調查高塔封印';if(!w.dragonWon)return '挑戰無名之書';if(w.onlyEnding)return '旅程已完成';return '閱讀高塔信件，完成 Elias 對峙及最後選擇';}
};if(typeof module!=='undefined')module.exports=Story;
