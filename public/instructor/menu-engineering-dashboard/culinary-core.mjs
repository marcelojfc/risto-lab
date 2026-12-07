// Read-only projection of Recipe Manager archive. Declared is not verified; no inferred allergens or sensory claims.
export function indexRecipes(input){
 if(input?.schema!=='ristolab.recipe-archive/1'||!Array.isArray(input.recipes)||input.recipes.length>5000)throw Error('invalid_archive');
 const map=new Map(), str=(v,max=10000)=>{if(v==null)return '';if(typeof v!=='string'||v.length>max)throw Error('invalid_archive');return v.trim()};
 let edges=0,ingredients=0;
 for(const r of input.recipes){
  if(!r||!Array.isArray(r.ingredients)||r.ingredients.length>1000||!Array.isArray(r.subrecipes)||r.subrecipes.length>1000)throw Error('invalid_archive');
  const id=str(r.id,200);if(!id||id!==r.id||map.has(id))throw Error('invalid_archive');
  edges+=r.subrecipes.length;ingredients+=r.ingredients.length;if(edges>50000||ingredients>100000)throw Error('invalid_archive');
  map.set(id,{id,name:str(r.name,300),category:str(r.category,300),source:str(r.source),method:str(r.method),foodLang:['it','es','en','mixed'].includes(r.foodLang)?r.foodLang:'mixed',ingredients:r.ingredients.map(i=>{if(!i||typeof i!=='object')throw Error('invalid_archive');return {name:str(i.name,1000),provenance:['declared','proposed','unknown'].includes(i.provenance)?i.provenance:'unknown'}}),subrecipes:r.subrecipes.map(s=>{const id=str(s?.id,200);if(!id)throw Error('invalid_archive');return id})});
 }
 const incoming=new Map([...map.keys()].map(id=>[id,0]));for(const r of map.values())for(const id of r.subrecipes){if(!map.has(id))throw Error('invalid_archive');incoming.set(id,incoming.get(id)+1)}
 const queue=[...incoming].filter(([,n])=>n===0).map(([id])=>id);for(let i=0;i<queue.length;i++)for(const id of map.get(queue[i]).subrecipes){const n=incoming.get(id)-1;incoming.set(id,n);if(n===0)queue.push(id)}
 if(queue.length!==map.size)throw Error('invalid_archive');
 return map;
}
export function culinaryProfile(dish,archive){
 if(!dish||typeof dish.id!=='string')throw Error('invalid_dish');
 const r=archive?.get(dish.id);
 if(!r)return {status:'missing',id:dish.id};
 if(!r.name||!r.category||r.name!==dish.name?.trim()||r.category!==dish.category?.trim())return {status:'mismatch',id:dish.id};
 const group={declared:[],proposed:[],unknown:[]};
 for(const i of r.ingredients)group[i.provenance].push(i.name||null);
 return {status:'matched',id:r.id,name:r.name,category:r.category,source:r.source,method:r.method,foodLang:r.foodLang,ingredients:group,subrecipes:r.subrecipes.map(id=>({id,name:archive.get(id).name})),missingSource:!r.source,missingMethod:!r.method,allergens:'not_assessed',review:'unverified'};
}
