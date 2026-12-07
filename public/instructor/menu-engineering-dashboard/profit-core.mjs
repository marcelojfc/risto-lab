// Exact decimal scenario arithmetic from Number.toString(); numeric outputs preserve the existing public contract.
function decimal(v){const [mant,exp='0']=String(v).split('e'),[whole,frac='']=mant.split('.');return {n:BigInt(whole+frac),e:Number(exp)-frac.length}}
function add(a,b,sign=1n){const e=Math.min(a.e,b.e);return {n:a.n*10n**BigInt(a.e-e)+sign*b.n*10n**BigInt(b.e-e),e}}
function times(a,n){return {n:a.n*BigInt(n),e:a.e}}
function numeric(a){return Number(String(a.n)+'e'+a.e)}
function ceilPositive(a,b){const e=Math.min(a.e,b.e),n=a.n*10n**BigInt(a.e-e),d=b.n*10n**BigInt(b.e-e);return (n+d-1n)/d}
export function simulate(analysis,id,scenario){
 const item=analysis?.items?.find(r=>r.id===id);
 const money=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=1e9;
 const volume=v=>Number.isSafeInteger(v)&&v>=0&&v<=1e9;
 if(!item||!scenario||!money(item.net)||!money(item.cost)||!volume(item.sold)||!money(scenario.net)||!money(scenario.cost)||!volume(scenario.sold)||!Number.isFinite(analysis.contribution))throw Error('invalid_scenario');
 const calc=({net,cost,sold})=>{
  const price=decimal(net),expense=decimal(cost),margin=add(price,expense,-1n),total=times(margin,sold),ratio=net>0?cost/net*100:null;
  return {margin,total,view:{net,cost,sold,revenue:numeric(times(price,sold)),foodCost:numeric(times(expense,sold)),unitMargin:numeric(margin),contribution:numeric(total),foodCostPct:Number.isFinite(ratio)?ratio:null}};
 };
 const b=calc(item),a=calc(scenario),difference=add(a.total,b.total,-1n),delta=numeric(difference);
 let preserveVolume=null,preserveReason='nonpositive_baseline';
 if(b.total.n>0n){
  preserveReason='nonpositive_margin';
  if(a.margin.n>0n){
   const n=ceilPositive(b.total,a.margin);
   preserveReason='outside_range';
   if(n<=1000000000n){preserveVolume=Number(n);preserveReason='available'}
  }
 }
 return {id,before:b.view,after:a.view,delta,categoryBefore:analysis.contribution,categoryAfter:numeric(add(decimal(analysis.contribution),difference)),preserveVolume,preserveReason,simulation:true};
}
