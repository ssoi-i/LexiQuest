const assert=require('assert'),d=require('../data/challenges_b2.json');
assert.equal(d.length,860);
for(const x of d){
 const a=[].concat(x.answer);
 assert.equal(new Set(a).size,a.length);
 assert(a.every(i=>Number.isInteger(i)&&i>=0&&i<x.options.length));
 assert(!x.question.includes('Which place is used'));
}
