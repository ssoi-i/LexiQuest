const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const A=require('../static/adaptive'),B=require('../static/work_bank_b');
const ctx=vm.createContext({render(){},Adaptive:A,WorkBankB:B});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../static/work.js'),'utf8')+'\nthis.work=TownWork;',ctx);
const work=ctx.work,ids=new Set();assert.equal(work.bank.length,5);assert.deepEqual(B.map(r=>r.length),[48,48,48,90,48]);
for(const [k,rows] of work.bank.entries()){
  for(const q of rows){assert(!ids.has(q.id));ids.add(q.id);assert(q.answer.every(a=>q.options.includes(a)));assert.equal(q.difficulty,A.names[q.level]);assert(A.points.includes(q.point));}
  for(const q of B[k]){assert.equal(new Set(q.options).size,q.options.length,q.id);assert(work.gradeSelection(q,q.answer),q.id);assert(!work.gradeSelection(q,[]));if(['multi','order','stock'].includes(q.type))assert(work.gradeSelection(q,[...q.answer].reverse()));if(['sequence','sentence'].includes(q.type)&&q.answer.length>1)assert(!work.gradeSelection(q,[...q.answer].reverse()));}
  for(let lvl=0;lvl<4;lvl++){const s={};A.init(s);for(const p of A.points)s.adaptive[p].level=lvl;let used=[];for(let i=0;i<5;i++){const q=A.pick(s,B[k],{exclude:used});assert(q);assert.equal(q.level,lvl);assert(!used.includes(q.id));used.push(q.id);}}
}
// Count-based order and set-based multi-select must not accept missing or repeated extra items.
const order=B[0].find(q=>q.type==='order'&&q.answer.length===3);assert(!work.gradeSelection(order,order.answer.slice(0,2)));const multi=B[3].find(q=>q.type==='multi'&&q.answer.length===2);assert(!work.gradeSelection(multi,[multi.answer[0],multi.answer[0]]));
assert(work.bank[3].some(q=>q.id==='work-3-0'));assert(work.bank[3].some(q=>q.id.startsWith('work-A-3-')));
console.log(`B1 work: ${B.flat().length} new + ${ids.size-B.flat().length} legacy; four levels x five sites, correct/incorrect, counts, multi-select and ordered answers passed.`);
