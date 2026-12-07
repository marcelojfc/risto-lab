import {simulate} from './profit-core.mjs';
const T={
 it:{title:'4 · Simulatore di redditività',pending:'Completa prima l’analisi della categoria.',intro:'Prova una variazione di prezzo, costo o volume per un piatto. Gli altri piatti rimangono invariati.',dish:'Piatto',net:'Prezzo netto IVA (€)',cost:'Costo ingredienti (€)',sold:'Porzioni ipotizzate',before:'Situazione iniziale',after:'Scenario',unit:'Margine I unitario',total:'Margine I del piatto',category:'Margine I della categoria',revenue:'Ricavi netti del piatto',food:'Food cost (%)',delta:'Variazione del margine I della categoria',preserve:'Porzioni minime per mantenere il margine I iniziale del piatto',nonpositive_baseline:'Non applicabile: margine iniziale non positivo.',nonpositive_margin:'Impossibile: margine unitario dello scenario non positivo.',outside_range:'Oltre il limite di volume supportato.',invalid:'Inserisci importi non negativi e porzioni intere valide.',reset:'Ripristina scenario',note:'SIMULAZIONE — non è una previsione. Margine I dopo i soli ingredienti, non utile netto. Nessuna modifica ai dati iniziali. Non considera cannibalizzazione, capacità, personale o commissioni.',na:'Non applicabile'},
 es:{title:'4 · Simulador de rentabilidad',pending:'Completa primero el análisis de la categoría.',intro:'Prueba un cambio de precio, coste o volumen de un plato. Los demás platos no cambian.',dish:'Plato',net:'Precio sin IVA (€)',cost:'Coste de ingredientes (€)',sold:'Raciones hipotéticas',before:'Situación inicial',after:'Escenario',unit:'Margen I unitario',total:'Margen I del plato',category:'Margen I de la categoría',revenue:'Ingresos netos del plato',food:'Food cost (%)',delta:'Variación del margen I de la categoría',preserve:'Raciones mínimas para mantener el margen I inicial del plato',nonpositive_baseline:'No aplicable: margen inicial no positivo.',nonpositive_margin:'Imposible: margen unitario del escenario no positivo.',outside_range:'Supera el límite de volumen admitido.',invalid:'Introduce importes no negativos y raciones enteras válidas.',reset:'Restablecer escenario',note:'SIMULACIÓN — no es una previsión. Margen I tras ingredientes, no beneficio neto. Sin cambios en los datos iniciales. No considera canibalización, capacidad, personal ni comisiones.',na:'No aplicable'},
 en:{title:'4 · Profit simulator',pending:'Complete the category analysis first.',intro:'Try a price, cost or volume change for one dish. All other dishes remain unchanged.',dish:'Dish',net:'Net selling price (€)',cost:'Ingredient cost (€)',sold:'Hypothetical portions',before:'Baseline',after:'Scenario',unit:'Unit contribution I',total:'Dish contribution I',category:'Category contribution I',revenue:'Dish net revenue',food:'Food cost (%)',delta:'Change in category contribution I',preserve:'Minimum portions to preserve baseline dish contribution I',nonpositive_baseline:'Not applicable: baseline contribution is not positive.',nonpositive_margin:'Impossible: scenario unit contribution is not positive.',outside_range:'Beyond supported volume limit.',invalid:'Enter valid nonnegative amounts and whole portions.',reset:'Reset scenario',note:'SIMULATION — not a forecast. Contribution I after ingredients only, not net profit. Baseline data unchanged. Excludes cannibalization, capacity, labor and commissions.',na:'Not applicable'}
};
const el=(tag,txt)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;return e};
export function createProfitPanel(host){
 let analysis=null,selected='',values={};
 return function render(next,lang){
  const t=T[lang]||T.it;
  if(next!==analysis){analysis=next;selected=next?.items[0]?.id||'';values={};}
  host.setAttribute('aria-label',t.title);host.replaceChildren(el('h2',t.title));
  if(!analysis){host.append(el('p',t.pending));return;}
  host.append(el('p',t.intro));
  const select=el('select');select.id='profitDish';for(const r of analysis.items){const o=el('option',r.name);o.value=r.id;select.append(o)}select.value=selected;
  const wrap=el('label',t.dish);wrap.append(select);host.append(wrap);
  const fields=el('div');fields.className='fields profit-fields';const controls={};
  const item=()=>analysis.items.find(r=>r.id===selected);
  function reset(){const r=item();values={net:String(r.net),cost:String(r.cost),sold:String(r.sold)};for(const k of Object.keys(controls))controls[k].value=values[k];}
  if(!Object.keys(values).length)reset();
  for(const k of ['net','cost','sold']){const label=el('label',t[k]),input=el('input');input.type='number';input.min='0';input.max='1000000000';input.step=k==='sold'?'1':'any';input.id='profit-'+k;input.value=values[k];controls[k]=input;input.oninput=()=>{values[k]=input.value;update()};label.append(input);fields.append(label)}
  host.append(fields);const resetButton=el('button',t.reset);resetButton.type='button';resetButton.onclick=()=>{reset();update()};host.append(resetButton);
  const output=el('div');output.id='profitOutput';output.setAttribute('aria-live','polite');output.setAttribute('aria-atomic','true');host.append(output);const note=el('p',t.note);note.className='muted';host.append(note);
  const currencyFormat=new Intl.NumberFormat(lang,{style:'currency',currency:'EUR'}),decimalFormat=new Intl.NumberFormat(lang,{maximumFractionDigits:2});
  const money=n=>currencyFormat.format(n),decimal=n=>decimalFormat.format(n);
  const percent=n=>n===null?t.na:decimal(n)+'%';
  function update(){
   output.replaceChildren();
   try{
    if(Object.keys(controls).some(k=>!controls[k].validity.valid||values[k]===''))throw Error();
    const r=simulate(analysis,selected,Object.fromEntries(Object.keys(controls).map(k=>[k,Number(values[k])])));
    const grid=el('div');grid.className='metrics profit-metrics';
    for(const [label,value] of [[t.delta,money(r.delta)],[t.preserve,r.preserveVolume===null?t[r.preserveReason]:decimal(r.preserveVolume)]]){
     const card=el('div');card.className='metric';card.append(el('span',label),el('strong',value));grid.append(card)
    }
    const table=el('table');const head=el('thead'),hr=el('tr');for(const v of ['',t.before,t.after]){const th=el('th',v);th.scope='col';hr.append(th)}head.append(hr);const body=el('tbody');
    for(const [label,b,a] of [[t.unit,money(r.before.unitMargin),money(r.after.unitMargin)],[t.total,money(r.before.contribution),money(r.after.contribution)],[t.category,money(r.categoryBefore),money(r.categoryAfter)],[t.revenue,money(r.before.revenue),money(r.after.revenue)],[t.food,percent(r.before.foodCostPct),percent(r.after.foodCostPct)]]){
     const tr=el('tr'),th=el('th',label);th.scope='row';tr.append(th,el('td',b),el('td',a));body.append(tr)
    }
    table.append(head,body);output.append(grid,table);
   }catch{output.append(el('p',t.invalid))}
  }
  select.onchange=()=>{selected=select.value;reset();update()};update();
 };
}
