/* Optional local testing tool. Enable with ?dev=1. No automatic save. */
(()=>{
if(new URLSearchParams(location.search).get('dev')!=='1')return;
let backup=null;
const button=document.createElement('button');button.textContent='🛠 開發者測試';button.type='button';document.querySelector('.game-tools').append(button);
function open(){
 if(!state?.world||$('game').hidden||battle||busy||!$('trial').hidden||document.querySelector('dialog[open]')){alert('請先結束戰鬥、試煉或劇情視窗。');return;}
 const w=state.world,g=Growth.init(state),j=Jobs.init(state),d=document.createElement('dialog');d.className='master-dialog';d.style.cssText='max-width:680px;width:90%;max-height:85vh;overflow:auto';
 const add=(tag,t,parent=d)=>{const e=document.createElement(tag);e.textContent=t;parent.append(e);return e;};
 add('h2','開發者測試模式');add('p','只修改目前遊戲狀態，不跳過劇情，不自動覆寫正式存檔。修改後的學習紀錄不適合用於正式評量。');
 const fields=[];function field(n,v,min,max,fn){const row=add('label',n);row.style.cssText='display:flex;justify-content:space-between;align-items:center;gap:12px;margin:6px 0';const x=document.createElement('input');x.type='number';x.min=min;x.max=max;x.step=1;x.value=v??0;x.style.width='110px';row.append(x);fields.push({x,min,max,fn});return x;}
 const day=field('遊戲天數',w.day,1,9999,v=>{if(w.day!==v){w.day=v;delete w.dayStart;delete w.nightDay;delete w.nightUsed;}});
 const ap=field('行動力',w.ap,0,3,v=>{w.ap=v;w.apDay=w.day;w.minute=[1200,1020,780,480][v];});
 field('金幣',w.gold,0,999999,v=>w.gold=v);field('藥草',w.herbs,0,9999,v=>w.herbs=v);field('稀有植物',w.rareHerbs,0,9999,v=>w.rareHerbs=v);
 add('h3','角色能力');for(const n of ['勇氣','智慧','親和','探索','毅力'])field(n,state.stats[n],0,100,v=>state.stats[n]=v);
 const xp=field('學習經驗 XP（自動換算等級）',g.xp,0,999999,v=>{g.xp=v;g.levels=[0,100,250,450,700,1000].filter(t=>v>=t).length;});
 field('技能點',j.points,0,9999,v=>j.points=v);field('旅伴默契',state.bond,0,100,v=>state.bond=v);
 add('h3','人物好感');for(const n of Affinity.names)field(n,w.affinity?.[n],0,100,v=>(w.affinity??={})[n]=v);
 const heal=add('label','');const cb=document.createElement('input');cb.type='checkbox';cb.checked=true;heal.append(cb,document.createTextNode(' 套用時補滿 HP / MP'));
 const msg=add('p','');const act=(t,fn)=>{const b=add('button',t);b.type='button';b.onclick=fn;return b;};
 act('套用修改',()=>{if(fields.some(({x,min,max})=>x.value===''||!Number.isInteger(Number(x.value))||Number(x.value)<min||Number(x.value)>max)){msg.textContent='請確認所有數值均為範圍內整數。';return;}backup=JSON.stringify(state);for(const {x,fn} of fields)fn(Number(x.value));if(cb.checked){const p=Combat.sync(state);w.hp=p.hp;w.mp=p.mp;}state.devModified=true;d.close();render();});
 act('一鍵滿足當前任務條件',()=>{
 const row=document.querySelector('#roadGuide .g11-item:not(.g11-done)');
 const label=row?.querySelector('summary span:last-child')?.textContent||row?.querySelector('summary')?.textContent||'';
 if(!label){msg.textContent='目前沒有可辨識的未完成主線。';return;}
 backup=JSON.stringify(state);
 const changes=[];const floor=(o,k,v)=>{if((Number(o[k])||0)<v){o[k]=v;changes.push(k+' → '+v);}};
 const level=v=>{floor(g,'xp',[0,100,250,450,700,1000][Math.min(6,v)-1]);g.levels=Math.max(g.levels||1,v);};
 const date=v=>{if(w.day<v){w.day=v;delete w.dayStart;delete w.nightDay;delete w.nightUsed;changes.push('日期 → '+v);}};
 const job=j.current||w.preferredJob,sec={knight:'毅力',ranger:'勇氣',arcanist:'毅力',elementalist:'探索'};
 const ev=Threads.events.find(e=>label.includes(e[2]+'・'+e[6]));
 if(ev){date(ev[1]);floor(w.affinity??={},ev[2],ev[4]);floor(state.stats,'智慧',ev[5]);if(ev[0]===34&&!state.storySeen?.recognition){date(30);floor(w.affinity,'Mira',40);}}
 else if(/購買基礎裝備/.test(label))floor(w,'gold',16);
 else if(/學習至 Lv.2/.test(label))level(2);
 else if(/職業試煉/.test(label)&&job&&Jobs.catalog[job]){floor(state.stats,Jobs.catalog[job].stat,35);floor(state.stats,sec[job],15);level(2);}
 else if(/相認|Mira 的故事|旅館故事/.test(label)){date(30);floor(w.affinity??={},'Mira',40);}
 else if(/相認後經過日數/.test(label)&&state.storySeen?.recognition)date((w.recognitionDay||w.day)+2);
 else if(/完整職業裝備|導師信物/.test(label))floor(w,'gold',250);
 else {const match=label.match(/(勇氣|智慧|親和|探索|毅力|學習等級)\s*\d+\s*\/\s*(\d+)/);if(match){if(match[1]==='學習等級')level(+match[2]);else floor(state.stats,match[1],+match[2]);}}
 if(j.current&&/史萊姆之王|遺跡守護者|記憶巨龍|核心對峙|挑戰/.test(label)){const id=!w.bossWins?.king?'king':!w.bossWins?.guardian?'guardian':!w.dragonWon?'dragon':'elias';for(const [n,v,m] of Progression.requirements(state,id)){if(n==='學習等級')level(m);else if(['勇氣','智慧','親和','探索','毅力'].includes(n))floor(state.stats,n,m);}if(id==='dragon'){date(Math.max(35,(w.recognitionDay||0)+2));floor(w.affinity??={},'Mira',40);floor(w,'gold',250);}}
 w.ap=3;w.apDay=w.day;w.minute=480;
 if(ev){for(const minute of [480,780,1140]){w.minute=minute;if(Schedule.present(state,ev[2]))break;}if(!Schedule.present(state,ev[2]))w.minute=480;}
 const p=Combat.sync(state);w.hp=p.hp;w.mp=p.mp;state.devModified=true;
 d.close();render();alert('已準備：'+label+'\n'+(changes.join('、')||'無額外數值門檻')+'\n已補滿 AP、HP、MP。仍須親自完成劇情、購買、答題或戰鬥；未完成的前置事件不會被跳過。');
 });
 act('填入 Lv.6 經驗',()=>xp.value=1000);act('填滿行動力',()=>ap.value=3);act('還原上次修改前狀態',()=>{if(!backup){msg.textContent='本次頁面尚無修改備份。';return;}if(!confirm('還原後，修改以來的遊戲進度也會消失。確定？'))return;state=JSON.parse(backup);backup=null;d.close();render();});act('取消',()=>d.close());d.addEventListener('close',()=>d.remove(),{once:true});document.body.append(d);d.showModal();
}
button.onclick=open;
})();
