const app=document.getElementById('app'),nav=document.getElementById('nav');let me={user:null,sub:null};
const go=p=>{location.hash='#/'+p};
async function loadMe(){try{me=await api('/me')}catch{me={user:null,sub:null}}}
function drawNav(){nav.replaceChildren(h('a',{class:'logo',href:'#/'},'Eagle',h('b',0,'bytes')),h('nav',{class:'m'},
 h('a',{href:'#/'},'Projects'),h('a',{href:'#/pricing'},'Pricing'),me.user?.role==='admin'&&h('a',{href:'/admin'},'Admin'),
 me.user?h('a',{href:'#/account'},'Account'):h('a',{class:'btn sm',href:'#/login'},'Log in')))}
const lockedBadge=()=>h('span',{class:'badge'},'🔒 Subscribers');
async function home(){document.title='Eaglebytes Projects';const grid=h('div',{class:'grid'}),status=h('p',{class:'work-notice','aria-live':'polite'}),inp=h('input',{class:'search',type:'search',placeholder:'Search projects…','aria-label':'Search projects'});
 const draw=async()=>{
  let d;
  try{d=await api('/projects?q='+encodeURIComponent(inp.value))}
  catch(e){if(e.data&&e.data.fallback)d=e.data;else{status.textContent='Projects could not be loaded: '+e.message;grid.replaceChildren();return}}
  status.textContent=d.fallback?'Showing saved published projects while the live portfolio service is unavailable.':'';
  grid.replaceChildren(...(d.projects.length?d.projects.map(p=>h('a',{class:'card',href:d.fallback&&p.demo_url?p.demo_url:'#/p/'+p.slug},
   h('div',{class:'box'},p.cover?mediaEl(p.cover,{alt:p.title,autoplay:true,loop:true}):p.cover_url?h('img',{src:p.cover_url,alt:p.title,loading:'lazy',decoding:'async'}):null,d.locked&&lockedBadge()),
   h('div',{class:'meta'},h('small',0,p.category||'Project'),h('h3',0,p.title),h('p',0,p.summary)))):[h('div',{class:'empty'},'No projects found.')]))
 };
 let t;inp.oninput=()=>{clearTimeout(t);t=setTimeout(draw,200)};
 app.replaceChildren(h('div',{class:'wrap'},h('section',{class:'hero'},h('h1',0,'Projects, source code and prompts.'),h('p',0,'Browse everything we have built. Subscribers can open the full source code and the prompts behind each project.'),inp),status,grid));await draw()}
function copyBtn(get){const b=h('button',{class:'btn ghost sm',onclick:async()=>{try{await navigator.clipboard.writeText(get());b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1500)}catch{b.textContent='Copy failed'}}},'Copy');return b}
function panel(title,text,locked,has){if(!has)return null;
 if(!locked)return h('div',{class:'panel'},h('div',{class:'ph'},title,copyBtn(()=>text)),h('pre',0,text));
 return h('div',{class:'panel'},h('div',{class:'ph'},title,'🔒'),h('div',{class:'lock'},h('div',{class:'fake','aria-hidden':'true'},'const project = build(idea);\nexport default function App() {\n  return render(project);\n}'),
  h('p',0,'Subscribe to unlock the '+title.toLowerCase()+'.'),h('a',{class:'btn',href:me.user?'#/pricing':'#/login'},me.user?'View plans':'Log in to subscribe')))}
async function detail(slug){let p;try{p=await api('/projects/'+encodeURIComponent(slug))}catch(e){return app.replaceChildren(h('div',{class:'wrap empty'},e.message,' ',h('a',{href:'#/'},'Back to projects')))}
 document.title=p.title+' – Eaglebytes';const view=h('div',{class:'view'}),thumbs=h('div',{class:'thumbs'});
 const show=i=>{const m=p.media[i];view.replaceChildren(m?mediaEl(m,{controls:true,alt:p.title}):h('div',{class:'empty',style:'color:#fff;padding:30px'},'No media yet'));[...thumbs.children].forEach((b,j)=>b.classList.toggle('on',i===j))};
 p.media.forEach((m,i)=>thumbs.append(h('button',{type:'button','aria-label':'Show media '+(i+1),onclick:()=>show(i)},mediaEl(m))));show(0);
 app.replaceChildren(h('div',{class:'wrap'},h('div',{class:'detail'},h('div',0,view,p.media.length>1&&thumbs),
  h('div',{class:'info'},h('a',{href:'#/',class:'muted'},'← All projects'),h('div',{class:'cat',style:'margin-top:14px'},p.category||'Project'),h('h1',0,p.title),h('p',{class:'muted'},p.summary),h('div',{class:'desc'},p.description),
   p.live_url&&h('a',{class:'btn',href:p.live_url,target:'_blank',rel:'noopener noreferrer'},'Open live project ↗'),
   panel('Source code',p.source_code,p.locked,p.has_source),panel('Prompt',p.prompt,p.locked,p.has_prompt)))))}
async function pricing(){document.title='Pricing – Eaglebytes';const d=await api('/plans'),box=h('div',{class:'plans'}),msg=h('p',{class:'msg'});
 const active=me.sub&&h('p',{class:'msg ok'},'Your subscription is active until '+fmt(me.sub.ends_at)+'. Subscribing again extends it.');
 for(const p of d.plans){const b=h('button',{class:'btn',onclick:()=>subscribe(p.id,b,msg)},'Subscribe');
  box.append(h('div',{class:'plan'+(p.id==='yearly'?' best':'')},h('h3',0,p.label),h('div',{class:'pr'},inr(p.amount/100),h('small',0,' / '+(p.id==='yearly'?'year':'month'))),
  h('ul',0,h('li',0,'Full source code for every project'),h('li',0,'Ready-to-use prompts'),h('li',0,'New projects added regularly')),b))}
 app.replaceChildren(h('div',{class:'wrap'},h('section',{class:'hero'},h('h1',0,'Unlock the code.'),h('p',0,'One subscription opens the source code and prompts for every project.'),active),box,msg,d.demo&&h('p',{class:'muted'},'Demo payments are on: subscribing is free for testing.')))}
function loadScript(src){return new Promise((ok,no)=>{if(window.Razorpay)return ok();const s=h('script',{src});s.onload=ok;s.onerror=()=>no(new Error('Could not load the payment window'));document.head.append(s)})}
async function subscribe(plan,btn,msg){if(!me.user)return go('login');btn.disabled=true;msg.textContent='';msg.className='msg';
 try{const o=await api('/subscribe',{method:'POST',body:{plan}});
  if(o.demo){await loadMe();drawNav();msg.className='msg ok';msg.textContent='Subscription activated.';return pricing()}
  await loadScript('https://checkout.razorpay.com/v1/checkout.js');
  new Razorpay({key:o.key,order_id:o.order_id,amount:o.amount,currency:'INR',name:o.name,description:o.description,prefill:{email:o.email},
   handler:async r=>{try{await api('/subscribe/verify',{method:'POST',body:r});await loadMe();drawNav();pricing()}catch(e){msg.textContent=e.message}},modal:{ondismiss:()=>btn.disabled=false}}).open()
 }catch(e){msg.textContent=e.message}finally{btn.disabled=false}}
function authForm(reg){document.title=(reg?'Create account':'Log in')+' – Eaglebytes';const msg=h('p',{class:'msg'}),em=h('input',{class:'i',type:'email',id:'em',autocomplete:'email',required:true}),pw=h('input',{class:'i',type:'password',id:'pw',autocomplete:reg?'new-password':'current-password',required:true,minlength:8}),nm=h('input',{class:'i',id:'nm',autocomplete:'name'});
 const b=h('button',{class:'btn',style:'width:100%;margin-top:20px',type:'submit'},reg?'Create account':'Log in');
 const f=h('form',{class:'form',onsubmit:async e=>{e.preventDefault();b.disabled=true;msg.textContent='';try{await api(reg?'/register':'/login',{method:'POST',body:{email:em.value,password:pw.value,name:nm.value}});await loadMe();drawNav();go('')}catch(x){msg.textContent=x.message}b.disabled=false}},
  h('h2',0,reg?'Create account':'Log in'),reg&&[h('label',{class:'f',for:'nm'},'Name'),nm],h('label',{class:'f',for:'em'},'Email'),em,h('label',{class:'f',for:'pw'},'Password'),pw,b,msg,
  h('p',{class:'muted',style:'font-size:14px;margin-top:16px'},reg?'Already registered? ':'New here? ',h('a',{href:'#/'+(reg?'login':'register')},reg?'Log in':'Create an account')));
 app.replaceChildren(f)}
function account(){if(!me.user)return go('login');document.title='Account – Eaglebytes';
 app.replaceChildren(h('div',{class:'form'},h('h2',0,'Account'),h('p',0,me.user.name||me.user.email),h('p',{class:'muted'},me.user.email),
  h('p',0,me.sub?'Subscription active until '+fmt(me.sub.ends_at):'No active subscription.'),h('a',{class:'btn',href:'#/pricing'},me.sub?'Extend':'View plans'),' ',
  h('button',{class:'btn ghost',onclick:async()=>{await api('/logout',{method:'POST',body:{}});await loadMe();drawNav();go('')}},'Log out')))}
async function route(){const[a,b]=location.hash.slice(2).split('/');window.scrollTo(0,0);
 try{if(a==='p'&&b)await detail(b);else if(a==='pricing')await pricing();else if(a==='login')authForm(false);else if(a==='register')authForm(true);else if(a==='account')account();else await home()}
 catch(e){app.replaceChildren(h('div',{class:'wrap empty'},e.message))}}
addEventListener('hashchange',route);loadMe().then(()=>{drawNav();route()});
