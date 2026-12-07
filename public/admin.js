const root=document.getElementById('root');let tab='dash',edit=null;
const MAXMB=300,MAX_ARCHIVE_BYTES=10*1048576;
const SOCIAL_PLATFORMS=[['instagram','Instagram'],['linkedin','LinkedIn'],['facebook','Facebook'],['whatsapp','WhatsApp'],['youtube','YouTube'],['x','X'],['tiktok','TikTok'],['pinterest','Pinterest']];
async function boot(){let m;try{m=await api('/me')}catch{}if(m?.user?.role==='admin')return shell();login(m?.user?'This account is not an admin.':'')}
function login(err){const msg=h('p',{class:'msg','aria-live':'polite'},err||''),em=h('input',{class:'i',type:'email',id:'e',required:true,autocomplete:'username'}),pw=h('input',{class:'i',type:'password',id:'p',required:true,autocomplete:'current-password'});
 root.replaceChildren(h('main',{class:'admin-auth'},
  h('section',{class:'admin-auth-intro'},h('a',{class:'logo',href:'/'},h('img',{src:'/eaglebytes-logo-light.png',alt:'Eaglebytes'})),h('span',{class:'admin-auth-kicker'},'STUDIO ADMIN'),
   h('h1',0,'Your workspace, in control.'),h('p',0,'Manage projects, subscriptions and client enquiries from one secure dashboard.'),
   h('div',{class:'admin-auth-note'},h('span',0,'EAGLEBYTES'),h('span',0,'Kolkata · Working worldwide'))),
  h('section',{class:'admin-auth-panel'},h('a',{class:'admin-back',href:'/'},'← Back to site'),
   h('form',{class:'form admin-login-form',onsubmit:async e=>{e.preventDefault();try{await api('/login',{method:'POST',body:{email:em.value,password:pw.value}});const m=await api('/me');if(m.user?.role!=='admin'){await api('/logout',{method:'POST',body:{}});throw new Error('This account is not an admin.')}shell()}catch(x){msg.textContent=x.message}}},
    h('span',{class:'admin-kicker'},'ADMINISTRATOR ACCESS'),h('h2',0,'Welcome back.'),h('p',{class:'muted admin-login-copy'},'Sign in with your admin account to continue.'),
    h('label',{class:'f',for:'e'},'Email address'),em,h('label',{class:'f',for:'p'},'Password'),pw,
    h('button',{class:'btn admin-login-submit',type:'submit'},'Sign in to dashboard'),msg))))}
function shell(){const main=h('main',{class:'main',id:'main'});const T=[['dash','Dashboard'],['projects','Projects'],['users','Users & subscriptions'],['enq','Enquiries'],['settings','Website settings']];
 const side=h('aside',{class:'side'},h('div',{class:'side-brand'},h('a',{class:'logo',href:'/admin'},h('img',{src:'/eaglebytes-logo-light.png',alt:'Eaglebytes'})),h('span',{class:'side-kicker'},'STUDIO ADMIN')),
  h('nav',{class:'side-nav','aria-label':'Admin sections'},...T.map(([k,l],i)=>h('button',{type:'button',class:tab===k?'on':'',onclick:()=>{tab=k;edit=null;shell()}},h('span',{class:'side-nav-index'},'0'+(i+1)),h('span',0,l)))),
  h('div',{class:'side-footer'},h('a',{href:'/',class:'side-link'},'View site ↗'),
   h('button',{class:'side-logout',onclick:async()=>{await api('/logout',{method:'POST',body:{}});boot()}},'Sign out')));
 root.replaceChildren(h('div',{class:'adm'},side,main));({dash,projects,users,enq,settings:siteSettings})[tab](main).catch(e=>main.replaceChildren(h('p',{class:'msg'},e.message)))}
async function dash(m){const s=await api('/admin/stats'),cards=[['Projects',s.projects,'In your workspace'],['Users',s.users,'Registered accounts'],['Active subscribers',s.subscribers,'With current access'],['Enquiries',s.enquiries,'Waiting for review'],['Revenue',inr(s.revenue),'Total collected']];
 m.replaceChildren(h('header',{class:'admin-pagehead'},h('div',0,h('span',{class:'admin-kicker'},'OVERVIEW'),h('h2',0,'Dashboard'),h('p',{class:'muted'},'A clear view of your studio activity.'))),
  h('section',{class:'admin-welcome'},h('div',0,h('span',{class:'admin-kicker'},'YOUR WORKSPACE'),h('h3',0,'Everything in one place.'),h('p',0,'Update featured work, keep an eye on enquiries and manage access.')),
   h('button',{class:'btn',type:'button',onclick:()=>{tab='projects';edit={};shell()}},'+ New project')),
  h('section',{class:'admin-overview'},h('div',{class:'admin-section-title'},h('h3',0,'At a glance'),h('span',0,'Studio overview')),
   h('div',{class:'stats'},...cards.map(([label,value,note])=>h('article',{class:'stat'},h('span',{class:'stat-label'},label),h('b',0,value),h('small',0,note))))),
  h('section',{class:'admin-quick'},h('div',{class:'admin-section-title'},h('h3',0,'Quick actions')),
   h('button',{type:'button',class:'admin-shortcut',onclick:()=>{tab='projects';edit=null;shell()}},h('span',0,'Manage projects'),h('b',0,'→')),
   h('button',{type:'button',class:'admin-shortcut',onclick:()=>{tab='enq';edit=null;shell()}},h('span',0,'Review enquiries'),h('b',0,'→')),
   h('button',{type:'button',class:'admin-shortcut',onclick:()=>{tab='settings';edit=null;shell()}},h('span',0,'Edit website branding'),h('b',0,'→'))))}
async function siteSettings(m){
 const current=await api('/admin/site-settings'),links=current.socialLinks.map(link=>({...link}));
 const brandName=h('input',{class:'i',type:'text',required:true,maxlength:80}),footerDescription=h('textarea',{class:'i',maxlength:300}),brandColor=h('input',{class:'i',type:'color'});
 brandName.id='site-brand-name';footerDescription.id='site-footer-description';brandColor.id='site-brand-color';
 brandName.value=current.brandName;footerDescription.value=current.footerDescription;brandColor.value=current.brandColor;
 const socialRows=h('div',{class:'site-social-rows'}),message=h('p',{class:'msg','aria-live':'polite'}),save=h('button',{class:'btn',type:'submit'},'Save website settings');
 const add=h('button',{class:'btn ghost',type:'button',onclick:()=>{const next=SOCIAL_PLATFORMS.find(([platform])=>!links.some(link=>link.platform===platform));if(next){links.push({platform:next[0],url:''});drawSocialRows()}}},'+ Add social link');
 function drawSocialRows(){
   socialRows.replaceChildren(...links.map((link,index)=>{
    const platform=h('select',{class:'i','aria-label':'Social platform'},...SOCIAL_PLATFORMS.map(([value,label])=>h('option',{value},label)));
    platform.value=link.platform;
    const url=h('input',{class:'i',type:'url',required:true,placeholder:'https://…','aria-label':SOCIAL_PLATFORMS.find(([value])=>value===link.platform)?.[1]+' URL'});
    url.value=link.url;url.addEventListener('input',()=>link.url=url.value);
    const remove=h('button',{class:'btn red sm',type:'button','aria-label':'Remove '+(SOCIAL_PLATFORMS.find(([value])=>value===link.platform)?.[1]||'social')+' link',onclick:()=>{links.splice(index,1);drawSocialRows()}},'Remove');
    platform.addEventListener('change',()=>{link.platform=platform.value;url.setAttribute('aria-label',(SOCIAL_PLATFORMS.find(([value])=>value===link.platform)?.[1]||'Social')+' URL');remove.setAttribute('aria-label','Remove '+(SOCIAL_PLATFORMS.find(([value])=>value===link.platform)?.[1]||'social')+' link')});
    return h('div',{class:'site-social-row'},platform,url,remove)
   }));
   add.disabled=links.length>=SOCIAL_PLATFORMS.length
 }
 drawSocialRows();
 m.replaceChildren(
   h('header',{class:'admin-pagehead'},h('div',0,h('span',{class:'admin-kicker'},'PUBLIC WEBSITE'),h('h2',0,'Website settings'),h('p',{class:'muted'},'Update the brand details and social links shown on the public site.'))),
   h('form',{class:'site-settings-form',onsubmit:async event=>{event.preventDefault();save.disabled=true;message.className='msg';message.textContent='';
    try{const updated=await api('/admin/site-settings',{method:'PUT',body:{brandName:brandName.value,footerDescription:footerDescription.value,brandColor:brandColor.value,socialLinks:links}});
     links.splice(0,links.length,...updated.socialLinks.map(link=>({...link})));drawSocialRows();message.className='msg ok';message.textContent='Website settings saved.'}
    catch(error){message.textContent=error.message}
    finally{save.disabled=false}
   }},
    h('section',{class:'site-settings-card'},h('h3',0,'Branding'),h('p',{class:'muted'},'These details appear in the site header and footer.'),
     h('label',{class:'f',for:'site-brand-name'},'Brand name'),brandName,
     h('label',{class:'f',for:'site-footer-description'},'Footer description'),footerDescription,
     h('label',{class:'f',for:'site-brand-color'},'Brand accent color'),h('div',{class:'site-color-field'},brandColor,h('span',0,'Used for site links and highlighted accents'))),
    h('section',{class:'site-settings-card'},h('div',{class:'site-settings-section-head'},h('div',0,h('h3',0,'Social links'),h('p',{class:'muted'},'Add, update, or remove the links behind the site’s social icons.')),add),socialRows),
    h('div',{class:'site-settings-actions'},save,message)
   ))
}
async function projects(m){if(edit!==null)return form(m);const d=await api('/admin/projects');
 const rows=d.projects.map(p=>h('tr',0,h('td',0,p.title),h('td',0,p.category),h('td',0,h('span',{class:'pill'+(p.published?' g':'')},p.published?'Published':'Draft'),p.featured?h('span',{class:'pill',style:'margin-left:6px'},'On slider'):null),h('td',0,p.media.length),
  h('td',0,h('div',{class:'act'},h('button',{class:'btn ghost sm',onclick:()=>{edit=p;shell()}},'Edit'),h('a',{class:'btn ghost sm',href:'/project/'+p.slug,target:'_blank'},'View'),(p.demo_url||p.live_url)&&h('a',{class:'btn ghost sm',href:p.demo_url||p.live_url,target:'_blank',rel:'noopener noreferrer'},'Demo'),
  h('button',{class:'btn red sm',onclick:async()=>{if(confirm('Delete "'+p.title+'" and its media?')){await api('/admin/projects/'+p.id,{method:'DELETE'});shell()}}},'Delete')))));
 m.replaceChildren(h('h2',0,'Projects',h('button',{class:'btn',onclick:()=>{edit={};shell()}},'+ New project')),
  d.projects.length?h('div',{class:'tw'},h('table',{class:'tbl'},h('thead',0,h('tr',0,...['Title','Category','Status','Media','Actions'].map(x=>h('th',0,x)))),h('tbody',0,rows))):h('p',{class:'muted'},'No projects yet. Create your first one.'))}
function uploadRequest(url,file,contentType,bar,method='PUT'){return new Promise((ok,no)=>{const x=new XMLHttpRequest();x.open(method,url);x.setRequestHeader('Content-Type',contentType);
 x.upload.onprogress=e=>{if(e.lengthComputable)bar.style.width=(e.loaded/e.total*100)+'%'};x.onload=()=>{let d={};try{d=JSON.parse(x.responseText)}catch{}x.status>=200&&x.status<300?ok(d):no(new Error(d.error||'Upload failed'))};x.onerror=()=>no(new Error('Upload failed. Check object-storage CORS settings and try again.'));x.send(file)})}
function uploadLocal(id,file,bar){return uploadRequest('/api/admin/projects/'+id+'/media',file,file.type,bar,'POST')}
async function upload(id,file,bar){
 try{const ticket=await api('/admin/projects/'+id+'/media/upload-url',{method:'POST',body:{contentType:file.type,size:file.size}});
  await uploadRequest(ticket.uploadUrl,file,file.type,bar);
  return await api('/admin/projects/'+id+'/media/complete',{method:'POST',body:{file:ticket.file}})
 }catch(error){if(error.status===501)return uploadLocal(id,file,bar);throw error}
}
async function uploadArchiveLocal(id,file,bar){return uploadRequest('/api/admin/projects/'+id+'/archive',file,'application/zip',bar,'PUT')}
async function uploadArchive(id,file,bar){
 try{const ticket=await api('/admin/projects/'+id+'/archive/upload-url',{method:'POST',body:{size:file.size}});
  await uploadRequest(ticket.uploadUrl,file,'application/zip',bar);
  return await api('/admin/projects/'+id+'/archive/complete',{method:'POST',body:{key:ticket.key}})
 }catch(error){if(error.status===501)return uploadArchiveLocal(id,file,bar);throw error}
}
function form(m){const p=edit,isNew=!p.id,files=[],msg=h('p',{class:'msg'}),ex=h('div',{class:'mg'}),pend=h('div',{class:'mg'}),prog=h('div');let archiveFile=null;
 const archiveState=h('p',{class:'muted',style:'margin:0'},p.archive_name?'Current file: '+p.archive_name:'No project ZIP uploaded.');
 const archiveInput=h('input',{type:'file',accept:'.zip,application/zip',style:'display:none'});
 const archivePick=h('button',{class:'btn ghost sm',type:'button',onclick:()=>archiveInput.click()},'Choose project ZIP (10 MB max)');
 archiveInput.onchange=()=>{const f=archiveInput.files[0];archiveInput.value='';if(!f)return;
  if(!/\.zip$/i.test(f.name)){msg.textContent='Choose a .zip file.';archiveFile=null;return}
  if(f.size<22||f.size>MAX_ARCHIVE_BYTES){msg.textContent='ZIP must be between 22 bytes and 10 MB.';archiveFile=null;return}
  archiveFile=f;msg.textContent='';archiveState.textContent='Selected: '+f.name};
 const fld=(k,l,t='input',full)=>{const e=h(t,{class:'i',id:k,type:t==='input'?'text':null,placeholder:k==='live_url'?'https://…':null});e.value=p[k]||'';return[h('div',{class:full?'full':''},h('label',{class:'f',for:k},l),e),e]};
 const F={};const mk=(...a)=>{const[n,e]=fld(...a);F[a[0]]=e;return n};
 const pub=h('input',{type:'checkbox',id:'pub'}),fea=h('input',{type:'checkbox',id:'fea'});pub.checked=isNew?true:!!p.published;fea.checked=isNew?true:!!p.featured;
 const drawEx=()=>ex.replaceChildren(...(p.media||[]).map(x=>{const optimized=x.optimization,description=x.kind==='video'&&optimized?`video ${(optimized.sourceBytes/1048576).toFixed(1)} → ${(optimized.desktop.bytes/1048576).toFixed(1)} / ${(optimized.mobile.bytes/1048576).toFixed(1)} MiB`:x.kind;
  return h('div',{class:'mi'},mediaEl(x,{controls:x.kind==='video',alt:p.title}),h('i',0,description),h('button',{type:'button','aria-label':'Remove',onclick:async()=>{await api('/admin/media/'+x.id,{method:'DELETE'});p.media=p.media.filter(y=>y.id!==x.id);drawEx()}},'×'))}));
 const drawPend=()=>pend.replaceChildren(...files.map((f,i)=>h('div',{class:'mi'},f.type.startsWith('video')?h('video',{src:URL.createObjectURL(f),muted:true}):h('img',{src:URL.createObjectURL(f),alt:''}),h('i',0,'new'),h('button',{type:'button','aria-label':'Remove',onclick:()=>{files.splice(i,1);drawPend()}},'×'))));
 const inp=h('input',{type:'file',multiple:true,accept:'image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime',style:'display:none'});
 const add=l=>{for(const f of l){if(f.size>MAXMB*1048576)msg.textContent=f.name+' is over '+MAXMB+' MB';else files.push(f)}drawPend()};
 inp.onchange=()=>{add(inp.files);inp.value=''};
 const dz=h('div',{class:'drop',tabindex:0,role:'button',onclick:()=>inp.click(),onkeydown:e=>{if(e.key==='Enter')inp.click()},ondragover:e=>{e.preventDefault();dz.classList.add('over')},ondragleave:()=>dz.classList.remove('over'),ondrop:e=>{e.preventDefault();dz.classList.remove('over');add(e.dataTransfer.files)}},'Drop images or videos here, or click to choose');
 const btn=h('button',{class:'btn',type:'submit'},'Save project');
 drawEx();
 m.replaceChildren(h('h2',0,isNew?'New project':'Edit project',h('button',{class:'btn ghost',onclick:()=>{edit=null;shell()}},'← Back')),
  h('form',{class:'pf',onsubmit:async e=>{e.preventDefault();btn.disabled=true;msg.textContent='';msg.className='msg';
   try{const body={published:pub.checked,featured:fea.checked};for(const k in F)body[k]=F[k].value;const r=p.id?await api('/admin/projects/'+p.id,{method:'PUT',body}):await api('/admin/projects',{method:'POST',body});
    p.id=p.id||r.id;p.slug=r.slug||p.slug;Object.assign(p,body);
    if(archiveFile){const bar=h('i');prog.append(h('div',0,archiveFile.name,h('div',{class:'bar'},bar)));const uploaded=await uploadArchive(p.id,archiveFile,bar);p.archive_name=uploaded.filename;archiveFile=null;archiveState.textContent='Uploaded: '+uploaded.filename}
    for(const f of files){const bar=h('i');prog.append(h('div',0,f.name,h('div',{class:'bar'},bar)));await upload(p.id,f,bar)}
    edit=null;shell()}catch(x){msg.textContent=x.message;btn.disabled=false}}},
  mk('title','Title','input',true),mk('category','Category'),mk('live_url','Project link (URL)'),mk('sort','Slider order (lower shows first)'),p.demo_url&&h('div',{class:'full'},h('label',{class:'f',for:'demo_url'},'Demo URL'),h('input',{class:'i',id:'demo_url',type:'url',value:new URL(p.demo_url,location.origin).href,readonly:true})),mk('summary','Short summary','input',true),mk('description','Description','textarea',true),mk('source_code','Source code (subscribers only)','textarea',true),mk('prompt','Prompt (subscribers only)','textarea',true),
  h('div',{class:'full'},h('label',{class:'f'},'Images and videos'),ex,pend,dz,inp,prog),
  h('div',{class:'full'},h('label',{class:'f'},'Private project ZIP'),h('p',{class:'muted'},'Upload a ZIP archive to store it for subscriber downloads. It will not be unpacked, executed or published as a demo.'),archiveState,
   p.archive_name&&p.slug&&h('a',{class:'btn ghost sm',href:'/api/projects/'+encodeURIComponent(p.slug)+'/download/archive'},'Download current ZIP'),
   archivePick,archiveInput),
  h('div',{class:'full',style:'margin-top:16px;display:grid;gap:10px'},h('label',{style:'display:flex;gap:8px;align-items:center'},pub,'Published (visible on the site)'),h('label',{style:'display:flex;gap:8px;align-items:center'},fea,'Show on the home page slider')),
  h('div',{class:'full',style:'margin-top:18px'},btn,msg)))}
async function users(m){const d=await api('/admin/users');
 m.replaceChildren(h('h2',0,'Users & subscriptions'),h('div',{class:'tw'},h('table',{class:'tbl'},h('thead',0,h('tr',0,...['User','Joined','Subscription','Actions'].map(x=>h('th',0,x)))),
 h('tbody',0,d.users.map(u=>h('tr',0,h('td',0,u.name||'—',h('div',{class:'muted'},u.email),u.role==='admin'&&h('span',{class:'pill'},'admin')),h('td',0,fmt(u.created_at)),h('td',0,u.sub?h('span',{class:'pill g'},'Active until '+fmt(u.sub.ends_at)):h('span',{class:'pill'},'None')),
  h('td',0,h('div',{class:'act'},h('button',{class:'btn ghost sm',onclick:async()=>{const n=prompt('Grant how many days?','30');if(n){await api('/admin/users/'+u.id+'/grant',{method:'POST',body:{days:+n}});shell()}}},'Grant access'),
  u.sub&&h('button',{class:'btn red sm',onclick:async()=>{if(confirm('Revoke access for '+u.email+'?')){await api('/admin/users/'+u.id+'/revoke',{method:'POST',body:{}});shell()}}},'Revoke')))))))))}
async function enq(m){const d=await api('/admin/enquiries');
 m.replaceChildren(h('h2',0,'Enquiries'),d.enquiries.length?h('div',0,...d.enquiries.map(e=>h('div',{class:'stat',style:'margin-bottom:14px'},
  h('div',{style:'display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap'},h('b',{style:'font-size:1.2rem'},e.name),h('span',{class:'muted'},fmt(e.created_at))),
  h('p',{style:'margin:6px 0'},h('a',{href:'mailto:'+e.email},e.email),e.phone&&' · '+e.phone,e.website&&' · '+e.website),
  h('p',{class:'muted',style:'margin:0 0 8px'},[e.services,e.budget,e.timeline].filter(Boolean).join(' · ')),
  h('p',{style:'white-space:pre-wrap;margin:0 0 12px'},e.message),
  h('button',{class:'btn red sm',onclick:async()=>{if(confirm('Delete this enquiry?')){await api('/admin/enquiries/'+e.id,{method:'DELETE'});shell()}}},'Delete')))):h('p',{class:'muted'},'No enquiries yet.'))}
boot();
