const assert=require('assert'),fs=require('fs'),src=fs.readFileSync('static/game.js','utf8');
const view=Function(src.slice(src.indexOf('function companionMoment('),src.indexOf('function companionPanel('))+'return companionMoment')();
for(const pet of ['矮人','魔法貓','史萊姆','守護犬']){
 const world={day:1},s={p:{pet},world},seen=new Set();
 for(let j=0;j<3;j++){
  const {i,line}=view(s);assert(!seen.has(i));seen.add(i);
  for(const pick of [1,3]){
   world.petMoment={day:world.day,i,pick};
   assert(line[pick]&&line[pick+1]);assert.equal(view(s).old,line[pick+1]);
  }
  world.day++;assert.equal(view(s).old,line[4])
 }
}
