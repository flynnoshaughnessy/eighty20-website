(()=>{
const root=document.querySelector('#overview'),get=s=>root.querySelector(s),tabs=[...root.querySelectorAll('[role=tab]')]
const cycle=get('#cycle'),motion=matchMedia('(prefers-reduced-motion: reduce)')
let rotating=!motion.matches,visible=false,ticker
const panel=t=>get('#'+t.getAttribute('aria-controls'))
const cards=tabs.map(panel)
cards.forEach(p=>p.inert=p.hidden)
function selectTab(tab,direction){
 const old=panel(tabs.find(t=>t.getAttribute('aria-selected')==='true')),next=panel(tab)
 if(old===next)return
 updateWorkflow(next.id==="save")
 const shift=107*(direction||Math.sign(cards.indexOf(next)-cards.indexOf(old)))
 cards.forEach(p=>{p.classList.remove('departing');p.getAnimations().forEach(a=>a.cancel())})
 tabs.forEach(t=>{const on=t===tab;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;panel(t).inert=panel(t).hidden=!on})
 if(!motion.matches){
 const options={duration:590,easing:'cubic-bezier(.65,0,.22,1)',fill:'both'}
 old.classList.add('departing')
 const out=old.animate([{transform:'translateX(0)'},{transform:'translateX('+-shift+'%)'}],options)
 const incoming=next.animate([{transform:'translateX('+shift+'%)'},{transform:'translateX(0)'}],options)
 out.onfinish=()=>{old.classList.remove('departing');out.cancel()}
 incoming.onfinish=()=>incoming.cancel()
 }
}
let touchOrigin
get('#examples').addEventListener('touchstart',e=>{touchOrigin=e.touches.length===1&&!e.target.closest('input,textarea,button,a')?e.touches[0]:null},{passive:true})
get('#examples').addEventListener('touchend',e=>{
 if(!touchOrigin)return
 const dx=e.changedTouches[0].clientX-touchOrigin.clientX,dy=e.changedTouches[0].clientY-touchOrigin.clientY
 touchOrigin=null
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6){stopCycle();selectTab(tabs[(tabs.findIndex(t=>!panel(t).hidden)+(dx<0?1:2))%3],dx<0?1:-1)}
},{passive:true})

function schedule(){
clearTimeout(ticker)
cycle.textContent=rotating?'Ⅱ  Pause':'▷  Auto-play'
cycle.setAttribute('aria-label',rotating?'Pause automatic tab rotation':'Start automatic tab rotation')
if(rotating&&visible&&!document.hidden&&!document.querySelector('#snapshot').open){
 ticker=setTimeout(()=>{selectTab(tabs[(tabs.findIndex(t=>t.getAttribute('aria-selected')==='true')+1)%tabs.length],1);schedule()},5000)
}}
function stopCycle(){rotating=false;schedule()}
cycle.onclick=()=>{rotating=!rotating;schedule()}
root.addEventListener('focusin',e=>{if(e.target!==cycle)stopCycle()})
root.addEventListener('pointerdown',e=>{if(e.target.closest('.pillar,.pillars'))stopCycle()})
new IntersectionObserver(([e])=>{visible=e.isIntersecting;schedule()},{rootMargin:'-10% 0px -20% 0px'}).observe(get('.pillars'))
document.addEventListener('visibilitychange',schedule)
new MutationObserver(schedule).observe(document.querySelector('#snapshot'),{attributes:true,attributeFilter:['open']})
motion.addEventListener('change',stopCycle)
schedule()
tabs.forEach((tab,i)=>{
tab.onclick=()=>{stopCycle();selectTab(tab)}
tab.onkeydown=e=>{let n=({ArrowRight:(i+1)%3,ArrowLeft:(i+2)%3,Home:0,End:2})[e.key];if(n!==undefined){e.preventDefault();tabs[n].focus();tabs[n].click()}}
})
const slots=get('#slots')
get('#consult').onclick=()=>{slots.hidden=false;get('#slotResult').textContent='';get('#dismiss').focus({preventScroll:true})}
get('#dismiss').onclick=()=>{slots.hidden=true;get('#consult').focus({preventScroll:true})}
slots.onkeydown=e=>{if(e.key==='Escape')get('#dismiss').click()}
slots.querySelectorAll('#slotChoices button').forEach(b=>b.onclick=()=>get('#slotResult').textContent=b.textContent+' selected. Demo only. No booking made.')
let workflowTimers=[]
function updateWorkflow(active){
 workflowTimers.forEach(clearTimeout);workflowTimers=[]
 if(!active)return
 const steps=Array.from(get('.runline').children),status=get('#runStatus')
 steps.forEach(el=>el.classList.remove('ran'))
 status.textContent=''
 steps.forEach((el,i)=>{
  const advance=()=>{el.classList.add('ran');status.textContent=['Intake received.','Client details added to the agreement.','Agreement ready for signature.'][i]}
  if(motion.matches)advance()
  else workflowTimers.push(setTimeout(advance,640+900*i))
 })
}
const rows=[['July',8,48,40],['August',12,72,50],['September',10,68,40],['October',15,105,50],['November',14,91,56],['December',18,126,60]]
const thread=get('#thread')
function say(text,who='theirs'){
 const bubble=document.createElement('div')
 bubble.className=who;bubble.textContent=text;thread.append(bubble)
 thread.scrollTop=thread.scrollHeight
}
const chart=get('.chart'),input=get('#query')
let selected=5
function show(i){
selected=i
const [m,c,d,r]=rows[i]
get('.metrics').querySelectorAll('strong').forEach((el,j)=>el.textContent=[c,'$'+d+'k',r+'%'][j])
Array.from(chart.children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j))

}
rows.forEach(([month,num],i)=>{const b=document.createElement('button');b.setAttribute('aria-label',month+', '+num+' contracts closed');b.setAttribute('aria-pressed',i===5);b.innerHTML='<span style="height:'+num*5+'%"></span><em>'+month.slice(0,3)+'</em>';b.onclick=()=>{show(i);say('Show me '+month+'.','mine');say(month+' · '+num+' contracts, $'+rows[i][2]+',000 total, '+rows[i][3]+'% win rate.')};chart.append(b)})
input.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();get('#ask').requestSubmit()}}
get('#ask').onsubmit=e=>{
 e.preventDefault()
 const q=input.value.trim().toLowerCase()
 if(!q)return
 say(input.value.trim(),'mine');input.value=''
 let idx=rows.findIndex(row=>new RegExp('\\b'+row[0].slice(0,3).toLowerCase()).test(q))
 if(idx<0)idx=/last month/.test(q)?4:/this month/.test(q)?5:selected
 let metric=/value|worth|revenue|dollar|how much/.test(q)?2:/win rate|percent|conversion/.test(q)?3:/contract|close|deals|won/.test(q)?1:0
 if(!metric||/january|february|march|april|may|june|year|weekly|week|quarter|profit|average/.test(q)){say('Ask about contracts closed, total value or win rate from July to December.');return}
 if(/most|best|highest/.test(q))idx=rows.reduce((a,r,i)=>r[metric]>rows[a][metric]?i:a,0)
 show(idx)
 const [m,c,d,r]=rows[idx]
 say(['','You closed '+c+' contracts in '+m+'.','Contracts closed in '+m+' totaled $'+d+',000.','Your '+m+' win rate was '+r+'%.'][metric])
}
})()
