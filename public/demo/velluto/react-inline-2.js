/* ---- sound: synthesised with Web Audio (no files). Off until the visitor taps the Sound button (browsers block audio before a tap). ---- */
(()=>{
let on=false,ctx=null;try{on=localStorage.getItem('velluto_sound')==='1'}catch(e){}
const AC=window.AudioContext||window.webkitAudioContext;
const getCtx=()=>{if(!AC)return null;if(!ctx)ctx=new AC();if(ctx.state==='suspended')ctx.resume();return ctx};
// one soft bell-like note: sine + a quiet octave overtone, quick attack, exponential decay
function note(f,t0=0,dur=.35,vol=.16,type='sine'){
  const c=getCtx();if(!c)return;const t=c.currentTime+t0;
  [[1,1],[2,.25]].forEach(([m,g])=>{const o=c.createOscillator(),a=c.createGain();o.type=type;o.frequency.value=f*m;
    a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(vol*g,t+.01);a.gain.exponentialRampToValueAtTime(.0001,t+dur);
    o.connect(a).connect(c.destination);o.start(t);o.stop(t+dur+.05)});
}
const N=[523.25,659.25,783.99,1046.5]; // C5 E5 G5 C6 — the "da da da da"
const sfx={
  stage:i=>note(N[i],0,.55,.18),                       // one note per scroll stage
  jingle:()=>N.forEach((f,i)=>note(f,i*.14,i===3?.8:.3,.18)), // da da da daaa
  pop:()=>{note(880,0,.12,.12,'triangle');note(1320,.07,.18,.1,'triangle')},
  tick:()=>note(660,0,.07,.08,'triangle')
};
const play=k=>{if(on)try{sfx[k.n](k.i)}catch(e){}};
let song=null,music=false;
function musicOn(){music=true;if(!song){song=new Audio('media/song.mp3');song.loop=true;song.volume=.7}song.play().catch(()=>{})}
function musicOff(){music=false;if(song)song.pause()}
const go=(n,i)=>{if(!on||(music&&(n==='stage'||n==='jingle')))return;try{sfx[n](i)}catch(e){}};

// nav toggle
const b=document.createElement('button');b.className='cartbtn';b.style.cssText+=';padding:9px 12px;margin-left:16px';
const paint=()=>{b.textContent=on?'🔊':'🔈';b.setAttribute('aria-label',on?'Turn sound off':'Turn sound on');b.setAttribute('aria-pressed',on);b.title=on?'Sound on':'Sound off'};
b.onclick=()=>{on=!on;try{localStorage.setItem('velluto_sound',on?'1':'0')}catch(e){}paint();if(on){getCtx();musicOn()}else musicOff()};
paint();document.querySelector('.cartbtn').before(b);
// if the visitor had sound on last time, wake audio on their first tap
if(on)addEventListener('pointerdown',()=>{getCtx();musicOn()},{once:true});

// scroll stages: play note i when the active video changes
let last=0;const _r=window.render;
if(typeof _r==='function')window.render=p=>{_r(p);const i=Math.min(3,Math.floor(p*4));if(i!==last){go('stage',i);last=i}};
// shop clicks
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
  if(t.dataset.add!==undefined||t.id==='addD')go('pop');
  else if(t.dataset.p!==undefined||t.dataset.m!==undefined||t.id==='qp'||t.id==='qm')go('tick')});
// booking confirmed
const bk=document.getElementById('bkBody');
if(bk)new MutationObserver(()=>{if(bk.querySelector('.ok'))go('jingle')}).observe(bk,{childList:true});
window.__sfx={sfx,get on(){return on}};
})();
