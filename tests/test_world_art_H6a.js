const assert=require('node:assert/strict');
const fs=require('fs');
const path=require('path');
const root=path.join(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const css=read('static/ui_h6a_world.css'), base=read('static/style.css');
const html=read('templates/index.html'), game=read('static/game.js');
const places={
  '旅館':['inn.webp'],
  '村莊':['plaza.webp'],
  '森林':['forest.webp'],
  '圖書館':['library.webp'],
  '森林深處':['deep_forest.webp','forest.webp'],
  '訓練場':['training_ground.webp','plaza.webp'],
  '古代遺跡':['ancient_ruins.webp','library.webp'],
  '沉默高塔':['silent_tower.webp','forest.webp']
};
const escapeRe=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const body=(src,selector)=>{
  const matches=[...src.matchAll(new RegExp(escapeRe(selector)+'\\s*\\{([^{}]*)\\}','g'))];
  if(src===base)assert(matches.length>=1,selector);
  else assert.equal(matches.length,1,selector);
  return matches.at(-1)[1];
};
const firstImages=new Set();
for(const [loc,images] of Object.entries(places)){
  // Existing four locations are inherited; the four additions map uniquely
  // and use the old source as a second-layer fallback.
  const selector='.scene[data-place="'+loc+'"]';
  const rule=images.length===1?body(base,selector):body(css,selector);
  const sources=[...rule.matchAll(/url\(['"]?assets\/backgrounds\/([^'")]+)['"]?\)/g)].map(m=>m[1]);
  assert.deepEqual(sources,images,loc);
  assert(!firstImages.has(images[0]),'duplicate primary location art');
  firstImages.add(images[0]);
  for(const name of images){
    const asset=fs.readFileSync(path.join(root,'static/assets/backgrounds',name));
    assert.equal(asset.subarray(0,4).toString(),'RIFF',name);
    assert.equal(asset.subarray(8,12).toString(),'WEBP',name);
  }
  const light=body(css,'#game #scene[data-place="'+loc+'"]');
  assert.match(light,/--h6-dusk\s*:/,loc);
  assert.match(light,/--h6-night\s*:/,loc);
}
assert.equal(firstImages.size,8);
assert.equal((html.match(/\/static\/ui_h6a_world\.css\?v=H6a/g)||[]).length,1);
assert(html.indexOf('/static/ui_h6a_world.css?v=H6a')<html.indexOf('</head>'));
assert(/0\.0\.9c\.10c\.9\.2-H6[a-z]/.test(html));
assert(html.includes('home_ending.js?v=H5c2'));
assert.match(game,/\$\('scene'\)\.dataset\.light=w\.minute<360\|\|w\.minute>=1140\?'night':w\.minute>=1020\?'dusk':'day'/);
assert.match(body(css,'#game #scene[data-light="day"]::after'),/background:\s*transparent/);
assert.match(body(css,'#game #scene[data-light="dusk"]::after'),/var\(--h6-dusk/);
assert.match(body(css,'#game #scene[data-light="night"]::after'),/var\(--h6-night/);
assert.match(css,/pointer-events:\s*none/);
assert.match(css,/prefers-reduced-motion: reduce/);
assert(!/background-image[^;]*!important/.test(css),'new background must never override inline H4 art');
assert(!/\.h5-cinema|\.home-ending|\.h4-battle-art|#atlasPanel/.test(css),'unrelated modes must remain untouched');
console.log('H6a: eight distinct locations, fallback art, all day/dusk/night palettes, existing clock categories and scoped CSS passed');
