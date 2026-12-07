/* Scroll engine: plain JS (no library, no CDN) so the site also works offline / from a downloaded zip. */
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const mix=document.querySelector('.mix'), scene=document.querySelector('.scene'), vs=[...mix.querySelectorAll('.v')], cp=[...mix.querySelectorAll('.copy')], pg=[...mix.querySelectorAll('.prog i')], hr=document.querySelector('.heroR');
const N=4, ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2; // ease in-out
const durs=vs.map(()=>0); vs.forEach((v,i)=>{const m=()=>{durs[i]=v.duration;v.currentTime=.01};v.readyState>=1?m():v.addEventListener('loadedmetadata',m)});
function render(p){ // p 0..1 across the whole scene
  const t=p*N, idx=Math.min(N-1,Math.floor(t)), local=t-idx;
  vs.forEach((v,i)=>{
    const d=durs[i]; if(d&&i===idx) v.currentTime=Math.min(d-.05,local*d);
    let o=0, sc=1; // crossfade in the last/first 18% of each segment
    if(i===idx){o=1; if(idx<N-1&&local>.82){o=1-ease((local-.82)/.18); sc=1+.08*(1-o)} }
    if(i===idx-1&&local<.18){const e=ease(local/.18);o=1-e; sc=1.08}
    if(i===idx+1&&local>.82){o=ease((local-.82)/.18); sc=.94+.06*o; if(d)v.currentTime=.01}
    v.style.opacity=o; v.style.transform=`scale(${sc})`;
  });
  cp.forEach((c,i)=>{const a=Math.abs(t-(i+.5)); c.style.opacity=i===0&&t<.5?1:Math.max(0,1-a*2.2); c.style.transform=`translateY(${(t-(i+.5))*-60}px)`});
  cp[0].style.transform=`translateY(${-p*N*60}px)`;
  pg.forEach((e,i)=>e.style.setProperty('--p',Math.max(0,Math.min(1,t-i))));
  mix.classList.toggle('flip',idx===2);
  if(hr){const k=Math.max(0,1-t/.3);hr.style.opacity=k;hr.style.pointerEvents=k<.1?'none':'';hr.style.visibility=k<.01?'hidden':'visible'}
}
if(still){vs[0].style.opacity=1}else{
  // sticky scene (CSS) + smoothed progress: cur eases toward the scroll position every frame
  let cur=0,raf=0;
  const target=()=>{const r=scene.getBoundingClientRect();return Math.max(0,Math.min(1,-r.top/Math.max(1,r.height-innerHeight)))};
  const tick=()=>{raf=0;const g=target();cur+=(g-cur)*.14;if(Math.abs(g-cur)<.0004)cur=g;render(cur);if(cur!==g)raf=requestAnimationFrame(tick)};
  const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
  addEventListener('scroll',kick,{passive:true});addEventListener('resize',kick);render(0);kick();
  // iOS only seeks a video that has been played once: prime each on first touch/scroll
  const prime=()=>{vs.forEach(v=>v.play().then(()=>v.pause()).catch(()=>{}));removeEventListener('touchstart',prime);removeEventListener('scroll',prime)};
  addEventListener('touchstart',prime,{passive:true});addEventListener('scroll',prime,{passive:true});
}
// nav background + scroll hint
const nav=document.querySelector('nav'),hint=document.querySelector('.hint');
const onS=()=>{nav.classList.toggle('scrolled',scrollY>40);hint.style.opacity=scrollY>40?0:1};
addEventListener('scroll',onS,{passive:true});onS();
// reveal-on-scroll
window.revealObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');revealObs.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach(e=>still?e.classList.add('in'):revealObs.observe(e));
