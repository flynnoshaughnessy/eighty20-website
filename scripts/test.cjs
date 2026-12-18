// Browser smoke tests for the built site. Usage: npm test (SITE_URL=<url> to test a deployed preview).
const pw=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),url=require('node:url')
process.chdir(path.join(__dirname,'..'))
const CAL='https://calendly.com/flynn-oshaughnessy/30min'
;(async()=>{
 const browser=await pw.chromium.launch(process.env.PW_CHANNEL?{channel:process.env.PW_CHANNEL}:{})
 const errors=[]
 try{
 for(const width of [1440,820,390,320]){
  const p=await browser.newPage({viewport:{width,height:950},reducedMotion:'reduce'})
  p.setDefaultTimeout(5500)
  p.on('pageerror',err=>errors.push(width+' '+err))
  p.on('requestfailed',r=>errors.push(width+' '+r.url().slice(0,120)))
  await p.goto(process.env.SITE_URL||url.pathToFileURL(path.resolve('dist/index.html')).href)
  if(process.env.CAPTURE&&[1440,390].includes(width)){fs.mkdirSync('qa',{recursive:true});await p.screenshot({path:'qa/homepage-'+width+'.png',fullPage:true})}
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'horizontal overflow')
  // Booking links: all go to the public Calendly event in a new tab.
  const books=await p.$$eval('a[href*="calendly"]',as=>as.map(a=>[a.href,a.target,a.rel]))
  assert(books.length>=5&&books.every(([h,t,r])=>h===CAL&&t==='_blank'&&r.includes('noopener')),'booking links')
  // Anchors resolve.
  for(const id of await p.$$eval('a[href^="#"]',as=>[...new Set(as.map(a=>a.getAttribute('href').slice(1)))].filter(Boolean)))
   assert.equal(await p.locator('#'+id).count(),1,'anchor #'+id)
  // Services: carousels step, and each "Explore services" catalog opens and closes with Escape.
  for(const name of ['Growth','Efficiency','Intelligence']){
   await p.click(`button[aria-label="Next ${name} service"]`)
   await p.click(`button[aria-label="Explore ${name} services"]`)
   assert.equal(await p.locator(`#${name.toLowerCase()}-services[open]`).count(),1,name+' catalog opens')
   await p.keyboard.press('Escape')
   assert.equal(await p.locator('dialog.evxCatalog[open]').count(),0,name+' catalog closes')
  }
  // Pricing: five packages plus optional Care, both comparison modes, expandable rows.
  assert.equal(await p.locator('#pricing details.offer').count(),5)
  assert.equal(await p.locator('#pricing details.care').count(),1)
  const modes=p.locator('.feeview button');assert.equal(await modes.count(),2)
  await modes.nth(1).click();await modes.nth(0).click()
  await p.locator('#pricing details.offer summary').first().click()
  assert(await p.locator('#pricing details.offer').first().getAttribute('open')!==null)
  // FAQ expands.
  const faq=p.locator('#faq details');const n=await faq.count();assert(n>=4)
  await faq.nth(n-1).locator('summary').click()
  await p.waitForTimeout(700)
  assert(await faq.nth(n-1).getAttribute('open')!==null,'FAQ opens')
  // Mobile menu: toggles, aria-expanded, Escape closes.
  const menu=p.locator('header button').first()
  if(await menu.isVisible()){
   await p.evaluate(()=>scrollTo(0,0));await menu.click()
   assert.equal(await menu.getAttribute('aria-expanded'),'true')
   await p.keyboard.press('Escape')
   assert.equal(await menu.getAttribute('aria-expanded'),'false')
  }
  // Snapshot: opens, answers through to a result, Escape closes.
  await p.evaluate(()=>scrollTo(0,0))
  await p.locator('a[href="#snapshot"]').first().click()
  assert.equal(await p.locator('#snapshot[open]').count(),1,'snapshot opens')
  for(let step=0;step<6&&!(await p.locator('.paper').count());step++){
   const b=p.locator('#flow .answers button, #flow [data-choice]').first()
   if(!(await b.count()))break
   await b.click()
  }
  assert(await p.locator('.paper').count(),'snapshot result')
  assert(!(await p.locator('.paper').innerText()).includes('undefined'))
  await p.keyboard.press('Escape')
  assert.equal(await p.locator('#snapshot[open]').count(),0,'snapshot closes')
  await p.close()
  console.log(width+'px passed')
 }
 assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
