// Product catalog scraped from theclosethub.co.zw
const PRODUCTS = [
  { id: "corteiz-skully", name: "Corteiz Micro Allstars Skully", price: 15, category: "accessories", image: "https://static.wixstatic.com/media/6e2d76_cfd2fad55ff64dfd901c754506d664bf~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_85/file.jpeg" },
  { id: "rhode-lip-case", name: "RHODE Lip Balm & Phone Case", price: 20, category: "accessories", image: "https://static.wixstatic.com/media/6e2d76_f93598a2cad64e458e9abe93d24cfd3f~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_85/file.jpeg" },
  { id: "nfl-vintage-jersey", name: "NFL Vintage Jersey", price: 25, category: "jerseys", image: "https://static.wixstatic.com/media/6e2d76_09dca788f68c4e6493ff5de4d1d4d0d5~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_85/file.jpeg" },
  { id: "black-tshirt", name: "Black T-Shirt", price: 15, category: "tees", image: "https://static.wixstatic.com/media/6e2d76_ecbaef5642d345028b6ad6cc9312b5ff~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_85/file.jpeg" },
  { id: "white-tshirt", name: "Plain White T-Shirt", price: 15, category: "tees", image: "https://static.wixstatic.com/media/6e2d76_3be4278e0a834ee2b3f7892ef2872b24~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_85/file.jpeg" },
  { id: "cropped-jacket", name: "Minimal Cropped Jacket", price: 50, category: "outerwear", image: "https://static.wixstatic.com/media/6e2d76_38b3546b3fdb46a0acdb080ef3af8965~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_85/file.jpeg" },
  { id: "diesel-belt", name: "Diesel Belt", price: 15, category: "accessories", image: "https://static.wixstatic.com/media/6e2d76_d59cae852f024aa1b933883e42996cbb~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_85/file.jpeg" },
  { id: "nike-p6000", name: "Nike P-6000", price: 40, category: "sneakers", image: "https://static.wixstatic.com/media/6e2d76_09cf7b876712490b9bd63c558e5fa02a~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_85/file.jpeg" },
  { id: "corteiz-am-honey", name: "Corteiz Air Max Honey Black", price: 40, category: "sneakers", image: "https://static.wixstatic.com/media/6e2d76_9f896fad07ca4c1f881cdfc7cc2bb4a2~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_85/file.jpeg" },
  { id: "corteiz-am-gutta", name: "Corteiz Air Max 95 Gutta Green", price: 40, category: "sneakers", image: "https://static.wixstatic.com/media/6e2d76_280f1955423042129366ede04a9aa183~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_85/file.jpeg" },
  { id: "nb-1906r", name: "NB 1906R", price: 35, category: "sneakers", image: "https://static.wixstatic.com/media/6e2d76_3134bdb5229d43bd8f1493b7ee9e52c3~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_85/file.jpeg" },
  { id: "vans-knu-skool", name: "Vans Knu Skool", price: 30, category: "sneakers", image: "https://static.wixstatic.com/media/6e2d76_13679d94efe84435b2a849151f5fa5cb~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_85/file.jpeg" },
  { id: "tank-top", name: "Tank Top — All Colors", price: 5, category: "tees", image: "https://static.wixstatic.com/media/6e2d76_a86b2a2d02414abebead7bdb79270219~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_85/file.jpeg" },
  { id: "cortez-tee-1", name: "Cortez T-Shirt — Olive", price: 15, category: "tees", image: "https://static.wixstatic.com/media/6e2d76_5ca3bc2b55ee40c5bfb19c8f033281d2~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_85/file.jpeg" },
  { id: "cortez-tee-2", name: "Cortez T-Shirt — Classic", price: 15, category: "tees", image: "https://static.wixstatic.com/media/6e2d76_06152826791046e381e7d0c0eb05257e~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_85/file.jpeg" },
  { id: "jordan-4s", name: "Jordan 4s", price: 40, category: "sneakers", image: "https://static.wixstatic.com/media/6e2d76_0a57ee1ed9ac492db87cc7b6b3a916e9~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_85/file.jpeg" },
  { id: "j4s-army-green", name: "Nike J4s Army Green", price: 40, category: "sneakers", image: "https://static.wixstatic.com/media/6e2d76_3e9d566f306b458a8f9c46d5362da908~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_85/file.jpeg" },
  { id: "workers-tee-2", name: "Workers T-Shirt — Heavyweight", price: 35, category: "tees", image: "https://static.wixstatic.com/media/6e2d76_1a0a539e8ea646d18b4913f0ffa51185~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_85/file.jpeg" },
  { id: "nb-1000", name: "New Balance 1000", price: 35, category: "sneakers", image: "https://static.wixstatic.com/media/6e2d76_33803a44c9bb4fc893abb1f31e111afe~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_85/file.jpeg" },
  { id: "workers-tee-1", name: "Workers T-Shirt — Cream", price: 15, category: "tees", image: "https://static.wixstatic.com/media/6e2d76_3923441ba0e54e8e9fc79ca0c56bc3fc~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_85/file.jpeg" },
  { id: "workers-tee-3", name: "Workers T-Shirt — Black", price: 15, category: "tees", image: "https://static.wixstatic.com/media/6e2d76_b8d858f0b14f43abbc02ebcca62a9ffd~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_85/file.jpeg" },
  { id: "nb-2000-velvet", name: "New Balance 2000 Brown Velvet", price: 35, category: "sneakers", image: "https://static.wixstatic.com/media/6e2d76_562c77ce1d874d4eacbc4a3dcc063fcf~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_85/file.jpeg" },
  { id: "nb-2000", name: "New Balance 2000", price: 35, category: "sneakers", image: "https://static.wixstatic.com/media/6e2d76_0c10e289c4d94899afeffb37bcc59fdc~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_85/file.jpeg" },
  { id: "j4s-brick", name: "Nike J4s Brick By Brick", price: 40, category: "sneakers", image: "https://static.wixstatic.com/media/6e2d76_32872febc5204e7183ac6d83e09e5be2~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_85/file.jpeg" },
];

function money(n) { return "US$" + n.toFixed(2); }

function productCard(p) {
  return `
    <a class="card" href="product.html?id=${p.id}">
      <div class="card__img-wrap">
        <img loading="lazy" src="${p.image}" alt="${p.name}">
        <span class="card__badge">${p.category}</span>
      </div>
      <div class="card__body">
        <h3 class="card__title">${p.name}</h3>
        <p class="card__price">${money(p.price)}</p>
      </div>
    </a>`;
}
