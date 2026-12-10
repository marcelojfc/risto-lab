import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
const root='http://127.0.0.1:4330/risto-lab/instructor/professional-suite-v2-uat/';
function unzipStored(buf:Buffer){const out=new Map<string,string>();let p=0;while(p+30<=buf.length&&buf.readUInt32LE(p)===0x04034b50){expect(buf.readUInt16LE(p+8)).toBe(0);const size=buf.readUInt32LE(p+18),nl=buf.readUInt16LE(p+26),ex=buf.readUInt16LE(p+28);const name=buf.toString('utf8',p+30,p+30+nl),start=p+30+nl+ex;out.set(name,buf.toString('utf8',start,start+size));p=start+size}return out}
test('T09: independent economic reconciliation and actual downloaded XLSX provenance',async({page})=>{
 await page.goto(root);const status=page.locator('#storageStatus');const saved=async()=>await expect(status).toHaveAttribute('data-state','persisted');await saved();
 const nav=async(i:number)=>await page.locator('[data-module="'+i+'"]').click();
 const download=async(sel:string)=>{const wait=page.waitForEvent('download');await page.locator(sel).click();return unzipStored(await readFile(await (await wait).path()))};
 await nav(5);const v=await page.evaluate<{revenue:number;cost:number;margin:number;total:number;food:number;avg:number;priorities:any[]}>('calculate().result');
 // Independent arithmetic on fixed Bistro Ave scenario, no reuse of native cost or report formulas.
 expect(v.revenue).toBeCloseTo(8455,6);expect(v.cost).toBeCloseTo(3466,6);expect(v.margin).toBeCloseTo(4989,6);expect(v.total).toBe(670);expect(v.food).toBeCloseTo(3466/8455*100,6);expect(v.avg).toBeCloseTo(4989/670,6);expect(v.priorities[0].name).toBe('Lasagna al ragù');
 const x=await download('#report'),sheet=x.get('xl/worksheets/sheet4.xml')||'';expect(sheet).toContain('Bistro Ave');expect(sheet).toContain('Ultima revisione salvata');expect(sheet).toContain('Salvataggio locale confermato');expect(sheet).toContain('Non è un consuntivo storico');expect(sheet).toContain('UAT-ME-01');expect(sheet).toContain('Costo ingredienti calcolato dalla ricetta corrente');expect(x.get('xl/worksheets/sheet1.xml')).toContain('<v>8455</v>');
 const revision=await page.evaluate<number>('revision');expect(revision).toBeGreaterThan(0);
 // A report may be useful for recovery while saving is blocked, but must never represent it as a durable record.
 await page.evaluate("storageBlocked=true;statusStorage('storageError')");
 const draft=await download('#report');expect(draft.get('xl/worksheets/sheet4.xml')).toContain('salvataggio non confermato');await page.reload();await saved();
 await nav(2);const allergen=await download('#primary');expect(allergen.get('xl/worksheets/sheet3.xml')).toContain('Matrice allergeni · bozza interna');expect(allergen.get('xl/worksheets/sheet3.xml')).toContain('Nessuna certificazione');
 await nav(6);const sc=await download('#primary');expect(sc.get('xl/worksheets/sheet2.xml')).toContain('Scenari · ipotesi, non previsione');
 for(const [lang,word] of [['es','Última revisión guardada'],['en','Last saved revision']]){await page.locator('#language').selectOption(lang);await saved();const r=await download('#primary');expect(r.get('xl/worksheets/sheet2.xml')).toContain(word)}
});
test('T09: scenario zero activity, no positive contribution and missing values stay distinct',async({page})=>{
 await page.goto(root);const status=page.locator('#storageStatus');await expect(status).toHaveAttribute('data-state','persisted');await page.locator('[data-module="6"]').click();const sales=await page.evaluate<string>('JSON.stringify(statePayload().sales)');
 const edit=async(k:string,v:string)=>{const f=page.locator('#sc-0-'+k);await f.fill(v);await f.blur();await expect(status).toHaveAttribute('data-state','persisted')};
 for(const [k,v] of Object.entries({scSeats:'20',scDays:'25',scTurns:'1',scOcc:'0',scTicket:'20',scFood:'30',scOther:'10',scStaff:'3000',scFixed:'1000'}))await edit(k,v);
 await expect(page.locator('#sc-0-revenue')).toContainText('0,00');await expect(page.locator('#sc-0-operating')).toContainText('4.000,00');await expect(page.locator('#sc-0-margin')).toHaveText('—');await expect(page.locator('#sc-0-breakEven')).toHaveText('334');
 await edit('scOcc','80');await edit('scFood','60');await edit('scOther','40');await expect(page.locator('#sc-0-revenue')).toContainText('8.000,00');await expect(page.locator('#sc-0-breakEven')).toHaveText('—');await edit('scTicket','');await expect(page.locator('#sc-0-revenue')).toHaveText('—');expect(await page.evaluate('JSON.stringify(statePayload().sales)')).toBe(sales);
});