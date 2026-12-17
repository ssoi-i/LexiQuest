// Manual snapshots keep the original state format. The legacy key is read-only.
const SaveSlots=(()=>{
 const legacy='lexiquest-v002',slots=Array.from({length:5},(_,i)=>legacy+'-slot-'+(i+1));
 const checkpoint=id=>id+'-ending';
 function decode(raw){
  const s=JSON.parse(raw);
  if(!s?.p||!Object.hasOwn(places,s.place)||!Array.isArray(s.seen)||!s.stats||
     (s.history!=null&&!Array.isArray(s.history)))throw Error();
  s.p.pet=({'狐狸':'靈狐','貓':'魔法貓','狗':'守護犬'})[s.p.pet]||s.p.pet;
  s.p=Sprite.normalize(s.p);
  if(!options.pet.includes(s.p.pet)||!Shop.clothes.some(c=>c.id===s.p.outfit))throw Error();
  return s;
 }
 function open(write){
  const home=$('game').hidden;
  if((write&&home)||(!home&&(busy||battle||!$('trial').hidden)))return;
  const d=document.createElement('dialog');
  d.className='master-dialog save-slots';
  d.addEventListener('close',()=>d.remove(),{once:true});
  function add(tag,text){
   const el=document.createElement(tag);el.textContent=text;d.append(el);return el;
  }
  add('h2',write?'儲存旅程':'讀取旅程');
  add('p','僅保存在這個瀏覽器與網址。每份存檔包含當時的學習紀錄。');
  const status=add('p','');status.setAttribute('role','alert');
  function row(id,label){
   const raw=localStorage.getItem(id);
   if(raw===null&&!slots.includes(id))return;
   let summary='空白欄位',valid=false;
   if(raw!==null){
    try{
     const s=decode(raw);
     summary=[s.p.name,'第 '+(s.world?.day||1)+' 日',s.place,'Lv.'+(s.growth?.levels||1),
      (s.history?.length||0)+' 筆作答',s.savedAt?new Date(s.savedAt).toLocaleString('zh-TW'):''].filter(Boolean).join(' ｜ ');
     valid=true;
    }catch{summary='格式異常，已保留原檔';}
   }
   const b=add('button',label+'　'+summary);
   b.disabled=raw===null?!write:!valid;
   b.onclick=()=>{
    const old=state,previous=key;
    try{
     if(write&&raw!==null&&!confirm('覆寫「'+label+'」？原有進度將被取代。'))return;
     if(!write&&!home&&!confirm('讀取「'+label+'」？未儲存的進度將遺失。'))return;
     if(localStorage.getItem(id)!==raw){status.textContent='此欄位已變動，請重新開啟清單。';return;}
     if(write){
      localStorage.setItem(id,JSON.stringify({...state,savedAt:Date.now()}));
      key=checkpoint(id);
      $('status').textContent='已儲存至'+label+'。';
     }else{
      state=decode(raw);
      key=id.endsWith('-ending')?id:checkpoint(id);
      show('game');render();
      $('status').textContent='已讀取'+label+'。';
     }
     d.close();
    }catch{
     if(!write&&state!==old){state=old;key=previous;if(home)show('home');else render();}
     status.textContent=write?'儲存失敗，請檢查瀏覽器空間和權限。':'讀取失敗，原檔已保留。';
    }
   };
  }
  try{
   slots.forEach((id,i)=>row(id,'存檔 '+(i+1)));
   if(!write){
    row(legacy,'舊版存檔');
    [legacy,...slots,legacy+'-new'].forEach((id,i)=>row(checkpoint(id),'終章紀錄 · '+(i===0?'舊版':i>slots.length?'未選欄位':i)));
   }
  }catch{status.textContent='無法存取本機儲存空間。';}
  add('button','取消').onclick=()=>d.close();
  document.body.append(d);d.showModal();
 }
 return {open};
})();
