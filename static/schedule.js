const Schedule={
 location(w,n){const t=w.minute,period=t<720?0:t<1080?1:2,open=!!w.main?.reported;
 if(n==='Aldric'&&w.quest==='new')return '旅館';
 if(n==='Lucien'&&w.quest==='accepted')return '圖書館';
 if(n==='Finn'&&w.quest==='done'&&w.stoneReward&&w.clues.includes('blank')&&!open)return '森林';
 if(n==='Rowan'&&(['prepare','done'].includes(w.firstAdventure)||open)&&period<2)return '訓練場';
 const routes={Aldric:['村莊','村莊','旅館'],Mira:['旅館','旅館','旅館'],Elias:['村莊','森林','旅館'],Lucien:['圖書館','圖書館','旅館'],Rowan:['村莊',open?'訓練場':'村莊','村莊'],Finn:['森林',open?'森林深處':'森林','旅館'],Selene:['圖書館','森林','圖書館'],Bram:['村莊','村莊','旅館'],Noctis:[null,null,w.clues.includes('blank')?'圖書館':null]};return routes[n]?.[period]??null;},
 present(s,n){return this.location(s.world,n)===s.place;}
};if(typeof module!=='undefined')module.exports=Schedule;
