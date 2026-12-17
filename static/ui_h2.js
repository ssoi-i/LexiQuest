/* H2 visual decoration only. Existing button nodes, text and handlers are preserved. */
const H2Art=(()=>{
 const npc=['Aldric','Mira','Lucien','Rowan','Finn','Selene','Bram','Noctis','Elias'];
 const gear={knight:['騎士長劍','鋼製頭盔','守衛鎧甲','鋼製戰靴','守護者徽章'],ranger:['森林長弓','遊俠兜帽','輕革護甲','輕行皮靴','森林指引羅盤'],arcanist:['奧術法杖','學者冠帽','符文長袍','秘紋短靴','古代魔導書'],elementalist:['元素法杖','元素冠飾','元素法袍','魔力長靴','元素共鳴水晶']};
 const names=[...Object.entries(gear).flatMap(([k,v])=>v.map((n,i)=>[n,k+i])),['稀有植物','rareHerbs'],['普通藥草','herbs'],['藥草','herbs'],['史萊姆凝膠','gel'],['透明結晶','clear'],['純淨史萊姆核心','core'],['魔力孢子','spore'],['發光菌菇','glow'],['月光菌核','moon'],['魔狼毛皮','fur'],['魔狼尖牙','fang'],['銀月魔晶','silver'],['暗影碎屑','shadow'],['夜影結晶','dark'],['幽夜魔核','star'],['練習短劍','sword'],['皮革護甲','vest'],['森林旅裝','outfit0'],['紫色旅裝','outfit1'],['赤紅旅裝','outfit2'],['午夜藍長衣','outfit3'],['金棕旅行外套','outfit4'],['修復的無名之書','restored'],['LONGING','longing'],['MEMORY','memory'],['IDENTITY','identity'],['金色徽記','badge'],['古代地圖','map'],['石室抄本','scroll'],['技能書與研讀','book']];
 const books=()=>typeof Books==='undefined'?[]:Object.entries(Books.catalog).map(([k,v])=>[v[0],'book_'+k]);
 const skills=()=>typeof Skills==='undefined'?[]:Object.entries(Skills.catalog).map(([k,v])=>[v[2],'skill_'+k]);
 function classify(t,view){
  if(t==='???'||t==='？？？')return 'lock';
  if(view==='mail')return /^【未讀】/.test(t)?'unread':npc.some(n=>t.startsWith(n+'：')||t.startsWith('寫信給 '+n))?'letter':/寫信|寄出|回信|來信|未讀/.test(t)?'letter':null;
  if(view==='board')return /^【進行中】/.test(t)?'active':/^【連續】/.test(t)?'chain':/^【來信相關】/.test(t)?'mailquest':/^【階段】/.test(t)?'stage':/^【日常】/.test(t)?'daily':/英文調查/.test(t)?'book':null;
  if(['bag','shop','wardrobe','books','jobs','loot','battle'].includes(view)){
   const match=[...skills(),...books(),...names].find(([n])=>t.includes(n));if(match)return match[1];
   if(view==='bag'&&/信件|信$/.test(t))return 'letter';
   if(view==='bag'&&/故事紀錄/.test(t))return 'scroll';
  }return null;
 }
 function viewOf(t){return ({旅館信箱:'mail',委託公告欄:'board',任務日誌:'board',背包:'bag',城鎮商店:'shop',旅館衣櫥:'wardrobe',技能書與研讀:'books',職業與技能:'jobs'})[t]||'';}
 function setIcon(b,key){if(!key)return;b.style.setProperty('--h2-icon',`url('/static/assets/ui_h2/${key}.png')`);b.classList.add('h2-icon');}
 function decorate(root,view){if(!root)return;root.dataset.h2View=view;for(const b of root.querySelectorAll('button')){const t=b.textContent.trim(),key=b.dataset.h2Icon||classify(t,view);if(key)setIcon(b,key);else{b.classList.remove('h2-icon');b.style.removeProperty('--h2-icon');}if(view==='mail'){const sender=npc.find(n=>t.startsWith(n+'：')||t.startsWith('【未讀】'+n+'：'));if(sender)b.dataset.h2Sender=sender;else delete b.dataset.h2Sender;b.classList.toggle('h2-unread',t.startsWith('【未讀】'));}else{delete b.dataset.h2Sender;b.classList.remove('h2-unread');}}}
 function refresh(){const place=document.getElementById('place'),story=document.getElementById('story'),choices=document.getElementById('choices'),tool=document.getElementById('toolWindow');const view=viewOf(place?.textContent.trim());if(tool)tool.dataset.h2View=tool.open?view:'';if(story)story.dataset.h2View=view;const combat=choices?.closest('.loot-dialog');decorate(choices,combat?'battle':view);
  for(const d of document.querySelectorAll('.loot-dialog[open]')){if(d.querySelector('#choices'))continue;decorate(d,'loot');}
  for(const s of document.querySelectorAll('.clue-journal section')){const h=s.querySelector('h4');if(!h)continue;const n=h.textContent;let key=/紙鳥/.test(n)?'bird':/絲帶/.test(n)?'ribbon':/木鹿/.test(n)?'badge':/無名之書/.test(n)?'restored':/信|交接單/.test(n)?'letter':/逆序/.test(n)?'longing':'scroll';h.style.setProperty('--h2-icon',`url('/static/assets/ui_h2/${key}.png')`);h.classList.add('h2-icon');}
 }
 if(typeof document!=='undefined'&&typeof MutationObserver!=='undefined'){let pending=false;const observer=new MutationObserver(()=>{if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;refresh();});});observer.observe(document.body,{childList:true,subtree:true,characterData:true});refresh();}
 return {classify,viewOf,refresh};
})();
if(typeof module!=='undefined')module.exports=H2Art;
