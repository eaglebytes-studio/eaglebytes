'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const http=require('node:http');
const os=require('node:os');
const path=require('node:path');
const {spawn}=require('node:child_process');
const {DatabaseSync}=require('node:sqlite');

const root=path.resolve(__dirname,'..');
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'eaglebytes-seo-test-'));
const portServer=http.createServer();
const request=(port,url,headers={})=>new Promise((resolve,reject)=>{
  const req=http.request({hostname:'127.0.0.1',port,path:url,headers},res=>{
    const chunks=[];res.on('data',chunk=>chunks.push(chunk));res.on('end',()=>{const body=Buffer.concat(chunks);resolve({status:res.statusCode,headers:res.headers,body:body.toString('utf8'),bytes:body.length})});
  });
  req.on('error',reject);req.end();
});
const getPort=()=>new Promise((resolve,reject)=>{portServer.once('error',reject);portServer.listen(0,'127.0.0.1',()=>{const port=portServer.address().port;portServer.close(error=>error?reject(error):resolve(port))})});

(async()=>{
  const port=await getPort();
  fs.mkdirSync(path.join(temp,'public','demo'),{recursive:true});
  fs.mkdirSync(path.join(temp,'public','media'),{recursive:true});
  fs.mkdirSync(path.join(temp,'public','fonts'),{recursive:true});
  fs.mkdirSync(path.join(temp,'public','media','optimized'),{recursive:true});
  const demoTestDir=path.join(temp,'public','demo','lazy-media-smoke');
  fs.mkdirSync(demoTestDir,{recursive:true});
  fs.writeFileSync(path.join(demoTestDir,'index.html'),'<!doctype html><html><head><title>Demo video test</title></head><body><video src="media/clip.mp4" autoplay muted preload="auto"></video></body></html>');
  for(const slug of ['kolibri-studio','pardus-studio'])fs.cpSync(path.join(root,'public','demo',slug),path.join(temp,'public','demo',slug),{recursive:true});
  fs.cpSync(path.join(root,'public','demo','media-posters'),path.join(temp,'public','demo','media-posters'),{recursive:true});
  fs.copyFileSync(path.join(root,'server.js'),path.join(temp,'server.js'));
  fs.copyFileSync(path.join(root,'public','robots.txt'),path.join(temp,'public','robots.txt'));
  for(const name of ['index.html','about.html','services.html','solutions.html','portfolio.html','pricing.html','privacy-policy.html','terms-of-service.html','admin.html','account.html','login.html','register.html','project.html','style.css','site.css','lib.js','site.js','home.js','interaction-guard.js']){
    fs.copyFileSync(path.join(root,'public',name),path.join(temp,'public',name));
  }
  for(const name of fs.readdirSync(path.join(root,'public','fonts')).filter(name=>name.endsWith('.woff2'))){
    fs.copyFileSync(path.join(root,'public','fonts',name),path.join(temp,'public','fonts',name));
  }
  fs.copyFileSync(path.join(root,'public','media','video-poster-placeholder.svg'),path.join(temp,'public','media','video-poster-placeholder.svg'));
  for(const name of fs.readdirSync(path.join(root,'public','media')).filter(name=>name.startsWith('hero-')&&(name.endsWith('.mp4')||name.endsWith('.webp')))){
    fs.copyFileSync(path.join(root,'public','media',name),path.join(temp,'public','media',name));
  }
  const optimizedDir=path.join(root,'public','media','optimized');
  if(fs.existsSync(optimizedDir)){
    for(const name of fs.readdirSync(optimizedDir))fs.copyFileSync(path.join(optimizedDir,name),path.join(temp,'public','media','optimized',name));
  }
  const child=spawn(process.execPath,[path.join(temp,'server.js')],{cwd:temp,stdio:'ignore',env:{...process.env,JWT_SECRET:'seo-smoke-test-secret-string-123456',PORT:String(port),SEED_DEMO:'false',DATABASE_URL:'',AWS_ENDPOINT_URL_S3:'',AWS_REGION:'',AWS_ACCESS_KEY_ID:'',AWS_SECRET_ACCESS_KEY:'',MEDIA_BUCKET:'',MEDIA_PUBLIC_URL:'',INDEXNOW_KEY:'seo-test-key-12345',NODE_PATH:path.join(root,'node_modules')}});
  let quotaChild;
  try{
    let ready=false;
    for(let i=0;i<80;i++){
      if(child.exitCode!==null)throw new Error(`Test server exited with ${child.exitCode}`);
      try{const response=await request(port,'/robots.txt');if(response.status===200){ready=true;break}}catch{}
      await new Promise(resolve=>setTimeout(resolve,125));
    }
    assert.equal(ready,true,'test server did not start');

    const robots=await request(port,'/robots.txt');
    assert.equal(robots.status,200);assert.match(robots.headers['content-type'],/text\/plain/);
    assert.match(robots.body,/^User-agent: \*\r?\nAllow: \//);
    assert.equal((robots.body.match(/^User-agent:/gm)||[]).length,1);
    for(const route of ['/api/','/admin','/account','/login','/register'])assert.match(robots.body,new RegExp(`Disallow: ${route.replace('/','\\/')}`));
    assert.match(robots.headers['cache-control'],/max-age=300/);
    assert.doesNotMatch(robots.body,/Disallow: \/uploads\//);
    assert.match(robots.body,/Sitemap: https:\/\/www\.eaglebytes\.in\/sitemap\.xml/);
    assert.match(robots.body,/\nSitemap:/);

    const sitemap=await request(port,'/sitemap.xml');
    assert.equal(sitemap.status,200);assert.match(sitemap.headers['content-type'],/application\/xml/);
    assert.match(sitemap.body,/<urlset[^>]+sitemaps\.org\/schemas\/sitemap/);assert.match(sitemap.body,/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
    assert.doesNotMatch(sitemap.body,/\/(admin|account|login|register)(?:<|\/)/);

    const home=await request(port,'/');
    assert.equal(home.status,200);assert.match(home.body,/<link rel="canonical" href="https:\/\/www\.eaglebytes\.in\/">/);
    const csp=Object.fromEntries(home.headers['content-security-policy'].split(';').map(directive=>{const[name,...sources]=directive.trim().split(/\s+/);return[name,sources]}));
    assert.ok(csp['img-src'].includes('https://www.googletagmanager.com'),'img-src should allow GTM tracking images');
    assert.ok(csp['script-src'].includes('https://www.googletagmanager.com'),'script-src should allow GTM');
    assert.ok(csp['connect-src'].includes('https://www.googletagmanager.com'),'connect-src should allow GTM');
    assert.ok(csp['connect-src'].includes('https://*.google-analytics.com'),'connect-src should allow GA collection endpoints');
    assert.ok(csp['frame-src'].includes('https://www.googletagmanager.com'),'frame-src should allow GTM');
    assert.match(home.body,/<meta name="robots" content="index,follow/);
    assert.match(home.body,/<script type="application\/ld\+json">[\s\S]*"@type":"WebPage"/);
    assert.match(home.body,/hero-mobile-[a-f0-9]{12}\.mp4/);
    assert.match(home.body,/data-video-src-desktop="\/media\/hero-720p-[a-f0-9]{12}\.mp4"/);
    assert.doesNotMatch(home.body,/\ssrc="\/media\/hero-(?:mobile|720p)-/);
    assert.doesNotMatch(home.body,/fonts\.googleapis\.com/);
    assert.match(home.body,/fonts\/archivo-latin-[a-f0-9]{12}\.woff2/);
    assert.match(home.body,/href="\/style\.css"><link rel="stylesheet" href="\/site\.css"/);
    assert.match(home.body,/<script defer src="\/lib\.js"><\/script><script defer src="\/site\.js"><\/script><script defer src="\/home\.js"><\/script>/);
    assert.match(home.body,/window\.loadTagManager=function/);
    assert.doesNotMatch(home.body,/<script[^>]+src="https:\/\/www\.googletagmanager\.com\/gtm\.js/);
    const services=await request(port,'/services');
    assert.match(services.body,/"@type":"ItemList"/);assert.match(services.body,/"@type":"Service"/);
    assert.match(services.body,/<noscript><section class="wrap">[\s\S]*<h2>SEO &amp; SEM<\/h2>/);
    const demo=await request(port,'/demo/lazy-media-smoke/');
    assert.equal(demo.status,200);
    assert.match(demo.body,/data-eb-src="media\/clip\.mp4"/);
    assert.match(demo.body,/data-eb-autoplay="true"/);
    assert.match(demo.body,/preload="none"/);
    assert.match(demo.body,/poster="\/media\/video-poster-placeholder\.svg"/);
    assert.match(demo.body,/HTMLMediaElement\.prototype\.play/);
    assert.doesNotMatch(demo.body,/\ssrc="media\/clip\.mp4"/);
    for(const[slug,filename]of [['kolibri-studio','inline-867a45c0aade.mp4'],['pardus-studio','inline-70a8898d7d76.mp4']]){
      const actualDemo=await request(port,`/demo/${slug}/`);
      assert.equal(actualDemo.status,200,`${slug} demo should load`);
      assert.match(actualDemo.body,new RegExp(`data-eb-src="/demo/${slug}/media/${filename.replace(/\./g,'\\.')}"`));
      assert.match(actualDemo.body,/poster="\/demo\/media-posters\/demo-[a-f0-9]{12}\.webp"/);
      assert.match(actualDemo.body,/preload="none"/);
      assert.doesNotMatch(actualDemo.body,/src="data:video\/mp4;base64/);
    }

    const admin=await request(port,'/admin');
    assert.equal(admin.status,200);assert.equal(admin.headers['x-robots-tag'],'noindex,nofollow,noarchive');
    assert.equal(admin.headers['cache-control'],'no-store');assert.match(admin.body,/noindex,nofollow/);
    for(const route of ['/account','/login','/register']){
      const privatePage=await request(port,route);
      assert.equal(privatePage.headers['x-robots-tag'],'noindex,nofollow,noarchive',`${route} should not be indexed`);
      assert.equal(privatePage.headers['cache-control'],'no-store',`${route} should not be publicly cached`);
    }

    const missing=await request(port,'/project/not-a-published-project');
    assert.equal(missing.status,404);assert.equal(missing.headers['x-robots-tag'],'noindex,nofollow,noarchive');
    const database=new DatabaseSync(path.join(temp,'data.db'));
    const insertProject=database.prepare('insert into projects(slug,title,category,summary,description,published,featured,sort,created_at) values(?,?,?,?,?,?,?,?,?)');
    const projectId=Number(insertProject.run('seo-smoke','SEO smoke case study','Case study','Verified project summary.','Detailed project content.',1,1,0,new Date().toISOString()).lastInsertRowid);
    const manifest=JSON.parse(fs.readFileSync(path.join(root,'public','media','optimized','manifest.json'),'utf8'));
    const sourceFile=Object.keys(manifest.sources)[0];
    database.prepare('insert into media(project_id,kind,file,pos) values(?,?,?,?)').run(projectId,'video',sourceFile,0);
    insertProject.run('seo-draft','Unpublished draft','Private category','Draft summary.','Draft description.',0,1,0,new Date().toISOString());
    database.close();
    const unpublished=await request(port,'/project/seo-draft');
    assert.equal(unpublished.status,404);assert.doesNotMatch((await request(port,'/sitemap.xml')).body,/\/project\/seo-draft/);
    const project=await request(port,'/project/seo-smoke');
    assert.equal(project.status,200);assert.match(project.body,/<title>SEO smoke case study – Eaglebytes<\/title>/);
    assert.match(project.body,/<meta name="description" content="Verified project summary\.">/);
    assert.match(project.body,/<link rel="canonical" href="https:\/\/www\.eaglebytes\.in\/project\/seo-smoke">/);
    assert.match(project.body,/"@type":"CreativeWork","name":"SEO smoke case study – Eaglebytes","genre":"Case study"/);
    assert.match(project.body,/<\/head>\s*<body data-page="project">/);
    assert.match(project.body,/<script defer src="\/lib\.js"><\/script><script defer src="\/site\.js"><\/script>/);
    assert.equal(project.headers['last-modified'],undefined);
    const projectApi=await request(port,'/api/projects/seo-smoke');
    const projectData=JSON.parse(projectApi.body);
    assert.equal(projectApi.status,200);
    assert.equal(projectData.media[0].optimization.sourceBytes,manifest.sources[sourceFile].sourceBytes);
    assert.match(projectData.media[0].optimization.desktop.url,/^\/media\/optimized\/.*-desktop-[a-f0-9]{12}\.mp4$/);
    assert.match(projectData.media[0].optimization.mobile.url,/^\/media\/optimized\/.*-mobile-[a-f0-9]{12}\.mp4$/);
    assert.match(projectData.media[0].optimization.poster.url,/^\/media\/optimized\/.*-poster-[a-f0-9]{12}\.webp$/);
    const projectList=JSON.parse((await request(port,'/api/projects')).body);
    assert.equal(projectList.projects.find(item=>item.slug==='seo-smoke').cover.optimization.sourceBytes,manifest.sources[sourceFile].sourceBytes);
    const optimizedVideo=await request(port,projectData.media[0].optimization.desktop.url,{Range:'bytes=0-31'});
    assert.equal(optimizedVideo.status,206);assert.equal(optimizedVideo.bytes,32);
    assert.equal(optimizedVideo.headers['content-type'],'video/mp4');
    assert.match(optimizedVideo.headers['cache-control'],/max-age=31536000, immutable/);
    assert.equal(optimizedVideo.headers['accept-ranges'],'bytes');
    const revalidatedProject=await request(port,'/project/seo-smoke',{'If-Modified-Since':new Date().toUTCString()});
    assert.equal(revalidatedProject.status,200);
    const updatedSitemap=await request(port,'/sitemap.xml');
    assert.match(updatedSitemap.body,/<loc>https:\/\/www\.eaglebytes\.in\/project\/seo-smoke<\/loc>/);
    const heroPoster=await request(port,'/media/hero-poster-4d6250b3bf44.webp');
    assert.equal(heroPoster.status,200);assert.match(heroPoster.headers['cache-control'],/max-age=31536000, immutable/);
    const font=await request(port,'/fonts/archivo-latin-8f704806dbed.woff2');
    assert.equal(font.status,200);assert.equal(font.headers['content-type'],'font/woff2');assert.match(font.headers['cache-control'],/max-age=31536000, immutable/);

    const key=await request(port,'/seo-test-key-12345.txt');
    assert.equal(key.status,200);assert.equal(key.body,'seo-test-key-12345');

    const script=await request(port,'/lib.js',{ 'Accept-Encoding':'gzip' });
    assert.equal(script.status,200);assert.equal(script.headers['content-encoding'],'gzip');
    assert.match(script.headers.vary,/Accept-Encoding/);
    const scriptCached=await request(port,'/lib.js',{ 'If-None-Match':script.headers.etag });
    assert.equal(scriptCached.status,304);

    const heroName=fs.readdirSync(path.join(temp,'public','media')).find(name=>name.startsWith('hero-mobile-')&&name.endsWith('.mp4'));
    const hero=await request(port,`/media/${heroName}`,{Range:'bytes=0-31'});
    assert.equal(hero.status,206);assert.equal(hero.bytes,32);assert.match(hero.headers['cache-control'],/immutable/);

    const redirect=await request(port,'/about?src=test',{'X-Forwarded-Host':'eaglebytes.in','X-Forwarded-Proto':'https'});
    assert.equal(redirect.status,308);assert.equal(redirect.headers.location,'https://www.eaglebytes.in/about?src=test');

    child.kill();
    await new Promise(resolve=>{if(child.exitCode!==null)resolve();else child.once('exit',resolve)});
    const mockPg=path.join(temp,'node_modules','pg');
    fs.mkdirSync(mockPg,{recursive:true});
    fs.writeFileSync(path.join(mockPg,'index.js'),"class Pool { async query(){ const error=new Error('The account or project has exceeded the quota'); error.code='53000'; throw error; } } module.exports={Pool};");
    quotaChild=spawn(process.execPath,[path.join(temp,'server.js')],{cwd:temp,stdio:'ignore',env:{...process.env,JWT_SECRET:'quota-smoke-test-secret-string-123456',PORT:String(port),SEED_DEMO:'false',DATABASE_URL:'postgres://quota-test',AWS_ENDPOINT_URL_S3:'https://storage.example.test',AWS_REGION:'us-east-1',AWS_ACCESS_KEY_ID:'test-access-key',AWS_SECRET_ACCESS_KEY:'test-secret-key',MEDIA_BUCKET:'eaglebytes-test',MEDIA_PUBLIC_URL:'https://media.example.test/eaglebytes-test',NODE_PATH:path.join(root,'node_modules')}});
    let quotaReady=false;
    for(let i=0;i<80;i++){
      if(quotaChild.exitCode!==null)throw new Error(`Quota test server exited with ${quotaChild.exitCode}`);
      try{const response=await request(port,'/');if(response.status===200){quotaReady=true;break}}catch{}
      await new Promise(resolve=>setTimeout(resolve,125));
    }
    assert.equal(quotaReady,true,'Neon quota errors should not prevent static pages from starting');
    const quotaHome=await request(port,'/');
    assert.ok(quotaHome.headers['content-security-policy'].split(';').some(directive=>directive.trim().startsWith('img-src ')&&directive.includes('https://www.googletagmanager.com')));
    const quotaProjects=await request(port,'/api/projects');
    assert.equal(quotaProjects.status,500,'database-backed requests should remain explicit failures while Neon is unavailable');
    assert.equal(JSON.parse(quotaProjects.body).error,'Server error');
    const quotaSitemap=await request(port,'/sitemap.xml');
    assert.equal(quotaSitemap.status,200,'the static sitemap should remain available while Neon is unavailable');
    assert.match(quotaSitemap.body,/<loc>https:\/\/www\.eaglebytes\.in\/<\/loc>/);
    console.log('SEO/media smoke checks passed: CSP, quota-tolerant static startup, explicit database errors, robots, sitemap, consent-gated analytics, media delivery, caching, gzip, validators, ranges and redirects.');
  }finally{
    if(quotaChild){quotaChild.kill();await new Promise(resolve=>{if(quotaChild.exitCode!==null)resolve();else quotaChild.once('exit',resolve)})}
    child.kill();
    await new Promise(resolve=>{if(child.exitCode!==null)resolve();else child.once('exit',resolve)});
    fs.rmSync(temp,{recursive:true,force:true});
    portServer.close();
  }
})().catch(error=>{console.error(error);process.exitCode=1});
