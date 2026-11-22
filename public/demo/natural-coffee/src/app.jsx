/* Natural Coffee: React + Framer Motion (global `Motion`) + three.js layer + Lenis */
const {motion,AnimatePresence,useScroll,useTransform,useSpring,useMotionValue,useMotionValueEvent,useVelocity,useInView,useAnimationFrame,animate}=window.Motion;
const {useRef,useState,useEffect}=React;


/* ---------- sound: generative cafe score + scroll and UI effects, all synthesised with Web Audio.
   Browsers only allow audio after a first click, tap or key press, so it fades in on that. ---------- */
const SFX=(()=>{
  let ctx=null,master,bus,nG,nF,nbuf,on=false,started=false,last=0,nextChord=0,nextStep=0,chordI=0,step=0,idx=3;
  const CH=[[130.81,196,261.63,329.63,493.88],[110,164.81,261.63,329.63,392],[87.31,130.81,220,329.63,440],[98,146.83,246.94,293.66,392]];
  const PL=[392,440,523.25,587.33,659.25,783.99,880,1046.5];
  const BELL=[523.25,587.33,659.25,783.99,880,1046.5,1174.66];
  const impulse=sec=>{const n=Math.floor(ctx.sampleRate*sec),b=ctx.createBuffer(2,n,ctx.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6)}return b};
  const build=()=>{
    const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
    ctx=new AC();master=ctx.createGain();master.gain.value=0;
    const comp=ctx.createDynamicsCompressor();comp.threshold.value=-20;comp.ratio.value=3;master.connect(comp);comp.connect(ctx.destination);
    bus=ctx.createGain();bus.connect(master);
    const cv=ctx.createConvolver();cv.buffer=impulse(3);const wg=ctx.createGain();wg.gain.value=.45;bus.connect(cv);cv.connect(wg);wg.connect(master);
    const n=ctx.sampleRate*2;nbuf=ctx.createBuffer(1,n,ctx.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
    const src=ctx.createBufferSource();src.buffer=nbuf;src.loop=true;
    nF=ctx.createBiquadFilter();nF.type='bandpass';nF.frequency.value=500;nF.Q.value=.6;nG=ctx.createGain();nG.gain.value=0;
    src.connect(nF);nF.connect(nG);nG.connect(master);src.start();return true};
  const pad=(t,chord,dur)=>chord.forEach((f,k)=>[-6,6].forEach(det=>{
    const o=ctx.createOscillator(),g=ctx.createGain(),lp=ctx.createBiquadFilter();o.type='sawtooth';o.frequency.value=f;o.detune.value=det;
    lp.type='lowpass';lp.frequency.value=520+k*70;lp.Q.value=.3;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.015,t+2.6);g.gain.setValueAtTime(.015,t+dur-.2);g.gain.linearRampToValueAtTime(0,t+dur+3);
    o.connect(lp);lp.connect(g);g.connect(bus);o.start(t);o.stop(t+dur+3.2)}));
  const pluck=(t,f,vol)=>{const o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain(),lp=ctx.createBiquadFilter();
    o.type='triangle';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2;
    lp.type='lowpass';lp.frequency.setValueAtTime(3000,t);lp.frequency.exponentialRampToValueAtTime(600,t+1.2);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+1.7);
    o.connect(lp);o2.connect(lp);lp.connect(g);g.connect(bus);o.start(t);o2.start(t);o.stop(t+1.9);o2.stop(t+1.9)};
  const thump=(t,vol)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(100,t);o.frequency.exponentialRampToValueAtTime(46,t+.26);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.38);o.connect(g);g.connect(bus);o.start(t);o.stop(t+.42)};
  const shaker=(t,vol)=>{const s=ctx.createBufferSource();s.buffer=nbuf;const f=ctx.createBiquadFilter();f.type='highpass';f.frequency.value=6000;const g=ctx.createGain();
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.07);s.connect(f);f.connect(g);g.connect(bus);s.start(t,Math.random(),.1)};
  const sched=()=>{if(!ctx||ctx.state!=='running')return;const now=ctx.currentTime;
    if(nextChord<now-1)nextChord=now+.1;if(nextStep<now-1)nextStep=now+.1;
    while(nextChord<now+3){pad(nextChord,CH[chordI%4],8);chordI++;nextChord+=8}
    while(nextStep<now+1.5){
      if(step%8===0)thump(nextStep,.07);else if(step%8===5)thump(nextStep,.035);
      if(step%2===1)shaker(nextStep,.012);
      if(step%2===0&&Math.random()<.55){idx=Math.max(0,Math.min(PL.length-1,idx+[-2,-1,-1,0,1,1,2][Math.floor(Math.random()*7)]));pluck(nextStep,PL[idx],.045+Math.random()*.02)}
      step++;nextStep+=.55}};
  const bell=(f,vol,dur)=>{const t=ctx.currentTime;[1,2.01,3.02].forEach((m,k)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=f*m;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol/(k+1),t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur/(k+1));o.connect(g);g.connect(bus);o.start(t);o.stop(t+dur+.1)})};
  const blip=(f0,f1,vol,dur)=>{const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(bus);o.start(t);o.stop(t+dur+.05)};
  const water=()=>{const t=ctx.currentTime,s=ctx.createBufferSource();s.buffer=nbuf;s.loop=true;const f=ctx.createBiquadFilter();f.type='bandpass';f.Q.value=1.1;
    f.frequency.setValueAtTime(2200,t);f.frequency.exponentialRampToValueAtTime(900,t+1.4);const g=ctx.createGain();
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+.18);g.gain.exponentialRampToValueAtTime(.0001,t+1.5);s.connect(f);f.connect(g);g.connect(bus);s.start(t);s.stop(t+1.6)};
  const api={
    get running(){return !!ctx&&ctx.state==='running'},
    start(){
      if(!started){if(!build())return;started=true;on=true;master.gain.setTargetAtTime(.85,ctx.currentTime,1.8);setInterval(sched,400);
        document.addEventListener('visibilitychange',()=>{if(!ctx)return;document.hidden?ctx.suspend():ctx.resume()})}
      const r=ctx.resume();if(r&&r.then)r.then(sched)},
    whoosh(v){if(!on||!ctx||ctx.state!=='running')return;const a=Math.min(Math.abs(v),14),t=ctx.currentTime;nG.gain.setTargetAtTime(Math.min(.06,a*.006),t,.09);nF.frequency.setTargetAtTime(260+a*70,t,.12)},
    chime(i){if(!api.running)return;bell(BELL[(i%BELL.length+BELL.length)%BELL.length],.065,2.2)},
    tick(soft){if(!api.running)return;const n=performance.now();if(n-last<60)return;last=n;blip(soft?1500:1100,soft?900:520,soft?.012:.028,.07)},
    beat(label,i){if(!api.running)return;if(/splash|pour/i.test(label)){water();api.chime(i)}else api.chime(i+1)}
  };
  return api;
})();

/* Add your own phone or WhatsApp number. Leave empty to hide the buttons. */
const CONTACT={phone:'',whatsapp:''};

const blobs={};
function getBlob(src){
  if(!blobs[src])blobs[src]=fetch(src).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>URL.createObjectURL(b)).catch(()=>src);
  return blobs[src];
}
function goTo(id){
  const el=document.getElementById(id);if(!el)return;
  if(window.__lenis)window.__lenis.scrollTo(el,{duration:1.6});else el.scrollIntoView({behavior:'smooth'});
}

/* ---------- video helpers ---------- */
function LoopVideo({src,poster,eager,className}){
  const ref=useRef(null);
  const inView=useInView(ref,{margin:'200px 0px'});
  const [url,setUrl]=useState(null);
  useEffect(()=>{if((inView||eager)&&!url)getBlob(src).then(setUrl)},[inView,eager,src,url]);
  useEffect(()=>{const v=ref.current;if(!v||!url)return;if(inView||eager){const p=v.play();if(p&&p.catch)p.catch(()=>{})}else v.pause()},[inView,eager,url]);
  return <video ref={ref} className={className} src={url||undefined} poster={poster} muted loop playsInline preload="auto"/>;
}
function ScrubVideo({src,poster,progress}){
  const ref=useRef(null);
  const near=useInView(ref,{margin:'150% 0px'});
  const [url,setUrl]=useState(null);
  const st=useRef({target:0,cur:0,dur:8});
  useEffect(()=>{if(near&&!url)getBlob(src).then(setUrl)},[near,src,url]);
  useMotionValueEvent(progress,'change',v=>{st.current.target=v});
  useAnimationFrame(()=>{
    const v=ref.current,s=st.current;if(!v||!url||v.readyState<1)return;
    if(v.duration)s.dur=v.duration;
    s.cur+=(s.target-s.cur)*.14;
    const t=Math.min(s.dur-.05,Math.max(0,s.cur*(s.dur-.05)));
    if(!v.seeking&&Math.abs(v.currentTime-t)>.025)v.currentTime=t;
  });
  return <video ref={ref} src={url||undefined} poster={poster} muted playsInline preload="auto"/>;
}

/* ---------- pinned chapter: a video scrubbed by scroll, text steered by framer-motion ---------- */
function Chapter({id,src,poster,eyebrow,title,beats,accent,height}){
  const ref=useRef(null);
  const {scrollYProgress}=useScroll({target:ref,offset:['start start','end end']});
  const [i,setI]=useState(0);
  useMotionValueEvent(scrollYProgress,'change',v=>setI(Math.min(beats.length-1,Math.floor(v*beats.length*.999))));
  const b=beats[i];
  const first=useRef(true);
  useEffect(()=>{if(first.current){first.current=false;return}SFX.beat(beats[i].label,i)},[i]);
  return(
    <section id={id} ref={ref} className="chap" style={{height,'--ac':accent}} aria-label={title}>
      <div className="stick">
        <ScrubVideo src={src} poster={poster} progress={scrollYProgress}/>
        <div className="sh"/>
        <div className="cinfo g z6">
          <motion.span className="eyebrow" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.8}}>{eyebrow}</motion.span>
          <motion.h2 initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:1,ease:[.2,.7,.2,1]}} dangerouslySetInnerHTML={{__html:title}}/>
          <div className="beatbox">
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-16}} transition={{duration:.4}}>
                <span className="beat"><b>{b.label}</b><i>{i+1} / {beats.length}</i></span>
                <p>{b.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="cprog"><motion.i style={{scaleX:scrollYProgress}}/></div>
      </div>
    </section>
  );
}

/* ---------- nav ---------- */
const LINKS=[['story','Story'],['craft','Craft'],['coffee','Coffee'],['order','Order']];
function Nav(){
  const {scrollY}=useScroll();
  const [solid,setSolid]=useState(false);
  const [open,setOpen]=useState(false);
  useMotionValueEvent(scrollY,'change',v=>setSolid(v>80));
  useEffect(()=>{if(window.__lenis){open?window.__lenis.stop():window.__lenis.start()}},[open]);
  const go=id=>{setOpen(false);setTimeout(()=>goTo(id),open?250:0)};
  return(<>
    <motion.nav className={'nav g'+(solid?' solid':'')} initial={{y:-80,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:1,delay:.2,ease:[.2,.7,.2,1]}}>
      <a className="brand" href="#top" onClick={e=>{e.preventDefault();goTo('top')}} aria-label="Natural Coffee home"><span className="bean" aria-hidden="true"/>Natural</a>
      <div className="links">
        {LINKS.map(([id,l])=><a key={id} href={'#'+id} onClick={e=>{e.preventDefault();go(id)}}>{l}</a>)}
        <a className="btn fill" href="#order" onClick={e=>{e.preventDefault();go('order')}}>Get in touch</a>
      </div>
      <button className="menu" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(o=>!o)}><span/></button>
    </motion.nav>
    <AnimatePresence>
      {open&&<motion.div className="sheet" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.3}}>
        {LINKS.map(([id,l],k)=><motion.a key={id} href={'#'+id} initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:.08*k+.1}} onClick={e=>{e.preventDefault();go(id)}}>{l}</motion.a>)}
      </motion.div>}
    </AnimatePresence>
  </>);
}

/* ---------- hero ---------- */
function Hero(){
  const ref=useRef(null);
  const {scrollYProgress}=useScroll({target:ref,offset:['start start','end start']});
  const scale=useTransform(scrollYProgress,[0,1],[1,1.22]);
  const vy=useTransform(scrollYProgress,[0,1],['0%','12%']);
  const ty=useTransform(scrollYProgress,[0,.8],[0,-140]);
  const op=useTransform(scrollYProgress,[0,.65],[1,0]);
  const mx=useMotionValue(0),my=useMotionValue(0);
  const rx=useSpring(useTransform(my,[-.5,.5],[6,-6]),{stiffness:90,damping:18});
  const ry=useSpring(useTransform(mx,[-.5,.5],[-8,8]),{stiffness:90,damping:18});
  const onMove=e=>{const r=e.currentTarget.getBoundingClientRect();mx.set((e.clientX-r.left)/r.width-.5);my.set((e.clientY-r.top)/r.height-.5)};
  const W=({t,d,em})=><span className="ln"><motion.span initial={{y:'112%'}} animate={{y:0}} transition={{duration:1.2,delay:d,ease:[.2,.7,.2,1]}}>{em?<em>{t}</em>:t}</motion.span></span>;
  return(
    <section id="top" ref={ref} className="hero" onPointerMove={onMove} aria-label="Natural Coffee">
      <motion.div className="hero-media" style={{scale,y:vy}}><LoopVideo eager src="media/hero.mp4" poster="media/hero-poster.webp"/></motion.div>
      <div className="hero-shade"/>
      <div className="hero-persp z6">
        <motion.div className="hero-in g" style={{y:ty,opacity:op,rotateX:rx,rotateY:ry}}>
          <motion.span className="eyebrow" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.8,duration:1}}>100% Arabica</motion.span>
          <h1><W t="Slow down." d={.2}/><W t="Pour natural." d={.38} em/></h1>
          <motion.p initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{delay:.9,duration:1}}>Small rituals, honest beans and a quiet minute with a hot cup. This is Natural.</motion.p>
          <motion.div className="cta" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{delay:1.05,duration:1}}>
            <a className="btn fill" href="#coffee" onClick={e=>{e.preventDefault();goTo('coffee')}}>Meet the coffee</a>
            <a className="btn ghost" href="#story" onClick={e=>{e.preventDefault();goTo('story')}}>Our story</a>
          </motion.div>
        </motion.div>
      </div>
      <motion.div className="cue" aria-hidden="true" animate={{scaleY:[0,1,1],opacity:[1,1,0]}} transition={{duration:2.2,repeat:Infinity}}/>
    </section>
  );
}

/* ---------- marquee with scroll-velocity skew ---------- */
function Marquee(){
  const base=useMotionValue(0);
  const {scrollY}=useScroll();
  const vel=useVelocity(scrollY);
  const sk=useSpring(useTransform(vel,[-2500,2500],[-10,10]),{stiffness:180,damping:30});
  useAnimationFrame((t,d)=>{let x=base.get()-d*.0035;if(x<=-50)x+=50;base.set(x)});
  const x=useTransform(base,v=>v+'%');
  const words=['Arabica','Espresso','Latte art','Slow mornings','Fresh pour','Natural'];
  const row=[...words,...words].map((w,k)=><span key={k} className="mq-i"><span className="w">{w}</span><span className="d">✦</span></span>);
  return <div className="mq" aria-hidden="true"><motion.div style={{skewX:sk}}><motion.div className="mq-t" style={{x}}>{row}{row}</motion.div></motion.div></div>;
}

/* ---------- scroll-revealed statement ---------- */
function Word({w,p,a,b}){const o=useTransform(p,[a,b],[.14,1]);return <motion.span style={{opacity:o}}>{w} </motion.span>}
function Statement(){
  const ref=useRef(null);
  const {scrollYProgress}=useScroll({target:ref,offset:['start 0.85','end 0.4']});
  const text='Natural coffee is a slow ritual. A pour, a swirl, a little steam, and one quiet minute that belongs only to you.';
  const ws=text.split(' ');
  return(
    <section id="story" className="statement g z6" aria-label="Our story">
      <span className="eyebrow">Our story</span>
      <p ref={ref}>{ws.map((w,k)=><Word key={k} w={w} p={scrollYProgress} a={k/ws.length} b={(k+1)/ws.length}/>)}</p>
    </section>
  );
}

/* ---------- craft: tilting 3D frame + steps + count-up ---------- */
function Counter({to,suffix}){
  const ref=useRef(null);const inView=useInView(ref,{once:true,margin:'-80px'});const [n,setN]=useState(0);
  useEffect(()=>{if(!inView)return;const c=animate(0,to,{duration:2,ease:'easeOut',onUpdate:v=>setN(Math.round(v))});return()=>c.stop()},[inView,to]);
  return <span ref={ref}>{n}{suffix}</span>;
}
function Craft(){
  const ref=useRef(null);
  const {scrollYProgress}=useScroll({target:ref,offset:['start end','end start']});
  const rotY=useTransform(scrollYProgress,[0,.35,.75,1],[-26,0,0,12]);
  const rotX=useTransform(scrollYProgress,[0,.35,.75,1],[10,0,0,-4]);
  const sc=useTransform(scrollYProgress,[0,.35],[.86,1]);
  const steps=[['Lock in','Fresh grounds, pressed firm and level.'],['Pull','A slow, steady stream of dark espresso.'],['Pour','Straight into a glass, with a thick golden crema.']];
  return(
    <section id="craft" ref={ref} className="craft" aria-label="Craft">
      <div className="g"><div className="cg">
        <div className="cl"><div className="persp"><motion.div className="f3" style={{rotateY:rotY,rotateX:rotX,scale:sc}}>
          <LoopVideo src="media/machine.mp4" poster="media/machine-poster.webp"/><span className="tag">Espresso, pulled slowly</span>
        </motion.div></div></div>
        <div className="cr z6">
          <motion.span className="eyebrow" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>The craft</motion.span>
          <motion.h2 initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:1,ease:[.2,.7,.2,1]}}>Good coffee <em>takes its time.</em></motion.h2>
          <motion.p className="lead" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:.1,duration:.9}}>From the first press to the last drop, every step is unhurried. The result is a cup that tastes the way coffee should.</motion.p>
          <ol className="steps">{steps.map(([h,p],k)=>
            <motion.li key={h} initial={{opacity:0,x:50}} whileInView={{opacity:1,x:0}} viewport={{once:true,margin:'-60px'}} transition={{delay:.1*k,duration:.8,ease:[.2,.7,.2,1]}}><b>{h}</b><span>{p}</span></motion.li>)}</ol>
          <div className="stats">
            <div><strong><Counter to={100} suffix="%"/></strong><span>Arabica</span></div>
            <div><strong><Counter to={2}/></strong><span>Jars in the range</span></div>
          </div>
        </div>
      </div></div>
    </section>
  );
}

/* ---------- 3D tilt card ---------- */
function Tilt({children,className,max=12,onClick,href}){
  const ref=useRef(null);const x=useMotionValue(0),y=useMotionValue(0);
  const rx=useSpring(useTransform(y,[-.5,.5],[max,-max]),{stiffness:220,damping:20});
  const ry=useSpring(useTransform(x,[-.5,.5],[-max,max]),{stiffness:220,damping:20});
  const gx=useTransform(x,v=>(v+.5)*100+'%'),gy=useTransform(y,v=>(v+.5)*100+'%');
  return(
    <div className="tiltwrap">
      <motion.a href={href} onClick={onClick} ref={ref} className={className} style={{rotateX:rx,rotateY:ry,transformStyle:'preserve-3d','--mx':gx,'--my':gy}}
        onPointerMove={e=>{const r=ref.current.getBoundingClientRect();x.set((e.clientX-r.left)/r.width-.5);y.set((e.clientY-r.top)/r.height-.5)}}
        onPointerLeave={()=>{x.set(0);y.set(0)}} whileTap={{scale:.98}}>
        {children}<i className="gl"/>
      </motion.a>
    </div>
  );
}

const PRODUCTS=[
  {id:'classic',name:'Natural Classic',tag:'100% Arabica',img:'media/p1-poster.webp',line:'Smooth, balanced and made for every morning.'},
  {id:'natural',name:'Natural Coffee',tag:'100% Arabica',img:'media/p2-poster.webp',line:'Deep, rich and warm, with a glow in the cup.'}
];
function Picker(){
  return(
    <section id="coffee" className="pick g z6" aria-label="The coffee">
      <div className="pickhead">
        <motion.span className="eyebrow" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>The coffee</motion.span>
        <motion.h2 initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:1,ease:[.2,.7,.2,1]}}>Two jars. <em>One promise.</em></motion.h2>
        <motion.p initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:.1}}>Pick a jar to see it up close. Scroll through each film at your own pace.</motion.p>
      </div>
      <div className="picks">
        {PRODUCTS.map((p,k)=>
          <motion.div key={p.id} initial={{opacity:0,y:70,rotateX:12}} whileInView={{opacity:1,y:0,rotateX:0}} viewport={{once:true,margin:'-80px'}} transition={{delay:.12*k,duration:1,ease:[.2,.7,.2,1]}}>
            <Tilt className="pcard" href={'#'+p.id} onClick={e=>{e.preventDefault();goTo(p.id)}}>
              <img src={p.img} alt={p.name} loading="lazy"/>
              <div className="pc-t"><span className="chip">{p.tag}</span><h3>{p.name}</h3><p>{p.line}</p><span className="go">Watch it <b>↓</b></span></div>
            </Tilt>
          </motion.div>)}
      </div>
    </section>
  );
}

/* ---------- contact ---------- */
function Order(){
  const words=['Brew','something','natural.'];
  const has=CONTACT.whatsapp||CONTACT.phone;
  return(
    <section id="order" className="order z6" aria-label="Get in touch">
      <div className="g">
        <motion.span className="eyebrow" initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}}>Get in touch</motion.span>
        <h2>{words.map((w,k)=><span className="ln" key={w}><motion.span initial={{y:'110%'}} whileInView={{y:0}} viewport={{once:true,margin:'-60px'}} transition={{duration:1.1,delay:.14*k,ease:[.2,.7,.2,1]}}>{k===2?<em>{w}</em>:w}</motion.span></span>)}</h2>
        <motion.p className="sub" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:.4}}>Questions, stockists and orders are always welcome. Say hello and we will pour you something good.</motion.p>
        <div className="cta mid">
          {CONTACT.whatsapp&&<a className="btn fill" href={'https://wa.me/'+CONTACT.whatsapp.replace(/\D/g,'')}>WhatsApp us</a>}
          {CONTACT.phone&&<a className="btn ghost" href={'tel:'+CONTACT.phone}>{CONTACT.phone}</a>}
          {!has&&<a className="btn fill" href="#top" onClick={e=>{e.preventDefault();goTo('top')}}>Back to the top ↑</a>}
        </div>
        <div className="chips"><span>100% Arabica</span><span>Natural Classic</span><span>Natural Coffee</span></div>
        <footer><span className="brand"><span className="bean" aria-hidden="true"/>Natural</span><span>© 2026 Natural Coffee. Pour slowly.</span></footer>
      </div>
    </section>
  );
}

/* ---------- three.js layer: floating beans and gold dust ---------- */
function GL(){
  const cv=useRef(null);
  useEffect(()=>{
    const T=window.THREE;if(!T)return;
    const small=window.innerWidth<860,reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let r;try{r=new T.WebGLRenderer({canvas:cv.current,alpha:true,antialias:!small})}catch(e){cv.current.style.display='none';return}
    r.setPixelRatio(Math.min(window.devicePixelRatio||1,small?1.5:1.75));r.setClearColor(0,0);
    const sc=new T.Scene(),cam=new T.PerspectiveCamera(42,1,.1,60);cam.position.z=10;
    sc.add(new T.HemisphereLight(0xffe6c4,0x1a0d06,.55));
    const dl=new T.DirectionalLight(0xffd9a0,.9);dl.position.set(4,6,7);sc.add(dl);
    const pl=new T.PointLight(0xd08a43,1.2,40);pl.position.set(-6,-2,4);sc.add(pl);
    const H=18,rnd=(a,b)=>a+Math.random()*(b-a),wrap=v=>((v+H/2)%H+H)%H-H/2,xs=z=>9*(1+(10-z)/14);
    /* bean geometry with a dark centre crease painted in vertex colours */
    const g=new T.SphereGeometry(.13,20,14);g.scale(.82,1.3,.62);
    const pos=g.attributes.position,col=new Float32Array(pos.count*3);
    for(let i=0;i<pos.count;i++){const x=Math.abs(pos.getX(i)),zz=pos.getZ(i);const k=zz>0?Math.min(1,x/.03):1;const c=.28+.72*k*k*(3-2*k);col[i*3]=col[i*3+1]=col[i*3+2]=c}
    g.setAttribute('color',new T.BufferAttribute(col,3));
    const N=small?22:44;
    const beans=new T.InstancedMesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.5,metalness:.05}),N);
    const pal=[0x6a4126,0x7b4c2c,0x55311b,0x8a5a36];const bd=[],d=new T.Object3D();
    for(let i=0;i<N;i++){const z=rnd(-7,4.5);bd.push({x:rnd(-1,1)*xs(z)*.55,y:rnd(-H/2,H/2),z,s:rnd(.9,1.9),f:rnd(.25,.7),rx:rnd(-1,1),ry:rnd(-1,1),rz:rnd(-1,1),ph:rnd(0,6.28)});beans.setColorAt(i,new T.Color(pal[i%pal.length]))}
    sc.add(beans);
    const NG=small?110:260,gp=new Float32Array(NG*3),gs=[];
    for(let i=0;i<NG;i++){const z=rnd(-6,5);gs.push({x:rnd(-1,1)*xs(z)*.6,y:rnd(-H/2,H/2),z,f:rnd(.1,.5),ph:rnd(0,6.28)})}
    const gg=new T.BufferGeometry();gg.setAttribute('position',new T.BufferAttribute(gp,3));
    const dust=new T.Points(gg,new T.PointsMaterial({color:0xffcf8a,size:.07,transparent:true,opacity:.8,blending:T.AdditiveBlending,depthWrite:false}));dust.frustumCulled=false;sc.add(dust);
    const size=()=>{const w=innerWidth,h=innerHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};size();addEventListener('resize',size);
    let mx=0,my=0,time=0,last=performance.now(),lastY=scrollY,vel=0,raf;
    const mv=e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5};addEventListener('pointermove',mv,{passive:true});
    const loop=now=>{raf=requestAnimationFrame(loop);const dt=Math.min(now-last,50)/1000;last=now;time+=dt*(reduce?.15:1);
      const y=scrollY;vel+=((y-lastY)*.12-vel)*.12;lastY=y;SFX.whoosh(vel);
      for(let i=0;i<N;i++){const b=bd[i],par=.0012*(1+(b.z+7)/6);
        d.position.set(b.x+Math.sin(time*.4+b.ph)*.35+vel*b.z*.02,wrap(b.y-y*par-time*b.f*.35),b.z);
        d.rotation.set(time*b.rx*.6+b.ph,time*b.ry*.6,time*b.rz*.6);d.scale.setScalar(b.s);d.updateMatrix();beans.setMatrixAt(i,d.matrix)}
      beans.instanceMatrix.needsUpdate=true;
      for(let i=0;i<NG;i++){const q=gs[i];gp[i*3]=q.x+Math.sin(time*.6+q.ph)*.5;gp[i*3+1]=wrap(q.y-y*.0009*(1+(q.z+6)/8)+time*q.f*.3);gp[i*3+2]=q.z}
      gg.attributes.position.needsUpdate=true;
      cam.position.x+=(mx*1.4-cam.position.x)*.04;cam.position.y+=(-my*.9-cam.position.y)*.04;cam.lookAt(0,0,0);r.render(sc,cam)};
    raf=requestAnimationFrame(loop);
    return()=>{cancelAnimationFrame(raf);removeEventListener('resize',size);removeEventListener('pointermove',mv);r.dispose()};
  },[]);
  return <canvas id="gl" ref={cv} aria-hidden="true"/>;
}

/* ---------- app ---------- */
function App(){
  const {scrollYProgress}=useScroll();
  const bar=useSpring(scrollYProgress,{stiffness:120,damping:30});
  useEffect(()=>{
    if(!window.Lenis||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const l=new window.Lenis({lerp:.09});window.__lenis=l;let raf;
    const tick=t=>{l.raf(t);raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick);
    return()=>{cancelAnimationFrame(raf);l.destroy();window.__lenis=null};
  },[]);
  const [hint,setHint]=useState(false);
  useEffect(()=>{
    const ev=['pointerdown','keydown','touchend','click'];let done=false;
    const go=()=>{SFX.start();if(done)return;done=true;ev.forEach(e=>window.removeEventListener(e,go,true));setTimeout(()=>setHint(false),400)};
    try{SFX.start()}catch(e){}
    ev.forEach(e=>window.addEventListener(e,go,true));
    const t1=setTimeout(()=>{if(!SFX.running){setHint(true);setTimeout(()=>setHint(false),7000)}},1800);
    const clk=e=>{if(e.target.closest&&e.target.closest('.btn,.links a,.sheet a,.pcard,.menu'))SFX.tick()};
    const ov=e=>{const t=e.target.closest&&e.target.closest('.pcard,.btn');if(t&&!t.contains(e.relatedTarget))SFX.tick(true)};
    document.addEventListener('click',clk);document.addEventListener('mouseover',ov);
    return()=>{clearTimeout(t1);ev.forEach(e=>window.removeEventListener(e,go,true));document.removeEventListener('click',clk);document.removeEventListener('mouseover',ov)};
  },[]);
  return(<>
    <div id="sndHint" className={hint?'show':''} aria-hidden="true">♪ Tap anywhere for sound</div>
    <motion.div id="bar" style={{scaleX:bar}} aria-hidden="true"/>
    <GL/>
    <Nav/>
    <main>
      <Hero/>
      <Marquee/>
      <Statement/>
      <Chapter id="splash" src="media/hero.mp4" poster="media/hero-poster.webp" accent="#e9b872" height="440vh" eyebrow="The first pour"
        title="Wake the <em>senses.</em>" beats={[
          {label:'Splash',text:'A dark roast crowns the cup in a burst of amber.'},
          {label:'Rise',text:'Beans and droplets hang in the air for a breath.'},
          {label:'Pour',text:'Then it all pours back, bold and smooth.'},
          {label:'Settle',text:'One calm cup. That is the whole idea.'}]}/>
      <Craft/>
      <Chapter id="ritual" src="media/mix.mp4" poster="media/mix-poster.webp" accent="#e2b27a" height="400vh" eyebrow="The ritual"
        title="Pour, swirl, <em>settle.</em>" beats={[
          {label:'Pour',text:'Steamed milk meets fresh espresso in a slow, steady stream.'},
          {label:'Swirl',text:'A gentle wrist turn draws the pattern into the crema.'},
          {label:'Pattern',text:'A leaf of white across a warm brown cup.'},
          {label:'Serve',text:'Set it down on the table, next to something sweet.'}]}/>
      <Picker/>
      <Chapter id="classic" src="media/p1.mp4" poster="media/p1-poster.webp" accent="#e9b872" height="300vh" eyebrow="Natural Classic · 100% Arabica"
        title="Natural <em>Classic</em>" beats={[
          {label:'The jar',text:'Dark, rich granules in a glass jar you will want on the counter.'},
          {label:'The cup',text:'A smooth, steaming cup, ready when you are.'},
          {label:'The steam',text:'Balanced and easy. Made for every morning.'}]}/>
      <Chapter id="natural" src="media/p2.mp4" poster="media/p2-poster.webp" accent="#f0c27b" height="300vh" eyebrow="Natural Coffee · 100% Arabica"
        title="Natural <em>Coffee</em>" beats={[
          {label:'The jar',text:'Warm light on a deep amber jar, beans scattered close by.'},
          {label:'The glow',text:'A golden swirl of steam rises as the lid turns.'},
          {label:'The cup',text:'Deep, rich and 100% Arabica in every cup.'}]}/>
      <Order/>
    </main>
  </>);
}
ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
