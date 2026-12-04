/* Ferro 54.0 · logica del prototipo: routing, pagine, carrello, configuratore, area cliente.
   Le pagine sono funzioni che restituiscono HTML. Le rotte sono hash semplici (#shop, #p-pista…). */
{
  const F = window.F54, C = F.config, D = F.data, CP = F.copy;

  // ---------- utilità ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage non disponibile */ } }
  };
  let lang = store.get('f54-lang', 'it');
  if (lang !== 'it' && lang !== 'en') lang = 'it';
  let cart = store.get('f54-cart', []);
  if (!Array.isArray(cart)) cart = [];
  let delivery = store.get('f54-delivery', 'ship') === 'hand' ? 'hand' : 'ship';
  let lastOrder = null;

  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const L = o => o == null ? '' : typeof o === 'string' ? o : (o[lang] ?? o.it ?? '');
  const t = p => { let o = CP; for (const k of p.split('.')) o = o == null ? o : o[k]; return L(o); };
  const tbc = (on = true) => on ? `<span class="tbc" title="${esc(t('ui.tbcTitle'))}">TBC</span>` : '';
  const eur = n => n == null ? t('ui.tbcPrice') : new Intl.NumberFormat(lang === 'it' ? 'it-IT' : 'en-IE', { style: 'currency', currency: 'EUR', minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }).format(n);
  const byId = (arr, id) => arr.find(x => x.id === id);
  const tierOf = d => byId(D.tiers, d.tier);
  const shellHex = id => (byId(D.shells, id) || D.shells[0]).hex;
  const inkName = hex => L((D.inks.find(k => k.hex === hex) || {}).name);
  const validEmail = s => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(s || '').trim());
  const toggle = (arr, v) => { const i = arr.indexOf(v); if (i < 0) arr.push(v); else arr.splice(i, 1); };
  const pad2 = n => String(n).padStart(2, '0');
  const stamp = (d = new Date()) => `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  const dayAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}`; };
  const cityText = () => C.contact.handDeliveryCity ? esc(C.contact.handDeliveryCity) : `${t('contact.unset')}`;

  const ICON = {
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11h10.8L21 7H6.2"/><circle cx="9.5" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/></svg>',
    burger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'
  };

  // ---------- pezzi riutilizzabili ----------
  const H = o => F.helmet(o);
  // Foto in assets/img, generate con Higgsfield come segnaposto. Per 'altro' si usano le foto bici.
  const photoType = ty => (ty === 'moto' || ty === 'bici') ? ty : ty === 'altro' ? 'bici' : 'sci';
  const pic = (file, alt, cls = '', eager = false) => `<img class="ph${cls ? ' ' + cls : ''}" src="assets/img/${file}.jpg" alt="${esc(alt)}"${eager ? '' : ' loading="lazy"'} decoding="async">`;
  const designPhoto = (d, ty = 'sci', cls = '', eager = false) => pic(`d-${d.id}-${photoType(ty)}`, `${L(d.name)}, ${L(byId(D.types, ty).name)}`, cls, eager);
  const el = (n, s, nm = '', cls = '') => `<div class="el ${cls}"><span class="n">${esc(n)}</span><span class="s">${esc(s)}</span>${nm ? `<span class="nm">${nm}</span>` : ''}</div>`;
  const chip = (act, v, label, on) => `<button type="button" class="chip ${on ? 'on' : ''}" data-act="${act}" data-v="${esc(v)}" aria-pressed="${on}">${label}</button>`;
  const opt = (act, v, title, sub, on) => `<button type="button" class="opt ${on ? 'on' : ''}" data-act="${act}" data-v="${esc(v)}" aria-pressed="${on}"><b>${title}</b>${sub ? `<span>${sub}</span>` : ''}</button>`;
  const sw = (act, v, hex, label, on) => `<button type="button" class="sw ${on ? 'on' : ''}" data-act="${act}" data-v="${esc(v)}" style="background:${hex}" aria-label="${esc(label)}" title="${esc(label)}" aria-pressed="${on}"></button>`;
  const stepH = (n, title) => `<div class="step-h"><span class="no">${n}</span><h2 style="font-size:24px">${title}</h2></div>`;
  const qa = x => `<details><summary>${L(x.q)}</summary><p>${L(x.a)}</p></details>`;
  const field = (id, label, attrs, req) => `<div class="field"><label for="${id}">${label}${req ? ' <span class="req">*</span>' : ''}</label><input id="${id}" ${attrs}></div>`;
  const minNew = Math.min(...D.tiers.map(x => x.newHelmet));
  const minOwn = Math.min(...D.tiers.map(x => x.ownHelmet));

  // prezzi
  function unitPrice(o) {
    const d = byId(D.designs, o.design); if (!d) return 0;
    const tr = tierOf(d);
    return o.helmet === 'own' ? tr.ownHelmet : tr.newHelmet;
  }
  function priceTbc(o) {
    const d = byId(D.designs, o.design); if (!d) return false;
    const tr = tierOf(d);
    return !!(o.helmet === 'own' ? tr.tbcOwn : tr.tbcNew);
  }

  // ---------- carrello ----------
  const cartCount = () => cart.reduce((s, i) => s + (+i.qty || 0), 0);
  function saveCart() { store.set('f54-cart', cart); const c = $('#count'); if (c) c.textContent = cartCount(); }
  function totals() {
    const sub = cart.reduce((s, i) => s + i.unit * i.qty, 0);
    const ship = cart.length && delivery === 'ship' ? C.shipping.italy : 0;
    return { sub, ship, total: Math.round((sub + ship) * 100) / 100, tbc: cart.some(i => i.tbc) || (ship > 0 && C.shipping.tbc) };
  }
  function mkItem(o) {
    const base = { design: o.design, helmet: o.helmet };
    return {
      key: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      design: o.design, helmet: o.helmet, type: o.type,
      size: o.helmet === 'new' ? D.sizes[o.size] : null, shell: o.helmet === 'new' ? o.shell : null,
      c1: o.c1, c2: o.c2, finish: o.finish, notes: String(o.notes || '').trim(), inspo: (o.inspo || []).slice(), handIn: o.helmet === 'own' ? o.handIn : null,
      unit: unitPrice(base), tbc: priceTbc(base), qty: o.qty || 1
    };
  }
  function addToCart(item) { cart.push(item); saveCart(); toast(`${t('ui.added')} (${cartCount()})`); }
  function toast(msg) { const n = $('#toast'); n.textContent = msg; n.classList.add('show'); clearTimeout(toast.h); toast.h = setTimeout(() => n.classList.remove('show'), 2400); }
  const sumLines = tot => `
    <div class="line"><span>${t('ui.subtotal')}</span><span class="nowrap">${eur(tot.sub)}</span></div>
    <div class="line"><span>${t('ui.shipping')}</span><span class="nowrap">${tot.ship ? eur(tot.ship) : t('ui.free')}</span></div>
    <div class="line tot"><span>${t('ui.total')}</span><span class="nowrap">${eur(tot.total)}${tbc(tot.tbc)}</span></div>`;

  // ---------- intestazione e piè di pagina ----------
  const NAV = [['shop', 'shop'], ['su-misura', 'custom'], ['come-funziona', 'how'], ['lavori', 'works'], ['faq', 'faq'], ['chi-siamo', 'about'], ['contatti', 'contact']];
  function header() {
    return `<div class="proto"><span>${t('ui.proto')}</span><a href="#mappa">${t('ui.protoMap')} →</a></div>
    <header class="nav"><div class="nav-in">
      <a class="brand" href="#home"><img src="${esc(C.brand.logo)}" alt="" width="40" height="40">${esc(C.brand.name)}</a>
      <nav class="links" id="links" aria-label="Menu">${NAV.map(([r, k]) => `<a href="#${r}" data-r="${r}">${t('nav.' + k)}</a>`).join('')}<a class="only-m" href="#crea" data-r="crea">${t('ui.create')} →</a></nav>
      <div class="tools">
        <div class="lang" role="group" aria-label="Lingua / Language">${['it', 'en'].map(l => `<button type="button" data-lang="${l}" class="${lang === l ? 'on' : ''}" aria-pressed="${lang === l}">${l.toUpperCase()}</button>`).join('')}</div>
        <a class="icon-btn" href="#carrello" aria-label="${t('ui.cart')}">${ICON.cart}<span class="count" id="count">${cartCount()}</span></a>
        <a class="btn primary nav-cta" href="#crea">${t('ui.create')}</a>
        <button type="button" class="icon-btn burger" data-act="menu" aria-expanded="false" aria-controls="links" aria-label="${t('ui.menu')}">${ICON.burger}</button>
      </div></div></header>`;
  }
  function footer() {
    return `<div class="foot"><div class="foot-in">
      <div style="display:grid;gap:14px;align-content:start"><a class="brand" href="#home"><img src="${esc(C.brand.logo)}" alt="" width="48" height="48" style="width:48px;height:48px">${esc(C.brand.name)}</a>
        ${C.brand.logoTbc ? `<span class="small">Logo${tbc()}</span>` : ''}<p class="small">${t('footer.text')}</p></div>
      <div><h4>${t('footer.shop')}</h4><ul><li><a href="#shop">${t('nav.shop')}</a></li><li><a href="#su-misura">${t('nav.custom')}</a></li><li><a href="#crea">${t('ui.create')}</a></li><li><a href="#carrello">${t('ui.cart')}</a></li></ul></div>
      <div><h4>${t('footer.info')}</h4><ul><li><a href="#come-funziona">${t('nav.how')}</a></li><li><a href="#lavori">${t('nav.works')}</a></li><li><a href="#faq">FAQ</a></li><li><a href="#chi-siamo">${t('nav.about')}</a></li><li><a href="#contatti">${t('nav.contact')}</a></li></ul></div>
      <div><h4>${t('footer.legal')}</h4><ul><li><a href="#legale">${t('legal.title')}</a></li><li><a href="#progetto">${t('project.title')}</a></li><li><a href="#mappa">${t('ui.protoMap')}</a></li></ul></div>
    </div><div class="bottom"><span>© 2026 ${esc(C.brand.name)} · ${t('footer.vat')}</span><span>${t('footer.pay')}</span></div></div>`;
  }

  // ---------- home ----------
  const hero = { type: 'sci' };
  const HERO = { sci: 'podio', moto: 'saetta', bici: 'pista' };   // grafica mostrata per ogni tipo
  const WAYS = ['way-new', 'way-own', 'way-custom'];
  const heroDesign = () => byId(D.designs, HERO[hero.type]);
  const heroPhoto = () => pic('hero-' + hero.type, `${L(heroDesign().name)}, ${L(byId(D.types, hero.type).name)}`, 'hero-img', true);
  const stickerBolt = '<svg viewBox="0 0 80 100" aria-hidden="true"><path d="M30 6H66L50 40H70L22 96L34 52H14Z" fill="#E0561C" stroke="#FBF8F2" stroke-width="6" stroke-linejoin="round" paint-order="stroke"/></svg>';
  const stickerNum = '<svg viewBox="0 0 110 80" aria-hidden="true"><rect x="4" y="4" width="102" height="72" rx="14" fill="#FBF8F2" stroke="#151311" stroke-width="4"/><text x="55" y="58" text-anchor="middle" font-family="Archivo, Arial Black, sans-serif" font-size="50" font-weight="900" fill="#151311">54</text></svg>';
  const typeShort = id => L(byId(D.types, id).name).split(' ')[0];

  function wayPrice(kind) {
    if (kind === 'own') return `${t('ui.from')} <span class="nowrap">${eur(minOwn)}</span>${tbc()} <small>${t('ui.ownHelmet')}</small>`;
    if (kind === 'quote') return `${t('ui.from')} <span class="nowrap">${eur(minNew)}</span> <small>${t('ui.quote')}</small>`;
    return `${t('ui.from')} <span class="nowrap">${eur(minNew)}</span> <small>${t('ui.newHelmet')}</small>`;
  }
  function prodCard(d, type = 'sci') {
    const tr = tierOf(d);
    const tag = d.tag === 'new' ? `<span class="tag hot">${t('ui.newTag')}</span>` : d.tag === 'best' ? `<span class="tag">${t('ui.bestTag')}</span>` : '';
    return `<a class="prod" href="#p-${d.id}"><div class="pic">${tag}${designPhoto(d, type)}</div>
      <div class="meta">${el(d.n, d.sym, '', 'mini')}<div><h3>${L(d.name)}</h3><div class="sub">${L(byId(D.styles, d.style).name)} · ${L(tr.name)}</div></div></div>
      <div class="price">${t('ui.from')} <span class="nowrap">${eur(tr.newHelmet)}</span>${tbc(tr.tbcNew)}</div></a>`;
  }
  // Prima/dopo: lo stesso casco senza grafica e con la grafica Fiamma.
  function baBlock() {
    return `<div class="ba" style="--x:50%"><div class="lay">${pic('ba-prima', t('home.before'))}</div>
      <div class="lay top">${pic('d-fiamma-sci', `${t('home.after')}: ${L(byId(D.designs, 'fiamma').name)}`)}</div><div class="bar"></div>
      <span class="lbl l1">${t('home.before')}</span><span class="lbl l2">${t('home.after')}</span></div>
      <input class="range" type="range" min="0" max="100" value="50" data-act="ba" aria-label="${t('home.before')} / ${t('home.after')}">`;
  }

  function home() {
    return `
    <section class="band dark hero"><div class="hero-in">
      <div class="hero-copy">
        <h1>${t('home.title')}</h1>
        <p class="lead">${t('home.text')}</p>
        <div class="row"><a class="btn primary" href="#crea">${t('home.cta1')}</a><a class="btn ghost" href="#shop">${t('home.cta2')}</a></div>
        <ul class="facts">${CP.home.facts.map(f => `<li>${L(f)}</li>`).join('')}</ul>
      </div>
      <div class="stage">
        <div class="stk s1"><img src="${esc(C.brand.logo)}" alt=""></div>
        <div class="stk s2">${stickerBolt}</div>
        <div class="stk s3">${stickerNum}</div>
        <div id="hero-h">${heroPhoto()}</div>
        <div class="stage-ui"><span>${t('home.tryLabel')}</span>
          <div class="seg">${['sci', 'moto', 'bici'].map(ty => `<button type="button" data-act="hero-t" data-v="${ty}" class="${hero.type === ty ? 'on' : ''}" aria-pressed="${hero.type === ty}">${typeShort(ty)}</button>`).join('')}</div>
          <a class="link" id="hero-link" href="#p-${heroDesign().id}">${L(heroDesign().name)} →</a>
        </div>
      </div>
    </div></section>

    <section class="band cream"><div class="wrap">
      <div class="head"><h2>${t('home.waysTitle')}</h2></div>
      <div class="grid g3">${CP.home.ways.map((w, i) => `<article class="card way">${pic(WAYS[i], L(w.name), 'way-ph')}${el(i + 1, w.sym)}<div class="body"><h3>${L(w.name)}</h3><p class="small">${L(w.text)}</p><div class="price">${wayPrice(w.price)}</div><a class="link" href="#${w.href}">${L(w.cta)} →</a></div></article>`).join('')}</div>
    </div></section>

    <section class="band paper"><div class="wrap">
      <div class="row between" style="margin-bottom:28px;align-items:end"><div class="head" style="margin:0"><h2>${t('home.catTitle')}</h2><p class="lead">${t('home.catText')}</p></div><a class="btn ghost" href="#shop">${t('home.seeAll')}</a></div>
      <div class="grid g4">${['pista', 'podio', 'rifugio', 'fiamma'].map(id => prodCard(byId(D.designs, id))).join('')}</div>
    </div></section>

    <section class="band dark"><div class="wrap">
      <div class="head"><h2>${t('home.howTitle')}</h2></div>
      <ol class="route" style="--k:4">${CP.home.howSteps.map(s => `<li><b>${L(s.name)}</b><span class="small">${L(s.text)}</span></li>`).join('')}</ol>
    </div></section>

    <section class="band orange"><div class="split">
      <div class="head" style="margin:0"><h2>${t('home.customTitle')}</h2><p style="font-size:18px">${t('home.customText')}</p>
        <div class="row"><a class="btn" href="#crea" data-act="go-custom">${t('home.customCta')}</a><a class="link" href="#su-misura">${t('nav.custom')} →</a></div></div>
      <div class="big3">${CP.home.stats.map(s => el(s.n, s.s, L(s.nm))).join('')}</div>
    </div></section>

    <section class="band cream"><div class="split">
      <div>${baBlock()}</div>
      <div class="head" style="margin:0"><h2>${t('home.baTitle')}</h2><p class="lead">${t('home.baText')}</p>
        <h3 style="margin-top:14px">${t('home.matTitle')}</h3>
        <ul class="notes">${CP.home.mats.map(m => `<li><span><b>${L(m.name)}.</b> ${L(m.text)}</span></li>`).join('')}<li><span>${t('home.safety')}</span></li></ul></div>
    </div></section>

    <section class="band paper"><div class="split" style="align-items:start">
      <div class="head"><h2>${t('home.faqTitle')}</h2><a class="link" href="#faq">${t('home.faqMore')} →</a></div>
      <div class="acc">${D.faq.flatMap(c => c.items).slice(0, 5).map(qa).join('')}</div>
    </div></section>

    <section class="band dark"><div class="split">
      <div class="head" style="margin:0"><h2>${t('home.newsTitle')}</h2><p class="lead">${t('home.newsText')}</p></div>
      <form class="news" data-form="news" novalidate><label class="sr" for="news-email">Email</label><input id="news-email" type="email" autocomplete="email" placeholder="${esc(t('home.newsPh'))}"><button class="btn primary">${t('home.newsCta')}</button><p class="small" id="news-msg" role="status" style="flex-basis:100%"></p></form>
    </div></section>`;
  }

  // ---------- shop ----------
  const shopF = { type: 'sci', style: 'all' };
  function shop() {
    const list = D.designs.filter(d => shopF.style === 'all' || d.style === shopF.style);
    return `<section class="band cream"><div class="wrap">
      <div class="head"><h1>${t('shop.title')}</h1><p class="lead">${t('shop.text')}</p></div>
      <div class="grid" style="gap:14px">
        <div class="row"><span class="lbl-t" style="min-width:120px">${t('shop.type')}</span><div class="chips">${D.types.map(ty => chip('shop-t', ty.id, L(ty.name), shopF.type === ty.id)).join('')}</div></div>
        <div class="row"><span class="lbl-t" style="min-width:120px">${t('shop.style')}</span><div class="chips">${chip('shop-s', 'all', t('shop.all'), shopF.style === 'all')}${D.styles.map(s => chip('shop-s', s.id, L(s.name), shopF.style === s.id)).join('')}</div></div>
      </div></div></section>
    <section class="band paper"><div class="wrap">
      ${list.length ? `<div class="grid g4">${list.map(d => prodCard(d, shopF.type)).join('')}</div>` : `<p class="lead">${t('shop.none')}</p>`}
      <div class="card row between" style="margin-top:28px;display:flex"><div style="display:grid;gap:4px"><h3>${t('shop.customTitle')}</h3><p class="small">${t('shop.customText')}</p></div><a class="btn primary" href="#crea" data-act="go-custom">${t('shop.customCta')}</a></div>
    </div></section>
    <section class="band cream"><div class="wrap">
      <div class="head"><h2>${t('shop.modelsTitle')}</h2><p class="lead">${t('shop.modelsText')}</p></div>
      <div class="grid g4">${D.models.map(m => `<div class="card"><div style="background:var(--cream);border-radius:10px">${pic('casco-' + m.type, L(m.name))}</div><h3>${L(m.name)}${tbc()}</h3><p class="small">${t('shop.cert')}: ${m.cert}<br>${t('product.size')}: ${D.sizes.join(', ')}</p></div>`).join('')}</div>
    </div></section>`;
  }

  // ---------- scheda prodotto ----------
  let prod = { id: null };
  // La foto mostra la grafica nei colori standard; sotto, il riepilogo delle scelte del cliente.
  const cdot = (hex, name) => `<span class="cdot" style="background:${hex}" title="${esc(name)}"><span class="sr">${esc(name)}</span></span>`;
  function choices(o, d) {
    const notes = !!String(o.notes || '').trim(), files = (o.inspo || []).length;
    const changed = (o.helmet === 'new' && o.shell !== d.shell) || o.c1 !== d.c1 || o.c2 !== d.c2 || notes || files > 0;
    return `${o.helmet === 'new' ? cdot(shellHex(o.shell), L(byId(D.shells, o.shell).name)) : ''}${cdot(o.c1, inkName(o.c1))}${cdot(o.c2, inkName(o.c2))}`
      + `${notes ? `<b>${t('product.briefTag')}</b>` : ''}${files ? `<b>${files} ${t('crea.files')}</b>` : ''}<span class="small">${changed ? t('product.mine') : t('product.std')}</span>`;
  }
  const prodBase = () => ({ design: prod.id, helmet: prod.helmet });
  const prodFiles = { inspo: [] };   // File veri scelti dal cliente (in carrello restano solo i nomi)
  // Brief sulla grafica del catalogo: cosa vuole personalizzare il cliente, più file da cui prendere spunto.
  const briefFields = (scope, o) => `<div class="sec"><span class="lbl-t">${t('product.brief')} <span class="small">${t('ui.optional')}</span></span>
      <p class="small" style="margin:0">${t('product.briefHelp')}</p>
      <div class="field"><label class="sr" for="${scope}-notes">${t('product.brief')}</label><textarea id="${scope}-notes" data-in="${scope}-notes" rows="5" placeholder="${esc(t('product.briefPh'))}">${esc(o.notes)}</textarea></div>
      ${fileField('inspo', t('product.inspo'), t('product.inspoNote'), 'image/*,.pdf,.svg,.ai,.eps', scope)}</div>`;
  const prodTotal = () => unitPrice(prodBase()) * prod.qty;
  function refreshProd() {
    const d = byId(D.designs, prod.id); if (!d) return;
    const pc = $('#pc'); if (pc) pc.innerHTML = choices(prod, d);
    const pt = $('#ptotal'); if (pt) pt.innerHTML = eur(prodTotal()) + tbc(priceTbc(prodBase()));
    const vp = $('#vprice'); if (vp) vp.textContent = eur(prodTotal());
    const q = $('#pqty'); if (q) q.textContent = prod.qty;
  }
  function product(id) {
    const d = byId(D.designs, id);
    if (!d) return `<section class="band paper"><div class="wrap" style="display:grid;gap:16px"><p class="lead">${t('product.notFound')}</p><a class="btn" href="#shop">Shop</a></div></section>`;
    if (prod.id !== id) { prod = { id, helmet: 'new', type: shopF.type, size: 1, shell: d.shell, c1: d.c1, c2: d.c2, finish: 'opaca', notes: '', inspo: [], delivery: 'ship', qty: 1 }; prodFiles.inspo = []; }
    const tr = tierOf(d);
    const swatchRow = (act, label, cur) => `<div class="sec"><span class="lbl-t">${label}: ${esc(inkName(cur))}</span><div class="swatches">${D.inks.map(k => sw(act, k.hex, k.hex, L(k.name), cur === k.hex)).join('')}</div></div>`;
    return `<section class="band paper"><div class="pdp">
      <div class="viewer"><div id="pv">${designPhoto(d, prod.type, '', true)}</div><div class="vprice" id="vprice">${eur(prodTotal())}</div><div class="choices" id="pc">${choices(prod, d)}</div><p class="small" style="text-align:center">${t('product.preview')}</p></div>
      <div class="panel">
        <div class="sec"><div class="row" style="flex-wrap:nowrap">${el(d.n, d.sym, '', 'mini')}<div><h1 style="font-size:clamp(34px,4vw,52px)">${L(d.name)}</h1><div class="small">${L(byId(D.styles, d.style).name)} · ${L(tr.name)}</div></div></div><p>${L(d.desc)}</p></div>
        <div class="sec"><span class="lbl-t">${t('product.helmet')}</span><div class="opts">
          ${opt('prod-h', 'new', t('product.newH'), `${eur(tr.newHelmet)}${tbc(tr.tbcNew)} · ${t('product.newHText')}`, prod.helmet === 'new')}
          ${opt('prod-h', 'own', t('product.ownH'), `${eur(tr.ownHelmet)}${tbc(tr.tbcOwn)} · ${t('product.ownHText')}`, prod.helmet === 'own')}</div></div>
        <div class="sec"><span class="lbl-t">${t('product.type')}</span><div class="chips">${D.types.map(ty => chip('prod-t', ty.id, L(ty.name), prod.type === ty.id)).join('')}</div></div>
        ${prod.helmet === 'new' ? `
          <div class="sec"><span class="lbl-t">${t('product.size')}${tbc()}</span><div class="chips">${D.sizes.map((s, i) => chip('prod-size', i, s, prod.size === i)).join('')}</div></div>
          <div class="sec"><span class="lbl-t">${t('product.shell')}: ${L(byId(D.shells, prod.shell).name)}${tbc()}</span><div class="swatches">${D.shells.map(s => sw('prod-shell', s.id, s.hex, L(s.name), prod.shell === s.id)).join('')}</div></div>`
        : `<div class="sec"><span class="lbl-t">${t('product.delivery')}</span><div class="opts">${opt('prod-del', 'ship', t('product.ship'), `${eur(C.shipping.ownHelmetReturn)}${tbc(C.shipping.tbc)}`, prod.delivery === 'ship')}${opt('prod-del', 'hand', t('product.hand'), `${t('ui.free')} · ${cityText()}`, prod.delivery === 'hand')}</div></div>`}
        ${swatchRow('prod-c1', t('product.c1'), prod.c1)}
        ${swatchRow('prod-c2', t('product.c2'), prod.c2)}
        <div class="sec"><span class="lbl-t">${t('product.finish')}</span><div class="chips">${D.finishes.map(f => chip('prod-fin', f.id, L(f.name), prod.finish === f.id)).join('')}</div></div>
        ${briefFields('prod', prod)}
        <div class="pricebox"><div><div class="small">${t('product.total')}</div><div class="price" id="ptotal">${eur(prodTotal())}${tbc(priceTbc(prodBase()))}</div></div>
          <div class="row"><div class="qty"><button type="button" data-act="prod-qty" data-v="-1" aria-label="−1">−</button><span id="pqty">${prod.qty}</span><button type="button" data-act="prod-qty" data-v="1" aria-label="+1">+</button></div><button type="button" class="btn primary" data-act="prod-add">${t('ui.addCart')}</button></div></div>
        <ul class="notes">${CP.product.notes.map(n => `<li>${L(n)}</li>`).join('')}</ul>
      </div></div></section>
    <section class="band cream"><div class="wrap"><div class="head"><h2>${t('product.related')}</h2></div>
      <div class="grid g4">${D.designs.filter(x => x.id !== id).slice(0, 4).map(x => prodCard(x, prod.type)).join('')}</div></div></section>`;
  }

  // ---------- su misura ----------
  const cm = { helmet: 'new' };
  function custom() {
    return `<section class="band dark"><div class="split" style="align-items:start">
      <div class="head" style="margin:0;position:sticky;top:96px">
        <h1>${t('custom.title')}</h1><p class="lead">${t('custom.text')}</p>
        <div class="row"><a class="btn primary" href="#crea" data-act="go-custom">${t('custom.cta')}</a><a class="btn ghost" href="#progetto">${t('custom.demo')}</a></div>
        <h3 style="margin-top:22px">${t('custom.rulesTitle')}</h3>
        <ul class="notes">${CP.custom.rules.map(r => `<li>${L(r)}</li>`).join('')}</ul>
      </div>
      <div>${pic('way-custom', t('custom.processTitle'), 'r')}<h2 style="font-size:28px;margin:26px 0 22px">${t('custom.processTitle')}</h2>
        <ol class="route v">${D.process.map(p => `<li><b>${L(p.name)}</b><span class="when">${L(p.days)}${tbc(p.tbc)}</span><span class="small">${L(p.text)}</span></li>`).join('')}</ol></div>
    </div></section>
    <section class="band cream"><div class="wrap">
      <div class="row between" style="align-items:end;margin-bottom:28px"><div class="head" style="margin:0"><h2>${t('custom.tiersTitle')}</h2><p class="lead">${t('custom.tiersText')}</p></div>
        <div class="seg">${['new', 'own'].map(v => `<button type="button" data-act="cm-h" data-v="${v}" class="${cm.helmet === v ? 'on' : ''}" aria-pressed="${cm.helmet === v}">${t(v === 'new' ? 'custom.toggleNew' : 'custom.toggleOwn')}</button>`).join('')}</div></div>
      <div class="grid g3">${D.tiers.map(tr => { const p = cm.helmet === 'new' ? tr.newHelmet : tr.ownHelmet; const tb = cm.helmet === 'new' ? tr.tbcNew : tr.tbcOwn;
        return `<article class="card way" style="grid-template-columns:96px minmax(0,1fr)">${el(tr.n, tr.sym)}<div class="body"><h3>${L(tr.name)}</h3><p class="small">${L(tr.what)}</p><div class="price">${t('ui.from')} <span class="nowrap">${eur(p)}</span>${tbc(tb)}</div>${tr.quote ? `<span class="small">${t('ui.quote')}</span>` : ''}</div></article>`; }).join('')}</div>
    </div></section>`;
  }

  // ---------- crea il tuo (configuratore + brief) ----------
  const freshCr = () => ({ helmet: 'new', type: 'sci', mode: 'catalog', design: 'pista', shell: 'bianco', c1: '#E0561C', c2: '#151311', finish: 'opaca', size: 1, notes: '', inspo: [],
    styles: [], colors: [], words: '', idea: '', avoid: '', tier: 'sp', deadline: '', brandModel: '', logos: [], refs: [], photos: [], delivery: 'ship', fname: '', email: '', phone: '', privacy: false, sent: null, err: '' });
  let cr = freshCr();
  const crFiles = { logos: [], refs: [], photos: [], inspo: [] };
  const crBase = () => ({ design: cr.design, helmet: cr.helmet });
  function creaHelmet() {
    if (cr.mode === 'custom') return pic('casco-' + cr.type, L(byId(D.types, cr.type).name), '', true);
    return designPhoto(byId(D.designs, cr.design), cr.type, '', true);
  }
  function creaChoices() {
    if (cr.mode === 'custom') return `${cr.colors.map(h => cdot(h, inkName(h))).join('')}<span class="small">${t('crea.blank')}</span>`;
    return choices(cr, byId(D.designs, cr.design));
  }
  function creaPrice() {
    if (cr.mode === 'catalog') return eur(unitPrice(crBase())) + tbc(priceTbc(crBase()));
    const tr = byId(D.tiers, cr.tier);
    return `${t('ui.from')} ${eur(cr.helmet === 'new' ? tr.newHelmet : tr.ownHelmet)}${tbc(cr.helmet === 'new' ? tr.tbcNew : tr.tbcOwn)}`;
  }
  function refreshCrea() {
    const c = $('#cc'); if (c) c.innerHTML = creaChoices();
    const p = $('#cprice'); if (p) p.innerHTML = creaPrice();
    const vp = $('#cvp'); if (vp) vp.innerHTML = creaPrice();
  }
  const fileField = (key, label, note, accept, scope = 'cr') => { const names = (scope === 'prod' ? prod : cr)[key] || [];
    return `<div class="field"><span class="lbl-t">${label}</span><label class="file" for="f-${scope}-${key}"><input id="f-${scope}-${key}" type="file" multiple accept="${accept}" data-file="${scope}:${key}">${note ? `<span class="hint">${note}</span>` : ''}${names.length ? `<ul>${names.map(n => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}</label></div>`; };
  const newHelmetFields = (act) => `
    <div class="sec"><span class="lbl-t">${t('product.size')}${tbc()}</span><div class="chips">${D.sizes.map((s, i) => chip(act + '-size', i, s, cr.size === i)).join('')}</div></div>
    <div class="sec"><span class="lbl-t">${t('product.shell')}: ${L(byId(D.shells, cr.shell).name)}${tbc()}</span><div class="swatches">${D.shells.map(s => sw(act + '-shell', s.id, s.hex, L(s.name), cr.shell === s.id)).join('')}</div></div>`;
  function creaCatalogFields() {
    return `${cr.helmet === 'new' ? newHelmetFields('cr') : ''}
      <div class="sec"><span class="lbl-t">${t('product.c1')}: ${esc(inkName(cr.c1))}</span><div class="swatches">${D.inks.map(k => sw('cr-c1', k.hex, k.hex, L(k.name), cr.c1 === k.hex)).join('')}</div></div>
      <div class="sec"><span class="lbl-t">${t('product.c2')}: ${esc(inkName(cr.c2))}</span><div class="swatches">${D.inks.map(k => sw('cr-c2', k.hex, k.hex, L(k.name), cr.c2 === k.hex)).join('')}</div></div>
      <div class="sec"><span class="lbl-t">${t('product.finish')}</span><div class="chips">${D.finishes.map(f => chip('cr-fin', f.id, L(f.name), cr.finish === f.id)).join('')}</div></div>
      ${briefFields('cr', cr)}`;
  }
  function creaBriefFields() {
    return `<div class="sec"><span class="lbl-t">${t('crea.style')}</span><div class="chips">${D.styles.map(s => chip('cr-style', s.id, L(s.name), cr.styles.includes(s.id))).join('')}</div></div>
      <div class="sec"><span class="lbl-t">${t('crea.colors')}</span><div class="swatches">${D.inks.map(k => sw('cr-col', k.hex, k.hex, L(k.name), cr.colors.includes(k.hex))).join('')}</div></div>
      ${cr.helmet === 'new' ? newHelmetFields('cr') : `${field('cr-bm', t('crea.brandModel'), `type="text" data-in="cr-brandModel" value="${esc(cr.brandModel)}"`)}${fileField('photos', t('crea.photo'), t('crea.photoNote'), 'image/*')}`}
      <div class="field"><label for="cr-idea">${t('crea.idea')} <span class="req">*</span></label><textarea id="cr-idea" data-in="cr-idea" placeholder="${esc(t('crea.ideaPh'))}">${esc(cr.idea)}</textarea></div>
      ${field('cr-words', t('crea.words'), `type="text" data-in="cr-words" value="${esc(cr.words)}" placeholder="${esc(t('crea.wordsPh'))}"`)}
      ${field('cr-avoid', t('crea.avoid'), `type="text" data-in="cr-avoid" value="${esc(cr.avoid)}" placeholder="${esc(t('crea.avoidPh'))}"`)}
      ${fileField('logos', t('crea.logos'), t('crea.logosNote'), '.svg,.pdf,.ai,.eps,.png')}
      ${fileField('refs', t('crea.refs'), t('crea.refsNote'), 'image/*,.pdf')}
      <div class="sec"><span class="lbl-t">${t('crea.tier')}</span><div class="opts">${D.tiers.map(tr => opt('cr-tier', tr.id, L(tr.name), L(tr.what), cr.tier === tr.id)).join('')}</div></div>
      ${field('cr-dl', t('crea.deadline'), `type="date" data-in="cr-deadline" value="${esc(cr.deadline)}"`)}`;
  }
  function creaDelivery() {
    const own = cr.helmet === 'own';
    return `<div class="opts">${opt('cr-del', 'ship', own ? t('product.ship') : t('cart.ship'), `${eur(own ? C.shipping.ownHelmetReturn : C.shipping.italy)}${tbc(C.shipping.tbc)}`, cr.delivery === 'ship')}${opt('cr-del', 'hand', own ? t('product.hand') : t('cart.hand'), `${t('ui.free')} · ${cityText()}`, cr.delivery === 'hand')}</div>`;
  }
  function crea() {
    if (cr.sent) return creaSent();
    const custom = cr.mode === 'custom';
    return `<section class="band paper"><div class="wrap head"><h1>${t('crea.title')}</h1><p class="lead">${t('crea.text')}</p></div>
    <div class="pdp">
      <div class="viewer"><div id="cv">${creaHelmet()}</div><div class="vprice" id="cvp">${creaPrice()}</div><div class="choices" id="cc">${creaChoices()}</div><p class="small" style="text-align:center">${t('product.preview')}</p></div>
      <form class="panel" data-form="crea" novalidate>
        ${stepH(1, t('crea.s1'))}<div class="opts">${opt('cr-h', 'new', t('product.newH'), t('product.newHText'), cr.helmet === 'new')}${opt('cr-h', 'own', t('product.ownH'), t('product.ownHText'), cr.helmet === 'own')}</div>
        ${stepH(2, t('crea.s2'))}<div class="chips">${D.types.map(ty => chip('cr-t', ty.id, L(ty.name), cr.type === ty.id)).join('')}</div>
        ${stepH(3, t('crea.s3'))}<div class="opts">${opt('cr-m', 'catalog', t('crea.catalog'), t('crea.catalogText'), !custom)}${opt('cr-m', 'custom', t('crea.customOpt'), t('crea.customText'), custom)}</div>
        ${custom ? '' : `<div class="minis">${D.designs.map(x => `<button type="button" class="pick ${cr.design === x.id ? 'on' : ''}" data-act="cr-d" data-v="${x.id}" aria-pressed="${cr.design === x.id}">${designPhoto(x, cr.type)}<span>${L(x.name)}</span></button>`).join('')}</div>`}
        ${stepH(4, custom ? t('crea.s4b') : t('crea.s4c'))}
        ${custom ? creaBriefFields() : creaCatalogFields()}
        ${stepH(5, t('crea.s5'))}${creaDelivery()}
        ${custom ? `${stepH(6, t('crea.s6'))}
          <div class="two">${field('cr-fn', t('crea.fname'), `type="text" autocomplete="name" data-in="cr-fname" value="${esc(cr.fname)}"`, true)}${field('cr-em', t('crea.email'), `type="email" autocomplete="email" data-in="cr-email" value="${esc(cr.email)}"`, true)}</div>
          ${field('cr-ph', `${t('crea.phone')} <span class="small">(${t('ui.optional')})</span>`, `type="tel" autocomplete="tel" data-in="cr-phone" value="${esc(cr.phone)}"`)}
          <label class="check"><input type="checkbox" id="cr-pv" data-in="cr-privacy" ${cr.privacy ? 'checked' : ''}><span>${t('crea.privacy')} <span class="req">*</span></span></label>` : ''}
        <div class="pricebox"><div><div class="small">${custom ? t('crea.estimate') : t('product.total')}</div><div class="price" id="cprice">${creaPrice()}</div>${custom ? `<div class="small">${t('crea.estimateNote')}</div>` : ''}</div>
          ${custom ? `<button type="submit" class="btn primary">${t('crea.send')}</button>` : `<button type="button" class="btn primary" data-act="cr-add">${t('ui.addCart')}</button>`}</div>
        <p class="err" id="cerr" role="alert">${esc(cr.err)}</p>
      </form></div></section>`;
  }
  function creaSent() {
    const tr = byId(D.tiers, cr.tier);
    const rows = [
      [t('product.helmet'), cr.helmet === 'new' ? `${t('product.newH')} · ${esc(D.sizes[cr.size])} · ${L(byId(D.shells, cr.shell).name)}` : `${t('product.ownH')}${cr.brandModel ? ' · ' + esc(cr.brandModel) : ''}`],
      [t('product.type'), L(byId(D.types, cr.type).name)],
      [t('crea.style'), cr.styles.map(s => L(byId(D.styles, s).name)).join(', ') || '—'],
      [t('crea.colors'), cr.colors.length ? cr.colors.map(h => `<span class="sw" style="display:inline-block;width:22px;height:22px;vertical-align:middle;background:${h};margin-right:4px" title="${esc(inkName(h))}"></span>`).join('') : '—'],
      [t('crea.idea'), esc(cr.idea)],
      [t('crea.words'), esc(cr.words) || '—'],
      [t('crea.avoid'), esc(cr.avoid) || '—'],
      [t('crea.attached'), [...cr.logos, ...cr.refs, ...cr.photos].map(esc).join(', ') || '—'],
      [t('crea.estimate'), `${L(tr.name)} · ${creaPrice()}`],
      [t('crea.deadline'), esc(cr.deadline) || '—'],
      [t('crea.s5'), cr.delivery === 'hand' ? (cr.helmet === 'own' ? t('product.hand') : t('cart.hand')) : (cr.helmet === 'own' ? t('product.ship') : t('cart.ship'))],
      [t('crea.s6'), `${esc(cr.fname)} · ${esc(cr.email)}`]
    ];
    return `<section class="band paper"><div class="wrap" style="max-width:820px;display:grid;gap:18px">
      <h1>${t('crea.sentTitle')}</h1><p class="lead">${t('crea.sentText')}</p>
      <div class="card"><h3>${t('crea.summary')} · ${esc(cr.sent.code)}</h3><table class="table"><tbody>${rows.map(([k, v]) => `<tr><th scope="row" style="width:34%">${k}</th><td>${v}</td></tr>`).join('')}</tbody></table></div>
      ${cr.sent.simulated ? `<p class="small">${t('ui.notConfigured')}</p>` : ''}
      <div class="row"><a class="btn primary" href="#progetto">${t('custom.demo')}</a><button type="button" class="btn ghost" data-act="cr-new">${t('crea.newBrief')}</button></div>
    </div></section>`;
  }
  async function submitBrief() {
    const setErr = m => { cr.err = m; const e = $('#cerr'); if (e) e.textContent = m; };
    if (!cr.idea.trim() || !cr.fname.trim() || !cr.email.trim() || !cr.privacy) return setErr(t('ui.fieldError'));
    if (!validEmail(cr.email)) return setErr(t('ui.emailError'));
    let simulated = true;
    if (C.forms.briefEndpoint) {
      try {
        const fd = new FormData();
        ['helmet', 'type', 'brandModel', 'idea', 'words', 'avoid', 'tier', 'deadline', 'delivery', 'fname', 'email', 'phone'].forEach(k => fd.append(k, cr[k] ?? ''));
        if (cr.helmet === 'new') { fd.append('size', D.sizes[cr.size]); fd.append('shell', cr.shell); }
        fd.append('styles', cr.styles.join(', ')); fd.append('colors', cr.colors.join(', '));
        for (const k of ['logos', 'refs', 'photos']) for (const f of crFiles[k]) fd.append(k, f);
        const r = await fetch(C.forms.briefEndpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
        if (!r.ok) throw new Error(String(r.status));
        simulated = false;
      } catch (err) { return setErr(t('ui.sendError')); }
    }
    cr.err = '';
    cr.sent = { code: 'FE-' + (1000 + Math.floor(Math.random() * 9000)), simulated };
    render(true);
  }

  // ---------- come funziona ----------
  function how() {
    const path = (title, steps) => `<article class="card"><h2 style="font-size:30px">${title}</h2><ol class="route v">${steps.map(s => `<li><span>${L(s)}</span></li>`).join('')}</ol></article>`;
    return `<section class="band dark"><div class="wrap">
      <div class="head"><h1>${t('how.title')}</h1><p class="lead">${t('how.text')}</p></div>
      <div class="grid g2">${path(t('how.newTitle'), CP.how.newSteps)}${path(t('how.ownTitle'), CP.how.ownSteps)}</div>
    </div></section>
    <section class="band cream"><div class="split" style="align-items:stretch">
      <div class="card">${pic('box', t('how.shipTitle'), 'r')}<h2 style="font-size:28px">${t('how.shipTitle')}</h2><ul class="notes">${CP.how.shipList.map(s => `<li>${L(s)}</li>`).join('')}</ul></div>
      <div class="card"><h2 style="font-size:28px">${t('how.handTitle')}</h2><p>${t('how.handText')}</p>
        <h3 style="margin-top:12px">${t('how.timesTitle')}${tbc()}</h3>
        <table class="table"><tbody>${CP.how.times.map(x => `<tr><td>${L(x.what)}</td><td class="num">${L(x.days)}</td></tr>`).join('')}</tbody></table></div>
    </div></section>
    <section class="band dark"><div class="split" style="align-items:start">
      <div class="head" style="margin:0"><h2>${t('home.matTitle')}</h2><ul class="notes">${CP.home.mats.map(m => `<li><span><b>${L(m.name)}.</b> ${L(m.text)}</span></li>`).join('')}</ul></div>
      <div class="card"><h3>${t('how.careTitle')}</h3><p>${t('how.care')}</p><p class="small">${t('home.safety')}</p></div>
    </div></section>`;
  }

  // ---------- lavori ----------
  function works() {
    const gallery = [['saetta', 'moto'], ['pista', 'bici'], ['rifugio', 'sci'], ['scacchi', 'moto'], ['apres', 'sci'], ['monogramma', 'bici']];
    return `<section class="band paper"><div class="wrap">
      <div class="head"><h1>${t('works.title')}</h1><p class="lead">${t('works.text')}</p></div>
      <div class="split" style="margin-bottom:40px"><div>${baBlock()}</div><div class="head" style="margin:0"><h2>${t('home.baTitle')}</h2><p class="lead">${t('home.baText')}</p></div></div>
      <div class="grid g3">${gallery.map(([id, ty]) => { const d = byId(D.designs, id); return `<figure class="card" style="margin:0">${pic('w-' + id, `${L(d.name)}, ${L(byId(D.types, ty).name)}`, 'wk')}<figcaption><b>${L(d.name)}</b> · <span class="small">${L(byId(D.types, ty).name)}</span></figcaption></figure>`; }).join('')}</div>
      <p class="small" style="margin-top:14px">${t('works.gridNote')}</p>
    </div></section>
    <section class="band cream"><div class="split"><div class="head" style="margin:0"><h2>${t('works.reviewsTitle')}</h2></div><div class="card"><p>${t('works.reviewsEmpty')}</p></div></div></section>`;
  }

  // ---------- faq, chi siamo, contatti, legale ----------
  const faq = () => `<section class="band paper"><div class="wrap" style="max-width:880px">
      <div class="head"><h1>${t('faq.title')}</h1><p class="lead">${t('faq.text')} <a class="link" href="#contatti">${t('nav.contact')} →</a></p></div>
      ${D.faq.map(c => `<h2 class="faq-cat">${L(c.cat)}</h2><div class="acc">${c.items.map(qa).join('')}</div>`).join('')}
    </div></section>`;

  const about = () => `<section class="band dark"><div class="split">
      <div class="head" style="margin:0"><h1>${t('about.title')}</h1><p class="lead">${t('about.p1')}</p><p class="lead">${t('about.p2')}${tbc()}</p></div>
      <div style="max-width:340px;width:100%;justify-self:center"><img src="assets/logo-1024.png" alt="Logo ${esc(C.brand.name)}" width="340" height="340">${C.brand.logoTbc ? `<p class="small" style="text-align:center;margin-top:10px">Logo${tbc()}</p>` : ''}</div>
    </div></section>
    <section class="band paper"><div class="wrap">${pic('lab', t('about.lab'), 'wide')}<p class="small" style="margin-top:10px">${t('about.lab')}</p></div></section>
    <section class="band cream"><div class="wrap grid g3">${CP.about.values.map((v, i) => `<article class="card way">${el(i + 1, v.sym)}<div class="body"><h3>${L(v.name)}</h3><p class="small">${L(v.text)}</p></div></article>`).join('')}</div></section>`;

  function contact() {
    const ch = [['Email', C.contact.email], ['Instagram', C.contact.instagram], ['WhatsApp', C.contact.whatsapp], [t('how.handTitle'), C.contact.handDeliveryCity]];
    return `<section class="band paper"><div class="co">
      <form class="panel" data-form="contact" novalidate>
        <div class="head" style="margin:0"><h1>${t('contact.title')}</h1><p class="lead">${t('contact.text')}</p></div>
        <div class="two">${field('ct-n', t('crea.fname'), 'type="text" name="name" autocomplete="name"', true)}${field('ct-e', 'Email', 'type="email" name="email" autocomplete="email"', true)}</div>
        <div class="field"><label for="ct-t">${t('contact.topic')}</label><select id="ct-t" name="topic">${CP.contact.topics.map(x => `<option>${L(x)}</option>`).join('')}</select></div>
        <div class="field"><label for="ct-m">${t('contact.message')} <span class="req">*</span></label><textarea id="ct-m" name="message"></textarea></div>
        <label class="check"><input type="checkbox" id="ct-p" name="privacy"><span>${t('crea.privacy')} <span class="req">*</span></span></label>
        <div class="row"><button class="btn primary">${t('contact.send')}</button></div>
        <p id="ct-msg" role="status"></p>
      </form>
      <aside class="sum"><h3>${t('contact.reach')}</h3>${ch.map(([k, v]) => `<div class="line"><span>${k}</span><b>${v ? esc(v) : t('contact.unset') + tbc()}</b></div>`).join('')}<p class="small">${t('contact.area')}</p></aside>
    </div></section>`;
  }

  const legal = () => `<section class="band paper"><div class="wrap" style="max-width:880px">
      <div class="head"><h1>${t('legal.title')}</h1><p class="lead">${t('legal.text')}${tbc()}</p></div>
      ${CP.legal.sections.map(s => `<div class="card" style="margin-bottom:14px"><h2 style="font-size:24px">${L(s.title)}</h2><ul class="notes">${s.points.map(p => `<li>${L(p)}</li>`).join('')}</ul></div>`).join('')}
    </div></section>`;

  // ---------- carrello, checkout, ordine ----------
  function cartItem(it) {
    const d = byId(D.designs, it.design); if (!d) return '';
    const parts = [it.helmet === 'new' ? t('product.newH') : t('product.ownH'), L(byId(D.types, it.type)?.name), esc(it.size || ''),
      it.shell ? L(byId(D.shells, it.shell)?.name) : '', L(byId(D.finishes, it.finish)?.name),
      it.inspo && it.inspo.length ? `${it.inspo.length} ${t('crea.files')}` : '',
      it.handIn ? (it.handIn === 'hand' ? t('product.hand') : t('product.ship')) : ''].filter(Boolean).join(' · ');
    return `<div class="cart-item"><div class="cart-pic">${designPhoto(d, it.type)}</div>
      <div><h3>${L(d.name)}</h3><div class="d">${parts}</div>${it.notes ? `<p class="brief-q"><b>${t('product.briefTag')}:</b> ${esc(it.notes)}</p>` : ''}</div>
      <div class="r"><b class="nowrap">${eur(it.unit * it.qty)}${tbc(it.tbc)}</b>
        <div class="qty"><button type="button" data-act="cq" data-k="${esc(it.key)}" data-v="-1" aria-label="−1">−</button><span>${+it.qty}</span><button type="button" data-act="cq" data-k="${esc(it.key)}" data-v="1" aria-label="+1">+</button></div>
        <button type="button" class="linkbtn" data-act="crm" data-k="${esc(it.key)}">${t('ui.remove')}</button></div></div>`;
  }
  function cartPage() {
    if (!cart.length) return `<section class="band paper"><div class="wrap" style="max-width:760px;display:grid;gap:18px"><h1>${t('cart.title')}</h1><p class="lead">${t('cart.empty')}</p><div class="row"><a class="btn primary" href="#shop">${t('cart.goShop')}</a><a class="btn ghost" href="#crea">${t('ui.create')}</a></div></div></section>`;
    const tot = totals();
    return `<section class="band paper"><div class="co">
      <div><h1 style="margin-bottom:8px">${t('cart.title')}</h1>${cart.map(cartItem).join('')}<a class="link" href="#shop" style="display:inline-block;margin-top:18px">← ${t('cart.keep')}</a></div>
      <aside class="sum"><h3>${t('cart.delivery')}</h3>
        <div class="opts">${opt('del', 'ship', t('cart.ship'), `${eur(C.shipping.italy)}${tbc(C.shipping.tbc)}`, delivery === 'ship')}${opt('del', 'hand', t('cart.hand'), `${t('ui.free')} · ${cityText()}`, delivery === 'hand')}</div>
        ${sumLines(tot)}<button type="button" class="btn primary block" data-act="to-checkout">${t('cart.toCheckout')}</button></aside>
    </div></section>`;
  }
  function toCheckout() {
    const ck = C.checkout;
    if (ck.provider === 'shopify' && ck.shopifyDomain) {
      // Cart permalink Shopify: /cart/VARIANTE:QUANTITÀ,... Per passare il brief del cliente usare la
      // Storefront API (cartCreate con "attributes" sulle righe) quando il negozio esiste.
      const lines = cart.map(it => { const id = ck.variants[`${it.design}|${it.helmet}|${String(it.size || '').split(' ')[0]}`] || ck.variants[`${it.design}|${it.helmet}`]; return id ? `${id}:${it.qty}` : null; });
      if (lines.every(Boolean)) { location.href = `https://${ck.shopifyDomain}/cart/${lines.join(',')}`; return; }
      toast(t('ui.variantsMissing'));
    }
    location.hash = '#checkout';
  }
  function checkout() {
    if (!cart.length) return cartPage();
    const tot = totals();
    return `<section class="band paper"><div class="co">
      <form class="panel" data-form="checkout" novalidate>
        <div class="head" style="margin:0"><h1>${t('checkout.title')}</h1><p class="ok">${t('checkout.mock')}</p></div>
        <div class="sec"><h3>${t('checkout.contact')}</h3><div class="two">${field('co-n', t('crea.fname'), 'type="text" name="name" autocomplete="name"', true)}${field('co-e', 'Email', 'type="email" name="email" autocomplete="email"', true)}</div>${field('co-p', t('crea.phone'), 'type="tel" name="phone" autocomplete="tel"')}</div>
        ${delivery === 'ship' ? `<div class="sec"><h3>${t('checkout.address')}</h3>${field('co-a', t('checkout.street'), 'type="text" name="street" autocomplete="street-address"', true)}
          <div class="two">${field('co-z', t('checkout.zip'), 'type="text" name="zip" inputmode="numeric" maxlength="5" autocomplete="postal-code"', true)}${field('co-c', t('checkout.city'), 'type="text" name="city" autocomplete="address-level2"', true)}</div>
          ${field('co-pr', t('checkout.prov'), 'type="text" name="prov" maxlength="2" autocomplete="address-level1"')}<p class="small">Italia</p></div>` : `<p class="ok">${t('checkout.pickup')}</p>`}
        <div class="sec"><h3>${t('checkout.pay')}</h3>${CP.checkout.methods.map((m, i) => `<label class="method"><input type="radio" name="pay" value="${i}" ${i === 0 ? 'checked' : ''}>${L(m)}</label>`).join('')}<p class="small">${t('checkout.payNote')}</p></div>
        <label class="check"><input type="checkbox" id="co-t" name="terms"><span>${t('checkout.terms')} <span class="req">*</span></span></label>
        <button class="btn primary block">${t('checkout.payBtn')} ${eur(tot.total)}</button>
        <p class="err" id="co-err" role="alert"></p>
      </form>
      <aside class="sum"><h3>${t('checkout.order')}</h3>${cart.map(it => `<div class="line"><span>${L(byId(D.designs, it.design)?.name)} × ${+it.qty}</span><span class="nowrap">${eur(it.unit * it.qty)}</span></div>`).join('')}${sumLines(tot)}</aside>
    </div></section>`;
  }
  function placeOrder(f) {
    const fd = new FormData(f);
    const need = ['name', 'email'].concat(delivery === 'ship' ? ['street', 'zip', 'city'] : []);
    const err = $('#co-err');
    if (need.some(k => !String(fd.get(k) || '').trim()) || !fd.get('terms')) { err.textContent = t('ui.fieldError'); return; }
    if (!validEmail(fd.get('email'))) { err.textContent = t('ui.emailError'); return; }
    const tot = totals();
    lastOrder = { code: 'F54-' + String(Date.now()).slice(-6), total: tot.total, tbc: tot.tbc, own: cart.some(i => i.helmet === 'own'), n: cartCount() };
    cart = []; saveCart();
    location.hash = '#ordine';
  }
  function orderDone() {
    if (!lastOrder) return `<section class="band paper"><div class="wrap" style="display:grid;gap:16px"><h1>${t('order.title')}</h1><a class="btn primary" href="#home">${t('order.home')}</a></div></section>`;
    return `<section class="band dark"><div class="wrap" style="max-width:760px;display:grid;gap:18px">
      <h1>${t('order.title')}</h1><p class="lead">${t('order.text')}</p>
      <div class="card"><div class="line"><span>${t('order.number')}</span><b>${esc(lastOrder.code)}</b></div><div class="line"><span>${t('ui.total')}</span><b class="nowrap">${eur(lastOrder.total)}${tbc(lastOrder.tbc)}</b></div></div>
      <h3>${t('order.nextTitle')}</h3><ul class="notes"><li>${t('order.nextNew')}</li>${lastOrder.own ? `<li>${t('order.nextOwn')}</li>` : ''}</ul>
      <div class="row"><a class="btn primary" href="#home">${t('order.home')}</a></div>
    </div></section>`;
  }

  // ---------- area cliente (demo) ----------
  const VARIANTS = {
    A: [{ design: 'pista', shell: 'bianco', c1: '#E0561C', c2: '#151311' }, { c1: '#C8262E' }, { c1: '#C8262E', shell: 'crema' }, { c1: '#C8262E', shell: 'crema', c2: '#1F4FD1' }],
    B: [{ design: 'podio', shell: 'crema', c1: '#151311', c2: '#E0561C' }, { c2: '#1F4FD1' }, { c2: '#1F4FD1', shell: 'bianco' }, { c2: '#1F4FD1', shell: 'bianco', c1: '#E0561C' }]
  };
  const freshPj = () => ({ pick: null, version: 1, rounds: 0, extra: 0, approved: false, paid: false, log: [
    { d: dayAgo(4), m: { it: 'Brief inviato', en: 'Brief sent' } },
    { d: dayAgo(3), m: { it: 'Preventivo accettato: fascia Sponsor, 165 €', en: 'Quote accepted: Sponsor tier, €165' } },
    { d: dayAgo(3), m: { it: 'Acconto pagato: 49,50 €', en: 'Deposit paid: €49.50' } },
    { d: dayAgo(0), m: { it: 'Proposte A e B caricate', en: 'Proposals A and B uploaded' } }] });
  let pj = freshPj();
  function propHelmet(k) {
    const list = VARIANTS[k], v = pj.pick === k ? pj.version : 1;
    const o = Object.assign({}, ...list.slice(0, Math.min(v, list.length)));
    return H({ type: 'sci', design: o.design, shell: shellHex(o.shell), c1: o.c1, c2: o.c2, shadow: false, label: `${t('ui.proposal')} ${k}` });
  }
  // Il brief inviato dal cliente resta fisso in cima all'area cliente: è il riferimento per proposte e feedback.
  function projectBrief() {
    const b = CP.project.brief;
    const rows = [
      [t('crea.idea'), L(b.idea)],
      [t('crea.style'), b.styles.map(s => L(byId(D.styles, s).name)).join(', ')],
      [t('crea.colors'), b.colors.map(h => cdot(h, inkName(h))).join(' ')],
      [t('crea.words'), L(b.words)],
      [t('crea.avoid'), L(b.avoid)],
      [t('crea.attached'), `<ul class="files">${b.files.map(f => `<li>${esc(f)}</li>`).join('')}</ul>`]
    ];
    return `<section class="band cream"><div class="wrap"><div class="card brief-card">
      <div class="row between" style="align-items:baseline"><h2 style="font-size:28px">${t('project.briefTitle')}</h2><span class="small">${t('project.briefSent')} ${esc(dayAgo(4))}</span></div>
      <p class="small">${t('project.briefNote')}</p>
      <table class="table"><tbody>${rows.map(([k, v]) => `<tr><th scope="row" style="width:30%">${k}</th><td>${v}</td></tr>`).join('')}</tbody></table>
    </div></div></section>`;
  }
  function project() {
    const cur = pj.paid ? 6 : pj.approved ? 5 : pj.pick ? 4 : 3;
    const allowed = 2 + pj.extra;
    const balance = byId(D.tiers, 'sp').newHelmet * (1 - D.extras.deposit);
    let actions;
    if (pj.paid) actions = `<p class="ok">${t('project.paid')}</p>`;
    else if (pj.approved) actions = `<p class="ok">${t('project.approved')}</p><div class="pricebox"><div><div class="small">${t('project.payBalance')}</div><div class="price">${eur(balance)}${tbc()}</div></div><button type="button" class="btn primary" data-act="pj-pay">${t('project.payBalance')}</button></div>`;
    else if (!pj.pick) actions = `<p class="small">${t('project.pick')}.</p>`;
    else if (pj.rounds >= allowed) actions = `<p class="err">${t('project.out')}</p><div class="row"><button type="button" class="btn" data-act="pj-extra">${t('project.extra')} · ${eur(D.extras.extraRound)}</button><button type="button" class="btn primary" data-act="pj-ok">${t('project.approve')}</button></div>`;
    else actions = `<div class="field"><label for="pj-fb">${t('project.fbLabel')}</label><textarea id="pj-fb" placeholder="${esc(t('project.fbPh'))}"></textarea></div><p class="err" id="pj-err" role="alert"></p>
      <div class="row"><button type="button" class="btn" data-act="pj-fb">${t('project.sendFb')}</button><button type="button" class="btn primary" data-act="pj-ok">${t('project.approve')}</button></div>`;
    return `<section class="band dark"><div class="wrap" style="display:grid;gap:24px">
      <div class="row between" style="align-items:start"><div class="head" style="margin:0"><h1>${t('project.title')}</h1><p class="lead">${t('project.sample')}</p></div>
        <div class="card" style="padding:14px 18px;gap:2px"><span class="small">${t('project.code')}</span><b>FE-0042</b><span class="small">${L(byId(D.types, 'sci').name)} · ${t('nav.custom')} · Sponsor</span></div></div>
      <ol class="track">${CP.project.stages.map((s, i) => `<li class="${i < cur ? 'done' : i === cur ? 'now' : ''}">${L(s)}</li>`).join('')}</ol>
    </div></section>
    ${projectBrief()}
    <section class="band paper"><div class="pdp">
      <div class="panel"><h2 style="font-size:28px">${pj.pick ? `${t('ui.proposal')} ${pj.pick} · ${t('project.version')} ${pj.version}` : t('project.pick')}</h2>
        <div class="props">${['A', 'B'].map(k => `<button type="button" class="propc ${pj.pick === k ? 'on' : ''}" data-act="pj-pick" data-v="${k}" ${pj.approved || (pj.pick && pj.pick !== k && pj.rounds > 0) ? 'disabled' : ''} aria-pressed="${pj.pick === k}">${propHelmet(k)}<b>${t('ui.proposal')} ${k}${pj.pick === k ? ` · v${pj.version}` : ''}</b></button>`).join('')}</div></div>
      <div class="panel">
        <div class="sec"><span class="lbl-t">${t('project.rounds')}: ${pj.rounds}/${allowed}</span><div class="meter">${Array.from({ length: allowed }, (_, i) => `<i class="${i < pj.rounds ? 'on' : ''}"></i>`).join('')}</div></div>
        ${actions}
        <div class="sec"><h3>${t('project.history')}</h3><ul class="log">${pj.log.slice().reverse().map(l => `<li><time>${esc(l.d)}</time>${esc(L(l.m))}</li>`).join('')}</ul></div>
        <button type="button" class="linkbtn" data-act="pj-reset">${t('project.reset')}</button>
      </div></div></section>`;
  }

  // ---------- mappa del prototipo ----------
  const map = () => `<section class="band dark"><div class="wrap">
      <div class="head"><h1>${t('map.title')}</h1><p class="lead">${t('map.text')}</p></div>
      <h2 style="font-size:28px;margin-bottom:6px">${t('map.decisionsTitle')}</h2>
      ${D.decisions.map(x => `<div class="dec"><b>${L(x.area)}</b><span>${L(x.text)}</span></div>`).join('')}
    </div></section>
    <section class="band cream"><div class="wrap"><div class="head"><h2>${t('map.pagesTitle')}</h2></div>
      <div class="pages">${CP.map.pages.map(p => `<a class="pg" href="#${p.r}"><b>${L(p.name)}</b><span class="small">${L(p.d)}</span><code>#${p.r}</code></a>`).join('')}</div></div></section>
    <section class="band paper"><div class="wrap">
      <div class="head"><h2>${t('map.roadTitle')}</h2></div>
      <div class="road">${CP.map.road.map((r, i) => `<div class="card ${r.now ? 'now' : ''}"><span class="small">${i + 1}</span><h3>${L(r.name)}</h3><p class="small">${L(r.text)}</p></div>`).join('')}</div>
      <div class="split" style="margin-top:36px;align-items:start">
        <div class="card"><h3>${t('map.payTitle')}</h3><ul class="notes">${CP.map.pay.map(p => `<li>${L(p)}</li>`).join('')}</ul></div>
        <div class="card"><h3>${t('map.editTitle')}</h3><ul class="notes">${CP.map.edit.map(e => `<li><span><code>${e.f}</code> ${L(e)}</span></li>`).join('')}</ul></div>
      </div></div></section>`;

  // ---------- router ----------
  const PAGES = { home, shop, 'su-misura': custom, crea, 'come-funziona': how, lavori: works, faq, 'chi-siamo': about, contatti: contact, carrello: cartPage, checkout, ordine: orderDone, progetto: project, legale: legal, mappa: map };
  let current = { fn: home, arg: null, h: 'home' };
  const app = $('#app');
  function route() {
    const h = decodeURIComponent((location.hash || '').replace(/^#/, '')) || 'home';
    let fn = PAGES[h], arg = null;
    if (!fn && h.startsWith('p-')) { fn = product; arg = h.slice(2); }
    if (!fn) fn = home;
    current = { fn, arg, h };
    render(true);
  }
  function render(scroll) {
    const a = document.activeElement;
    const key = a && a !== document.body ? { id: a.id, act: a.dataset && a.dataset.act, v: a.dataset && a.dataset.v, k: a.dataset && a.dataset.k } : null;
    app.innerHTML = current.fn(current.arg);
    const navKey = current.h.startsWith('p-') ? 'shop' : current.h;
    document.querySelectorAll('.links a').forEach(x => x.classList.toggle('on', x.dataset.r === navKey));
    const links = $('#links'); if (links) links.classList.remove('open');
    const burger = $('.burger'); if (burger) burger.setAttribute('aria-expanded', 'false');
    document.title = `${C.brand.name}${current.h !== 'home' ? ' · ' + (CP.map.pages.find(p => p.r === current.h) ? L(CP.map.pages.find(p => p.r === current.h).name) : (current.h.startsWith('p-') ? 'Shop' : '')) : ''}`;
    if (scroll) { window.scrollTo(0, 0); return; }
    if (!key) return;
    let target = key.id ? document.getElementById(key.id) : null;
    if (!target && key.act) {
      let sel = `[data-act="${CSS.escape(key.act)}"]`;
      if (key.v != null) sel += `[data-v="${CSS.escape(key.v)}"]`;
      if (key.k != null) sel += `[data-k="${CSS.escape(key.k)}"]`;
      target = document.querySelector(sel);
    }
    if (target) target.focus({ preventScroll: true });
  }
  const rerender = () => render(false);
  function renderChrome() { $('#top').innerHTML = header(); $('#foot').innerHTML = footer(); document.documentElement.lang = lang; }
  function setLang(l) { lang = l === 'en' ? 'en' : 'it'; store.set('f54-lang', lang); renderChrome(); rerender(); }

  // ---------- azioni ----------
  const setAndRender = (obj, key, cast) => v => { obj[key] = cast ? cast(v) : v; rerender(); };
  const ACT = {
    menu: (v, b) => { const l = $('#links'); const o = l.classList.toggle('open'); b.setAttribute('aria-expanded', String(o)); },
    'hero-t': v => { hero.type = v; $('#hero-h').innerHTML = heroPhoto(); const a = $('#hero-link'); if (a) { a.href = '#p-' + heroDesign().id; a.textContent = L(heroDesign().name) + ' →'; } document.querySelectorAll('[data-act="hero-t"]').forEach(x => { const on = x.dataset.v === v; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); }); },
    'shop-t': setAndRender(shopF, 'type'), 'shop-s': setAndRender(shopF, 'style'),
    'prod-h': v => { prod.helmet = v; rerender(); }, 'prod-t': v => { prod.type = v; rerender(); }, 'prod-size': v => { prod.size = +v; rerender(); },
    'prod-shell': v => { prod.shell = v; rerender(); }, 'prod-c1': v => { prod.c1 = v; rerender(); }, 'prod-c2': v => { prod.c2 = v; rerender(); },
    'prod-fin': v => { prod.finish = v; rerender(); }, 'prod-del': v => { prod.delivery = v; rerender(); },
    'prod-qty': v => { prod.qty = Math.max(1, Math.min(10, prod.qty + (+v))); refreshProd(); },
    'prod-add': () => addToCart(mkItem({ design: prod.id, helmet: prod.helmet, type: prod.type, size: prod.size, shell: prod.shell, c1: prod.c1, c2: prod.c2, finish: prod.finish, notes: prod.notes, inspo: prod.inspo, handIn: prod.delivery, qty: prod.qty })),
    'cm-h': v => { cm.helmet = v; rerender(); },
    'go-custom': () => { cr.mode = 'custom'; cr.sent = null; if (location.hash === '#crea') rerender(); },
    'cr-h': v => { cr.helmet = v; rerender(); }, 'cr-t': v => { cr.type = v; rerender(); }, 'cr-m': v => { cr.mode = v; cr.err = ''; rerender(); },
    'cr-d': v => { const d = byId(D.designs, v); cr.design = v; cr.shell = d.shell; cr.c1 = d.c1; cr.c2 = d.c2; rerender(); },
    'cr-size': v => { cr.size = +v; rerender(); }, 'cr-shell': v => { cr.shell = v; rerender(); }, 'cr-c1': v => { cr.c1 = v; rerender(); }, 'cr-c2': v => { cr.c2 = v; rerender(); },
    'cr-fin': v => { cr.finish = v; rerender(); }, 'cr-del': v => { cr.delivery = v; rerender(); }, 'cr-tier': v => { cr.tier = v; rerender(); },
    'cr-style': v => { toggle(cr.styles, v); rerender(); }, 'cr-col': v => { toggle(cr.colors, v); rerender(); },
    'cr-add': () => { if (cr.helmet === 'new') { delivery = cr.delivery; store.set('f54-delivery', delivery); } addToCart(mkItem({ design: cr.design, helmet: cr.helmet, type: cr.type, size: cr.size, shell: cr.shell, c1: cr.c1, c2: cr.c2, finish: cr.finish, notes: cr.notes, inspo: cr.inspo, handIn: cr.delivery, qty: 1 })); },
    'cr-new': () => { cr = freshCr(); Object.keys(crFiles).forEach(k => { crFiles[k] = []; }); render(true); },
    del: v => { delivery = v === 'hand' ? 'hand' : 'ship'; store.set('f54-delivery', delivery); rerender(); },
    cq: (v, b) => { const it = cart.find(x => x.key === b.dataset.k); if (it) { it.qty = Math.max(1, Math.min(10, it.qty + (+v))); saveCart(); rerender(); } },
    crm: (v, b) => { cart = cart.filter(x => x.key !== b.dataset.k); saveCart(); rerender(); },
    'to-checkout': () => toCheckout(),
    'pj-pick': v => { if (pj.pick !== v) { pj.pick = v; pj.version = 1; pj.log.push({ d: stamp(), m: { it: `Scelta la proposta ${v}`, en: `Proposal ${v} chosen` } }); } rerender(); },
    'pj-fb': () => {
      const ta = $('#pj-fb'); const txt = ta ? ta.value.trim() : '';
      if (!txt) { const e = $('#pj-err'); if (e) e.textContent = t('project.fbEmpty'); return; }
      pj.rounds++; pj.version++;
      pj.log.push({ d: stamp(), m: { it: `Feedback giro ${pj.rounds}: ${txt}`, en: `Feedback round ${pj.rounds}: ${txt}` } });
      pj.log.push({ d: stamp(), m: { it: `Versione ${pj.version} caricata`, en: `Version ${pj.version} uploaded` } });
      rerender();
    },
    'pj-extra': () => { pj.extra++; pj.log.push({ d: stamp(), m: { it: `Giro extra aggiunto (${eur(D.extras.extraRound)})`, en: `Extra round added (${eur(D.extras.extraRound)})` } }); rerender(); },
    'pj-ok': () => { pj.approved = true; pj.log.push({ d: stamp(), m: { it: `Approvata la versione ${pj.version}`, en: `Version ${pj.version} approved` } }); rerender(); },
    'pj-pay': () => { pj.paid = true; pj.log.push({ d: stamp(), m: { it: 'Saldo pagato (simulato)', en: 'Balance paid (simulated)' } }); rerender(); },
    'pj-reset': () => { pj = freshPj(); rerender(); }
  };

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-lang],[data-act]');
    if (!b) return;
    if (b.dataset.lang) { setLang(b.dataset.lang); return; }
    const fn = ACT[b.dataset.act];
    if (!fn || b.dataset.act === 'ba') return;
    if (b.tagName === 'BUTTON') e.preventDefault();
    fn(b.dataset.v, b);
  });
  document.addEventListener('input', e => {
    const n = e.target;
    if (n.dataset.act === 'ba') { n.previousElementSibling.style.setProperty('--x', n.value + '%'); return; }
    const k = n.dataset.in; if (!k) return;
    const i = k.indexOf('-'), scope = k.slice(0, i), f = k.slice(i + 1);
    const val = n.type === 'checkbox' ? n.checked : n.value;
    if (scope === 'prod') { prod[f] = val; refreshProd(); }
    if (scope === 'cr') { cr[f] = val; refreshCrea(); }
  });
  document.addEventListener('change', e => {
    const n = e.target;
    if (n.dataset.in === 'cr-privacy') cr.privacy = n.checked;
    if (n.dataset.file) { const [sc, k] = n.dataset.file.split(':'); const list = Array.from(n.files || []); (sc === 'prod' ? prodFiles : crFiles)[k] = list; (sc === 'prod' ? prod : cr)[k] = list.map(f => f.name); rerender(); }
  });
  document.addEventListener('submit', async e => {
    const f = e.target, kind = f.dataset.form; if (!kind) return;
    e.preventDefault();
    if (kind === 'news') {
      const m = $('#news-msg'), v = f.querySelector('input').value;
      m.textContent = validEmail(v) ? t('home.newsDone') : t('ui.emailError');
      if (validEmail(v)) f.reset();
    }
    if (kind === 'contact') {
      const fd = new FormData(f), m = $('#ct-msg');
      if (!String(fd.get('name') || '').trim() || !String(fd.get('message') || '').trim() || !fd.get('privacy')) { m.className = 'err'; m.textContent = t('ui.fieldError'); return; }
      if (!validEmail(fd.get('email'))) { m.className = 'err'; m.textContent = t('ui.emailError'); return; }
      if (C.forms.contactEndpoint) {
        try { const r = await fetch(C.forms.contactEndpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } }); if (!r.ok) throw new Error(String(r.status)); }
        catch (err) { m.className = 'err'; m.textContent = t('ui.sendError'); return; }
        m.className = 'ok'; m.textContent = '✓'; f.reset(); return;
      }
      m.className = 'ok'; m.textContent = t('contact.sent'); f.reset();
    }
    if (kind === 'crea') submitBrief();
    if (kind === 'checkout') placeOrder(f);
  });
  window.addEventListener('hashchange', route);

  renderChrome();
  route();
}
