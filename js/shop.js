// Shop page: filter + sort
const state = { cats: new Set(), maxPrice: 100, sort: 'recommended' };

function render() {
  const grid = document.getElementById('shop-grid');
  const count = document.getElementById('shop-count');
  let items = PRODUCTS.filter(p =>
    (state.cats.size === 0 || state.cats.has(p.category)) &&
    p.price <= state.maxPrice
  );
  if (state.sort === 'price-asc') items.sort((a, b) => a.price - b.price);
  if (state.sort === 'price-desc') items.sort((a, b) => b.price - a.price);
  if (state.sort === 'name') items.sort((a, b) => a.name.localeCompare(b.name));
  count.textContent = `${items.length} product${items.length === 1 ? '' : 's'}`;
  grid.innerHTML = items.length ? items.map(productCard).join('') : '<p style="color:var(--muted);padding:48px 0">No products match your filters.</p>';
}

document.querySelectorAll('[data-cat]').forEach(cb => {
  cb.addEventListener('change', e => {
    if (e.target.checked) state.cats.add(e.target.value);
    else state.cats.delete(e.target.value);
    render();
  });
});

const price = document.getElementById('price-range');
const priceVal = document.getElementById('price-val');
price?.addEventListener('input', e => {
  state.maxPrice = +e.target.value;
  priceVal.textContent = 'US$' + state.maxPrice;
  render();
});

document.getElementById('sort-by')?.addEventListener('change', e => {
  state.sort = e.target.value; render();
});

// Pre-select if URL has ?cat=
const urlCat = new URLSearchParams(location.search).get('cat');
if (urlCat) {
  const cb = document.querySelector(`[data-cat][value="${urlCat}"]`);
  if (cb) { cb.checked = true; state.cats.add(urlCat); }
}

render();
