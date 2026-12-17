/* Presentation-layer option permutations. Original index or value goes back
   to the existing grader; no question bank or correct-answer data is changed. */
const QuestionOrder=(()=>{
 function indices(n,rng=Math.random){
  const a=Array.from({length:n},(_,i)=>i);
  for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
  return a;
 }
 function create(rng=Math.random){
  let previousCorrectSlot=null;const shown=new Map();
  return (n,{correctIndex=null,key=null}={})=>{
   const order=indices(n,rng);
   const known=Number.isInteger(correctIndex)&&correctIndex>=0&&correctIndex<n;
   if(known){
    // One randomly selected slot, excluding the previous known single-answer
    // slot when possible. Do not enforce a predictable A/B/C/D cycle.
    const candidates=order.map((_,i)=>i).filter(i=>n===1||i!==previousCorrectSlot);
    const slot=candidates[Math.floor(rng()*candidates.length)];
    const at=order.indexOf(correctIndex);
    [order[at],order[slot]]=[order[slot],order[at]];
    previousCorrectSlot=slot;
   }else if(n>1&&key!==null&&shown.get(key)===order.join(',')){
    // An identical remount of the same question must not show the same layout.
    const i=Math.floor(rng()*n),j=(i+1+Math.floor(rng()*(n-1)))%n;
    [order[i],order[j]]=[order[j],order[i]];
   }
   if(key!==null)shown.set(key,order.join(','));
   return order;
  };
 }
 return {indices,create};
})();
if(typeof module!=='undefined')module.exports=QuestionOrder;
