import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
const root='http://127.0.0.1:4330/risto-lab/instructor/professional-suite-v2-uat/';
const file=(x:any)=>({name:'copy.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(x))});
async function saved(p:any){await expect(p.locator('#storageStatus')).toHaveAttribute('data-state','persisted')}
async function nav(p:any,i:number){await p.locator('[data-module="'+i+'"]').click()}
async function create(p:any,name:string){await p.locator('#newVenue').click();await p.locator('#newVenueName').fill(name);await p.locator('#venueForm button[type=submit]').click();await expect(p.locator('#drawer')).not.toBeVisible();await saved(p);return p.locator('#venue').inputValue()}
async function download(p:any,sel:string){const w=p.waitForEvent('download');await p.locator(sel).click();return await readFile(await (await w).path())}
test('T10: valuations freeze costs across repricing, persist after reload, reject duplicate, isolate activities',async({page})=>{
 page.on('dialog',d=>d.accept());await page.goto(root);await saved(page);await nav(page,5);await page.locator('#historyOpen').click();await page.locator('#historyCapture').click();await expect(page.locator('#historyRecords')).toContainText('4.989,00');await saved(page);
 const first=await page.evaluate('JSON.stringify(valuations[0])');await page.locator('#historyCapture').click();await expect(page.locator('#toast')).toContainText('identica');await page.locator('#close').click();
 await nav(page,3);await page.locator('#packPrice').fill('6');await page.locator('#packPrice').blur();await saved(page);await nav(page,5);await page.locator('#historyOpen').click();await page.locator('#historyCapture').click();await expect(page.locator('#historyRecords article')).toHaveCount(2);expect(await page.evaluate('JSON.stringify(valuations[0])')).toBe(first);expect(await page.evaluate('historyTotals(valuations[1]).margin')).toBeCloseTo(4875);await page.locator('#close').click();
 await page.reload();await saved(page);await nav(page,5);await page.locator('#historyOpen').click();await expect(page.locator('#historyRecords article')).toHaveCount(2);const d=page.waitForEvent('download');await page.getByRole('button',{name:'Scarica storico Excel'}).click();expect((await d).suggestedFilename()).toBe('risto-lab-storico-valutazioni.xlsx');await page.locator('#close').click();
 const demo=await page.locator('#venue').inputValue();await create(page,'T10 Empty');expect(await page.evaluate('valuations.length')).toBe(0);await page.locator('#venue').selectOption(demo);await saved(page);expect(await page.evaluate('JSON.stringify(valuations[0])')).toBe(first);
});
test('T10: recover identified non-demo backup in fresh browser without overwrite',async({page,browser})=>{
 page.on('dialog',d=>d.accept());await page.goto(root);await saved(page);const source=await create(page,'T10 Aurora');await nav(page,1);await page.locator('#primary').click();await page.locator('#recipeDishName').fill('Piatto recuperato');await page.locator('#recipeDishName').blur();await saved(page);
 await nav(page,7);await page.locator('#menuTitle').fill('Carta T10');await page.locator('#menuTitle').blur();await saved(page);await nav(page,8);
 const buf=await download(page,'#moduleBody button:has-text("Scarica una copia dei tuoi dati")');const copy=JSON.parse(buf.toString('utf8'));expect(copy.copyIdentity.key).toBe(source);
 const ctx=await browser.newContext();try{const p=await ctx.newPage();p.on('dialog',d=>d.type()==='prompt'?d.accept('T10 Aurora'):d.accept());await p.goto(root);await saved(p);const demo=await p.locator('#venue').inputValue();const baseline=await p.evaluate('JSON.stringify(statePayload())');await nav(p,8);await p.locator('#portableFile').setInputFiles(file(copy));await expect(p.locator('#toast')).toContainText('Attività recuperata');await saved(p);const recovered=await p.locator('#venue').inputValue();expect(recovered).not.toBe(source);expect(recovered).not.toBe(demo);expect(await p.evaluate('catalog.recipes[0].dishName')).toBe('Piatto recuperato');expect(await p.evaluate('c5.menu.title')).toBe('Carta T10');await p.reload();await saved(p);expect(await p.locator('#venue').inputValue()).toBe(recovered);
 await nav(p,8);await p.locator('#portableFile').setInputFiles(file(copy));await expect(p.locator('#toast')).toContainText(/esiste|già/i);expect(await p.locator('#venue').inputValue()).toBe(recovered);
 await p.locator('#venue').selectOption(demo);await saved(p);expect(await p.evaluate('JSON.stringify(statePayload())')).toBe(baseline);
 }finally{await ctx.close()}
});
test('T10: malformed valuation cannot enter a restored archive',async({page})=>{
 await page.goto(root);await saved(page);const original=await page.evaluate('JSON.stringify(statePayload())');const copy=JSON.parse(original);copy.valuations=[{id:'bad',at:'invalid'}];await nav(page,8);await page.locator('#restoreFile').setInputFiles(file(copy));await expect(page.locator('#toast')).toBeVisible();await saved(page);expect(await page.evaluate('JSON.stringify(statePayload())')).toBe(original);
});