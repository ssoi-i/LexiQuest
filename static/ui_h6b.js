/* H6b presentation adapter. Reads the already rendered numbers, never mutates
   player state, progression, saves, costs or timers. Raw HUD text is the fallback. */
const H6Hud=(()=>{
  const names=new Set(['Aldric','Mira','Lucien','Rowan','Finn','Selene','Bram','Noctis','Elias']);
  const pair=(hp,max)=>Number.isSafeInteger(hp)&&Number.isSafeInteger(max)&&max>0?{current:hp,max}:null;
  function parseVitals(statsText,vitalsText){
    // battleStatus refreshes the combat stats even on turns when #vitals is stale.
    const patterns=[
      [String(statsText||''),/血量\s*(-?\d+)\s*\/\s*(\d+)\s*｜\s*魔力\s*(-?\d+)\s*\/\s*(\d+)/],
      [String(vitalsText||''),/HP\s*(-?\d+)\s*\/\s*(\d+)\s*·\s*MP\s*(-?\d+)\s*\/\s*(\d+)/]
    ];
    for(const [text,re] of patterns){
      const m=text.match(re);
      if(!m)continue;
      const hp=pair(+m[1],+m[2]),mp=pair(+m[3],+m[4]);
      if(hp&&mp)return {hp,mp};
    }
    return null;
  }
  function parseAP(text){
    const m=String(text||'').match(/行動力\s*(\d+)\s*\/\s*(\d+)/);
    if(!m||+m[2]!==3||+m[1]>3)return null;
    return +m[1];
  }
  function inventoryGroup(text,group,bookNames=[]){
    const t=String(text||'').trim();
    if(t.includes('技能書與研讀')||group==='book')return 2;
    if(group==='gear'||/^[👕⚔]/u.test(t)||t.startsWith('穿戴皮革護甲'))return 0;
    if(group==='story'||group==='material')return 1;
    if(bookNames.some(n=>n&&t.includes(n)))return 2;
    return 1;
  }
  function mount(doc,Observer){
    const get=id=>doc.getElementById(id);
    const vital=get('vitals'), stats=get('stats'), ap=get('ap'), relations=get('relationSummary');
    const bars=get('h6VitalBars'), apMeter=get('h6APMeter');
    const hp=get('h6HP'), mp=get('h6MP'), hpValue=get('h6HPValue'), mpValue=get('h6MPValue'), apValue=get('h6APValue');
    if(!vital||!stats||!ap||!bars||!apMeter||!hp||!mp||!hpValue||!mpValue||!apValue)return null;
    const segments=[...apMeter.querySelectorAll('.h6-ap-segments span')];
    const text=(el,value)=>{if(el.textContent!==value)el.textContent=value;};
    function meter(el,label,v){
      el.max=v.max;
      el.value=Math.max(0,Math.min(v.max,v.current));
      el.setAttribute('aria-valuetext',v.current+' / '+v.max);
      text(label,v.current+' / '+v.max);
    }
    function refresh(){
      const values=parseVitals(stats.firstElementChild?.textContent,vital.textContent);
      bars.hidden=!values;
      // Original text stays visible when the adapter cannot parse or is disabled.
      vital.classList.toggle('h6-hud-replaced',!!values);
      if(values){meter(hp,hpValue,values.hp);meter(mp,mpValue,values.mp);}
      const count=parseAP(ap.textContent);
      apMeter.hidden=count===null;
      ap.classList.toggle('h6-hud-replaced',count!==null);
      if(count!==null){text(apValue,count+' / 3');segments.forEach((seg,i)=>seg.classList.toggle('h6-active',i<count));}
      if(relations)for(const card of relations.querySelectorAll('.relation-mini')){
        const n=card.textContent.split('·')[0].trim();
        if(names.has(n)){
          card.dataset.h6Npc=n;
          card.querySelector('progress')?.setAttribute('aria-label',n+' 好感度');
        }
      }
    }
    refresh();
    if(typeof Observer!=='function')return {refresh};
    const observer=new Observer(refresh);
    // Observed nodes are the raw sources, not our own output; no observer loop.
    for(const node of [vital,stats,ap,relations].filter(Boolean))observer.observe(node,{childList:true,characterData:true,subtree:true});
    return {refresh,observer};
  }
  return {parseVitals,parseAP,inventoryGroup,mount};
})();
if(typeof module!=='undefined')module.exports=H6Hud;
else if(typeof document!=='undefined')H6Hud.mount(document,typeof MutationObserver==='undefined'?null:MutationObserver);
