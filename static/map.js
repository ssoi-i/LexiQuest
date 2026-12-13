const Atlas={
 nodes:{旅館:{name:'白鹿旅館',x:18,y:65},村莊:{name:'艾德米爾廣場',x:50,y:50},森林:{name:'低語森林',x:50,y:30},圖書館:{name:'艾德米爾圖書館',x:82,y:50},森林深處:{name:"森林深處",x:50,y:8},訓練場:{name:"城鎮訓練場",x:50,y:85}},
 roads:[['旅館','村莊'],['村莊','森林'],['村莊','圖書館'],['森林','森林深處'],['村莊','訓練場']],
 route(from,to){if(!this.nodes[from]||!this.nodes[to])return [];const queue=[[from]],seen=new Set([from]);while(queue.length){const path=queue.shift(),last=path.at(-1);if(last===to)return path;for(const road of this.roads){if(!road.includes(last))continue;const next=road.find(n=>n!==last);if(!seen.has(next)){seen.add(next);queue.push([...path,next]);}}}return [];},
 thought(s){const w=s.world;w.thoughts??={enabled:true,last:-999,text:''};const t=w.thoughts,now=w.day*1440+w.minute;if(!t.enabled)return '';if(now-t.last<60)return t.text;t.last=now;const lines=w.minute>=1320||w.minute<360?['這麼晚了，城鎮似乎安靜得有些奇怪。']:s.place==='森林'?['那隻戴王冠的史萊姆，究竟是誰加冕的？']:s.place==='圖書館'?['這裡的書多得像是永遠讀不完。']:w.clothes?.length>=4?['拯救世界之前，至少得確保自己穿得好看。']:w.quest==='accepted'?['那封信還在背包裡，圖書館在廣場東側。']:['今天又會遇見什麼呢？'];const trait=typeof Traits!=='undefined'&&Traits.catalog.find(x=>Traits.has(s,x.id)&&x.thought&&(s.place==='森林'||(x.id==='night'&&w.minute>=1320)));t.text=trait?trait.thought:lines[0];return t.text;}
};
if(typeof module!=='undefined')module.exports=Atlas;
