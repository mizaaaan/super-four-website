/* ============================================================
   SUPER FOUR — shared page logic (all pages)
   Content lives in data.js, text in lang.js.
   Each block below only runs if its part exists on the page.
   ============================================================ */
(()=>{
/* ================= helpers ================= */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const PAGE=document.body.dataset.page||'home';
const E={lin:t=>t,inOutCubic:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
function tween(dur,fn,ease=E.lin,delay=0){
  return new Promise(res=>{
    if(RM){fn(1,1);res();return}
    const t0=performance.now()+delay*1000;
    (function f(){
      const t=(performance.now()-t0)/(dur*1000);
      if(t<0){requestAnimationFrame(f);return}
      const p=Math.min(1,t); fn(ease(p),p);
      p<1?requestAnimationFrame(f):res();
    })();
  });
}
function logLerp(tab,t){
  if(t<=tab[0][0])return tab[0][1];
  for(let i=1;i<tab.length;i++){
    const[a,ra]=tab[i-1],[b,rb]=tab[i];
    if(t<=b){const k=(t-a)/(b-a);return Math.exp(Math.log(ra)+(Math.log(rb)-Math.log(ra))*k)}
  }
  return tab[tab.length-1][1];
}
const REVEAL=[[0,15],[.47,64],[1,316]];
const GROW=[[0,2.6],[.15,5],[.22,9],[.3,14],[.39,21],[.45,28],[.54,40],[.62,57],[.69,80],[.77,130],[.84,190],[.92,260],[1,350]];
function farCorner(w,h,x,y){return Math.hypot(Math.max(x,w-x),Math.max(y,h-y))}
function circleIn(el,x,y,w,h,dur=.62,tab=REVEAL){
  const R=farCorner(w,h,x,y)*1.02, max=tab[tab.length-1][1];
  el.style.clipPath=`circle(0px at ${x}px ${y}px)`;
  return tween(dur,(e,p)=>{el.style.clipPath=`circle(${logLerp(tab,p)/max*R}px at ${x}px ${y}px)`},E.lin)
    .then(()=>{el.style.clipPath=''});
}
function queue(){
  let busy=false,next=null;
  const run=async job=>{busy=true;try{await job()}finally{busy=false;if(next){const n=next;next=null;run(n)}}};
  return job=>busy?(next=job):run(job);
}
const ARR='<svg class="arr" viewBox="0 0 16 16" fill="none"><path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6"/></svg>';
const TICK='<svg viewBox="0 0 16 16" fill="none"><path d="M3 8.5l3 3 7-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const waLink=msg=>'https://wa.me/'+WA+(msg?'?text='+encodeURIComponent(msg):'');
const priceRow=name=>PRICES.find(p=>p[1]===name);

/* ================= language ================= */
let L=localStorage.getItem('sf-lang'); if(!T[L])L='en';
const t=k=>T[L][k]??T.en[k]??k;

/* ================= scroll reveals ================= */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.14,rootMargin:'0px 0px -6% 0px'});
function observe(els){els.forEach(el=>io.observe(el))}

const ro=new ResizeObserver(()=>relayout());
function relayout(){placeNavPill();placeSvcPill(false);placePricePill(false)}

function applyLang(){
  const h=document.documentElement; h.lang=L; h.dir=L==='ar'?'rtl':'ltr';
  $$('[data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));
  $$('[data-i18n-html]').forEach(e=>e.innerHTML=t(e.dataset.i18nHtml));
  $$('[data-i18n-ph]').forEach(e=>e.placeholder=t(e.dataset.i18nPh));
  $('#langBtn').textContent=L==='ar'?'EN':'ع';
  document.title=(TITLES[PAGE]||TITLES.home)[L];
  buildServices(); buildSvcTiles(); buildOffers(); buildHomeOffer(); buildOfferPage(); buildMapBtns();
  buildPrices(); buildHomePrices(); buildGallery(); buildHomeGal(); buildHours(); buildTicker(); updateStatus();
  requestAnimationFrame(relayout);
}
$('#langBtn').onclick=()=>{L=L==='ar'?'en':'ar';localStorage.setItem('sf-lang',L);applyLang()};

/* ================= header: current page pill (follows the mouse) ================= */
const hdr=$('#hdr'), tabs=$('#tabs'), navPill=$('.pill',tabs), navLinks=$$('a',tabs);
let hoverLink=null;
function placeNavPill(){
  const a=hoverLink||navLinks.find(l=>l.dataset.page===PAGE);
  navLinks.forEach(l=>l.classList.toggle('on',l===a));
  if(!a||!a.offsetWidth){navPill.style.opacity=0;return}
  navPill.style.opacity=1;navPill.style.width=a.offsetWidth+'px';navPill.style.transform=`translateX(${a.offsetLeft}px)`;
}
navLinks.forEach(l=>l.addEventListener('mouseenter',()=>{hoverLink=l;placeNavPill()}));
tabs.addEventListener('mouseleave',()=>{hoverLink=null;placeNavPill()});
function onScroll(){
  hdr.classList.toggle('solid',scrollY>40);
  $('#waFab').classList.toggle('show',scrollY>(PAGE==='home'?innerHeight*.6:160));
}
addEventListener('scroll',onScroll,{passive:true});

/* mobile menu: circle opens from the button */
const menuBtn=$('#menuBtn'), menu=$('#menu');
menuBtn.onclick=()=>{
  const r=menuBtn.getBoundingClientRect();
  menu.style.setProperty('--mx',r.left+r.width/2+'px');menu.style.setProperty('--my',r.top+r.height/2+'px');
  const o=document.body.classList.toggle('menu-open');menuBtn.setAttribute('aria-expanded',o);menu.setAttribute('aria-hidden',!o);
};
$$('a',menu).forEach(a=>a.addEventListener('click',()=>{document.body.classList.remove('menu-open');menuBtn.setAttribute('aria-expanded',false)}));

/* ================= HOME hero: circle-reveal slides + ticker ================= */
const slides=$$('.slide'), track=$('#track');
const HERO_CAP={en:['Storefront','Workshop','Parts store','Diagnostics'],ar:['الواجهة','الورشة','مخزن القطع','الفحص']};
let hIdx=0, tickPos=0, heroTimer=null;
const heroQ=queue();
function spacing(){return innerWidth<=600?130:242}
function buildTicker(){
  if(!track)return;
  track.innerHTML='';
  HERO_CAP[L].forEach((c,i)=>{
    const b=document.createElement('button');b.className='tk';b.type='button';
    b.innerHTML=`<div class="n">0${i+1}</div><div class="t">${c}</div><div class="d" style="background:${['#f5a524','#d42a20','#ef7d1a','#3a3838'][i]}"></div>`;
    b.onclick=()=>heroGo(i,true);track.appendChild(b);
  });
  layoutTicker();
}
function layoutTicker(){
  if(!track)return;
  const sp=spacing(), rtl=L==='ar';
  $$('.tk',track).forEach((el,i)=>{
    const d=Math.min(1,Math.abs(i-tickPos));
    el.style.left=(rtl?-i:i)*sp+'px';
    el.style.opacity=1-.62*d; el.style.transform=`scale(${1-.14*d})`;
    el.classList.toggle('on',Math.round(tickPos)===i);
  });
  track.style.transform=`translateX(${innerWidth/2-(rtl?-tickPos:tickPos)*sp}px)`;
}
const tickEase=(x=>{
  const cx=3*.6,bx=3*(.2-.6)-cx,ax=1-cx-bx,cy=0,by=3*(1-0)-cy,ay=1-cy-by;
  const X=t=>((ax*t+bx)*t+cx)*t,Y=t=>((ay*t+by)*t+cy)*t,dX=t=>(3*ax*t+2*bx)*t+cx;
  return x=>{let t=x;for(let i=0;i<8;i++){const d=dX(t);if(Math.abs(d)<1e-6)break;t-=(X(t)-x)/d}return Y(Math.max(0,Math.min(1,t)))};
})();
/* slides 2-4 only download once the page has loaded (or when someone picks one) */
function slideImg(s){const im=s&&s.querySelector('img[data-src]');if(im){im.srcset=im.dataset.srcset||'';im.src=im.dataset.src;im.removeAttribute('data-src')}return s&&s.querySelector('img')}
addEventListener('load',()=>setTimeout(()=>slides.forEach(slideImg),800));
function heroGo(i,user){
  if(user)restartHeroTimer();
  heroQ(async()=>{
    if(i===hIdx)return;
    const im=slideImg(slides[i]);
    if(im&&!im.complete)await Promise.race([im.decode().catch(()=>{}),new Promise(r=>setTimeout(r,4000))]);
    const from=hIdx,to=i,old=slides[from],nw=slides[to];hIdx=to;
    const p0=tickPos;
    tween(.62,e=>{tickPos=p0+(to-p0)*e;layoutTicker()},tickEase);
    await tween(.1,()=>{});
    slides.forEach(s=>s.style.zIndex=0);old.style.zIndex=1;nw.style.zIndex=2;
    nw.classList.add('show');nw.querySelector('img').style.animation='none';void nw.offsetWidth;nw.querySelector('img').style.animation='';
    const w=innerWidth,h=$('#hero').offsetHeight;
    await circleIn(nw,w*(L==='ar'?.32:.68),h*.46,w,h,.9);
    old.classList.remove('show');
  });
}
function restartHeroTimer(){clearInterval(heroTimer);if(!RM&&slides.length>1)heroTimer=setInterval(()=>{if(!document.hidden)heroGo((hIdx+1)%slides.length)},6500)}

/* ================= HOME: service tiles ================= */
function buildSvcTiles(){
  const box=$('#svcTiles');if(!box)return;
  box.innerHTML=SERVICES.map((s,i)=>`<a class="tile rimg" href="services#${s.id}"><img src="img/${s.img}-s.webp" alt="" loading="lazy">
<div class="tc"><span class="n">0${i+1}</span><h3>${s[L][0]}</h3><p>${s[L][1]}</p></div><span class="go">${ARR}</span></a>`).join('');
  observe($$('.tile',box));
}

/* ================= SERVICES page: step selector + prices for the chosen service ================= */
const svcList=$('#svcList'), svcStage=$('#svcStage'), svcCopy=$('#svcCopy'), svcPill=svcList&&$('.pill',svcList);
let sIdx=Math.max(0,SERVICES.findIndex(s=>'#'+s.id===location.hash)); const svcQ=queue();
function buildServices(){
  if(!svcList)return;
  $$('.si',svcList).forEach(e=>e.remove());$$('.shot',svcStage).forEach(e=>e.remove());
  SERVICES.forEach((s,i)=>{
    const b=document.createElement('button');b.className='si'+(i===sIdx?' on':'');b.type='button';b.id='tab-'+s.id;
    b.innerHTML=`<span class="n">0${i+1}</span><span class="t">${s[L][0]}</span><svg class="a" viewBox="0 0 16 16" fill="none"><path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6"/></svg>`;
    b.onclick=ev=>{svcGo(i,ev);history.replaceState(null,'','#'+s.id)};svcList.appendChild(b);ro.observe(b);
    const d=document.createElement('div');d.className='shot'+(i===sIdx?' show':'');
    d.innerHTML=`<img src="img/${s.img}.webp" alt="${s[L][0]}" loading="lazy">`;svcStage.insertBefore(d,svcCopy);
  });
  fillCopy();
}
function fillCopy(){
  const S=SERVICES[sIdx],s=S[L];
  $('h3',svcCopy).textContent=s[0];$('p',svcCopy).textContent=s[1];$('.chips',svcCopy).innerHTML=s[2].map(c=>`<span>${c}</span>`).join('');
  const book=$('#svcBook');if(book)book.href=waLink(`${t('svc_wa')} ${s[0]}`);
  const box=$('#svcPrices');
  if(box)box.innerHTML=`<h4>${t('svc_typical')} <a href="prices">${t('more_prices')} ${ARR}</a></h4>`+
    S.prices.map(priceRow).filter(Boolean).map(([,en,ar,p])=>`<div class="sp"><span>${L==='ar'?ar:en}</span><b><span dir="ltr">${p}</span> <small>${t('qar')}</small></b></div>`).join('');
}
function placeSvcPill(anim=true){
  if(!svcList)return;
  const b=$$('.si',svcList)[sIdx];if(!b)return;
  if(!anim){svcPill.style.transition='none'}
  svcPill.style.height=b.offsetHeight+'px';svcPill.style.transform=`translateY(${b.offsetTop}px)`;
  if(!anim){void svcPill.offsetWidth;svcPill.style.transition=''}
}
function svcGo(i,ev){
  svcQ(async()=>{
    if(i===sIdx)return;
    const shots=$$('.shot',svcStage),old=shots[sIdx],nw=shots[i];
    sIdx=i;$$('.si',svcList).forEach((b,k)=>b.classList.toggle('on',k===i));placeSvcPill();
    const btn=$$('.si',svcList)[i];if(innerWidth<=1100)btn.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'});
    svcCopy.classList.add('out');$('#svcPrices')?.classList.add('out');
    shots.forEach(s=>s.style.zIndex=0);old.style.zIndex=1;nw.style.zIndex=2;nw.classList.add('show');
    const r=svcStage.getBoundingClientRect(),w=r.width,h=r.height;
    let x=w/2,y=h/2;
    if(ev&&ev.clientX&&innerWidth>1100){x=L==='ar'?w:0;y=Math.max(0,Math.min(h,ev.clientY-r.top))}
    setTimeout(()=>{fillCopy();svcCopy.classList.remove('out');$('#svcPrices')?.classList.remove('out')},380);
    await circleIn(nw,x,y,w,h,.99,GROW);
    old.classList.remove('show');
  });
}
if(svcList){
  svcList.addEventListener('keydown',e=>{
    const fwd=L==='ar'?'ArrowLeft':'ArrowRight',back=L==='ar'?'ArrowRight':'ArrowLeft';
    let n=null;if(e.key==='ArrowDown'||e.key===fwd)n=Math.min(SERVICES.length-1,sIdx+1);if(e.key==='ArrowUp'||e.key===back)n=Math.max(0,sIdx-1);
    if(n!==null){e.preventDefault();svcGo(n);$$('.si',svcList)[n].focus()}
  });
  addEventListener('hashchange',()=>{const i=SERVICES.findIndex(s=>'#'+s.id===location.hash);if(i>=0)svcGo(i)});
}

/* ================= offers ================= */
function offerParts(o){
  const c=o[L]||o.en, free=!o.now, pct=free?100:Math.round((1-o.now/o.was)*100);
  return{c,free,
    price:free?`<b>${t('of_free')}</b>`:`<b>${o.from?`<em class="from">${t('from')}</em>`:''}${o.now}<small>${t('qar')}</small></b>`,
    was:o.was?`<span class="oc-was">${t('of_was')} <s>${o.was} ${t('qar')}</s></span>`:'',
    save:o.was?`<span class="oc-save"><span dir="ltr">${free?t('of_free'):'-'+pct+'%'}</span>${free?'':`<small>${t('of_save')}</small>`}</span>`:'',
    href:waLink(`${t('of_wa')} ${c.t} (${free?t('of_free'):o.now+' '+t('qar')})`)};
}
/* the title link stretches over the whole card (see .oc-link in the CSS); "Book this offer" stays on top and opens WhatsApp */
const ocTitle=(o,p)=>o.page?`<a class="oc-link" href="${o.page}">${p.c.t}</a>`:p.c.t;
const ocMore=o=>o.page?`<span class="oc-more">${t('od_details')}${ARR}</span>`:'';
function offerCard(o){const p=offerParts(o);
  return `<article class="oc rv${o.hot?' hot':''}"><div class="oc-img"><img src="img/${o.img}-s.webp" alt="" loading="lazy"><span class="oc-tag">${p.c.tag}</span>${p.save}</div>
<div class="oc-body"><h3>${ocTitle(o,p)}</h3><ul>${p.c.items.map(i=>`<li>${TICK}<span>${i}</span></li>`).join('')}</ul>
<div class="oc-price">${p.price}${p.was}</div>${ocMore(o)}
<a class="btn ${o.hot?'btn-fill':'btn-line'}" href="${p.href}" target="_blank" rel="noopener"><span>${t('of_book')}</span>${ARR}</a></div></article>`}
function buildOffers(){
  const box=$('#ogrid');if(!box)return;
  box.innerHTML=OFFERS.map(offerCard).join('');
  observe($$('.oc',box));
}
function buildHomeOffer(){
  const box=$('#homeOffer');if(!box)return;
  const o=OFFERS.find(x=>x.hot)||OFFERS[0];if(!o){box.closest('section').hidden=true;return}
  const p=offerParts(o);
  box.innerHTML=`<article class="oc hot ofeat"><div class="oc-img rimg"><img src="img/${o.img}.webp" alt="" loading="lazy"><span class="oc-tag">${p.c.tag}</span>${p.save}</div>
<div class="oc-body"><h3>${ocTitle(o,p)}</h3><ul>${p.c.items.map(i=>`<li>${TICK}<span>${i}</span></li>`).join('')}</ul>
<div class="oc-price">${p.price}${p.was}</div>${ocMore(o)}
<div class="acts"><a class="btn btn-fill" href="${p.href}" target="_blank" rel="noopener"><span>${t('of_book')}</span>${ARR}</a>
<a class="btn btn-ghost" href="offers"><span>${t('more_offers')}</span>${ARR}</a></div></div></article>`;
  observe($$('.rimg',box));
}

/* ================= OFFER DETAIL pages (oil-change, ac-service, ...) ================= */
const OFFER_CAPS={'oil-filters':['Genuine oil filters in stock','فلاتر زيت أصلية متوفرة']};
function buildOfferPage(){
  const slug=document.body.dataset.offer;if(!slug)return;
  const o=OFFERS.find(x=>x.page===slug);if(!o)return;
  const p=offerParts(o),c=p.c,main=$('#app');
  $$('[data-of]').forEach(e=>e.textContent=c[e.dataset.of]);
  document.title=`${c.t} — ${TITLES.offers[L].split(' — ')[1]}`;
  $('#oInc').innerHTML=c.inc.map(([h,d],i)=>`<div class="oi rv"><span class="n">0${i+1}</span><div><h3>${h}</h3><p>${d}</p></div></div>`).join('');
  $('#oBox').innerHTML=`<div class="oc hot"><div class="oc-img"><img src="img/${o.img}-s.webp" alt=""><span class="oc-tag">${c.tag}</span>${p.save}</div>
<div class="oc-body"><span class="lbl">${t('od_price')}</span><div class="oc-price">${p.price}${p.was}</div>
<ul>${c.items.map(i=>`<li>${TICK}<span>${i}</span></li>`).join('')}</ul>
<a class="btn btn-fill" href="${p.href}" target="_blank" rel="noopener"><span>${t('of_book')}</span>${ARR}</a>
<a class="btn btn-line" href="tel:+97460038642"><span>${t('call')}</span>${ARR}</a>
<p class="onote">${t('od_note')}</p></div></div>`;
  const oils=$('#oils');
  if(o.options==='OILS'&&typeof OILS!=='undefined'){oils.hidden=false;
    $('#oOils').innerHTML=OILS.map(([img,b,g,bar,pr])=>`<a class="oil rv" href="${waLink(`${t('od_oil_wa')} ${b} ${g} (${pr} ${t('qar')})`)}" target="_blank" rel="noopener">
<div class="oil-img">${img?`<img src="img/${img}.webp?v=2" alt="${b} ${g}" loading="lazy">`:`<div class="oil-ph" dir="ltr" aria-hidden="true">${g.split(' ')[0]}</div>`}</div><b>${L==='ar'?bar:b}</b><span dir="ltr">${g}</span>
<div class="oil-pr"><small>${t('od_pkg')}</small><strong>${pr}<i>${t('qar')}</i></strong></div><em>${t('od_ask')}${ARR}</em></a>`).join('')}
  else oils.hidden=true;
  $('#oSteps').innerHTML=[[t('od_s1t'),t('od_s1d')],[t('od_s2t'),t('od_s2d')],...c.steps]
    .map(([h,d],i)=>`<li class="rv"><span class="n">${i+1}</span><h3>${h}</h3><p>${d}</p></li>`).join('');
  const phSec=$('#oPhotos').closest('section'); phSec.hidden=!o.photos;
  phSec.nextElementSibling.classList.toggle('tight',!!o.photos);  /* no strip: the FAQ needs its own top space */
  $('#oPhotos').innerHTML=(o.photos||[]).map(img=>{const g=GALLERY.find(x=>x[0]===img),cap=g?(L==='ar'?g[3]:g[2]):(OFFER_CAPS[img]||[])[L==='ar'?1:0]||'';
    return `<figure class="oph rv"><img src="img/${img}${g?'-s.webp':'.webp?v=2'}" alt="${cap}" loading="lazy">${cap?`<figcaption>${cap}</figcaption>`:''}</figure>`}).join('');
  $('#oFaq').innerHTML=c.faq.map(([q,a])=>`<details class="rv"><summary>${q}<i></i></summary><p>${a}</p></details>`).join('');
  $('#oMore').innerHTML=OFFERS.filter(x=>x!==o).map(offerCard).join('');
  observe($$('.rv:not(.in)',main));
}

/* ================= map / location buttons ================= */
function buildMapBtns(){
  $$('.mapbtn').forEach(b=>{
    if(MAP_URL){b.href=MAP_URL;$('.maplbl',b).textContent=t('maps')}
    else{b.href=waLink(t('wa_loc'));$('.maplbl',b).textContent=t('maps_ask')}
  });
}

/* ================= PRICES page: tabs + grid ================= */
const ptabs=$('#ptabs'), pgrid=$('#pgrid'), pPill=ptabs&&$('.pill',ptabs);
let pGroup=GROUPS.some(g=>'#'+g.id===location.hash)?location.hash.slice(1):'all';
const priceCard=([g,en,ar,p])=>`<div class="pc" data-g="${g}"><div><div class="g">${GROUPS.find(x=>x.id===g)[L]}</div><div class="nm">${L==='ar'?ar:en}</div></div><div class="pr"><span dir="ltr">${p}</span><small>${t('qar')}</small></div></div>`;
function buildPrices(){
  if(!ptabs)return;
  $$('button',ptabs).forEach(b=>b.remove());
  [{id:'all',en:t('all'),ar:t('all')},...GROUPS].forEach(g=>{
    const b=document.createElement('button');b.type='button';b.textContent=g[L];b.dataset.g=g.id;b.className=g.id===pGroup?'on':'';
    b.onclick=()=>{setGroup(g.id);b.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})};ptabs.appendChild(b);ro.observe(b);
  });
  pgrid.innerHTML=PRICES.map(priceCard).join('');
  filterPrices(false);
}
function placePricePill(anim=true){
  if(!ptabs)return;
  const b=$$('button',ptabs).find(x=>x.dataset.g===pGroup);if(!b)return;
  if(!anim)pPill.style.transition='none';
  pPill.style.width=b.offsetWidth+'px';pPill.style.top=b.offsetTop+'px';pPill.style.transform=`translateX(${b.offsetLeft}px)`;
  if(!anim){void pPill.offsetWidth;pPill.style.transition=''}
}
function filterPrices(anim=true){
  let k=0;
  $$('.pc',pgrid).forEach(c=>{
    const on=pGroup==='all'||c.dataset.g===pGroup;c.classList.toggle('hide',!on);
    if(on&&anim){c.classList.add('pre');const d=k++*35;setTimeout(()=>c.classList.remove('pre'),20+d)}
  });
}
function setGroup(g){pGroup=g;$$('button',ptabs).forEach(b=>b.classList.toggle('on',b.dataset.g===g));placePricePill();filterPrices()}
/* HOME: a few popular prices */
const HOME_PRICES=['Oil change','Front brake pads','Battery change','A/C gas refill','Computer diagnostic check','Wheel alignment'];
function buildHomePrices(){
  const box=$('#homePrices');if(!box)return;
  box.innerHTML=HOME_PRICES.map(priceRow).filter(Boolean).map(priceCard).join('');
}

/* ================= WORKSHOP page: gallery + lightbox ================= */
const gal=$('#gal'), lb=$('#lb'), lbImg=lb&&$('.lbimg img',lb);
let lbIdx=0, lbFrom=null;
function buildGallery(){
  if(!gal)return;
  gal.innerHTML=GALLERY.map(([img,cls,en,ar],i)=>`<figure class="gi ${cls} rimg" tabindex="0" data-i="${i}"><img src="img/${img}-s.webp" alt="${L==='ar'?ar:en}" loading="lazy"><figcaption>${L==='ar'?ar:en}</figcaption></figure>`).join('');
  $$('.gi',gal).forEach(f=>{f.onclick=()=>openLb(+f.dataset.i,f);f.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openLb(+f.dataset.i,f)}}});
  observe($$('.rimg',gal));
}
function setLb(i){
  lbIdx=(i+GALLERY.length)%GALLERY.length;const g=GALLERY[lbIdx];
  lbImg.style.opacity=0;
  const im=new Image();im.onload=()=>{lbImg.src=im.src;lbImg.alt=L==='ar'?g[3]:g[2];lbImg.style.opacity=1};im.src=`img/${g[0]}.webp`;
  $('.cap span',lb).textContent=String(lbIdx+1).padStart(2,'0')+' / '+GALLERY.length;$('.cap b',lb).textContent=L==='ar'?g[3]:g[2];
}
async function openLb(i,fig){
  lbFrom=fig;setLb(i);lb.classList.add('open');document.body.style.overflow='hidden';
  const r=fig.getBoundingClientRect();
  await circleIn(lb,r.left+r.width/2,r.top+r.height/2,innerWidth,innerHeight,.7,GROW);
  $('.x',lb).focus();
}
async function closeLb(){
  const r=lbFrom?lbFrom.getBoundingClientRect():{left:innerWidth/2,top:innerHeight/2,width:0,height:0};
  const x=r.left+r.width/2,y=r.top+r.height/2,R=farCorner(innerWidth,innerHeight,x,y);
  await tween(.45,e=>{lb.style.clipPath=`circle(${(1-e)*R}px at ${x}px ${y}px)`},E.inOutCubic);
  lb.classList.remove('open');lb.style.clipPath='';document.body.style.overflow='';lbFrom&&lbFrom.focus();
}
if(lb){
  $('.x',lb).onclick=closeLb;$('.pv',lb).onclick=()=>setLb(lbIdx-(L==='ar'?-1:1));$('.nx',lb).onclick=()=>setLb(lbIdx+(L==='ar'?-1:1));
  let tx=null;lb.addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});
  lb.addEventListener('touchend',e=>{if(tx===null)return;const dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>50)setLb(lbIdx+(dx<0?1:-1));tx=null});
}
addEventListener('keydown',e=>{
  if(!lb||!lb.classList.contains('open')){if(e.key==='Escape'&&document.body.classList.contains('menu-open'))menuBtn.click();return}
  if(e.key==='Escape')closeLb();if(e.key==='ArrowLeft')setLb(lbIdx-1);if(e.key==='ArrowRight')setLb(lbIdx+1);
});
/* HOME: photo strip */
function buildHomeGal(){
  const box=$('#homeGal');if(!box)return;
  box.innerHTML=GALLERY.slice(0,5).map(([img,,en,ar])=>`<a class="gi rimg" href="workshop"><img src="img/${img}-s.webp" alt="${L==='ar'?ar:en}" loading="lazy"><figcaption>${L==='ar'?ar:en}</figcaption></a>`).join('');
  observe($$('.rimg',box));
}

/* ================= SPARE PARTS page: request -> WhatsApp ================= */
$('#ask')?.addEventListener('submit',e=>{
  e.preventDefault();
  const v=id=>$('#'+id).value.trim();
  const car=[v('fMake'),v('fModel')].filter(Boolean).join(' ');
  const lines=[t('wa_hello')];
  if(car)lines.push(`${t('wa_car')}: ${car}`);
  lines.push(`${t('wa_part')}: ${v('fPart')}`);
  if(v('fName'))lines.push(`${t('wa_name')}: ${v('fName')}`);
  window.open(waLink(lines.join('\n')),'_blank','noopener');
});

/* ================= hours + live open status (Qatar time) ================= */
const WEEK=d=>d===5?[[900,1290]]:[[480,780],[900,1350]];   // 0=Sun..6=Sat, minutes
function fmt(m){
  const h=Math.floor(m/60),mm=m%60,ap=h>=12?(L==='ar'?'م':'PM'):(L==='ar'?'ص':'AM'),h12=(h%12)||12;
  return `${h12}:${String(mm).padStart(2,'0')} ${ap}`;
}
function qatarNow(){
  const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Qatar',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date());
  const g=k=>p.find(x=>x.type===k).value;
  return{day:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),min:+g('hour')*60+ +g('minute')};
}
function buildHours(){
  const {day}=qatarNow();
  $$('.hrs').forEach(box=>box.innerHTML=`
   <div class="hr ${day!==5?'today':''}"><b>${t('satthu')}</b><span>${fmt(480)} – ${fmt(780)}<br>${fmt(900)} – ${fmt(1350)}</span></div>
   <div class="hr ${day===5?'today':''}"><b>${t('fri')}</b><span>${fmt(900)} – ${fmt(1290)}</span></div>`);
}
function updateStatus(){
  const {day,min}=qatarNow();let txt,open=false;
  const cur=WEEK(day).find(([a,b])=>min>=a&&min<b);
  if(cur){open=true;txt=`<b>${t('open')}</b> · ${t('closes')} ${fmt(cur[1])}`}
  else{
    const later=WEEK(day).find(([a])=>a>min);
    if(later)txt=`<b>${t('closed')}</b> · ${t('opens')} ${fmt(later[0])}`;
    else txt=`<b>${t('closed')}</b> · ${t('opens')} ${t('tomorrow')} ${fmt(WEEK((day+1)%7)[0][0])}`;
  }
  $$('.status').forEach(el=>{el.classList.toggle('closed',!open);$('span',el).innerHTML=txt});
}
setInterval(updateStatus,60000);

/* old one-page links (#prices etc.) now go to their own page */
if(PAGE==='home'&&/^#(services|offers|prices|workshop|parts|visit)$/.test(location.hash))location.replace(location.hash.slice(1));

/* ================= boot ================= */
addEventListener('resize',()=>{layoutTicker();relayout()});
$$('#yr').forEach(e=>e.textContent=new Date().getFullYear());
navLinks.forEach(a=>ro.observe(a));
applyLang();onScroll();restartHeroTimer();
observe($$('.rv,.rimg'));
/* show the page straight away: no waiting for fonts or photos */
requestAnimationFrame(()=>{
  $('#app').classList.add('ready');relayout();layoutTicker();
  $$('#hero .rv,.phero .rv').forEach((el,i)=>setTimeout(()=>el.classList.add('in'),60+i*90));
});
if(document.fonts)document.fonts.ready.then(()=>{relayout();layoutTicker()});
})();
