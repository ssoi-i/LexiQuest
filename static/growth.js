const Growth={
 init(s){s.bond=Math.max(0,Math.min(100,s.bond||0));s.growth??={xp:0,day:-1,counts:{},seen:{},levels:1,mastered:{}};const g=s.growth;if(g.day!==s.world.day){g.day=s.world.day;g.counts={};}return g;},
 addBond(s,n){s.bond=Math.min(100,(s.bond||0)+Math.round(n*(typeof Books!=='undefined'&&Books.has(s,'bond')?1.2:1)));},
 once(s,k,max=1){const g=this.init(s);if((g.counts[k]||0)>=max)return false;g.counts[k]=(g.counts[k]||0)+1;return true;},
 stage(s){return ['初識','熟悉','信任','可靠夥伴','心有靈犀','命運同行'][Math.min(5,Math.floor(s.bond/20))];},
 companionEffect(s){
  const pct=Math.round(this.bonus(s)*100)+'%';
  return ({
   '矮人':'戰鬥減傷 +'+pct+'（合計上限 85%）',
   '魔法貓':'答題經驗 +'+pct+'，職業技能消耗減少 '+pct+'（至少減 1，最低消耗 1 MP）',
   '守護犬':'額外採集機率 +'+pct+'，每場可助攻一次（封印可阻擋）',
   '史萊姆':'每場可治療一次，恢復最大血量的 '+pct+'（無條件進位）再加 3'
  })[s.p.pet]||'陪伴冒險';
 },
 bonus(s){return s.bond>=80?.2:s.bond>=40?.1:.05;},
 xp(s,n){const g=this.init(s);n=Math.ceil(n*(1+(typeof Books!=='undefined'&&Books.has(s,'focus')?.05:0)+(typeof Books!=='undefined'&&Books.has(s,'wisdom')?.2:0)));g.xp+=n;const thresholds=[0,100,250,450,700,1000], rewards=[0,10,15,15,20,20];while(g.levels<6&&g.xp>=thresholds[g.levels]){s.world.gold+=rewards[g.levels];g.levels++;}return n;},
 answer(s,q,r,assisted,practice,freeReview=false){const g=this.init(s);if(!r.correct)return 0;const item=r.row?.itemKey;const key=item?'item:'+item:q.id;const times=Math.max(g.seen[key]||0,g.seen[q.id]||0);g.seen[key]=times+1;g.seen[q.id]=times+1;let n=practice?5:assisted?6:10;n=times>=4?0:Math.floor(n/Math.pow(2,times));if(s.p.pet==='魔法貓')n=Math.ceil(n*(1+this.bonus(s)));if(!assisted&&r.row?.evidence!==false&&!g.mastered[q.point]&&r.mastery>=.75){g.mastered[q.point]=true;s.world.gold+=10;}if(freeReview){n=Math.min(n,Math.max(0,60-(g.counts.freeXP||0)));g.counts.freeXP=(g.counts.freeXP||0)+n;}return n?this.xp(s,n):0;},
 round(s,e){if(e.rewarded||e.count<e.limit||!['study','review'].includes(e.kind))return '';e.rewarded=true;let gold=0;if(this.once(s,'firstStudy'))gold+=5;if(this.once(s,e.kind,3)){gold+=e.kind==='study'?3:1;this.xp(s,10);}if(this.once(s,'studyBond',3))this.addBond(s,2);s.world.gold+=gold;return '學習完成，金幣 +'+gold+'。';},
 chatBond(s){return s.traits?.includes('closeFriend')?3:2;},
 interact(s,gift=false){if(gift&&s.world.herbs<1)return false;if(!this.once(s,gift?'gift':'chat'))return false;if(gift)s.world.herbs--;else if(s.traits?.includes("gossip")&&s.world.mp<s.world.maxMp)s.world.mp=Math.min(s.world.maxMp,s.world.mp+2);this.addBond(s,gift?3:this.chatBond(s));return true;}
};if(typeof module!=='undefined')module.exports=Growth;
