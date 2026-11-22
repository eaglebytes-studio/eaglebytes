gsap.registerPlugin(ScrollTrigger);const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// background mixing for non-video sections
const stops=[[22,13,8],[74,40,22],[190,138,82],[243,232,214]],mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const ex=$('#ex'),root=document.documentElement;


// scrubbed videos + progress bar + chips + callouts
$$('.pin').forEach(s=>{const v=s.querySelector('video[data-s]'),bar=s.querySelector('.bar i'),chips=s.querySelectorAll('.chips .tag'),cos=s.querySelectorAll('.co');let tgt=0;
 ScrollTrigger.create({trigger:s,start:'top top',end:'bottom bottom',scrub:true,onUpdate:self=>{const p=self.progress;tgt=p*(v.duration||1)*.98;bar.style.width=p*100+'%';
  chips.forEach((c,i)=>{const on=p>.2+i*.15;c.style.opacity=on?1:0;c.style.transform=on?'none':'translateY(12px)';c.style.transition='.5s'});
  cos.forEach((c,i)=>{const on=p>.15+i*.25&&p<.97;c.style.opacity=on?1:0;c.style.transition='opacity .5s'})}});
 v.addEventListener('loadedmetadata',()=>v.currentTime=.01);gsap.ticker.add(()=>{if(v.duration&&Math.abs(v.currentTime-tgt)>.03)v.currentTime+=(tgt-v.currentTime)*.3})});
document.querySelectorAll('.elogo').forEach(i=>i.src=document.querySelector('.logo img').src);const exT=$('#exT');ScrollTrigger.create({trigger:'#ex',start:'top top',end:'bottom bottom',scrub:true,onUpdate:s=>{exT.style.opacity=Math.max(0,1-s.progress*6)}});
// ---- audio: continuous ambient bed + scroll ticks + machine, auto-starts on first gesture, no button
let ac,nb,mg,mf,og,started=false,lastY=scrollY,acc=0;
const noise=()=>{const b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b};
function start(){if(started){ac&&ac.state!=='running'&&ac.resume();return}started=true;ac=new(window.AudioContext||window.webkitAudioContext)();nb=noise();
 const m=ac.createGain();m.gain.value=0;m.gain.linearRampToValueAtTime(.5,ac.currentTime+4);m.connect(ac.destination);
 const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=600;lp.connect(m);
 [[110,0],[165.2,4],[220.4,-5],[277.4,3]].forEach(([f,d],i)=>{const o=ac.createOscillator();o.type='triangle';o.frequency.value=f;o.detune.value=d;const g=ac.createGain();g.gain.value=.045/(i+1);const l=ac.createOscillator();l.frequency.value=.07+i*.03;const lg=ac.createGain();lg.gain.value=.02;l.connect(lg).connect(g.gain);o.connect(g).connect(lp);o.start();l.start()});
 const rs=ac.createBufferSource();rs.buffer=nb;rs.loop=true;const rf=ac.createBiquadFilter();rf.type='lowpass';rf.frequency.value=380;const rg=ac.createGain();rg.gain.value=.03;rs.connect(rf).connect(rg).connect(m);rs.start();
 const s=ac.createBufferSource();s.buffer=nb;s.loop=true;mf=ac.createBiquadFilter();mf.type='bandpass';mf.frequency.value=2500;mf.Q.value=.7;mg=ac.createGain();mg.gain.value=0;s.connect(mf).connect(mg).connect(ac.destination);s.start();
 const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=48;og=ac.createGain();og.gain.value=0;o.connect(og).connect(ac.destination);o.start();
 $('#hint').style.opacity=0;['pointerdown','touchend','keydown','click','wheel'].forEach(e=>removeEventListener(e,start))}
['pointerdown','touchend','keydown','click','wheel'].forEach(e=>addEventListener(e,start,{passive:true}));document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});
function tick(){const t=ac.currentTime,s=ac.createBufferSource();s.buffer=nb;const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=1800+Math.random()*900;f.Q.value=6;const g=ac.createGain();g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.05);s.connect(f).connect(g).connect(ac.destination);s.start(t,Math.random(),.06)}
$('#brew').onclick=()=>{start();if(!ac)return;const t=ac.currentTime;og.gain.cancelScheduledValues(t);og.gain.setValueAtTime(0,t);og.gain.linearRampToValueAtTime(.09,t+.4);og.gain.setValueAtTime(.09,t+2);og.gain.linearRampToValueAtTime(0,t+2.4);mf.frequency.setValueAtTime(900,t+1.6);mf.frequency.linearRampToValueAtTime(4200,t+3);mg.gain.cancelScheduledValues(t);mg.gain.setValueAtTime(0,t+1.6);mg.gain.linearRampToValueAtTime(.3,t+2.2);mg.gain.setValueAtTime(.26,t+4.5);mg.gain.linearRampToValueAtTime(0,t+5.5)};
const msec=$('#mc');let sp=0,idle;
addEventListener('scroll',()=>{const d=Math.abs(scrollY-lastY);lastY=scrollY;if(!ac||ac.state!=='running')return;acc+=d;if(acc>130){acc=0;tick()}
 const r=msec.getBoundingClientRect();if(r.top<=0&&r.bottom>=innerHeight){const t=ac.currentTime;mf.frequency.setTargetAtTime(1500+Math.min(d,80)*40,t,.1);mg.gain.setTargetAtTime(Math.min(.25,d*.006),t,.08);og.gain.setTargetAtTime(Math.min(.06,d*.003),t,.1);clearTimeout(idle);idle=setTimeout(()=>{mg.gain.setTargetAtTime(0,ac.currentTime,.25);og.gain.setTargetAtTime(0,ac.currentTime,.25)},250)}},{passive:true});
