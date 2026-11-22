(function(){
'use strict';
/* Add your own phone or WhatsApp number here. Leave empty to hide the buttons. */
var CONTACT={phone:'',whatsapp:''};

var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var small=window.matchMedia('(max-width:860px)').matches;

/* contact buttons */
(function(){var b=$('#ctaBox'),h='';
  if(CONTACT.whatsapp)h+='<a class="btn fill" href="https://wa.me/'+CONTACT.whatsapp.replace(/\D/g,'')+'">WhatsApp us</a>';
  if(CONTACT.phone)h+='<a class="btn ghost" href="tel:'+CONTACT.phone+'">'+CONTACT.phone+'</a>';
  b.innerHTML=h;if(!h)b.hidden=true;})();

/* marquee */
(function(){var w=['Kataifi','Kunafa','Pistachio','Syrup','Cheese pull','Golden crunch'],h='';
  for(var r=0;r<4;r++)w.forEach(function(x){h+='<span class="w">'+x+'</span><span class="d">✦</span>'});
  $('#mq').innerHTML=h;})();

if(!window.gsap||!window.ScrollTrigger||!window.THREE){document.body.insertAdjacentHTML('afterbegin','<noscript></noscript>');}
gsap.registerPlugin(ScrollTrigger);

/* smooth scroll */
var lenis=null;
if(!reduce&&window.Lenis){
  lenis=new Lenis({lerp:.09,smoothWheel:true});
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(function(t){lenis.raf(t*1000)});
  gsap.ticker.lagSmoothing(0);
}
$$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){
  var id=a.getAttribute('href');if(id.length<2)return;var t=$(id);if(!t)return;e.preventDefault();
  if(lenis)lenis.scrollTo(t,{offset:0,duration:1.6});else t.scrollIntoView({behavior:'smooth'});
})});

/* video: one download for the loop and the scrub */
var heroVid=$('#heroVid'),scrub=$('#scrub'),dur=14.9;
function setHero(url){heroVid.src=url;scrub.src=url;var p=heroVid.play();if(p&&p.catch)p.catch(function(){});}
fetch('media/hero.mp4').then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){setHero(URL.createObjectURL(b))}).catch(function(){setHero('media/hero.mp4')});
scrub.addEventListener('loadedmetadata',function(){if(scrub.duration)dur=scrub.duration;});

/* lazy play for the other films */
var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;
  if(e.isIntersecting){if(!v.src&&v.dataset.src)v.src=v.dataset.src;var p=v.play();if(p&&p.catch)p.catch(function(){});}else v.pause();
})},{rootMargin:'200px 0px'});
$$('#doughVid,#rangeVid').forEach(function(v){io.observe(v)});

/* hero intro */
gsap.from('.hero-in .ln>span',{yPercent:115,duration:1.3,ease:'power4.out',stagger:.14,delay:.15});
gsap.from('.hero-in .eyebrow, .hero-in p, .hero-in .cta, .hero-meta',{y:24,opacity:0,duration:1.1,ease:'power3.out',stagger:.1,delay:.7});

/* hero parallax out */
gsap.to('.hero-media',{scale:1.18,yPercent:8,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
gsap.to('.hero-in',{yPercent:-12,opacity:0,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'80% top',scrub:true}});

/* progress and nav */
ScrollTrigger.create({start:0,end:'max',onUpdate:function(s){gsap.set('#bar',{scaleX:s.progress});$('#nav').classList.toggle('solid',s.scroll()>80);}});

/* anatomy scrub */
var scrubP=0,curP=0,caps=$$('.cap'),rail=$$('#rail div'),activeI=0;
var labels=['The crown','The green','The pull','The gloss'];
ScrollTrigger.create({trigger:'#anatomy',start:'top top',end:'bottom bottom',onUpdate:function(s){scrubP=s.progress}});
function setCap(i){if(i===activeI)return;activeI=i;caps.forEach(function(c,k){c.classList.toggle('on',k===i)});rail.forEach(function(c,k){c.classList.toggle('on',k===i)});$('#anT').textContent=labels[i];}

/* reveals */
$$('.rv').forEach(function(el){gsap.from(el,{y:50,opacity:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}})});

/* dough 3D frame */
gsap.fromTo('#f3',{rotateY:-24,rotateX:8,scale:.88},{rotateY:0,rotateX:0,scale:1,ease:'none',scrollTrigger:{trigger:'#dough',start:'top 85%',end:'top 15%',scrub:true}});
gsap.to('#f3',{rotateY:10,rotateX:-3,ease:'none',immediateRender:false,scrollTrigger:{trigger:'#dough',start:'center 50%',end:'bottom 30%',scrub:true}});
$$('#dough [data-speed]').forEach(function(el){var s=+el.dataset.speed;gsap.fromTo(el,{y:-s},{y:s,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}})});

/* pointer tilt */
function tilt(el){
  var rx=gsap.quickTo(el,'rotationX',{duration:.5,ease:'power3'}),ry=gsap.quickTo(el,'rotationY',{duration:.5,ease:'power3'});
  var gl=$('.gl',el);
  el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    ry(x*16);rx(-y*16);if(gl){gl.style.setProperty('--mx',(x+.5)*100+'%');gl.style.setProperty('--my',(y+.5)*100+'%');}});
  el.addEventListener('pointerleave',function(){ry(0);rx(0)});
}
$$('[data-tilt]').forEach(tilt);

/* flavour chapters: each box video is scrubbed by scroll */
var chaps=$$('.chap').map(function(el){return{el:el,v:$('video',el),bar:$('.cprog i',el),beat:$('.beat',el),p:0,cur:0,on:false,loaded:false,dur:8}});
function loadChap(c){if(c.loaded)return;c.loaded=true;var src=c.v.dataset.src;
  fetch(src).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){c.v.src=URL.createObjectURL(b)}).catch(function(){c.v.src=src});
  c.v.addEventListener('loadedmetadata',function(){if(c.v.duration)c.dur=c.v.duration});}
var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var c=chaps.filter(function(x){return x.el===e.target})[0];if(c)loadChap(c);}})},{rootMargin:'200% 0px'});
chaps.forEach(function(c,i){cio.observe(c.el);
  ScrollTrigger.create({trigger:c.el,start:'top top',end:'bottom bottom',onUpdate:function(s){c.p=s.progress}});
  ScrollTrigger.create({trigger:c.el,start:'top bottom',end:'bottom top',onToggle:function(s){c.on=s.isActive}});
  ScrollTrigger.create({trigger:c.el,start:'top 55%',end:'bottom 55%',onToggle:function(s){if(s.isActive)setFx(i)}});
  gsap.from($('.cinfo',c.el).children,{y:40,opacity:0,duration:1,ease:'power3.out',stagger:.08,scrollTrigger:{trigger:c.el,start:'top 60%',once:true}});
});
var fx=$('#fx'),fxa=$$('#fx a');
function setFx(i){fxa.forEach(function(a,k){a.classList.toggle('on',k===i)})}
ScrollTrigger.create({trigger:'.chap',start:'top 80%',endTrigger:'#flavours',end:'bottom 70%',onToggle:function(s){fx.classList.toggle('show',s.isActive)}});
function tickChaps(){chaps.forEach(function(c){if(!c.on)return;c.cur+=(c.p-c.cur)*.14;
  var t=Math.min(c.dur-.05,c.cur*(c.dur-.05));
  if(c.v.readyState>0&&!c.v.seeking&&Math.abs(c.v.currentTime-t)>.025)c.v.currentTime=t;
  c.bar.style.transform='scaleX('+c.cur.toFixed(3)+')';
  var L=(c.el.dataset.beats||'In the box|On the plate').split('|'),lab=L[Math.min(L.length-1,Math.floor(c.cur*L.length))];if(c.beat.textContent!==lab)c.beat.textContent=lab;});}

/* mobile menu */
var menu=$('#menu'),sheet=$('#sheet');
function setMenu(o){sheet.classList.toggle('open',o);menu.setAttribute('aria-expanded',o);sheet.setAttribute('aria-hidden',!o);if(lenis){o?lenis.stop():lenis.start()}document.body.style.overflow=o?'hidden':''}
menu.addEventListener('click',function(){setMenu(!sheet.classList.contains('open'))});
$$('#sheet a').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});

/* reel */
gsap.fromTo('#rf',{rotateX:26,scale:.82,opacity:.6},{rotateX:0,scale:1,opacity:1,ease:'none',scrollTrigger:{trigger:'#reel',start:'top 80%',end:'center 55%',scrub:true}});

/* contact headline */
gsap.from('#contact h2',{yPercent:30,opacity:0,duration:1.4,ease:'power4.out',scrollTrigger:{trigger:'#contact',start:'top 70%',once:true}});

/* canvas fade per chapter */
var glEl=$('#gl'),glTarget=.55;
[['#hero',.5],['#anatomy',.8],['#dough',.85],['#flavours',.45],['#reel',.85],['#exploded',.5],['#contact',.85]].forEach(function(p){
  ScrollTrigger.create({trigger:p[0],start:'top 55%',end:'bottom 55%',onToggle:function(s){if(s.isActive)glTarget=p[1]}});
});

/* ---------- three.js layer ---------- */
var renderer,scene,cam,items=[],mx=0,my=0,vel=0,lastY=window.scrollY,time=0,H=18;
var THREE_OK=false;
try{
  renderer=new THREE.WebGLRenderer({canvas:glEl,alpha:true,antialias:!small,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,small?1.5:1.75));
  renderer.setClearColor(0x000000,0);
  scene=new THREE.Scene();
  cam=new THREE.PerspectiveCamera(42,1,.1,60);cam.position.set(0,0,10);
  scene.add(new THREE.HemisphereLight(0xfff1d0,0x0b2a18,.7));
  var dl=new THREE.DirectionalLight(0xffe2a8,1.05);dl.position.set(4,6,7);scene.add(dl);
  var pl=new THREE.PointLight(0xd9a441,1.6,40);pl.position.set(-6,-2,4);scene.add(pl);

  var rnd=function(a,b){return a+Math.random()*(b-a)};
  var wrapY=function(v){return ((v+H/2)%H+H)%H-H/2};
  var xSpread=function(z){return 9*(1+(10-z)/14)};
  var dummy=new THREE.Object3D();

  /* pistachios */
  var NP=small?26:54,pg=new THREE.SphereGeometry(.095,14,10);pg.scale(1,1.38,.86);
  var pm=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.55,metalness:.02});
  var pist=new THREE.InstancedMesh(pg,pm,NP);var cols=[0x7f9d42,0x9db866,0x5f7e2c,0xaec47a,0x8a5a5a];
  var pd=[];
  for(var i=0;i<NP;i++){var z=rnd(-7,4.5);pd.push({x:rnd(-1,1)*xSpread(z)*.55,y:rnd(-H/2,H/2),z:z,s:rnd(.7,1.8),f:rnd(.25,.7),rx:rnd(-1,1),ry:rnd(-1,1),rz:rnd(-1,1),ph:rnd(0,6.28)});
    pist.setColorAt(i,new THREE.Color(cols[Math.floor(Math.pow(Math.random(),1.6)*cols.length)]));}
  scene.add(pist);items.push({upd:function(){
    for(var i=0;i<NP;i++){var d=pd[i],par=.0012*(1+(d.z+7)/6);
      var y=wrapY(d.y-window.scrollY*par-time*d.f*.35);
      dummy.position.set(d.x+Math.sin(time*.4+d.ph)*.35+vel*d.z*.02,y,d.z);
      dummy.rotation.set(time*d.rx*.6+d.ph,time*d.ry*.6,time*d.rz*.6);
      dummy.scale.setScalar(d.s);dummy.updateMatrix();pist.setMatrixAt(i,dummy.matrix);}
    pist.instanceMatrix.needsUpdate=true;}});

  /* syrup drops */
  var ND=small?10:22,pts=[];
  for(var k=0;k<=14;k++){var t=k/14;pts.push(new THREE.Vector2(Math.sin(t*Math.PI)*.1*Math.pow(1-t*.55,1.2)*(t<.5?1:1.05),(t-.5)*.34+(t>.62?(t-.62)*.5:0)));}
  var dg=new THREE.LatheGeometry(pts,14);
  var dm=new THREE.MeshStandardMaterial({color:0xe7a62c,roughness:.2,metalness:.35,emissive:0x5a3604,emissiveIntensity:.5});
  var drops=new THREE.InstancedMesh(dg,dm,ND),dd=[];
  for(i=0;i<ND;i++){z=rnd(-5,4);dd.push({x:rnd(-1,1)*xSpread(z)*.55,y:rnd(-H/2,H/2),z:z,s:rnd(.8,1.8),f:rnd(.5,1.1),ph:rnd(0,6.28)});}
  scene.add(drops);items.push({upd:function(){
    for(var i=0;i<ND;i++){var d=dd[i];var y=wrapY(d.y-window.scrollY*.0015*(1+(d.z+5)/6)-time*d.f*.5);
      dummy.position.set(d.x+Math.sin(time*.5+d.ph)*.2,y,d.z);dummy.rotation.set(0,time*.6+d.ph,Math.sin(time+d.ph)*.15);
      dummy.scale.set(d.s*.7,d.s*.7*(1+vel*.03),d.s*.7);dummy.updateMatrix();drops.setMatrixAt(i,dummy.matrix);}
    drops.instanceMatrix.needsUpdate=true;}});

  /* kataifi threads */
  var NS=small?12:26,strands=[];
  for(i=0;i<NS;i++){
    var pp=[],L=rnd(2.2,4.2),a=rnd(.15,.5),ph=rnd(0,6.28);
    for(k=0;k<7;k++)pp.push(new THREE.Vector3(Math.sin(k*1.1+ph)*a,(k/6-.5)*L,Math.cos(k*.9+ph)*a));
    var tube=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pp),36,.011,4,false);
    var m=new THREE.Mesh(tube,new THREE.MeshStandardMaterial({color:0xf0dba8,emissive:0x4a3410,emissiveIntensity:.8,roughness:.6}));
    z=rnd(-6,3);m.userData={x:rnd(-1,1)*xSpread(z)*.55,y:rnd(-H/2,H/2),z:z,f:rnd(.2,.5),r:rnd(-.3,.3),ph:ph};
    m.rotation.z=rnd(-.6,.6);scene.add(m);strands.push(m);}
  items.push({upd:function(){strands.forEach(function(m){var d=m.userData;
    m.position.set(d.x+Math.sin(time*.3+d.ph)*.4,wrapY(d.y-window.scrollY*.0014*(1+(d.z+6)/6)-time*d.f*.3),d.z);
    m.rotation.y=time*d.r+d.ph;});}});

  /* gold dust */
  var NG=small?120:300,gp=new Float32Array(NG*3),gs=[];
  for(i=0;i<NG;i++){z=rnd(-6,5);gs.push({x:rnd(-1,1)*xSpread(z)*.6,y:rnd(-H/2,H/2),z:z,f:rnd(.1,.5),ph:rnd(0,6.28)});}
  var gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.BufferAttribute(gp,3));
  var gm=new THREE.PointsMaterial({color:0xffd98a,size:.075,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false,sizeAttenuation:true});
  var dust=new THREE.Points(gg,gm);dust.frustumCulled=false;scene.add(dust);
  items.push({upd:function(){for(var i=0;i<NG;i++){var d=gs[i];
    gp[i*3]=d.x+Math.sin(time*.6+d.ph)*.5;gp[i*3+1]=wrapY(d.y-window.scrollY*.0009*(1+(d.z+6)/8)+time*d.f*.3);gp[i*3+2]=d.z;}
    gg.attributes.position.needsUpdate=true;}});
  THREE_OK=true;
}catch(err){console.warn('3D layer unavailable',err);glEl.style.display='none';}

function size(){
  if(!THREE_OK)return;var w=window.innerWidth,h=window.innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();
}
size();window.addEventListener('resize',size);
window.addEventListener('pointermove',function(e){mx=e.clientX/window.innerWidth-.5;my=e.clientY/window.innerHeight-.5},{passive:true});

var curOp=.55,mqSk=0,mqEl=$('.mq-s');
gsap.ticker.add(function(t,dt){
  /* scrub the anatomy video */
  curP+=(scrubP-curP)*.14;
  var tt=Math.min(dur-.05,curP*(dur-.05));
  if(scrub.readyState>0&&!scrub.seeking&&Math.abs(scrub.currentTime-tt)>.025)scrub.currentTime=tt;
  setCap(Math.min(3,Math.floor(curP*4*.999)));
  tickChaps();

  var y=window.scrollY,dy=y-lastY;lastY=y;
  vel+=((dy*.12)-vel)*.12;
  mqSk+=((-vel*.45)-mqSk)*.15;if(mqEl)mqEl.style.setProperty('--sk',Math.max(-10,Math.min(10,mqSk)).toFixed(2)+'deg');
  if(!THREE_OK)return;
  time+=(reduce?.15:1)*Math.min(dt,50)/1000;
  curOp+=(glTarget-curOp)*.06;glEl.style.opacity=curOp.toFixed(3);
  cam.position.x+=((mx*1.4)-cam.position.x)*.04;cam.position.y+=((-my*.9)-cam.position.y)*.04;cam.lookAt(0,0,0);
  for(var i=0;i<items.length;i++)items[i].upd();
  renderer.render(scene,cam);
});

window.addEventListener('load',function(){ScrollTrigger.refresh()});
})();
