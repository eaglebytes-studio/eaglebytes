/* ---- shop: products, cart, booking (front-end demo; orders saved in this browser only) ---- */
(()=>{
const P=[
 {id:'vanilla',name:'Choco Vanilla',tag:'Classic',price:180,color:'#f3e6c4',img:'media/p-vanilla.jpg',fit:1,cal:210,vol:'120 ml',desc:'Twisted vanilla and dark chocolate soft serve, finished with a glossy drizzle.',long:'The best of both: Madagascan vanilla and dark chocolate soft serve twisted together, then draped in a glossy chocolate drizzle over a crisp waffle cone.',ing:'Whole milk, cream, cane sugar, Madagascan vanilla bean, chocolate sauce (cocoa, sugar), waffle cone (wheat flour, sugar, oil).',al:'Milk, gluten'},
 {id:'caramel',name:'Salted Caramel',tag:'Fan favourite',price:210,color:'#c98b4b',img:'media/p-caramel.jpg',fit:1,cal:260,vol:'120 ml',desc:'Buttery caramel swirl, caramel drizzle, almond flakes and sea salt.',long:'Buttery caramel soft serve dripping with slow-cooked caramel sauce, finished with almond flakes and a pinch of flaky sea salt for that sweet-salty snap.',ing:'Whole milk, cream, cane sugar, caramel (sugar, butter, cream), sea salt, waffle cone.',al:'Milk, gluten'},
 {id:'choco',name:'Choco Dip',tag:'Signature',price:240,color:'#4a2a1a',img:'media/p-choco.jpg',fit:1,cal:310,vol:'130 ml',desc:'Deep dark chocolate swirl under a glossy, dripping chocolate coat.',long:'Our signature. A rich chocolate swirl coated in single-origin dark couverture that drips down the cone in a glossy, bittersweet shell.',ing:'Whole milk, cream, cane sugar, vanilla, dark chocolate (cocoa mass, sugar, cocoa butter), waffle cone.',al:'Milk, gluten, may contain nuts'},
 {id:'hazel',name:'Hazelnut Crunch',tag:'New',price:230,color:'#a7794a',img:'media/p-hazel.jpg',fit:1,cal:290,vol:'120 ml',desc:'Hazelnut-chocolate swirl with chocolate sauce and a crunch of roasted nuts.',long:'Hazelnut and chocolate soft serve twisted together, drizzled with chocolate sauce and rolled in crushed roasted hazelnuts for a proper crunch.',ing:'Whole milk, cream, cane sugar, hazelnuts, praline (sugar, hazelnuts), waffle cone.',al:'Milk, nuts, gluten'}
];
const SIZES={Regular:0,Large:40}, GST=.05;
const $=s=>document.querySelector(s), money=n=>'₹'+n.toLocaleString('en-IN');
let cart=[]; try{cart=JSON.parse(localStorage.getItem('velluto_cart')||'[]').filter(l=>P.some(p=>p.id===l.id))}catch(e){}
const save=()=>{try{localStorage.setItem('velluto_cart',JSON.stringify(cart))}catch(e){}};
const unit=l=>P.find(p=>p.id===l.id).price+SIZES[l.size];
const count=()=>cart.reduce((a,l)=>a+l.q,0), sub=()=>cart.reduce((a,l)=>a+unit(l)*l.q,0);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const thumb=(p,cls='blob')=>p.img?`<img ${p.fit?'class="fit" ':''}src="${p.img}" alt="${esc(p.name)} cone" loading="lazy">`:`<div class="blob" style="background:${p.color}"></div>`;

// product grid
$('#grid').innerHTML=P.map(p=>`<article class="pcard rv"><button class="pimg" data-d="${p.id}" aria-label="Details: ${esc(p.name)}">${thumb(p)}<span class="badge">${p.tag}</span></button>
<div class="pbody"><h3>${p.name}</h3><p>${p.desc}</p><div class="prow"><span class="price">${money(p.price)}</span><div class="pbtns"><button class="b2" data-d="${p.id}">Details</button><button class="b1" data-add="${p.id}">Add</button></div></div></div></article>`).join('');

// nav cart button
const cb=document.createElement('button');cb.className='cartbtn';cb.innerHTML='<span>Cart</span> <b id="cc">0</b>';cb.setAttribute('aria-label','Open cart');
document.querySelector('nav > div').appendChild(cb);

function add(id,size='Regular',q=1){const l=cart.find(x=>x.id===id&&x.size===size);l?l.q+=q:cart.push({id,size,q});save();paint();cb.classList.remove('bump');void cb.offsetWidth;cb.classList.add('bump')}
function paint(){
  $('#cc').textContent=count();
  $('#lines').innerHTML=cart.length?cart.map((l,i)=>{const p=P.find(x=>x.id===l.id);return`<div class="line"><div class="blob" style="background:${p.img?`url(${p.img})`:p.color};background-size:cover;background-position:50% 30%"></div><div><h4>${p.name}</h4><div class="small">${l.size} · ${money(unit(l))}</div><div class="qty"><button data-m="${i}" aria-label="Less">−</button><span>${l.q}</span><button data-p="${i}" aria-label="More">+</button></div><button class="rm" data-r="${i}">Remove</button></div><b>${money(unit(l)*l.q)}</b></div>`}).join(''):'<p class="empty">Your cart is empty.<br>Add a swirl to get started.</p>';
  const s=sub(),g=Math.round(s*GST);
  $('#totals').innerHTML=cart.length?`<div><span>Subtotal</span><span>${money(s)}</span></div><div><span>GST (5%)</span><span>${money(g)}</span></div><div class="tot"><span>Total</span><span>${money(s+g)}</span></div><button class="b1" id="goBook">Book &amp; checkout</button>`:`<button class="b1" id="goBook2">Book a visit instead</button>`;
}
const drawer=$('#drawer'),shade=$('#shade');
function cartOpen(o){drawer.classList.toggle('open',o);shade.classList.toggle('open',o);drawer.setAttribute('aria-hidden',!o);document.body.classList.toggle('lock',o);if(o)$('#closeCart').focus();else cb.focus()}
cb.onclick=()=>cartOpen(true);shade.onclick=$('#closeCart').onclick=()=>cartOpen(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&drawer.classList.contains('open'))cartOpen(false)});

// details dialog
const pd=$('#pdlg');
function details(id){const p=P.find(x=>x.id===id);
  $('#pdBody').innerHTML=`<div class="pimg">${thumb(p)}<span class="badge">${p.tag}</span></div><div class="info"><h3 id="pdName">${p.name}</h3><span class="price" id="pdPrice">${money(p.price)}</span><p>${p.long}</p>
  <div class="facts2"><div><b>${p.cal} kcal</b>per cone</div><div><b>${p.vol}</b>serving</div><div><b>Vegetarian</b>diet</div></div>
  <p class="small"><b>Ingredients:</b> ${p.ing}<br><b>Allergens:</b> ${p.al}</p>
  <div class="opt" role="radiogroup" aria-label="Size">${Object.entries(SIZES).map(([k,v],i)=>`<label><input type="radio" name="sz" value="${k}" ${i?'':'checked'}><span>${k}${v?` +₹${v}`:''}</span></label>`).join('')}</div>
  <div class="prow"><div class="qty"><button id="qm" aria-label="Less">−</button><span id="qv">1</span><button id="qp" aria-label="More">+</button></div><button class="b1" id="addD">Add to cart · ${money(p.price)}</button></div></div>`;
  let q=1;const size=()=>pd.querySelector('input[name=sz]:checked').value,upd=()=>{$('#qv').textContent=q;$('#addD').textContent='Add to cart · '+money((p.price+SIZES[size()])*q);$('#pdPrice').textContent=money(p.price+SIZES[size()])};
  $('#qm').onclick=()=>{q=Math.max(1,q-1);upd()};$('#qp').onclick=()=>{q=Math.min(20,q+1);upd()};pd.querySelectorAll('input[name=sz]').forEach(i=>i.onchange=upd);
  $('#addD').onclick=()=>{add(p.id,size(),q);pd.close();cartOpen(true)};
  pd.showModal();}

// booking dialog
const bd=$('#bdlg');
const slots=[];for(let h=12;h<24;h++)for(const m of['00','30'])slots.push(`${String(h).padStart(2,'0')}:${m}`);
function book(){
  const s=sub(),g=Math.round(s*GST);
  const today=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
  $('#bkBody').innerHTML=`<form class="bk" id="bkForm" novalidate><h3 id="bkTitle">${cart.length?'Book &amp; checkout':'Book a visit'}</h3>
  <div class="seg" role="radiogroup" aria-label="Order type"><label><input type="radio" name="type" value="Pickup" checked><span>Pickup</span></label><label><input type="radio" name="type" value="Dine-in"><span>Dine-in table</span></label></div>
  <div class="grid2"><label class="f">Name<input type="text" name="name" autocomplete="name" required></label><label class="f">Phone<input type="tel" name="phone" autocomplete="tel" inputmode="numeric" placeholder="10-digit mobile" required></label>
  <label class="f">Date<input type="date" name="date" min="${today}" value="${today}" required></label><label class="f">Time<select name="time"></select></label></div>
  <label class="f" id="gwrap" hidden>Guests<select name="guests">${[1,2,3,4,5,6,7,8].map(n=>`<option>${n}</option>`).join('')}</select></label>
  <label class="f">Notes (optional)<textarea name="notes" rows="2" maxlength="200"></textarea></label>
  ${cart.length?`<div class="sum">${cart.map(l=>`<div><span>${l.q} × ${esc(P.find(p=>p.id===l.id).name)} (${l.size})</span><span>${money(unit(l)*l.q)}</span></div>`).join('')}<div><b>Total incl. GST</b><b>${money(s+g)}</b></div></div>`:''}
  <p class="err" id="err" role="alert"></p><button class="b1" type="submit" style="padding:16px">${cart.length?'Confirm booking':'Reserve my spot'}</button><p class="small">Pay at the counter. We hold bookings for 15 minutes.</p></form>`;
  const f=$('#bkForm');
  const fill=()=>{const n=new Date(),now=n.getHours()*60+n.getMinutes()+15,isT=f.date.value===today;
    const ok=slots.filter(t=>{const[h,m]=t.split(':');return !isT||+h*60+ +m>=now});
    f.time.innerHTML=ok.length?ok.map(t=>'<option>'+t+'</option>').join(''):'<option value="">Closed for today</option>'};
  fill();f.date.onchange=fill;
  f.querySelectorAll('input[name=type]').forEach(r=>r.onchange=()=>{$('#gwrap').hidden=f.type.value!=='Dine-in'});
  f.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f)),err=$('#err');
    if(d.name.trim().length<2)return err.textContent='Please enter your name.';
    if(!/^[6-9]\d{9}$/.test(d.phone.replace(/[\s-]/g,'').replace(/^(\+91|0)/,'')))return err.textContent='Enter a valid 10-digit mobile number.';
    if(!d.date||d.date<today)return err.textContent='Pick today or a future date.';
    if(!d.time)return err.textContent='No slots left today — pick another date.';
    const id='VEL-'+Math.random().toString(36).slice(2,6).toUpperCase(),o={id,...d,items:cart,total:s+g,at:Date.now()};
    try{const a=JSON.parse(localStorage.getItem('velluto_orders')||'[]');a.push(o);localStorage.setItem('velluto_orders',JSON.stringify(a))}catch(e){}
    cart=[];save();paint();
    $('#bkBody').innerHTML=`<div class="ok"><div class="tick" aria-hidden="true">✓</div><h3>See you soon, ${esc(d.name.split(' ')[0])}!</h3><p>${d.type}${d.type==='Dine-in'?` for ${d.guests}`:''} · ${new Date(d.date+'T00:00').toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'})} at ${d.time}</p><div class="id">${id}</div>${o.items.length?`<p>Total to pay at the counter: <b>${money(o.total)}</b></p>`:''}<button class="b1" data-close>Done</button></div>`;};
  bd.showModal();
}

// events (delegated)
document.addEventListener('click',e=>{
  const t=e.target.closest('button,a');if(!t)return;
  if(t.dataset.d)details(t.dataset.d);
  else if(t.dataset.add){add(t.dataset.add);cartOpen(true)}
  else if(t.dataset.m!==undefined){const l=cart[t.dataset.m];if(--l.q<1)cart.splice(t.dataset.m,1);save();paint()}
  else if(t.dataset.p!==undefined){cart[t.dataset.p].q=Math.min(20,cart[t.dataset.p].q+1);save();paint()}
  else if(t.dataset.r!==undefined){cart.splice(t.dataset.r,1);save();paint()}
  else if(t.id==='goBook'||t.id==='goBook2'){cartOpen(false);book()}
  else if(t.dataset.book!==undefined){e.preventDefault();book()}
  else if(t.hasAttribute('data-close'))t.closest('dialog').close();
});
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
paint();
document.querySelectorAll('#grid .rv').forEach(e=>window.revealObs?revealObs.observe(e):e.classList.add('in'));
})();
