const MasterNarrative=(()=>{
 const el=id=>document.getElementById(id), make=(tag,text)=>{const n=document.createElement(tag);if(text)n.textContent=text;return n;};
 const dialog=make('dialog');dialog.className='master-dialog';document.body.append(dialog);let current=null,idx=0,after=null;
 const button=(root,label,fn)=>{const b=make('button',label);b.type='button';b.onclick=fn;root.append(b);return b;};
 function finish(){const cb=after;current=null;after=null;dialog.close();if(cb)cb();setTimeout(check,0);}
 dialog.addEventListener('cancel',e=>{e.preventDefault();finish();});
 function draw(){dialog.replaceChildren();const event=MasterScenes[current], [speaker,text]=event.lines[idx];const bg=make('div');bg.className='master-bg scene';bg.dataset.place=state.place;dialog.append(bg);const title=make('h3',event.title+' · '+(idx+1)+' / '+event.lines.length);dialog.append(title);const row=make('div');row.className='master-line';if(speaker!=='旁白'){const img=make('img');img.alt=speaker;Portraits.apply(img,speaker,text);row.append(img);}const copy=make('div');if(speaker!=='旁白')copy.append(make('strong',speaker));copy.append(make('p',text.replaceAll('{player_name}',state.p.name)));row.append(copy);dialog.append(row);const controls=make('div');controls.className='master-controls';dialog.append(controls);button(controls,'上一段',()=>{if(idx>0){idx--;draw();}}).disabled=idx===0;button(controls,idx+1===event.lines.length?'結束':'繼續 ▾',()=>{if(++idx>=event.lines.length)finish();else draw();});button(controls,'略過本幕',finish);}
 function play(id,cb){if(dialog.open||!MasterScenes[id])return false;current=id;idx=0;after=cb;draw();dialog.showModal();return true;}
 function seen(){return state.storySeen??={};}
 function trigger(id,cb){if(seen()[id]){cb?.();return;}return play(id,()=>{seen()[id]=true;cb?.();});}
 function prologue(i){const root=el('prologueChoices'),text=el('prologueText');root.replaceChildren();text.textContent='';const heading=el('prologue').querySelector('h2');heading.textContent='序章 · 未抵達的旅人';const page=t=>{text.textContent=t;};const next=(label,j)=>button(root,label,()=>prologue(j));
 if(i===0){page('在這片大陸上，文字可以點亮一盞不需要油的燈，可以使互不相識的人訂下契約，也可以讓一段早已消逝的聲音，在數十年後重新被人聽見。\n但文字沒有辦法保證寫下它的人誠實。');next('繼續',1);}
 else if(i===1){page('離開故鄉之前，你收到一封來自艾德米爾的邀請信。它躺在門口，沒有郵戳。');const b=button(root,'♧　✦ ✦ ✦\n拆開白鹿封蠟',()=>prologue(2));b.className='master-envelope';}
 else if(i===2){const paper=make('div','致尚未抵達的旅人：\n若你仍有想知道的事，艾德米爾歡迎你的到來。\n請帶上你願意記住的東西。\n——一位希望你平安抵達的朋友。\n\n✦ 金色徽記　　▧ 粗略的地圖');paper.className='master-paper';root.append(paper);next('翻到背面',3);}
 else if(i===3){const paper=make('div','Come back when you are ready.\n準備好時，回來吧。');paper.className='master-paper';root.append(paper);next('仔細觀察筆跡',4);}
 else if(i===4){page('回來？你明明不記得去過這個地方。\n筆跡卻熟悉得過分。那個字母 r 的轉折、落筆時稍微傾斜的角度，像你曾經在什麼地方看過無數次。你試著抄寫地址，發現有兩個字母竟與自己平時的寫法一模一樣。也許只是巧合。');next('決定出發',5);}
 else if(i===5){page('你為什麼決定出發？');Prologue.motives.forEach(([label,stat],j)=>button(root,label+'（'+(stat?stat+' +3':'五項能力各 +1')+'）',()=>{if(Prologue.apply(state,j))prologue(6);}));}
 else if(i===6){Encounter.choose(root,text,()=>prologue(7));}
 else if(i===7){page('抵達艾德米爾的那日，城門外正下著細雨。守衛翻開名冊，找到了你的名字，又猛地翻回前一頁。\n「你的名字……沒事。大概看錯了。」\n你留意到名冊上有一個被水暈開的白圈。');next('走進城鎮',8);}
 else if(i===8){page('白鹿旅館掛著暖黃色的燈。你推開門，一名紅髮女人回過頭，笑容忽然停了半拍。\n「歡迎回——」\n她放下杯子。「歡迎來到白鹿旅館。我是 Mira。外面冷吧？先喝點熱的。」\n她給你房間鑰匙，上面繫著褪色的藍色絲帶。');next('休息',9);}
 else{page('那一夜，你夢見自己站在一扇沒有門把的門前。門後有人用很輕快的語氣說：「明天見！」\n你想回答，但夢裡沒有聲音。');button(root,'第二天清晨',()=>{render();show('game');trigger('breakfast',()=>Guidance.show('請親自向 Aldric 接取送信委託。'));});}}
 // Persistent milestones; never consume an event outside its scene.
 let owner=null;
 function gates(){const w=state.world||{},m=w.main||{},b=w.bossWins||{},p=state.place;return [
 ['breakfast',p==='旅館'&&w.quest==='new'],['breakfast_after',p==='旅館'&&w.quest!=='new'],
 ['plaza',p==='村莊'],['library_letter',p==='圖書館'&&w.quest==='done'],['library',p==='圖書館'&&w.quest==='done'&&w.clues?.includes('blank')],['library_noctis',p==='圖書館'&&w.clues?.includes('blank')&&w.minute>=1080],
 ['forest_intro',p==='森林'],['forest_stone',p==='森林'&&w.stoneReward],['forest',p==='森林'&&m.reported],['forest_deep',p==='森林深處'&&m.deep],
 ['rowan_brief',p==='訓練場'&&m.briefing],['briefing',p==='圖書館'&&m.ruins],['archive',p==='古代遺跡'&&m.archive],['mira',p==='旅館'&&m.tower],['seal',p==='沉默高塔'&&m.seal],['king',p==='森林深處'&&b.king],['guardian',p==='古代遺跡'&&b.guardian],['wizard',p==='沉默高塔'&&b.wizard],['heart',p==='沉默高塔'&&w.dragonWon],...['release','preserve','accept','study','uncertain'].map(k=>[k,p==='沉默高塔'&&w.ending===k])];}
 function migrate(){const v=seen(),w=state.world||{},m=w.main||{};if(state.checkpointVersion)return;state.checkpointVersion=1;if(v.breakfast&&w.quest!=='new')v.breakfast_after=true;if(v.library){v.library_letter=true;v.library_noctis=true;}if(v.forest){v.forest_intro=true;v.forest_stone=true;if(m.deep)v.forest_deep=true;}if(v.briefing)v.rowan_brief=true;}
 function check(){if(!state||el('game').hidden||!el('trial').hidden||battle||busy||dialog.open||document.getElementById('toolWindow')?.open)return;if(owner!==state){owner=state;migrate();}const next=gates().find(([id,ok])=>ok&&!seen()[id]);if(next)trigger(next[0]);}
 const oldRender=render;render=function(...args){const result=oldRender(...args);setTimeout(check,0);return result;};
 const oldBattle=beginBattle;beginBattle=function(id){if(id==='dragon'&&(!seen().elias||!seen().past||!seen().dragon)){trigger('elias',()=>trigger('past',()=>trigger('dragon',()=>{render();Guidance.show('劇情已完成。準備好後再次選擇挑戰巨龍。');})));return;}return oldBattle(id);};
 const journal=button(el('novelLog').parentNode,'故事回顧',()=>{dialog.replaceChildren();dialog.append(make('h3','已讀故事'));for(const id of Object.keys(seen()))if(MasterScenes[id])button(dialog,MasterScenes[id].title,()=>{dialog.close();play(id);});button(dialog,'關閉',()=>dialog.close());dialog.showModal();});journal.id='masterJournal';
 return {prologue,check};
})();
