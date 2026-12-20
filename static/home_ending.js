const HomeEnding=(()=>{
const stories={
release:['最後的信使','Last Messenger',[
'信封的右上角翹了起來。Elias 用指甲刮過兩遍，總算把它壓平了。你等他點頭，才關掉記憶之心。光沿著石階一級級退去。他趕在最後一級暗下去以前，把信塞進你掌心。「明早才准拆。郵費嘛……這回算我請你。」',
'「那我明早找誰付錢？」你問。他笑了一聲，像是早料到你會這麼問。Mira 俯下身去聽。過了好久，她才把他的手貼上臉頰。你一直等著他把那句玩笑接下去。',
'隔天一早，Mira 端來三碗湯。她低頭看看托盤，順手把第三碗往桌子裡頭推了推。那孩子吃飯時老愛晃腿，膝蓋一頂，湯就灑了。直到她轉身進了廚房，你才聽見她哭。',
'你沿著他壓平的折角拆開信。Thank you for remembering me. 最後一個字母擠到了紙邊。底下倒空出好大一塊，足夠他畫一整盤布丁，還有一支歪歪扭扭的箭頭指著它。「這個你可還欠我。」',
'幾年後，Lucien 抱著重訂的名冊來到旅館。翻到 Elias 那一頁，他問你們，信使這份差事，這孩子做得好不好？Mira 正把布丁倒扣進盤裡，聞言笑了。「你見過哪個送信的，信還沒拆，就在旁邊催人寫回信？」',
'離開艾德米爾的前一晚，你總算寫了回信。天亮時，兩封信一起收進行囊，貼著背脊，走起路來沙沙作響。走出城門好一段路，你才想起來，你忘了在信裡問他，布丁要吃什麼口味。']],
empty:['空白的家','The Empty Home',[
'封存的最後一道術式穿過石牆，外頭名冊上的字跡終於定了下來。玻璃那頭，維繫 Elias 的一圈微光還亮著。他看著 Bram 比畫窗框的尺寸，忽然舉起手。「上面那一小格，能不能留給我？我想看外頭有沒有下雨。」',
'傍晚，Mira 拖了張椅子來。Lucien 看見她手裡的湯，遲疑了一下。「他現在吃不了。」「我知道呀。」她在門口坐下，吹了吹湯匙。「可我要是回去吃，這孩子今晚又得一個人待著了。」',
'起初，Noctis 的探訪簿上，天天都是同一句話。還要多久才能出去？後來那一欄漸漸寫滿了別的事。廣場的花開了嗎？Bram 修窗戶時罵的那句話是什麼意思？這一條底下，Bram 親手添了兩個字。別教。',
'入冬那天，Mira 把藍絲帶縫上窗簾。Elias 隔著玻璃，指給她看哪一邊歪了。等她收好針線，他才問：「明年冬天，還得在這裡掛窗簾嗎？」她把線頭繞在指尖，繞得指腹都白了。「我還不知道。」',
'「那明天呢？」他問。「明天我來。你看，這邊還歪著呢。」他呵了口氣，在玻璃上寫下 Tomorrow。你等了一會兒，翻開探訪簿。每個人的名字都還在。',
'第二天雪下得很大。你提著兩份早飯，陪 Mira 一腳深、一腳淺地走到塔下。還沒來得及敲門，那一小格窗子裡，藍絲帶已經晃了起來。']],
loop:['無盡的昨日','Yesterday Forever',[
'「我在塔外等你。」Mira 說。你記得她說這句話時，袖口沾了一點灰。眼前這個端著早餐的 Mira，袖口雪白。她笑著問你睡得好不好。你身後那道窄門還開著，直到第三聲鐘響，你也沒回頭。',
'Elias 把兩碟布丁都攬到懷裡。「誰先拿到就歸誰。今天又是本大人贏啦！」窗外，Finn 扛著木柴經過。Bram 掉了一枚釘子。你知道再過一會兒，他就要罵人了。',
'你試著數過。釘子落地，到 Bram 開口，正好夠你喝兩口湯。第三口總是燙著舌頭。後來你乾脆把碗擱到窗邊，等到日影爬過整張桌子，湯面還騰著白氣。',
'「明天想吃什麼？」你問。Elias 舔了舔湯匙，望向廚房。Mira 掀簾走出來，笑著問你昨晚睡得好不好。「今天就很好啊。」他說。湯匙在空碟子裡，又刮了一圈。',
'有一晚，你寫下日期，把紙片塞進桌底的裂縫。醒來時，日期不見了。Elias 蹲在桌下，正把紙片一張張往外掏。你也蹲下來。裂縫深處，還有好厚的一疊。',
'第一聲鐘響，門開了。外頭有人在叫你。第二聲，Elias 把一碟布丁輕輕推過桌子，推到你手邊。「明天見。」他說。第三聲。窗外，一枚釘子落在石板上。']],
leave:['離家的孩子','The Road Ahead',[
'紙鳥、送信、偷吃布丁。Elias 把這幾行圈了起來，將記著你童年的那幾頁還給你。舊核心斷開後，Lucien 和 Selene 輪流守著獨立容器，守了一夜。天快亮時，Elias 翻了個身，含含糊糊地說，還要再睡五分鐘。',
'睡醒他就說要去看海。Mira 往背包裡塞到第三雙襪子時，他終於忍不住了。「我去看海，妳打算讓我沿路賣襪子嗎？」她笑著抽回一雙。等他轉身，又把空出來的地方塞進一小盒布丁。',
'城門口，Finn 蹲在地上畫岔路。Rowan 看了一眼，拿靴尖抹掉其中一條。「這條有狼，別走。」Bram 替他扣好修過的背帶，用力拽了拽。「行了，倒楣蛋二號。這回包不會丟了。人也別丟啊。」',
'他已經走過了橋，又一口氣跑回來。「萬一我長高很多，回來的時候，你還認得我嗎？」你在他日記首頁寫下白鹿旅館的地址。「到這裡來，敲三下門。」「然後呢？」「你哪次等得到第三下？」',
'入秋後，第一封信帶著一片細長的葉子到了。Elias 花了整整兩頁抱怨海風有多鹹，船上的布丁又有多難吃。Mira 讀到最後，把信翻回第一頁。「這裡，他說他學會游泳了。」她又念了一遍。',
'第二封信只寫了一句。I found a place I like. 你把信封翻過來，看見寄件人底下端端正正寫了個地址。這回你知道該往哪裡寄了。Mira 已經在翻食譜，琢磨著布丁怎麼才能在船上擱十天。']],
home:['多留一份早餐','A Place at the Table',[
'舊核心的光熄了。Elias 低頭把自己挑出來的記憶又念了一遍，念到最後，獨立容器裡的光仍好好地亮著。「先回旅館住幾天？」Mira 問。「那我要是想出門呢？」「鑰匙帶著呀。我可不想半夜下樓替你開門。」',
'隔天清早，你在廚房門口撞見他。他正跟著 Mira 手裡的麵包刀，嘴唇一動一動地數。她把餐具遞給他。他擺好兩份，站了一會兒，才拉開抽屜，給自己也拿了一副。',
'白天，他跟著 Lucien 挨家挨戶，把改動過的名字一個個抄回去。有扇門，他才說了半句對不起，就在眼前關上了。那晚他趴在餐桌上，問你明天還去不去。「她說想再見你嗎？」他搖搖頭，把那戶人家的地址從明天的行程裡劃掉了。',
'有一回，天都黑了，Mira 還沒採買回來。你聽見門閂響了好幾次，才想起她留了張字條。上頭畫著一頭白鹿，說晚飯別等她。Elias 看了半天。「這分明是隻長了樹枝的狗。」他把紙折好，收進貼身的口袋。',
'隔了好些日子，你們為了輪到誰洗碗，翻出他口袋裡所有的紙條來對帳。那頭鹿也在，四角都磨圓了。Mira 伸手要拿，他飛快地抽走了。「這張不算。今天我洗，行了吧？」',
'有天清早，籃子裡只剩最後一片麵包。你照例往他那邊推，他卻打了個呵欠，順手放回你盤裡。「你吃啊，明天還有嘛。」等他把頭靠到你肩上又睡了過去，你才發覺，已經好久沒見他數麵包了。']],
name:['自己的名字','A Name of My Own',[
'「妳看著我的時候，想的是誰？」走出塔門，Elias 終於問了。Mira 望了你一眼。「以前，我老在你身上找另一個孩子的影子。你連笑一聲，我都要想，像不像。」她停了停。「對不起，Elias。」他低頭踢開一顆小石子。「我還有好多事要問妳。」',
'你們談到天亮，才回研究室。Elias 逐頁挑出要留下的記憶。等 Lucien 和 Selene 確認新容器能獨自運轉，Noctis 把名冊攤到他面前。「只寫 Elias 也行嗎？」他在廢紙上練了三遍。第四遍，墨水落在了自己的那一行。',
'公開說明那天，Aldric 講了無字之夜，也講了他瞞下的事。輪到 Mira，她說起當年親手重啟核心的那一晚。台下有人站起來，問她還記不記得自己家孩子的名字。她握住桌沿，慢慢念了出來。',
'散會後，那人從 Elias 身邊走過，沒接他遞來的紙。他把紙攤平，夾進日記。那晚你教了他一個新字，rain。他寫完，想想又添了一句，今天下雨，Finn 把傘借給我，自己頂著一本書跑回家。',
'多年後，圖書館靠窗多了一排小抽屜。你去找 Elias 時，他正替一個女孩取回她寄給十年後的信。「我現在想當船長了。」女孩小聲說。「那可得改。」他鄭重地遞給她一支筆，轉過椅子，背對著她看窗外的雨。',
'那天他也有一封信要交給你。紙上寫著 My name is Elias. I am glad I met you. 底下另擠了一行小字。「本大人的字是不是進步了？」你認得那個歪向一邊的 E。名冊上，他練到第四遍，寫的就是這個樣子。']]
};
if(typeof MasterScenes!=="undefined"){
  for(const [id,[title,,lines]] of Object.entries(stories)){
    MasterScenes["only_end_"+id]={title,lines:lines.map(text=>["旁白",text])};
  }
}
// H5c.2: presentation only. Index 0–1: main ending, 2–3: early epilogue,
// 4–6: later epilogue including credits. All six branches now have CGs.
const mainArt={name:'name_main.webp',release:'release_main.webp',empty:'empty_main.webp',loop:'loop_main.webp',leave:'leave_main.webp',home:'home_main.webp'};
const epilogueArt={
  name:['name_epilogue_hearing.webp','name_epilogue_library.webp'],
  release:['release_epilogue.webp','release_epilogue.webp'],
  empty:['empty_epilogue.webp','empty_epilogue.webp'],
  loop:['loop_epilogue.webp','loop_epilogue.webp'],
  leave:['leave_epilogue_gate.webp','leave_epilogue_letters.webp'],
  home:['home_epilogue.webp','home_epilogue.webp']
};
function endingArt(id,index){
  const file=index<2?mainArt[id]:epilogueArt[id]?.[index<4?0:1];
  return '/static/assets/endings/'+(file||id+'.svg');
}
let active=null;
function open(id){if(!stories[id]||active?.open)return;const [title,en,lines]=stories[id];const d=document.createElement('dialog');active=d;d.className='home-ending';d.setAttribute('aria-label',title);d.addEventListener('cancel',e=>e.preventDefault());const art=document.createElement('img');art.className='home-art';art.alt=title+' 結局插畫';let currentArt='';function showArt(index){const src=endingArt(id,index);if(src===currentArt)return;currentArt=src;const fallback='/static/assets/endings/'+id+'.svg';art.onerror=src===fallback?null:()=>{if(currentArt===src){art.onerror=null;art.src=fallback;}};art.src=src;}d.append(art);const panel=document.createElement('section');panel.className='home-copy';d.append(panel);let i=0,auto=false,timer=null,log=false,furthest=0;function stop(){if(timer!==null)clearTimeout(timer);timer=null;}function draw(){stop();showArt(i);panel.replaceChildren();furthest=Math.max(furthest,i);const h=document.createElement('h2');h.textContent=title+' · '+en;panel.append(h);const p=document.createElement('p');p.textContent=i<lines.length?lines[i]:'故事完結｜LexiQuest: The Paths of Wisdom\n感謝你走完這段旅程。\n故事與遊戲設計：LexiQuest 專題團隊';panel.append(p);const nav=document.createElement('nav');panel.append(nav);const button=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;nav.append(b);return b;};button('上一段',()=>{auto=false;i--;draw();}).disabled=i===0;button(log?'關閉回顧':'對話回顧',()=>{log=!log;auto=false;draw();});if(log){const history=document.createElement('div');history.className='h5-ending-log';for(let j=0;j<=Math.min(furthest,lines.length-1);j++){const q=document.createElement('p');q.textContent=(j+1)+' · '+lines[j];history.append(q);}panel.append(history);}if(i<lines.length){button(auto?'停止自動':'自動播放',()=>{auto=!auto;log=false;draw();});button('繼續 '+(i+1)+' / '+lines.length,()=>{i++;draw();});if(auto&&!log)timer=setTimeout(()=>{if(d.open&&auto){i++;draw();}},Math.max(3500,Math.min(24000,lines[i].length*135)));}else{auto=false;button('返回首頁',()=>{stop();d.close();d.remove();active=null;show('home');});}}draw();document.body.append(d);d.showModal();}
function finish(id){state.world.onlyEnding=id;state.storySeen??={};state.storySeen['only_end_'+id]=true;try{localStorage.setItem(key,JSON.stringify(state));}catch(e){console.warn('結局存檔失敗',e);}open(id);}
const oldRender=render;render=function(...a){if(state?.world?.onlyEnding){if(!$('game').hidden)open(state.world.onlyEnding);return;}return oldRender(...a);};
// show is a const in game.js. Observe visibility instead of reassigning it.
const game=$('game');
new MutationObserver(()=>{if(!game.hidden&&state?.world?.onlyEnding)open(state.world.onlyEnding);}).observe(game,{attributes:true,attributeFilter:['hidden']});
return {finish,open};})();
