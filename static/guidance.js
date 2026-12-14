const Guidance={
 tips:{Aldric:'接受送信委託後，從旅館前往村莊，再前往圖書館找 Lucien。',Mira:'旅館可睡覺恢復血量、魔力及5點行動力；衣櫥、信箱與技能書也在這裡。',Lucien:'圖書館可免費複習錯題；正式研讀消耗1點行動力。奧術師需要智慧15及森林深處調查完成。',Rowan:'先在村莊商店購買裝備。騎士試煉需要勇氣15及森林深處調查完成。',Finn:'森林採集消耗1點行動力；先完成送信、閱讀歷史與石碑，再回報異象。遊俠需要探索15。',Selene:'元素師需要智慧15及森林深處調查完成。戰鬥技能消耗魔力，答對咒文才能成功施放。',Bram:'村莊商店的練習劍與皮甲各8金幣，購買後新手會自動裝備。',Elias:'信箱可讀信、領取禮物及回信；每封信只能領取一次。',Noctis:'調查空白文字並查看主線目標，重要線索不會因閒聊而消失。'},
 show(text,odd=false){const el=document.getElementById('guideToast');el.hidden=false;el.querySelector('span').textContent=text;el.classList.toggle('odd',odd);},
 offer(w,id,yes){w.offers??={};if(w.offers[id])return 'done';if(!yes)return id==='elias'?'odd':id==='letter'?'required':'declined';w.offers[id]=true;return 'accepted';}
};if(typeof module!=='undefined')module.exports=Guidance;
