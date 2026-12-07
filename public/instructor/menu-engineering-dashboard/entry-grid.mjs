// Presentation-only selection; never modifies or removes entries from the session.
const fields=['name','sold','net','cost'];
const fold=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
export const validNumber=(v,integer=false)=>typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=1e9&&(!integer||Number.isSafeInteger(v));
export function missingFields(r){return [!String(r.name??'').trim()&&'name',!validNumber(r.sold,true)&&'sold',!validNumber(r.net)&&'net',!validNumber(r.cost)&&'cost'].filter(Boolean)}
export function entryView(rows,{query='',sort='original',direction='asc',missingOnly=false,area='all',locale='it'}={}){
 const required=area==='sales'?['name','sold','net']:area==='costs'?['name','cost']:fields;
 const q=fold(query),collator=new Intl.Collator(locale,{sensitivity:'base',numeric:true});
 const visible=rows.map((r,i)=>({r,i})).filter(({r})=>(!q||fold(r.name).includes(q))&&(!missingOnly||missingFields(r).some(k=>required.includes(k))));
 if(fields.includes(sort))visible.sort((a,b)=>{const x=a.r[sort],y=b.r[sort];if(sort==='name')return (direction==='desc'?-1:1)*collator.compare(x,y)||a.i-b.i;const xv=validNumber(x,sort==='sold'),yv=validNumber(y,sort==='sold');if(xv!==yv)return xv?-1:1;if(!xv)return a.i-b.i;return (direction==='desc'?-1:1)*(x-y)||a.i-b.i});
 return visible.map(x=>x.r);
}
