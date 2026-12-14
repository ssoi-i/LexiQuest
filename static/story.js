const Story={
 init(w){w.main??={reported:false,deep:false};return w.main;},
 ready(w){return w.quest==='done'&&w.stoneReward&&w.clues.includes('blank');},
 report(w){const m=this.init(w);if(!this.ready(w)||m.reported)return false;m.reported=true;return true;},
 unlocked(w,loc){const m=this.init(w);if(loc==='古代遺跡')return !!m.ruins;if(loc==='沉默高塔')return !!m.tower;return loc==='森林深處'||loc==='訓練場'?this.init(w).reported:true;},
 investigate(w){const m=this.init(w);if(!m.reported||m.deep)return false;m.deep=true;return true;},
 advance(s,step){const w=s.world,m=this.init(w);const gates={briefing:()=>m.deep&&s.jobs?.unlocked?.length,ruins:()=>m.briefing,archive:()=>m.ruins,tower:()=>m.archive,seal:()=>m.tower};if(!gates[step]?.()||m[step])return false;m[step]=true;return true;},
 objective(w,s){const m=this.init(w);if(w.quest==='new')return '序章：接受 Aldric 的委託';if(w.quest==='accepted')return '序章：將信交給 Lucien';if(!w.clues.includes('blank'))return '第一章：閱讀城鎮歷史';if(!w.stoneReward)return '第一章：成功解讀森林石碑';if(!m.reported)return '第一章：向 Finn 回報';if(!m.deep)return '第二章：探索森林深處';if(!s?.jobs?.unlocked?.length)return '第二章：尋找職業導師，完成職業試煉';if(!m.briefing)return '第三章：前往訓練場向 Rowan 詢問異象';if(!m.ruins)return '第三章：前往圖書館查閱遺跡地圖';if(!m.archive)return '第三章：前往古代遺跡調查石室';if(!m.tower)return '第四章：回旅館詢問 Mira';if(!m.seal)return '第四章：前往沉默高塔調查封印';if(!w.bossWins?.king)return '第四章：封印已發現，前往森林深處挑戰史萊姆之王';if(!w.bossWins?.guardian)return '第四章：前往古代遺跡挑戰石像守衛';if(!w.bossWins?.wizard)return '第四章：前往沉默高塔挑戰黑暗魔法師';if(!w.dragonWon)return '第五章：前往沉默高塔挑戰記憶巨龍';if(!w.ending)return '終章：調查記憶之心';return '旅程已完成，可繼續探索';}
};if(typeof module!=='undefined')module.exports=Story;
