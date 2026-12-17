const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
for(const f of fs.readdirSync(path.join(__dirname,'../static')).filter(f=>f.endsWith('.js'))){
 assert.doesNotMatch(read('static/'+f),/轉職|切換職業|更換職業/,f);
}
const bank=JSON.parse(read('data/challenges_b2.json'));
const rows=bank.filter(q=>q.family_id==='boss:guardian-place-plan');
for(const [word,answer] of [['sealed room','chamber'],['original rules','archive']]){
 const q=rows.find(q=>q.question.includes(word));assert(q);assert.equal(q.options[q.answer],answer);
}
assert.doesNotMatch(JSON.stringify(bank),/hold the guardian|keep the rules/);
assert.match(read('static/threads.js'),/腳趾頭往後收/);
assert.match(read('static/story_transition.js'),/錢袋發抖/);
