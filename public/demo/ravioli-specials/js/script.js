gsap.registerPlugin(ScrollTrigger);const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
ScrollTrigger.create({start:0,end:'max',onUpdate:s=>$('#prog').style.width=s.progress*100+'%'});
$$('[data-n]').forEach(e=>{const n=+e.dataset.n,s=e.dataset.s||'';gsap.to({v:0},{v:n,duration:2,ease:'power2.out',delay:.4,onUpdate:function(){e.textContent=Math.round(this.targets()[0].v)+s}})});
gsap.to('#ring0',{rotation:540,ease:'none',scrollTrigger:{trigger:document.body,start:'top top',end:'bottom bottom',scrub:.6}});

const vsec=$$('#hero,#tom,#cr,#sw,#ch'),vids=vsec.map(s=>s.querySelector('video'));
vids.forEach(v=>{const src=v.getAttribute('src')||'';if(!src.startsWith('data:'))return;try{const b=atob(src.split(',')[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);v.dataset.orig=src;v.src=URL.createObjectURL(new Blob([u],{type:'video/mp4'}));v.addEventListener('error',()=>{if(v.src!==v.dataset.orig){v.src=v.dataset.orig;v.load()}},{once:true})}catch(e){}});
let cur=-1,first=true,auto=true,audioOn=false,mute=false,hold,ac,nb,tw,stage=0;
const stages=['hero','srv','tom','cr','sw','ch','proc','cta'],vidOf={0:0,2:1,3:2,4:3,5:4};
function activate(i){if(cur===i)return;cur=i;vids.forEach((v,k)=>{if(k!==i){v.pause();v.muted=true}});const v=vids[i];if(first&&(v.ended||(v.duration&&v.currentTime>v.duration-.3)))v.currentTime=0;v.loop=!first;v.muted=!audioOn||mute;v.volume=.9;const p=v.play();if(p)p.catch(()=>{v.muted=true;v.play().catch(()=>{})})}
vsec.forEach((s,i)=>{const v=vids[i],bar=s.querySelector('.bar i'),cos=s.querySelectorAll('.co');
 ScrollTrigger.create({trigger:s,start:'top 50%',end:'bottom 50%',onToggle:t=>{if(t.isActive)activate(i);else if(cur===i){v.pause();v.muted=true;cur=-1}}});
 v.addEventListener('timeupdate',()=>{const p=v.duration?v.currentTime/v.duration:0;if(bar)bar.style.width=p*100+'%';cos.forEach((c,k)=>c.style.opacity=(p>.18+k*.25&&p<.97)?1:0)});
 v.addEventListener('ended',()=>{if(first&&auto&&vidOf[stage]===i){ding();runStage(stage+1)}});
 if(s.classList.contains('pin'))gsap.from(s.querySelectorAll('.ov>*'),{y:46,opacity:0,stagger:.09,duration:.8,ease:'power3.out',scrollTrigger:{trigger:s,start:'top 55%',toggleActions:'play none none reverse'}})});
// ---- auto tour (first visit): each video plays to the end, then glides to the next section
const ytop=e=>e.getBoundingClientRect().top+scrollY;
function go(y,d,ease,cb){if(tw)tw.kill();const o={y:scrollY};tw=gsap.to(o,{y,duration:d,ease,onUpdate:()=>scrollTo(0,o.y),onComplete:cb})}
function runStage(k){if(!auto)return;stage=k;const id=stages[k];if(k>0)whoosh();
  if(id==='srv'){const stepTo=i=>{if(!auto)return;go(scrollFor(i),i?1.2:1.4,'power2.inOut',()=>{if(!auto)return;if(i===SL_N-1)hold=gsap.delayedCall(1.8,()=>{if(auto){ding();runStage(k+1)}});else hold=gsap.delayedCall(1.6,()=>stepTo(i+1))})};stepTo(0)}
 else if(id==='proc'){const st=ScrollTrigger.getAll().find(x=>x.trigger===$('#proc'));go(st.start,1.3,'power2.inOut',()=>go(st.end,9,'none',()=>{ding();runStage(k+1)}))}
 else if(id==='cta'){go(ytop($('#cta')),1.5,'power2.inOut',()=>{endFirst()})}
 else if(k>0){const i=vidOf[k];go(ytop(vsec[i]),1.4,'power2.inOut',()=>{activate(i);vids[i].play().catch(()=>{})})}}
function endFirst(){first=false;auto=false;vids.forEach(x=>x.loop=true)}
function takeover(){if(!auto)return;if(tw)tw.kill();if(hold)hold.kill();endFirst()}
['wheel','touchmove'].forEach(e=>addEventListener(e,takeover,{passive:true}));addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','PageUp','PageDown',' ','Home','End'].includes(e.key))takeover()});
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',takeover));
// ---- sound: original video audio (after first tap) + synth effects
if(matchMedia('(pointer:coarse)').matches)$('#hint').textContent='Tap anywhere for sound';
const ev=['pointerdown','touchend','keydown','click','wheel'];
function start(){if(audioOn){ac&&ac.resume();return}audioOn=true;try{ac=new(window.AudioContext||window.webkitAudioContext)();const b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;nb=b}catch(e){}
 const v=vids[cur];if(v){v.muted=false;v.volume=.9;v.play().catch(()=>{})}vids.forEach(x=>{if(x!==v){x.muted=false;const p=x.play();if(p)p.then(()=>{x.pause();x.muted=true}).catch(()=>{x.muted=true})}});$('#hint').style.opacity=0;ev.forEach(e=>removeEventListener(e,start))}
ev.forEach(e=>addEventListener(e,start,{passive:true}));
function noiseHit(f0,f1,dur,g0,q){if(!ac||mute)return;const t=ac.currentTime,s=ac.createBufferSource();s.buffer=nb;const f=ac.createBiquadFilter();f.type='bandpass';f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);const g=ac.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(g0,t+dur*.3);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f).connect(g).connect(ac.destination);s.start(t,Math.random(),dur+.1)}
function ding(){if(!ac||mute)return;const t=ac.currentTime;[784,1175,1568].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t+i*.09);g.gain.linearRampToValueAtTime(.12,t+i*.09+.02);g.gain.exponentialRampToValueAtTime(.001,t+i*.09+.7);o.connect(g).connect(ac.destination);o.start(t+i*.09);o.stop(t+i*.09+.75)})}
const whoosh=()=>noiseHit(400,3400,.8,.2,1.1),tick=()=>noiseHit(2400,1800,.05,.1,7);
let lastY=scrollY,acc=0;addEventListener('scroll',()=>{const d=Math.abs(scrollY-lastY);lastY=scrollY;if(!audioOn||!ac||auto)return;acc+=d;if(acc>180){acc=0;tick()}},{passive:true});
document.addEventListener('visibilitychange',()=>{const v=vids[cur];if(!v)return;document.hidden?v.pause():v.play().catch(()=>{});if(ac)document.hidden?ac.suspend():ac.resume()});

// ---- rotating filling slider: scroll scrubs one continuous position (0..N-1)
const SL_N=4,COL=['#b5341e', '#a2692a', '#3f6b3a', '#c4651a'],TITLES=['Tomato & Parmesan', 'Cream & Spinach', 'Tomato Basil', 'Butternut & Sage'],TURN=45;
const rfs=$('#rfs'),cake=$('.rfs-cake'),dot=$('.rfs-dot'),ph=$$('.rfs-cake img'),tx=$$('.rfs-txt'),nm=$$('.rfs-ring text'),dl=$$('.rfs-decor[data-side=l]'),dr=$$('.rfs-decor[data-side=r]'),srl=$('.rfs-sr');
const cl=(v,a,b)=>v<a?a:v>b?b:v;
const ANG=Array.from({length:SL_N},(_,i)=>(i-(SL_N-1)/2)*Math.min(33,140/(SL_N-1)));
const mix=COL.map((c,i)=>gsap.utils.interpolate(c,COL[Math.min(i+1,SL_N-1)]));
const lerpAt=(a,p)=>{const i=cl(Math.floor(p),0,SL_N-1),j=Math.min(i+1,SL_N-1);return a[i]+(a[j]-a[i])*(p-i)};
const still=matchMedia('(prefers-reduced-motion: reduce)');let act=0;
function slideFx(){if(!audioOn||mute||!ac)return;noiseHit(700,2800,.4,.14,1.3);const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(520,t);o.frequency.exponentialRampToValueAtTime(880,t+.12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.08,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.32)}
function apply(p){const st=still.matches,fl=Math.floor(p),base=cl(fl,0,SL_N-1);
 rfs.style.backgroundColor=mix[base](p-base);
 cake.style.transform='rotate('+(st?0:p*TURN)+'deg)';dot.style.transform='rotate('+lerpAt(ANG,p)+'deg)';
 for(let i=0;i<SL_N;i++){const d=p-i,near=Math.max(0,1-Math.abs(d)),t=cl(d,-1,1),a=Math.abs(t);
  ph[i].style.opacity=i===fl?1:i===fl+1?p-fl:0;
  tx[i].style.opacity=Math.max(0,1-Math.abs(d)*1.6);tx[i].style.visibility=Math.abs(d)<.7?'visible':'hidden';
  tx[i].style.transform=st?'none':'translateY(calc(var(--u) * '+(-d*1.6).toFixed(3)+'))';
  nm[i].style.opacity=.62+.38*near;
  dl[i].style.opacity=1-a;dr[i].style.opacity=1-a;
  dl[i].style.transform=st?'none':'translate(calc(var(--u) * '+(-5*a)+'),calc(var(--u) * '+(-5*a)+')) rotate('+(-28*t)+'deg) scale('+(1-.2*a)+')';
  dr[i].style.transform=st?'none':'translate(calc(var(--u) * '+(5*a)+'),calc(var(--u) * '+(-5*a)+')) rotate('+(28*t)+'deg) scale('+(1-.2*a)+')'}
 const now=Math.round(p);if(now!==act){act=now;nm.forEach((n,k)=>n.setAttribute('aria-pressed',k===now));tx.forEach((x,k)=>x.setAttribute('aria-hidden',k!==now));srl.textContent=(now+1)+' of '+SL_N+': '+TITLES[now];slideFx()}}
const snapN=gsap.utils.snap(1/(SL_N-1));
const SRV=ScrollTrigger.create({trigger:'#srv',start:'top top',end:'bottom bottom',
 snap:still.matches?undefined:{snapTo:v=>auto?v:snapN(v),duration:{min:.25,max:.7},delay:.08,ease:'power2.inOut'},
 onUpdate:s=>apply(s.progress*(SL_N-1)),onRefresh:s=>apply(s.progress*(SL_N-1))});
apply(SRV.progress*(SL_N-1));still.addEventListener('change',()=>apply(SRV.progress*(SL_N-1)));
const scrollFor=i=>SRV.start+(SRV.end-SRV.start)*i/(SL_N-1);
const rgo=i=>scrollTo({top:scrollFor(cl(i,0,SL_N-1)),behavior:still.matches?'auto':'smooth'});
$$('.rfs-nav').forEach(b=>b.addEventListener('click',()=>{takeover();rgo(act+(b.dataset.dir==='next'?1:-1))}));
nm.forEach((n,i)=>{n.addEventListener('click',()=>{takeover();rgo(i)});n.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();takeover();rgo(i)}})});
rfs.addEventListener('keydown',e=>{if(e.key==='ArrowRight')rgo(act+1);else if(e.key==='ArrowLeft')rgo(act-1);else return;takeover();e.preventDefault()});
// ---- header controls: sound on/off, replay the auto tour
const rb=$('#rp');
rb.addEventListener('click',()=>{if(tw)tw.kill();if(hold)hold.kill();first=true;auto=true;stage=0;cur=-1;vids.forEach(v=>{v.pause();v.currentTime=0});scrollTo(0,0);activate(0);whoosh()});

ScrollTrigger.create({trigger:'#cta',start:'top 60%',onEnter:()=>{endFirst()}});
addEventListener('load',()=>{scrollTo(0,0)});
const trk=$('#trk');gsap.to(trk,{x:()=>-(trk.scrollWidth-innerWidth),ease:'none',scrollTrigger:{trigger:'#proc',pin:true,scrub:.6,end:()=>'+='+(trk.scrollWidth-innerWidth+innerHeight*.5),invalidateOnRefresh:true}});
gsap.from('.cta .t>*',{y:40,opacity:0,stagger:.1,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'#cta',start:'top 60%',toggleActions:'play none none reverse'}});
