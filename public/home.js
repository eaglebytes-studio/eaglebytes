(function(){
const heroVideo=document.querySelector('.mhero video'),heroSound=document.getElementById('heroSound');
if(heroVideo&&heroSound)heroSound.addEventListener('click',()=>{heroVideo.muted=!heroVideo.muted;heroSound.setAttribute('aria-pressed',String(!heroVideo.muted));heroSound.textContent=heroVideo.muted?'Turn sound on':'Turn sound off';if(heroVideo.paused)window.EaglebytesMedia.play(heroVideo)});
const sel=document.getElementById('work'),tr=document.getElementById('track'),mobile=matchMedia('(max-width: 700px)');let sl=[],P=[],N=0,last=-1,observer;
const pad=n=>(n<10?'0':'')+n,$=i=>document.getElementById(i);
function setCap(i){const p=P[i],a=$('capl'),v=$('capv'),live=p.demo_url||p.live_url;$('capn').replaceChildren(h('b',0,pad(i+1)),p.category||'Project');$('capt').textContent=p.title;$('capd').textContent=p.summary||'';
 a.href=p.fallback&&p.demo_url?p.demo_url:'/project/'+p.slug;a.textContent=p.fallback&&p.demo_url?'View project demo ↗':'Project details →';v.hidden=!live||p.fallback;if(live){v.href=live;v.textContent=p.demo_url?'Open live demo ↗':'Open live project ↗'}}
function prog(){const t=sel.offsetHeight-innerHeight;return t>0?Math.min(1,Math.max(0,-sel.getBoundingClientRect().top/t)):0}
function slide(){if(!N||mobile.matches)return;const p=prog(),w=sl[0].offsetWidth,gap=parseFloat(getComputedStyle(tr).columnGap)||0,step=w+gap,vw=innerWidth,x=(vw-w)/2-p*(N-1)*step;
 tr.style.transform='translate3d('+x+'px,0,0)';
 for(let i=0;i<N;i++){const d=(x+i*step+w/2-vw/2)/step,a=Math.max(-1.6,Math.min(1.6,d)),k=Math.min(1,Math.abs(a));sl[i].style.transform='rotateY('+(-a*24)+'deg) scale('+(1-k*.06)+')';sl[i].style.filter='brightness('+(1-k*.12)+')'}
 const k=N>1?Math.round(p*(N-1)):0;if(k!==last){last=k;setCap(k)}}
function setLayout(){if(!N)return;if(mobile.matches){sel.style.height='auto';tr.style.transform='';sl.forEach(s=>{s.style.transform='';s.style.filter=''});if(observer)observer.disconnect();observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){const i=sl.indexOf(e.target);if(i!==last){last=i;setCap(i)}}},{root:tr.parentElement,threshold:.65});sl.forEach(s=>observer.observe(s))}else{if(observer)observer.disconnect();sel.style.height=(100+N*85)+'vh';slide()}}
ready.then(async()=>{
 let L=[],loadError=null,degraded=false;
 try{const response=await api('/projects');L=response.projects;degraded=response.fallback===true}
 catch(e){if(e.data&&e.data.fallback){L=e.data.projects;degraded=true}else loadError=e}
 let F=L.filter(p=>p.featured).sort((a,b)=>(a.sort||0)-(b.sort||0)||b.id-a.id);if(!F.length)F=L.slice(0,7);P=F.slice(0,8);
 N=P.length;
 if(loadError){
  sel.style.height='auto';
  sel.replaceChildren(h('div',{class:'wrap work-empty'},h('span',{class:'eyebrow'},'Selected work'),h('h2',0,'Our work could not be loaded.'),h('p',0,'Please check your connection and try again.'),h('button',{class:'btn',type:'button',onclick:()=>location.reload()},'Try again')));
 }else if(N){
  if(degraded){const cap=sel.querySelector('.cap');if(cap)cap.after(h('p',{class:'work-notice','aria-live':'polite'},'Showing saved published projects while the live portfolio service is unavailable.'))}
  sl=P.map(p=>{const live=p.demo_url||p.live_url;return h('a',{class:'slide',href:live||'/project/'+p.slug,target:live&&!p.demo_url?'_blank':null,rel:live&&!p.demo_url?'noopener noreferrer':null,'aria-label':p.demo_url?'Open '+p.title+' live demo':live?'Open '+p.title+' live website':'View '+p.title+' project details'},cover(p,{autoplay:false,loop:true,previewOnHover:true}))});tr.replaceChildren(...sl);
  let t=false;addEventListener('scroll',()=>{if(!t){t=true;requestAnimationFrame(()=>{slide();t=false})}},{passive:true});addEventListener('resize',setLayout);setLayout();
 }else{
  sel.style.height='auto';
  sel.replaceChildren(h('div',{class:'wrap work-empty'},h('span',{class:'eyebrow'},'Selected work'),h('h2',0,'Project stories are on the way.'),h('p',0,'We are preparing the portfolio. Tell us what you want to build.'),h('a',{class:'btn',href:'#start'},'Start a project ↗')));
 }
 const msg=$('ok'),btn=$('send'),contactForm=document.querySelector('.formcard');let formStarted=false;
 const markFormStarted=()=>{if(formStarted)return;formStarted=true;window.EaglebytesAnalytics?.track('form_start')};
 contactForm?.addEventListener('input',markFormStarted);
 contactForm?.addEventListener('change',markFormStarted);
 btn.onclick=async()=>{msg.className='msg';msg.textContent='';btn.disabled=true;
  try{await api('/contact',{method:'POST',body:{name:$('f1').value,email:$('f2').value,phone:$('f5').value,website:$('f6').value,website_confirm:$('hp').value,budget:$('f3').value,timeline:$('f7').value,message:$('f4').value,
   services:[...document.querySelectorAll('#chips input:checked')].map(x=>x.value)}});
   window.EaglebytesAnalytics?.track('form_submit');window.EaglebytesAnalytics?.track('generate_lead');
   msg.className='msg ok';msg.textContent='Thank you. We have your enquiry and will reply within one working day.';['f1','f2','f5','f6','f4','hp'].forEach(i=>$(i).value='');document.querySelectorAll('#chips input').forEach(x=>x.checked=false)}
  catch(e){msg.textContent=e.message;if(e.status===503)msg.append(' ',h('a',{href:'mailto:hello@eaglebytes.in'},'Email us'))}btn.disabled=false};
 const enquiry=new URLSearchParams(location.search).get('enquiry');
 if(enquiry)$('f4').value=enquiry;
 if(location.hash==='#start'||enquiry)setTimeout(()=>$('start').scrollIntoView(),50)});
})();
