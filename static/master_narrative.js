const MasterNarrative=(()=>{
 const el=id=>document.getElementById(id), make=(tag,text)=>{const n=document.createElement(tag);if(text)n.textContent=text;return n;};
 const dialog=make('dialog');dialog.className='master-dialog';document.body.append(dialog);let current=null,idx=0,after=null;
 const button=(root,label,fn)=>{const b=make('button',label);b.type='button';b.onclick=fn;root.append(b);return b;};
 function finish(){const cb=after;current=null;after=null;dialog.close();if(cb)cb();setTimeout(check,0);}
 dialog.addEventListener('cancel',e=>{e.preventDefault();finish();});
 function draw(){dialog.replaceChildren();const event=MasterScenes[current], [speaker,text]=event.lines[idx];const bg=make('div');bg.className='master-bg scene';bg.dataset.place=state.place;dialog.append(bg);const title=make('h3',event.title+' · '+(idx+1)+' / '+event.lines.length);dialog.append(title);const row=make('div');row.className='master-line';if(speaker!=='旁白'){const img=make('img');img.alt=speaker;Portraits.apply(img,speaker,text);row.append(img);}const copy=make('div');if(speaker!=='旁白')copy.append(make('strong',speaker));copy.append(make('p',text.replaceAll('{player_name}',state.p.name)));row.append(copy);dialog.append(row);const controls=make('div');controls.className='master-controls';dialog.append(controls);button(controls,'上一段',()=>{if(idx>0){idx--;draw();}}).disabled=idx===0;button(controls,idx+1===event.lines.length?'結束':'繼續 ▾',()=>{if(++idx>=event.lines.length)finish();else draw();});button(controls,'略過本幕',finish);}
 function play(id,cb){if(dialog.open||!MasterScenes[id])return false;current=id;idx=0;after=cb;draw();dialog.showModal();return true;}
 function seen(){return state.storySeen??={};}
 function trigger(id,cb){if(seen()[id]){cb?.();return;}return play(id,()=>{seen()[id]=true;if(id==='recognition')state.world.recognitionDay=state.world.day;cb?.();});}
 function prologue(i){const root=el('prologueChoices'),text=el('prologueText');root.replaceChildren();text.textContent='';const heading=el('prologue').querySelector('h2');heading.textContent='序章 · 未抵達的旅人';const page=t=>{text.textContent=t;};const next=(label,j)=>button(root,label,()=>prologue(j));
 if(i===0){page('在這片大陸上，文字可以點亮一盞不需要油的燈，可以使互不相識的人訂下契約，也可以讓一段早已消逝的聲音，在數十年後重新被人聽見。\n但文字沒有辦法保證寫下它的人誠實。');next('繼續',1);}
 else if(i===1){page('那天清晨，你在門口發現一封信。窗外的街道仍然安靜，送信的人卻早已不見蹤影。信封沒有郵戳，只有一枚白鹿形狀的封蠟。你翻來覆去看了幾次，確定上面寫的是自己的名字。奇怪的是，寄件人的欄位空著。你本想將它擱在桌上，手指卻已經碰到了封蠟。');const b=button(root,'♧　✦ ✦ ✦\n拆開白鹿封蠟',()=>prologue(2));b.className='master-envelope';}
 else if(i===2){const paper=make('div','致尚未抵達艾德米爾的旅人：\n\n請原諒這封未經事先告知的來信。\n艾德米爾位於群山與森林交界之處，曾是往來旅人、學者與冒險者歇息的地方。近年來，隨著舊道路逐漸荒廢，願意踏足此地的人已不如往昔。然而，這裡仍有許多值得認識的人，以及尚未被記錄的故事。\n\n若您有意學習新的技藝、探索古老的知識，或只是希望暫時離開熟悉的生活，我們誠摯地邀請您前來。城鎮的圖書館、工坊與訓練場皆歡迎願意學習的旅人，居民也樂於為初來乍到的人提供必要的協助。\n\n抵達城門後，請沿著石板道路前往廣場西側的白鹿旅館。您的房間已經備妥，不必擔心住宿的安排。旅館主人是一位值得信賴的人，她會告訴您接下來該往何處。\n\n旅途或許比預期漫長，沿途也可能遇見一些令人困惑的事物。倘若如此，請不必急著為每一件事尋找答案。有些事情，只有在親自抵達之後才能明白。\n\n願您一路平安。也願這趟旅程，能讓您找到一個願意再次回來的地方。\n\n謹候您的到來。\n—— 艾德米爾\n\n✦ 金色徽記　　▧ 粗略的地圖');paper.className='master-paper';root.append(paper);next('翻到背面',3);}
 else if(i===3){const paper=make('div','Come back when you are ready.\n準備好時，回來吧。');paper.className='master-paper';root.append(paper);next('仔細觀察筆跡',4);}
 else if(i===4){page('回來？你明明不記得去過這個地方。\n筆跡卻熟悉得過分。那個字母 r 的轉折、落筆時稍微傾斜的角度，像你曾經在什麼地方看過無數次。你試著抄寫地址，發現有兩個字母竟與自己平時的寫法一模一樣。也許只是巧合。');next('決定出發',5);}
 else if(i===5){page('你為什麼決定出發？');Prologue.motives.forEach(([label,stat],j)=>button(root,label+'（'+(stat?stat+' +3':'五項能力各 +1')+'）',()=>{if(Prologue.apply(state,j))prologue(6);}));}
 else if(i===6){Encounter.choose(root,text,()=>prologue(7));}
 else if(i===7){page('抵達艾德米爾的那日，城門外正下著細雨。守衛翻開名冊，找到了你的名字，又猛地翻回前一頁。\n「你的名字……沒事。大概看錯了。」\n你留意到名冊上有一個被水暈開的白圈。');next('走進城鎮',8);}
 else if(i===8){page('白鹿旅館掛著暖黃色的燈。門鈴響起時，一名紅髮女人正踮腳將杯子放回架上。她回過頭，手裡的杯子碰了一下木架，發出清脆的聲響。她的笑容忽然停了半拍，目光在你的臉上停留得比尋常房客更久。\n「你……」\n她放下杯子。「歡迎來到白鹿旅館。我是 Mira。外面冷吧？先喝點熱的。」\n她忙著替你找乾毛巾，又問你吃過飯沒有。你甚至還沒來得及回答，她已經把熱茶放進你手裡。最後，她從抽屜深處取出一把房間鑰匙，上面繫著褪色的藍色絲帶。你覺得這個顏色有些眼熟，卻想不起在哪裡見過。');next('休息',9);}
 else{page('那一夜，你夢見自己站在一扇沒有門把的門前。門後有人用很輕快的語氣說：「明天見！」\n你想回答，但夢裡沒有聲音。');button(root,'第二天清晨',()=>{render();show('game');trigger('breakfast',()=>Guidance.show('請親自向 Aldric 接取送信委託。'));});}}
 // Persistent milestones; never consume an event outside its scene.
 let owner=null;
 function gates(){const w=state.world||{},m=w.main||{},b=w.bossWins||{},p=state.place;return [
 ['breakfast',p==='旅館'&&w.quest==='new'],['breakfast_after',p==='旅館'&&w.quest!=='new'],
 ['plaza',p==='村莊'],['library_letter',p==='圖書館'&&w.quest==='done'],['library',p==='圖書館'&&w.quest==='done'&&w.clues?.includes('blank')],['library_noctis',p==='圖書館'&&w.clues?.includes('blank')&&w.minute>=1080],
 ['forest_intro',p==='森林'&&w.firstAdventure==='done'&&!w.finnIntroDone],['forest_stone',p==='森林'&&w.stoneReward],['forest',p==='森林'&&m.reported],['forest_deep',p==='森林深處'&&m.deep],
 ['rowan_brief',p==='訓練場'&&m.briefing],['briefing',p==='圖書館'&&m.ruins],['archive',p==='古代遺跡'&&m.archive],['mira',p==='旅館'&&m.tower],['seal',p==='沉默高塔'&&m.seal],['king',p==='森林深處'&&b.king],['guardian',p==='古代遺跡'&&b.guardian],['recognition',p==='旅館'&&seen().mira&&w.day>=30&&w.bossWins?.guardian&&w.threadsSeen?.[23]&&w.threadsSeen?.[32]&&(w.affinity?.Mira||0)>=40],['dragon_after',p==='沉默高塔'&&w.dragonWon]];}
 function migrate(){const v=seen(),w=state.world||{},m=w.main||{};if(state.checkpointVersion)return;state.checkpointVersion=1;if(v.breakfast&&w.quest!=='new')v.breakfast_after=true;if(v.library){v.library_letter=true;v.library_noctis=true;}if(v.forest){v.forest_intro=true;v.forest_stone=true;if(m.deep)v.forest_deep=true;}if(v.briefing)v.rowan_brief=true;}
 function check(){if(!state||el('game').hidden||!el('trial').hidden||battle||busy||dialog.open||document.querySelector('dialog[open]')||document.getElementById('toolWindow')?.open)return;if(owner!==state){owner=state;migrate();}const next=gates().find(([id,ok])=>ok&&!seen()[id]);if(next)trigger(next[0]);}
 const oldRender=render;render=function(...args){const result=oldRender(...args);setTimeout(check,0);return result;};
 const oldBattle=beginBattle;beginBattle=function(id){if(id==='dragon'&&(!seen().recognition||state.world.day<35||state.world.day<(state.world.recognitionDay||0)+2)){Guidance.show('請先回旅館完成 Mira 的故事（第30日、好感40、藍絲帶與研究紀錄），相認後至少休息兩日，並於第35日後挑戰。');return;}if(id==='dragon'&&!seen().dragon){trigger('dragon',()=>{render();Guidance.show('劇情已完成。準備好後再次選擇挑戰巨龍。');});return;}return oldBattle(id);};
 document.addEventListener('close',()=>setTimeout(check,80),true);
 const journal=button(el('novelLog').parentNode,'故事回顧',()=>{dialog.replaceChildren();dialog.append(make('h3','已讀故事'));for(const id of Object.keys(seen()))if(MasterScenes[id])button(dialog,MasterScenes[id].title,()=>{dialog.close();play(id);});button(dialog,'關閉',()=>dialog.close());dialog.showModal();});journal.id='masterJournal';
 return {prologue,check,trigger,play};
})();
