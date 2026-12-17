const assert=require('assert'),d=require('../static/town_days'),w={};
let prev;
for(let j=0;j<10;j++){
 const seen=new Set();
 for(let i=0;i<d.tales.length;i++){
 w.day=j*d.tales.length+i+1;
 const {id,day}=d.draw(w);
 assert(id!==prev&&!seen.has(id));seen.add(id);prev=id;
 assert.equal(d.draw(JSON.parse(JSON.stringify(w))).id,id);
 assert(!d.choose(w,day-1,id,1));assert(d.choose(w,day,id,1+j%2));assert(!d.choose(w,day,id,2));
 for(const x of d.tales[id].slice(2))assert(x.length===3&&x.every(Boolean));
 }
}
