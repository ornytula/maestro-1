
(function(){
  const body=document.body;
  const qs=(s,p=document)=>p.querySelector(s); const qsa=(s,p=document)=>[...p.querySelectorAll(s)];
  const burgerToggle=qs('#burgerToggle'), drawer=qs('#drawer'), menuBackdrop=qs('#menuBackdrop'), drawerClose=qs('#drawerClose');
  const searchToggle=qs('#searchToggle'), searchPanel=qs('#searchPanel'), searchInput=qs('#globalSearchInput');
  const themeToggle=qs('#themeToggle');
  const cartToggle=qs('#cartToggle'), cartDrawer=qs('#cartDrawer'), cartClose=qs('#cartClose');
  function openMenu(){body.classList.add('menu-open'); drawer?.setAttribute('aria-hidden','false'); burgerToggle?.setAttribute('aria-expanded','true'); qsa('.disc-item').forEach(item=>{item.style.animation='none'; item.offsetHeight; item.style.animation='';});}
  function closeMenu(){body.classList.remove('menu-open'); drawer?.setAttribute('aria-hidden','true'); burgerToggle?.setAttribute('aria-expanded','false');}
  function openCart(){body.classList.add('cart-open'); cartDrawer?.setAttribute('aria-hidden','false'); renderCart();}
  function closeCart(){body.classList.remove('cart-open'); cartDrawer?.setAttribute('aria-hidden','true');}
  burgerToggle?.addEventListener('click',()=> body.classList.contains('menu-open')?closeMenu():openMenu());
  drawerClose?.addEventListener('click',closeMenu); menuBackdrop?.addEventListener('click',()=>{closeMenu();closeCart(); body.classList.remove('search-open')});
  searchToggle?.addEventListener('click',()=>{body.classList.toggle('search-open'); if(body.classList.contains('search-open')) setTimeout(()=>searchInput?.focus(),120);});
  cartToggle?.addEventListener('click',()=> body.classList.contains('cart-open')?closeCart():openCart()); cartClose?.addEventListener('click',closeCart);
  document.addEventListener('keydown',(e)=>{if(e.key==='Escape'){closeMenu();closeCart();body.classList.remove('search-open')}});
  themeToggle?.addEventListener('click',()=>{body.classList.toggle('light'); localStorage.setItem('maestro-theme', body.classList.contains('light')?'light':'dark');});
  if(localStorage.getItem('maestro-theme')==='light') body.classList.add('light');
  searchInput?.addEventListener('keydown',(e)=>{if(e.key==='Enter'){const q=searchInput.value.trim(); location.href='catalog.html'+(q?`?q=${encodeURIComponent(q)}`:'');}});

  const WA='https://wa.me/79990000000?text='; const TG='https://t.me/share/url?url=&text='; const ACCOUNT_LOGIN='/login'; const ACCOUNT_ORDER='/order'; const ACCOUNT_DASHBOARD='/account';
  const storageKey='maestro-cart';
  function getCart(){try{return JSON.parse(localStorage.getItem(storageKey)||'[]')}catch{return[]}}
  function setCart(items){localStorage.setItem(storageKey, JSON.stringify(items)); updateCartBadge();}
  function updateCartBadge(){const count=getCart().length; let badge=qs('.cart-badge'); if(!badge && cartToggle){ badge=document.createElement('span'); badge.className='cart-badge'; badge.style.cssText='display:inline-grid;place-items:center;min-width:22px;height:22px;padding:0 6px;border-radius:999px;background:linear-gradient(180deg,#ff8b91,#d30d16);color:#fff;font-size:11px;font-weight:900'; cartToggle.appendChild(badge);} if(badge) badge.textContent=count;}
  function addToCart(item){const cart=getCart(); if(!cart.find(x=>x.id===item.id)) cart.push(item); setCart(cart); openCart();}
  function removeFromCart(id){setCart(getCart().filter(x=>x.id!==id)); renderCart();}
  function buildMessage(){const items=getCart(); if(!items.length) return 'Здравствуйте! Хочу оформить заказ в Maestro Records.'; return 'Здравствуйте! Хочу оформить заказ в Maestro Records:%0A%0A'+items.map((it,i)=>`${i+1}. ${it.artist} — ${it.title} (${it.year||''})`).join('%0A')+'%0A%0AСвяжитесь со мной, пожалуйста.';}
  function renderCart(){const wrap=qs('#cartItems'); if(!wrap) return; const items=getCart(); wrap.innerHTML=items.length?items.map(it=>`<div class="cart-item"><div><b>${it.artist||''} — ${it.title}</b><small>${it.year||''} ${it.label?`• ${it.label}`:''}</small></div><button class="cart-remove" data-remove="${it.id}">убрать</button></div>`).join(''):'<div class="cart-note">Корзина пока пуста. Добавьте релизы из каталога или карточки релиза.</div>';
    qsa('[data-remove]',wrap).forEach(btn=>btn.addEventListener('click',()=>removeFromCart(btn.dataset.remove)));
    const msg=buildMessage(); const wa=qs('#cartWhatsapp'), tg=qs('#cartTelegram'); if(wa) wa.href=WA+msg; if(tg) tg.href=TG+msg; const authBox=qs('#cartAccountAction'); if(authBox){ authBox.innerHTML=`<a class="action-pill action-pill--account" href="${ACCOUNT_LOGIN}">Войти для заказа</a><a class="action-pill action-pill--account action-pill--soft" href="${ACCOUNT_ORDER}">Оформить через кабинет</a><div class="cart-auth-note">Заказы доступны только авторизованным покупателям. После входа откроется личный кабинет и защищённая форма заказа.</div>`; } }
  updateCartBadge(); renderCart();
  window.MaestroCart={add:addToCart,get:getCart};

  function initAnimations(){ if(!window.gsap||!window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    qsa('.reveal-up').forEach(el=>gsap.fromTo(el,{y:36,opacity:0},{y:0,opacity:1,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 82%'}}));
    qsa('.reveal-fade').forEach(el=>gsap.fromTo(el,{opacity:0},{opacity:1,duration:1.2,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%'}}));
    qsa('.parallax').forEach(el=>gsap.to(el,{y:()=>-el.dataset.speed||-80,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}}));
    const heroTitle=qs('.hero-title'); if(heroTitle){ const lines=qsa('.hero-title .line'); gsap.from(lines,{yPercent:110,opacity:0,stagger:.09,duration:1.2,ease:'power4.out'}); }
    qsa('.section-media img, .slide-media img, .hero-media img').forEach(img=>gsap.to(img,{scale:1.12,ease:'none',scrollTrigger:{trigger:img.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));
    qsa('.catalog-card').forEach(card=>gsap.fromTo(card,{y:40,opacity:0},{y:0,opacity:1,duration:.9,ease:'power3.out',scrollTrigger:{trigger:card,start:'top 88%'}}));
  }

  function initHomeSlider(){ const slides=qsa('.slide'); if(!slides.length) return; const dots=qsa('.dot'); let current=0, timer; function show(i){current=i; slides.forEach((s,idx)=>s.classList.toggle('active',idx===i)); dots.forEach((d,idx)=>d.classList.toggle('active',idx===i));} function next(){show((current+1)%slides.length)} function start(){clearInterval(timer); timer=setInterval(next,4800)} dots.forEach((d,idx)=>d.addEventListener('click',()=>{show(idx);start()})); show(0); start(); }

  async function loadCatalog(){
    try { const res=await fetch('assets/data/catalog.json'); const data=await res.json(); return flattenCatalog(data); } catch(e){ return []; }
  }
  function flattenCatalog(data){
    const out=[]; if(!data) return out; const items=data.artists||[];
    items.forEach(entry=>{ if(entry.releases){ entry.releases.forEach(r=>out.push(normalizeRelease(r))); } else out.push(normalizeRelease(entry));});
    return out.filter(Boolean);
  }
  function normalizeRelease(r){ if(!r||!r.id||!r.title) return null; return {id:r.id,title:r.title,artist:r.artist||r.name||'Unknown Artist',format:r.format||'LP',year:r.year||r.year_raw||'',label:r.label||'',country:r.pressing_country||'',description:r.description||'',genres:r.genres||[],type:r.type||'',notes:r.notes||'',catno:r.catno||'',images:r.images||[]}; }

  async function initCatalog(){ if(body.dataset.page!=='catalog') return; const grid=qs('#catalogGrid'); if(!grid) return; const all=await loadCatalog(); const search=qs('#catalogSearch'); const sort=qs('#catalogSort'); const filterWrap=qs('#catalogFilters'); let activeGenre='all';
    const genres=['all',...new Set(all.flatMap(x=>x.genres||[]))].slice(0,9);
    filterWrap.innerHTML=genres.map(g=>`<button class="filter-btn ${g==='all'?'active':''}" data-genre="${g}">${g==='all'?'Все':g}</button>`).join('');
    qsa('.filter-btn',filterWrap).forEach(btn=>btn.addEventListener('click',()=>{activeGenre=btn.dataset.genre; qsa('.filter-btn',filterWrap).forEach(b=>b.classList.toggle('active',b===btn)); render();}));
    const query=new URLSearchParams(location.search).get('q')||''; if(search){ search.value=query; search.addEventListener('input',render);} if(sort) sort.addEventListener('change',render);
    function render(){ let items=[...all]; const q=(search?.value||'').trim().toLowerCase(); if(q) items=items.filter(it=>[it.artist,it.title,it.label,it.country,(it.genres||[]).join(' ')].join(' ').toLowerCase().includes(q)); if(activeGenre!=='all') items=items.filter(it=>(it.genres||[]).includes(activeGenre)); if(sort?.value==='year-desc') items.sort((a,b)=>(b.year||0)-(a.year||0)); else if(sort?.value==='artist') items.sort((a,b)=>(a.artist||'').localeCompare(b.artist||'')); else items.sort((a,b)=>(a.title||'').localeCompare(b.title||'')); grid.innerHTML=items.slice(0,60).map((it,idx)=>cardHTML(it,idx)).join(''); qsa('[data-add]',grid).forEach(btn=>btn.addEventListener('click',()=>addToCart(JSON.parse(btn.dataset.add)))); }
    render();
  }
  function cardHTML(it,idx){ const gradients=['gradient-red','gradient-silver','gradient-bordeaux']; const cls=gradients[idx%gradients.length]; return `<article class="catalog-card reveal-up"><div class="cover ${cls}"></div><div class="info"><div class="meta">${it.year||'—'} • ${it.format}</div><h3><span class="silver">${escapeHtml(it.artist)}</span><br><span class="red-gloss">${escapeHtml(it.title)}</span></h3><p>${escapeHtml((it.description||'Коллекционный релиз из каталога Maestro Records.').slice(0,130))}…</p><div class="pill-row">${(it.genres||[]).slice(0,2).map(g=>`<span class="pill">${escapeHtml(g)}</span>`).join('')}</div><div class="hero-actions"><a class="btn btn-silver" href="release.html?id=${encodeURIComponent(it.id)}">Подробнее</a><button class="btn btn-primary" data-add='${JSON.stringify(it).replace(/'/g,"&#39;")}' type="button">В корзину</button></div></div></article>`; }
  function escapeHtml(s){ return String(s||'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }

  async function initRelease(){ if(body.dataset.page!=='release') return; const id=new URLSearchParams(location.search).get('id'); const title=qs('#releaseTitle'); if(!id){ title.textContent='Релиз не найден'; return;} const items=await loadCatalog(); const item=items.find(x=>x.id===id); if(!item){ title.textContent='Релиз не найден'; return;} title.innerHTML=`<span class="silver">${escapeHtml(item.artist)}</span><br><span class="red-gloss">${escapeHtml(item.title)}</span>`; qs('#releaseMeta').textContent=`${item.year||'—'} • ${item.format}${item.label?` • ${item.label}`:''}`; qs('#releaseDesc').textContent=item.description||'Описание релиза будет добавлено позднее.'; qs('#releaseTrack').innerHTML=`<p>${escapeHtml(item.notes||'Треклист, служебные заметки и состояние конверта уточняются у менеджера.')}</p>`; qs('#releaseOrder').innerHTML=`<p>Заказ передаётся менеджеру без онлайн-оплаты. Резерв, доставка и состояние уточняются индивидуально.</p><div class="hero-actions"><button class="btn btn-primary" id="releaseAdd">Добавить в корзину</button><a class="btn btn-silver" href="contacts.html">Связаться</a></div>`; qs('#releaseAdd')?.addEventListener('click',()=>addToCart(item)); qsa('.acc-head').forEach(h=>h.addEventListener('click',()=>h.parentElement.classList.toggle('open'))); qsa('.acc-item')[0]?.classList.add('open'); }

  initHomeSlider(); initCatalog(); initRelease(); initAnimations();
})();
