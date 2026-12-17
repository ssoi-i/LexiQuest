const assert=require('assert'),fs=require('fs');global.Sprite=require('../static/sprite');const H=require('../static/wardrobe_h3');let checks=0;
for(const p of Sprite.presets)for(const outfit of ['#53734e','#71618f','#934e4c','#344b69','#a58b54']){
 const s={p:{...p,presetId:p.id,outfit},world:{basicGear:[]},jobs:{current:null}};const snap=JSON.stringify(s);assert.equal(H.layers(s).length,1);assert(H.render(s).includes('全身預覽'));assert.equal(JSON.stringify(s),snap);
 s.world.basicGear=['sword','vest'];assert.equal(H.layers(s).length,3);s.world.bodyGear=outfit;assert.equal(H.layers(s).length,2);s.world.bodyGear='vest';assert.equal(H.equipment(s)[2].key,'vest');
 for(const job of ['knight','ranger','arcanist','elementalist'])for(let mask=0;mask<32;mask++){
  s.jobs.current=job;s.world.profGear={[job]:[0,1,2,3,4].filter(i=>mask&(1<<i)),other:[0,1,2,3,4]};const saved=JSON.stringify(s);const files=H.layers(s);assert.equal(files.length,1+s.world.profGear[job].length);assert.equal(H.equipment(s).filter(x=>x.key).length,files.length-1);for(const file of files)assert(fs.existsSync('.'+file),file);assert(!H.render(s).includes('_vest.png'));assert.equal(JSON.stringify(s),saved);checks++;
 }
}
assert.equal(H.layers({}),null);assert.equal(H.layers({p:{...Sprite.presets[0],outfit:'bad'}}),null);console.log('H3 wardrobe combinations passed:',checks);
