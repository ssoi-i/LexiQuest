const Story={
 init(w){w.main??={reported:false,deep:false};return w.main;},
 ready(w){return w.quest==='done'&&w.stoneReward&&w.clues.includes('blank');},
 report(w){const m=this.init(w);if(!this.ready(w)||m.reported)return false;m.reported=true;return true;},
 unlocked(w,loc){return loc==='森林深處'||loc==='訓練場'?this.init(w).reported:true;},
 investigate(w){const m=this.init(w);if(!m.reported||m.deep)return false;m.deep=true;return true;},
 objective(w){const m=this.init(w);if(w.quest==='new')return '序章：接受 Aldric 的委託';if(w.quest==='accepted')return '序章：將信交給 Lucien';if(!w.clues.includes('blank'))return '第一章：閱讀城鎮歷史';if(!w.stoneReward)return '第一章：成功解讀森林石碑';if(!m.reported)return '第一章：向 Finn 回報';if(!m.deep)return '第二章：探索森林深處';return '第二章：前往訓練場（職業試煉待開放）';}
};if(typeof module!=='undefined')module.exports=Story;
