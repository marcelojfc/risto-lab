// Read-only decision support; no profit forecast or automatic action.
export function summarize(a){
 if(!a||!Array.isArray(a.items)||!a.items.length||!Number.isFinite(a.contribution))throw Error('invalid_analysis');
 const classes=['star','plowhorse','puzzle','dog'],counts=Object.fromEntries(classes.map(c=>[c,0]));
 const reasons=(r)=>r.margin<0&&r.sold>0?'loss':r.margin<0?'negative':r.margin===0?'zeroMargin':r.sold===0?'noSales':r.classification==='plowhorse'?'plowhorse':r.classification==='dog'?'dog':r.classification==='puzzle'?'puzzle':null;
 const rank=['loss','negative','zeroMargin','noSales','plowhorse','dog','puzzle'];
 const cmp=(a,b)=>a.id<b.id?-1:a.id>b.id?1:0;
 const items=a.items.map(r=>{if(!classes.includes(r.classification)||!Number.isFinite(r.margin)||!Number.isFinite(r.totalContribution))throw Error('invalid_analysis');counts[r.classification]++;return {...r,priority:reasons(r),foodCostPct:r.net>0&&Number.isFinite(r.cost/r.net*100)?r.cost/r.net*100:null};});
 const top=items.filter(r=>r.totalContribution>0).sort((a,b)=>b.totalContribution-a.totalContribution||cmp(a,b)).slice(0,5);
 const priorities=items.filter(r=>r.priority).sort((a,b)=>rank.indexOf(a.priority)-rank.indexOf(b.priority)||(a.priority==='loss'?a.totalContribution-b.totalContribution:b.sold-a.sold)||cmp(a,b));
 return {counts,top,priorities:priorities.slice(0,3),priorityCount:priorities.length,items,lossItems:items.filter(r=>r.margin<0&&r.sold>0).length,lossContribution:items.filter(r=>r.margin<0&&r.sold>0).reduce((s,r)=>s+r.totalContribution,0)};
}
