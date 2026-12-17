const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const A=require('../static/adaptive'),B=require('../static/work_bank_b');
const ctx=vm.createContext({render(){},Adaptive:A,WorkBankB:B});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../static/work.js'),'utf8')+'\nthis.work=TownWork;',ctx);const W=ctx.work;
function answer(s,k,ok,used=[],extra={}){const q=W.selectWork(s,k,used),r=A.record(s,q,ok,{source:'work',activity:'work:'+W.jobs[k][2],...extra});W.advanceJob(W.jobMemory(s,k),q.level,ok,r.row.evidence);used.push(q.id);return q;}
for(let k=0;k<5;k++){
 let s={world:{day:1}};let used=[];for(let i=0;i<3;i++)assert.equal(answer(s,k,true,used).level,0);assert.equal(W.jobMemory(s,k).level,1);
 s=JSON.parse(JSON.stringify(s));s.world.day++;assert.equal(W.selectWork(s,k).level,1);assert.equal(W.jobMemory(s,(k+1)%5).level,0);
 used=[];answer(s,k,true,used);answer(s,k,true,used);s=JSON.parse(JSON.stringify(s));s.world.day++;assert.equal(W.jobMemory(s,k).right,2);answer(s,k,true);assert.equal(W.jobMemory(s,k).level,2);
 used=[];answer(s,k,false,used);answer(s,k,false,used);assert.equal(W.jobMemory(s,k).level,1);
 const old=JSON.parse(JSON.stringify(s));delete old.workAdaptive;assert.equal(W.jobMemory(old,k).level,1);
 const p=JSON.parse(JSON.stringify(s));answer(p,k,true,[],{timeout:true});assert.equal(W.jobMemory(p,k).right,0);assert.equal(W.jobMemory(p,k).level,1);
}
// three mixed-point forest questions still promote job level independent of BKT.
const s={history:[]};A.init(s);const used=[];for(let i=0;i<3;i++)answer(s,3,true,used);assert.equal(W.jobMemory(s,3).level,1);assert.equal(W.selectWork(s,3).level,1);
console.log('B2 work: all five locations, 3/2 promotion, next-day persistence, serialized save, partial streak, old history migration, separate workplaces, timeout passed.');
