/* G1c.1: finite correspondence, separate from quest flags and action economy. */
const Mail=(()=>{
const extra=typeof MailLettersG1c!=='undefined'?MailLettersG1c:(typeof require==='function'?require('./mail_letters_g1c.js'):[]);
const names=['Aldric','Mira','Lucien','Rowan','Finn','Selene','Bram','Noctis','Elias'];
const legacy=[{id:'welcome',npc:'Mira',day:1,subject:'歡迎來到白鹿旅館',body:'旅途辛苦了。早餐記得趁熱吃，這裡有一點旅費。',gold:3},{id:'pudding',npc:'Elias',day:2,subject:'永恆之主的正式敕令',body:'凡人！本大人命令你今天也要好好吃飯。至於布丁……咳，這不是重點。',gold:0},{id:'thanks',npc:'Lucien',day:1,quest:true,subject:'關於那封信',body:'信已收到。若有空，歡迎來圖書館研究那些奇怪的文字。',gold:2},{id:'finnApology',npc:'Finn',apology:true,subject:'關於昨天的事',body:'昨天的事，我想我欠你一個道歉。原本只是想讓你熟悉森林裡最常見的魔物，沒想到事情會變成那樣。Mira 說你需要休息，我就先不去打擾你了。等你身體好些，再來森林找我吧。這次我會好好教你一些保命的本事。'}];
const letters=[...legacy,...extra];
const phase=(w,s)=>w.threadsSeen?.[36]?6:w.threadsSeen?.[34]?5:(s?.storySeen?.recognition||w.recognitionDay)?4:w.threadsSeen?.[30]?3:w.threadsSeen?.[22]?2:w.threadsSeen?.[19]?1:0;
const eligible=(l,w,s)=>{const p=phase(w,s);if(p>l.maxPhase||p===6||w.onlyEnding||w.finalPending)return false;if(l.skipWin&&w.bossWins?.[l.skipWin])return false;if(l.afterMail&&(!w.mail?.[l.afterMail]||w.day<(w.mail[l.afterMail].day||w.day)+(l.delay||1)))return false;if(l.preTruth&&w.threadsSeen?.[36])return false;return typeof l.event==='number'?!!w.threadsSeen?.[l.event]:l.event==='recognition'?!!s?.storySeen?.recognition:l.event==='book'?!!s?.storySeen?.dragon_after:false;};
const meet={Aldric:14,Mira:11,Lucien:8,Rowan:7,Finn:10,Selene:9,Bram:6,Noctis:17,Elias:12};
const topics=['詢問近況','分享今天的冒險','約下次見面'];
const response={Aldric:['今日的文件還沒處理完。若有新消息，記得區分目擊與傳聞。','收到你的近況。記下日期與地點，日後才能查證。','公務空檔可以到廣場找我，不必特地等。'],Mira:['旅館今天照常營業。你想吃什麼，可以直接告訴我。','謝謝你寫信給我。出去冒險時也記得休息。','下次回旅館時再聊吧，我會先忙手邊的事。'],Lucien:['我正在整理書頁。還有一些問題沒有足夠證據。','記錄實際看到的事，別急著為它找一個解釋。','圖書館開放時可以來，不需要為此改變行程。'],Rowan:['巡邏照常。訓練的時候記得確認退路。','收到。先保護自己與同伴。','有空到訓練場，不必特地趕來。'],Finn:['今天在整理森林紀錄。泥巴比預期多得多。','你的觀察值得記下來。下次也可以帶著筆記走。','有空在森林碰面吧，先確認路況。'],Selene:['我正在重做實驗，這次只改一個條件！','好極了！記得保留原本的觀察，再比較新結果。','下次在圖書館見。先不要隨意碰我的試劑。'],Bram:['工坊忙著呢，工具還沒收完。','倒楣蛋，出門前先檢查裝備。','有空再來工坊，別把手伸進火爐就行。'],Noctis:['今天的紀錄尚未整理完。','記住你真正看見的東西。','有空再來。無需特意等待。'],Elias:['本大人當然很忙！今天還有布丁的重大事務。','很好，首席助手的冒險報告已收到！','下次再比一場。你可不准忘記。']};
function answer(w,n,t,s){const p=phase(w,s);if(n==='Elias'&&p>=4)return ['今天想自己待一會兒。信我收到了。','你寫的事我讀完了。……謝謝。','現在還不能答應。等我想好再說。'][t];if(n==='Elias'&&p>=2)return ['紙鳥還在。今天不用特地找我。','我讀完了。下次也可以寫些與調查無關的事。','有空就來吧。沒有空也沒關係。'][t];if(n==='Mira'&&p>=4)return ['旅館還是照常。我想給大家一點時間。','你的近況我收到了，我想慢慢認識現在的你。','等你方便再聊，我不會替你安排好每一天。'][t];return response[n][t];}
function record(w,id,def){w.mail[id]??={read:false,claimed:false,replied:false,day:w.day,...(def?{definition:def}:{})};return w.mail[id];}
function setup(w){w.mail??={};w.affinity??={};w.giftDays??={};w.mailG1c??={lastDay:0,lastNpc:'',bonus:{},outgoing:{},sentDay:0};return w.mailG1c;}
const api={letters,names,topics,phase,eligible,
 init(w,s){const m=setup(w);for(const l of legacy)if(l.apology?!!w.finnApology:w.day>=l.day&&(!l.quest||w.quest==='done'))record(w,l.id);if(!s||!['prepare','done'].includes(w.firstAdventure)||w.onlyEnding||w.finalPending||phase(w,s)===6||m.lastDay===w.day)return w.mail;
 // At most one new optional delivery per day. Stale unopened offers are not queued.
 const candidates=extra.filter(l=>!w.mail[l.id]&&eligible(l,w,s));const p=phase(w,s);
 const urgent=candidates.find(l=>l.id==='el_last')||candidates.find(l=>l.npc==='Elias'&&l.maxPhase===p);
 const due=Object.entries(m.outgoing).find(([n,x])=>!x.delivered&&x.due<=w.day);
 const follow=Object.entries(w.mail).find(([id,x])=>x.followDue&&x.followDue<=w.day&&!x.followDone&&this.get(w,id)?.follow);
 if(urgent){record(w,urgent.id);m.lastNpc=urgent.npc;}
 else if(due){const [n,x]=due;const id='out_'+n;record(w,id,{id,npc:n,subject:'回信・'+topics[x.topic],body:answer(w,n,x.topic,s),kind:'私人回信',noReward:true,noReply:true});x.delivered=true;m.lastNpc=n;}
 else if(follow){const [id,x]=follow,l=this.get(w,id);x.followDone=true;if(p<=l.maxPhase){const fid=id+'_follow';record(w,fid,{id:fid,npc:l.npc,subject:l.follow[0],body:l.follow[1],kind:'後續回信',noReward:true,noReply:true});m.lastNpc=l.npc;}else return this.init(w,s);}
 else if(typeof Sidequests!=='undefined'&&w.sidequests?.notes?.some(x=>x.day<=w.day&&!x.sent&&Sidequests.phase(s)<=x.max)){const x=w.sidequests.notes.find(x=>x.day<=w.day&&!x.sent&&Sidequests.phase(s)<=x.max);record(w,x.id,{id:x.id,npc:x.npc,subject:'委託後記',body:x.body,kind:'委託後記',noReward:true,noReply:true});x.sent=true;m.lastNpc=x.npc;}
 else if(candidates.length){const counts={};for(const l of extra)if(w.mail[l.id])counts[l.npc]=(counts[l.npc]||0)+1;const rank=l=>((l.event===34||l.event==='recognition')&&p>=4?10:0)+(l.skipWin?5:0)+(l.kind==='異常來信'?4:0)+(l.npc!==m.lastNpc?1:0)-2*(counts[l.npc]||0);candidates.sort((a,b)=>rank(b)-rank(a));record(w,candidates[0].id);m.lastNpc=candidates[0].npc;}
 else return w.mail;
 m.lastDay=w.day;return w.mail;},
 get(w,id){return w.mail?.[id]?.definition||letters.find(x=>x.id===id);},
 list(w){return Object.entries(w.mail||{}).map(([id,m])=>({id,m,l:this.get(w,id)})).filter(x=>x.l).sort((a,b)=>Number(a.m.read)-Number(b.m.read)||(b.m.day||0)-(a.m.day||0));},
 bond(w,npc,n){setup(w);const before=w.affinity[npc]||0;w.affinity[npc]=Math.min(100,before+n);return w.affinity[npc]-before;},
 read(w,id){const m=this.init(w)[id];if(!m||!this.get(w,id))return false;m.read=true;return true;},
 giftInfo(l){return l?.gold?{gold:l.gold}:l?.gift||{};},
 claim(w,id){const m=this.init(w)[id],l=this.get(w,id),gift=this.giftInfo(l);if(!m||!m.read||m.claimed||!Object.keys(gift).length)return false;m.claimed=true;for(const [k,v] of Object.entries(gift))if(['gold','herbs'].includes(k))w[k]=(w[k]||0)+v;return true;},
 options(w,id,s){const l=this.get(w,id),m=w.mail?.[id];if(!l||!m||l.noReply||m.replied||w.onlyEnding||w.finalPending||phase(w,s)===6)return [];if(l.event!==undefined&&!eligible(l,w,s))return [];if(l.id==='pudding'&&phase(w,s)>=2)return [];return l.choices||[{label:'回信致謝',response:'信已寄出。'}];},
 reply(w,id,index=0,s){const m=this.init(w)[id],l=this.get(w,id),opts=this.options(w,id,s);if(!m||!m.read||!l||!Number.isInteger(index)||!opts[index])return false;m.replied=true;m.choice=index;m.response=opts[index].response;let n=0;const bonus=setup(w).bonus;if(legacy.includes(l))n=2;else if(!l.noReward&&(bonus[l.npc]||0)<3){n=1;}m.reward=this.bond(w,l.npc,n);if(!legacy.includes(l)&&m.reward)bonus[l.npc]=(bonus[l.npc]||0)+m.reward;if(l.follow)m.followDue=w.day+1;return true;},
 canSend(w,n,s){const m=setup(w);return names.includes(n)&&!!w.threadsSeen?.[meet[n]]&&!m.outgoing[n]&&m.sentDay!==w.day&&['prepare','done'].includes(w.firstAdventure)&&!w.finalPending&&!w.onlyEnding&&phase(w,s)<6;},
 send(w,n,t,s){if(!this.canSend(w,n,s)||!Number.isInteger(t)||!topics[t])return false;const m=setup(w);m.sentDay=w.day;m.outgoing[n]={topic:t,due:w.day+1,delivered:false};return true;},
 gift(w,npc){setup(w);if(!names.includes(npc)||w.herbs<1||w.giftDays[npc]===w.day)return false;w.herbs--;w.giftDays[npc]=w.day;this.bond(w,npc,3);return true;}
};return api;})();
if(typeof module!=='undefined')module.exports=Mail;
