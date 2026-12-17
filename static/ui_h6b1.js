/* H6b.1: presentation only. A gold change is observed after the original
   screen updates; no reward is granted or persisted by this module. */
const H6b1UI=(()=>{
 const phaseMap={'上午':'morning','中午':'noon','下午':'afternoon','夜晚':'night'};
 function phaseFromClock(text){return phaseMap[String(text||'').trim().split('·').pop().trim()]||null;}
 function balanceFromText(text){const m=String(text||'').match(/^\s*◈\s*(\d+)\s*G\s*$/);return m&&Number.isSafeInteger(+m[1])?+m[1]:null;}
 function tracker(){let owner=null,previous=null;return (current,balance,visible)=>{
   if(!current||balance===null){owner=current;previous=null;return 0;}
   const delta=owner===current&&previous!==null&&visible?Math.max(0,balance-previous):0;
   owner=current;previous=balance;return delta;
 };}
 function mount(doc,getOwner,Observer){
  const get=id=>doc.getElementById(id),game=get('game'),clock=get('clock'),gold=get('gold');
  if(!game||!clock||!gold)return null;
  const track=tracker();let timer=null,toastTimer=null,toast=null;
  function removeToast(){if(toast){toast.remove();toast=null;}}
  function reward(delta){
   // Use the existing modal's top layer if a claim opens/keeps a tool dialog.
   removeToast();clearTimeout(toastTimer);
   const dialogs=[...doc.querySelectorAll('dialog[open]')];
   const host=dialogs.at(-1)||doc.body;
   toast=doc.createElement('div');toast.className='h6-reward-toast';toast.setAttribute('role','status');
   const coin=doc.createElement('span');coin.className='h6-reward-coin';coin.setAttribute('aria-hidden','true');coin.textContent='◈';
   const label=doc.createElement('span');label.textContent='+'+delta+' G';
   toast.append(coin,label);host.append(toast);
   gold.classList.remove('loot-gold');void gold.offsetWidth;gold.classList.add('loot-gold');
   clearTimeout(timer);timer=setTimeout(()=>gold.classList.remove('loot-gold'),850);
   toastTimer=setTimeout(removeToast,2100);
  }
  function refresh(){
   const phase=phaseFromClock(clock.textContent);
   if(phase&&!game.hidden)doc.body.dataset.h6Phase=phase;else delete doc.body.dataset.h6Phase;
   const delta=track(getOwner(),balanceFromText(gold.textContent),!game.hidden);
   if(delta)reward(delta);
   if(game.hidden){removeToast();gold.classList.remove('loot-gold');}
  }
  refresh();
  if(typeof Observer!=='function')return {refresh};
  const obs=new Observer(refresh);
  obs.observe(game,{attributes:true,attributeFilter:['hidden']});
  for(const n of [clock,gold])obs.observe(n,{childList:true,characterData:true,subtree:true});
  return {refresh,observer:obs};
 }
 return {phaseFromClock,balanceFromText,tracker,mount};
})();
if(typeof module!=='undefined')module.exports=H6b1UI;
else if(typeof document!=='undefined')H6b1UI.mount(document,()=>typeof state==='undefined'?null:state,typeof MutationObserver==='undefined'?null:MutationObserver);
