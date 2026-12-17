/* H4 presentation only; no battle stats, flags or rewards are modified. */
const H4Art=(()=>{
 const base='/static/assets/battle_h4/';
 const bosses=['king','guardian','dragon','elias'];
 const common=['slime','mushroom','wolf','wizard','nightSlime','nightBeast'];
 const names={king:'史萊姆之王',guardian:'遺跡守護者',dragon:'無名之書',elias:'Elias',slime:'普通史萊姆',mushroom:'魔化蘑菇',wolf:'暗影狼',wizard:'黑暗魔法師',nightSlime:'夜影史萊姆',nightBeast:'深夜的無名魔獸'};
 const acts=['最後一場遊戲','被遺忘的孩子','唯一的孩子','沒有名字的孩子'];
 const pages=['消失的文字','被改寫的往事','空白的名字'];
 function descriptor(b){if(!b||b.done||![...bosses,...common].includes(b.id))return null;const phase=b.id==='elias'?Math.max(1,Math.min(4,(b.phase||0)+1)):b.id==='dragon'?Math.max(1,Math.min(3,(b.phase||0)+1)):1;return {id:b.id,phase,url:base+(b.id==='elias'?'elias_'+phase+'.webp':b.id+(bosses.includes(b.id)?'.webp':'.png')),title:names[b.id],subtitle:b.id==='elias'?acts[phase-1]:b.id==='dragon'?pages[phase-1]:b.id==='king'?'GNIGNOL':b.id==='guardian'?'失落的指令':'',horror:b.id==='elias'?phase===3?2:phase===2?1:0:0};}
 function sceneData(id){const scenes={king_before:['king',0],guardian_before:['guardian',0],dragon:['dragon',0],only_intro:['elias',0],only_p2:['elias',1],only_p3:['elias',2],only_p4:['elias',3],only_after:['elias',3]};const s=scenes[id];return s?descriptor({id:s[0],phase:s[1]}):null;}
 function reduce(){return typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;}
 function pulse(node,level){if(!level||reduce())return;node.classList.remove('h4-pulse-1','h4-pulse-2');void node.offsetWidth;node.classList.add('h4-pulse-'+level);}
 function battleView(b){const stage=document.getElementById('novelStage');if(!stage)return;let card=document.getElementById('h4BattleArt');const info=descriptor(b);if(!info){card?.remove();stage.classList.remove('h4-in-battle');return;}const portrait=document.getElementById('npcPortrait');if(portrait)portrait.hidden=true;if(!card){card=document.createElement('figure');card.id='h4BattleArt';card.className='h4-battle-art';const img=document.createElement('img');const cap=document.createElement('figcaption');card.append(img,cap);stage.append(card);}stage.classList.add('h4-in-battle');const token=info.id+':'+info.phase;const change=card.dataset.token!==token;card.dataset.token=token;card.dataset.enemy=info.id;card.dataset.phase=String(info.phase);const img=card.querySelector('img');if(change){img.src=info.url;img.alt=info.title;card.querySelector('figcaption').textContent=info.title+(info.subtitle?' · '+info.subtitle:'');pulse(card,info.horror);} }
 function scene(dialog,bg,id){const info=sceneData(id);dialog.classList.remove('h4-scene','h4-pulse-1','h4-pulse-2');delete dialog.dataset.h4Phase;if(!info)return;dialog.classList.add('h4-scene');dialog.dataset.h4Phase=String(info.phase);bg.classList.add('h4-scene-art');bg.style.backgroundImage=`url("${info.url}")`;bg.dataset.enemy=info.id;bg.setAttribute('role','img');bg.setAttribute('aria-label',info.title+' '+info.subtitle);}
 function enter(dialog,id){const info=sceneData(id);if(info)pulse(dialog,info.horror);}
 return {descriptor,sceneData,battleView,scene,enter};
})();
if(typeof module!=='undefined')module.exports=H4Art;
else {
 const oldH4Status=battleStatus;battleStatus=function(...a){const ret=oldH4Status(...a);H4Art.battleView(battle);return ret;};
 const oldH4Render=render;render=function(...a){const ret=oldH4Render(...a);H4Art.battleView(battle);return ret;};
 const oldH4Finish=finishBattleTurn;finishBattleTurn=function(...a){const ret=oldH4Finish(...a);H4Art.battleView(battle);return ret;};
}
