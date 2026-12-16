const pw=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),url=require('node:url')
process.chdir(path.join(__dirname,'..'))
;(async()=>{
 const browser=await pw.chromium.launch(process.env.PW_CHANNEL?{channel:process.env.PW_CHANNEL}:{})
 const errors=[]
 try{
 for(const width of [1440,390,320,820]){
 const p=await browser.newPage({viewport:{width,height:950},reducedMotion:'reduce'})
 p.setDefaultTimeout(5500)
 p.on('pageerror',err=>errors.push(String(err)))
 p.on('requestfailed',r=>errors.push(r.url()))
 await p.goto(process.env.SITE_URL||url.pathToFileURL(path.resolve('dist/index.html')).href)
 const shot=async label=>{if(process.env.CAPTURE&&[1440,390].includes(width)){fs.mkdirSync('qa',{recursive:true});await p.screenshot({path:'qa/'+label+'-'+width+'.png',fullPage:label==='homepage'})}}
 await p.locator('#about img').evaluate(el=>el.decode())
 await shot('homepage')
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 assert.equal(await p.locator('input[type=file]').count(),0)
 assert.equal(await p.locator('.offer').count(),5)
 for(const id of ['grow','save','see'])await p.click('#'+id+'Tab')
 await p.fill('#query','What was our win rate in August?')
 await p.press('#query','Enter')
 assert.match(await p.innerText('#thread'),/50%/)
 await p.click('.compareTerms')
 assert.equal(await p.locator('.protection:visible').count(),5)
 await p.click('.feeview button')
 await p.locator('.offer summary').first().click()
 assert(await p.locator('.assurance').first().isVisible())
 await p.click('#pricing>summary')
 await p.locator('#faq summary').nth(2).click()
 assert(await p.locator('#faq details').nth(2).getAttribute('open')!==null)
 await p.evaluate(()=>scrollTo(0,0))
 await p.click('.hero a[href="#snapshot"]')
 await shot('assessment')
 await p.evaluate(()=>{
 for(let i=0;i<3;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)for(let l=0;l<5;l++){
 for(const n of [i,j,k,l])document.querySelectorAll('.answers button')[n].click()
 const text=document.querySelector('.paper')?.textContent
 if(!text||text.includes('undefined')||document.querySelector('dialog').scrollWidth>innerWidth)throw Error('Snapshot '+[i,j,k,l])
 document.querySelector('#restart').click()
 }})
 for(const choice of [2,1,1,2])await p.locator('.answers button').nth(choice).click()
 await shot('results')
 await p.click('#email');assert(await p.locator('#address').isVisible())
 await p.click('[data-price]')
 assert.match(await p.innerText('#compare .matched'),/Build/)
 await p.keyboard.press('Escape')
 assert.equal(await p.locator('dialog[open]').count(),0)
 await p.close()
 console.log(width+'px passed, including 240 answer combinations')
 }
 const p=await browser.newPage({viewport:{width:1280,height:850},reducedMotion:'no-preference'})
 p.on('pageerror',e=>errors.push(String(e)))
 await p.goto(process.env.SITE_URL||url.pathToFileURL(path.resolve('dist/index.html')).href)
 await p.evaluate(()=>document.querySelector('#faq').scrollIntoView({behavior:'instant'}))
 await p.waitForTimeout(1600)
 const jump=await p.evaluate(async()=>{
 const q=document.querySelectorAll('#faq details')[2],cta=document.querySelector('.closing')
 q.querySelector('summary').click()
 const pos=()=>cta.getBoundingClientRect().top
 let previous=pos()
 while(q.classList.contains('gliding')){previous=pos();await new Promise(requestAnimationFrame)}
 return Math.abs(pos()-previous)
 })
 assert(jump<3,'End-of-animation jump '+jump)
 console.log('FAQ final-frame displacement '+jump+'px')
 assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
