import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
const root='http://127.0.0.1:4330/risto-lab/instructor/professional-suite-v2-uat/';
test('C6.5 archive rejects corrupted copies and refuses switch or false restore success on failure',async({page})=>{
 await page.goto(root);const status=page.locator('#storageStatus');await expect(status).toHaveAttribute('data-state','persisted');page.on('dialog',d=>d.accept());
 const saved=await page.evaluate<string>('JSON.stringify(statePayload())');const venue=await page.locator('#venue').inputValue();
 await page.locator('[data-module="8"]').click();
 const broken=JSON.parse(saved);broken.products[0].supplierId='not-in-archive';
 await page.locator('#restoreFile').setInputFiles({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(broken))});
 await expect(page.locator('#toast')).toContainText('Copia non valida');expect(await page.evaluate('JSON.stringify(statePayload())')).toBe(saved);
 // Fault injection simulates a failed durable write; no actual workspace file is damaged.
 await page.evaluate("writeDb=()=>Promise.reject(Error('storageError'))");
 await page.locator('#restoreFile').setInputFiles({name:'valid.json',mimeType:'application/json',buffer:Buffer.from(saved)});
 await expect(status).toHaveAttribute('data-state','storageError');await expect(page.locator('#toast')).toContainText('Non salvato');expect(await page.evaluate('JSON.stringify(statePayload())')).toBe(saved);
 await page.locator('#newVenue').click();await page.locator('#newVenueName').fill('Should not be created');await page.locator('#venueForm button[type=submit]').click();await expect(page.locator('.venue-error')).not.toBeEmpty();expect(await page.locator('#venue').inputValue()).toBe(venue);
 await page.locator('#close').click();await page.reload();await expect(status).toHaveAttribute('data-state','persisted');expect(await page.evaluate('JSON.stringify(statePayload())')).toBe(saved);
});
test('C6.5 new Suite automated accessibility inventory',async({page},info)=>{
 test.setTimeout(120000);await page.setViewportSize({width:1440,height:900});await page.goto(root);await expect(page.locator('#storageStatus')).toHaveAttribute('data-state','persisted');
 await page.addScriptTag({content:await readFile('node_modules/axe-core/axe.min.js','utf8')});
 const findings=[];for(const width of [1440,390]){await page.setViewportSize({width,height:900});for(const id of [0,1,2,3,4,5,6,7,8]){
 if(width===390)await page.locator('#hamb').click();await page.locator('[data-module="'+id+'"]').click();
 const result=await page.evaluate(async()=>{const r=await (window as any).axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});return r.violations.map((v:any)=>({id:v.id,impact:v.impact,nodes:v.nodes.map((n:any)=>({target:n.target,summary:n.failureSummary}))}))});findings.push({width,module:id,violations:result});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 }}
 await info.attach('suite-v2-axe-inventory',{body:JSON.stringify(findings,null,2),contentType:'application/json'});console.log('SUITE_V2_AXE '+JSON.stringify(findings.map(f=>({...f,violations:f.violations.map((v:any)=>({id:v.id,impact:v.impact,targets:v.nodes.map((n:any)=>n.target)}))}))));
 // Gate the selected automated rules on all 18 screen/viewport combinations; not a WCAG certification.
 expect(findings).toHaveLength(18);expect(findings.flatMap(x=>x.violations)).toEqual([]);
});
