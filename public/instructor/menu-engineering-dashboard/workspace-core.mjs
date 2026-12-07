import {vocabulary,compose} from './communication-core.mjs';
import {scenarios,pairingDraft} from './service-core.mjs';
import {rubric,briefingItems,evaluate,briefing} from './training-core.mjs';
const langs=['it','es','en'],registers=['casual','professional','fine'],scenarioIds=scenarios.map(x=>x.id);
const fail=()=>{throw Error('invalid_dish_bundle')};
const obj=x=>{if(!x||typeof x!=='object'||Array.isArray(x))fail();return x};
const str=(x,max)=>{if(typeof x!=='string'||x.length>max)fail();return x};
const bool=x=>{if(typeof x!=='boolean')fail();return x};
const pick=(x,values)=>{if(!values.includes(x))fail();return x};
const fields=(x,keys,max)=>{obj(x);return Object.fromEntries(keys.map(k=>[k,str(x[k],max)]))};
const byLang=(x,fn)=>{obj(x);return Object.fromEntries(langs.map(l=>[l,fn(x[l],l)]))};
const textLang=x=>pick(x,[null,...langs]);
const ratings=x=>{obj(x);return Object.fromEntries(rubric.map(r=>[r.id,pick(x[r.id],[null,0,1,2,3,4])]))};
const assessment=x=>{obj(x);const a={ratings:ratings(x.ratings),critical:pick(x.critical,['unassessed','clear','unsafe']),answer:str(x.answer,3000),feedback:str(x.feedback,3000)};evaluate(a.ratings,a.critical,rubric);return a};
const hasAssessment=a=>a.critical!=='unassessed'||Object.values(a.ratings).some(v=>v!==null);
export function archiveAssessment(a){if(!hasAssessment(a))return false;a.previous=assessment(a);a.ratings=Object.fromEntries(rubric.map(r=>[r.id,null]));a.critical='unassessed';return true}
export function invalidateTraining(state,language=null){
 let changed=false;
 for(const l of langs){if(language&&l!==language)continue;for(const e of Object.values(state.briefings[l]))if(e.checked){e.checked=false;changed=true}}
 for(const [key,a] of Object.entries(state.assessments)){if(language&&!key.startsWith(language+'/'))continue;if(archiveAssessment(a))changed=true}
 return changed;
}
function identity(dish,digest){if(typeof digest!=='string'||!/^[a-f0-9]{64}$/.test(digest))fail();return {recipeId:str(dish.id,200),name:str(dish.name,300),category:str(dish.category,300),archiveSha256:digest}}
export function emptyHandoff(){return {name:Object.fromEntries(langs.map(l=>[l,''])),category:Object.fromEntries(langs.map(l=>[l,''])),price:'',include:false}}
function cleanHandoff(x){obj(x);return {name:fields(x.name,langs,300),category:fields(x.category,langs,300),price:str(x.price,32),include:bool(x.include)}}
function cleanState(x){
 obj(x);const c=obj(x.communication),s=obj(x.service),t=obj(x.training);
 if(!Array.isArray(c.selected)||c.selected.length>vocabulary.length||new Set(c.selected).size!==c.selected.length||c.selected.some(v=>!vocabulary.some(w=>w.id===v)))fail();
 const comm={selected:c.selected.slice(),language:textLang(c.language),filter:pick(c.filter,['all','texture','taste','technique','service']),texts:byLang(c.texts,(v,l)=>{const a={...fields(v,['menu','oral','story','reference'],3000),reviewed:bool(v.reviewed)};if(compose(a,l).review!=='operator_reviewed_draft')a.reviewed=false;return a})};
 const service={language:textLang(s.language),scenario:pick(s.scenario,scenarioIds),register:pick(s.register,registers),show:false,pairings:byLang(s.pairings,v=>{const a=fields(v,['item','price','rationale','reference'],1000);pairingDraft(a);return a})};
 const training={language:textLang(t.language),scenario:pick(t.scenario,scenarioIds),register:pick(t.register,registers),briefings:byLang(t.briefings,v=>{obj(v);const a=Object.fromEntries(briefingItems.map(r=>{const e=obj(v[r.id]);return [r.id,{checked:bool(e.checked),reference:str(e.reference,1000)}]}));briefing(a,briefingItems);return a}),assessments:{}};
 const aa=obj(t.assessments),keys=Object.keys(aa);if(keys.length>54)fail();
 for(const k of keys){const [l,sc,r,...extra]=k.split('/');if(extra.length||!langs.includes(l)||!scenarioIds.includes(sc)||!registers.includes(r))fail();const a=assessment(aa[k]);if(aa[k].previous!==undefined)a.previous=assessment(aa[k].previous);training.assessments[k]=a}
 return {observations:fields(x.observations,['technique','sensory','origin','service','evidence'],2000),communication:comm,service,training,handoff:x.handoff===undefined?emptyHandoff():cleanHandoff(x.handoff)};
}
export function createDishBundle(dish,digest,state){return {schema:'ristolab.dish-workspace/1',purpose:'internal_draft_not_publication',identity:identity(dish,digest),state:cleanState(state)}}
export function restoreDishBundle(input,dish,digest){obj(input);if(input.schema!=='ristolab.dish-workspace/1'||input.purpose!=='internal_draft_not_publication')fail();const expected=identity(dish,digest),actual=obj(input.identity);for(const k of Object.keys(expected))if(actual[k]!==expected[k])fail();const state=cleanState(input.state);for(const l of langs)state.communication.texts[l].reviewed=false;invalidateTraining(state.training);state.handoff.include=false;return state}
