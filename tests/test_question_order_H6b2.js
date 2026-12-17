const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const Q=require('../static/question_order'),B=require('../static/work_bank_b'),Board=require('../static/board_catalog_g1c');
function seed(n){return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};}
const check=(order,n)=>assert.deepEqual([...order].sort((a,b)=>a-b),Array.from({length:n},(_,i)=>i));
const rng=seed(235);let count=0;
for(let k=0;k<5;k++){
 const arrange=Q.create(rng),slots=new Set();let last=null;
 for(let pass=0;pass<5;pass++)for(const q of B[k]){
  const known=q.type==='forest'&&q.answer.length===1;
  const index=known?q.options.indexOf(q.answer[0]):null;
  const order=arrange(q.options.length,{key:q.id,correctIndex:index});check(order,q.options.length);
  if(known){const slot=order.indexOf(index);assert.notEqual(slot,last,q.id);slots.add(slot);last=slot;}
  // All original values remain selectable, including repeated food quantities.
  for(const value of q.answer)assert(order.some(i=>q.options[i]===value),q.id);
  count++;
 }
 assert(slots.size>=3,'all five jobs vary the correct single-answer position');
}
let boardCount=0;const boardOrder=Q.create(seed(25));let last=null;
for(const row of Board)for(const q of row.questions||[]){
 const order=boardOrder(q.options.length,{key:q.prompt,correctIndex:q.answer});check(order,q.options.length);
 const slot=order.indexOf(q.answer);assert.notEqual(slot,last);assert.equal(q.options[order[slot]],q.options[q.answer]);
 last=slot;boardCount++;
}
// Degenerate RNG cannot force the same repeated option layout or slot.
const constant=Q.create(()=>0);
const first=constant(4,{key:'repeat'});const second=constant(4,{key:'repeat'});assert.notDeepEqual(first,second);
let old=null;for(let i=0;i<8;i++){const o=constant(4,{key:'single',correctIndex:2});const slot=o.indexOf(2);assert.notEqual(slot,old);old=slot;}
assert.deepEqual(Q.create(()=>0)(1,{correctIndex:0}),[0]);
// Exercise the actual browser-side mount function with mock DOM. The API still
// receives the original indices (including ordered arrays), never displayed slots.
const game=fs.readFileSync(path.join(__dirname,'../static/game.js'),'utf8');
const code=game.slice(game.indexOf('const arrangeEnglish='),game.indexOf('function mountCombatQuestion('));
function node(tag){return {tag,textContent:'',children:[],attrs:{},isConnected:true,append(...x){this.children.push(...x)},setAttribute(k,v){this.attrs[k]=v;}};}
const c=vm.createContext({QuestionOrder:{create:()=>Q.create(()=>0)},document:{createElement:node},busy:false,battle:null,active:null});
vm.runInContext(code,c);
async function test(q,desired){
 const root=node('div');root.id='answers';c.active=q;let got=[];c.mountQuestionOptions(root,q,x=>{got.push(x);});
 const options=root.children.filter(x=>x.tag==='button'&&q.options.includes(x.textContent));
 assert.notDeepEqual(options.map(x=>x.textContent),q.options);
 if(q.type==='single')await options.find(b=>b.textContent===q.options[desired]).onclick();
 else{
  for(const i of desired)options.find(b=>b.textContent===q.options[i]).onclick();
  if(q.type==='multi'){const i=desired[0],b=options.find(b=>b.textContent===q.options[i]);b.onclick();assert.equal(b.attrs['aria-pressed'],'false');b.onclick();desired=[...desired.slice(1),i];}
  await root.children.find(b=>b.textContent==='確認答案').onclick();
 }
 assert.equal(got.length,1);assert.equal(JSON.stringify(got[0]),JSON.stringify(desired));
}
(async()=>{
 await test({id:'single',type:'single',options:['one','two','three','four']},2);
 await test({id:'multi',type:'multi',options:['one','two','three','four']},[0,3]);
 await test({id:'sequence',type:'sequence',options:['one','two','three','four']},[3,0,2]);
 assert(game.includes('mountQuestionOptions(root,q,finish)'));assert(game.includes("mountQuestionOptions($('answers'),q,submitAnswer)"));
 assert(game.includes('Sidequests.answer(state,id,i)'));
 const parley=fs.readFileSync(path.join(__dirname,'../static/only_child.js'),'utf8');
 assert(parley.includes('q.orders[q.i]=order;persist()'));assert(parley.includes('q.orders[q.i].map(i=>[opts[i]'));
 const bird=fs.readFileSync(path.join(__dirname,'../static/threads.js'),'utf8');
 assert(bird.includes("range('角度'")&&bird.includes("range('力道'"));
 console.log('H6b.2 option order: '+B.flat().length+' work questions ×5 randomized; '+boardCount+' board questions; actual single/multi/sequence submission mapping; saved Elias order and slider game checked.');
})().catch(e=>{console.error(e);process.exitCode=1;});
