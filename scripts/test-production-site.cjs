const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const {mkdirSync,writeFileSync} = require('node:fs');
const base = process.env.SITE_TEST_URL || 'http://localhost:3101';
const password = process.env.SITE_TEST_PASSWORD;
const results=[];
(async()=>{
 const browser=await chromium.launch({headless:true,channel:'chrome'});
 const context=await browser.newContext({viewport:{width:390,height:844}});
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const check=(name)=>{results.push(name);console.log('PASS',name)};
 try {
  if(process.env.SITE_TEST_ACCESS_URL){
   const access=new URL(process.env.SITE_TEST_ACCESS_URL);
   assert.equal(access.origin,new URL(base).origin);
   await page.goto(access.href,{waitUntil:'domcontentloaded',timeout:60000}).catch(()=>{throw Error('Unable to authenticate staged deployment')});
  }
  for(const design of ['gold','pale']){
   await page.goto(`${base}/?design=${design}`,{waitUntil:'domcontentloaded',timeout:60000});await page.waitForSelector(`[data-site-design=${design}]`);
   if(design==='gold'){assert.equal(await page.locator('html').getAttribute('lang'),'en');check('English is the default');}
   for(const [language,heading] of [['de','Interessen & Leidenschaften'],['en','Interests & Passions'],['fr','Centres d’intérêt & passions'],['it','Interessi & passioni'],['sr','Interesovanja i strasti']]){
    await page.locator('[data-language-switcher] button').filter({hasText:language.toUpperCase()}).click();
    await page.getByRole('heading',{name:heading,exact:true}).waitFor();
    assert.equal(await page.locator('html').getAttribute('lang'),language==='sr'?'sr-Latn':language);
    assert.equal(await page.evaluate(()=>localStorage.getItem('marko-site-language')),language);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    check(`${design}: ${language}, translated content, persistence, mobile width`);
   }
   assert.equal(await page.locator('a[href="/fsd"]').count(),0);check(`${design}: unfinished simulator is not advertised`);
  }
  await page.goto(`${base}/cybercab-autoshow-zurich?design=pale`,{waitUntil:'domcontentloaded'});
  await page.getByRole('link',{name:'Nazad na početnu',exact:true}).waitFor();check('Language persists on another page');
  await page.reload({waitUntil:'domcontentloaded'});await page.getByRole('link',{name:'Nazad na početnu',exact:true}).waitFor();check('Language persists on reload');
  await page.goto(`${base}/ailime?lang=en`,{waitUntil:'domcontentloaded'});await page.getByRole('heading',{name:'Site controls'}).waitFor();
  if(password){
   const request=context.request;
   const post=(data,origin=base)=>request.post(`${base}/api/ailime`,{data,headers:{Origin:origin}});
   assert.equal((await request.get(`${base}/api/ailime`)).status(),401);
   assert.equal((await post({action:'simulator',simulatorId:'fsd-cyber-sim-worldwide-real-3d'})).status(),401);check('Unauthenticated settings are protected');
   assert.equal((await post({action:'login',password},'https://example.invalid')).status(),403);check('Cross-origin updates are rejected');
   await page.getByLabel('Password',{exact:true}).fill(password);await page.getByRole('button',{name:'Sign in',exact:true}).click();await page.getByLabel('Simulator loaded at /fsd',{exact:true}).waitFor();
   const original=await (await request.get(`${base}/api/ailime`)).json();
   assert.equal(original.authenticated,true);assert.equal(await page.locator('#fsd-simulator option').count(),18);check('Existing sign-in and all 18 variants');
   try {
    for(const invalid of ['https://example.invalid','fsd-cyber-sim-worldwide',{},null])assert.equal((await post({action:'simulator',simulatorId:invalid})).status(),400);
    check('Unknown URLs, original versions and malformed IDs are rejected');
    const chosen='fsd-cyber-sim-adliswil-real-3d';
    await page.locator('#fsd-simulator').selectOption(chosen);await page.getByRole('button',{name:'Save simulator',exact:true}).click();await page.getByRole('status').filter({hasText:'Simulator saved.'}).waitFor();
    const saved=await (await request.get(`${base}/api/ailime`)).json();assert.equal(saved.simulatorId,chosen);assert.equal(saved.enabled,original.enabled);check('Saving simulator preserves the existing counter setting');
    await page.route('https://fsd-cyber-sim-*.vercel.app/**',route=>route.fulfill({body:'<!doctype html><title>Simulator frame test</title>',contentType:'text/html'}));
    await page.goto(`${base}/fsd?lang=en`,{waitUntil:'domcontentloaded'});const frame=page.locator('iframe');await frame.waitFor();
    const url=new URL(await frame.getAttribute('src'));assert.equal(url.hostname,`${chosen}.vercel.app`);assert.equal(url.searchParams.get('live'),'47.30903,8.53020');assert.equal(await frame.getAttribute('allowfullscreen'),'');check('/fsd uses the saved simulator, Tobelhof coordinates and full-screen permission');
    await page.goto(`${base}/ailime?lang=en`,{waitUntil:'domcontentloaded'});await page.locator('details summary').click();await page.locator('details iframe').waitFor();assert.equal(await page.locator('details iframe').getAttribute('src'),`https://${chosen}.vercel.app/ailime`);check('Existing simulator controls are available inside /ailime');
    await post({action:'toggle',enabled:!original.enabled});assert.equal((await (await request.get(`${base}/api/ailime`)).json()).simulatorId,chosen);check('Counter toggle preserves simulator selection');
   } finally {await post({action:'simulator',simulatorId:original.simulatorId});await post({action:'toggle',enabled:original.enabled});await post({action:'logout'});}
   assert.equal((await request.get(`${base}/api/ailime`)).status(),401);check('Sign-out invalidates the session');
  } else {
   assert.equal(await page.evaluate(async()=> (await fetch('/api/ailime',{cache:'no-store'})).status),401);check('Published admin requires sign-in');
   await page.route('https://fsd-cyber-sim-*.vercel.app/**',route=>route.fulfill({body:'<!doctype html><title>Simulator frame test</title>',contentType:'text/html'}));
   await page.goto(`${base}/fsd?lang=fr`,{waitUntil:'domcontentloaded'});
   const frame=page.locator('iframe');await frame.waitFor();
   const url=new URL(await frame.getAttribute('src'));
   assert.equal(url.hostname,'fsd-cyber-sim-worldwide-real-3d.vercel.app');
   assert.equal(url.searchParams.get('ui'),'ride');
   assert.equal(url.searchParams.get('live'),'47.30903,8.53020');
   await page.getByRole('link',{name:'Notes de version',exact:true}).waitFor();check('Published /fsd reads production settings and translates its toolbar');
  }
  assert.deepEqual(errors,[]);check('No browser runtime errors');
 } finally {await browser.close();mkdirSync('test-results',{recursive:true});writeFileSync('test-results/production-site-checks.json',JSON.stringify({base,passed:results,date:new Date().toISOString()},null,2));}
})().catch(error=>{console.error(error.message);process.exit(1)});
