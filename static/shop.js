const Shop={
 clothes:[{id:'#53734e',name:'森林旅裝',price:8},{id:'#71618f',name:'紫色旅裝',price:8},{id:'#934e4c',name:'赤紅旅裝',price:8},{id:'#344b69',name:'午夜藍長衣',price:12},{id:'#a58b54',name:'金棕旅行外套',price:15}],
 init(s){const w=World.init(s);w.clothes??=[s.p.outfit];if(!w.clothes.includes(s.p.outfit))w.clothes.push(s.p.outfit);return w;},
 price(s,n){const p=typeof Traits!=='undefined'?Traits.price(s,n):n;return typeof Books!=='undefined'&&Books.has(s,'merchant')?Math.max(1,Math.floor(p*.95)):p;},
 buy(s,id){const w=this.init(s),item=this.clothes.find(x=>x.id===id);if(!item||w.clothes.includes(id))return false;const price=this.price(s,item.price);if(w.gold<price)return false;w.gold-=price;w.clothes.push(id);return true;},
 wear(s,id){if(!this.init(s).clothes.includes(id))return false;s.p.outfit=id;return true;},
 sell(s,id){const w=this.init(s),price={herbs:2,rareHerbs:8}[id];if(!price||w[id]<1)return false;w[id]--;w.gold+=price;return true;}
};if(typeof module!=='undefined')module.exports=Shop;
