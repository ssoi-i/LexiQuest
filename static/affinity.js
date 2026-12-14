const Affinity={
 names:['Aldric','Mira','Lucien','Rowan','Finn','Selene','Bram','Noctis','Elias'],
 stage(v){return v>=100?'至深信賴':v>=80?'深厚羈絆':v>=60?'信任':v>=40?'友人':v>=20?'熟悉':'初識';},
 init(w){w.affinity??={};w.relationships??={last:{},paid:{},snapshot:{}};const r=w.relationships;for(const n of this.names){const v=Math.max(0,Math.min(100,w.affinity[n]||0));r.last[n]??=w.day;if(r.snapshot[n]!==undefined&&r.snapshot[n]!==v)r.last[n]=w.day;let a=v;if(v>0&&v<60){const loss=Math.floor((w.day-r.last[n])/7);if(loss>0){a=Math.max(0,v-loss);r.last[n]+=loss*7;}}w.affinity[n]=a;r.snapshot[n]=a;}return r;},
 touch(w,n){const r=this.init(w);r.last[n]=w.day;r.snapshot[n]=w.affinity[n]||0;},
 perks:{Aldric:['補助金','gold',5],Mira:['免費餐點','hp',15],Lucien:['研讀補助','gold',4],Rowan:['戰鬥訓練','勇氣',2],Finn:['採集物資','herbs',2],Selene:['魔力恢復','mp',10],Bram:['裝備維護補助','gold',4],Noctis:['古文研究','智慧',2],Elias:['旅途鼓勵','毅力',2]},
 claim(s,n){const w=s.world,r=this.init(w),p=this.perks[n];if(!p||w.affinity[n]<40||w.day-(r.paid[n]??-99)<3)return false;const [,k,v]=p;if(k==='hp'||k==='mp')w[k]=Math.min(w[k==='hp'?'maxHp':'maxMp']||0,(w[k]||0)+v);else if(k in s.stats)s.stats[k]=Math.min(100,s.stats[k]+v);else w[k]=(w[k]||0)+v;r.paid[n]=w.day;this.touch(w,n);return true;},
 greeting(n,v){const lines=['有什麼事嗎？','又見面了。今天過得如何？','很高興見到你，有空的話坐一會兒吧。','有需要就告訴我，我會盡力幫忙。','你來了。能與你並肩走到今天，我很珍惜。','無論接下來發生什麼，我都會記得我們一起走過的路。'];return n==='Elias'&&v>=40?'本大人准許你今日繼續擔任首席助手！':lines[v>=100?5:Math.min(4,Math.floor(v/20))];}
};
if(typeof module!=='undefined')module.exports=Affinity;
