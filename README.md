# The Closet Hub — Redesign

Fashion Nova–inspired static redesign of [theclosethub.co.zw](https://www.theclosethub.co.zw/).
Pure HTML / CSS / vanilla JS — no build step, no framework.

## Run locally

Just open `index.html` in your browser. Or serve the folder with any static server:

```bash
# Python
python3 -m http.server 8080

# Node
npx serve .
```

Then visit http://localhost:8080.

## Deploy

Upload the entire folder to any static host:

- **Netlify** — drag-and-drop the folder onto app.netlify.com
- **Vercel** — `vercel deploy` from this folder
- **GitHub Pages** — push to a repo and enable Pages
- **cPanel / shared hosting** — upload via FTP to `public_html/`

## Pages

| File | Description |
|---|---|
| `index.html` | Home — hero, categories, trending grid, promo, lookbook |
| `shop.html` | Catalog — filterable / sortable product grid (24 products) |
| `product.html` | Product detail — `?id=<product-id>` |
| `about.html` | Brand story |
| `contact.html` | Contact form (uses `mailto:`) |

## Structure

```
closet-hub-redesign/
├── index.html
├── shop.html
├── product.html
├── about.html
├── contact.html
├── css/styles.css
└── js/
    ├── products.js   # Product catalog (24 items)
    ├── main.js       # Nav, cart drawer, countdown, toast
    ├── shop.js       # Filter + sort
    └── product.js    # PDP logic
```

## Cart

Cart is client-side only — stored in `localStorage` under the key `tch_cart_v1`.
"Checkout" is a placeholder — wire it to your payment provider (Stripe, Paynow, EcoCash, etc.).

## Customization

- Brand color → change `--accent` in `css/styles.css` (currently `#ff2e63`).
- Fonts → swap the Google Fonts link in each HTML `<head>`.
- Products → edit `js/products.js` (each item: `id`, `name`, `price`, `category`, `image`).
- Contact email → update `action="mailto:..."` in `contact.html` and the address in the footer.

## Credits

Product imagery hot-linked from the live `theclosethub.co.zw` Wix CDN.
Hero photography from the existing brand assets.
