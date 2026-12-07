(function(){
var $=function(i){return document.getElementById(i)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function pad(n){return (n<10?'0':'')+n}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
var P=[["Northline","Fintech","Payroll dashboard and onboarding","Pay your team, calmly.","#0f1d3a","#2d54d8","#fff"],
["Amber & Oak","Retail","Headless store with fast checkout","The warm shelf.","#f4b860","#c4561a","#2a1405"],
["Verdant","Wellness","Booking site for a care clinic","Care, close to home.","#d9efe3","#5fb58c","#0d2a1e"],
["Orbit","Product","Marketing site for a training app","Train in orbit.","#2a1c5c","#7b5bd6","#fff"],
["Ember","Brand","Identity and launch site","Made to be noticed.","#6b1b2e","#e0554d","#fff"],
["Moonpath","Travel","Search and booking experience","Travel after dark.","#1b4d7a","#8fd0f2","#fff"],
["Plume","Retail","Fashion storefront concept","Light layers.","#f1e8f3","#c9a7d9","#3a1d49"],
["Ridgeline","Product","Analytics product site","See every ridge.","#14211f","#2b7a68","#fff"],
["Den","Brand","Hospitality brand site","Stay close.","#efe6d8","#c2a57a","#3b2a10"],
["Pounce","Fintech","Trading app landing page","Move on the signal.","#101010","#f0a93b","#fff"],
["Nestly","Wellness","Online store for a sleep brand","Sleep, sorted.","#1d2a4d","#9db4ff","#fff"],
["Gale","Retail","Outdoor gear store","Built for wind.","#0e3b43","#5ec2b7","#fff"]];
var D=[["Web","Website Design &amp; Development","Sites that load fast and convert.","Custom, responsive websites and online stores, designed around your brand and built for speed, accessibility and search. You work directly with the people designing and building the site.",["UI/UX design and brand-led visual direction","Responsive builds for mobile, tablet and desktop","CMS setup so your team can edit content","E-commerce with payments, shipping and tax","Performance, accessibility and on-page SEO basics","Hosting, launch support and handover"]],
["Software development","CRM Development","One place for every customer.","A custom CRM shaped around your sales process instead of the other way round. Capture leads, track every conversation and never miss a follow-up, with reports your managers can trust.",["Lead capture from website, forms and campaigns","Pipelines, tasks and follow-up reminders","Quotes, invoices and document storage","Role-based access and activity history","Dashboards and exportable reports","Migration from spreadsheets or your current tool"]],
["Software development","Order Booking App","Take orders and bookings around the clock.","Web and mobile apps that let customers order, book and pay without a phone call, with an admin panel that keeps your team in control.",["Product, service or menu catalogue","Slot, capacity and availability management","Online payments including UPI and cards","SMS, WhatsApp and email confirmations","Customer accounts and order history","Admin dashboard with daily and monthly reports"]],
["Software development","AI Agents","Assistants that do the work.","Custom AI agents that answer customers, qualify leads and complete tasks across your tools, with clear limits and a handover to a person when needed.",["Agents trained on your documents and FAQs","Website chat, WhatsApp and internal assistants","Lead qualification and appointment booking","Connections to your CRM, email and calendar","Human handoff, guardrails and conversation logs","Ongoing tuning based on real conversations"]],
["Software development","Automation","Remove the repetitive work.","We map your routine processes and connect your apps so data moves by itself. Less copying and pasting, fewer mistakes and more time for real work.",["Process mapping and a prioritised automation plan","Lead routing, approvals and notifications","Invoicing, reporting and data-entry workflows","API integrations between your existing tools","Scheduled jobs and monitoring with alerts","Documentation and training for your team"]],
["Growth","Digital Marketing","Reach the right people.","Strategy and execution across social, content, email and paid channels, tied to clear goals and reported every month in plain language.",["Brand positioning and channel strategy","Content calendar and creative production","Meta, Google and LinkedIn ad management","Email and WhatsApp campaigns","Conversion-focused landing pages","Analytics setup and monthly reporting"]],
["Growth","SEO &amp; SEM","Be found when it matters.","Organic and paid search working together. SEO builds lasting visibility while SEM brings qualified visitors from day one.",["SEO: technical audit and site-health fixes","SEO: keyword research, on-page work and content","SEO: local SEO and Google Business Profile","SEM: Google Ads setup, keywords and ad copy","SEM: conversion tracking, bid management and testing","Transparent reports on rankings, traffic and leads"]]];
function shot(p,i){return '<div class="shot'+(i%2?' g':'')+'" style="--a:'+p[4]+';--b:'+p[5]+';--t:'+p[6]+'"><div class="chrome"><i></i><i></i><i></i><span>'+p[1].toLowerCase()+' / concept</span></div><div class="pg"><div class="mn"><span>'+esc(p[0])+'</span><span>Work · About · Shop</span></div><em></em><strong>'+esc(p[3])+'</strong><div class="btns"><u></u><u></u></div></div></div>'}

$('chips2').innerHTML=D.map(function(d){return '<a href="#services">'+d[1]+'</a>'}).join('');
/* marquee */
$('marq').innerHTML=(function(){var s=D.map(function(d){return '<span>'+d[1]+'</span>'}).join('');return s+s+s+s})();

/* showcase */
var N=7,tr=$('track'),sel=$('work'),last=-1;
tr.innerHTML=P.slice(0,N).map(function(p,i){return '<div class="slide">'+shot(p,i)+'</div>'}).join('');
var sl=[].slice.call(tr.children);
$('dots').innerHTML=sl.map(function(_,i){return '<button type="button" aria-label="Project '+(i+1)+'" data-i="'+i+'"></button>'}).join('');
function setCap(i){var cp=$('cap');cp.classList.remove('sw');void cp.offsetWidth;cp.classList.add('sw');var p=P[i];$('capn').innerHTML='<b>'+pad(i+1)+'</b>'+p[1];$('capt').textContent=p[0];$('capd').textContent=p[2];$('count').innerHTML='<b>'+pad(i+1)+'</b> / '+pad(N);
  [].forEach.call($('dots').children,function(b,k){b.setAttribute('aria-current',k===i)})}
function prog(){var t=sel.offsetHeight-innerHeight;return t>0?Math.min(1,Math.max(0,-sel.getBoundingClientRect().top/t)):0}
function slider(){
  var p=prog(),w=sl[0].offsetWidth,gap=parseFloat(getComputedStyle(tr).columnGap)||0,step=w+gap,vw=innerWidth,x=(vw-w)/2-p*(N-1)*step;
  tr.style.transform='translate3d('+x+'px,0,0)';
  for(var i=0;i<N;i++){var c=x+i*step+w/2,d=(c-vw/2)/step,a=Math.max(-1.6,Math.min(1.6,d)),f=Math.min(1,Math.abs(a));
    sl[i].style.transform='rotateY('+(-a*22)+'deg) scale('+(1-f*.07)+')';sl[i].style.filter='brightness('+(1-f*.14)+')';sl[i].style.setProperty('--px',(-a*34)+'px')}
  var k=Math.round(p*(N-1));if(k!==last){last=k;setCap(k)}}
$('dots').onclick=function(e){var b=e.target.closest('button');if(!b)return;var t=sel.offsetHeight-innerHeight;
  scrollTo({top:sel.getBoundingClientRect().top+scrollY+(+b.dataset.i/(N-1))*t,behavior:reduce?'auto':'smooth'})};
setCap(0);

/* portfolio */
var cats=['All','Retail','Fintech','Wellness','Product','Brand','Travel'],cur='All',fl=$('filters'),gr=$('grid');
function draw(){
  fl.innerHTML=cats.map(function(c){var n=c==='All'?P.length:P.filter(function(p){return p[1]===c}).length;return '<button type="button" aria-pressed="'+(c===cur)+'" data-c="'+c+'">'+c+'<sup>'+n+'</sup></button>'}).join('');
  gr.innerHTML=P.map(function(p,i){return [p,i]}).filter(function(x){return cur==='All'||x[0][1]===cur}).map(function(x,k){var p=x[0],i=x[1];
    return '<article class="item" style="animation-delay:'+(k*.04)+'s"><div class="box">'+shot(p,i)+'</div><div class="meta"><div><span class="nn"><b>'+pad(i+1)+'</b></span><h3>'+esc(p[0])+'</h3><p>'+esc(p[2])+'</p></div><span class="cat">'+p[1]+'</span></div></article>'}).join('')}
fl.addEventListener('click',function(e){var b=e.target.closest('button');if(b){cur=b.dataset.c;draw()}});draw();

/* services */
var tb=$('tabs'),pn=$('panel'),ci=0;
tb.innerHTML=D.map(function(d,i){return '<button type="button" role="tab" data-i="'+i+'"><small>'+pad(i+1)+'</small>'+d[1]+'</button>'}).join('');
function show(i,scrollTab){ci=i;
  [].forEach.call(tb.children,function(b,k){b.setAttribute('aria-selected',k===i)});
  var d=D[i];
  pn.style.animation='none';pn.offsetWidth;pn.style.animation='';
  pn.innerHTML='<span class="nn"><b>'+pad(i+1)+'</b>'+d[0]+'</span><h3>'+d[1]+'</h3><div class="tg">'+d[2]+'</div><p class="ds">'+d[3]+'</p><ul>'+d[4].map(function(x,k){return '<li style="animation-delay:'+(.08+k*.06)+'s">'+x+'</li>'}).join('')+'</ul><a class="pill" href="#start" data-svc="'+i+'">Request a quote ↗</a>';
  if(scrollTab){var b=tb.children[i];tb.scrollTo({left:b.offsetLeft-20,behavior:'smooth'})}}
tb.addEventListener('click',function(e){var b=e.target.closest('button');if(b)show(+b.dataset.i,true)});
pn.addEventListener('click',function(e){var a=e.target.closest('a[data-svc]');if(a)tick(D[+a.dataset.svc][1])});
show(0);

/* form */
$('chips').innerHTML=D.map(function(d){var short={'Website Design &amp; Development':'Website','Order Booking App':'Order booking app'}[d[1]]||d[1];
  return '<label class="chip"><input type="checkbox" value="'+d[1]+'"><span>'+short+'</span></label>'}).join('');
function tick(name){$$('#chips input').forEach(function(c){if(c.value===name)c.checked=true})}
function dec(s){var t=document.createElement('textarea');t.innerHTML=s;return t.value}
var ok=$('ok');
$('form').addEventListener('submit',function(e){e.preventDefault();
  var n=$('f1').value.trim(),m=$('f2').value.trim();
  if(!n||!/^\S+@\S+\.\S+$/.test(m)){ok.className='err';ok.textContent='Add your name and a valid email address, then try again.';$('out').hidden=true;return}
  var sv=$$('#chips input:checked').map(function(x){return dec(x.value)}).join(', ')||'Not specified';
  var b=['Name: '+n,'Email: '+m,'Phone: '+($('f5').value.trim()||'-'),'Website: '+($('f6').value.trim()||'-'),'Services: '+sv,'Budget: '+$('f3').value,'Timeline: '+$('f7').value,'','Project details:',$('f4').value.trim()||'-'].join('\n');
  $('brief').value=b;$('out').hidden=false;
  $('mail').href='mailto:hello@pardusstudio.in?subject='+encodeURIComponent('Project enquiry from '+n)+'&body='+encodeURIComponent(b);
  ok.className='';ok.textContent='Your brief is ready. Send it to hello@pardusstudio.in with the button below or from your own email.'});
function copy(t,btn,done){var f=function(){done&&done()};
  var fb=function(){var a=$('brief');if(btn.id==='cpb'){a.select()}};
  try{navigator.clipboard.writeText(t).then(f,fb)}catch(x){fb()}}
$('cpb').onclick=function(){copy($('brief').value,this,function(){$('cpb').textContent='Copied';setTimeout(function(){$('cpb').textContent='Copy brief'},1800)})};
$$('.cp').forEach(function(b){b.onclick=function(){var s=b;copy(s.dataset.copy,s,function(){s.textContent='Copied';setTimeout(function(){s.textContent='Copy'},1800)})}});

/* nav, progress, menu, dock, spy */
var links=$$('.links a');
var nav=$('nav'),sheet=$('sheet'),mb=$('menuBtn'),dock=$('dock'),pg=$('prog'),hero=$('top'),st=$('start'),tt=$('totop'),ring=$('ring');
tt.onclick=function(){scrollTo({top:0,behavior:reduce?'auto':'smooth'})};
function closeMenu(){sheet.classList.remove('open');document.body.classList.remove('lock');mb.setAttribute('aria-expanded','false');mb.textContent='Menu'}
mb.onclick=function(){var o=sheet.classList.toggle('open');document.body.classList.toggle('lock',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'};
sheet.addEventListener('click',function(e){if(e.target.closest('a'))closeMenu()});
addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu()});
var vid=document.querySelector('.hero video'),hin=document.querySelector('.hero-in'),cue=document.querySelector('.cue'),ma=null,mr=1,ly=scrollY,dec=false;
function hp(y){if(y>innerHeight*1.3)return;vid.style.transform='translate3d(0,'+(y*.22)+'px,0) scale(1.05)';hin.style.transform='translate3d(0,'+(-y*.1)+'px,0)';hin.style.opacity=Math.max(0,1-y/(innerHeight*.75));cue.style.opacity=Math.max(0,1-y/160)}
function decay(){mr=1+(mr-1)*.93;if(ma)ma.playbackRate=mr;if(mr>1.02)requestAnimationFrame(decay);else{mr=1;if(ma)ma.playbackRate=1;dec=false}}
function boost(y){var d=Math.abs(y-ly);ly=y;if(!ma)ma=$('marq').getAnimations()[0];if(!ma)return;mr=Math.min(9,mr+d/14);if(!dec){dec=true;requestAnimationFrame(decay)}}
var PG=['portfolio','services','about','cookies','terms','privacy'],T={portfolio:'Portfolio',services:'Services',about:'About',cookies:'Cookie settings',terms:'Terms of service',privacy:'Privacy policy'},pv=false,first=true;
function setCur(id){links.forEach(function(a){a.setAttribute('aria-current',a.getAttribute('href')==='#'+id)})}
function route(){var h=location.hash.slice(1),was=pv;pv=PG.indexOf(h)>-1;
  document.body.classList.toggle('pv',pv);if(pv)document.body.setAttribute('data-view',h);else document.body.removeAttribute('data-view');
  document.title=pv?T[h]+' – Pardus Studio':'Pardus Studio';closeMenu();setCur(pv?h:'');
  if(pv)scrollTo({top:0,behavior:'instant'});
  else if(was||(first&&h)){var el=h&&$(h);scrollTo({top:el?el.getBoundingClientRect().top+scrollY:0,behavior:'instant'})}
  first=false;upd()}
addEventListener('hashchange',route);
function upd(){
  var y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
  pg.style.transform='scaleX('+(h>0?y/h:0)+')';tt.classList.toggle('show',y>innerHeight*.9);ring.style.strokeDashoffset=125.7*(1-(h>0?y/h:0));
  nav.classList.toggle('float',(pv||y>60)&&!sheet.classList.contains('open'));
  var sr=st.getBoundingClientRect();
  dock.classList.toggle('show',!pv&&y>innerHeight*.8&&!(sr.top<innerHeight*.5&&sr.bottom>0));
  if(!reduce&&!pv){slider();hp(y);boost(y)}}
var tk=false;addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(function(){upd();tk=false})}},{passive:true});addEventListener('resize',upd);
if('IntersectionObserver' in window){
  var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!pv)setCur(e.target.id)})},{rootMargin:'-45% 0px -50% 0px'});
  ['how','start'].forEach(function(id){spy.observe($(id))});
  /* reveal on scroll: only below-the-fold items are hidden, so the first view is complete */
  if(!reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    $$('.shead,.facts div,.vals>div,.story>div,.formcard,.cols .left,.svx,.filters,.foot>div').forEach(function(el,i){
      if(el.getBoundingClientRect().top>innerHeight){el.classList.add('rv');el.style.setProperty('--d',((i%4)*.07)+'s');io.observe(el)}});
    var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var l=e.target;setTimeout(function(){l.classList.add('on')},[].indexOf.call(l.parentNode.children,l)*280);so.unobserve(l)}})},{threshold:.6});
    $$('.steps li').forEach(function(l){so.observe(l)});
  }else $$('.steps li').forEach(function(l){l.classList.add('on')});
}else $$('.steps li').forEach(function(l){l.classList.add('on')});
$('nl').addEventListener('submit',function(e){e.preventDefault();var o=$('nlok');
  o.textContent=/^\S+@\S+\.\S+$/.test($('nle').value.trim())?'Newsletter signup is not connected yet. Email hello@pardusstudio.in to subscribe.':'Enter a valid email address.'});
if(!reduce&&'IntersectionObserver' in window){
  var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var el=e.target,n=+el.dataset.n,t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/1100);el.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)})},{threshold:.6});
  $$('[data-n]').forEach(function(el){co.observe(el)});
  if(matchMedia('(hover:hover)').matches){var G=$('grid');
    G.addEventListener('pointermove',function(e){var b=e.target.closest('.box');if(!b)return;var r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;b.style.transform='perspective(900px) rotateX('+(-y*7)+'deg) rotateY('+(x*9)+'deg) translateY(-6px)'});
    G.addEventListener('pointerout',function(e){var b=e.target.closest('.box');if(b&&!b.contains(e.relatedTarget))b.style.transform=''})}}
/* cookie choice, kept in this browser only */
var ca=$('ck-an'),cm=$('ck-mk');
try{var cs=JSON.parse(localStorage.getItem('pd-cookies')||'{}');ca.checked=!!cs.an;cm.checked=!!cs.mk}catch(x){}
$('ckform').addEventListener('submit',function(e){e.preventDefault();var m='Preferences saved in this browser.';
  try{localStorage.setItem('pd-cookies',JSON.stringify({an:ca.checked,mk:cm.checked}))}catch(x){m='Could not save in this browser. Your choice applies until you leave this page.'}
  $('ckok').textContent=m});
route();
})();
