const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],rnd=Math.random,TAU=Math.PI*2,PI=Math.PI;let cur=0;
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ---------- content ---------- */
const wd=t=>t.split(' ').map(w=>w[0]==='*'?`<span class="mask" aria-hidden="true"><span data-w class="w accent">${w.slice(1,-1)}</span></span>`:`<span class="mask" aria-hidden="true"><span data-w class="w">${w}</span></span>`).join(' ');
const fl=t=>t.split(' ').map(w=>`<span data-fill class="f" aria-hidden="true">${w} </span>`).join('');
const facts=f=>`<dl>${f.map(([a,b])=>`<div><dt data-rise class="eyebrow">${a}</dt><dd data-rise>${b}</dd><i data-line></i></div>`).join('')}</dl>`;
const CH=[
 {id:'brahma',n:'I',role:'The Creator',deva:'ब्रह्मा',name:'Brahma',gl:'srishti · creation',word:'सृष्टि',g:'R',r:'',h:'From the lotus, *everything* begins',b:'Brahma is born from a lotus that rises out of the navel of Vishnu. Seated on it, he brings the worlds into being: the first act, creation.',f:[['Consort','Saraswati'],['Mount','Hamsa, the swan'],['Emblems','The Vedas, a rosary, a water pot']]},
 {id:'vishnu',n:'II',role:'The Preserver',deva:'विष्णु',name:'Vishnu',gl:'sthiti · preservation',word:'स्थिति',g:'L',r:'r',h:'The wheel that *holds* the worlds in place',b:'Vishnu sustains what has been made. When the balance tips he descends as an avatar to restore it, and the Sudarshana Chakra, his discus, turns at his finger.',f:[['Consort','Lakshmi'],['Mount','Garuda, the eagle'],['Emblems','Discus, conch, mace, lotus']]},
 {id:'shiva',n:'III',role:'The Dissolver',deva:'शिव',name:'Shiva',gl:'samhara · dissolution',word:'संहार',g:'R',r:'',h:'What ends, so that it may *begin* again',b:'Shiva dissolves the worlds at the close of each cycle so that creation can start over. His trident is often read as the three acts, and the drum tied to it is said to sound the rhythm of creation.',f:[['Consort','Parvati'],['Mount','Nandi, the bull'],['Emblems','Trident, drum, the crescent moon']]}];
const band=d=>`<div class="band" aria-hidden="true"><div class="mq" data-marquee="${d}">${[...Array(3)].map(()=>[['सृष्टि',1],['Creation'],['स्थिति',1],['Preservation'],['संहार',1],['Dissolution']].map(([t,v])=>`<span><span class="${v?'dv gilt':'en'}">${t}</span><s></s></span>`).join('')).join('')}</div></div>`;
$('#app').innerHTML=`<section class="ch hero" data-chapter data-hero id="hero" data-i="0"><div class="panel" data-panel><video class="hero-video" autoplay muted loop playsinline preload="auto" aria-hidden="true" tabindex="-1"><source src="assets/trimurti-web.mp4" type="video/mp4"></video><p class="t" data-title>Trimurti</p>
<h1 aria-label="One reality, three faces">${wd('One reality, *three* faces')}</h1><p data-rise>To create, to sustain, to dissolve. Three acts of one cosmos, and the three forms that hold them.</p>
<div class="cue eyebrow" data-rise><s></s>Scroll</div></div></section>`+band(1)+
CH.map((c,i)=>`<section class="ch" data-chapter id="${c.id}" data-i="${i+1}"><div class="panel" data-panel><span class="ghost ${c.g}" data-ghost data-dir="${c.g==='L'?1:-1}" aria-hidden="true">${c.word}</span>
<div class="grid"><div class="c5 ${c.r}"><p class="eyebrow row1" data-rise><em>${c.n}</em><s></s><span>${c.role}</span></p>
<div class="nm"><span class="deva gilt" data-wipe lang="sa">${c.deva}</span><span class="eyebrow" data-rise>${c.name} · ${c.gl}</span></div>
<h2 aria-label="${c.h.replace(/\*/g,'')}">${wd(c.h)}</h2><p class="b" aria-label="${c.b}">${fl(c.b)}</p>${facts(c.f)}</div></div></div></section>`).join('')+band(-1)+
`<section class="ch" data-chapter id="darshan" data-i="4"><div class="panel" data-panel><div class="grid" style="align-items:center"><div class="d4"><div class="nm"><span class="deva gilt" data-wipe lang="sa" style="font-size:clamp(2.4rem,5vw,4.6rem)">दर्शन</span><span class="eyebrow" data-rise>Darshan</span></div>
<h2 aria-label="Come and see for yourself">${wd('Come and *see* for yourself')}</h2><p class="b" aria-label="The lamps are lit four times a day. Arrive a little before the aarti, and stay for the quiet after it.">${fl('The lamps are lit four times a day. Arrive a little before the aarti, and stay for the quiet after it.')}</p></div>
<div class="d3 times"><dl>${[['Mangala aarti','05:30'],['Midday aarti','12:00'],['Sandhya aarti','18:45'],['Shayana aarti','21:00']].map(([a,b])=>`<div class="row"><dt data-rise class="eyebrow">${a}</dt><dd data-rise>${b}</dd><i data-line></i></div>`).join('')}</dl>
<div data-rise style="margin-top:1.25rem"><a href="#visit" class="cta">Plan your visit<u aria-hidden="true"><b>→</b><b>→</b></u></a></div></div></div></div></section>`;
$('#fh').setAttribute('aria-label','The lamp is lit.');$('#fh').innerHTML=wd('The lamp is *lit*')+'<span class="mask" aria-hidden="true"><span data-w class="w">.</span></span>';
$('#rail').innerHTML=['Om','Brahma','Vishnu','Shiva','Darshan'].map(n=>`<li><span class="eyebrow l">${n}</span><i></i></li>`).join('');

/* ---------- WebGL particle engine (same method as the original: 90k points, per-point staggered morph) ---------- */
const aR=()=>(rnd()+rnd()+rnd()-1.5)*.8;
async function glyph(ch,font){try{await document.fonts.load(`400 300px ${font}`,ch)}catch(e){}
 const cn=document.createElement('canvas');cn.width=cn.height=600;const g=cn.getContext('2d',{willReadFrequently:true});g.fillStyle='#fff';g.textBaseline='alphabetic';g.font=`400 360px ${font}, "Kohinoor Devanagari","Noto Sans Devanagari",serif`;
 const m=g.measureText(ch),a=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,s=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;
 g.fillText(ch,(600-a)/2+m.actualBoundingBoxLeft,(600-s)/2+m.actualBoundingBoxAscent);
 const o=g.getImageData(0,0,600,600).data,f=(x,y)=>x>=0&&y>=0&&x<600&&y<600&&o[(600*y+x)*4+3]>120,inn=[],edge=[];
 for(let y=0;y<600;y++)for(let x=0;x<600;x++)if(f(x,y))(f(x-1,y)&&f(x+1,y)&&f(x,y-1)&&f(x,y+1)?inn:edge).push(x,y);
 const u=17/Math.max(a,s,1);
 return N=>{const t=new Float32Array(3*N);for(let i=0;i<N;i++){const e=i%20;
  if(e<16&&edge.length){const n=e<8||!inn.length,r=n?edge:inn,k=2*Math.floor(rnd()*(r.length/2));t[3*i]=(r[k]+rnd()-300)*u;t[3*i+1]=(300-r[k+1]-rnd())*u;t[3*i+2]=aR()*(n?.12:.55)}
  else if(e<19){const ring=.4>rnd(),n=Math.floor(72*rnd()),an=ring?rnd()*TAU:n/72*TAU,r=ring?12.4+(.5>rnd()?0:.35):13.1+rnd()*(n%2?1.1:2.4);t[3*i]=r*Math.cos(an);t[3*i+1]=r*Math.sin(an);t[3*i+2]=-1.2+.1*aR()}
  else{t[3*i]=26*aR();t[3*i+1]=16*aR();t[3*i+2]=9*aR()}}return t}}
/*GEN*/
function lotus(N){const t=new Float32Array(3*N),L=[{p:8,len:4.4,open:1.3,w:1.35,bend:.3},{p:8,len:6.4,open:1.05,w:1.9,bend:.45},{p:10,len:8.4,open:.78,w:2.3,bend:.6},{p:12,len:10.1,open:.48,w:2.5,bend:.75},{p:14,len:11.3,open:.2,w:2.6,bend:.9}],wt=L.map(l=>l.len*l.w*Math.sqrt(l.p)),tot=wt.reduce((a,b)=>a+b,0);
 for(let i=0;i<N;i++){const m=i%20;
  if(m===0){if(.45>rnd()){const r=1.45*Math.sqrt(rnd()),a=rnd()*TAU;t[3*i]=r*Math.cos(a);t[3*i+1]=-2.3+.05*aR();t[3*i+2]=r*Math.sin(a)}else{const a=Math.floor(44*rnd())/44*TAU,k=.35>rnd()?1:rnd();t[3*i]=Math.cos(a)*(1.55+.95*k);t[3*i+1]=-2.5+1.5*k;t[3*i+2]=Math.sin(a)*(1.55+.95*k)}continue}
  if(m===1){const r=12.2+2.1*Math.floor(3*rnd()),a=rnd()*TAU;t[3*i]=r*Math.cos(a)+.06*aR();t[3*i+1]=-3.6;t[3*i+2]=r*Math.sin(a)+.06*aR();continue}
  let s=rnd()*tot,o=0;while(o<L.length-1&&s>wt[o])s-=wt[o++];const l=L[o],h=Math.floor(rnd()*l.p)/l.p*TAU+.5*o,c=Math.pow(rnd(),.72),u=rnd(),d=u<.32?(.5>rnd()?-1:1):u<.4?.04*aR():2*rnd()-1,p=l.w*Math.sin(PI*Math.pow(c,.72)),f=l.open-l.bend*c*c/3,mm=l.len*c*Math.cos(f);
  t[3*i]=mm*Math.cos(h)-d*p*Math.sin(h);t[3*i+1]=l.len*c*Math.sin(f)+.2*d*d*p*Math.cos(l.open)-3;t[3*i+2]=mm*Math.sin(h)+d*p*Math.cos(h)}return t}
function chakra(N){const t=new Float32Array(3*N);for(let i=0;i<N;i++){const e=i%20;let n=0,r=rnd()*TAU,a=.16*aR(),s=0,o=0;
  if(e<4)n=.6>rnd()?(.5>rnd()?8.9:8.1):8.1+rnd()*.8;
  else if(e<9){const k=rnd(),L=2.2*Math.pow(1-k,1.6),q=.55>rnd()?1:rnd();n=8.9+L*q;r=(Math.floor(24*rnd())+k)/24*TAU+L*q*.07}
  else if(e<13){const g=Math.floor(8*rnd())/8*TAU,k=rnd(),w=.14+.55*Math.sin(PI*k),d=.6>rnd()?(.5>rnd()?-1:1):2*rnd()-1;n=2.1+6*k;r=g;s=-Math.sin(g)*d*w;o=Math.cos(g)*d*w}
  else if(e<15)n=6.6+(.5>rnd()?0:.28);
  else if(e<18){const k=rnd();n=k<.4?2.1:k<.8?1.7*Math.pow(Math.abs(Math.cos(4*r)),.6):.45*rnd()}
  else if(e<19){a=(.5>rnd()?-1:1)*.45;n=.5>rnd()?8.9:8.1}
  else{n=10+7*Math.pow(rnd(),2);a=2.5*aR()}
  t[3*i]=n*Math.cos(r)+s;t[3*i+1]=n*Math.sin(r)+o;t[3*i+2]=a}return t}
function trident(N){const t=new Float32Array(3*N),bez=(u,sd)=>{const P=[[0,3.4],[5.6*sd,3],[4.7*sd,7],[3.4*sd,10.4]],n=1-u,f=k=>n*n*n*P[0][k]+3*n*n*u*P[1][k]+3*n*u*u*P[2][k]+u*u*u*P[3][k],d=k=>3*n*n*(P[1][k]-P[0][k])+6*n*u*(P[2][k]-P[1][k])+3*u*u*(P[3][k]-P[2][k]),dx=d(0),dy=d(1),l=Math.hypot(dx,dy)||1;return[f(0),f(1),-dy/l,dx/l]};
 for(let i=0;i<N;i++){const e=i%100;let x=0,y=0,z=.1*aR();
  if(e<14){const a=rnd()*TAU,c=.14>rnd(),rad=c?.36:.2;x=rad*Math.cos(a);z=rad*Math.sin(a);y=c?[-11.5,-5.5,2.6][Math.floor(3*rnd())]+.25*rnd():-11.5+14.8*rnd()}
  else if(e<34){const k=rnd(),w=1.1*Math.pow(Math.sin(PI*Math.pow(k,.55)),.9)*(1-.2*k),q=rnd();x=(q<.45?(.5>rnd()?-1:1):q<.55?0:2*rnd()-1)*w;y=3.5+8*k}
  else if(e<74){const k=rnd(),[hx,hy,nx,ny]=bez(k,e%2?1:-1),th=.14*(1-k)+.93*Math.pow(Math.sin(PI*k),1.2)*k,c=.5>rnd()?(.5>rnd()?-1:1):2*rnd()-1;x=hx+nx*c*th;y=hy+ny*c*th}
  else if(e<79){const p=Math.acos(2*rnd()-1),a=rnd()*TAU;x=.78*Math.sin(p)*Math.cos(a);y=3.3+.78*Math.cos(p);z=.78*Math.sin(p)*Math.sin(a)}
  else if(e<91){const a=rnd()*TAU;if(.7>rnd()){const k=2*rnd()-1,rad=.42+.8*Math.abs(k);x=1.5*k;y=.3+rad*Math.cos(a);z=rad*Math.sin(a)}else{const rad=.6>rnd()?1.22:1.22*Math.sqrt(rnd());x=(.5>rnd()?-1:1)*1.5;y=.3+rad*Math.cos(a);z=rad*Math.sin(a)}}
  else if(e<96){let ex=0,ey=0;for(let j=0;j<40;j++){const a=rnd()*TAU,n=.4>rnd()?1.6:1.6*Math.sqrt(rnd());ex=n*Math.cos(a);ey=n*Math.sin(a);if(Math.hypot(ex-.7,ey-.42)>1.5)break}x=8.3+ex;y=9.4+ey}
  else{const p=Math.acos(2*rnd()-1),a=rnd()*TAU,rad=11+7*rnd();x=rad*Math.sin(p)*Math.cos(a);y=rad*Math.cos(p)*.85;z=rad*Math.sin(p)*Math.sin(a)}
  t[3*i]=x;t[3*i+1]=y;t[3*i+2]=z}return t}
function diya(N){const t=new Float32Array(3*N);for(let i=0;i<N;i++){const e=i%100,n=rnd()*TAU;let x=0,y=0,z=0;
  if(e<26){const k=.25>rnd()?1:Math.pow(rnd(),.7),rad=5.4*Math.pow(k,.42);x=rad*Math.cos(n);z=rad*Math.sin(n)+1.5*Math.pow(Math.max(0,Math.sin(n)),8)*k;y=-9.4+3.4*k}
  else if(e<30){const k=.5>rnd()?1.7:1.7*Math.sqrt(rnd());x=k*Math.cos(n);z=k*Math.sin(n);y=-9.4}
  else if(e<35){const k=4.9*Math.sqrt(rnd());x=k*Math.cos(n);z=k*Math.sin(n);y=-6.5}
  else if(e<86){const k=Math.pow(rnd(),.9),w=2.6*Math.pow(Math.sin(PI*Math.pow(k,.5)),1.15)*(1-.3*k),q=rnd(),o=q<.3?1:q<.55?.35*rnd():Math.sqrt(rnd());x=w*o*Math.cos(n);z=w*o*Math.sin(n)*.8;y=-6.2+13.5*k}
  else if(e<94){x=7*aR();y=.5+7*aR();z=4*aR()-2}
  else{x=2.4*aR();y=6+9*rnd();z=2*aR()}
  t[3*i]=x;t[3*i+1]=y;t[3*i+2]=z}return t}
/*ENDGEN*/
const z0=()=>0;
const CFG=[
 {cam:[0,0,30],look:[0,0,0],fov:50,at:[0,4],scale:.56,atM:[0,5.6],scaleM:.34,turn:e=>.3*Math.sin(.3*e),roll:z0,wobble:.05,flick:0,bright:.8,warm:'#ffe2a0',cool:'#ff5a1a',tint:'#2c1306'},
 {cam:[0,11,26],look:[0,-1,0],fov:50,at:[7.4,0],scale:.8,atM:[0,6],scaleM:.4,turn:e=>.1*e,roll:z0,wobble:.08,flick:0,bright:.78,warm:'#fff3ea',cool:'#ff4f9a',tint:'#2b0a1d'},
 {cam:[0,0,30],look:[0,0,0],fov:50,at:[-8.4,0],scale:.9,atM:[0,6.6],scaleM:.42,turn:e=>.55*Math.sin(.3*e),roll:e=>-(.45*e),wobble:.04,flick:0,bright:.72,warm:'#ffe9a6',cool:'#2f7dff',tint:'#06172e'},
 {cam:[0,.5,31],look:[0,0,0],fov:50,at:[8.4,0],scale:.92,atM:[0,6.4],scaleM:.4,turn:e=>.75*Math.sin(.35*e),roll:z0,wobble:.04,flick:0,bright:.8,warm:'#f3f1ff',cool:'#6d5cff',tint:'#100d2a'},
 {cam:[0,.5,30],look:[0,0,0],fov:50,at:[0,.5],scale:.95,atM:[0,5.8],scaleM:.42,turn:e=>.12*e,roll:z0,wobble:.06,flick:1,bright:.8,warm:'#fff4b8',cool:'#ff5e0e',tint:'#2b1403'}];
const VS=`
attribute vec3 aPosB;
attribute vec4 aRand;
uniform float uMix, uTime, uSize, uPx, uWobA, uWobB, uAngA, uAngB, uRollA, uRollB, uFlickA, uFlickB, uPtrAmp, uFocus;
uniform vec3 uPtr;
varying float vGrad, vTw, vCore, vPush, vFade;
vec2 rot(vec2 p, float a){ float c=cos(a), s=sin(a); return vec2(c*p.x-s*p.y, s*p.x+c*p.y); }
void main(){
  float S = 0.55;
  float k = clamp((uMix * (1.0 + S) - aRand.w * S), 0.0, 1.0);
  k = k * k * (3.0 - 2.0 * k);
  vec3 a = position, b = aPosB;
  float fa = max(a.y + 6.0, 0.0), fb = max(b.y + 6.0, 0.0);
  a.x += uFlickA * fa * 0.06 * sin(a.y * 0.55 - uTime * 3.4);
  a.z += uFlickA * fa * 0.04 * cos(a.y * 0.45 - uTime * 2.6);
  b.x += uFlickB * fb * 0.06 * sin(b.y * 0.55 - uTime * 3.4);
  b.z += uFlickB * fb * 0.04 * cos(b.y * 0.45 - uTime * 2.6);
  a.xy = rot(a.xy, uRollA);
  b.xy = rot(b.xy, uRollB);
  a.xz = rot(a.xz, uAngA);
  b.xz = rot(b.xz, uAngB);
  vec3 p = mix(a, b, k);
  p += sin(k * 3.14159) * (vec3(aRand.y, aRand.z, fract(aRand.w * 7.0)) - 0.5) * 6.0;
  float wob = mix(uWobA, uWobB, k);
  p += wob * vec3(sin(p.y * 0.35 + uTime * 0.55 + aRand.y * 6.2832), sin(p.z * 0.30 + uTime * 0.45 + aRand.z * 6.2832), sin(p.x * 0.32 + uTime * 0.65 + aRand.y * 3.1416));
  vec3 away = p - uPtr;
  float pd = length(away);
  float push = exp(-pd * pd * 0.07) * uPtrAmp;
  p += (away / (pd + 1e-4)) * push * 2.6;
  vPush = push;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float depth = -mv.z;
  float coc = clamp(abs(depth - uFocus) * 0.032, 0.0, 1.0);
  gl_PointSize = uSize * uPx * aRand.x * (280.0 / depth) * (1.0 + coc * 2.4);
  vFade = 1.0 / (1.0 + coc * coc * 6.0);
  vGrad = clamp(0.5 + p.y * 0.06 + p.x * 0.014 + (aRand.z - 0.5) * 0.24, 0.0, 1.0);
  vTw = 0.7 + 0.3 * sin(uTime * (1.2 + aRand.z * 2.2) + aRand.y * 6.2832);
  vCore = aRand.z;
  gl_Position = projectionMatrix * mv;
}`,FS=`
precision mediump float;
uniform vec3 uWarm, uCool;
uniform float uBright;
varying float vGrad, vTw, vCore, vPush, vFade;
void main(){
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.04, d);
  vec3 col = mix(uCool, uWarm, vGrad);
  col += vec3(1.0, 0.94, 0.86) * pow(max(1.0 - d * 2.0, 0.0), 4.0) * (0.1 + 0.24 * vCore);
  col += (uWarm + uCool) * 0.5 * vPush * 0.8;
  gl_FragColor = vec4(col * uBright * vTw, a * 0.8 * vFade);
}`;
let xT=0;
function engine(gl){
 const cv=$('#cv'),mq=innerWidth<768;let mob=mq;const N=mob?34000:90000,dpr=Math.min(devicePixelRatio||1,mob?1.8:2);
 const R=new THREE.WebGLRenderer({canvas:cv,antialias:false,alpha:true,powerPreference:'high-performance'});R.setPixelRatio(dpr);
 const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(50,1,.1,400);
 const sh=[gl(N),lotus(N),chakra(N),trident(N),diya(N)].map(a=>new THREE.BufferAttribute(a,3));
 const rs=new Float32Array(4*N);for(let i=0;i<N;i++){rs[4*i]=.3+1.5*Math.pow(rnd(),2.6);rs[4*i+1]=rnd();rs[4*i+2]=rnd();rs[4*i+3]=rnd()}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',sh[0]);geo.setAttribute('aPosB',sh[1]);geo.setAttribute('aRand',new THREE.BufferAttribute(rs,4));geo.boundingSphere=new THREE.Sphere(new THREE.Vector3(),80);
 const lin=h=>new THREE.Color(h).convertSRGBToLinear(),W_=CFG.map(c=>lin(c.warm)),C_=CFG.map(c=>lin(c.cool)),T_=CFG.map(c=>new THREE.Color(c.tint)),tm=new THREE.Color();
 const U={uMix:{value:0},uTime:{value:0},uSize:{value:mob?.62:.58},uPx:{value:dpr/2},uWobA:{value:0},uWobB:{value:0},uAngA:{value:0},uAngB:{value:0},uRollA:{value:0},uRollB:{value:0},uFlickA:{value:0},uFlickB:{value:0},uPtrAmp:{value:0},uFocus:{value:30},uPtr:{value:new THREE.Vector3(0,0,999)},uWarm:{value:new THREE.Color()},uCool:{value:new THREE.Color()},uBright:{value:1}};
 const pts=new THREE.Points(geo,new THREE.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));pts.frustumCulled=false;sc.add(pts);
 let y=0,M=-1;const sm=e=>e*e*(3-2*e),setS=e=>{M=e;geo.setAttribute('position',sh[e]);geo.setAttribute('aPosB',sh[Math.min(e+1,4)])};setS(0);
 const E={x:0,y:0,tx:0,ty:0},w=new THREE.Vector2(0,-2),ray=new THREE.Raycaster(),pl=new THREE.Plane(),P=new THREE.Vector3(),L=new THREE.Vector3();let D=false;
 addEventListener('pointermove',e=>{E.tx=(e.clientX/innerWidth-.5)*2;E.ty=(e.clientY/innerHeight-.5)*2;w.set(E.tx,-E.ty);D=e.pointerType!=='touch'},{passive:true});
 document.documentElement.addEventListener('pointerleave',()=>D=false);
 const rz=()=>{const t=cv.clientWidth,i=cv.clientHeight;mob=t<768;R.setSize(t,i,false);cam.aspect=t/i;cam.updateProjectionMatrix()};rz();addEventListener('resize',rz);
 const F=(a,b,k)=>a+(b-a)*k,B=new THREE.Vector3(),Z=new THREE.Vector3(),clk=new THREE.Clock(),root=document.documentElement;let tc='';
 (function loop(){requestAnimationFrame(loop);const dt=Math.min(clk.getDelta(),.05);if(!rm)U.uTime.value+=dt;const t=U.uTime.value;
  const r=Math.min(Math.floor(y+=(xT-y)*(rm?1:Math.min(1,5.2*dt))),3),a=y-r;if(r!==M)setS(r);
  const h=CFG[r],c=CFG[r+1],u=sm(a);U.uMix.value=a;U.uWobA.value=rm?0:h.wobble;U.uWobB.value=rm?0:c.wobble;U.uFlickA.value=rm?0:h.flick;U.uFlickB.value=rm?0:c.flick;
  U.uRollA.value=h.roll(t);U.uRollB.value=c.roll(t);U.uAngA.value=h.turn(t);U.uAngB.value=c.turn(t);U.uBright.value=F(h.bright,c.bright,u);
  U.uWarm.value.copy(W_[r]).lerp(W_[r+1],u);U.uCool.value.copy(C_[r]).lerp(C_[r+1],u);tm.copy(T_[r]).lerp(T_[r+1],u);const hx='#'+tm.getHexString();if(hx!==tc){root.style.setProperty('--tint',hx);tc=hx}
  const S=mob?h.atM:h.at,S2=mob?c.atM:c.at;pts.position.set(F(S[0],S2[0],u),F(S[1],S2[1],u),0);pts.scale.setScalar(F(mob?h.scaleM:h.scale,mob?c.scaleM:c.scale,u));
  E.x+=(E.tx-E.x)*dt*2.5;E.y+=(E.ty-E.y)*dt*2.5;
  B.set(F(h.cam[0],c.cam[0],u)+1.3*E.x,F(h.cam[1],c.cam[1],u)-.8*E.y,F(h.cam[2],c.cam[2],u));Z.set(F(h.look[0],c.look[0],u),F(h.look[1],c.look[1],u),F(h.look[2],c.look[2],u));
  cam.position.copy(B);cam.fov=F(h.fov,c.fov,u);cam.updateProjectionMatrix();cam.lookAt(Z);U.uFocus.value=cam.position.distanceTo(pts.position);
  cam.getWorldDirection(L);pl.setFromNormalAndCoplanarPoint(L,pts.position);ray.setFromCamera(w,cam);
  if(D&&ray.ray.intersectPlane(pl,P)){P.sub(pts.position).divideScalar(pts.scale.x);U.uPtr.value.lerp(P,Math.min(1,8*dt))}
  U.uPtrAmp.value=F(U.uPtrAmp.value,D&&!rm?1:0,Math.min(1,3*dt));R.render(sc,cam)})();
}

/* ---------- scroll choreography (GSAP ScrollTrigger + Lenis, as in the original) ---------- */
gsap.registerPlugin(ScrollTrigger);
let lenis;if(window.Lenis&&!rm){lenis=new Lenis({lerp:.09});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=$(a.getAttribute('href'));if(!t)return;e.preventDefault();lenis?lenis.scrollTo(t):t.scrollIntoView({behavior:'smooth'})}));
const sm3=e=>e*e*(3-2*e),chs=$$('[data-chapter]'),rail=$$('#rail li');
chs.forEach((el,t)=>{if(t)ScrollTrigger.create({trigger:el,start:'top 130%',end:'top 20%',onUpdate:s=>{xT=t-1+sm3(s.progress)}});
 ScrollTrigger.create({trigger:el,start:'top 55%',end:'bottom 55%',onToggle:s=>{if(s.isActive){cur=t;rail.forEach((l,k)=>l.classList.toggle('on',k===t))}}})});
ScrollTrigger.create({start:60,onToggle:s=>$('#hd').classList.toggle('s',s.isActive)});
if(!rm){
 const hero=$('[data-hero]'),ti=hero.querySelector('[data-title]');
 gsap.set(ti,{opacity:0,letterSpacing:'1.3em',filter:'blur(10px)'});gsap.set(hero.querySelectorAll('[data-w]'),{yPercent:118});gsap.set(hero.querySelectorAll('[data-rise]'),{opacity:0,y:18});
 const intro=gsap.timeline({paused:true}).to(ti,{opacity:1,letterSpacing:'0.62em',filter:'blur(0px)',duration:2,ease:'expo.out'},.2).to(hero.querySelectorAll('[data-w]'),{yPercent:0,duration:1.2,ease:'power4.out',stagger:.07},.5).to(hero.querySelectorAll('[data-rise]'),{opacity:1,y:0,duration:.9,ease:'power3.out',stagger:.1},.9);
 window.__play=()=>intro.play();
 $$('[data-panel]').forEach(p=>{const ch=p.closest('[data-chapter]');if(ch===hero)return;
  gsap.timeline({scrollTrigger:{trigger:p,start:'top 62%',toggleActions:'play none none reverse'}})
   .fromTo(p.querySelectorAll('[data-wipe]'),{clipPath:'inset(0 100% 0 0)',filter:'blur(6px)'},{clipPath:'inset(0 0% 0 0)',filter:'blur(0px)',duration:1.5,ease:'power3.inOut'})
   .fromTo(p.querySelectorAll('[data-w]'),{yPercent:118},{yPercent:0,duration:1.15,ease:'power4.out',stagger:.055},'-=1.1')
   .fromTo(p.querySelectorAll('[data-rise]'),{opacity:0,y:20},{opacity:1,y:0,duration:.8,ease:'power3.out',stagger:.05},'-=0.9')
   .fromTo(p.querySelectorAll('[data-line]'),{scaleX:0},{scaleX:1,duration:1.1,ease:'power3.inOut',stagger:.08},'<');
  const fl=p.querySelectorAll('[data-fill]');if(fl.length)gsap.to(fl,{opacity:1,ease:'none',stagger:.5,scrollTrigger:{trigger:ch,start:'top 22%',end:'top -45%',scrub:true}});
  const gh=p.querySelector('[data-ghost]');if(gh){const d=+gh.dataset.dir;gsap.fromTo(gh,{xPercent:-8*d},{xPercent:8*d,ease:'none',scrollTrigger:{trigger:ch,start:'top bottom',end:'bottom top',scrub:true}})}
  gsap.fromTo(p,{opacity:1},{opacity:0,ease:'none',immediateRender:false,scrollTrigger:{trigger:ch,start:'bottom 100%',end:'bottom 45%',scrub:true}})});
 const mqs=$$('[data-marquee]');mqs.forEach(e=>{const d=+e.dataset.marquee;gsap.fromTo(e,{xPercent:d>0?0:-30},{xPercent:d>0?-30:0,ease:'none',scrollTrigger:{trigger:e.parentElement,start:'top bottom',end:'bottom top',scrub:.6}})});
 const sk=mqs.map(e=>gsap.quickTo(e,'skewX',{duration:.6,ease:'power3'}));
 ScrollTrigger.create({onUpdate:s=>{const v=gsap.utils.clamp(-14,14,-(s.getVelocity()/260));sk.forEach(f=>f(v))}});ScrollTrigger.addEventListener('scrollEnd',()=>sk.forEach(f=>f(0)));
 const fi=$('footer');gsap.timeline({scrollTrigger:{trigger:fi.querySelector('.fin'),start:'top 70%',toggleActions:'play none none reverse'}})
  .fromTo(fi.querySelector('[data-wipe]'),{clipPath:'inset(0 100% 0 0)',filter:'blur(6px)'},{clipPath:'inset(0 0% 0 0)',filter:'blur(0px)',duration:1.5,ease:'power3.inOut'})
  .fromTo(fi.querySelectorAll('[data-w]'),{yPercent:118},{yPercent:0,duration:1.15,ease:'power4.out',stagger:.07},'-=1.1')
  .fromTo(fi.querySelectorAll('[data-rise]'),{opacity:0,y:20},{opacity:1,y:0,duration:.8,ease:'power3.out',stagger:.1},'-=0.8');
}else $$('.f').forEach(e=>e.style.opacity=1);

/* ---------- soundtrack: the three recordings, playing automatically on a loop ---------- */
(()=>{const TRK=["assets/audio/chant-natural.mp3","assets/audio/om-aum.mp3","assets/audio/chant-5.mp3"];
 const au=TRK.map(u=>{const a=new Audio(u);a.preload='auto';return a}),VOL=.7,FD=1.5;let k=0,started=false;
 const play=a=>{const p=a.play();if(p&&p.then)p.then(()=>{started=true;off()}).catch(()=>{})};
 const go=()=>{if(!started)play(au[k])},ev=['pointerdown','pointerup','click','keydown','touchend'];
 const off=()=>ev.forEach(e=>removeEventListener(e,go,true));
 ev.forEach(e=>addEventListener(e,go,true));go();
 setInterval(()=>{au.forEach(a=>{if(a.paused||a.ended)return;const d=a.duration||1,t=a.currentTime;a.volume=Math.max(0,Math.min(VOL,VOL*Math.min(t/FD,(d-t)/FD)))});
  const a=au[k];if(started&&!a.paused&&a.duration&&a.duration-a.currentTime<=FD){k=(k+1)%au.length;au[k].currentTime=0;au[k].volume=0;au[k].play().catch(()=>{})}},100);
 document.addEventListener('visibilitychange',()=>{if(!started)return;if(document.hidden)au.forEach(a=>a.pause());else au[k].play().catch(()=>{})});
})();

/* ---------- loader + start ---------- */
let ready=false,count=0;const ld=$('#ld'),ln=$('#ldn'),dg=n=>String(n).padStart(3,'0').replace(/\d/g,d=>'०१२३४५६७८९'[d]);
glyph('ॐ','"Tiro Devanagari Sanskrit"').then(g=>{engine(g);ready=true}).catch(()=>{ready=true});
const t0=performance.now(),tick2=()=>{count=Math.min(100,Math.round((performance.now()-t0)/16));ln.textContent=dg(ready?count:Math.min(count,90));
 if(count>=100&&ready){gsap.to(ld,{yPercent:-100,duration:1,ease:'power4.inOut',onComplete:()=>{ld.remove();ScrollTrigger.refresh();window.__ready=true;window.__play&&window.__play()}});return}requestAnimationFrame(tick2)};tick2();
