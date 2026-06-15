// THE CLOSET HUB — shared interactions

// --- Mobile nav toggle ---
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('.nav');
hamburger?.addEventListener('click', () => nav.classList.toggle('open'));

// --- Countdown (announcement bar) ---
const cd = document.getElementById('countdown');
if (cd) {
  const end = new Date();
  end.setHours(23, 59, 59, 999);
  const tick = () => {
    const diff = Math.max(0, end - new Date());
    const h = String(Math.floor(diff / 3.6e6)).padStart(2, '0');
    const m = String(Math.floor((diff % 3.6e6) / 6e4)).padStart(2, '0');
    const s = String(Math.floor((diff % 6e4) / 1e3)).padStart(2, '0');
    cd.textContent = `${h}:${m}:${s}`;
  };
  tick(); setInterval(tick, 1000);
}

// --- Cart (localStorage) ---
const CART_KEY = 'tch_cart_v1';
const getCart = () => JSON.parse(localStorage.getItem(CART_KEY) || '[]');
const setCart = (c) => { localStorage.setItem(CART_KEY, JSON.stringify(c)); renderCart(); };

function addToCart(product, opts = {}) {
  const cart = getCart();
  const key = product.id + (opts.size ? `:${opts.size}` : '');
  const existing = cart.find(i => i.key === key);
  if (existing) { existing.qty += (opts.qty || 1); }
  else { cart.push({ key, id: product.id, name: product.name, price: product.price, image: product.image, size: opts.size || '', qty: opts.qty || 1 }); }
  setCart(cart);
  toast(`${product.name} added to cart`);
  openCart();
}

function removeFromCart(key) {
  setCart(getCart().filter(i => i.key !== key));
}

function renderCart() {
  const count = getCart().reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('.cart-count').forEach(el => { el.textContent = count; el.style.display = count ? 'grid' : 'none'; });

  const body = document.querySelector('.drawer__body');
  const totalEl = document.querySelector('.drawer__foot .total span:last-child');
  if (!body) return;
  const cart = getCart();
  if (!cart.length) { body.innerHTML = '<p class="cart-empty">Your cart is empty.</p>'; if (totalEl) totalEl.textContent = 'US$0.00'; return; }
  body.innerHTML = cart.map(i => `
    <div class="cart-item">
      <img src="${i.image}" alt="${i.name}">
      <div>
        <h4>${i.name}</h4>
        <p>${i.size ? 'Size: ' + i.size + ' · ' : ''}Qty: ${i.qty}</p>
        <button class="rm" data-rm="${i.key}">Remove</button>
      </div>
      <div><strong>US$${(i.price * i.qty).toFixed(2)}</strong></div>
    </div>`).join('');
  body.querySelectorAll('[data-rm]').forEach(b => b.addEventListener('click', () => removeFromCart(b.dataset.rm)));
  if (totalEl) totalEl.textContent = 'US$' + cart.reduce((s, i) => s + i.price * i.qty, 0).toFixed(2);
}

const drawer = document.querySelector('.drawer');
function openCart() { drawer?.classList.add('open'); }
function closeCart() { drawer?.classList.remove('open'); }
document.querySelector('[data-open-cart]')?.addEventListener('click', openCart);
document.querySelector('[data-close-cart]')?.addEventListener('click', closeCart);
document.querySelector('.drawer__overlay')?.addEventListener('click', closeCart);

// --- Toast ---
function toast(msg) {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(window.__toastT); window.__toastT = setTimeout(() => t.classList.remove('show'), 2200);
}

// --- Render featured grid on home ---
const featured = document.getElementById('featured-grid');
if (featured && typeof PRODUCTS !== 'undefined') {
  featured.innerHTML = PRODUCTS.slice(0, 8).map(productCard).join('');
}

renderCart();
