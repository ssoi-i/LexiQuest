const assert=require('assert'),fs=require('fs'),t=require('../static/traits');
const src=fs.readFileSync('static/chapters.js','utf8');
assert(src.includes("冒險者的第一步',[task('basic'")&&src.includes("{gold:16}),story(6)"));
const gate=Function('state','Onboarding','Jobs',`const w=()=>state.world,chapters=[],current=()=>1;
${src.match(/const boughtBasic=.*$/m)[0]}
${src.match(/function storyAllowed.*$/m)[0]}
return storyAllowed(6)`);
for(const [basicGear,stage,yes] of [[[],'prepare',false],[['sword'],'prepare',false],[['vest'],'prepare',false],[['sword','vest'],'prepare',true],[[],'done',true]]){
 assert.equal(gate({world:{basicGear}},{stage:()=>stage},{init:()=>({})}),yes)
}
t.catalog.forEach(({id},i)=>assert.equal(t.draw([],()=>(i+.5)/t.catalog.length),id));
