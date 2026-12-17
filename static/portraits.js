const Portraits={
 moods:['neutral','smile','annoyed','surprised','sad','serious'],
 mood(text){text=String(text||'');if(/對不起|抱歉|難過|失落|忘記我|想不起來|消失|空房|低下頭|後悔|沒能|眼淚|不相信|不安|害怕|疲憊|擔心|沒關係.*不/.test(text))return 'sad';if(/奇怪，我明明|拒絕未|不耐煩|夠多|晚些再|先處理|好感 -|荒謬|不准|別碰|別亂|胡鬧/.test(text))return 'annoyed';if(/竟然|怎麼會|驚訝|你真的記得|咦？|……你是/.test(text))return 'surprised';if(/委託|封印|危險|遺跡|試煉|紀錄|查證|巡邏|研究|證據|核對/.test(text))return 'serious';if(/布丁|凡人|很好|好感 \+|歡迎|微笑|笑著|謝謝|恭喜|太好了|哈哈|真不錯/.test(text))return 'smile';return 'neutral';},
 select(n,text,scene){if(n==='Elias'){const phase={only_p2:'phase2',only_p3:'phase3',only_p4:'phase4',only_after:'phase4'}[scene];if(phase)return phase;const m=this.mood(text);if(m==='sad')return 'sad';if(/凡人|本大人|永恆之主/.test(text))return 'smug';return m;}return this.mood(text);},
 apply(img,n,text,scene){const mood=this.select(n,text,scene);img.dataset.mood=mood;img.src='/static/assets/portraits/'+n+'/'+mood+'.png?v=H5a.4';img.onerror=()=>{img.onerror=null;img.src='/static/assets/npcs/'+n+'/default.png?v=H5a.4';};img.classList.remove('portrait-enter');void img.offsetWidth;img.classList.add('portrait-enter');}
};if(typeof module!=='undefined')module.exports=Portraits;
