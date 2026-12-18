(()=>{
const paths=[
{pillar:"Growth",answer:"We need more customers",questions:[
["Where do you lose potential clients?",["Too few people find us","Website visitors rarely get in touch","Inquiries go cold","I can’t tell where we lose them"]],
["What happens after an inquiry?",["Someone replies when they can","We follow a set process","People book online","We don’t track it"]]],
ideas:[
["Make it easier to find you","Check how many inquiries came from search, referrals and ads last month. Pick one service to promote where the strongest leads came from.","A search-friendly website with dedicated service pages and lead tracking.","Qualified inquiries by source"],
["Turn website visits into inquiries","Open your busiest service page on a phone. Count the steps from landing to submitting an inquiry, then remove one.","A website rebuild with a clear offer, short intake form and online booking.","Inquiries per 100 site visits"],
["Close the follow-up gap","Review your last ten inquiries. Flag any without a reply or a scheduled next step.","A CRM workflow that assigns every lead an owner and prompts the next follow-up.","Share of inquiries that become bookings"],
["Find where leads drop off","Count visits, inquiries and bookings for the same month. Look for the biggest loss between steps.","A conversion dashboard connecting website traffic, CRM records and bookings.","Conversion rate at each step"]],
next:["Test an instant acknowledgment with a booking link.","Check whether every lead has an owner and a next action.","Track how many visitors start booking but don’t finish.","Log the source and outcome of each new inquiry for two weeks."]},
{pillar:"Efficiency",answer:"We spend too much time on admin",questions:[
["What eats up the most time?",["Entering the same details twice","Scheduling and reminders","Chasing replies","Paperwork and reporting"]],
["How often does this happen?",["Several times a day","A few times a week","Mostly at month-end","It varies"]]],
ideas:[
["Enter client details once","Follow one new client from intake to billing. Mark every field your team has to type twice.","One intake form that updates your CRM, calendar and billing tools.","Minutes spent per intake"],
["Give scheduling back to clients","Review the last ten scheduling messages. Identify which changes clients could have handled themselves.","Online booking, automated reminders and self-service rescheduling.","Messages per confirmed booking"],
["Keep follow-ups moving","List every open request with its owner and next contact date. Start with the oldest unanswered request.","An automated follow-up queue that stops reminders when someone responds.","Overdue follow-ups"],
["Cut the paperwork backlog","Walk through your last reporting cycle. Identify which figures were copied by hand and where they came from.","Connected records, automatic document filing and scheduled reports.","Hours spent on admin per week"]],
next:["Time five repetitions today to measure the daily burden.","Keep a one-week tally before choosing what to automate.","Compare hours spent during the last two month-end cycles.","Record what triggers each occurrence for two weeks."]},
{pillar:"Intelligence",answer:"We need clearer numbers",questions:[
["Which question is hardest to answer?",["Where do our best clients come from?","Which services are most profitable?","Where is work getting stuck?","Are we on track this month?"]],
["Where do your numbers live?",["Separate software tools","Spreadsheets","One system we rarely use","We don’t consistently track them"]]],
ideas:[
["See which channels bring in clients","Match your last ten new clients to their referral or marketing source. Compare revenue by source before changing your budget.","A business intelligence dashboard connecting lead sources, signed clients and revenue.","Revenue by acquisition channel"],
["See which services are most profitable","Compare fees, direct costs and staff time for three recent jobs. Check whether your busiest service is also your most profitable.","A profitability dashboard showing revenue, direct costs and hours by service.","Gross profit per staff hour"],
["Locate the bottleneck","Choose five completed jobs. Compare the time spent waiting between stages with the time spent doing the work.","A live operations dashboard showing open work, age and ownership at every stage.","Average wait time by stage"],
["Know where the month stands","Choose one monthly target and compare progress with the same day last month.","A KPI dashboard with targets, current performance and weekly exception alerts.","Actual performance against target"]],
next:["Start with one shared identifier across two tools.","Standardize dates and column names in one working sheet.","Test an existing report against five known records.","Begin with a simple weekly log and one person responsible for it."]},
{pillar:"Help me choose",answer:"I’m not sure where to start",questions:[
 ["Which sounds most familiar?",["Good inquiries go quiet","Work piles up between steps","Reports tell different stories","It’s hard to pinpoint one problem"]],
 ["Where do you notice it most?",["When new work comes in","While the team delivers work","When reviewing results","Across the business"]]],
 ideas:[
 ["Follow one inquiry from start to finish","Review your five most recent inquiries. Find the first point where someone waited for a reply or didn’t know what to do next.","A follow-up system that assigns an owner and next step to each inquiry.","Time to first reply"],
 ["Find the longest delay","Pick a recent job and list the steps in order. Mark where it spent the most time waiting.","A shared workflow that hands work to the next person automatically.","Time between steps"],
 ["Get one number everyone trusts","Choose one number that differs between two reports. Check the dates, filters and definitions behind each total.","A dashboard using a single definition for each business metric.","Unexplained differences between reports"],
 ["Find the first thing worth fixing","List three moments last week when work stalled, a customer waited or a decision was delayed. Circle the one that cost the most time or business.","A prioritized plan showing what to tackle first and how to measure progress.","Time lost or revenue at risk each week"]],
 next:["Check how the handoff from the first conversation to your team works.","Ask the person doing the work where they lose time.","Compare what you expected with what actually happened.","Bring one example to the call so we can trace it together."]}
];

const start=["What kind of help would you like?",["Find the right priorities","Get a plan my team can follow","Have EVX build it","Get ongoing advice","Complete a project I’ve already scoped","Help me decide on the call"]];
const offers=[
["EVX Audit","$2,499 fixed","We review your business and rank your top five opportunities in about two weeks."],
["EVX Blueprint","$4,999 fixed","Includes the Audit and a 90-day roadmap with costs, tools and expected returns. Allow three to four weeks."],
["EVX Build","From $7,499","Start with an Audit or Blueprint. Your Audit fee is credited, or your full Blueprint fee if you start the Build within 60 days. Typically four to twelve weeks."],
["EVX Advisor","$1,499/month","After an Audit or Blueprint, get two strategy calls a month. Implementation is separate."],
["EVX Project","$250/hour","Bring your written scope and skip the Audit. Ten-hour minimum ($2,500)."]
];
const call="https://calendly.com/flynn-oshaughnessy/30min",box=document.querySelector('#flow'),price=document.querySelector('#pricing'),answers=[];
function jump(el){el.scrollIntoView({block:'start',behavior:'instant'})}
const modal=document.querySelector('#snapshot'),compare=document.querySelector('#compare'),home=price.parentNode,afterPrice=price.nextElementSibling,spark=document.querySelector('#spark'),ctx=spark.getContext('2d'),quiet=matchMedia('(prefers-reduced-motion:reduce)');
let frame,timer,busy=false,burst=-1e4;
function resetPrice(){if(price.parentNode===compare){home.insertBefore(price,afterPrice);resetFees()}}
document.querySelectorAll('a[href="#snapshot"]').forEach(a=>{a.setAttribute('aria-haspopup','dialog');a.onclick=e=>{
e.preventDefault();modal.showModal();modal.scrollTop=0;box.querySelector('h2').focus({preventScroll:true});burst=-1e4;cancelAnimationFrame(frame);paint(performance.now())
}})
document.querySelector('#exit').onclick=()=>modal.close()
modal.onclose=()=>{cancelAnimationFrame(frame);clearTimeout(timer);busy=false;box.inert=false;resetPrice();draw();}
function choose(b){
if(busy)return;
busy=true;box.inert=true;b.classList.add('picked');initialPull=pull(performance.now());burst=performance.now();
const last=answers.length===3;
function finish(){answers.push(+b.dataset.choice);busy=false;box.inert=false;draw(true)}
if(quiet.matches)return finish()
timer=setTimeout(()=>{
if(!last)return finish()
modal.scrollTop=0;box.innerHTML='<h2 role="status">Putting your snapshot together…</h2>';box.inert=false;timer=setTimeout(finish,650)
},500)
}
const motes=[],random=Math.random,tau=Math.PI*2
let initialPull=0
for(let j=0;j<55;j++)for(let i=0;i<55;i++){
 const x=(i+.5)/55,y=(j+.5)/55
 const k=(x<.69&&y<.69&&(x<.2||y<.2))?0:(x>.31&&y>.31&&(x>.8||y>.8))?1:(x>.31&&x<.69&&y>.31&&y<.69)?2:-1
 if(k<0)continue
 const a=random()*tau,r=.012+.27*random()**2
 motes.push({x:x-.5,y:y-.5,k,a,r,f:random()*.38+.18,b:random()*tau,z:random(),lag:random()})
}
const dust=Array.from({length:510},()=>[random()-.5,random()-.5,random()*tau,random()])
const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x)
function pull(t,lag=.5){
 if(quiet.matches)return 0
 const elapsed=t-burst
 return elapsed<500?initialPull+(1-initialPull)*smooth((elapsed-lag*75)/390):1-smooth((elapsed-540-lag*135)/1040)
}
function paint(t){
 if(!modal.open)return
 const w=modal.clientWidth,h=modal.clientHeight,dpr=Math.min(devicePixelRatio,1.6)
 if(spark.width!==Math.round(w*dpr)||spark.height!==Math.round(h*dpr)){spark.width=Math.round(w*dpr);spark.height=Math.round(h*dpr)}
 const v=quiet.matches?0:t*.001,pulse=.5-.5*Math.cos(v*1.35),gather=pull(t)
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h)
 const side=Math.min(h*.61,w*.89,740)*(1+.025*pulse-.066*gather)
 ctx.translate(w*.5+side*.015*Math.sin(v*.43),h*.49+side*.019*Math.sin(v*.68))
 const colors=['#00B9DF','#00D6E5','#47D5F4']
 ctx.fillStyle=colors[0]
 for(const [x,y,a,z] of dust){
 const size=(1.3+4*z*z)*Math.min(1,w/600+.15)
 ctx.globalAlpha=(.04+.18*z)*(.7+.3*Math.sin(v+a))*(1-.83*gather)
 ctx.fillRect(x*w+22*Math.sin(a+v*.28),y*h+19*Math.cos(a+v*.36),size,size)
 }
 for(const p of motes){
 const q=pull(t,p.lag),loose=1-q,angle=p.a+.51*Math.sin(v*p.f+p.b)
 const radius=p.r*(1+.18*Math.sin(v*.92+p.b)+.12*pulse)
 const x=p.x+loose*(Math.cos(angle)*radius+.041*Math.sin(v*p.f+p.a))
 const y=p.y+loose*(Math.sin(angle)*radius+.044*Math.cos(v*p.f+p.b))
 const size=Math.max(1.25,side*(.004+.008*p.z+.002*q))
 ctx.fillStyle=colors[p.k]
 ctx.globalAlpha=(.14+.22*p.z)*(.76+.24*Math.cos(v*.92+p.b))*(1-.46*p.r/.28*loose)+.072*q
 ctx.fillRect(side*x-size/2,side*y-size/2,size,size)
 }
 if(!quiet.matches)frame=requestAnimationFrame(paint)
}

quiet.onchange=()=>{cancelAnimationFrame(frame);paint(performance.now())}
window.addEventListener('resize',()=>{if(quiet.matches)paint(performance.now())})

function draw(focus=false){
modal.dataset.step=answers.length;resetPrice();
const n=answers.length,p=paths[answers[0]],questions=[["Where could we <i>help most?</i>",paths.map(x=>x.answer)],...(p?p.questions:[]),start];
if(n<4){
const [title,choices]=questions[n];
box.innerHTML='<div class="quiz"><div><div class="label">'+(p?p.pillar:'Business snapshot')+' &nbsp; / &nbsp; '+(n+1)+' of 4</div><h2 tabindex="-1">'+title+'</h2><div class="meter"><span style="width:'+25*(n+1)+'%"></span></div><p class="hint">'+(n?['','Choose the closest match.','This helps us tailor your next step.','This choice determines the package we’ll show. You can decide later.'][n]:'Four questions. One practical next step. No email required.')+'</p></div><div class="answers">'+choices.map((c,i)=>'<button data-choice="'+i+'">'+c+'<span aria-hidden="true">→</span></button>').join('')+'</div></div><div class="controls">'+(n?'<button data-back>← Back</button>':'')+'<button data-price>See all packages &amp; pricing</button></div>';
box.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{choose(b)});
}else{

 const [title,tip,build,metric]=p.ideas[answers[1]],next=p.next[answers[2]];
 const pillar=answers[0]===3?['Growth','Efficiency','Intelligence','Getting started'][answers[1]]:p.pillar;
 const choice=offers[answers[3]];
 const recap=questions.map(([q,opts],i)=>opts[answers[i]]);
 const guarantee=choice?offersUI[answers[3]].querySelector('.protection').textContent.trim():'';
 const conditions=document.querySelector('#guarantees .terms54').textContent;
 const priceText=choice?choice[0]+' | '+choice[1]+'\n'+choice[2]+'\n\nOur guarantee\n'+guarantee+'\n'+conditions:'Decide on the call';
 const text=['EVX Advisory | '+pillar+' snapshot',title,'Your answers\n'+recap.join('\n'),'First step\n'+tip+' '+next,'What to track\n'+metric,'How EVX could help\n'+build,'Package\n'+priceText,'Book a free 30-minute call\n'+call].join('\n\n');
 const detail=choice?'<details class="suggested"><summary>See suggested package and price</summary><div><h3>'+choice[0]+'</h3><b>'+choice[1]+'</b><p>'+choice[2]+'</p><div class="packagePromise"><strong>Our guarantee</strong><p>'+guarantee+'</p><small>'+conditions+'</small></div></div></details>':'';
 box.innerHTML='<div class="snapshotResult">'+
 '<div class="label">Your snapshot &nbsp; / &nbsp; '+pillar+'</div><h2 tabindex="-1">'+title+'.</h2>'+
 '<div class="firstStep"><p>'+tip+' '+next+'</p><p class="track"><strong>What to track</strong> &nbsp; '+metric+'</p></div>'+
 '<div class="callInvite"><p>Talk it through with Flynn and leave with one practical step you can take next.</p>'+
 '<a class="cta" href="'+call+'" target="_blank" rel="noopener">Book a free 30-minute call <span class="diagonal" aria-hidden="true"></span></a></div>'+
 '<div class="followup"><h3>How EVX could help</h3><p>'+build+'</p>'+detail+'<button data-price>Compare all packages ↓</button></div>'+
 '<div class="actions"><button id="copySummary">Copy snapshot</button><a id="email">Open email draft</a><button id="print">Print / save PDF</button></div>'+
 '<small id="copyNote" role="status">Your answers stay here unless you share them.</small>'+
 '<div class="controls"><button data-back>← Edit answers</button><button id="restart">Start over</button></div></div><div class="paper"></div>';
 box.querySelector('.paper').textContent=text;
 box.querySelector('#email').href='mailto:?subject='+encodeURIComponent('My EVX Advisory snapshot — '+pillar)+'&body='+encodeURIComponent(text);
 const copy=box.querySelector('#copySummary');
 copy.onclick=async()=>{
   const note=box.querySelector('#copyNote');
   try{await navigator.clipboard.writeText(text);note.textContent='Snapshot copied. You can paste it into your notes for the call.'}
   catch{note.innerHTML='<textarea readonly aria-label="Snapshot text"></textarea>';const field=note.querySelector('textarea');field.value=text;field.focus();field.select();}
 };
 box.querySelector('#print').onclick=()=>{document.querySelector('#report').textContent=text;window.print()};
 box.querySelector('#restart').onclick=()=>{answers.length=0;draw(true)};

}
const back=box.querySelector('[data-back]');if(back)back.onclick=()=>{answers.pop();draw(true)};
box.querySelector('[data-price]').onclick=()=>{
  compare.append(price);openFees(false,answers[3]);
  const target=price.querySelector('#pricingHeading');
  target.focus({preventScroll:true});
  modal.scrollTo({top:price.getBoundingClientRect().top+modal.scrollTop-82,behavior:'instant'});
};
if(focus){modal.scrollTop=0;box.querySelector('h2').focus({preventScroll:true})}
}
const offersUI=Array.from(price.querySelectorAll('.offer')),views=Array.from(price.querySelectorAll('.feeview button'))
function switchFees(warranty){
 price.classList.toggle('warranty',warranty)
 views.forEach((v,i)=>v.setAttribute('aria-pressed',String(i===Number(warranty))))
}
function resetFees(){
 switchFees(false)
 offersUI.forEach(row=>{row.open=false;row.classList.remove('matched')})
 price.querySelector('.care').open=false
}
function openFees(warranty,index){
 resetFees()

 switchFees(warranty)
 if(offersUI[index])offersUI[index].classList.add('matched')
}
views.forEach((v,i)=>v.onclick=()=>{price.querySelector(".care").open=false;switchFees(i===1);offersUI.forEach(el=>el.open=false)})

document.querySelector('[data-terms]').onclick=()=>openFees(true);
document.querySelector('#nav a[href="#pricing"]').onclick=()=>openFees(false);
price.querySelectorAll('[data-show]').forEach(button=>{
 button.onclick=()=>{
   resetFees();
   const row=offersUI[+button.dataset.show];
   row.open=true;
   row.querySelector('summary').focus({preventScroll:true});
   row.scrollIntoView({block:'start',behavior:quiet.matches?'instant':'smooth'});
 };
});

draw();
})();
