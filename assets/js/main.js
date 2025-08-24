/*
  main.js — all interactive behavior, no pricing
  Features:
  - Mobile nav toggle (hamburger)
  - Back-to-top button
  - WhatsApp helper links
  - Featured carousel rendering
  - Products grid with category + search filters (no price filter)
  - FAQ accordion
*/

// ====== Utilities ======
const qs = (s, el = document) => el.querySelector(s);
const qsa = (s, el = document) => [...el.querySelectorAll(s)];
const phoneFromBody = () => (document.body.dataset.whatsapp || "2348067379350");
const waLink = (text) => `https://wa.me/${phoneFromBody()}?text=${encodeURIComponent(text)}`;

// Minimal toast helper
const toast = (msg) => {
  const t = qs('#toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 1800);
};

// ====== Mobile nav ======
(function navInit(){
  const btn = qs('#hamburger');
  const nav = qs('#nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
})();

// ====== Cart System ======
(function cartSystem() {
  const btn = document.getElementById('cartBtn');
  const overlay = document.getElementById('cartOverlay');
  const closeBtn = document.getElementById('closeCart');
  const cartItemsEl = document.getElementById('cartItems');
  const cartCountEl = document.getElementById('cartCount');
  const checkoutBtn = document.getElementById('checkoutBtn');

  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
  }

  function renderCart() {
    cartItemsEl.innerHTML = cart.map(item => `
      <div class="cart-item" data-id="${item.id}">
        <img src="/${item.image}" alt="${item.name}">
        <div style="flex:1">
          <h4>${item.name}</h4>
          <div class="qty-controls">
            <button class="decrease">−</button>
            <span>${item.qty}</span>
            <button class="increase">+</button>
            <button class="remove">Remove</button>
          </div>
        </div>
      </div>
    `).join('') || `<p>Your cart is empty.</p>`;
    cartCountEl.textContent = cart.reduce((sum, i) => sum + i.qty, 0);
  }

  function addToCart(product) {
    const existing = cart.find(i => i.id === product.id);
    if (existing) existing.qty++;
    else cart.push({ ...product, qty: 1 });
    saveCart();
  }

  // Attach events to +/−/remove
  cartItemsEl.addEventListener('click', e => {
    const itemEl = e.target.closest('.cart-item');
    if (!itemEl) return;
    const id = itemEl.dataset.id;
    const item = cart.find(i => i.id === id);
    if (!item) return;

    if (e.target.classList.contains('increase')) {
      item.qty++;
    } else if (e.target.classList.contains('decrease')) {
      item.qty = Math.max(1, item.qty - 1);
    } else if (e.target.classList.contains('remove')) {
      cart = cart.filter(i => i.id !== id);
    }
    saveCart();
  });

  // Toggle cart overlay
  btn.addEventListener('click', () => overlay.classList.add('open'));
  closeBtn.addEventListener('click', () => overlay.classList.remove('open'));
  overlay.addEventListener('click', e => {
    if (e.target === overlay) overlay.classList.remove('open');
  });

  // Checkout → WhatsApp
  checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) return alert('Your cart is empty!');
    const msg = cart.map(i => `${i.name} (x${i.qty})`).join(', ');
    const url = waLink(`Hello, I would like to order: ${msg}`);
    window.open(url, '_blank');
  });

// Hook into product cards
document.addEventListener('click', e => {
  if (e.target.classList.contains('js-addcart')) {
    const card = e.target.closest('[data-id]');
    const id = card?.dataset.id;
    const product = PRODUCTS.find(p => p.id === id);
    if (product) {
      addToCart(product);
    }
  }
});


  renderCart();
})();

// ====== Back to top ======
(function backToTop(){
  const btn = qs('#backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) btn.classList.add('show');
    else btn.classList.remove('show');
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

// ====== WhatsApp buttons ======
(function whatsappInit(){
  const hero = qs('#heroWhatsapp');
  if (hero) hero.addEventListener('click', (e) => {
    e.preventDefault();
    const url = waLink('Hello Inibless Electrical Services! I need help choosing the right cable.');
    window.open(url, '_blank');
  });
})();

// ====== Catalog data (no prices) ======
const PRODUCTS = [
{ 
  id: 'armoured-wire',
  name: 'Armoured Electrical Cable',
  category: 'Armoured',
  image: 'assets/img/armound.jpg',
  specs: ['Steel Wire Armour', 'High Voltage Protection'] 
},
{ 
  id: 'building-wire',
  name: 'Building Wire (Copper)',
  category: 'Copper',
  image: 'assets/img/building-wire.jpg',
  specs: ['PVC Insulated', 'Single Core', 'For Indoor Wiring'] 
},
{ 
  id: 'flexible-wire',
  name: 'Flexible Copper Wire',
  category: 'Flexible',
  image: 'assets/img/fax.jpg',
  specs: ['Multi-stranded', 'PVC Insulated', 'For Household & Appliances'] 
},
{ 
  id: 'nonarmoured-pvc',
  name: 'Non-Armoured PVC Cable',
  category: 'Non-armoundCable',
  image: 'assets/img/non.jpg',
  specs: ['PVC Insulated', 'Lightweight', 'Indoor Use'] 
},

{ 
  id: 'wooden-drum',
  name: 'Wooden Drum (Bulk Cable Packaging)',
  category: 'Armoured',   // or 'Xlpe-Cable' if bulk XLPE cables
  image: 'assets/img/woodendrum.jpg',
  specs: ['For Bulk Supply', 'Reusable', 'Protects Cable'] 
},
{ 
  id: 'aac-overhead',
  name: 'All Aluminium Conductor (AAC) – Overhead Line',
  category: 'Aluminium',
  image: 'assets/img/aac.jpg',
  specs: ['Overhead Transmission', 'Lightweight', 'High Conductivity'] 
},

{ 
  id: 'single-core-nonsheathed',
  name: 'Single Core PVC Insulated Non-Sheathed Cable',
  category: 'Copper',
  image: 'assets/img/non-sheated.jpg',
  specs: ['PVC Insulated', 'Non-Sheathed', 'For Conduit Wiring']
},
{ 
  id: 'pvc-sheathed',
  name: 'PVC Sheathed Electrical Cable',
  category: 'Non-armoundCable',
  image: 'assets/img/pvc-sheated.jpg',
  specs: ['PVC Insulated', 'Sheathed', 'Durable for Indoor/Outdoor']
},
{ 
  id: 'hdcc-overhead',
  name: 'Hard Drawn Copper Conductor (HDCC) – BS 7884',
  category: 'Copper',
  image: 'assets/img/hdcc.jpg',
  specs: ['Overhead Transmission', 'BS 7884 Standard', 'High Strength Copper']
},
{ 
  id: 'bare-copper-trailing',
  name: 'Bare Copper Trailing Conductor for Furnace',
  category: 'Copper',
  image: 'assets/img/bare.jpg',
  specs: ['High Current Capacity', 'Bare Copper', 'For Steel Furnaces']
},
{ 
  id: 'flat-twin-threecore',
  name: 'Flat Twin & Flat Three Core PVC Cable',
  category: 'flattwin',
  image: 'assets/img/flat1.jpg',
  specs: ['PVC Insulated', 'PVC Sheathed', 'For Lighting & Sockets']
},
{ 
  id: 'flat-twin-earth',
  name: 'Flat Twin with Earth Continuity Conductor PVC Cable',
  category: 'flattwin',
  image: 'assets/img/flat2.jpg',
  specs: [
    'Twin + Earth Conductor',
    'PVC Insulated',
    'PVC Sheathed',
    'For Domestic & Commercial Wiring'
  ]
},
{ 
  id: 'flexible-single-multi',
  name: 'Single & Multicore Flexible Copper Cable',
  category: 'Flexible',
  image: 'assets/img/flex.jpg',
  specs: [
    'Stranded Copper Conductor',
    'Single & Multicore Options',
    'PVC Insulated',
    'For Appliances & Portable Devices'
  ]
},
{ 
  id: 'flexible-copper-unarmoured',
  name: 'Flexible Copper PVC Insulated, PVC Sheathed Cable (Unarmoured)',
  category: 'Flexible',
  image: 'assets/img/flex2.jpg',
  specs: [
    'Stranded Copper',
    'PVC Insulated & Sheathed',
    'Unarmoured',
    'Flexible for Indoor & Outdoor Use'
  ]
},
{ 
  id: 'aux-control-xlpe',
  name: 'PVC/XLPE Insulated, PVC Sheathed Auxiliary Control Cable',
  category: 'Xlpe-Cable',
  image: 'assets/img/xlpe.jpg',
  specs: [
    'Auxiliary / Control Cable',
    'PVC or XLPE Insulated',
    'PVC Sheathed',
    'For Panels & Industrial Control'
  ]
},
{ 
  id: 'coaxial-rg6',
  name: 'Coaxial Cable RG6 – Satellite & TV',
  category: 'CoaxialCable',
  image: 'assets/img/coaxial.jpg',
  specs: [
    'Central Copper Conductor',
    'Shielded with Braid/Foil',
    'Low Signal Loss',
    'For TV, Satellite & CCTV'
  ]
}];

// ====== Featured carousel ======
(function renderCarousel(){
  const wrap = qs('#carousel');
  if (!wrap) return;
  const featured = PRODUCTS.slice(0, 5);
  wrap.innerHTML = featured.map(p => cardHTML(p, true)).join('');

  // Simple scroll buttons
  const prev = qs('#carouselPrev');
  const next = qs('#carouselNext');
  if (prev && next) {
    const scrollBy = () => wrap.scrollBy({ left: wrap.clientWidth * 0.8, behavior: 'smooth' });
    prev.addEventListener('click', () => wrap.scrollBy({ left: -wrap.clientWidth * 0.8, behavior: 'smooth' }));
    next.addEventListener('click', scrollBy);
  }
})();

// ====== Products grid + filters (category + search only) ======
(function renderProducts(){
  const grid = qs('#productsGrid');
  if (!grid) return;
  const sel = qs('#filterCategory');
  const search = qs('#searchInput');

  const apply = () => {
    const category = sel?.value || '';
    const query = (search?.value || '').toLowerCase();
    const list = PRODUCTS.filter(p => (
      (!category || p.category === category) &&
      ( !query || p.name.toLowerCase().includes(query) || p.specs.join(' ').toLowerCase().includes(query) )
    ));
    grid.innerHTML = list.map(cardHTML).join('') || emptyHTML();
    attachCardEvents(grid);
  };

  sel?.addEventListener('change', apply);
  search?.addEventListener('input', apply);
  apply(); // initial render
})();

function emptyHTML(){
  return `<div class="card"><div class="card__title">No results</div><div class="card__meta">Try another category or search term.</div></div>`;
}

function cardHTML(p, compact = false){
  return `
    <article class="card" data-id="${p.id}">
     <img src="${p.image}" alt="${p.name}" loading="lazy" />

      <h3 class="card__title">${p.name}</h3>
      <div class="card__meta">${p.category} • ${p.specs.join(' • ')}</div>
      <div class="card__actions">
        <button class="btn btn--primary js-addcart">Add to Cart</button>
        <a class="btn btn--whatsapp js-wa" href="#">WhatsApp</a>
      </div>
    </article>`;
}

function attachCardEvents(scope = document){
  qsa('.js-enquire', scope).forEach(btn => btn.addEventListener('click', (e) => {
    const card = e.currentTarget.closest('[data-id]');
    const id = card?.dataset.id;
    const item = PRODUCTS.find(p => p.id === id);
    if (!item) return;
    toast(`Added to enquiry: ${item.name}`);
  }));

  qsa('.js-wa', scope).forEach(a => a.addEventListener('click', (e) => {
    e.preventDefault();
    const card = e.currentTarget.closest('[data-id]');
    const id = card?.dataset.id;
    const item = PRODUCTS.find(p => p.id === id);
    if (!item) return;
    const msg = `Hello Cable Store! I'm interested in: ${item.name}. Please advise availability.`;
    window.open(waLink(msg), '_blank');
  }));
}

// ====== FAQ accordion ======
(function faq(){
  qsa('.faq__item').forEach(item => {
    const q = qs('.faq__question', item);
    const ans = qs('.faq__answer', item);
    if (!q || !ans) return;
    q.addEventListener('click', () => {
      const expanded = q.getAttribute('aria-expanded') === 'true';
      q.setAttribute('aria-expanded', String(!expanded));
      ans.hidden = expanded;
    });
  });
})();
// ====== Theme Toggle ======
(function themeToggle() {
  const btn = document.getElementById('themeBtn');
  if (!btn) return;

  // Load saved preference or default to dark
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.body.classList.toggle('dark', savedTheme === 'dark');
  btn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

  // Change theme on click
  btn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    btn.textContent = isDark ? '☀️' : '🌙';
  });

  // Show first-time visitor notice
  if (!localStorage.getItem('visited')) {
    const notice = document.createElement('div');
    notice.className = 'theme-notice';
    notice.innerHTML = `
      <p>💡 You can switch between <strong>Light</strong> and <strong>Dark</strong> mode anytime!</p>
      <button id="closeNotice">Got it</button>
    `;
    document.body.appendChild(notice);

    document.getElementById('closeNotice').addEventListener('click', () => {
      notice.remove();
      localStorage.setItem('visited', 'true');
    });
  }
})();
