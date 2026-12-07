import {test,expect} from '@playwright/test';
const root='http://127.0.0.1:4330/risto-lab/instructor/professional-suite-v2-uat/';
test('C6.2 clean restaurant: complete operational cycle using visible controls',async({page},info)=>{
 test.setTimeout(120000);const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());await page.setViewportSize({width:1440,height:900});await page.goto(root);
 const saved=async()=>await expect(page.locator('#storageStatus')).toHaveAttribute('data-state','persisted');
 const nav=async(i:number)=>await page.locator('[data-module="'+i+'"]').click();
 const edit=async(sel:string,v:string)=>{await page.locator(sel).fill(v);await page.locator(sel).blur();await saved()};
 await saved();const demo=await page.locator('#venue').inputValue();
 await page.locator('#newVenue').click();await page.locator('#newVenueName').fill('Trattoria Collaudo C62');await page.locator('#venueForm button[type=submit]').click();await expect(page.locator('#drawer')).not.toBeVisible();await saved();const venue=await page.locator('#venue').inputValue();expect(venue).not.toBe(demo);
 await expect(page.locator('#homeFood')).toHaveText('—');expect(await page.evaluate('s.rows.length+catalog.products.length+catalog.recipes.length+catalog.suppliers.length')).toBe(0);
 await nav(8);const vat=page.getByLabel('IVA (%)',{exact:true});await vat.fill('10');await vat.blur();await saved();
 await nav(3);await page.getByRole('button',{name:'Nuovo fornitore',exact:true}).click();await edit('#supplierName','Fornitore TEST C62');
 const addProduct=async(name:string,pack:string,price:string)=>{
   await page.locator('#primary').click();await edit('#productName',name);
   await page.locator('#moduleBody .field-grid select').first().selectOption({label:'Fornitore TEST C62'});await saved();
   await edit('#packSize',pack);await edit('#packPrice',price);
 };
 await addProduct('Pasta TEST','5','20');await addProduct('Salsa TEST','2','12');
 await nav(5);await edit('#start','2026-11-01');await edit('#end','2026-11-30');await edit('#category','Primi piatti');await edit('#source','Registro fittizio C62');
 await nav(1);await page.locator('#primary').click();await edit('#recipeDishName','Pasta al pomodoro TEST');await edit('#recipeServings','5');
 const addIngredient=async(name:string,product:string,qty:string)=>{
   await page.getByRole('button',{name:'Aggiungi ingrediente',exact:true}).click();
   let row=page.locator('.ingredient-table tbody tr').last();
   await row.locator('td').nth(0).locator('input').fill(name);await row.locator('td').nth(0).locator('input').blur();await saved();
   await row.locator('td').nth(1).locator('select').selectOption({label:product+' · kg'});await saved();
   await row.locator('td').nth(2).locator('input').fill(qty);await row.locator('td').nth(2).locator('input').blur();await saved();
 };
 await addIngredient('Pasta','Pasta TEST','0.5');await addIngredient('Salsa','Salsa TEST','0.5');
 await expect(page.locator('#recipeCost')).toContainText('1,00');await nav(4);await edit('#dishNet','8');await expect(page.locator('#dishMargin')).toContainText('7,00');
 await nav(5);await edit('#salesRows tr:first-child [data-field=sold]','100');await page.locator('#complete').check();await saved();
 await expect(page.locator('#salesValue')).toContainText('800,00');await expect(page.locator('#marginValue')).toContainText('700,00');
 await nav(0);await expect(page.locator('#homeFood')).toHaveText('12,5%');
 await nav(3);await page.getByRole('button',{name:/Pasta TEST/}).first().click();await edit('#packPrice','30');
 await nav(4);await expect(page.locator('#dishCost')).toContainText('1,20');await expect(page.locator('#dishMargin')).toContainText('6,80');
 await nav(5);await expect(page.locator('#marginValue')).toContainText('680,00');await nav(0);await expect(page.locator('#homeFood')).toHaveText('15%');
 await nav(2);await expect(page.locator('.a-table .a-state-0')).toHaveCount(14);await page.locator('.a-table .a-dish').click();await expect(page.locator('#aReviewer')).toHaveCount(0);
 await nav(7);await expect(page.locator('#menuPreview .menu-dish')).toHaveCount(1);await expect(page.locator('#menuPreview')).toContainText('8,80');await edit('#menuDescription','Descrizione esclusivamente fittizia');await edit('#menuStory','Nota interna TEST');await expect(page.locator('#menuPreview')).not.toContainText('Nota interna TEST');
 await nav(6);await expect(page.locator('#sc-0-revenue')).toHaveText('—');
 for(const [k,v] of Object.entries({scSeats:'20',scDays:'25',scTurns:'1',scOcc:'80',scTicket:'20',scFood:'30',scOther:'10',scStaff:'3000',scFixed:'1000'}))await edit('#sc-0-'+k,v);
 await expect(page.locator('#sc-0-revenue')).toContainText('8.000,00');await expect(page.locator('#sc-0-operating')).toContainText('800,00');await expect(page.locator('#sc-0-breakEven')).toHaveText('334');
 await nav(5);await expect(page.locator('#salesValue')).toContainText('800,00');const download=page.waitForEvent('download');await page.locator('#report').click();expect((await download).suggestedFilename()).toBe('risto-lab-report.xlsx');
 await nav(0);await info.attach('new-restaurant-home',{body:await page.screenshot(),contentType:'image/png'});
 await page.reload();await saved();await expect(page.locator('#venue')).toHaveValue(venue);await expect(page.locator('#homeFood')).toHaveText('15%');
 await page.locator('#venue').selectOption(demo);await expect(page.locator('#homeFood')).toHaveText('40,99%');await saved();
 await page.locator('#venue').selectOption(venue);await expect(page.locator('#homeFood')).toHaveText('15%');await saved();await nav(7);await expect(page.locator('#menuPreview')).toContainText('Descrizione esclusivamente fittizia');
 expect(errors).toEqual([]);
});

test('C6.3 estimated cost basis and failed archive validation never report saved',async({page})=>{
 await page.goto(root);const status=page.locator('#storageStatus');await expect(status).toHaveAttribute('data-state','persisted');
 await expect(page.locator('#homeCostBasis')).toContainText('Non è un consuntivo storico');await page.locator('[data-module="5"]').click();await expect(page.locator('#salesCostBasis')).toContainText('costi ingredienti attuali');
 await page.locator('[data-module="3"]').click();const before=await page.evaluate('catalog.products[0].supplierId');const revisionBefore=await page.evaluate<number>('revision');expect(Number.isSafeInteger(revisionBefore)).toBe(true);
 // Fault injection: a dangling supplier reference cannot pass the archive schema. Use the actual field commit to trigger autosave.
 await page.evaluate("catalog.products[0].supplierId='missing-supplier-test'");
 await page.locator('#packPrice').fill('21');await page.locator('#packPrice').blur();await expect(status).toHaveAttribute('data-state','storageError');
 expect(await page.evaluate('archiveInvalid')).toBe(true);expect(await page.evaluate('revision')).toBe(revisionBefore);
 await page.evaluate("statusStorage('persisted')");await expect(status).toHaveAttribute('data-state','storageError');
 await page.evaluate(v=>{(window as any).__restoreSupplier=v},before);
 await page.evaluate("catalog.products[0].supplierId=window.__restoreSupplier");
 await page.locator('#packPrice').fill('22');await page.locator('#packPrice').blur();await expect(status).toHaveAttribute('data-state','persisted');expect(await page.evaluate('archiveInvalid')).toBe(false);expect(await page.evaluate<number>('revision')).toBeGreaterThan(revisionBefore);
 await page.reload();await expect(status).toHaveAttribute('data-state','persisted');expect(await page.evaluate('catalog.products[0].price')).toBe(22);
 await page.locator('#language').selectOption('es');await expect(status).toHaveAttribute('data-state','persisted');await expect(page.locator('#homeCostBasis')).toContainText('No es un cierre histórico');
 await page.locator('#language').selectOption('en');await expect(status).toHaveAttribute('data-state','persisted');await expect(page.locator('#homeCostBasis')).toContainText('Not a historical actual-cost statement');
});
