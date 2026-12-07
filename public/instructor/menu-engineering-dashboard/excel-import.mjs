import {blank,row,validate,simulated} from './model.mjs';
// Restricted XLSX template reader. No network, macros, formula evaluation or external relationships.
const LIMIT=5*1024*1024,XML_LIMIT=4*1024*1024;
const invalid=(reason='invalid_excel')=>{throw Error(reason)};
const decode=b=>new TextDecoder('utf-8',{fatal:true}).decode(b);
function zipIndex(bytes){
 if(!(bytes instanceof Uint8Array)||bytes.length<22||bytes.length>LIMIT)invalid();
 const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),u16=p=>v.getUint16(p,true),u32=p=>v.getUint32(p,true);
 let end=-1;for(let i=bytes.length-22;i>=Math.max(0,bytes.length-65557);i--)if(u32(i)===0x06054b50&&i+22+u16(i+20)===bytes.length){end=i;break}
 if(end<0||u16(end+4)||u16(end+6)||u16(end+8)!==u16(end+10))invalid();
 const count=u16(end+10),size=u32(end+12),offset=u32(end+16);if(!count||count>1000||offset+size!==end)invalid();
 const entries=new Map();let p=offset;
 for(let i=0;i<count;i++){if(p+46>end||u32(p)!==0x02014b50)invalid();const flags=u16(p+8),method=u16(p+10),compressed=u32(p+20),length=u32(p+24),n=u16(p+28),extra=u16(p+30),comment=u16(p+32),local=u32(p+42);if(p+46+n+extra+comment>end||!n||local+30>offset||flags&1||u16(p+34)!==0)invalid();const name=decode(bytes.subarray(p+46,p+46+n));if(entries.has(name)||name.includes('\\')||name.startsWith('/')||name.split('/').includes('..'))invalid();entries.set(name,{flags,method,compressed,length,local});p+=46+n+extra+comment}
 if(p!==end)invalid();
 let total=0;
 return async(name,optional=false)=>{
  const e=entries.get(name);if(!e){if(optional)return null;invalid()}
  if(e.length>XML_LIMIT||total+e.length>12*1024*1024||![0,8].includes(e.method)||u32(e.local)!==0x04034b50||u16(e.local+8)!==e.method)invalid();
  const n=u16(e.local+26),extra=u16(e.local+28),start=e.local+30+n+extra;if(start+e.compressed>offset||decode(bytes.subarray(e.local+30,e.local+30+n))!==name)invalid();
  const data=bytes.subarray(start,start+e.compressed);let out;
  if(e.method===0){out=data}else{if(typeof DecompressionStream!=='function')invalid('excel_browser');const reader=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();let len=0;const chunks=[];try{for(;;){const {done,value}=await reader.read();if(done)break;len+=value.length;if(len>e.length||len>XML_LIMIT){await reader.cancel();invalid()}chunks.push(value)}}finally{reader.releaseLock()}out=new Uint8Array(len);let off=0;for(const c of chunks){out.set(c,off);off+=c.length}}
  if(out.length!==e.length)invalid();total+=out.length;return decode(out)
 };
}
function xml(s){if(typeof s!=='string'||/<!DOCTYPE|<!ENTITY/i.test(s))invalid();const d=new DOMParser().parseFromString(s,'application/xml');if(d.getElementsByTagNameNS('*','parsererror').length)invalid();return d}
const tags=(x,n)=>Array.from(x.getElementsByTagNameNS('*',n)),one=(x,n)=>tags(x,n)[0],text=x=>x?.textContent??'';
const lang=['it','es','en'];
const H={
 it:{meta:['Campo','Valore'],keys:['Categoria','Dal','Al','Fonte vendite','Tutti i piatti presenti','Dati simulati'],head:['Piatto','Porzioni vendute','Prezzo netto IVA (€)','Costo ingredienti (€)','Fonte costo','ID ricetta (facoltativo)'],yes:'Sì',no:'No'},
 es:{meta:['Campo','Valor'],keys:['Categoría','Desde','Hasta','Fuente de ventas','Todos los platos presentes','Datos simulados'],head:['Plato','Raciones vendidas','Precio sin IVA (€)','Coste ingredientes (€)','Fuente del coste','ID receta (opcional)'],yes:'Sí',no:'No'},
 en:{meta:['Field','Value'],keys:['Category','From','To','Sales source','All dishes included','Simulated data'],head:['Dish','Portions sold','Net selling price (€)','Ingredient cost (€)','Cost source','Recipe ID (optional)'],yes:'Yes',no:'No'}
};
export function excelTemplate(session,language='it'){const h=H[language]||H.it;return {title:'RISTO-LAB · Menu Intelligence',notice:'Internal working template / Modello di lavoro interno. Values only; do not rename the sheets Dati / Piatti. One category per period. Dates YYYY-MM-DD.',sections:[{title:'Dati',rows:[h.meta,...h.keys.map((k,i)=>[k,[session.category,session.start,session.end,session.salesReference,session.complete?h.yes:h.no,simulated(session)?h.yes:h.no][i]])]},{title:'Piatti',rows:[h.head,...(session.rows.length?session.rows.map(r=>[r.name,r.sold??'',r.net??'',r.cost??'',r.reference,r.id]):[['','','','','','']])]}]}}
const same=(a,b)=>a.length===b.length&&a.every((x,i)=>String(x??'').trim()===b[i]);
function parseRows(doc,shared,maxRow,maxCol){
 const cells=new Map();for(const c of tags(doc,'c')){const addr=c.getAttribute('r')||'',m=/^([A-Z]+)([1-9][0-9]*)$/.exec(addr);if(!m)invalid();let col=0;for(const k of m[1])col=col*26+k.charCodeAt(0)-64;const r=Number(m[2]);if(!Number.isSafeInteger(r))invalid();const t=c.getAttribute('t')||'n',v=one(c,'v'),inline=one(c,'is'),formula=one(c,'f');if(!v&&!inline&&!formula)continue;if(r>maxRow||col>maxCol)invalid('excel_template');if(cells.has(addr))invalid();if(formula)invalid('excel_formula');let value;
 if(t==='s'){const raw=text(v);if(!/^\d+$/.test(raw)||Number(raw)>=shared.length)invalid();value=shared[Number(raw)]}
 else if(t==='inlineStr')value=tags(inline,'t').map(text).join('');
 else if(t==='n'){const raw=text(v);if(!raw.trim())continue;value=Number(raw);if(!Number.isFinite(value))invalid()}
 else if(t==='str')value=text(v);else invalid('excel_template');
 cells.set(addr,value)}
 return (r,c)=>cells.get(String.fromCharCode(64+c)+r)??'';
}
function asDate(v,date1904){if(typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v.trim()))return v.trim();if(typeof v==='number'&&Number.isInteger(v)&&v>=1&&v<=2958465&&!(v===60&&!date1904)){const epoch=Date.UTC(date1904?1904:1899,date1904?0:11,date1904?1:31),d=new Date(epoch+(v-(date1904?0:v>60?1:0))*86400000);if(Number.isFinite(d.getTime()))return d.toISOString().slice(0,10)}invalid('excel_template')}
const flag=(v,h)=>{if(typeof v!=='string')invalid('excel_template');const x=v.trim().toLowerCase();if(x===h.yes.toLowerCase()||x==='si')return true;if(x===h.no.toLowerCase())return false;invalid('excel_template')};
export function sessionFromTables(meta,dishes,date1904=false){
 const h=Object.values(H).find(x=>same([meta(1,1),meta(1,2)],x.meta)&&same(Array.from({length:6},(_,i)=>dishes(1,i+1)),x.head)&&same(Array.from({length:6},(_,i)=>meta(i+2,1)),x.keys));if(!h)invalid('excel_template');
 const value=i=>meta(i,2),s={...blank(),category:String(value(2)).trim(),start:asDate(value(3),date1904),end:asDate(value(4),date1904),salesReference:String(value(5)).trim(),complete:flag(value(6),h),simulation:flag(value(7),h),rows:[]};if(!s.category||!s.salesReference)invalid('excel_template');
 for(let i=2;i<=501;i++){const a=Array.from({length:6},(_,j)=>dishes(i,j+1));if(a.every(x=>x===''))continue;const [name,sold,net,cost,reference,id]=a;if(typeof name!=='string'||!name.trim()||![sold,net,cost].every(v=>typeof v==='number'&&Number.isFinite(v)&&v>=0)||!Number.isSafeInteger(sold)||typeof reference!=='string'||typeof id!=='string')invalid('excel_row_'+i);s.rows.push({...row(id.trim()||'EXCEL-'+String(i-1).padStart(3,'0')),name:name.trim(),sold,net,cost,reference:reference.trim(),simulation:s.simulation,statuses:s.simulation?['simulated']:[]})}
 if(!s.rows.length)invalid('excel_template');return validate(s)
}
export async function importExcel(file){
 if(!file||file.size>LIMIT||!String(file.name).toLowerCase().endsWith('.xlsx'))invalid();
 const read=zipIndex(new Uint8Array(await file.arrayBuffer())),book=xml(await read('xl/workbook.xml')),rels=xml(await read('xl/_rels/workbook.xml.rels'));
 const sheets=tags(book,'sheet'),ids=new Map(tags(rels,'Relationship').map(r=>[r.getAttribute('Id'),r]));
 function path(name){const matches=sheets.filter(s=>s.getAttribute('name')===name||/^\d+ /.test(s.getAttribute('name')||'')&&s.getAttribute('name').replace(/^\d+ /,'')===name);if(matches.length!==1)invalid('excel_template');const id=matches[0].getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id')||matches[0].getAttribute('r:id'),rel=ids.get(id),target=rel?.getAttribute('Target')||'';if(!rel||rel.getAttribute('TargetMode')==='External'||!rel.getAttribute('Type')?.endsWith('/worksheet')||!/^\/?(?:xl\/)?worksheets\/sheet\d+\.xml$/.test(target))invalid();return target.startsWith('/')?target.slice(1):target.startsWith('xl/')?target:'xl/'+target}
 const sharedXml=await read('xl/sharedStrings.xml',true),shared=sharedXml?tags(xml(sharedXml),'si').map(x=>tags(x,'t').map(text).join('')):[];if(shared.length>10000)invalid();
 const meta=parseRows(xml(await read(path('Dati'))),shared,7,2),dishes=parseRows(xml(await read(path('Piatti'))),shared,501,6);
 const date1904=['1','true'].includes(one(book,'workbookPr')?.getAttribute('date1904'));return sessionFromTables(meta,dishes,date1904)
}
