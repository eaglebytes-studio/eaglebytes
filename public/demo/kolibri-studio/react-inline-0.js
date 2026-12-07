(function(){
var $=function(i){return document.getElementById(i)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function pad(n){return (n<10?'0':'')+n}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
var S=[["Brand identity","Names, logos, color and type, built as a system that works from a favicon to a billboard.",["Logo","Type","Guidelines"]],
["Motion & film","Logo animation, brand films and title sequences that give the brand a pulse.",["Brand film","Logo motion","Titles"]],
["Campaign design","Launch ideas and the visuals to carry them across print, outdoor and screens.",["Concept","Key art","Rollout"]],
["Packaging","Labels, boxes and shelf presence designed to be picked up and remembered.",["Labels","Boxes","Range systems"]],
["Web & digital","Websites and landing pages with the same energy as the brand behind them.",["Websites","Landing pages","Design systems"]],
["Social & content","Templates, illustrations and short video that keep the brand moving every week.",["Templates","Short video","Illustration"]]];
var P=[["Nectar","Packaging","Label system for a cold-pressed juice range, with a new color for every flavour.","#ff8a3d","#e5195f","#fff"],
["Flit","Identity","A courier app identity built around a mark that moves between two points.","#1d0c14","#7a1fa2","#fff"],
["Bloom & Co.","Campaign","Spring launch for a florist chain, from key art to shop windows.","#ffd1e3","#ff7aa8","#3a0b24"],
["Hum","Motion","A sound-reactive title sequence for an independent music label.","#2b0a1f","#c4157a","#fff"],
["Petal Post","Web","An online stationery store with a calm, tactile buying flow.","#fdecd5","#f2a03d","#2b0a1f"],
["Zephyr","Brand film","A thirty-second film for an outdoor brand, shot around the idea of wind.","#0f4c5c","#5fb7c2","#fff"]];
var N=P.length;
function poster(p,i){return '<div class="poster" style="--a:'+p[3]+';--b:'+p[4]+';--t:'+p[5]+'"><i></i><i></i><i></i><span class="pk">'+p[1]+'</span><strong>'+esc(p[0])+'</strong><small>Concept · '+pad(i+1)+' / '+pad(N)+'</small></div>'}

$('marq').innerHTML=(function(){var s=S.map(function(d){return '<span>'+d[0]+'</span>'}).join('');return s+s+s+s})();
$('cards').innerHTML=S.map(function(d,i){return '<article class="card"><div class="blob"></div><span class="nn">'+pad(i+1)+'</span><h3>'+esc(d[0])+'</h3><p>'+d[1]+'</p><ul>'+d[2].map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></article>'}).join('');
$('chips').innerHTML=S.map(function(d){return '<label class="chip"><input type="checkbox" value="'+esc(d[0])+'"><span>'+esc(d[0])+'</span></label>'}).join('');

/* intro words */
var lead=$('lead'),hl=lead.dataset.hl.split(','),txt=lead.textContent,words=[];
lead.innerHTML=txt.split(' ').map(function(w){return '<span class="w">'+w+'</span>'}).join(' ');
words=$$('#lead .w');
(function(){var t=txt.toLowerCase();hl.forEach(function(h){var a=t.indexOf(h.toLowerCase());if(a<0)return;var b=a+h.length,pos=0;words.forEach(function(w,i){var s=pos,e=pos+w.textContent.length;if(s>=a&&e<=b+1)w.classList.add('hl');pos=e+1})})})();
function lit(){if(reduce)return;var r=lead.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.85-r.top)/(r.height+innerHeight*.35))),n=Math.round(p*words.length);words.forEach(function(w,i){w.classList.toggle('on',i<n)})}

/* showcase */
var tr=$('track'),sel=$('work'),last=-1;
tr.innerHTML=P.map(function(p,i){return '<div class="slide">'+poster(p,i)+'</div>'}).join('');
var sl=[].slice.call(tr.children);
$('dots').innerHTML=sl.map(function(_,i){return '<button type="button" aria-label="Project '+(i+1)+'" data-i="'+i+'"></button>'}).join('');
function setCap(i){var cp=$('cap');cp.classList.remove('sw');void cp.offsetWidth;cp.classList.add('sw');var p=P[i];
  $('capn').innerHTML='<b>'+pad(i+1)+'</b>'+p[1];$('capt').textContent=p[0];$('capd').textContent=p[2];$('count').innerHTML='<b>'+pad(i+1)+'</b> / '+pad(N);
  [].forEach.call($('dots').children,function(b,k){b.setAttribute('aria-current',k===i)})}
function prog(){var t=sel.offsetHeight-innerHeight;return t>0?Math.min(1,Math.max(0,-sel.getBoundingClientRect().top/t)):0}
function slider(){
  var p=prog(),w=sl[0].offsetWidth,gap=parseFloat(getComputedStyle(tr).columnGap)||0,step=w+gap,vw=innerWidth,x=(vw-w)/2-p*(N-1)*step;
  tr.style.transform='translate3d('+x+'px,0,0)';
  for(var i=0;i<N;i++){var c=x+i*step+w/2,d=(c-vw/2)/step,a=Math.max(-1.6,Math.min(1.6,d)),f=Math.min(1,Math.abs(a));
    sl[i].style.transform='rotateY('+(-a*22)+'deg) scale('+(1-f*.07)+')';sl[i].style.filter='brightness('+(1-f*.12)+')';sl[i].style.setProperty('--px',(-a*34)+'px')}
  var k=Math.round(p*(N-1));if(k!==last){last=k;setCap(k)}}
$('dots').onclick=function(e){var b=e.target.closest('button');if(!b)return;var t=sel.offsetHeight-innerHeight;
  scrollTo({top:sel.getBoundingClientRect().top+scrollY+(+b.dataset.i/(N-1))*t,behavior:reduce?'auto':'smooth'})};
setCap(0);

/* form */
function copy(t,btn,done){try{navigator.clipboard.writeText(t).then(done,function(){if(btn.id==='cpb')$('brief').select()})}catch(x){if(btn.id==='cpb')$('brief').select()}}
var ok=$('ok');
$('form').addEventListener('submit',function(e){e.preventDefault();
  var n=$('f1').value.trim(),m=$('f2').value.trim();
  if(!n||!/^\S+@\S+\.\S+$/.test(m)){ok.className='err';ok.textContent='Add your name and a valid email address, then try again.';$('out').hidden=true;return}
  var sv=$$('#chips input:checked').map(function(x){return x.value}).join(', ')||'Not specified';
  var b=['Name: '+n,'Email: '+m,'Needs: '+sv,'Budget: '+$('f3').value,'Timeline: '+$('f7').value,'','About the project:',$('f4').value.trim()||'-'].join('\n');
  $('brief').value=b;$('out').hidden=false;
  $('mail').href='mailto:hello@kolibri.studio?subject='+encodeURIComponent('Project brief from '+n)+'&body='+encodeURIComponent(b);
  ok.className='';ok.textContent='Your brief is ready. Send it to hello@kolibri.studio with the button below or from your own email.'});
$('cpb').onclick=function(){var b=this;copy($('brief').value,b,function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy brief'},1800)})};
$$('.cp').forEach(function(b){b.onclick=function(){copy(b.dataset.copy,b,function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy'},1800)})}});

/* nav, progress, menu, dock, parallax, marquee, spy */
var nav=$('nav'),sheet=$('sheet'),mb=$('menuBtn'),dock=$('dock'),pg=$('prog'),st=$('start'),tt=$('totop'),ring=$('ring');
var vid=document.querySelector('.hero video'),hin=document.querySelector('.hero-in'),cue=document.querySelector('.cue'),ma=null,mr=1,ly=scrollY,dec=false;
function hp(y){if(y>innerHeight*1.3)return;vid.style.transform='translate3d(0,'+(y*.2)+'px,0) scale(1.05)';hin.style.transform='translate3d(0,'+(-y*.1)+'px,0)';hin.style.opacity=Math.max(0,1-y/(innerHeight*.8));cue.style.opacity=Math.max(0,1-y/160)}
function decay(){mr=1+(mr-1)*.93;if(ma)ma.playbackRate=mr;if(mr>1.02)requestAnimationFrame(decay);else{mr=1;if(ma)ma.playbackRate=1;dec=false}}
function boost(y){var d=Math.abs(y-ly);ly=y;if(!ma)ma=$('marq').getAnimations()[0];if(!ma)return;mr=Math.min(9,mr+d/14);if(!dec){dec=true;requestAnimationFrame(decay)}}
tt.onclick=function(){scrollTo({top:0,behavior:reduce?'auto':'smooth'})};
function closeMenu(){sheet.classList.remove('open');document.body.classList.remove('lock');mb.setAttribute('aria-expanded','false');mb.textContent='Menu'}
mb.onclick=function(){var o=sheet.classList.toggle('open');document.body.classList.toggle('lock',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'};
sheet.addEventListener('click',function(e){if(e.target.closest('a'))closeMenu()});
addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu()});
function upd(){
  var y=scrollY,h=document.documentElement.scrollHeight-innerHeight,f=h>0?y/h:0;
  pg.style.transform='scaleX('+f+')';tt.classList.toggle('show',y>innerHeight*.9);ring.style.strokeDashoffset=125.7*(1-f);
  nav.classList.toggle('float',y>60&&!sheet.classList.contains('open'));
  var sr=st.getBoundingClientRect();
  dock.classList.toggle('show',y>innerHeight*.8&&!(sr.top<innerHeight*.5&&sr.bottom>0));
  lit();if(!reduce){slider();hp(y);boost(y)}}
var tk=false;addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(function(){upd();tk=false})}},{passive:true});addEventListener('resize',upd);
var links=$$('.links a');
if('IntersectionObserver' in window){
  var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var id=e.target.id;links.forEach(function(a){a.setAttribute('aria-current',a.getAttribute('href')==='#'+id)})}})},{rootMargin:'-45% 0px -50% 0px'});
  ['services','work','how','faq','start'].forEach(function(id){spy.observe($(id))});
  if(!reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    $$('.shead,.stats>div,.card,.faq>div,.formcard,.cols .left,.fbig,.foot>div').forEach(function(el,i){
      if(el.getBoundingClientRect().top>innerHeight){el.classList.add('rv');el.style.setProperty('--d',((i%3)*.08)+'s');io.observe(el)}});
    var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var l=e.target;setTimeout(function(){l.classList.add('on')},[].indexOf.call(l.parentNode.children,l)*300);so.unobserve(l)}})},{threshold:.6});
    $$('.steps li').forEach(function(l){so.observe(l)});
    var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var el=e.target,n=+el.dataset.n,t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/1200);el.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)})},{threshold:.6});
    $$('[data-n]').forEach(function(el){co.observe(el)});
    if(matchMedia('(hover:hover)').matches){var G=$('cards');
      G.addEventListener('pointermove',function(e){var c=e.target.closest('.card');if(!c)return;var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(900px) rotateX('+(-y*6)+'deg) rotateY('+(x*8)+'deg) translateY(-6px)'});
      G.addEventListener('pointerout',function(e){var c=e.target.closest('.card');if(c&&!c.contains(e.relatedTarget))c.style.transform=''})}
  }else $$('.steps li').forEach(function(l){l.classList.add('on')});
}else $$('.steps li').forEach(function(l){l.classList.add('on')});
upd();
})();
