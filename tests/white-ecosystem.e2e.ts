import {test,expect} from '@playwright/test';
const root=process.env.LIVE_URL||'http://127.0.0.1:4330/risto-lab';
const paths=['/','/formazione/','/programmi/','/gratuita/','/risorse/','/premium/','/aziende/','/contatti/','/instructor/','/instructor/biblioteca/','/instructor/programmi/il-servizio-in-sala/','/instructor/unita/06-la-mise-en-place/','/instructor/aula/'];
test('all public and instructor entrypoints render on a white page',async({page})=>{
 for(const path of paths){await page.goto(root+path);const color=await page.evaluate(()=>getComputedStyle(document.body).backgroundColor);expect(color,path).toBe('rgb(255, 255, 255)');}
});
test('public mobile menu exposes actual route links',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto(root+'/');
 const menu=page.locator('.rl-mobile-menu');
 await expect(menu).toBeVisible();
 await menu.locator('summary').click();
 await expect(menu.getByRole('link',{name:'Programmi'})).toBeVisible();
 await menu.getByRole('link',{name:'Programmi'}).click();
 await expect(page).toHaveURL(/\/programmi\/$/);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
test('program listing distinguishes partial units from classroom ready',async({page})=>{
 await page.goto(root+'/programmi/');
 await expect(page.locator('.rl-unit-link')).toHaveCount(26);
 await expect(page.locator('.rl-unit-link').filter({hasText:'La mise en place'})).toContainText('Parziale');
});

test('200 percent typography preserves horizontal reflow on instructor workflows',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 for(const path of ['/instructor/','/instructor/sessioni/nuova/?unit=unit-06','/instructor/unita/24-simulazioni-operative/']){
  await page.goto(root+path);
  await page.evaluate(()=>document.documentElement.style.fontSize='200%');
  const geometry=await page.evaluate(()=>{
   const vw=innerWidth;
   const htmlWidth=document.documentElement.scrollWidth;
   const offenders=Array.from(document.querySelectorAll('*')).filter(el=>{
    const x=el.getBoundingClientRect();
    return x.width>0&&(x.right>vw+1||x.left< -1);
   }).slice(0,12).map(el=>({tag:el.tagName,cls:String(el.className).slice(0,80),right:Math.round(el.getBoundingClientRect().right)}));
   const sectors=['.sidebar','.hubbody','.hubcontent','.hubmain','#teaching-form','.workflow-columns','.builder-guide','.teaching-toolbar','.session-timing','#session-resources','.metadata-fields'];
   const regions=sectors.map(sel=>{const el=document.querySelector(sel);if(!el)return null;const b=el.getBoundingClientRect();return {sel,left:Math.round(b.left),right:Math.round(b.right),width:Math.round(b.width),scroll:el.scrollWidth,client:el.clientWidth};}).filter(Boolean);
   const outer=Array.from(document.querySelectorAll('*')).filter(el=>{const b=el.getBoundingClientRect();if(!(b.width>0&&b.right>vw+1))return false;for(let parent=el.parentElement;parent;parent=parent.parentElement){const sx=getComputedStyle(parent).overflowX;if(['auto','scroll'].includes(sx)&&parent.scrollWidth>parent.clientWidth)return false;}return true;}).slice(0,20).map(el=>({tag:el.tagName,cls:typeof el.className==='string'?el.className.slice(0,70):'',right:Math.round(el.getBoundingClientRect().right)}));
   return {viewport:vw,width:htmlWidth,offenders,regions,outer};
  });
  expect(geometry.width<=geometry.viewport,JSON.stringify({path,geometry})).toBeTruthy();
 }
});

test('Risto-Lab identity, section hierarchy and resources menu are functional',async({page})=>{
 await page.setViewportSize({width:1440,height:900});
 await page.goto(root+'/');
 await expect(page.locator('header .risto-brand-symbol')).toBeVisible();
 const logoLoads=await page.locator('header .risto-brand-symbol').evaluate(img=>img instanceof HTMLImageElement&&img.complete&&img.naturalWidth>0);
 expect(logoLoads).toBeTruthy();
 await expect(page.locator('#in-evidenza .rl-course-card')).toHaveCount(3);
 const bands=await page.locator('.rl-band--sage, .rl-band--blue, .rl-band--clay').evaluateAll(els=>els.map(el=>getComputedStyle(el).backgroundImage));
 expect(new Set(bands).size).toBeGreaterThanOrEqual(3);
 expect(bands.every(x=>x.includes('linear-gradient'))).toBeTruthy();
 const titles=await page.locator('h1,h2,h3').evaluateAll(els=>els.map(el=>(el.textContent||'').trim()));
 expect(titles.filter(s=>s.endsWith('.'))).toEqual([]);
 await page.getByRole('link',{name:'Risorse',exact:true}).click();
 await expect(page).toHaveURL(/\/risorse\/$/);
 await expect(page.locator('#libere .rl-course-card')).toHaveCount(3);
 await expect(page.locator('.rl-resource-panel')).toHaveCount(2);
});


test('Professional Suite navigation works in desktop, tablet and mobile layouts',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 const suite=root+'/instructor/professional-suite/';
 for(const width of [390,768,1440]){
  await page.setViewportSize({width,height:900});
  await page.goto(root+'/');
  const menu=page.locator('.rl-mobile-menu');
  if(await menu.isVisible()) await menu.locator('summary').click();
  await page.getByRole('link',{name:'Strumenti',exact:true}).click();
  await expect(page).toHaveURL(suite);
  await expect(page.getByRole('heading',{name:'Professional Suite',exact:true})).toBeVisible();
  await expect(page.locator('.suite-card a')).toHaveCount(7);
  await expect(page.getByRole('heading',{name:'Carta del menu',exact:true})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
  if(width<=800){const nav=page.locator('.suite-primary-nav');expect(await nav.evaluate(el=>getComputedStyle(el).display)).toBe('grid');}
  for(const [label,route] of [['Ricettario','/instructor/recipe-manager/'],['Prodotti e fornitori','/instructor/supplier-manager/'],['Allergeni','/instructor/menu-engineering/matrice-allergeni/'],['Costi dei piatti','/instructor/food-cost-calculator/']]){
   await page.locator('.suite-card').getByRole('link',{name:new RegExp('Apri '+label)}).click();
   await expect(page).toHaveURL(root+route);
   await expect(page.getByRole('heading',{level:1})).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),label+' at '+width).toBeTruthy();
   await page.getByRole('link',{name:/Professional Suite/}).first().click();
   await expect(page).toHaveURL(suite);
  }
  await page.getByRole('link',{name:"Torna all'Instructor Hub"}).click();
  await expect(page).toHaveURL(root+'/instructor/');
  await page.getByRole('link',{name:/Esplora gli strumenti/}).click();
  await expect(page).toHaveURL(suite);
 }
 expect(errors).toEqual([]);
});
