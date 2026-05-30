if (!window.PRM) { gsap.registerPlugin(ScrollTrigger, Flip, TextPlugin); }
// GSAP hook: JWT scramble-text greeting in shared layout/home block.
const scramble = document.querySelector('#scramble');
if (scramble && !window.PRM) gsap.to(scramble, {duration:1.5,text:`Welcome ${document.body.dataset.user||'Athlete'}`});
// GSAP hook: Liquid split auth gate + kinetic input fields + password meter.
const path = document.querySelector('#liquidPath'); if (path && !window.PRM) gsap.to(path,{attr:{d:'M0,100 C170,180 330,20 500,100 L500,0 L0,0 Z'},repeat:-1,yoyo:true,duration:2});
document.querySelectorAll('.bio').forEach(i=>i.addEventListener('focus',()=>!window.PRM&&gsap.fromTo(i,{boxShadow:'0 0 0 #000'},{boxShadow:'0 0 25px #5eead4',ease:'elastic.out(1,0.3)'})));
const pw = document.querySelector('#password'), sp = document.querySelector('#strengthPath'); if(pw&&sp) pw.addEventListener('input',()=>{const ok=pw.value.length>7&&/\d/.test(pw.value); if(!window.PRM) gsap.to(sp,{attr:{d:ok?'M5 30 L255 30':'M5 30 Q40 5 75 30 T145 30 T220 30'},stroke:ok?'#16c784':'crimson'});});
// GSAP hooks: cards, cascades, drawer, parallax, comments, shredder, countup, ring, macro, checklist, timer.
if (!window.PRM) gsap.from('.blog-card',{opacity:0,y:30,stagger:0.12});
document.querySelectorAll('.card3d,.blog-card').forEach(c=>c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();const rx=(e.clientY-r.top)/r.height-0.5, ry=(e.clientX-r.left)/r.width-0.5;gsap.to(c.firstElementChild||c,{rotateX:rx*-10,rotateY:ry*12,duration:.2});}));
const par = document.querySelector('.parallax'); if(par&&!window.PRM) window.addEventListener('scroll',()=>gsap.to(par,{backgroundPositionY:`${window.scrollY*0.45}px`,overwrite:true}));
document.querySelectorAll('.delete-form').forEach(f=>f.addEventListener('submit',e=>{if(window.PRM)return; e.preventDefault(); const card=f.closest('.blog-card'); gsap.to(card,{opacity:0,y:80,rotation:8,duration:.45,onComplete:()=>f.submit()});}));
document.querySelectorAll('.metric').forEach(m=>{const t=+m.dataset.target||0;const o={v:0}; if(!window.PRM) gsap.to(o,{v:t,duration:1.5,onUpdate:()=>m.firstChild.textContent=Math.floor(o.v)});});
const rp=document.querySelector('#ringProgress'); if(rp&&!window.PRM) gsap.to(rp,{strokeDashoffset:327-(327*0.7),duration:1.2});
const ex=document.querySelector('#exportBtn'); if(ex) ex.addEventListener('click',()=>{if(!window.PRM) gsap.to('.container',{scale:.92,duration:.35,ease:'back.inOut(2)',yoyo:true,repeat:1});});
document.querySelectorAll('.macro').forEach((m,i)=>m.addEventListener('click',()=>!window.PRM&&gsap.to(m,{scale:1.2,transformOrigin:'120px 120px',duration:.25,yoyo:true,repeat:1,delay:i*.05})));
const w=document.querySelector('#workout'); if(w) w.addEventListener('change',(e)=>{if(e.target.type!=='checkbox')return;const li=e.target.closest('li');li.style.textDecoration='line-through';li.style.opacity='.55';w.appendChild(li);if(!window.PRM)gsap.from(li,{y:-20,opacity:0});});
const tw=document.querySelector('#timerWave'); if(tw){let s=10;const iv=setInterval(()=>{s--;tw.textContent=s;tw.style.background=`linear-gradient(to top,#2dd4bf ${(10-s)*10}%,#1b2e5a 0)`; if(s<=0){clearInterval(iv);if(!window.PRM)gsap.fromTo(document.body,{background:'#0f1325'},{background:'#39ff14',duration:.2,yoyo:true,repeat:1});}},1000)}
