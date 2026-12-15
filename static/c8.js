(()=>{
Combat.profiles.novice=[20,8,3,1,3,1,5,5,3];
const labels={親和:'協助居民處理日常事務',毅力:'協助整理旅館的儲藏室',智慧:'整理古籍與研究筆記',探索:'調查森林中的生物足跡',勇氣:'參與守衛的實戰演練'};
function polish(){for(const b of document.querySelectorAll('button')){const t=b.textContent.trim();const m=t.match(/^(親和|毅力|智慧|探索|勇氣)訓練/);if(m)b.textContent=labels[m[1]]+'（'+m[1]+' +2，1 AP）';if(/^(返回(?:準備|冒險|信件列表|城鎮廣場|商店|上一頁|旅館|地圖|列表)?|取消|關閉|離開試煉)$/.test(t)&&!b.closest('#prologue')&&!b.closest('.game-tools'))b.classList.add('lq-return');else b.classList.remove('lq-return');}}
let queued=false;new MutationObserver(()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;polish();});}}).observe(document.body,{childList:true,subtree:true});polish();
const oldRender=render;render=function(){oldRender();if(!state?.world||$('game').hidden)return;if(state.place==='森林'&&state.world.quest==='done'&&Onboarding.stage(state)==='pending'){for(const b of $('choices').querySelectorAll('button'))if(b.textContent.includes('普通史萊姆'))b.textContent='調查異常史萊姆（主線）';}polish();};
})();
