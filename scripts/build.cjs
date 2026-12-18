const fs=require('node:fs'), path=require('node:path')
process.chdir(path.join(__dirname,'..'))
const services=['website-booking','campaign-ads','call-followup','bottleneck-map','paperwork-agreement','tool-connector','ai-profit-chart','data-filters','competitor-radar']
 .flatMap(n=>['mobile','desktop'].map(v=>'service-'+n+'-'+v+(n==='competitor-radar'?'.svg':'.webp')))
const files=['robots.txt','index.html','site.css',...['navigation-hero','scroll-reveals','assessment','services','faq'].map(n=>'js/'+n+'.js'),...['squares.svg','closing-left.svg','closing-right.svg','law-firm.webp','contours.webp','portrait-mask.png','blazer.webp','flynn.webp','social-card.png','evx-mark.svg',...services].map(n=>'assets/'+n)]
for(const file of files){
 const source=path.join('src',file), output=path.join('dist',file)
 if(file.endsWith('.js'))new (require('node:vm').Script)(fs.readFileSync(source,'utf8'),{filename:file})
 fs.mkdirSync(path.dirname(output),{recursive:true})
 // Embed the mask to keep the portrait visible even when opening dist from disk.
 if(file==='site.css'){
 const mask=fs.readFileSync('src/assets/portrait-mask.png').toString('base64')
 fs.writeFileSync(output,fs.readFileSync(source,'utf8').replaceAll('assets/portrait-mask.png','data:image/png;base64,'+mask))
 }else if(file==='index.html'){
 // Link previews need an absolute image URL. SITE_URL (production domain) wins, then Netlify's deploy URL.
 const base=(process.env.SITE_URL||process.env.DEPLOY_PRIME_URL||process.env.URL||'').replace(/\/$/,'')
 const img=base+'/assets/social-card.png'
 const tags=[`<meta property="og:image" content="${img}">`,'<meta property="og:image:width" content="1200">','<meta property="og:image:height" content="630">','<meta property="og:image:alt" content="EVX Advisory logo">',`<meta name="twitter:image" content="${img}">`]
 if(process.env.SITE_URL)tags.push(`<link rel="canonical" href="${base}/">`,`<meta property="og:url" content="${base}/">`)
 fs.writeFileSync(output,fs.readFileSync(source,'utf8').replace('<!--social-image-->',tags.join('\n')))
 }else fs.copyFileSync(source,output)
}
console.log('Built '+files.length+' files in dist/')
