// Product detail page
const id = new URLSearchParams(location.search).get('id') || PRODUCTS[0].id;
const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];

document.title = `${product.name} — The Closet Hub`;
document.getElementById('pdp-title').textContent = product.name;
document.getElementById('pdp-price').textContent = 'US$' + product.price.toFixed(2);
document.getElementById('pdp-cat').textContent = product.category;
document.getElementById('pdp-main-img').src = product.image;
document.getElementById('pdp-main-img').alt = product.name;

// thumbs (reuse same image — single image per product from source)
const thumbs = document.getElementById('pdp-thumbs');
thumbs.innerHTML = [product.image].map((src, i) =>
  `<img src="${src}" alt="thumb" class="${i === 0 ? 'active' : ''}">`
).join('');

// size picker
let selectedSize = null;
document.querySelectorAll('.size-row button').forEach(b => {
  b.addEventListener('click', () => {
    document.querySelectorAll('.size-row button').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    selectedSize = b.textContent.trim();
  });
});

// qty
let qty = 1;
const qtyEl = document.getElementById('qty-val');
document.getElementById('qty-inc').addEventListener('click', () => { qty++; qtyEl.textContent = qty; });
document.getElementById('qty-dec').addEventListener('click', () => { if (qty > 1) { qty--; qtyEl.textContent = qty; } });

// add to cart
document.getElementById('add-to-cart').addEventListener('click', () => {
  if (!selectedSize) { toast('Please select a size'); return; }
  addToCart(product, { size: selectedSize, qty });
});

// related
const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
const relGrid = document.getElementById('related-grid');
if (relGrid) relGrid.innerHTML = (related.length ? related : PRODUCTS.slice(0, 4)).map(productCard).join('');
