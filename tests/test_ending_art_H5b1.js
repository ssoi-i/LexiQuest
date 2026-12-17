const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../static/home_ending.js'),'utf8');
function fixture(){let ds=[],pending=new Map(),seq=0,home=false;function node(tag){return {tag,children:[],open:false,textContent:'',append(...x){this.children.push(...x)},replaceChildren(){this.children=[]},setAttribute(){},addEventListener(){},showModal(){this.open=true},close(){this.open=false},remove(){ds=ds.filter(x=>x!==this)}}}const body=node('body');body.append=(...x)=>ds.push(...x);const ctx=vm.createContext({document:{body,createElement:node},state:{world:{}},render(){},$:()=>({hidden:false}),show(id){home=id==='home'},MutationObserver:class{observe(){}},setTimeout(fn){pending.set(++seq,fn);return seq},clearTimeout(id){pending.delete(id)},localStorage:{setItem(){}},key:'k',console});vm.runInContext(src+'\nthis.H=HomeEnding;',ctx);return {ctx,get d(){return ds[0]},get home(){return home},click(t){const b=ds[0].children[1].children.find(n=>n.tag==='nav').children.find(n=>n.textContent===t);assert(b,t);b.onclick()},tick(){const [id,fn]=pending.entries().next().value;pending.delete(id);fn()}}}
// Timeline expectation is deliberately independent of the implementation.
const routes={
  name:['name_main.webp','name_main.webp','name_epilogue_hearing.webp','name_epilogue_hearing.webp','name_epilogue_library.webp','name_epilogue_library.webp','name_epilogue_library.webp'],
  release:['release_main.webp','release_main.webp',...Array(5).fill('release_epilogue.webp')],
  empty:['empty_main.webp','empty_main.webp',...Array(5).fill('empty_epilogue.webp')],
  loop:['loop_main.webp','loop_main.webp',...Array(5).fill('loop_epilogue.webp')],
  leave:['leave_main.webp','leave_main.webp','leave_epilogue_gate.webp','leave_epilogue_gate.webp','leave_epilogue_letters.webp','leave_epilogue_letters.webp','leave_epilogue_letters.webp'],
  home:['home_main.webp','home_main.webp',...Array(5).fill('home_epilogue.webp')]
};
for(const [id,route] of Object.entries(routes)){
  const f=fixture(),base='/static/assets/endings/',legacy=base+id+'.svg';
  assert(fs.existsSync(path.join(__dirname,'..',legacy)),legacy+' fallback missing');
  f.ctx.H.finish(id);
  const img=f.d.children[0];
  const check=index=>{
    assert.equal(img.src,base+route[index],id+' paragraph '+index);
    assert(fs.existsSync(path.join(__dirname,'..',img.src)),img.src);
  };
  check(0);
  assert.equal(f.ctx.state.world.onlyEnding,id);
  assert.equal(f.ctx.state.storySeen['only_end_'+id],true);
  f.click('繼續 1 / 6');check(1);
  f.click('自動播放');f.tick();check(2);
  f.click('停止自動');f.click('上一段');check(1);
  // Missing main CG returns to the same branch's legacy SVG.
  assert.equal(typeof img.onerror,'function');img.onerror();
  assert.equal(img.src,legacy);assert.equal(img.onerror,null);
  f.click('繼續 2 / 6');check(2);
  // Missing epilogue also falls back, and re-entering the scene retries its CG.
  if(route[2].endsWith('.webp')){
    assert.equal(typeof img.onerror,'function');img.onerror();
    assert.equal(img.src,legacy);assert.equal(img.onerror,null);
    f.click('上一段');check(1);
    f.click('繼續 2 / 6');check(2);
  }
  f.click('繼續 3 / 6');check(3);
  f.click('繼續 4 / 6');check(4);
  // The time skip in Name/Leave must swap to the later art; previous/back must restore it.
  if(route[4]!==route[3]){
    assert.equal(typeof img.onerror,'function');img.onerror();
    assert.equal(img.src,legacy);assert.equal(img.onerror,null);
  }
  f.click('上一段');check(3);
  f.click('繼續 4 / 6');check(4);
  f.click('繼續 5 / 6');check(5);
  f.click('繼續 6 / 6');check(6);
  f.click('返回首頁');assert(f.home);
}
console.log('H5c.2: all six main and epilogue timelines, auto/back, missing art fallback, credits, flags and return passed');
