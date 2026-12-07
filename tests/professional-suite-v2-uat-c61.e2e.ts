import {test,expect} from '@playwright/test';
const root='http://127.0.0.1:4330/risto-lab/instructor/professional-suite-v2-uat/';
test('C6.1 multiple restaurants: new empty archive, independent data, persisted selection and demo',async({page})=>{
 test.setTimeout(60000);const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());await page.goto(root);
 const saved=async()=>await expect(page.locator('#storageStatus')).toHaveAttribute('data-state','persisted');
 const nav=async(i:number)=>await page.locator('[data-module="'+i+'"]').click();
 const create=async(name:string)=>{await page.locator('#newVenue').click();await page.locator('#newVenueName').fill(name);await page.locator('#venueForm button[type=submit]').click();await expect(page.locator('#drawer')).not.toBeVisible();await saved();return await page.locator('#venue').inputValue()};
 await saved();const demo=await page.locator('#venue').inputValue();expect(await page.evaluate('s.rows.length')).toBe(8);const a=await create('Trattoria Aurora');expect(a).not.toBe(demo);
 expect(await page.evaluate('({d:s.rows.length,r:catalog.recipes.length,p:catalog.products.length,f:catalog.suppliers.length,e:c5.evidence.length,m:c5.menu.entries.length,sc:c5.scenarios.every(x=>Object.values(x).every(v=>v===null)),example})')).toEqual({d:0,r:0,p:0,f:0,e:0,m:0,sc:true,example:false});
 await expect(page.locator('#nextTitle')).toContainText('archivio è vuoto');await nav(1);await page.locator('#primary').click();await page.locator('#recipeDishName').fill('Pasta Aurora');await page.locator('#recipeDishName').blur();await saved();expect(await page.evaluate('s.rows[0].name')).toBe('Pasta Aurora');
 const b=await create('Osteria Luna');expect(b).not.toBe(a);expect(await page.evaluate('s.rows.length')).toBe(0);
 await page.locator('#venue').selectOption(a);await expect(page.locator('#venue')).toHaveValue(a);await saved();expect(await page.evaluate('s.rows[0].name')).toBe('Pasta Aurora');await page.reload();await saved();await expect(page.locator('#venue')).toHaveValue(a);expect(await page.evaluate('catalog.venue.name')).toBe('Trattoria Aurora');
 await page.locator('#venue').selectOption(demo);await saved();await expect(page.locator('#venue')).toHaveValue(demo);expect(await page.evaluate('s.rows.length')).toBe(8);
 await page.locator('#venue').selectOption(b);await saved();await expect(page.locator('#venue')).toHaveValue(b);expect(await page.evaluate('s.rows.length')).toBe(0);
 await page.locator('#newVenue').click();await page.locator('#newVenueName').fill('Trattoria Aurora');await page.locator('#venueForm button[type=submit]').click();await expect(page.locator('.venue-error')).toContainText('già registrata');await page.locator('#close').click();
 await page.locator('#language').selectOption('es');await saved();await expect(page.locator('#newVenue')).toHaveText('Nueva actividad');await page.locator('#language').selectOption('en');await saved();await expect(page.locator('#newVenue')).toHaveText('New restaurant');
 expect(errors).toEqual([]);
});

test('C6.1 legacy single workspace migration preserves existing records and mobile header',async({page})=>{
 await page.goto(root);await expect(page.locator('#storageStatus')).toHaveAttribute('data-state','persisted');
 await page.evaluate("new Promise((resolve,reject)=>{const tx=db.transaction('workspace','readwrite');tx.objectStore('workspace').delete(VENUE_INDEX);tx.oncomplete=resolve;tx.onabort=reject;})");await page.reload();await expect(page.locator('#storageStatus')).toHaveAttribute('data-state','persisted');
 await page.locator('#newVenue').click();await page.locator('#newVenueName').fill('Nuovo locale');await page.locator('#venueForm button[type=submit]').click();await expect(page.locator('#drawer')).not.toBeVisible();await expect(page.locator('#venue option[value=current]')).toHaveCount(1);await page.locator('#venue').selectOption('current');await expect(page.locator('#venue')).toHaveValue('current');expect(await page.evaluate('s.rows.length')).toBe(8);
 for(const width of [360,390,768,1024,1440]){await page.setViewportSize({width,height:844});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await expect(page.locator('#newVenue')).toBeVisible()}
});
