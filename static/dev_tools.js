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
 act('填入 Lv.6 經驗',()=>xp.value=1000);act('填滿行動力',()=>ap.value=3);act('還原上次修改前狀態',()=>{if(!backup){msg.textContent='本次頁面尚無修改備份。';return;}if(!confirm('還原後，修改以來的遊戲進度也會消失。確定？'))return;state=JSON.parse(backup);backup=null;d.close();render();});act('取消',()=>d.close());d.addEventListener('close',()=>d.remove(),{once:true});document.body.append(d);d.showModal();
}
button.onclick=open;
})();
