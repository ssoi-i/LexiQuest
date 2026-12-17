const Finale={
 groups:{vocabulary:['animal_words','place_words','context_words'],grammar:['third_person'],reading:['reading_detail','reading_inference']},
 names:{vocabulary:'無名之書・詞彙篇',grammar:'無名之書・文法篇',reading:'無名之書・閱讀篇'},
 plan(s){const scores={};for(const [k,points] of Object.entries(this.groups))scores[k]=points.reduce((n,p)=>n+(Number.isFinite(s.mastery?.[p])?s.mastery[p]:.3),0)/points.length;const weak=Object.keys(scores).sort((a,b)=>scores[a]-scores[b])[0];const [a,b]=Object.keys(scores).filter(k=>k!==weak);return {profile:{name:this.names[weak],weak,scores,order:[weak,a,weak,b,weak,a,weak,b,weak,weak]}};},
 endings:{release:'最後一封信：系統停止，記憶回到城鎮。Elias 留下一封告別信：「布丁可別浪費了。」',preserve:'自己的名字：在朋友的幫助下，Elias 不再依賴吞噬記憶而存在。',accept:'安靜的告別：Mira 放下找回過去的執念，旅館重新亮起燈。',study:'未書寫的一頁：系統被封存，新的研究等待開始。',uncertain:'被遺忘的城鎮：你暫時封住系統，但仍有記憶未能恢復。'},
 choose(s,id){const w=s.world;if(!w.dragonWon||w.ending||!['release','preserve','accept','study'].includes(id))return false;const trust=w.affinity||{};w.ending=id==='preserve'&&(trust.Elias||0)<10?'uncertain':id==='accept'&&(trust.Mira||0)<10?'uncertain':id==='study'&&!w.clues?.includes('blank')?'uncertain':id;return true;}
};if(typeof module!=='undefined')module.exports=Finale;
