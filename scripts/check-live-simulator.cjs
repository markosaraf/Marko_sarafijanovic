const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
(async()=>{
 const accessFile=process.env.SITE_TEST_ACCESS_FILE;
 const access=accessFile?JSON.parse(fs.readFileSync(accessFile)):null;
 const base=process.env.SITE_TEST_URL||(access&&new URL(access.url).origin)||'https://marko-sarafijanovic.com';
 const browser=await chromium.launch({headless:true,channel:'chrome',args:['--enable-webgl','--ignore-gpu-blocklist']});
 try{
  const page=await browser.newPage({viewport:{width:1280,height:800}}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  if(access)await page.goto(access.url,{waitUntil:'domcontentloaded',timeout:60000}).catch(()=>{throw Error('Stage authentication failed')});
  await page.goto(base+'/fsd',{waitUntil:'domcontentloaded',timeout:60000});
  await page.locator('iframe').waitFor();
  const frame=await page.locator('iframe').elementHandle().then(e=>e.contentFrame());
  assert.equal(new URL(frame.url()).searchParams.get('ui'),'ride');
  await frame.waitForFunction(()=>globalThis.fsdEngine?.getState().booted,null,{timeout:180000});
  await frame.waitForFunction(()=>fsdEngine.getState().place.loaded&&!fsdEngine.getState().place.loading&&fsdEngine.getState().parked,null,{timeout:300000});
  await frame.locator('.ride').waitFor();
  const state=await frame.evaluate(()=>fsdEngine.getState());
  const car=await frame.evaluate(()=>fsdEngine.geo()?.car);
  assert.ok(car,'Simulator must report its geographic position');
  const distance=Math.hypot((car[1]-47.30903)*111320,(car[0]-8.53020)*111320*Math.cos(47.30903*Math.PI/180));
  assert.ok(distance<150,'Initial car must be at Tobelhof Adliswil: '+Math.round(distance)+'m away');
  assert.equal(state.world,'osm');assert.equal(state.car,'cab');assert.equal(state.parked,true);assert.equal(state.speedKmh,0);assert.deepEqual(errors,[]);
  const proof={passed:true,base,iframe:frame.url(),state,position:car,distanceFromTobelhofMeters:distance,errors,date:new Date().toISOString()};
  fs.writeFileSync('test-results/website-live-frame.json',JSON.stringify(proof,null,2));
  console.log(JSON.stringify({passed:true,base,place:state.place,car:state.car,parked:state.parked,errors}));
  await page.screenshot({path:'test-results/website-live-frame.png'});
 }finally{await browser.close()}
})().catch(error=>{console.error(error.message);process.exit(1)});
