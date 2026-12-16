(()=>{
if(!('IntersectionObserver' in window))return
const motion=matchMedia('(prefers-reduced-motion: reduce)'),section=document.querySelector('#overview')
const marker=document.createElement('div');marker.className='contourMarker';marker.setAttribute('aria-hidden','true');section.append(marker)
const nodes=Array.from(document.querySelectorAll('#overview>.switchrow,#overview>.pillars,#examples,#overview>#pricing,.about>.photo, .about>div>.label,.about h2,.bio li,.promise>*,.faq>div:first-child>*,.faq details,.closing>*,footer'))
let io
function setup(){
 if(io)io.disconnect()
 for(const el of nodes)el.classList.remove('evWaiting','evEntering')
 section.classList.remove('waveWaiting','waveOpening')
 if(motion.matches)return
 const margin=Math.min(116,Math.round(innerHeight*.13),document.querySelector('footer').offsetHeight-16)
 io=new IntersectionObserver(entries=>{
 let order=0
 for(const item of entries){
  const el=item.target,isWave=el===marker,y=item.boundingClientRect.top
  if(!item.isIntersecting){
   if(y>=innerHeight-1&&el.getClientRects().length&& !el.closest('dialog')){
    if(isWave){section.classList.remove('waveOpening');section.classList.add('waveWaiting')}
    else{el.classList.remove('evEntering');el.classList.add('evWaiting')}
   }else if(y<0){el.classList.remove('evWaiting','evEntering');if(isWave)section.classList.remove('waveWaiting')}
   continue
  }
  if(isWave){section.classList.remove('waveWaiting');section.classList.add('waveOpening');continue}
  el.classList.remove('evWaiting')
  if(y<0||el.closest('dialog')||el.matches(':focus-within'))continue
  el.style.setProperty('--evDelay',Math.min(order*95,285)+'ms')
  el.classList.add('evEntering')
  order++
 }
 },{rootMargin:'0px 0px -'+margin+'px 0px'})
 for(const el of [...nodes,marker]){
  if(el.getBoundingClientRect().top>=innerHeight-margin){
   if(el===marker)section.classList.add('waveWaiting')
   else el.classList.add('evWaiting')
  }
  io.observe(el)
 }
}
document.addEventListener('animationend',e=>{
 if(e.animationName==='enterSection')e.target.classList.remove('evEntering')
 if(e.animationName==='contourOpen')section.classList.remove('waveOpening')
})
function showTarget(e){e.target.closest('.evWaiting,.evEntering')?.classList.remove('evWaiting','evEntering')}
document.addEventListener('focusin',showTarget)
document.addEventListener('pointerdown',showTarget)
new MutationObserver(()=>{
 for(const el of nodes)if(el.closest('dialog'))el.classList.remove('evWaiting','evEntering')
}).observe(document.querySelector('#compare'),{childList:true})
motion.addEventListener('change',setup)
setup()
})()
