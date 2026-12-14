(()=>{
const $=id=>document.getElementById(id);
const scene=$('scene'), stage=$('novelStage'), box=$('dialogueBox'), choices=$('choices'), portrait=$('npcPortrait'), status=$('status'), story=$('story'), next=$('novelNext'), back=$('novelBack'), home=$('choiceHome'), history=$('novelHistory');
let signature='', mode='', records=[];
function showChoices(){mode='choices';stage.dataset.mode=mode;back.hidden=false;choices.querySelector('button:not(:disabled)')?.focus();}
function showLine(){mode='line';stage.dataset.mode=mode;back.hidden=true;next.focus();}
function sync(){
 const npc=!portrait.hidden && !$('game').hidden && $('trial').hidden && $('atlasPanel').hidden;
 if(!npc){if(choices.parentNode!==home)home.append(choices);if(stage.dataset.mode!=='')stage.dataset.mode='';mode='';signature='';if(!back.hidden)back.hidden=true;return;}
 if(choices.parentNode!==stage)stage.append(choices);
 const text=status.textContent.trim(), context=story.textContent.trim(), name=$('place').textContent;
 const key=[name,text,context,portrait.getAttribute('src')].join('|');
 if(key===signature)return;signature=key;
 $('novelSpeaker').textContent=name;$('novelLine').textContent=/是否接受委託/.test(text)?context:(text||context);
 if($('novelLine').textContent){records.push(name+'：'+$('novelLine').textContent);if(records.length>80)records.shift();}
 showLine();
}
next.addEventListener('click',showChoices);back.addEventListener('click',showLine);
$('novelLog').addEventListener('click',()=>{history.replaceChildren();for(const line of records){const p=document.createElement('p');p.textContent=line;history.append(p);} $('novelLogDialog').showModal();});
$('novelLogClose').addEventListener('click',()=>$('novelLogDialog').close());
document.addEventListener('keydown',e=>{if(e.code==='Space'&&mode==='line'&&!$('game').hidden&&!$('novelLogDialog').open&&!/INPUT|TEXTAREA|SELECT|BUTTON/.test(e.target.tagName)){e.preventDefault();showChoices();}});
const observer=new MutationObserver(sync);
observer.observe(portrait,{attributes:true,attributeFilter:['hidden','src']});
for(const el of [status,story,$('place')])observer.observe(el,{childList:true,characterData:true,subtree:true});
for(const el of [$('game'),$('trial'),$('atlasPanel')])observer.observe(el,{attributes:true,attributeFilter:['hidden']});
sync();
})();
