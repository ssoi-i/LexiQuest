const Mail={
 letters:[{id:'welcome',npc:'Mira',day:1,subject:'歡迎來到白鹿旅館',body:'旅途辛苦了。早餐記得趁熱吃，這裡有一點旅費。',gold:3},{id:'pudding',npc:'Elias',day:2,subject:'永恆之主的正式敕令',body:'凡人！本大人命令你今天也要好好吃飯。至於布丁……咳，這不是重點。',gold:0},{id:'thanks',npc:'Lucien',day:1,quest:true,subject:'關於那封信',body:'信已收到。若有空，歡迎來圖書館研究那些奇怪的文字。',gold:2}],
 init(w){w.mail??={};w.affinity??={};w.giftDays??={};for(const l of this.letters)if(w.day>=l.day&&(!l.quest||w.quest==='done'))w.mail[l.id]??={read:false,claimed:false,replied:false};return w.mail;},
 bond(w,npc,n){this.init(w);w.affinity[npc]=Math.min(100,(w.affinity[npc]||0)+n);},
 read(w,id){const m=this.init(w)[id];if(!m)return false;m.read=true;return true;},
 claim(w,id){const m=this.init(w)[id],l=this.letters.find(x=>x.id===id);if(!m||!m.read||m.claimed||!l.gold)return false;m.claimed=true;w.gold+=l.gold;return true;},
 reply(w,id){const m=this.init(w)[id],l=this.letters.find(x=>x.id===id);if(!m||!m.read||m.replied)return false;m.replied=true;this.bond(w,l.npc,2);return true;},
 gift(w,npc){this.init(w);if(!['Mira','Elias','Lucien','Aldric','Rowan','Finn','Selene','Bram','Noctis'].includes(npc)||w.herbs<1||w.giftDays[npc]===w.day)return false;w.herbs--;w.giftDays[npc]=w.day;this.bond(w,npc,3);return true;}
};if(typeof module!=='undefined')module.exports=Mail;
