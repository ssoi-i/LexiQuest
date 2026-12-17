/* H5a.1: presentation only. Original story callbacks own all progression. */
const H5Cinema=(()=>{
 const assets={rescue:'rescue.webp',paperbird:'paperbird.webp',repair:'repair.webp',research:'research.webp',reunion:'reunion.webp',three_chairs:'three_chairs.webp',book_restored:'book_restored.webp',confrontation:'confrontation.webp'};
 const base='/static/assets/cg_h5/';
 function thread(id,index){return id===22&&index>=6?'repair':id===32?'research':id===34&&(index<10||index>=19)?'three_chairs':null;}
 // Recognition image only after the identity has been spoken aloud; the private staircase exchange keeps its original portrait staging.
 function master(id,index){return id==='recognition'&&index>=12&&index<=14?'reunion':id==='dragon_after'?'book_restored':id==='only_intro'?'confrontation':null;}
 function frame(d,key){
  if(!assets[key]){d.classList.remove('h5-cinema');d.style.removeProperty('--h5-art');return;}
  d.classList.add('h5-cinema');d.style.setProperty('--h5-art',`url("${base+assets[key]}")`);
  const panel=document.createElement('section');panel.className='h5-caption';
  // Keep the original button nodes and handlers; never copy or invoke them.
  panel.append(...Array.from(d.children));d.append(panel);
 }
 return {assets,thread,master,frame};
})();
if(typeof module!=='undefined')module.exports=H5Cinema;
