const Jobs={
 catalog:{knight:{name:'騎士',mentor:'Rowan',skill:'grammar',stat:'勇氣',gear:'長劍與盾牌',talent:'堅守',effect:'戰鬥傷害減免 20%'},ranger:{name:'遊俠',mentor:'Finn',skill:'vocabulary',stat:'探索',gear:'獵弓與皮甲',talent:'野外尋蹤',effect:'採集額外收穫機率 +5%'},arcanist:{name:'奧術師',mentor:'Lucien',skill:'reading',stat:'智慧',gear:'魔法書與長袍',talent:'古文研讀',effect:'首次古文研究額外智慧 +3'},elementalist:{name:'元素魔法師',mentor:'Selene',skill:'grammar',stat:'智慧',gear:'法杖與魔法袍',talent:'元素共鳴',effect:'魔法戰鬥傷害 +20%'}},
 init(s){s.jobs??={current:null,unlocked:[],points:0,skills:[],gear:[],earned:0};return s.jobs;},
 equipment:{knight:['長劍','盾牌','板甲'],ranger:['獵弓','皮甲','旅行斗篷'],arcanist:['魔法書','奧術長袍','護符'],elementalist:['元素法杖','魔法袍','元素護符']},
 equipped(s){const d=this.init(s);return d.current&&d.unlocked.includes(d.current)?this.equipment[d.current]:[];},
 effects(s){const d=this.init(s);return {defense:d.current==='knight'?.1:0,damage:d.current==='elementalist'?.1:0,harvest:(d.current==='ranger'?.05:0)+(d.skills.includes('ranger')?.05:0),research:d.skills.includes('arcanist')?3:0,guard:d.skills.includes('knight')?.2:0,magic:d.skills.includes('elementalist')?.2:0};},
 eligible(s,id){const j=this.catalog[id];return !!j&&!!s.world.main?.deep&&(s.stats[j.stat]||0)>=15;},
 settle(s,e){if(e.settled)return '';e.settled=true;const j=this.catalog[e.job],d=this.init(s);if(!j||!this.eligible(s,e.job)||e.correct<3)return '試煉未通過，可再次挑戰。';if(!d.unlocked.includes(e.job)){d.unlocked.push(e.job);d.gear.push(j.gear);d.points++;}d.current=e.job;return '你成功通過職業試煉，正式成為'+j.name+'！';},
 equip(s,id){const d=this.init(s);if(!d.unlocked.includes(id))return false;d.current=id;return true;},
 learn(s,id){const d=this.init(s);if(!d.unlocked.includes(id)||d.skills.includes(id)||d.points<1)return false;d.points--;d.skills.push(id);return true;},
 answer(s,correct,assisted){const d=this.init(s);if(!d.current||!correct||assisted)return;d.earned++;if(d.earned%5===0)d.points++;}
};if(typeof module!=='undefined')module.exports=Jobs;
