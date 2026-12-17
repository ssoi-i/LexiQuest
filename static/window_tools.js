(()=>{
const d=document.createElement('dialog');d.id='toolWindow';d.className='tool-window';const close=document.createElement('button');close.textContent='✕ 關閉';close.className='tool-close';const body=document.createElement('div');d.append(close,body);document.body.append(d);
const ids=['place','story','atlasPanel','status','choiceHome'];let anchors=[],mode='';
function restore(){for(const [node,anchor] of anchors){anchor.replaceWith(node);}anchors=[];mode='';}
function finish(){if(!d.open)return;restore();d.close();render();}
close.onclick=finish;d.addEventListener('cancel',e=>{e.preventDefault();finish();});
// H2: inventory reads existing state; no new storage or item rewards.
function inventory(){
 const w=Shop.init(state),root=$('choices');
 const armor=[...root.querySelectorAll('button')].find(b=>b.textContent.startsWith('穿戴皮革護甲'));
 root.replaceChildren();$('story').textContent='冒險者的收藏｜點擊物品查看用途與裝備資訊。';
 const item=(name,desc,icon,group)=>{const b=addChoice(name,()=>{$('status').textContent=name+'｜'+desc;});b.classList.add('inventory-item');b.dataset.h2Icon=icon;b.dataset.h2Group=group;return b;};
 if(w.herbs)item('普通藥草 ×'+w.herbs,'可出售、贈送或在戰鬥中恢復血量。','herbs','material');
 if(w.rareHerbs)item('稀有植物 ×'+w.rareHerbs,'稀有採集物，可出售或用於戰鬥魔力恢復。','rareHerbs','material');
 for(const id of w.clothes){const c=Shop.clothes.find(x=>x.id===id),wearing=JobGuidance.body(state)===id,j=Jobs.init(state).current;const b=item((c?.name||id)+(wearing?'（穿著中）':j&&state.p.outfit===id?'（旅裝外觀）':''),JobGuidance.desc(id),'outfit'+Math.max(0,Shop.clothes.indexOf(c)),'gear');b.onclick=()=>{Shop.wear(state,id);Combat.sync(state);shopPanel('bag','已更換'+(j?'旅裝外觀':'身體裝備')+'：'+(c?.name||id));inventory();};}
 for(const id of w.basicGear||[]){const equipped=!Jobs.init(state).current&&(id==='sword'||JobGuidance.body(state)==='vest');const b=item((Combat.gear[id]?.name||id)+(equipped?'（穿戴中）':'（已持有）'),id==='vest'?'防禦 +4':'攻擊 +4',id==='vest'?'vest':'sword','gear');if(id==='vest'&&!Jobs.init(state).current)b.onclick=()=>{w.bodyGear='vest';Combat.sync(state);shopPanel('bag','已穿戴皮革護甲｜防禦 +4');inventory();};}
 const gearNames={knight:['騎士長劍','鋼製頭盔','守衛鎧甲','鋼製戰靴','守護者徽章'],ranger:['森林長弓','遊俠兜帽','輕革護甲','輕行皮靴','森林指引羅盤'],arcanist:['奧術法杖','學者冠帽','符文長袍','秘紋短靴','古代魔導書'],elementalist:['元素法杖','元素冠飾','元素法袍','魔力長靴','元素共鳴水晶']};
 for(const [job,ids] of Object.entries(w.profGear||{}))for(const i of new Set(ids))if(gearNames[job]?.[i])item(gearNames[job][i],Jobs.catalog[job].name+'專用｜'+Preparation.gearText(job,i)+(Jobs.init(state).current===job?'｜已自動裝備':''),job+i,'gear');
 for(const id of Books.init(state).owned)item(Books.catalog[id]?.[0]||id,'可於技能書與研讀使用。','book_'+id,'book');
 const m=w.main||{};for(const [n,desc,has,art] of [['金色徽記','白鹿與三顆星。',true,'badge'],['邀請信','Come back when you are ready.',true,'letter'],['Aldric 的密封信','收件人：Lucien。',w.quest==='accepted','letter'],['古代地圖','通往古代遺跡的道路。',m.ruins,'map'],['石室抄本','A record is not a life.',m.archive,'scroll'],['高塔信件','記得留一個布丁給我。',m.seal,'letter']])if(has)item(n,desc,art,'story');
 if(w.dragonWon)item('修復的無名之書','LONGING、MEMORY 與 IDENTITY 已融合。','restored','story');
 else {if(w.bossWins?.king)item('文字碎片 · LONGING','思念：史萊姆之王吐出的碎片。','longing','story');if(w.bossWins?.guardian)item('文字碎片 · MEMORY','記憶：遺跡守護者核心釋出的碎片。','memory','story');}
 for(const [k,v] of Object.entries(w.personalStories||{}))item('故事紀錄 · '+v.title,'你的選擇：'+v.answer,'scroll','story');
 if(armor)root.append(armor);
 addChoice(Onboarding.booksKnown()?'技能書與研讀':'???',bookPanel).disabled=!Onboarding.booksKnown();addChoice('返回',finish);
}
for(const id of ['atlas','mail','bag','jobs','sideOpen']){const b=$(id),original=b.onclick;b.onclick=()=>{if(!state||busy||battle||!$('trial').hidden||d.open)return;if(id==='mail'&&state.place!=='旅館'){ $('status').textContent='請回旅館查看信箱。';return;}mode=id;for(const k of ids){const n=$(k),a=document.createComment(k);n.before(a);anchors.push([n,a]);body.append(n);}d.showModal();try{original();if(id==='bag')inventory();}catch(e){finish();throw e;}};}
const oldSide=sidePanel;sidePanel=function(board=false){if(!d.open){mode='sideOpen';for(const k of ids){const n=$(k),a=document.createComment(k);n.before(a);anchors.push([n,a]);body.append(n);}d.showModal();}return oldSide(board);};
body.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.textContent.trim()==='返回'||b.classList.contains('map-node')){if(d.open)finish();}});
$('loadGame').onclick=()=>{if(busy||battle||!$('trial').hidden)return;if(!localStorage.getItem(key)){$('status').textContent='尚無存檔。';return;}if(confirm('讀取存檔？未儲存的進度將遺失。'))$('resume').click();};
})();
