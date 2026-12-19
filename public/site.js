const BODY=document.body,PAGE=BODY.dataset.page,HERO=BODY.hasAttribute('data-hero');
let ME={user:null,sub:null};
let SITE_SETTINGS={
 brandName:'EagleBytes',
 footerDescription:'Web design, software, AI agents, automation and digital marketing for businesses of every kind.',
 brandColor:'#c2410c',
 socialLinks:[{platform:'whatsapp',url:'https://wa.me/918910156533'}]
};
const SOCIAL_LABELS={instagram:'Instagram',linkedin:'LinkedIn',facebook:'Facebook',whatsapp:'WhatsApp',youtube:'YouTube',x:'X',tiktok:'TikTok',pinterest:'Pinterest'};
const SOCIAL_ICON_SHAPES={
 instagram:[['rect',{x:'3',y:'3',width:'18',height:'18',rx:'5'}],['circle',{cx:'12',cy:'12',r:'4'}],['circle',{cx:'18',cy:'6',r:'0.8',fill:'currentColor',stroke:'none'}]],
 linkedin:[['path',{d:'M7 9v12M7 5v.01M11 21v-7a4 4 0 0 1 8 0v7M11 11v10'}]],
 facebook:[['path',{d:'M14 8h4V4h-4a5 5 0 0 0-5 5v3H6v4h3v5h4v-5h4l1-4h-5V9a1 1 0 0 1 1-1z',fill:'currentColor',stroke:'none'}]],
 whatsapp:[['path',{d:'M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z'}],['path',{d:'M9 9c.4 2.2 2 3.8 4.2 4.5l-1-1 2 .8-.2 1.5c-3.8.8-8.8-3.4-8.2-7.2L9.3 7l.8 2z'}]],
 youtube:[['rect',{x:'3',y:'5',width:'18',height:'14',rx:'4'}],['path',{d:'m10 9 5 3-5 3z',fill:'currentColor',stroke:'none'}]],
 x:[['path',{d:'M5 4h4.2l9.8 16h-4.2L5 4Zm0 16 6.4-7.1M12.6 9.1 19 4'}]],
 tiktok:[['path',{d:'M14 4v10.2a3.2 3.2 0 1 1-3-3.2M14 4c.5 2.4 2.1 3.8 5 4'}]],
 pinterest:[['path',{d:'M12 3a9 9 0 0 0-3.3 17.4c-.1-1.5 0-3.3.4-4.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.9 0 1.3.7 1.3 1.5 0 .9-.6 2.2-.9 3.5-.3 1 .5 1.8 1.5 1.8 1.8 0 3.1-2.3 3.1-5 0-2.1-1.4-3.7-4-3.7-2.9 0-4.7 2.2-4.7 4.6 0 .8.2 1.4.6 1.9.2.2.2.3.1.6l-.2.7c-.1.2-.3.3-.5.2-1.3-.5-1.9-1.9-1.9-3.5 0-2.6 2.2-5.8 6.8-5.8 3.6 0 6 2.6 6 5.4 0 3.7-2 6.5-5 6.5-1 0-2-.6-2.3-1.2l-.7 2.7c-.4 1.5-1.1 3-1.8 4.1A9 9 0 1 0 12 3Z',fill:'currentColor',stroke:'none'}]]
};
const SVC=[["Web","Website Design & Development","Sites that load fast and convert.","Custom, responsive websites and online stores, designed around your brand and built for speed, accessibility and search. You work directly with the people designing and building the site.",["UI/UX design and brand-led visual direction","Responsive builds for mobile, tablet and desktop","CMS setup so your team can edit content","E-commerce with payments, shipping and tax","Performance, accessibility and on-page SEO basics","Hosting, launch support and handover"]],
["Software development","CRM Development","One place for every customer.","A custom CRM shaped around your sales process instead of the other way round. Capture leads, track every conversation and never miss a follow-up, with reports your managers can trust.",["Lead capture from website, forms and campaigns","Pipelines, tasks and follow-up reminders","Quotes, invoices and document storage","Role-based access and activity history","Dashboards and exportable reports","Migration from spreadsheets or your current tool"]],
["Software development","Order Booking App","Take orders and bookings around the clock.","Web and mobile apps that let customers order, book and pay without a phone call, with an admin panel that keeps your team in control.",["Product, service or menu catalogue","Slot, capacity and availability management","Online payments including UPI and cards","SMS, WhatsApp and email confirmations","Customer accounts and order history","Admin dashboard with daily and monthly reports"]],
["Software development","AI Agents","Assistants that do the work.","Custom AI agents that answer customers, qualify leads and complete tasks across your tools, with clear limits and a handover to a person when needed.",["Agents trained on your documents and FAQs","Website chat, WhatsApp and internal assistants","Lead qualification and appointment booking","Connections to your CRM, email and calendar","Human handoff, guardrails and conversation logs","Ongoing tuning based on real conversations"]],
["Software development","Automation","Remove the repetitive work.","We map your routine processes and connect your apps so data moves by itself. Less copying and pasting, fewer mistakes and more time for real work.",["Process mapping and a prioritised automation plan","Lead routing, approvals and notifications","Invoicing, reporting and data-entry workflows","API integrations between your existing tools","Scheduled jobs and monitoring with alerts","Documentation and training for your team"]],
["Growth","Digital Marketing","Reach the right people.","Strategy and execution across social, content, email and paid channels, tied to clear goals and reported every month in plain language.",["Brand positioning and channel strategy","Content calendar and creative production","Meta, Google and LinkedIn ad management","Email and WhatsApp campaigns","Conversion-focused landing pages","Analytics setup and monthly reporting"]],
["Growth","SEO & SEM","Be found when it matters.","Organic and paid search working together. SEO builds lasting visibility while SEM brings qualified visitors from day one.",["SEO: technical audit and site-health fixes","SEO: keyword research, on-page work and content","SEO: local SEO and Google Business Profile","SEM: Google Ads setup, keywords and ad copy","SEM: conversion tracking, bid management and testing","Transparent reports on rankings, traffic and leads"]]];
const PAL=[['#0f1d3a','#2d54d8'],['#f4b860','#c4561a'],['#17806d','#0a3d3b'],['#7b5bd6','#2b1a63'],['#d9544d','#6b1b2e'],['#5ab0e0','#1b4d7a'],['#14211f','#2b7a68'],['#1d2a4d','#9db4ff']];
const art=p=>{let n=0;for(const c of p.slug)n=(n*31+c.charCodeAt(0))>>>0;const[a,b]=PAL[n%PAL.length];return h('div',{class:'shot',style:`--a:${a};--b:${b}`},h('span',0,p.title),h('em'),h('b',0,p.title))};
const cover=(p,o={autoplay:true,loop:true})=>p.cover_url?h('img',{src:p.cover_url,alt:p.title,loading:'lazy',decoding:'async'}):p.cover?mediaEl(p.cover,{alt:p.title,...o}):art(p);
const app=document.getElementById('app'),navEl=document.getElementById('nav'),dropEl=document.getElementById('drop'),footEl=document.getElementById('foot');
let showCookieSettings=()=>{};
const GTM_ID=window.GTM_ID||'GTM-T7KT6JZ8';
const enquiryContext=window.EaglebytesAnalytics?.takeEnquiryContext();
if(enquiryContext!==null&&enquiryContext!==undefined)window.EAGLEBYTES_ENQUIRY_CONTEXT=enquiryContext;
function setAnalyticsConsent(allowed){
 if(window.EaglebytesAnalytics)window.EaglebytesAnalytics.setConsent(allowed);
 window.gtag('consent','update',{analytics_storage:allowed?'granted':'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 if(allowed)window.loadTagManager();
}
document.addEventListener('click',event=>{
 const link=event.target instanceof Element?event.target.closest('a[href]'):null;
 if(!link)return;
 const href=link.getAttribute('href')||'';
 const destination=new URL(href,location.href);
 const eventName=/^https?:\/\/wa\.me\//i.test(href)?'whatsapp_click':/^tel:/i.test(href)?'phone_click':/^mailto:/i.test(href)?'email_click':destination.origin===location.origin&&destination.pathname==='/'&&destination.hash==='#start'?'contact_cta_click':'';
 if(eventName)window.EaglebytesAnalytics?.track(eventName)
});
const closeDrop=()=>{dropEl.classList.remove('open');const b=document.getElementById('mb');b&&b.setAttribute('aria-expanded','false')};
function brandLogo(variant='light'){return h('a',{class:'logo',href:'/'},String(SITE_SETTINGS.brandName).toLowerCase()==='eaglebytes'?h('img',{src:variant==='dark'?'/eaglebytes-logo-dark.png':'/eaglebytes-logo-light.png',alt:'EagleBytes'}):SITE_SETTINGS.brandName)}
function drawNav(){const u=ME.user,L=[['/portfolio','Portfolio'],['/services','Services'],['/solutions','Solutions'],['/about','About'],['/pricing','Pricing']];
 navEl.replaceChildren(brandLogo('light'),
  h('ul',0,L.map(([l,t])=>h('li',{class:'hp'},h('a',{href:l},t))),...(u?[h('li',{class:'hp'},h('a',{href:'/account'},'Account'))]:[]),h('li',0,h('a',{class:'btn sm',href:'/#start'},'Request a quote ↗'))),
  h('button',{class:'menu',id:'mb','aria-label':'Menu','aria-expanded':'false','aria-controls':'drop',onclick:()=>{const o=dropEl.classList.toggle('open');document.getElementById('mb').setAttribute('aria-expanded',o)}},'☰'));
 const R=[['/','Home'],...L.map(([l,t])=>[l,t]),...(u?[['/account','Account']]:[]),...(u?.role==='admin'?[['/admin','Admin']]:[])];
 dropEl.replaceChildren(...R.map(([l,t],i)=>h('a',{class:'row',href:l},h('span',0,h('small',0,'0'+(i+1)),t),'→')),
  h('a',{class:'btn',href:'/#start'},'Request a quote ↗'));
 dropEl.onclick=e=>{if(e.target.closest('a'))closeDrop()}}
function drawMobileDock(){let dock=document.getElementById('mobile-dock');if(!dock){dock=h('nav',{id:'mobile-dock','aria-label':'Quick navigation'});document.body.append(dock)}
 const icon=shapes=>{const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
  for(const[tag,attrs]of shapes){const shape=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const[name,value]of Object.entries(attrs))shape.setAttribute(name,value);svg.append(shape)}return svg};
 const items=[['/','Home',PAGE==='home',icon([['path',{d:'M3 10.5 12 3l9 7.5M5 9.5V21h14V9.5M9 21v-7h6v7'}]])],
  ['/portfolio','Work',PAGE==='portfolio'||PAGE==='project',icon([['rect',{x:'4',y:'4',width:'16',height:'16',rx:'2'}],['path',{d:'M8 9h8M8 13h8M8 17h5'}]])],
  ['/services','Services',PAGE==='services',icon([['path',{d:'m12 3 1.7 6.2L20 11l-6.3 1.8L12 19l-1.7-6.2L4 11l6.3-1.8L12 3Z'}],['path',{d:'M19 15v5M16.5 17.5h5'}]])],
  ['/about','About',PAGE==='about',icon([['circle',{cx:'12',cy:'8',r:'3.5'}],['path',{d:'M4 21c.7-4 3.4-6 8-6s7.3 2 8 6'}]])]];
 dock.replaceChildren(...items.map(([href,label,current,image])=>h('a',{href,'aria-current':current?'page':false},image,h('span',0,label))))}
function drawMobileContactActions(){
 let actions=document.getElementById('mobile-contact-actions');
 if(!actions){actions=h('nav',{id:'mobile-contact-actions','aria-label':'Contact us'});document.body.append(actions)}
 const whatsapp=h('a',{class:'contact-float contact-float--whatsapp',href:'https://wa.me/918910156533',target:'_blank',rel:'noopener noreferrer',title:'Chat on WhatsApp','aria-label':'Chat on WhatsApp'},
  h('img',{src:'/whatsapp-svg.svg',alt:'','aria-hidden':'true'}));
 const phoneIcon=document.createElementNS('http://www.w3.org/2000/svg','svg');
 phoneIcon.setAttribute('viewBox','0 0 24 24');
 phoneIcon.setAttribute('aria-hidden','true');
 const phonePath=document.createElementNS('http://www.w3.org/2000/svg','path');
 phonePath.setAttribute('d','M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 19a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 3.08 4.18 2 2 0 0 1 5.08 2h3a2 2 0 0 1 2 1.72c.12.86.32 1.7.57 2.5a2 2 0 0 1-.45 2.11L9 9.5a16 16 0 0 0 5.5 5.5l1.17-1.2a2 2 0 0 1 2.11-.45c.8.25 1.64.45 2.5.57A2 2 0 0 1 22 16.92Z');
 phoneIcon.append(phonePath);
 const call=h('a',{class:'contact-float contact-float--call',href:'tel:+918910156533',title:'Call EagleBytes','aria-label':'Call EagleBytes'},phoneIcon);
 actions.replaceChildren(whatsapp,call);
}
function socialIcon(link){const shapes=SOCIAL_ICON_SHAPES[link.platform],label=SOCIAL_LABELS[link.platform];if(!shapes||!label)return null;
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
 for(const[tag,attrs]of shapes){const el=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const[name,value]of Object.entries(attrs))el.setAttribute(name,value);svg.append(el)}
 return h('a',{class:'social-link',href:link.url,target:'_blank',rel:'noopener noreferrer','aria-label':label},svg)}
function drawFoot(){footEl.replaceChildren(h('div',{class:'wrap'},
 h('div',{class:'foot'},
  h('div',{class:'foot-brand'},brandLogo('light'),h('p',0,SITE_SETTINGS.footerDescription),
   SITE_SETTINGS.socialLinks.length&&h('div',{class:'social-links','aria-label':'Social media'},...SITE_SETTINGS.socialLinks.map(socialIcon))),
  h('div',{class:'foot-col'},h('h4',0,'Explore'),h('a',{href:'/portfolio'},'Portfolio'),h('a',{href:'/solutions'},'Solutions'),h('a',{href:'/about'},'About'),h('a',{href:'/pricing'},'Pricing'),h('a',{href:ME.user?'/account':'/login'},ME.user?'Account':'Log in'),ME.user?.role==='admin'&&h('a',{href:'/admin'},'Admin')),
  h('div',{class:'foot-col'},h('h4',0,'Services'),h('a',{href:'/services#svc-1'},'Website design'),h('a',{href:'/services#svc-2'},'CRM development'),h('a',{href:'/services#svc-3'},'Booking apps'),h('a',{href:'/services#svc-4'},'AI agents'),h('a',{href:'/services#svc-5'},'Automation'),h('a',{href:'/services#svc-6'},'Digital marketing'),h('a',{href:'/services#svc-7'},'SEO & SEM')),
  h('div',{class:'foot-col foot-contact'},h('h4',0,'Contact'),h('a',{class:'foot-cta',href:'/#start'},'Start a project ↗'),h('a',{href:'mailto:hello@eaglebytes.in'},'hello@eaglebytes.in'),h('a',{href:'tel:+918910156533'},'+91 89101 56533'),h('span',0,'Kolkata, West Bengal, India',h('br'),'Working worldwide'))),
 h('div',{class:'legal'},h('span',0,'© '+new Date().getFullYear()+' '+SITE_SETTINGS.brandName+' Studio. All rights reserved.'),h('span',{class:'legal-links'},h('button',{class:'cookie-settings-link',type:'button',onclick:()=>showCookieSettings()},'Cookie settings'),h('a',{href:'/privacy-policy'},'Privacy Policy'),h('a',{href:'/terms-of-service'},'Terms of Service')))))}
function drawCookieConsent(){
 const key='eaglebytes-cookie-consent-v1';let choice=null,storageMessage='';
 try{const saved=localStorage.getItem(key);if(saved){const value=JSON.parse(saved);if(value&&value.version===1&&typeof value.analytics==='boolean')choice=value.analytics;else storageMessage='Your saved cookie choice could not be read. Please choose again.'}}
 catch{storageMessage='Your browser could not read saved cookie choices. Please choose again.'}
 window.dataLayer=window.dataLayer||[];
 window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
 window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 if(choice===true)setAnalyticsConsent(true);
 const bannerStatus=h('p',{class:'cookie-status','aria-live':'polite'},storageMessage),dialogStatus=h('p',{class:'cookie-status','aria-live':'polite'},storageMessage),analytics=h('input',{type:'checkbox',id:'cookie-analytics'});
 const banner=h('aside',{class:'cookie-banner','aria-label':'Cookie choices',hidden:choice!==null},
  h('h2',0,'Your privacy choices'),
  h('p',0,'If you allow optional analytics, Google Tag Manager may load Google Analytics and other analytics tags to measure page visits and interactions. They remain off until you choose, and you can change your choice in Cookie settings. ',h('a',{href:'/privacy-policy'},'Privacy policy')),
  h('div',{class:'cookie-actions'},
   h('button',{class:'btn',type:'button',onclick:()=>saveChoice(true)},'Accept all'),
   h('button',{class:'btn',type:'button',onclick:()=>saveChoice(false)},'Reject all'),
   h('button',{class:'cookie-customize',type:'button',onclick:openCookieSettings},'Customize choices')),
  bannerStatus);
 const dialog=h('section',{class:'cookie-dialog',role:'dialog','aria-modal':'true','aria-labelledby':'cookie-dialog-title',tabindex:'-1'},
  h('div',{class:'cookie-dialog-head'},h('h2',{id:'cookie-dialog-title'},'Customize your privacy choices'),h('button',{class:'cookie-close',type:'button','aria-label':'Close cookie settings',onclick:closeCookieSettings},'×')),
  h('div',{class:'cookie-choice'},h('div',0,h('b',0,'Essential'),h('p',0,'Required for basic site functions, including sign-in and security. These are always on.')),h('input',{type:'checkbox',checked:true,disabled:true,'aria-label':'Essential cookies are always on'})),
  h('label',{class:'cookie-choice',for:'cookie-analytics'},h('div',0,h('b',0,'Optional analytics'),h('p',0,'Google Tag Manager may load Google Analytics and other configured tags to measure page visits and interactions. They load only after you allow analytics.')),analytics),
  h('a',{href:'/privacy-policy'},'Read our Privacy policy'),
  h('div',{class:'cookie-dialog-actions'},
   h('button',{class:'btn',type:'button',onclick:()=>saveChoice(true)},'Accept all'),
   h('button',{class:'btn ghost',type:'button',onclick:()=>saveChoice(false)},'Reject all'),
   h('button',{class:'btn',type:'button',onclick:()=>saveChoice(analytics.checked)},'Save customized choices')),
  dialogStatus);
 const scrim=h('div',{class:'cookie-scrim',hidden:true,onclick:e=>{if(e.target===scrim)closeCookieSettings()}},dialog);
 let returnFocus=null;
 function setStatus(message){bannerStatus.textContent=message;dialogStatus.textContent=message}
 function saveChoice(allowAnalytics){try{localStorage.setItem(key,JSON.stringify({version:1,essential:true,analytics:allowAnalytics,savedAt:new Date().toISOString()}))}catch{setStatus('Your choice could not be saved. Please allow site storage and try again.');return}choice=allowAnalytics;setAnalyticsConsent(allowAnalytics);setStatus('');banner.hidden=true;scrim.hidden=true;if(returnFocus)returnFocus.focus()}
 function openCookieSettings(e){returnFocus=e?.currentTarget||document.activeElement;analytics.checked=choice===true;setStatus('');scrim.hidden=false;dialog.focus()}
 function closeCookieSettings(){scrim.hidden=true;if(returnFocus)returnFocus.focus()}
 showCookieSettings=openCookieSettings;
 document.addEventListener('keydown',e=>{
  if(scrim.hidden)return;
  if(e.key==='Escape'){closeCookieSettings();return}
  if(e.key==='Tab'){
   const items=[...dialog.querySelectorAll('button:not(:disabled),input:not(:disabled),a[href]')],first=items[0],last=items[items.length-1];
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
 });
 document.body.append(banner,scrim);
}
const updateDock=()=>{const work=PAGE==='home'&&document.getElementById('work'),probe=scrollY+innerHeight*.5,inWork=work&&probe>=work.offsetTop&&probe<work.offsetTop+work.offsetHeight;
 document.querySelectorAll('#mobile-dock a').forEach(a=>{const active=inWork?a.pathname==='/portfolio':a.pathname===(PAGE==='project'?'/portfolio':PAGE==='home'?'/':'/'+PAGE);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})};
const pos=()=>{const f=!HERO||scrollY>innerHeight*.7;navEl.classList.toggle('float',f);if(!f)closeDrop();updateDock()};
const lockedBadge=()=>h('span',{class:'badge'},'🔒 Subscribers');
function copyBtn(get){const b=h('button',{class:'btn ghost sm',onclick:async()=>{try{await navigator.clipboard.writeText(get());b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1500)}catch{b.textContent='Copy failed'}}},'Copy');return b}
function panel(title,text,locked,has,projectTitle,projectSlug,kind){if(!has)return null;
 if(!locked)return h('div',{class:'panel'},h('div',{class:'ph'},title,h('span',{style:'display:flex;gap:8px;align-items:center'},copyBtn(()=>text),h('a',{class:'btn ghost sm',href:`/api/projects/${encodeURIComponent(projectSlug)}/download/${kind}`},'Download .txt'))),h('pre',0,text));
 return h('div',{class:'panel'},h('div',{class:'ph'},title,'🔒'),h('div',{class:'lock'},h('div',{class:'fake','aria-hidden':'true'},'const project = build(idea);\nexport default function App() {\n  return render(project);\n}'),
  title==='Source code'
   ?[h('p',0,'Ask us about the source code for '+projectTitle+'.'),h('a',{class:'btn',href:'/?enquiry='+encodeURIComponent('I am interested in source-code packages for '+projectTitle+'. Please tell me about the one-website and three-website options.')+'#start'},'Enquire about this website')]
   :h('p',0,'Project prompts are not included in the source-code packages.')))}
const PG={
async portfolio(){document.title='Portfolio – EagleBytes';let d;
 try{d=await api('/projects')}catch(e){
  if(e.data&&e.data.fallback)d=e.data;
  else {
   const notice=document.getElementById('portfolio-notice');
   if(notice){notice.textContent=e.message;notice.setAttribute('role','alert');return}
   return app.replaceChildren(h('div',{class:'wrap empty'},e.message,' ',h('a',{href:'/'},'Back to home')))
  }
 }
 const cats=['All',...new Set(d.projects.map(p=>p.category).filter(Boolean))];let cur='All';
 const serverRendered=Boolean(document.querySelector('[data-server-rendered-page="portfolio"]'));
 const results=document.getElementById('portfolio-results');
 const f=document.getElementById('portfolio-filters')||h('div',{class:'filters',role:'group','aria-label':'Filter by category'});
 const g=document.getElementById('portfolio-grid')||h('div',{class:'grid'});
 const notice=document.getElementById('portfolio-notice')||h('p',{class:'work-notice','aria-live':'polite'});
 const draw=()=>{f.replaceChildren(...cats.map(c=>h('button',{'aria-pressed':String(c===cur),onclick:()=>{cur=c;draw()}},c,h('sup',0,' '+(c==='All'?d.projects.length:d.projects.filter(p=>p.category===c).length)))));
  const L=d.projects.filter(p=>cur==='All'||p.category===cur);g.replaceChildren(...(L.length?L.map(p=>{
   const live=p.demo_url||p.live_url,detail=d.fallback&&p.demo_url?p.demo_url:'/project/'+p.slug;let address='';
   if(live)try{const u=new URL(live,location.origin);address=(live.startsWith('/')?'eaglebytes.in':u.hostname.replace(/^www\./,''))+u.pathname.replace(/\/$/,'')}catch{}
   const index=String(d.projects.indexOf(p)+1).padStart(2,'0');
   return h('article',{class:'card portfolio-card'},
    h('a',{class:'portfolio-cover',href:detail,'aria-label':d.fallback?'Open '+p.title+' demo':'View '+p.title+' project details'},h('div',{class:'box'},cover(p,{autoplay:false,loop:true,previewOnHover:true}),address&&h('span',{class:'url-chip'},address))),
    h('div',{class:'portfolio-meta'},h('div',{class:'portfolio-copy'},h('a',{class:'portfolio-title',href:detail},h('small',0,index),h('h3',0,p.title)),h('p',0,p.summary||p.category||'Website')),
     h('a',{class:'portfolio-arrow',href:live||detail,target:live&&!p.demo_url?'_blank':null,rel:live&&!p.demo_url?'noopener noreferrer':null,'aria-label':p.demo_url?'Open '+p.title+' demo':live?'Open '+p.title+' live website':'View '+p.title+' project details'},'↗'))
   )}):[h('div',{class:'empty'},'No projects found.')]))};
 if(d.fallback)notice.textContent='Live project data is temporarily unavailable; these saved published projects link to available demos.';
 if(d.projects.length){
  draw();
  if(serverRendered&&results)results.replaceChildren(notice,f,g);
  else app.replaceChildren(h('div',{class:'wrap portfolio-wrap'},h('div',{class:'pagehead portfolio-head'},h('h1',0,'Portfolio.'),h('p',{class:'muted'},d.fallback?'Saved published projects. Open a demo to explore it.':'Open a website. Explore it for yourself.')),notice,f,g))
 }else{
  const empty=h('div',{class:'portfolio-empty'},h('h2',0,'Our portfolio is being prepared.'),h('p',0,'We are preparing our project stories. In the meantime, explore our services or tell us what you need.'),h('div',{class:'portfolio-empty-actions'},h('a',{class:'btn',href:'/services'},'Explore services →'),h('a',{class:'link',href:'/#start'},'Start a project →')));
  if(serverRendered&&results)results.replaceChildren(empty);
  else app.replaceChildren(h('div',{class:'wrap portfolio-wrap'},h('div',{class:'pagehead portfolio-head'},h('h1',0,'Portfolio.')),empty))
 }
 window.EaglebytesAnalytics?.track('portfolio_view')},
async project(){const slug=decodeURIComponent(location.pathname.split('/').pop());let p;
 const serverPage=document.querySelector('[data-server-rendered-page="project"]');
 if(serverPage&&window.EAGLEBYTES_INITIAL_PROJECT){
  p=window.EAGLEBYTES_INITIAL_PROJECT;
  let protectedContentError=null;
  if(ME.user&&(ME.user.role==='admin'||ME.sub)){
   try{p=await api('/projects/'+encodeURIComponent(slug))}
   catch(error){protectedContentError=error;console.error('Protected project content could not be refreshed:',error)}
  }
  document.title=p.title+' – EagleBytes';
  const view=document.getElementById('project-media'),thumbs=document.getElementById('project-thumbs'),access=document.getElementById('project-access');
  const media=Array.isArray(p.media)?p.media:[];
  const show=i=>{const item=media[i],continuous=p.slug==='trimurti-dham'&&item?.kind==='video';view.replaceChildren(item?mediaEl(item,{controls:!continuous,loadOnView:!continuous,autoplay:continuous,loop:continuous,alt:p.title}):art(p));[...thumbs.children].forEach((button,index)=>button.classList.toggle('on',i===index))};
  media.forEach((item,index)=>{const thumb=item.kind==='video'?h('img',{src:item.optimization?.poster?.url||'/media/video-poster-placeholder.svg',alt:'',loading:'lazy',decoding:'async'}):mediaEl(item,{alt:p.title});thumbs.append(h('button',{type:'button','aria-label':'Show media '+(index+1),onclick:()=>show(index)},thumb))});
  show(0);
  const panels=[
   panel('Source code',p.source_code,p.locked,p.has_source,p.title,p.slug,'source'),
   panel('Prompt',p.prompt,p.locked,p.has_prompt,p.title,p.slug,'prompt'),
   p.has_archive&&(p.locked?h('div',{class:'panel'},h('div',{class:'ph'},'Project ZIP','🔒'),h('div',{class:'lock'},h('p',0,'Subscribe to download this project ZIP.'))):h('a',{class:'btn ghost',href:`/api/projects/${encodeURIComponent(p.slug)}/download/archive`},'Download project ZIP'))
  ].filter(Boolean);
  if(protectedContentError)panels.push(h('p',{class:'msg','role':'alert'},'Your account-only project content could not be refreshed. The public project details are still available.'));
  access.replaceChildren(...panels);
  return;
 }
 try{p=await api('/projects/'+encodeURIComponent(slug))}catch(e){return app.replaceChildren(h('div',{class:'wrap empty'},e.message,' ',h('a',{href:'/portfolio'},'Back to portfolio')))}
 document.title=p.title+' – EagleBytes';const view=h('div',{class:'view'}),thumbs=h('div',{class:'thumbs'});
 const show=i=>{const m=p.media[i],continuous=p.slug==='trimurti-dham'&&m?.kind==='video';view.replaceChildren(m?mediaEl(m,{controls:!continuous,loadOnView:!continuous,autoplay:continuous,loop:continuous,alt:p.title}):h('div',{style:'height:100%'},art(p)));[...thumbs.children].forEach((b,j)=>b.classList.toggle('on',i===j))};
 p.media.forEach((m,i)=>{const thumb=m.kind==='video'?h('img',{src:m.optimization?.poster?.url||'/media/video-poster-placeholder.svg',alt:'',loading:'lazy',decoding:'async'}):mediaEl(m,{alt:p.title});thumbs.append(h('button',{type:'button','aria-label':'Show media '+(i+1),onclick:()=>show(i)},thumb))});show(0);
 app.replaceChildren(h('div',{class:'wrap'},h('div',{class:'detail'},h('div',0,view,p.media.length>1&&thumbs),
  h('div',{class:'info'},h('a',{href:'/portfolio',class:'muted'},'← All projects'),h('div',{class:'cat',style:'margin-top:14px'},p.category||'Project'),h('h1',0,p.title),h('p',{class:'muted'},p.summary),h('div',{class:'desc'},p.description),
   p.demo_url&&h('a',{class:'btn',href:p.demo_url,target:'_blank',rel:'noopener noreferrer'},'Open live demo ↗'),
   p.live_url&&!p.demo_url&&h('a',{class:'btn ghost',href:p.live_url,target:'_blank',rel:'noopener noreferrer'},'Open live project ↗'),
   panel('Source code',p.source_code,p.locked,p.has_source,p.title,p.slug,'source'),panel('Prompt',p.prompt,p.locked,p.has_prompt,p.title,p.slug,'prompt'),
   p.has_archive&&(p.locked?h('div',{class:'panel'},h('div',{class:'ph'},'Project ZIP','🔒'),h('div',{class:'lock'},h('p',0,'Subscribe to download this project ZIP.'))):h('a',{class:'btn ghost',href:`/api/projects/${encodeURIComponent(p.slug)}/download/archive`},'Download project ZIP'))))))},
pricing(){window.EaglebytesAnalytics?.track('pricing_view')},
login(){authForm(false)},register(){authForm(true)},
account(){if(!ME.user){location.href='/login';return}document.title='Account – EagleBytes';
 app.replaceChildren(h('div',{class:'form'},h('h2',0,'Account'),h('p',0,ME.user.name||ME.user.email),h('p',{class:'muted'},ME.user.email),h('p',0,ME.sub?'Subscription active until '+fmt(ME.sub.ends_at):'No active subscription.'),
  h('a',{class:'btn',href:'/pricing'},ME.sub?'Extend':'View plans'),' ',ME.user.role==='admin'&&h('a',{class:'btn ghost',href:'/admin'},'Admin'),' ',h('button',{class:'btn ghost',onclick:async()=>{await api('/logout',{method:'POST',body:{}});location.href='/'}},'Log out')))},
services(){document.title='Services – EagleBytes';const L=h('div'),J=h('div',{class:'jump',role:'group','aria-label':'Jump to a service'});
 SVC.forEach((d,i)=>{L.append(h('article',{class:'sv',id:'svc-'+(i+1)},h('div',0,h('span',{class:'nn'},h('b',0,'0'+(i+1)),d[0]),h('h3',0,d[1]),h('div',{class:'tg'},d[2]),h('p',0,d[3]),h('a',{class:'btn',href:'/#start'},'Request a quote ↗')),h('ul',0,h('small',0,'What is included'),d[4].map(x=>h('li',0,x)))));
  J.append(h('button',{type:'button',onclick:()=>document.getElementById('svc-'+(i+1)).scrollIntoView({behavior:'smooth'})},d[1]))});
  const serverPage=document.querySelector('[data-server-rendered-page="services"]');
  if(serverPage){
   document.getElementById('services-interactive-top').replaceChildren(J,L);
   document.getElementById('services-interactive-bottom').replaceChildren(h('div',{class:'pcta'},h('a',{class:'btn',href:'/#start'},'Request a quote ↗'),h('a',{class:'link',href:'mailto:hello@eaglebytes.in'},'hello@eaglebytes.in')));
   window.EaglebytesAnalytics?.track('service_view');return
  }
  const links=h('section',{class:'service-detail-links','aria-labelledby':'service-detail-links-title'},h('h2',{id:'service-detail-links-title'},'Explore a specific service'),
   h('div',{class:'service-link-grid'},...(window.SERVICE_DETAIL_PAGES||[]).map(({name,slug})=>h('a',{class:'service-link-card',href:'/services/'+slug},h('h3',0,name),h('span',0,'View service details →')))));
  app.replaceChildren(h('div',{class:'wrap'},h('div',{class:'pagehead'},h('h1',0,'Services.')),h('p',{class:'lead'},'Websites, custom software, AI and marketing from one studio. Pick a single service or combine them. Every project starts with a short call and a written quote.'),J,L,links,h('div',{class:'pcta'},h('a',{class:'btn',href:'/#start'},'Request a quote ↗'),h('a',{class:'link',href:'mailto:hello@eaglebytes.in'},'hello@eaglebytes.in'))));
  window.EaglebytesAnalytics?.track('service_view')},
solutions(){window.EaglebytesAnalytics?.track('solutions_view')}}
function authForm(reg){document.title=(reg?'Create account':'Log in')+' – EagleBytes';const msg=h('p',{class:'msg'}),em=h('input',{class:'i',type:'email',id:'em',autocomplete:'email',required:true}),pw=h('input',{class:'i',type:'password',id:'pw',autocomplete:reg?'new-password':'current-password',required:true,minlength:8}),nm=h('input',{class:'i',id:'nm',autocomplete:'name'});
 const b=h('button',{class:'btn',style:'width:100%;margin-top:20px',type:'submit'},reg?'Create account':'Log in');
 app.replaceChildren(h('form',{class:'form',onsubmit:async e=>{e.preventDefault();b.disabled=true;msg.textContent='';try{await api(reg?'/register':'/login',{method:'POST',body:{email:em.value,password:pw.value,name:nm.value}});location.href='/'}catch(x){msg.textContent=x.message;b.disabled=false}}},
  h('h2',0,reg?'Create account':'Log in'),reg&&[h('label',{class:'f',for:'nm'},'Name'),nm],h('label',{class:'f',for:'em'},'Email'),em,h('label',{class:'f',for:'pw'},'Password'),pw,b,msg,
  h('p',{class:'muted',style:'font-size:14px;margin-top:16px'},reg?'Already registered? ':'New here? ',h('a',{href:reg?'/login':'/register'},reg?'Log in':'Create an account'))))}
function loadScript(src){return new Promise((ok,no)=>{if(window.Razorpay)return ok();const s=h('script',{src});s.onload=ok;s.onerror=()=>no(new Error('Could not load the payment window'));document.head.append(s)})}
async function subscribe(plan,btn,msg){if(!ME.user){location.href='/login';return}btn.disabled=true;msg.textContent='';
 try{const o=await api('/subscribe',{method:'POST',body:{plan}});if(o.demo){location.reload();return}
  await loadScript('https://checkout.razorpay.com/v1/checkout.js');
  new Razorpay({key:o.key,order_id:o.order_id,amount:o.amount,currency:'INR',name:o.name,description:o.description,prefill:{email:o.email},
   handler:async r=>{try{await api('/subscribe/verify',{method:'POST',body:r});location.reload()}catch(e){msg.textContent=e.message}},modal:{ondismiss:()=>btn.disabled=false}}).open()
 }catch(e){msg.textContent=e.message;btn.disabled=false}}
const ready=(async()=>{try{SITE_SETTINGS=await api('/site-settings');document.documentElement.style.setProperty('--blue',SITE_SETTINGS.brandColor)}catch(error){console.warn('Website branding settings could not be loaded:',error.message)}
 try{ME=await api('/me')}catch{}drawNav();drawMobileDock();drawMobileContactActions();drawFoot();drawCookieConsent();pos();addEventListener('scroll',pos,{passive:true});
 if(PAGE==='service-detail')window.EaglebytesAnalytics?.track('service_view');
 if(PG[PAGE])try{await PG[PAGE]()}catch(e){app.replaceChildren(h('div',{class:'wrap empty'},e.message))}})();
