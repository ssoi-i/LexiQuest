const HomeEnding=(()=>{
const stories={
release:['最後的信使','Last Messenger',[
'核心的光一點一點暗下去。Elias 把信封塞進你手裡，還特意將折角壓平。他說這次不收郵費，算是本大人難得的慷慨。你想笑，卻只握緊了那封信。',
'「不要現在拆。」他說，「等到明天早上。你總得給我留一點神祕感吧？」Mira 跪在他身旁，握著他的手，直到最後一點溫度消失。她沒有催他說再見。',
'翌日，旅館照常開門。Mira 盛了三碗湯，端到桌邊才發現多了一碗。她沉默了一會兒，把那碗湯留在原處。Finn 來送木柴，看到空椅子，也沒有坐下。',
'你拆開信。裡面沒有魔法，沒有會自行變化的字跡。只有一句歪歪斜斜的英文：Thank you for remembering me. 下方還畫了一個布丁，旁邊寫著「欠我的，下次再還」。',
'數年後，城鎮的名冊重新修訂。Lucien 留了一頁給曾經送信的孩子。Mira 每年都會在那一天烤一份布丁。她偶爾仍會叫錯客人的名字，然後自己笑起來。',
'你離開艾德米爾時，將那封信放在行囊最內側。它再也沒有改變過內容。這一次，明天真的來了。']],
empty:['空白的家','The Empty Home',[
'你們將核心封存，沒有誰能保證下一次打開它會發生什麼。Elias 坐在光圈裡，問你能不能把窗戶留下。他說自己不怕黑，只是想知道外面有沒有下雨。',
'Mira 把椅子搬到隔離室門口。Lucien 提醒她，核心不需要食物。她仍然帶來一碗湯，說：「我知道呀。可我坐在這裡也要吃飯的嘛。」',
'你們訂下探訪的規則，由 Noctis 保存每次談話的記錄。Elias 起初總問何時能出去，後來開始問村莊的花開了沒有、Bram 是否還在罵人。',
'冬天來臨時，Mira 把那條藍絲帶縫在窗簾上。她沒有答應一定能找到辦法，只答應明天會來。你陪她走過雪地，手裡提著兩個熱騰騰的餐盒。',
'隔著玻璃，Elias 用指尖寫下 Tomorrow。他擦掉，又寫了一次。這次沒有任何人的記憶因此消失。',
'你不知道等待會有多長。門外的燈依舊亮著，而你們把下一次探訪寫進了日曆。']],
loop:['無盡的昨日','Yesterday Forever',[
'鐘聲響了三下。Mira 端著早餐走來，笑著問你昨晚睡得好不好。Elias 坐在對面，兩手捧著布丁，神氣地宣布今天也是本大人的勝利。',
'你看向窗外。Finn 正在搬同一捆木柴，Bram 正在對同一枚掉落的釘子發脾氣。桌上的湯冒著熱氣，卻始終沒有變涼。',
'你問 Elias，昨天你們說了什麼。他眨眨眼，回答得十分流利。你再問他想要什麼樣的明天，他的笑容忽然停住。',
'「明天？」他望向 Mira。她恰好又說了一遍昨晚睡得好不好。他低頭攪動布丁，小聲說：「今天就很好啊。」',
'不知第幾次清晨，你把一張紙藏在桌底，上面寫著日期。下一次醒來，紙上只剩一個空白的方框。Elias 找到它，坐在你身邊很久。',
'「明天見。」他說。鐘聲再次響了三下。窗外的花瓣落下，又回到了枝頭。']],
leave:['離家的孩子','The Road Ahead',[
'分離完成後，Elias 第一次在沒有核心的情況下睡著。他醒來時先摸自己的臉，又摸桌上的日記，確定昨晚寫下的字仍在。',
'他決定出門旅行。Mira 把圍巾、乾糧和三雙襪子塞進他的行囊，直到他抱怨自己是信使，不是搬家商人。她又偷偷放進一小盒布丁。',
'城門前，Finn 教他辨認路標，Rowan 提醒他遇到危險就跑，Bram 則把一枚修好的扣子扔給他：「倒楣蛋二號，別把包弄丟了。」',
'Elias 回頭看你，張口似乎想說一句漂亮的告別。最後他只問：「如果我回來，你還會認得我嗎？」你把旅館的地址寫在他的日記首頁。',
'第一封信在秋天抵達。字跡比從前潦草，裡面抱怨海風太鹹、船上的布丁難吃，還夾著一片陌生城市的葉子。Mira 把信讀了兩遍。',
'第二封信的最後，他寫道：I found a place I like. 這一次，寄件人的欄位有名字，收件人的欄位也有名字。']],
home:['多留一份早餐','A Place at the Table',[
'核心封存後的第一個早晨，Elias 比任何人都早起。他站在廚房門口，偷偷數著 Mira 切下的麵包片。她把刀放下，問他要不要幫忙擺餐具。',
'他擺了兩份，停了一會兒，又從櫃子裡取出第三份。你走進餐廳時，他故意把最大的麵包推到自己面前，宣布這是戰勝命運的獎品。Mira 笑著又切了一片。',
'修復工作持續了很久。Elias 跟著 Lucien 抄錄被他改動過的名字，向願意見他的人道歉。有人接受，有人需要時間。他學著在對方拒絕時停下來。',
'有一回 Mira 外出採買，天色暗了仍未回來。他在門邊走來走去，直到你把一張便條遞給他。上面寫著她會晚些回家，還畫了一隻難看的白鹿。他把便條收進口袋。',
'後來，你們偶爾還會爭論誰該洗碗。Elias 仍會偷吃布丁，仍會在輸掉遊戲時嚷嚷規則有問題。Mira 每次都叫他的名字，然後把抹布塞進他手裡。',
'某天清晨，他終於沒有數桌上的麵包。你問他怎麼不吃，他打了個呵欠，說：「急什麼，明天還有嘛。」窗外的鐘聲響起，三張椅子都有人坐著。']],
name:['自己的名字','A Name of My Own',[
'Noctis 帶來一本新名冊。舊名冊上的字有些仍無法辨認，於是他們留下空格，等真正的主人回來填寫。Elias 在桌邊站了很久，握筆的手微微發抖。',
'他問能不能只寫 Elias，不必再加上任何人的姓氏。Mira 說當然可以，還替他找來一張練習紙。他寫了三遍，第四遍才落在名冊上。',
'修復記錄公開後，村民知道了記憶之夜的真相。Aldric 承認自己隱瞞的部分，Mira 也說明當年重啟核心的決定。Elias 坐在他們旁邊，沒有替任何人改動一句話。',
'有些人仍然不願與他交談。他開始學習如何接受這些沉默。每當修復一段記憶，他就在自己的日記裡記下一件今天發生的小事：雨、麵包、Finn 的笑話，或是你教他的單字。',
'多年後，圖書館多了一個小小的信件櫃。Elias 在那裡替旅人保管想寄給未來的信。他會提醒客人，地址可以改，信也可以取回，只有寄件人自己能決定。',
'你收到他寄來的最後一封信，裡面寫著：My name is Elias. I am glad I met you. 他在下面補了一行中文：「本大人的字是不是進步了？」你笑著提起筆，寫下回信。']]
};
let active=null;
function open(id){if(!stories[id]||active?.open)return;const [title,en,lines]=stories[id];const d=document.createElement('dialog');active=d;d.className='home-ending';d.setAttribute('aria-label',title);d.addEventListener('cancel',e=>e.preventDefault());const art=document.createElement('img');art.className='home-art';art.src='/static/assets/endings/'+id+'.svg';art.alt=title+' 結局插畫';d.append(art);const panel=document.createElement('section');panel.className='home-copy';d.append(panel);let i=0;function draw(){panel.replaceChildren();const h=document.createElement('h2');h.textContent=title+' · '+en;panel.append(h);const p=document.createElement('p');p.textContent=i<lines.length?lines[i]:'故事完結｜LexiQuest: The Paths of Wisdom\n感謝你走完這段旅程。\n故事與遊戲設計：LexiQuest 專題團隊';panel.append(p);const nav=document.createElement('nav');panel.append(nav);const button=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;nav.append(b);return b;};button('上一段',()=>{i--;draw();}).disabled=i===0;if(i<lines.length)button('繼續 '+(i+1)+' / '+lines.length,()=>{i++;draw();});else button('返回首頁',()=>{d.close();d.remove();active=null;show('home');});}draw();document.body.append(d);d.showModal();}
function finish(id){state.world.onlyEnding=id;state.storySeen??={};state.storySeen['only_end_'+id]=true;try{localStorage.setItem(key,JSON.stringify(state));}catch(e){console.warn('結局存檔失敗',e);}open(id);}
const oldRender=render;render=function(...a){if(state?.world?.onlyEnding){if(!$('game').hidden)open(state.world.onlyEnding);return;}return oldRender(...a);};
// show is a const in game.js. Observe visibility instead of reassigning it.
const game=$('game');
new MutationObserver(()=>{if(!game.hidden&&state?.world?.onlyEnding)open(state.world.onlyEnding);}).observe(game,{attributes:true,attributeFilter:['hidden']});
return {finish,open};})();
