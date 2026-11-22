gsap.registerPlugin(ScrollTrigger);const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const secs=$$('.pin'),vids=secs.map(s=>s.querySelector('video')),dots=$('#dots');let cur=-1,audioOn=false,ac,nb;let first=true;
// load videos as blob URLs (more reliable than huge data: URIs, esp. iOS); fall back to original on error
vids.forEach(v=>{const src=v.getAttribute('src')||'';if(!src.startsWith('data:'))return;try{const b=atob(src.split(',')[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);v.dataset.orig=src;v.src=URL.createObjectURL(new Blob([u],{type:'video/mp4'}));v.addEventListener('error',()=>{if(v.src!==v.dataset.orig){v.src=v.dataset.orig;v.load();if(cur>-1&&vids[cur]===v)v.play().catch(()=>{})}},{once:true})}catch(e){}});
// first visit only: when a video finishes, glide to the next section; after the last one, go to the end, then loop normally
function endFirst(){first=false;vids.forEach(x=>x.loop=true)}
vids.forEach((v,i)=>v.addEventListener('ended',()=>{if(!first||cur!==i)return;if(i<secs.length-1){secs[i+1].scrollIntoView({behavior:'smooth'})}else{endFirst();$('#cta').scrollIntoView({behavior:'smooth'})}}));
secs.forEach((s,i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Go to section '+(i+1));b.onclick=()=>s.scrollIntoView({behavior:'smooth'});dots.appendChild(b);
 const bar=s.querySelector('.bar i'),v=vids[i];
 ScrollTrigger.create({trigger:s,start:'top 50%',end:'bottom 50%',onToggle:t=>{if(t.isActive)activate(i)}});
 ScrollTrigger.create({trigger:s,start:'top top',end:'bottom bottom',scrub:true,onUpdate:t=>bar.style.width=t.progress*100+'%'});
 gsap.fromTo(v,{scale:1.14},{scale:1,ease:'none',scrollTrigger:{trigger:s,start:'top bottom',end:'top top',scrub:true}});
 gsap.from(s.querySelectorAll('.ov>*'),{y:46,opacity:0,stagger:.09,duration:.8,ease:'power3.out',scrollTrigger:{trigger:s,start:'top 55%',toggleActions:'play none none reverse'}});
 const r=s.querySelector('.ring');if(r)gsap.to(r,{rotation:540,ease:'none',scrollTrigger:{trigger:s,start:'top bottom',end:'bottom top',scrub:.6}})});
function activate(i){if(cur===i)return;if(cur>-1&&ac&&audioOn)whoosh();cur=i;vids.forEach((v,k)=>{if(k!==i){v.pause();v.muted=true}});
 [...dots.children].forEach((d,k)=>d.classList.toggle('on',k===i));const v=vids[i];if(first&&(v.ended||(v.duration&&v.currentTime>v.duration-.3)))v.currentTime=0;v.loop=!first;v.muted=!audioOn;v.volume=.9;const p=v.play();if(p)p.catch(()=>{v.muted=true;v.play().catch(()=>{})})}
ScrollTrigger.create({trigger:'#cta',start:'top 60%',onEnter:()=>{endFirst();vids.forEach(v=>v.pause());cur=-1},onLeaveBack:()=>{}});
document.addEventListener('visibilitychange',()=>{const v=vids[cur];if(!v)return;document.hidden?v.pause():v.play().catch(()=>{});if(ac)document.hidden?ac.suspend():ac.resume()});
// audio: original video sound unlocks on first gesture; synth effects on top
if(matchMedia('(pointer:coarse)').matches)$('#hint').textContent='Tap anywhere for sound';const ev=['pointerdown','touchend','keydown','click','wheel'];
function start(){if(audioOn){ac&&ac.resume();return}audioOn=true;try{ac=new(window.AudioContext||window.webkitAudioContext)();const b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;nb=b}catch(e){}
 const v=vids[cur];if(v){v.muted=false;v.volume=.9;v.play().catch(()=>{})}vids.forEach(x=>{if(x!==v){x.muted=false;const p=x.play();if(p)p.then(()=>{x.pause();x.muted=true}).catch(()=>{x.muted=true})}});$('#hint').style.opacity=0;ev.forEach(e=>removeEventListener(e,start))}
ev.forEach(e=>addEventListener(e,start,{passive:true}));
function noiseHit(f0,f1,dur,gain,q){if(!ac)return;const t=ac.currentTime,s=ac.createBufferSource();s.buffer=nb;const f=ac.createBiquadFilter();f.type='bandpass';f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);const g=ac.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(gain,t+dur*.3);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f).connect(g).connect(ac.destination);s.start(t,Math.random(),dur+.1)}
const whoosh=()=>noiseHit(500,3200,.55,.16,1.2),tick=()=>noiseHit(2400,1800,.05,.1,7);
let lastY=scrollY,acc=0;addEventListener('scroll',()=>{const d=Math.abs(scrollY-lastY);lastY=scrollY;if(!audioOn||!ac)return;acc+=d;if(acc>180){acc=0;tick()}},{passive:true});
