const fs=require('node:fs'), path=require('node:path')
process.chdir(path.join(__dirname,'..'))
const files=['robots.txt','index.html','site.css',...['navigation-hero','scroll-reveals','assessment','services','faq'].map(n=>'js/'+n+'.js'),...['squares.svg','closing-left.svg','closing-right.svg','law-firm.webp','contours.webp','portrait-mask.png','blazer.webp','flynn.webp','social-card.png','evx-advisory.svg','evx-mark.svg'].map(n=>'assets/'+n)]
for(const file of files){
 const source=path.join('src',file), output=path.join('dist',file)
 if(file.endsWith('.js'))new (require('node:vm').Script)(fs.readFileSync(source,'utf8'),{filename:file})
 fs.mkdirSync(path.dirname(output),{recursive:true})
 // Embed the mask to keep the portrait visible even when opening dist from disk.
 if(file==='site.css'){
 const mask=fs.readFileSync('src/assets/portrait-mask.png').toString('base64')
 fs.writeFileSync(output,fs.readFileSync(source,'utf8').replaceAll('assets/portrait-mask.png','data:image/png;base64,'+mask))
 }else fs.copyFileSync(source,output)
}
console.log('Built '+files.length+' files in dist/')
