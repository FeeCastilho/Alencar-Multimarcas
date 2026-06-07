/* ============================================================
   ALENCAR MULTIMARCAS — app.js
   Catálogo, carrinho (localStorage), drawer, toasts, interações
   ============================================================ */

/* ---------- Ícones (inline SVG) ---------- */
const ICON = {
  search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
  user: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M5.5 21a7 7 0 0 1 13 0"/></svg>',
  heart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5C5.5 16 2.5 12.4 2.5 8.7 2.5 6 4.6 4 7.2 4c1.8 0 3.3 1 4.8 2.8C13.5 5 15 4 16.8 4c2.6 0 4.7 2 4.7 4.7 0 3.7-3 7.3-9.5 11.8Z"/></svg>',
  heartFill: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 20.5C5.5 16 2.5 12.4 2.5 8.7 2.5 6 4.6 4 7.2 4c1.8 0 3.3 1 4.8 2.8C13.5 5 15 4 16.8 4c2.6 0 4.7 2 4.7 4.7 0 3.7-3 7.3-9.5 11.8Z"/></svg>',
  bag: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  bagSm: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  close: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  menu: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  arrow: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  truck: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 7h11v9H2zM13 10h4l3 3v3h-7"/><circle cx="6.5" cy="18" r="1.8"/><circle cx="17.5" cy="18" r="1.8"/></svg>',
  shield: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
  card: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 9.5h19"/></svg>',
  globe: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18"/></svg>',
  pin: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  phone: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>',
  clock: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  wa: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M.5 23.5l1.6-6A11.4 11.4 0 0 1 .6 11.6 11.5 11.5 0 0 1 18.2 1.8a11.4 11.4 0 0 1 3.4 8.1c0 6.3-5.2 11.5-11.5 11.5a11.6 11.6 0 0 1-5.5-1.4L.5 23.5ZM6.3 19l.4.2a9.5 9.5 0 0 0 4.8 1.3 9.6 9.6 0 0 0 9.6-9.5 9.5 9.5 0 0 0-16.2-6.8 9.5 9.5 0 0 0-2 10.5l.2.5-1 3.5 3.6-.9Zm11.4-5.3c-.1-.1-.3-.2-.6-.4l-2-1c-.3-.1-.5-.2-.7.1l-.9 1.2c-.2.2-.3.2-.6.1a7.7 7.7 0 0 1-2.3-1.4 8.5 8.5 0 0 1-1.6-2c-.1-.3 0-.4.1-.6l.5-.5.3-.5v-.5L9 5.9c-.2-.5-.4-.4-.6-.4H7.9c-.2 0-.5 0-.7.3a3.4 3.4 0 0 0-1.1 2.6c0 1.5 1.1 3 1.3 3.2.1.2 2.2 3.3 5.2 4.6 2 .9 2.7.9 3.7.8.6-.1 2-.8 2.2-1.6.3-.8.3-1.5.2-1.6Z"/></svg>',
  insta: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>',
  ret: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h11a5 5 0 0 1 0 10H8"/><path d="m7 3-4 4 4 4"/></svg>',
  star: '★', starO: '☆',
};

/* ---------- Catálogo ---------- */
const BRL = n => 'R$\u00a0' + n.toFixed(2).replace('.', ',');
const inst = n => { const v = n / 10; return v; };

const CATALOG = [
  { id:'p01', brand:'Nike', name:'Tênis Air Max Plus "Volt"', cat:'tenis', gender:'uni', price:899.90, was:1199.90, flags:['sale','import'], colors:['#111','#c8202e','#c6a049'], sizes:['38','39','40','41','42','43','44'], off:['41'], rate:4.9, rev:128, ph:'Tênis Nike', tag:'IMPORTADO' },
  { id:'p02', brand:'Lacoste', name:'Polo Piquet Original Croco', cat:'masculino', gender:'masc', price:419.90, was:549.90, flags:['sale'], colors:['#0a3d2a','#fff','#0b1f4d','#c8202e'], sizes:['P','M','G','GG'], off:[], rate:4.8, rev:96, ph:'Polo Lacoste', tag:'ORIGINAL' },
  { id:'p03', brand:'CBF', name:'Camisa Seleção Brasil 24/25 Torcedor', cat:'selecoes', gender:'uni', price:299.90, was:379.90, flags:['sale','new'], colors:['#f7d716','#0b1f4d'], sizes:['P','M','G','GG','XGG'], off:['XGG'], rate:5.0, rev:214, ph:'Camisa Brasil', tag:'TAILANDESA 1.1' },
  { id:'p04', brand:'Zara', name:'Jaqueta Bomber Premium', cat:'masculino', gender:'masc', price:389.90, was:null, flags:['new','import'], colors:['#1b1b1b','#3a3226','#0b1f4d'], sizes:['P','M','G','GG'], off:[], rate:4.7, rev:43, ph:'Jaqueta Zara', tag:'IMPORTADO' },
  { id:'p05', brand:'Nike', name:'Boné Sportswear Heritage 86', cat:'acessorios', gender:'uni', price:159.90, was:199.90, flags:['sale'], colors:['#111','#c8202e','#0b1f4d','#fff'], sizes:['Único'], off:[], rate:4.8, rev:67, ph:'Boné Nike', tag:'ORIGINAL' },
  { id:'p06', brand:'Zara', name:'Vestido Midi Acetinado', cat:'feminino', gender:'fem', price:279.90, was:349.90, flags:['sale','new'], colors:['#111','#8a1f2a','#c6a049'], sizes:['PP','P','M','G'], off:['PP'], rate:4.9, rev:51, ph:'Vestido Zara', tag:'IMPORTADO' },
  { id:'p07', brand:'Lacoste', name:'Tênis Lerond Pro Couro', cat:'tenis', gender:'masc', price:599.90, was:799.90, flags:['sale','import'], colors:['#fff','#111','#0a3d2a'], sizes:['38','39','40','41','42','43'], off:[], rate:4.6, rev:38, ph:'Tênis Lacoste', tag:'IMPORTADO' },
  { id:'p08', brand:'Nike', name:'Conjunto Tech Fleece Moletom', cat:'masculino', gender:'masc', price:649.90, was:null, flags:['new','import'], colors:['#1b1b1b','#4a4a4a','#0b1f4d'], sizes:['P','M','G','GG'], off:[], rate:4.9, rev:72, ph:'Tech Fleece', tag:'IMPORTADO' },
  { id:'p09', brand:'Zara', name:'Blazer Alfaiataria Feminino', cat:'feminino', gender:'fem', price:359.90, was:459.90, flags:['sale'], colors:['#111','#caa','#3a3226'], sizes:['PP','P','M','G'], off:[], rate:4.7, rev:29, ph:'Blazer Zara', tag:'IMPORTADO' },
  { id:'p10', brand:'CBF', name:'Camisa Brasil Retrô 1970 Pelé', cat:'selecoes', gender:'uni', price:259.90, was:329.90, flags:['sale'], colors:['#f7d716','#0b6b3a'], sizes:['P','M','G','GG'], off:[], rate:4.9, rev:88, ph:'Brasil Retrô', tag:'EDIÇÃO RETRÔ' },
  { id:'p11', brand:'Nike', name:'Camiseta Dri-FIT Run Division', cat:'masculino', gender:'masc', price:179.90, was:229.90, flags:['sale'], colors:['#111','#c8202e','#1f6f4d','#fff'], sizes:['P','M','G','GG'], off:[], rate:4.6, rev:54, ph:'Camiseta Nike', tag:'ORIGINAL' },
  { id:'p12', brand:'Lacoste', name:'Bermuda Sport Tactel', cat:'masculino', gender:'masc', price:229.90, was:null, flags:['new'], colors:['#0b1f4d','#111','#0a3d2a'], sizes:['38','40','42','44','46'], off:[], rate:4.5, rev:22, ph:'Bermuda Lacoste', tag:'ORIGINAL' },
  { id:'p13', brand:'Zara', name:'Calça Cargo Streetwear', cat:'masculino', gender:'masc', price:299.90, was:399.90, flags:['sale','import'], colors:['#3a3226','#1b1b1b','#5a5347'], sizes:['38','40','42','44'], off:[], rate:4.8, rev:41, ph:'Cargo Zara', tag:'IMPORTADO' },
  { id:'p14', brand:'Nike', name:'Tênis Dunk Low Retro Panda', cat:'tenis', gender:'uni', price:799.90, was:999.90, flags:['sale','import'], colors:['#111','#fff'], sizes:['37','38','39','40','41','42','43'], off:['37'], rate:5.0, rev:163, ph:'Dunk Low', tag:'IMPORTADO' },
  { id:'p15', brand:'Zara', name:'Cropped Tricô Canelado', cat:'feminino', gender:'fem', price:159.90, was:199.90, flags:['sale','new'], colors:['#111','#caa','#8a1f2a','#fff'], sizes:['PP','P','M','G'], off:[], rate:4.7, rev:33, ph:'Cropped Zara', tag:'IMPORTADO' },
  { id:'p16', brand:'New Era', name:'Boné 9FORTY NY Yankees', cat:'acessorios', gender:'uni', price:189.90, was:249.90, flags:['sale','import'], colors:['#111','#0b1f4d','#5a5347'], sizes:['Único'], off:[], rate:4.8, rev:59, ph:'Boné New Era', tag:'IMPORTADO' },
];

/* ---------- Util ---------- */
const $  = (s, c=document) => c.querySelector(s);
const $$ = (s, c=document) => [...c.querySelectorAll(s)];
const byId = id => CATALOG.find(p => p.id === id);
const off = p => p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
const stars = r => { const f = Math.round(r); return '★★★★★'.slice(0, f) + '☆☆☆☆☆'.slice(0, 5 - f); };

function phMarkup(name, light=false) {
  return `<div class="ph ${light ? 'ph--light' : ''}"><div class="ph__big"><span class="name serif">${name}</span><span class="mono">foto do produto</span></div></div>`;
}

/* ---------- Carrinho (localStorage) ---------- */
const CART_KEY = 'alencar_cart_v1';
function getCart() { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; } }
function setCart(c) { localStorage.setItem(CART_KEY, JSON.stringify(c)); updateCartCount(); }
function cartCount() { return getCart().reduce((s, i) => s + i.qty, 0); }
function cartSubtotal() { return getCart().reduce((s, i) => { const p = byId(i.id); return s + (p ? p.price * i.qty : 0); }, 0); }

function addToCart(id, size, color, qty=1) {
  const cart = getCart();
  const key = id + '|' + (size||'') + '|' + (color||'');
  const ex = cart.find(i => i.key === key);
  if (ex) ex.qty += qty; else cart.push({ key, id, size: size||'Único', color: color||'', qty });
  setCart(cart);
  const p = byId(id);
  toast(`<b>${p.brand}</b> adicionado à sacola`);
  renderDrawer(); openDrawer();
}
function removeFromCart(key) { setCart(getCart().filter(i => i.key !== key)); renderDrawer(); renderCartPage && renderCartPage(); }
function changeQty(key, d) {
  const cart = getCart(); const it = cart.find(i => i.key === key); if (!it) return;
  it.qty += d; if (it.qty < 1) return removeFromCart(key);
  setCart(cart); renderDrawer(); renderCartPage && renderCartPage();
}
function updateCartCount() { $$('.js-cart-count').forEach(el => { const n = cartCount(); el.textContent = n; el.style.display = n ? 'grid' : 'none'; }); }

/* ---------- Toast ---------- */
function toast(html) {
  let wrap = $('.toast-wrap'); if (!wrap) { wrap = document.createElement('div'); wrap.className = 'toast-wrap'; document.body.appendChild(wrap); }
  const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = ICON.check + '<span>' + html + '</span>';
  wrap.appendChild(t); requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 350); }, 2600);
}

/* ---------- Drawer ---------- */
function openDrawer() { $('#cartDrawer')?.classList.add('open'); $('#drawerBack')?.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeDrawer() { $('#cartDrawer')?.classList.remove('open'); $('#drawerBack')?.classList.remove('open'); document.body.style.overflow = ''; }

function renderDrawer() {
  const body = $('#drawerBody'); const foot = $('#drawerFoot'); if (!body) return;
  const cart = getCart();
  if (!cart.length) {
    body.innerHTML = `<div class="drawer-empty">${ICON.bag.replace('20','46').replace('20','46')}<p style="margin-top:14px">Sua sacola está vazia.</p></div>`;
    foot.innerHTML = `<a href="categoria.html" class="btn btn--dark btn--block">Explorar produtos</a>`;
    return;
  }
  body.innerHTML = cart.map(i => { const p = byId(i.id); if (!p) return '';
    return `<div class="cart-line">
      <div class="cart-line__media">${phMarkup(p.ph)}</div>
      <div class="cart-line__info">
        <b>${p.brand}</b><p>${p.name}</p>
        <div class="cart-line__meta">Tam ${i.size}${i.color ? ' · ' : ''}<span style="display:inline-block;width:11px;height:11px;border-radius:50%;background:${i.color};vertical-align:middle;border:1px solid #0002"></span></div>
        <div class="qty"><button onclick="changeQty('${i.key}',-1)">−</button><span>${i.qty}</span><button onclick="changeQty('${i.key}',1)">+</button></div>
      </div>
      <div>
        <div class="cart-line__price">${BRL(p.price * i.qty)}</div>
        <button class="cart-line__rm" onclick="removeFromCart('${i.key}')">Remover</button>
      </div>
    </div>`; }).join('');
  const sub = cartSubtotal();
  foot.innerHTML = `
    <div class="ship-bar">${ICON.truck}<span>${sub >= 399 ? '<b>Frete grátis liberado!</b> Para todo o Brasil.' : `Faltam <b>${BRL(399 - sub)}</b> para <b>frete grátis</b>.`}</span></div>
    <div class="summary-row total"><span>Subtotal</span><span>${BRL(sub)}</span></div>
    <a href="carrinho.html" class="btn btn--red btn--block btn--lg" style="margin-top:14px">Finalizar compra ${ICON.arrow}</a>
    <button class="btn btn--ghost btn--block" style="margin-top:10px" onclick="closeDrawer()">Continuar comprando</button>`;
}

/* ---------- Card de produto ---------- */
function productCard(p) {
  const flagMap = { sale:`<span class="flag flag--sale">-${off(p)}%</span>`, new:'<span class="flag flag--new">Novidade</span>', import:'<span class="flag flag--import">Importado</span>' };
  const flags = p.flags.map(f => flagMap[f] || '').join('');
  return `<article class="product" data-id="${p.id}">
    <div class="product__media">
      ${phMarkup(p.ph)}
      <div class="product__flags">${flags}</div>
      <button class="product__fav" aria-label="Favoritar" onclick="toggleFav(this)">${ICON.heart}</button>
      <div class="product__quick"><button class="btn btn--dark btn--block" onclick="quickAdd('${p.id}')">${ICON.bagSm} Adicionar à sacola</button></div>
    </div>
    <div class="product__body">
      <div class="product__brand">${p.brand}</div>
      <h3 class="product__name"><a href="produto.html?id=${p.id}">${p.name}</a></h3>
      <div class="product__rate"><span class="stars">${stars(p.rate)}</span> ${p.rate.toFixed(1)} <span style="opacity:.6">(${p.rev})</span></div>
      <div class="product__price"><span class="now">${BRL(p.price)}</span>${p.was ? `<span class="was">${BRL(p.was)}</span><span class="off">-${off(p)}%</span>` : ''}</div>
      <div class="product__inst">ou 10x de <b>${BRL(p.price/10)}</b> sem juros</div>
    </div>
  </article>`;
}
function renderGrid(sel, list) { const el = $(sel); if (el) el.innerHTML = list.map(productCard).join(''); }
function toggleFav(btn) { btn.classList.toggle('on'); btn.innerHTML = btn.classList.contains('on') ? ICON.heartFill : ICON.heart; }
function quickAdd(id) { const p = byId(id); addToCart(id, p.sizes[Math.min(1,p.sizes.length-1)], p.colors[0]); }

/* ---------- Menu mobile ---------- */
function openMobile() { $('#mobileMenu')?.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeMobile() { $('#mobileMenu')?.classList.remove('open'); document.body.style.overflow = ''; }

/* ---------- Reveal on scroll ---------- */
function initReveal() {
  const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.reveal').forEach(el => io.observe(el));
}

/* ---------- Cupom newsletter ---------- */
function initCoupon() {
  const f = $('#couponForm'); if (!f) return;
  f.addEventListener('submit', e => { e.preventDefault();
    const note = $('#couponNote');
    if (note) note.innerHTML = `<span class="coupon-chip">${ICON.check} Seu cupom: <b style="letter-spacing:.12em">BEMVINDO10</b></span> &nbsp;enviado para seu e-mail.`;
    f.reset();
  });
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  renderDrawer();
  initReveal();
  initCoupon();
  $('#cartOpen') && $$('.js-cart-open').forEach(b => b.addEventListener('click', e => { e.preventDefault(); renderDrawer(); openDrawer(); }));
  $$('.js-cart-open').forEach(b => b.addEventListener('click', e => { e.preventDefault(); renderDrawer(); openDrawer(); }));
  $('#drawerBack')?.addEventListener('click', closeDrawer);
  $('#drawerClose')?.addEventListener('click', closeDrawer);
  $('#menuToggle')?.addEventListener('click', openMobile);
  $('#mobileClose')?.addEventListener('click', closeMobile);
  $$('.js-mobile-link').forEach(a => a.addEventListener('click', closeMobile));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeDrawer(); closeMobile(); } });
});
