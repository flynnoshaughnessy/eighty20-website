const menu=document.querySelector('header button'),nav=document.querySelector('nav');
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));nav.onclick=()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open')};

const glass=document.querySelector('#glass')
function closeLinks(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
document.addEventListener('click',e=>{if(!menu.contains(e.target))closeLinks()})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeLinks();menu.focus()}})
glass.addEventListener('focusout',e=>{if(e.relatedTarget&&!glass.contains(e.relatedTarget))closeLinks()})
const firstCall=document.querySelector(".hero .cta");
function glassState(){
 const y=Math.max(0,scrollY);
 glass.classList.toggle("floating",y>12);
 const show=firstCall.getBoundingClientRect().bottom<=(innerWidth<=720?62:70);
 document.documentElement.classList.toggle("heroCta",!show);
 glass.querySelector(".bookSlot").inert=!show;
}
let frameGlass=0;
function updateGlass(){if(!frameGlass) frameGlass=requestAnimationFrame(()=>{frameGlass=0;glassState()})}
for(const name of ["scroll","resize","pageshow"]) window.addEventListener(name,updateGlass,{passive:true});
glassState();

const canvas=document.querySelector('canvas'),c=canvas.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
c.scale(2,2);
const duration=3000,overlay=document.querySelector('#snapshot');
let elapsed=0,previous=null,heroFrame=0,inView=true;
function draw(now){
 heroFrame=0;
 if(!reduce.matches){
  heroFrame=requestAnimationFrame(draw);
  if(previous!==null&&now-previous<32)return;
  if(previous!==null)elapsed+=now-previous;
  previous=now;
 }
 const t=reduce.matches?7:Math.min(7,elapsed*7/duration);
 const seconds=reduce.matches?0:Math.max(0,elapsed-duration)/1000;
 const orbit=reduce.matches?0:(elapsed-duration)/1000;
 const fade=x=>Math.max(0,Math.min(1,x));
c.clearRect(0,0,700,610);
if(matchMedia('(max-width:720px)').matches){
 c.save();c.scale(1,610/210);
 const time=reduce.matches?0:elapsed/1000;
 for(let j=0;j<9;j++)for(let k=0;k<78;k++){
  const u=((k+time*2.5+j*.43)%78)/78,x=u*700;
  const y=105+Math.sin(u*7+time*.6+j*.17)*30+(j-4)*(8+4*Math.cos(u*13+time*.5));
  const d=Math.abs(x-505),v=(1+Math.cos(k*132+j*37))*.5;
  const size=2+5*v;
  c.globalAlpha=(.17+.58*v)*fade((d-83)/65)*fade(u*6)*fade((1-u)*6);
  c.fillStyle=j<5?'#00bfdf':'#00dfe8';c.fillRect(x,y,size,size)
 }
 for(let j=0;j<19;j++)for(let i=0;i<19;i++){
  const q=j<4&&i<13||i<4&&j<13,z=i>=15&&j>=6||j>=15&&i>=6,m=Math.abs(i-9)<4&&Math.abs(j-9)<4;
  if(!q&&!z&&!m)continue;
  let a=Math.pow(1-fade(t*.36-i*.015),3);
  c.globalAlpha=1-a;c.fillStyle=m?'#75e5f7':q?'#00bfdf':'#00dfe8';
  c.fillRect(505+(i-9)*7-3-a*(100+j*6),102+(j-9)*7+a*42*Math.sin(i+j),6.55,6.55)
 }
 c.restore();return
}
const a=Math.pow(1-Math.min(1,t/5.4),3);
for(let j=0;j<37;j++)for(let i=0;i<37;i++){
const u=i-18,v=j-18,r=Math.hypot(u,v),phi=Math.atan2(v,u),s=Math.sin(i*312.2+j*146.7)*9876,n=s-Math.floor(s);
let p=(i>=9&&i<28&&j>=9&&j<28),q=p&&((j<13&&i<22)||(i<13&&j<22)),z=p&&((i>=24&&j>=15)||(j>=24&&i>=15)),mid=Math.abs(u)<4&&Math.abs(v)<4,mark=q||z||mid;
if(p&&!mark)continue;
if(!mark&&(n<.13+(r-11)*.049||r>22))continue;
let spread=mark?0.82*a:0.14+0.7*a,angle=phi-(.45+1.25*n)*a+(mark?0:orbit*2*Math.PI/(68+20*n)+.14*(n-.55)*1.8),dist=r*13*(1+spread*(1.5*n-.37)),x=370+dist*Math.cos(angle),y=304+dist*Math.sin(angle);
let visibility=1;if(!mark){const inner=Math.max(Math.abs(x-370),Math.abs(y-304));if(inner<139)continue;visibility=fade((inner-139)/18)*fade(Math.min(304-Math.abs(y-304),330-Math.abs(x-370))/20);}let size=mark?12.5-a*9:1.7+n*n*8.8;
if(!mark&&Math.max(Math.abs(x-370),Math.abs(y-304))<139)continue;
c.fillStyle=mid?'#75E5F7':q?'#00BFDF':z?'#00EAF3':['#00BFDF','#00EAF3','#75E5F7'][i%3];
c.globalAlpha=mark?1-a*.65:Math.min(1,(23-r)/10)*(.22+n*.6)*visibility*(1-.16*fade(seconds)*(.5+.5*Math.sin(seconds*.88+n*37)));
c.fillRect(x-size/2,y-size/2,size,size)
}
c.globalAlpha=1;
if(t>5.4){c.globalAlpha=Math.min(1,(t-5.4)/1.6);c.save();c.translate(246.5,180.5);c.scale(13,13);c.fillStyle='#00BFDF';c.fillRect(0,0,13,4);c.fillRect(0,0,4,13);c.fillStyle='#00EAF3';c.fillRect(15,6,4,13);c.fillRect(6,15,13,4);c.fillStyle='#75E5F7';c.fillRect(6,6,7,7);c.restore()}
}
function syncHero(){
 cancelAnimationFrame(heroFrame);
 heroFrame=0;previous=null;
 if(reduce.matches){elapsed=duration;draw(performance.now());return}
 if(inView&&!document.hidden&&!overlay.open)heroFrame=requestAnimationFrame(draw);
}
new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;syncHero()}).observe(canvas);
new MutationObserver(syncHero).observe(overlay,{attributes:true,attributeFilter:['open']});
document.addEventListener('visibilitychange',syncHero);
reduce.addEventListener('change',syncHero);
syncHero();

