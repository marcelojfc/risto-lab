import {compose} from './communication-core.mjs';
const langs=['it','es','en'];
const fail=()=>{throw Error('invalid_menu_handoff')};
const text=(v,max)=>{if(typeof v!=='string'||!v.trim()||v.length>max)fail();return v.trim()};
export function menuHandoff(dish,communication,input,simulation){
 if(!dish||typeof simulation!=='boolean'||input?.include!==true||!Number.isFinite(input.grossPrice)||input.grossPrice<0||input.grossPrice>100000||Math.abs(input.grossPrice*100-Math.round(input.grossPrice*100))>1e-7)fail();
 const name={},category={},description={};
 for(const l of langs){const c=compose(communication?.texts?.[l],l);if(c.review!=='operator_reviewed_draft')fail();name[l]=text(input.name?.[l],300);category[l]=text(input.category?.[l],300);description[l]=text(c.menu,3000)}
 return {schema:'ristolab.menu-design-input/1',purpose:'internal_handoff_not_publication',simulation,items:[{id:text(dish.id,200),approved:true,name,category,description,grossPrice:input.grossPrice,allergenReview:{status:'pending'},translationReview:{}}]};
}
