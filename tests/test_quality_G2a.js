const assert=require('node:assert/strict');const A=require('../static/adaptive');const B=require('../static/work_bank_b');const C=require('../static/board_catalog_g1c');
const q={id:'a',point:'context_words',level:0,question:'Which word?',options:['A','B']};const other={...q,id:'b',options:['B','A']};const s={};A.record(s,q,true);const p=s.mastery.context_words;const r=A.record(s,other,true);assert.equal(r.row.repeat,true);assert.equal(r.row.evidence,false);assert.equal(s.mastery.context_words,p);assert.equal(s.adaptive.context_words.level,0);
const distinct={...q,id:'c',options:['A','C']};assert.equal(A.record(s,distinct,true).row.evidence,true);
assert.equal(new Set(B.flat().map(A.itemKey)).size,282);assert.equal(C.flatMap(q=>q.questions||[]).length,18);for(const q of C.flatMap(q=>q.questions||[])){assert(q.answer>=0&&q.answer<q.options.length);assert(q.why);}
const moon=B[3].find(q=>q.id==='work-B-3-extra-012');assert(moon.prompt.includes('Otherwise it stays closed'));assert.deepEqual(moon.answer,['B and C']);
console.log('G2a exact duplicate evidence, distinct options, work and board structure passed.');

const Growth=require('../static/growth');const gs={p:{pet:'矮人'},world:{day:1,gold:0}};assert.equal(Growth.answer(gs,q,{correct:true,row:{itemKey:A.itemKey(q)},mastery:.3},false,false),10);assert.equal(Growth.answer(gs,other,{correct:true,row:{itemKey:A.itemKey(other)},mastery:.3},false,false),5);console.log('G2a same item XP decay passed.');
