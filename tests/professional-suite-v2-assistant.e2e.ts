import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
const root='http://127.0.0.1:4330/risto-lab/instructor/professional-suite-v2-uat/';
const ready=async(page:any)=>{await page.goto(root);await expect(page.locator('#storageStatus')).toHaveAttribute('data-state','persisted');await page.waitForFunction(()=>(window as any).RLAssistant)};
const ask=(page:any,q:string)=>page.evaluate((q:string)=>{const a=(window as any).RLAssistant.answer(q);return {kind:a.kind,title:a.title,text:a.text.join(' | '),list:a.list.join(' ; ')}},q);

test('assistant answers with the example restaurant numbers in IT, ES and EN',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));await ready(page);
 let a=await ask(page,'Quale piatto mi fa guadagnare di più?');expect(a.kind).toBe('best');expect(a.text).toContain('Carbonara');expect(a.text).toContain('1.728,00');
 a=await ask(page,'Quali piatti perdono soldi?');expect(a.kind).toBe('loss');expect(a.text).toContain('Lasagna al ragù');expect(a.text).toContain('1,50');
 a=await ask(page,'Qual è il mio food cost?');expect(a.text).toContain('40,99%');expect(a.text).toContain('35%');
 a=await ask(page,'A che prezzo devo vendere la carbonara per avere il 30% di food cost?');expect(a.kind).toBe('price');expect(a.text).toContain('11,34');expect(a.text).toContain('12,47');
 a=await ask(page,'Se la pasta secca aumenta del 10%, cosa succede?');expect(a.kind).toBe('impact');expect(a.text).toContain('4 piatti');expect(a.text).toContain('3.488,80');
 a=await ask(page,'se abbasso la gricia del 5%');expect(a.kind).toBe('impact');expect(a.text).toContain('10,45');
 a=await ask(page,'Cosa devo fare questa settimana?');expect(a.kind).toBe('plan');expect(a.text).toMatch(/^1\. Lasagna al ragù/);
 a=await ask(page,'matrice del menu');expect(a.text).toContain('Campioni: Carbonara, Cacio e pepe');
 await page.selectOption('#language','es');a=await ask(page,'¿Qué plato me hace ganar más?');expect(a.title).toBe('El plato que más te hace ganar');expect(a.text).toContain('Carbonara');
 await page.selectOption('#language','en');a=await ask(page,'What price should Carbonara be for a 30% food cost?');expect(a.text).toContain('€11.34');
 expect(errors).toEqual([]);
});

test('assistant never states that a dish is free of allergens',async({page})=>{
 await ready(page);
 for(const q of ['La carbonara è senza glutine?','Gli allergeni della carbonara sono verificati?','allergeni','¿La gricia es sin lactosa?','Is Carbonara gluten free?']){
  const a=await ask(page,q);expect(a.kind).toBe('allergen');expect(a.text).not.toMatch(/non contiene|no contiene|does not contain|is (gluten|lactose|allergen)[- ]free|(è|es) (senza|sin|priv[oa] di) (glutine|gluten|lattosio|lactosa)/i);expect(a.text).toMatch(/privo di allergeni|no tiene alérgenos|allergen-free/);expect(a.text).toMatch(/Allergeni|Alérgenos|Allergens/);
 }
});

test('assistant UI: suggestions, answer drawer, module links, no network, accessible at 1440 and 390',async({page})=>{
 const external:string[]=[];page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:4330/'))external.push(r.url())});
 await ready(page);
 await page.locator('#globalSearch').click();await expect(page.locator('#askPop')).toBeVisible();await expect(page.locator('#globalSearch')).toHaveAttribute('aria-controls','askPop');
 await page.addScriptTag({content:await readFile('node_modules/axe-core/axe.min.js','utf8')});
 expect(await page.evaluate(async()=>(await (window as any).axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map((x:any)=>x.id))).toEqual([]);
 await page.locator('#globalSearch').fill('carb');await expect(page.locator('#askPop')).toContainText('Apri Carbonara');
 await page.locator('#globalSearch').fill('A che prezzo devo vendere la carbonara per avere il 30% di food cost?');await page.keyboard.press('Enter');
 await expect(page.locator('#drawer')).toHaveAttribute('open','');await expect(page.locator('#drawerTitle')).toHaveText('Prezzo per Carbonara');await expect(page.locator('#drawer .ask-note')).toContainText('Nessun dato esce dal dispositivo');
 const v=await page.evaluate(async()=>(await (window as any).axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map((x:any)=>x.id));expect(v).toEqual([]);
 await page.locator('#drawer .ask-actions button').first().click();await expect(page.locator('#pageTitle')).toHaveText('Costi dei piatti');
 await expect(page.locator('#priceAdvisor')).toBeVisible();await page.locator('#advTarget').fill('30');await expect(page.locator('#advNet')).toHaveText('11,34 €');
 await page.locator('#advTarget').fill('0');await expect(page.locator('#advMsg')).toContainText('tra 1 e 99');
 await page.locator('#priceAdvisor .ask-chips button').first().click();await expect(page.locator('#drawerTitle')).toContainText('Carbonara');
 await page.keyboard.press('Escape');await page.locator('[data-module="0"]').click();await expect(page.locator('#askHome')).toContainText('Chiedi al tuo ristorante');
 await page.setViewportSize({width:390,height:844});await page.locator('#globalSearch').click();const box=await page.locator('#askPop').boundingBox();expect(box!.x).toBeGreaterThanOrEqual(0);expect(box!.x+box!.width).toBeLessThanOrEqual(390);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(0);
 expect(external).toEqual([]);
});

test('Suite layout: phone header slides away on scroll down and returns on scroll up; desktop sidebar background runs the full height',async({page})=>{
 await page.setViewportSize({width:390,height:844});await ready(page);
 const top=page.locator('.top');
 await page.evaluate(()=>scrollTo(0,1500));await page.waitForTimeout(400);
 expect(await top.evaluate((e:HTMLElement)=>e.getBoundingClientRect().bottom)).toBeLessThanOrEqual(1);
 await page.evaluate(()=>scrollTo(0,1400));await page.waitForTimeout(400);
 const back=await page.evaluate(()=>{const t=(document.querySelector('.top') as HTMLElement).getBoundingClientRect(),h=(document.querySelector('#hamb') as HTMLElement).getBoundingClientRect();return {top:t.top,hamb:h.top}});
 expect(back.top).toBeGreaterThanOrEqual(-1);expect(back.hamb).toBeGreaterThanOrEqual(0);
 await page.locator('#hamb').click();await expect(page.locator('#sidebar')).toBeVisible();
 await page.setViewportSize({width:1440,height:700});await page.evaluate(()=>scrollTo(0,0));await page.locator('[data-module="5"]').click();
 const bg=await page.evaluate(()=>{const l=document.querySelector('.layout') as HTMLElement;return {h:l.scrollHeight,vh:innerHeight,image:getComputedStyle(l).backgroundImage}});
 expect(bg.h).toBeGreaterThan(bg.vh);expect(bg.image).toContain('linear-gradient');
});
