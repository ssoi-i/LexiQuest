const Traits={
 catalog:[
 {id:'curious',name:'好奇心過剩',tier:'common',kind:'positive',desc:'森林採集額外收穫機率 +8%（直接加成）',bonus:.08,thought:'那條小徑通往哪裡？真想去看看。'},
 {id:'careful',name:'細節觀察家',tier:'common',kind:'positive',desc:'森林採集額外收穫機率 +5%（直接加成）',bonus:.05},
 {id:'clumsy',name:'粗心大意',tier:'common',kind:'negative',desc:'森林採集無收穫機率 +5%（直接加成）',miss:.05},
 {id:'animal',name:'動物親和',tier:'uncommon',kind:'positive',desc:'觀察史萊姆時旅伴默契 +2（每日一次）'},
 {id:'thrifty',name:'財迷',tier:'uncommon',kind:'positive',desc:'一般服裝價格 −5%（四捨五入至整數，最低1金幣）'},
 {id:'night',name:'夜行生物',tier:'rare',kind:'mixed',desc:'22:00–05:59 採集額外收穫機率 +10%（直接加成）；06:00–11:59 無收穫機率 +10%（直接加成）',thought:'夜晚的森林似乎比白天更有意思。'},
 {id:'lost',name:'方向感離家出走',tier:'rare',kind:'mixed',desc:'移動多耗5分鐘；採集額外收穫機率 +12%（直接加成）',bonus:.12,thought:'這條路……我剛才是不是走過？'},
 {id:'resonance',name:'魔法共鳴',tier:'special',kind:'positive',desc:'森林採集額外收穫機率 +15%（直接加成）（暫代魔法探索效果）',bonus:.15}
 ],
 maxRerolls:5,
 createRoll(rng=Math.random){return {ids:this.roll([],[],rng),locked:-1,remaining:this.maxRerolls};},
 toggleLock(s,i){if(s.remaining>0&&Number.isInteger(i)&&i>=0&&i<3)s.locked=s.locked===i?-1:i;return s;},
 reroll(s,rng=Math.random){if(s.remaining<=0)return false;s.ids=this.roll(s.ids,s.ids.map((_,i)=>i===s.locked),rng);s.remaining--;return true;},
 weights:{common:50,uncommon:30,rare:15,special:5},
 draw(exclude=[],rng=Math.random){const pool=this.catalog.filter(t=>!exclude.includes(t.id));const tiers=Object.keys(this.weights).filter(k=>pool.some(t=>t.tier===k));let n=rng()*tiers.reduce((a,k)=>a+this.weights[k],0);let tier=tiers.at(-1);for(const k of tiers){n-=this.weights[k];if(n<0){tier=k;break;}}const rows=pool.filter(t=>t.tier===tier);return rows[Math.floor(rng()*rows.length)].id;},
 roll(ids=[],locks=[],rng=Math.random){const locked=locks.findIndex(Boolean);const out=Array.from({length:3},(_,i)=>i===locked&&this.catalog.some(t=>t.id===ids[i])?ids[i]:null);for(let i=0;i<3;i++)if(!out[i])out[i]=this.draw(out,rng);return out;},
 init(s){s.traits??=[];return s.traits;},
 has(s,id){return this.init(s).includes(id);},
 harvest(s){let bonus=0,miss=0;for(const t of this.catalog)if(this.has(s,t.id)){bonus+=t.bonus||0;miss+=t.miss||0;}if(this.has(s,'night')){const m=s.world.minute;if(m>=1320||m<360)bonus+=.10;else if(m<720)miss+=.10;}return {bonus,miss};},
 price(s,p){return this.has(s,'thrifty')?Math.max(1,Math.round(p*.95)):p;}
};if(typeof module!=='undefined')module.exports=Traits;
