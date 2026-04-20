// ═══════════════════════════════════════════════════════════════════
//  DATA LAYER
// ═══════════════════════════════════════════════════════════════════

const PRODUCTS_SEED = [
  {id:1,name:"Classic White Oversized Tee",category:"Men",price:890,salePrice:null,emoji:"👕",colors:["#ffffff","#1a1a1a","#8b7355"],sizes:["XS","S","M","L","XL"],stock:{XS:15,S:20,M:25,L:18,XL:10},isNew:true,isSale:false,description:"Our flagship oversized tee crafted from 100% premium Egyptian cotton. The relaxed silhouette offers effortless style with all-day comfort. Pre-washed for a perfectly broken-in feel from day one.",sold:120},
  {id:2,name:"Tailored Linen Blazer",category:"Men",price:3490,salePrice:null,emoji:"🧥",colors:["#c4b49a","#2d2d2d","#1a3040"],sizes:["S","M","L","XL"],stock:{S:8,M:12,L:9,XL:5},isNew:true,isSale:false,description:"A refined linen blazer with a modern slim cut. Features a notched lapel, two-button closure, and twin flap pockets. Ideal for both formal and smart-casual occasions.",sold:45},
  {id:3,name:"Slim Chino Pants",category:"Men",price:1590,salePrice:1190,emoji:"👖",colors:["#c4b49a","#2d2d2d","#1a4030"],sizes:["28","30","32","34","36"],stock:{28:10,30:15,32:20,34:12,36:6},isNew:false,isSale:true,description:"Classic slim-fit chino pants with a modern tapered leg. Made from stretch-cotton blend for superior comfort and mobility. Features a 5-pocket design with a clean finish.",sold:89},
  {id:4,name:"Merino Wool Crewneck",category:"Men",price:2190,salePrice:null,emoji:"👕",colors:["#c4b49a","#4a3020","#1a2a4a"],sizes:["XS","S","M","L","XL"],stock:{XS:5,S:12,M:15,L:10,XL:7},isNew:false,isSale:false,description:"Luxurious merino wool crewneck sweater with a ribbed collar, cuffs, and hem. Incredibly soft, naturally temperature-regulating, and odor-resistant.",sold:67},
  {id:5,name:"Cargo Utility Shorts",category:"Men",price:1290,salePrice:990,emoji:"🩳",colors:["#2d2d2d","#c4b49a","#4a3020"],sizes:["S","M","L","XL"],stock:{S:0,M:10,L:15,XL:8},isNew:false,isSale:true,description:"Functional cargo shorts with six pockets for maximum utility. Ripstop fabric construction ensures durability while the relaxed fit keeps you comfortable.",sold:134},
  {id:6,name:"Premium Denim Jacket",category:"Men",price:2890,salePrice:null,emoji:"🧥",colors:["#1a2a4a","#2d2d2d"],sizes:["S","M","L","XL"],stock:{S:7,M:14,L:11,XL:4},isNew:true,isSale:false,description:"Iconic denim jacket in heavyweight 14oz Japanese selvedge denim. Features contrast stitching, copper rivets, and two chest pockets with brass buttons.",sold:29},
  {id:7,name:"Silk Slip Dress",category:"Women",price:2490,salePrice:1890,emoji:"👗",colors:["#c4b49a","#1a1a1a","#d4a0a0"],sizes:["XS","S","M","L"],stock:{XS:8,S:12,M:10,L:6},isNew:true,isSale:true,description:"An elegant silk-blend slip dress with adjustable spaghetti straps and a bias-cut silhouette that drapes beautifully on the body. Versatile enough for day or evening.",sold:156},
  {id:8,name:"Cashmere Wrap Cardigan",category:"Women",price:3290,salePrice:null,emoji:"🧣",colors:["#c4b49a","#d4a0a0","#1a1a1a"],sizes:["XS","S","M","L","XL"],stock:{XS:4,S:9,M:11,L:7,XL:3},isNew:false,isSale:false,description:"Ultra-soft cashmere wrap cardigan with a tie belt and deep V-neckline. This versatile piece layers beautifully and transitions seamlessly from office to evening.",sold:72},
  {id:9,name:"High-Rise Wide Leg Trousers",category:"Women",price:1890,salePrice:null,emoji:"👖",colors:["#2d2d2d","#c4b49a","#d4a0a0"],sizes:["XS","S","M","L"],stock:{XS:10,S:16,M:14,L:8},isNew:true,isSale:false,description:"Sophisticated wide-leg trousers with a high rise waist for a flattering silhouette. Tailored in a fluid fabric blend that moves elegantly with every step.",sold:98},
  {id:10,name:"Ribbed Bodysuit",category:"Women",price:990,salePrice:750,emoji:"👙",colors:["#ffffff","#1a1a1a","#c4b49a"],sizes:["XS","S","M","L"],stock:{XS:12,S:18,M:15,L:9},isNew:false,isSale:true,description:"Fitted ribbed bodysuit with a scoop neck and snap closure at the bottom. The stretchy rib fabric provides a second-skin fit that stays perfectly tucked.",sold:210},
  {id:11,name:"Floral Midi Skirt",category:"Women",price:1490,salePrice:null,emoji:"👗",colors:["#d4a0a0","#c4b49a"],sizes:["XS","S","M","L"],stock:{XS:6,S:12,M:10,L:5},isNew:true,isSale:false,description:"Romantic floral midi skirt in lightweight chiffon with a tiered silhouette. Features an elasticated waist and a flowing A-line shape.",sold:88},
  {id:12,name:"Structured Crop Blazer",category:"Women",price:2690,salePrice:1990,emoji:"🧥",colors:["#1a1a1a","#c4b49a"],sizes:["XS","S","M","L"],stock:{XS:0,S:0,M:5,L:3},isNew:false,isSale:true,description:"A sharp, structured crop blazer with peaked lapels and a single-button closure. Padded shoulders and a fitted waist create a powerful silhouette.",sold:61},
  {id:13,name:"Leather Belt",category:"Accessories",price:790,salePrice:null,emoji:"🪢",colors:["#2d2d2d","#4a3020"],sizes:["S","M","L"],stock:{S:20,M:25,L:18},isNew:false,isSale:false,description:"Full-grain leather belt with a brushed silver buckle. Vegetable-tanned and hand-stitched for exceptional durability and a refined finish.",sold:145},
  {id:14,name:"Wool Bucket Hat",category:"Accessories",price:1190,salePrice:890,emoji:"🪖",colors:["#2d2d2d","#c4b49a","#1a2a4a"],sizes:["S/M","L/XL"],stock:{"S/M":15,"L/XL":12},isNew:true,isSale:true,description:"Packable wool bucket hat with a tonal embroidered logo. Soft and structured, this hat shields you from the sun while elevating any outfit.",sold:76},
  {id:15,name:"Canvas Tote Bag",category:"Accessories",price:890,salePrice:null,emoji:"👜",colors:["#c4b49a","#1a1a1a"],sizes:["One Size"],stock:{"One Size":30},isNew:false,isSale:false,description:"Heavy-duty canvas tote bag with leather handles and a zippered interior pocket. Spacious enough for daily essentials with a structure that holds its shape.",sold:192},
  {id:16,name:"Silk Scarf",category:"Accessories",price:1390,salePrice:990,emoji:"🧣",colors:["#d4a0a0","#c4b49a","#1a2a4a"],sizes:["One Size"],stock:{"One Size":22},isNew:false,isSale:true,description:"Luxurious 100% mulberry silk scarf with a hand-rolled hem. Printed with an exclusive VELVRA geometric motif. Can be worn as a headscarf, neckerchief, or bag accessory.",sold:83},
  {id:17,name:"Minimalist Watch",category:"Accessories",price:4890,salePrice:null,emoji:"⌚",colors:["#c4b49a","#2d2d2d"],sizes:["One Size"],stock:{"One Size":8},isNew:true,isSale:false,description:"Automatic mechanical watch with a 40mm stainless steel case and sapphire crystal glass. A Swiss-inspired movement with 42-hour power reserve.",sold:22},
  {id:18,name:"Linen Short Sleeve Shirt",category:"Men",price:1390,salePrice:null,emoji:"👔",colors:["#ffffff","#c4b49a","#1a3040"],sizes:["XS","S","M","L","XL"],stock:{XS:8,S:15,M:18,L:12,XL:6},isNew:true,isSale:false,description:"Breathable pure linen short-sleeve shirt with a relaxed fit and spread collar. Perfect for warm weather, this shirt gets softer with every wash.",sold:55},
  {id:19,name:"Knit Midi Dress",category:"Women",price:2190,salePrice:1590,emoji:"👗",colors:["#1a1a1a","#d4a0a0"],sizes:["XS","S","M","L"],stock:{XS:5,S:10,M:8,L:4},isNew:false,isSale:true,description:"A figure-flattering knit midi dress with long sleeves and a subtle ribbed texture. The mock-neck design adds a refined touch to this versatile wardrobe staple.",sold:79},
  {id:20,name:"Polarized Sunglasses",category:"Accessories",price:2490,salePrice:null,emoji:"🕶️",colors:["#2d2d2d","#c4b49a"],sizes:["One Size"],stock:{"One Size":14},isNew:true,isSale:false,description:"Italian-designed polarized sunglasses with a lightweight titanium frame and UV400 lenses. Includes a premium leather case and cleaning cloth.",sold:38},
];

let ALL_PRODUCTS = [];
let ALL_USERS = [];
let ALL_ORDERS = [];

async function initDB() {
  try {
    const [pRes, uRes, oRes] = await Promise.all([
      fetch('api/products.php'),
      fetch('api/users.php'),
      fetch('api/orders.php')
    ]);
    ALL_PRODUCTS = await pRes.json();
    ALL_USERS = await uRes.json();
    ALL_ORDERS = await oRes.json();
  } catch(e) {
    console.error('API Error:', e);
  }
}

function getProducts() { return ALL_PRODUCTS; }
function setProducts(p) { ALL_PRODUCTS = p; }
function getUsers() { return ALL_USERS; }
function setUsers(u) { ALL_USERS = u; }
function getOrders() { return ALL_ORDERS; }
function setOrders(o) { ALL_ORDERS = o; }
function getCart() { return JSON.parse(localStorage.getItem('vlv_cart') || '[]'); }
function setCart(c) { localStorage.setItem('vlv_cart', JSON.stringify(c)); updateCartBadge(); }
function getSession() { return JSON.parse(localStorage.getItem('vlv_session') || 'null'); }
function setSession(s) { localStorage.setItem('vlv_session', JSON.stringify(s)); }
function getWishlist() { return JSON.parse(localStorage.getItem('vlv_wishlist') || '[]'); }
function setWishlist(w) { localStorage.setItem('vlv_wishlist', JSON.stringify(w)); }

let currentPage = 'home';
let currentProductId = null;
let currentOrderId = null;
let checkoutStep = 1;
let checkoutData = {};
let productsFilter = { category: null, sizes: [], priceMax: 5000, inStock: false };
let productsSort = 'default';
let currentPage_num = 1;
const PRODUCTS_PER_PAGE = 9;

// ═══════════════════════════════════════════════════════════════════
//  NAVIGATION
// ═══════════════════════════════════════════════════════════════════

function navigate(page, data) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.getElementById('main-footer').style.display = (page === 'admin') ? 'none' : '';
  currentPage = page;
  window.scrollTo(0, 0);
  if (page === 'home') renderHome();
  if (page === 'products') renderProducts();
  if (page === 'cart') renderCart();
  if (page === 'auth') renderAuth(data || 'login');
  if (page === 'checkout') renderCheckout();
  if (page === 'account') renderAccount();
  if (page === 'admin') renderAdmin();
  if (page === 'tracking') renderTracking();
  renderNavUser();
}

function navigateProducts(cat) {
  productsFilter = { category: cat || null, sizes: [], priceMax: 5000, inStock: false };
  currentPage_num = 1;
  navigate('products');
  if (cat) {
    document.getElementById('products-title').textContent = cat + "'s Collection";
    document.getElementById('products-subtitle').textContent = 'Premium ' + cat.toLowerCase() + ' clothing';
  } else {
    document.getElementById('products-title').textContent = 'All Products';
    document.getElementById('products-subtitle').textContent = 'Discover our full collection';
  }
}

function navigateSale() {
  productsFilter = { category: null, sizes: [], priceMax: 5000, inStock: false, saleOnly: true };
  currentPage_num = 1;
  navigate('products');
  document.getElementById('products-title').textContent = 'Sale Items';
  document.getElementById('products-subtitle').textContent = 'Up to 50% off — while stocks last';
}

function navigateToProduct(id) {
  currentProductId = id;
  navigate('detail');
  renderProductDetail(id);
}

function navigateTracking(orderId) {
  navigate('tracking');
  if (orderId) {
    document.getElementById('tracking-input').value = orderId;
    doTracking();
  }
}

// ═══════════════════════════════════════════════════════════════════
//  AUTH
// ═══════════════════════════════════════════════════════════════════

function renderNavUser() {
  const sess = getSession();
  const area = document.getElementById('nav-user-area');
  if (sess) {
    area.innerHTML = `
    <div class="dropdown">
      <div class="nav-user" onclick="toggleDropdown('user-dd')">
        <div class="avatar">${sess.name.charAt(0).toUpperCase()}</div>
        <span style="font-size:13px;max-width:80px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${sess.name.split(' ')[0]}</span>
        <i class="fas fa-chevron-down" style="font-size:10px;color:var(--text-dim)"></i>
      </div>
      <div class="dropdown-menu" id="user-dd">
        ${sess.role==='admin'||sess.role==='warehouse'||sess.role==='delivery'?`<div class="dropdown-item" onclick="closeDropdowns();navigate('admin')"><i class="fas fa-tachometer-alt"></i>Dashboard</div><div class="dropdown-divider"></div>`:``}
        <div class="dropdown-item" onclick="closeDropdowns();navigate('account')"><i class="fas fa-user"></i>My Account</div>
        <div class="dropdown-item" onclick="closeDropdowns();navigate('account');switchAccount('orders')"><i class="fas fa-box"></i>My Orders</div>
        <div class="dropdown-item" onclick="closeDropdowns();navigate('tracking')"><i class="fas fa-truck"></i>Track Order</div>
        <div class="dropdown-divider"></div>
        <div class="dropdown-item" onclick="doLogout()" style="color:var(--danger)"><i class="fas fa-sign-out-alt" style="color:var(--danger)"></i>Sign Out</div>
      </div>
    </div>`;
  } else {
    area.innerHTML = `<button class="btn btn-primary btn-sm" onclick="navigate('auth')">Sign In</button>`;
  }
}

function toggleDropdown(id) {
  const dd = document.getElementById(id);
  if (!dd) return;
  const isOpen = dd.classList.contains('open');
  closeDropdowns();
  if (!isOpen) dd.classList.add('open');
}

function closeDropdowns() {
  document.querySelectorAll('.dropdown-menu').forEach(d => d.classList.remove('open'));
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('.dropdown')) closeDropdowns();
});

function renderAuth(mode) {
  const c = document.getElementById('auth-form-container');
  if (mode === 'login') {
    c.innerHTML = `
    <div class="auth-subtitle">Welcome back to VELVRA</div>
    <button class="social-btn" onclick="toast('Social login simulated','info')"><i class="fab fa-google"></i> Continue with Google</button>
    <div class="or-divider">or sign in with email</div>
    <div id="auth-error" class="alert alert-danger hidden" style="margin-bottom:12px;"></div>
    <div class="form-group"><label>Email</label><input class="input" id="login-email" type="email" placeholder="you@example.com"></div>
    <div class="form-group"><label>Password</label><input class="input" id="login-pw" type="password" placeholder="••••••••" onkeydown="if(event.key==='Enter')doLogin()"></div>
    <button class="btn btn-primary btn-full mt-2" onclick="doLogin()">Sign In <i class="fas fa-arrow-right"></i></button>
    <div class="auth-switch">Don't have an account? <a onclick="renderAuth('register')">Register</a></div>
    <div style="margin-top:16px;padding:12px;background:rgba(201,169,110,0.05);border:1px solid rgba(201,169,110,0.15);border-radius:8px;font-size:12px;color:var(--text-dim);">
      <strong style="color:var(--gold)">Demo accounts:</strong><br>
      Customer: any email / any password (auto-registers)<br>
      Admin: admin@velvra.com / admin123<br>
      Warehouse: warehouse@velvra.com / wh123<br>
      Delivery: delivery@velvra.com / del123
    </div>`;
  } else {
    c.innerHTML = `
    <div class="auth-subtitle">Create your VELVRA account</div>
    <div id="auth-error" class="alert alert-danger hidden" style="margin-bottom:12px;"></div>
    <div class="form-row">
      <div class="form-group"><label>First Name</label><input class="input" id="reg-fn" placeholder="John"></div>
      <div class="form-group"><label>Last Name</label><input class="input" id="reg-ln" placeholder="Doe"></div>
    </div>
    <div class="form-group"><label>Email</label><input class="input" id="reg-email" type="email" placeholder="you@example.com"></div>
    <div class="form-group"><label>Phone</label><input class="input" id="reg-phone" placeholder="09XXXXXXXXX"></div>
    <div class="form-group"><label>Password</label><input class="input" id="reg-pw" type="password" placeholder="Min. 6 characters"></div>
    <div class="form-group"><label>Confirm Password</label><input class="input" id="reg-pw2" type="password"></div>
    <button class="btn btn-primary btn-full mt-2" onclick="doRegister()">Create Account <i class="fas fa-arrow-right"></i></button>
    <div class="auth-switch">Already have an account? <a onclick="renderAuth('login')">Sign In</a></div>`;
  }
}

async function doLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pw = document.getElementById('login-pw').value;
  if (!email || !pw) { showAuthError('Please fill in all fields.'); return; }
  try {
    const res = await fetch('api/users.php?action=login', {
      method:'POST',
      body: JSON.stringify({ action: 'login', email, password: pw })
    });
    const data = await res.json();
    if (data.status === 'success') {
      setSession(data.user);
      toast('Welcome back, ' + data.user.name.split(' ')[0] + '!', 'success');
      renderNavUser();
      const returnTo = sessionStorage.getItem('vlv_return') || 'home';
      sessionStorage.removeItem('vlv_return');
      navigate(returnTo);
    } else {
      showAuthError(data.message || 'Login failed');
    }
  } catch(e) { showAuthError('Network error'); }
}

async function doRegister() {
  const fn = document.getElementById('reg-fn').value.trim();
  const ln = document.getElementById('reg-ln').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const phone = document.getElementById('reg-phone').value.trim();
  const pw = document.getElementById('reg-pw').value;
  const pw2 = document.getElementById('reg-pw2').value;
  if (!fn||!ln||!email||!pw) { showAuthError('Please fill in all required fields.'); return; }
  if (pw !== pw2) { showAuthError('Passwords do not match.'); return; }
  if (pw.length < 6) { showAuthError('Password must be at least 6 characters.'); return; }
  try {
    const res = await fetch('api/users.php?action=register', {
      method:'POST',
      body: JSON.stringify({ action: 'register', email, password: pw, name: fn+' '+ln, phone, role: 'customer' })
    });
    const data = await res.json();
    if (data.status === 'success') {
      setSession(data.user);
      renderNavUser();
      toast('Account created! Welcome to VELVRA!', 'success');
      const returnTo = sessionStorage.getItem('vlv_return') || 'home';
      sessionStorage.removeItem('vlv_return');
      navigate(returnTo);
    } else {
      showAuthError(data.message || 'Registration failed');
    }
  } catch(e) { showAuthError('Network error'); }
}

function showAuthError(msg) {
  const el = document.getElementById('auth-error');
  if (el) { el.textContent = msg; el.classList.remove('hidden'); }
}

function doLogout() {
  localStorage.removeItem('vlv_session');
  localStorage.removeItem('vlv_cart');
  renderNavUser();
  updateCartBadge();
  toast('You have been signed out.', 'info');
  navigate('home');
}

function requireLogin(returnTo) {
  if (!getSession()) {
    sessionStorage.setItem('vlv_return', returnTo || 'home');
    navigate('auth', 'login');
    toast('Please sign in to continue.', 'warning');
    return false;
  }
  return true;
}

// ═══════════════════════════════════════════════════════════════════
//  PRODUCTS
// ═══════════════════════════════════════════════════════════════════

function renderHome() {
  const products = getProducts();
  const featured = products.filter(p=>p.isNew||p.sold>50).slice(0,8);
  const newest = products.filter(p=>p.isNew).slice(0,8);
  document.getElementById('featured-products').innerHTML = featured.map(p => productCard(p)).join('');
  document.getElementById('new-arrivals').innerHTML = newest.map(p => productCard(p)).join('');
  updateCartBadge();
}

function productCard(p) {
  const hasStock = Object.values(p.stock).some(v => v > 0);
  const badgeHTML = p.isSale ? '<span class="product-badge product-badge-sale">SALE</span>' :
    (p.isNew ? '<span class="product-badge product-badge-new">NEW</span>' : '') +
    (!hasStock ? '<span class="product-badge product-badge-oos">SOLD OUT</span>' : '');
  const price = p.salePrice ?
    `<span class="product-price-current">₱${p.salePrice.toLocaleString()}</span><span class="product-price-old">₱${p.price.toLocaleString()}</span>` :
    `<span class="product-price-current">₱${p.price.toLocaleString()}</span>`;
  const dots = p.colors.slice(0,4).map(c=>`<div class="color-dot" style="background:${c}"></div>`).join('');
  return `
  <div class="product-card" onclick="navigateToProduct(${p.id})">
    <div class="product-img">
      <div class="product-img-display">${p.emoji}</div>
      <div class="product-badges">${badgeHTML}</div>
      <div class="product-actions-hover">
        <button class="product-action-btn cart" onclick="event.stopPropagation();quickAddToCart(${p.id})" title="Add to Cart"><i class="fas fa-shopping-bag"></i></button>
        <button class="product-action-btn wish" onclick="event.stopPropagation();toggleWishlist(${p.id})" title="Wishlist"><i class="fas fa-heart"></i></button>
      </div>
    </div>
    <div class="product-info">
      <div class="product-cat">${p.category}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-price">${price}</div>
      <div class="product-colors">${dots}</div>
    </div>
  </div>`;
}

function renderProducts() {
  let products = getProducts();
  // Update filter counts
  document.getElementById('fc-all').textContent = products.length;
  document.getElementById('fc-men').textContent = products.filter(p=>p.category==='Men').length;
  document.getElementById('fc-women').textContent = products.filter(p=>p.category==='Women').length;
  document.getElementById('fc-acc').textContent = products.filter(p=>p.category==='Accessories').length;

  // Size filter
  const allSizes = [...new Set(products.flatMap(p=>Object.keys(p.stock)))];
  const sfEl = document.getElementById('size-filter');
  sfEl.innerHTML = allSizes.slice(0,12).map(s=>`<div class="size-btn ${productsFilter.sizes.includes(s)?'active':''}" onclick="toggleSizeFilter('${s}',this)">${s}</div>`).join('');

  // Sync checkboxes with filter state
  if (productsFilter.category === 'Men') { document.getElementById('f-men').checked = true; document.getElementById('f-all').checked = false; }
  else if (productsFilter.category === 'Women') { document.getElementById('f-women').checked = true; document.getElementById('f-all').checked = false; }
  else if (productsFilter.category === 'Accessories') { document.getElementById('f-acc').checked = true; document.getElementById('f-all').checked = false; }
  else { document.getElementById('f-all').checked = true; document.getElementById('f-men').checked = false; document.getElementById('f-women').checked = false; document.getElementById('f-acc').checked = false; }

  applyFilters();
}

function toggleSizeFilter(size, el) {
  if (productsFilter.sizes.includes(size)) {
    productsFilter.sizes = productsFilter.sizes.filter(s=>s!==size);
    el.classList.remove('active');
  } else {
    productsFilter.sizes.push(size);
    el.classList.add('active');
  }
  applyFilters();
}

function applyFilters() {
  let products = getProducts();
  // Category
  const fAll = document.getElementById('f-all').checked;
  const fMen = document.getElementById('f-men').checked;
  const fWomen = document.getElementById('f-women').checked;
  const fAcc = document.getElementById('f-acc').checked;
  if (fAll) productsFilter.category = null;
  else if (fMen) productsFilter.category = 'Men';
  else if (fWomen) productsFilter.category = 'Women';
  else if (fAcc) productsFilter.category = 'Accessories';

  if (productsFilter.category) products = products.filter(p=>p.category===productsFilter.category);
  if (productsFilter.saleOnly) products = products.filter(p=>p.isSale||p.salePrice);
  // Price
  productsFilter.priceMax = parseInt(document.getElementById('price-range').value);
  products = products.filter(p=>(p.salePrice||p.price)<=productsFilter.priceMax);
  // In stock
  if (document.getElementById('f-instock').checked) products = products.filter(p=>Object.values(p.stock).some(v=>v>0));
  // Size
  if (productsFilter.sizes.length > 0) products = products.filter(p=>productsFilter.sizes.some(s=>s in p.stock && p.stock[s]>0));
  // Sort
  products = sortArr(products, productsSort);
  // Pagination
  const total = products.length;
  const totalPages = Math.ceil(total / PRODUCTS_PER_PAGE);
  const start = (currentPage_num - 1) * PRODUCTS_PER_PAGE;
  const paged = products.slice(start, start + PRODUCTS_PER_PAGE);
  document.getElementById('product-count-label').textContent = total + ' products';
  document.getElementById('product-grid').innerHTML = paged.map(p=>productCard(p)).join('');
  const noEl = document.getElementById('no-products');
  noEl.classList.toggle('hidden', total > 0);
  document.getElementById('product-grid').classList.toggle('hidden', total === 0);
  // Pagination buttons
  const pg = document.getElementById('pagination');
  pg.innerHTML = '';
  if (totalPages > 1) {
    if (currentPage_num > 1) pg.innerHTML += `<button class="page-btn" onclick="goPage(${currentPage_num-1})"><i class="fas fa-chevron-left"></i></button>`;
    for (let i=1;i<=totalPages;i++) pg.innerHTML += `<button class="page-btn ${i===currentPage_num?'active':''}" onclick="goPage(${i})">${i}</button>`;
    if (currentPage_num < totalPages) pg.innerHTML += `<button class="page-btn" onclick="goPage(${currentPage_num+1})"><i class="fas fa-chevron-right"></i></button>`;
  }
}

function goPage(n) { currentPage_num = n; applyFilters(); window.scrollTo(0, 200); }
function sortProducts(v) { productsSort = v; applyFilters(); }
function clearFilters() {
  productsFilter = { category: null, sizes: [], priceMax: 5000, inStock: false };
  document.getElementById('f-all').checked = true; ['f-men','f-women','f-acc','f-instock'].forEach(id=>document.getElementById(id).checked=false);
  document.getElementById('price-range').value = 5000; document.getElementById('pr-max').textContent = '5000';
  renderProducts();
}

function sortArr(arr, mode) {
  return [...arr].sort((a,b)=>{
    if (mode==='price-asc') return (a.salePrice||a.price)-(b.salePrice||b.price);
    if (mode==='price-desc') return (b.salePrice||b.price)-(a.salePrice||a.price);
    if (mode==='newest') return b.isNew - a.isNew;
    if (mode==='bestselling') return b.sold - a.sold;
    return a.id - b.id;
  });
}

// ═══════════════════════════════════════════════════════════════════
//  PRODUCT DETAIL
// ═══════════════════════════════════════════════════════════════════

let selectedSize = null, selectedColor = 0, selectedQty = 1;

function renderProductDetail(id) {
  const products = getProducts();
  const p = products.find(pr=>pr.id===id);
  if (!p) return;
  selectedSize = null; selectedColor = 0; selectedQty = 1;
  document.getElementById('detail-breadcrumb-cat').textContent = p.category;
  document.getElementById('detail-breadcrumb-name').textContent = p.name;

  // Gallery
  document.getElementById('detail-thumbs').innerHTML = [p.emoji,'👁️','📦','🔍'].map((e,i)=>`<div class="thumb ${i===0?'active':''}" onclick="selectThumb(this,'${e}')">${e}</div>`).join('');
  document.getElementById('detail-main-img').textContent = p.emoji;

  // Info
  const hasStock = Object.values(p.stock).some(v=>v>0);
  const priceHTML = p.salePrice ?
    `<span class="detail-price">₱${p.salePrice.toLocaleString()}</span><span class="detail-price-old">₱${p.price.toLocaleString()}</span>` :
    `<span class="detail-price">₱${p.price.toLocaleString()}</span>`;
  const stockClass = !hasStock ? 'out' : Object.values(p.stock).some(v=>v>0&&v<=5) ? 'low' : 'in';
  const stockText = !hasStock ? 'Out of Stock' : stockClass==='low' ? 'Low Stock' : 'In Stock';
  const savePct = p.salePrice ? Math.round((1-p.salePrice/p.price)*100) : 0;
  document.getElementById('detail-info').innerHTML = `
    <div class="detail-brand">VELVRA</div>
    <div class="detail-name">${p.name}</div>
    <div style="display:flex;align-items:center;gap:12px;">
      <div class="detail-stars">${'★'.repeat(4)}☆</div>
      <span style="font-size:12px;color:var(--text-dim)">(${p.sold} sold)</span>
      ${p.isSale||p.salePrice?`<span class="badge badge-danger">-${savePct}% OFF</span>`:''}
    </div>
    <div style="display:flex;align-items:baseline;gap:12px;">${priceHTML}</div>
    <div class="stock-indicator"><div class="stock-dot ${stockClass}"></div><span style="font-size:12px;color:var(--text-dim)">${stockText}</span></div>
    <div>
      <div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:var(--text-dim);margin-bottom:10px;">Select Color</div>
      <div class="color-selector">${p.colors.map((c,i)=>`<div class="color-opt ${i===0?'selected':''}" style="background:${c}" onclick="selectColor(${i},this)"></div>`).join('')}</div>
    </div>
    <div>
      <div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:var(--text-dim);margin-bottom:10px;">Select Size</div>
      <div class="size-selector">${Object.entries(p.stock).map(([sz,qty])=>`<div class="size-opt ${qty===0?'oos':''}" onclick="selectDetailSize('${sz}',this,${qty})">${sz}</div>`).join('')}</div>
    </div>
    <div>
      <div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:var(--text-dim);margin-bottom:10px;">Quantity</div>
      <div class="qty-control">
        <button class="qty-btn" onclick="changeQty(-1)">−</button>
        <input class="qty-input" id="detail-qty" value="1" type="number" min="1">
        <button class="qty-btn" onclick="changeQty(1)">+</button>
      </div>
    </div>
    <div class="detail-actions">
      <button class="btn btn-primary btn-lg" style="flex:1" onclick="addToCartDetail(${p.id})" id="atc-btn" ${!hasStock?'disabled style="opacity:.5;cursor:not-allowed"':''}>
        <i class="fas fa-shopping-bag"></i> ${hasStock?'Add to Cart':'Out of Stock'}
      </button>
      <button class="btn btn-outline" onclick="toggleWishlist(${p.id})" style="padding:14px"><i class="fas fa-heart"></i></button>
    </div>
    <div style="display:flex;gap:16px;font-size:12px;color:var(--text-dim);padding-top:8px;">
      <span><i class="fas fa-shield-alt" style="color:var(--gold)"></i> Secure Checkout</span>
      <span><i class="fas fa-undo" style="color:var(--gold)"></i> 30-Day Returns</span>
      <span><i class="fas fa-truck" style="color:var(--gold)"></i> Free over ₱2,000</span>
    </div>`;

  document.getElementById('tab-desc').textContent = p.description;

  // Related
  const related = getProducts().filter(pr=>pr.category===p.category&&pr.id!==p.id).slice(0,4);
  document.getElementById('related-products').innerHTML = related.map(r=>productCard(r)).join('');
}

function selectThumb(el, emoji) {
  document.querySelectorAll('.thumb').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('detail-main-img').textContent = emoji;
}

function selectDetailSize(sz, el, qty) {
  if (qty === 0) return;
  document.querySelectorAll('.size-opt').forEach(s=>s.classList.remove('selected'));
  el.classList.add('selected');
  selectedSize = sz;
}

function selectColor(i, el) {
  document.querySelectorAll('.color-opt').forEach(c=>c.classList.remove('selected'));
  el.classList.add('selected');
  selectedColor = i;
}

function changeQty(d) {
  const input = document.getElementById('detail-qty');
  let v = parseInt(input.value) + d;
  if (v < 1) v = 1;
  input.value = v;
  selectedQty = v;
}

function switchTab(tab, el) {
  document.querySelectorAll('.detail-tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  ['tab-desc','tab-size-guide','tab-shipping'].forEach(id=>document.getElementById(id).classList.add('hidden'));
  document.getElementById('tab-'+tab).classList.remove('hidden');
}

// ═══════════════════════════════════════════════════════════════════
//  CART
// ═══════════════════════════════════════════════════════════════════

function quickAddToCart(id) {
  const p = getProducts().find(pr=>pr.id===id);
  if (!p) return;
  const firstSize = Object.entries(p.stock).find(([s,q])=>q>0);
  if (!firstSize) { toast('This item is out of stock.','warning'); return; }
  addToCart({ productId: id, size: firstSize[0], color: 0, qty: 1 });
}

function addToCartDetail(id) {
  if (!selectedSize) { toast('Please select a size first.', 'warning'); return; }
  addToCart({ productId: id, size: selectedSize, color: selectedColor, qty: selectedQty });
}

function addToCart(item) {
  const p = getProducts().find(pr=>pr.id===item.productId);
  if (!p) return;
  const stock = p.stock[item.size] || 0;
  const cart = getCart();
  const existing = cart.find(c=>c.productId===item.productId&&c.size===item.size);
  const currentQty = existing ? existing.qty : 0;
  if (currentQty + item.qty > stock) { toast('Not enough stock available.','warning'); return; }
  if (existing) existing.qty += item.qty;
  else cart.push({ ...item, cartId: Date.now() });
  setCart(cart);
  toast(`${p.name} added to cart!`, 'success');
}

function updateCartBadge() {
  const cart = getCart();
  const total = cart.reduce((s,c)=>s+c.qty,0);
  const badge = document.getElementById('cart-count');
  if (badge) { badge.textContent = total; badge.classList.toggle('hidden', total===0); }
}

function renderCart() {
  const cart = getCart();
  const products = getProducts();
  const c = document.getElementById('cart-content');
  document.getElementById('cart-item-count').textContent = cart.length > 0 ? `(${cart.length} items)` : '';
  if (cart.length === 0) {
    c.innerHTML = `<div class="empty-state"><div class="empty-icon">🛍️</div><div class="empty-title">Your cart is empty</div><div class="empty-sub">Discover our latest collection and add something you love.</div><button class="btn btn-primary" onclick="navigateProducts()">Continue Shopping</button></div>`;
    return;
  }
  let subtotal = 0;
  const itemsHTML = cart.map(item => {
    const p = products.find(pr=>pr.id===item.productId);
    if (!p) return '';
    const price = p.salePrice || p.price;
    subtotal += price * item.qty;
    return `
    <div class="cart-item">
      <div class="cart-thumb">${p.emoji}</div>
      <div class="cart-info">
        <div class="cart-name">${p.name}</div>
        <div class="cart-meta">Size: ${item.size} · Color: ${item.color+1}</div>
        <div class="cart-price">₱${(price*item.qty).toLocaleString()}</div>
      </div>
      <div class="cart-actions">
        <div class="qty-control">
          <button class="qty-btn" onclick="updateCartQty(${item.cartId},-1)">−</button>
          <input class="qty-input" value="${item.qty}" onchange="setCartQty(${item.cartId},this.value)" style="width:40px">
          <button class="qty-btn" onclick="updateCartQty(${item.cartId},1)">+</button>
        </div>
        <button class="btn btn-danger btn-icon btn-sm" onclick="removeFromCart(${item.cartId})"><i class="fas fa-trash"></i></button>
      </div>
    </div>`;
  }).join('');
  const shipping = subtotal >= 2000 ? 0 : 150;
  const total = subtotal + shipping;
  c.innerHTML = `
  <div style="display:grid;grid-template-columns:1fr 340px;gap:32px;align-items:start;">
    <div class="card" style="overflow:hidden">${itemsHTML}</div>
    <div class="summary-box">
      <div style="font-size:16px;font-weight:600;color:var(--white);margin-bottom:16px;">Order Summary</div>
      <div class="summary-row"><span class="label">Subtotal</span><span>₱${subtotal.toLocaleString()}</span></div>
      <div class="summary-row"><span class="label">Shipping</span><span>${shipping===0?'<span style="color:var(--success)">FREE</span>':'₱150'}</span></div>
      ${subtotal<2000&&subtotal>0?`<div style="font-size:12px;color:var(--text-dim);margin-top:-6px;">Add ₱${(2000-subtotal).toLocaleString()} more for free shipping</div>`:''}
      <div class="summary-row total"><span>Total</span><span style="color:var(--gold)">₱${total.toLocaleString()}</span></div>
      <button class="btn btn-primary btn-full mt-2" style="margin-top:16px" onclick="startCheckout()"><i class="fas fa-lock"></i> Secure Checkout</button>
      <button class="btn btn-outline btn-full" style="margin-top:8px" onclick="navigateProducts()">Continue Shopping</button>
    </div>
  </div>`;
}

function updateCartQty(cartId, d) {
  const cart = getCart();
  const item = cart.find(c=>c.cartId===cartId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + d);
  setCart(cart);
  renderCart();
}

function setCartQty(cartId, val) {
  const cart = getCart();
  const item = cart.find(c=>c.cartId===cartId);
  if (!item) return;
  item.qty = Math.max(1, parseInt(val)||1);
  setCart(cart);
  renderCart();
}

function removeFromCart(cartId) {
  const cart = getCart().filter(c=>c.cartId!==cartId);
  setCart(cart);
  renderCart();
  toast('Item removed from cart.','info');
}

function startCheckout() {
  if (getCart().length === 0) { toast('Your cart is empty.','warning'); return; }
  if (!requireLogin('checkout')) return;
  checkoutStep = 1;
  checkoutData = {};
  navigate('checkout');
}

// ═══════════════════════════════════════════════════════════════════
//  CHECKOUT
// ═══════════════════════════════════════════════════════════════════

function renderCheckout() {
  const sess = getSession();
  if (!sess) { navigate('auth'); return; }
  [1,2,3].forEach(n=>{
    const el = document.getElementById('step-'+n);
    el.className = 'step ' + (n===checkoutStep?'active':n<checkoutStep?'done':'');
  });
  [1,2].forEach(n=>{
    const el = document.getElementById('line-'+n);
    el.className = 'step-line ' + (n<checkoutStep?'done':'');
  });
  const body = document.getElementById('checkout-body');
  const cart = getCart();
  const products = getProducts();
  let subtotal = 0;
  cart.forEach(item=>{const p=products.find(pr=>pr.id===item.productId);if(p)subtotal+=(p.salePrice||p.price)*item.qty;});
  const shipping = subtotal >= 2000 ? 0 : 150;
  const total = subtotal + shipping;

  if (checkoutStep === 1) {
    const saved = sess.address || {};
    body.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 300px;gap:32px;align-items:start;">
      <div class="card p-3">
        <div style="font-size:16px;font-weight:600;color:var(--white);margin-bottom:20px;"><i class="fas fa-map-marker-alt" style="color:var(--gold);margin-right:8px;"></i>Shipping Address</div>
        <div class="form-row">
          <div class="form-group"><label>First Name</label><input class="input" id="sh-fn" value="${saved.fn||sess.name.split(' ')[0]||''}"></div>
          <div class="form-group"><label>Last Name</label><input class="input" id="sh-ln" value="${saved.ln||sess.name.split(' ')[1]||''}"></div>
        </div>
        <div class="form-group"><label>Phone</label><input class="input" id="sh-phone" value="${saved.phone||sess.phone||''}"></div>
        <div class="form-group"><label>Street Address</label><input class="input" id="sh-street" value="${saved.street||''}" placeholder="House number, street name"></div>
        <div class="form-row">
          <div class="form-group"><label>City</label><input class="input" id="sh-city" value="${saved.city||''}"></div>
          <div class="form-group"><label>Province</label><input class="input" id="sh-province" value="${saved.province||''}"></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>ZIP Code</label><input class="input" id="sh-zip" value="${saved.zip||''}"></div>
          <div class="form-group"><label>Country</label><input class="input" id="sh-country" value="${saved.country||'Philippines'}"></div>
        </div>
        <div class="form-group"><label>Order Notes (Optional)</label><input class="input" id="sh-notes" placeholder="Any special instructions..."></div>
      </div>
      <div class="summary-box">
        <div style="font-size:15px;font-weight:600;color:var(--white);margin-bottom:12px;">Cart Summary</div>
        ${cart.map(item=>{const p=products.find(pr=>pr.id===item.productId);return p?`<div style="display:flex;justify-content:space-between;font-size:12px;padding:6px 0;border-bottom:1px solid var(--border)"><span style="color:var(--text-dim)">${p.name.substring(0,22)}... ×${item.qty}</span><span>₱${((p.salePrice||p.price)*item.qty).toLocaleString()}</span></div>`:''}).join('')}
        <div class="summary-row" style="margin-top:8px"><span class="label">Subtotal</span><span>₱${subtotal.toLocaleString()}</span></div>
        <div class="summary-row"><span class="label">Shipping</span><span>${shipping===0?'FREE':'₱150'}</span></div>
        <div class="summary-row total"><span>Total</span><span style="color:var(--gold)">₱${total.toLocaleString()}</span></div>
      </div>
    </div>
    <div style="margin-top:20px;display:flex;gap:12px">
      <button class="btn btn-outline" onclick="navigate('cart')"><i class="fas fa-arrow-left"></i> Back to Cart</button>
      <button class="btn btn-primary" onclick="proceedToPayment()">Continue to Payment <i class="fas fa-arrow-right"></i></button>
    </div>`;
  }

  if (checkoutStep === 2) {
    body.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 300px;gap:32px;align-items:start;">
      <div class="card p-3">
        <div style="font-size:16px;font-weight:600;color:var(--white);margin-bottom:20px;"><i class="fas fa-credit-card" style="color:var(--gold);margin-right:8px;"></i>Payment Method</div>
        <div class="payment-opt ${checkoutData.payment==='cod'?'selected':''}" onclick="selectPayment('cod')">
          <input type="radio" name="pay" ${checkoutData.payment==='cod'?'checked':''}>
          <div style="font-size:20px">💵</div>
          <div><div style="font-weight:600;font-size:13px">Cash on Delivery</div><div style="font-size:12px;color:var(--text-dim)">Pay when your order arrives</div></div>
        </div>
        <div class="payment-opt ${checkoutData.payment==='gcash'?'selected':''}" onclick="selectPayment('gcash')">
          <input type="radio" name="pay" ${checkoutData.payment==='gcash'?'checked':''}>
          <div style="font-size:20px">📱</div>
          <div><div style="font-weight:600;font-size:13px">GCash</div><div style="font-size:12px;color:var(--text-dim)">Pay via GCash mobile wallet</div></div>
        </div>
        <div class="payment-opt ${checkoutData.payment==='card'?'selected':''}" onclick="selectPayment('card')">
          <input type="radio" name="pay" ${checkoutData.payment==='card'?'checked':''}>
          <div style="font-size:20px">💳</div>
          <div><div style="font-weight:600;font-size:13px">Credit / Debit Card</div><div style="font-size:12px;color:var(--text-dim)">Visa, Mastercard, JCB</div></div>
        </div>
        ${checkoutData.payment==='card'?`
        <div style="margin-top:16px;padding-top:16px;border-top:1px solid var(--border);">
          <div class="form-group"><label>Card Number</label><input class="input" placeholder="1234 5678 9012 3456"></div>
          <div class="form-row">
            <div class="form-group"><label>Expiry</label><input class="input" placeholder="MM/YY"></div>
            <div class="form-group"><label>CVV</label><input class="input" placeholder="123"></div>
          </div>
        </div>`:''}
      </div>
      <div class="summary-box">
        <div style="font-size:14px;font-weight:600;color:var(--white);margin-bottom:8px;">Shipping to:</div>
        <div style="font-size:13px;color:var(--text-dim);margin-bottom:16px;">${checkoutData.address?.fn||''} ${checkoutData.address?.ln||''}<br>${checkoutData.address?.street||''}, ${checkoutData.address?.city||''}<br>${checkoutData.address?.province||''} ${checkoutData.address?.zip||''}</div>
        <div class="summary-row total"><span>Total</span><span style="color:var(--gold)">₱${total.toLocaleString()}</span></div>
      </div>
    </div>
    <div style="margin-top:20px;display:flex;gap:12px">
      <button class="btn btn-outline" onclick="checkoutStep=1;renderCheckout()"><i class="fas fa-arrow-left"></i> Back</button>
      <button class="btn btn-primary" onclick="proceedToReview()">Review Order <i class="fas fa-arrow-right"></i></button>
    </div>`;
  }

  if (checkoutStep === 3) {
    const addr = checkoutData.address || {};
    body.innerHTML = `
    <div class="card p-3" style="max-width:640px;margin:0 auto;">
      <div style="font-size:16px;font-weight:600;color:var(--white);margin-bottom:20px;"><i class="fas fa-clipboard-check" style="color:var(--gold);margin-right:8px;"></i>Review Your Order</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:20px;">
        <div><div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:var(--text-dim);margin-bottom:6px;">Shipping Address</div>
          <div style="font-size:13px;">${addr.fn||''} ${addr.ln||''}</div>
          <div style="font-size:13px;color:var(--text-dim)">${addr.street||''}<br>${addr.city||''}, ${addr.province||''} ${addr.zip||''}<br>${addr.country||''}</div>
        </div>
        <div><div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:var(--text-dim);margin-bottom:6px;">Payment Method</div>
          <div style="font-size:13px;">${{cod:'Cash on Delivery',gcash:'GCash',card:'Credit/Debit Card'}[checkoutData.payment]||'—'}</div>
        </div>
      </div>
      <div style="border-top:1px solid var(--border);padding-top:16px;margin-bottom:16px;">
        ${cart.map(item=>{
          const p=products.find(pr=>pr.id===item.productId);
          if(!p) return '';
          return `<div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border);">
            <div style="width:44px;height:44px;background:var(--dark);border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:20px">${p.emoji}</div>
            <div style="flex:1"><div style="font-size:13px;">${p.name}</div><div style="font-size:12px;color:var(--text-dim)">Size: ${item.size} · Qty: ${item.qty}</div></div>
            <div style="color:var(--gold);font-weight:600;">₱${((p.salePrice||p.price)*item.qty).toLocaleString()}</div>
          </div>`;
        }).join('')}
      </div>
      <div class="summary-row"><span class="label">Subtotal</span><span>₱${subtotal.toLocaleString()}</span></div>
      <div class="summary-row"><span class="label">Shipping</span><span>${shipping===0?'FREE':'₱150'}</span></div>
      <div class="summary-row total" style="font-size:18px;padding-top:12px;"><span>Total</span><span style="color:var(--gold)">₱${total.toLocaleString()}</span></div>
      <button class="btn btn-primary btn-full btn-lg" style="margin-top:24px;" onclick="placeOrder()"><i class="fas fa-check"></i> Confirm & Place Order</button>
    </div>
    <div style="margin-top:16px;display:flex;gap:12px">
      <button class="btn btn-outline" onclick="checkoutStep=2;renderCheckout()"><i class="fas fa-arrow-left"></i> Back</button>
    </div>`;
  }
}

function selectPayment(method) {
  checkoutData.payment = method;
  renderCheckout();
}

function proceedToPayment() {
  const fn=document.getElementById('sh-fn').value.trim(),ln=document.getElementById('sh-ln').value.trim(),
        street=document.getElementById('sh-street').value.trim(),city=document.getElementById('sh-city').value.trim();
  if (!fn||!ln||!street||!city) { toast('Please fill in all required fields.','warning'); return; }
  checkoutData.address = {
    fn:document.getElementById('sh-fn').value,ln:document.getElementById('sh-ln').value,
    phone:document.getElementById('sh-phone').value,street:document.getElementById('sh-street').value,
    city:document.getElementById('sh-city').value,province:document.getElementById('sh-province').value,
    zip:document.getElementById('sh-zip').value,country:document.getElementById('sh-country').value,
    notes:document.getElementById('sh-notes').value
  };
  // Save address to user
  const sess = getSession();
  const users = getUsers();
  const idx = users.findIndex(u=>u.id===sess.id);
  if (idx>=0) { users[idx].address = checkoutData.address; setUsers(users); }
  checkoutStep = 2;
  checkoutData.payment = checkoutData.payment || 'cod';
  renderCheckout();
}

function proceedToReview() {
  if (!checkoutData.payment) { toast('Please select a payment method.','warning'); return; }
  checkoutStep = 3;
  renderCheckout();
}

async function placeOrder() {
  const sess = getSession();
  if (!sess) { navigate('auth'); return; }
  const cart = getCart();
  const products = getProducts();
  if (cart.length === 0) { toast('Your cart is empty.','warning'); return; }

  let stockOK = true;
  cart.forEach(item => {
    const p = products.find(pr=>pr.id===item.productId);
    if (!p || !p.stock[item.size] || p.stock[item.size] < item.qty) { stockOK = false; }
  });
  if (!stockOK) { toast('Some items ran out of stock. Please review your cart.','danger'); navigate('cart'); return; }

  // Deduct stock via API
  const upPromises = cart.map(item => {
    const p = products.find(pr=>pr.id===item.productId);
    p.stock[item.size] -= item.qty;
    p.sold = (p.sold||0) + item.qty;
    return fetch('api/products.php', { method:'PUT', body: JSON.stringify({ id: p.id, stock: p.stock, sold: p.sold, stockOnly: true }) });
  });
  await Promise.all(upPromises);

  let subtotal = 0;
  cart.forEach(item=>{const p=products.find(pr=>pr.id===item.productId);if(p)subtotal+=(p.salePrice||p.price)*item.qty;});
  const shipping = subtotal>=2000?0:150;

  const orderId = 'VLV-' + Math.floor(100000 + Math.random()*900000);
  const order = {
    id: orderId, userId: sess.id, userName: sess.name, userEmail: sess.email,
    items: cart.map(item=>{
      const p=products.find(pr=>pr.id===item.productId);
      return {...item, productName:p?.name, emoji:p?.emoji, price:p?.salePrice||p?.price};
    }),
    address: checkoutData.address, payment: checkoutData.payment,
    subtotal, shipping, total: subtotal+shipping,
    status: 'Pending',
    statusHistory: [{status:'Pending',time:new Date().toISOString(),note:'Order placed by customer'}],
    createdAt: new Date().toISOString(),
  };

  try {
    await fetch('api/orders.php', { method: 'POST', body: JSON.stringify(order) });
    getOrders().push(order);
  } catch(e) {
    console.error('Failed to create order on server', e);
  }

  setCart([]);
  updateCartBadge();

  currentOrderId = orderId;

  // Render confirmation summary
  setTimeout(() => {
    document.getElementById('confirm-order-id').textContent = orderId;
    document.getElementById('confirm-summary').innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;font-size:13px;">
        <div><strong style="color:var(--text)">Shipping to:</strong><br><span style="color:var(--text-dim)">${order.address?.fn||''} ${order.address?.ln||''}<br>${order.address?.city||''}</span></div>
        <div><strong style="color:var(--text)">Payment:</strong><br><span style="color:var(--text-dim)">${{cod:'Cash on Delivery',gcash:'GCash',card:'Credit Card'}[order.payment]||order.payment}</span></div>
        <div><strong style="color:var(--text)">Items:</strong><br><span style="color:var(--text-dim)">${order.items.length} item(s)</span></div>
        <div><strong style="color:var(--text)">Total:</strong><br><span style="color:var(--gold);font-size:16px;font-weight:600;">₱${order.total.toLocaleString()}</span></div>
      </div>`;
  }, 50);
  navigate('order-confirmed');
}

// ═══════════════════════════════════════════════════════════════════
//  ORDER TRACKING
// ═══════════════════════════════════════════════════════════════════

const ORDER_STAGES = ['Pending','Confirmed','Processing','Packed','Shipped','Out for Delivery','Delivered'];
const STAGE_ICONS = ['⏳','✅','⚙️','📦','🚚','🏃','🎉'];

function renderTracking() {
  document.getElementById('tracking-result').innerHTML = '';
}

function doTracking() {
  const id = document.getElementById('tracking-input').value.trim().toUpperCase();
  if (!id) { toast('Please enter an Order ID.','warning'); return; }
  const order = getOrders().find(o=>o.id===id);
  const el = document.getElementById('tracking-result');
  if (!order) {
    el.innerHTML = `<div class="alert alert-danger"><i class="fas fa-exclamation-circle"></i> Order <strong>${id}</strong> not found. Please check the ID and try again.</div>`;
    return;
  }
  const stageIdx = ORDER_STAGES.indexOf(order.status);
  const progressHTML = ORDER_STAGES.map((s,i)=>`
    <div class="track-step">
      <div class="track-dot ${i<stageIdx?'done':i===stageIdx?'current':'pending'}">${i<=stageIdx?'✓':i+1}</div>
      <div class="track-label ${i<=stageIdx?'done':''}">${s}</div>
    </div>`).join(`<div style="flex:1;height:3px;background:${0<stageIdx?'var(--gold)':'var(--border)'};margin-top:-20px;z-index:0;"></div>`);

  const histHTML = order.statusHistory.map((h,i)=>`
    <div class="timeline-item">
      <div class="timeline-dot ${i<order.statusHistory.length-1?'done':'current'}"><i class="fas fa-check" style="font-size:8px"></i></div>
      <div class="timeline-title">${h.status}</div>
      <div class="timeline-meta">${new Date(h.time).toLocaleString()} ${h.note?'· '+h.note:''}</div>
    </div>`).join('');

  el.innerHTML = `
  <div class="card" style="overflow:hidden">
    <div style="padding:24px;background:linear-gradient(135deg,rgba(201,169,110,0.08),transparent);border-bottom:1px solid var(--border);">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <div>
          <div style="font-family:'Pacifico';font-size:24px;letter-spacing:3px;color:var(--gold)">${order.id}</div>
          <div style="font-size:12px;color:var(--text-dim)">Placed ${new Date(order.createdAt).toLocaleDateString()}</div>
        </div>
        <span class="badge ${getStatusBadge(order.status)}">${order.status}</span>
      </div>
    </div>
    <div style="padding:32px;">
      <div style="margin-bottom:40px;">
        <div style="font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:var(--text-dim);margin-bottom:20px;">Tracking Progress</div>
        <div style="display:flex;align-items:flex-start;justify-content:space-between;position:relative;">
          <div style="position:absolute;top:16px;left:16px;right:16px;height:3px;background:var(--border);z-index:0;"></div>
          <div style="position:absolute;top:16px;left:16px;height:3px;width:${stageIdx===0?'0':stageIdx/(ORDER_STAGES.length-1)*100+'%'};background:var(--gold);z-index:1;transition:width .5s;"></div>
          ${ORDER_STAGES.map((s,i)=>`
          <div class="track-step" style="z-index:2">
            <div class="track-dot ${i<stageIdx?'done':i===stageIdx?'current':''}">${i<stageIdx?'<i class="fas fa-check" style="font-size:10px"></i>':STAGE_ICONS[i]}</div>
            <div class="track-label ${i<=stageIdx?'done':''}">${s}</div>
          </div>`).join('')}
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:32px;">
        <div>
          <div style="font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:var(--text-dim);margin-bottom:16px;">Status History</div>
          <div class="tracking-timeline">${histHTML}</div>
        </div>
        <div>
          <div style="font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:var(--text-dim);margin-bottom:16px;">Order Details</div>
          ${order.items.map(item=>`<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border)">
            <span style="font-size:22px">${item.emoji||'📦'}</span>
            <div style="flex:1"><div style="font-size:13px">${item.productName}</div><div style="font-size:12px;color:var(--text-dim)">Size: ${item.size} × ${item.qty}</div></div>
            <div style="color:var(--gold);font-size:13px;font-weight:600">₱${(item.price*item.qty).toLocaleString()}</div>
          </div>`).join('')}
          <div style="margin-top:12px;display:flex;justify-content:space-between;font-size:14px;font-weight:600;color:var(--white)"><span>Total</span><span style="color:var(--gold)">₱${order.total.toLocaleString()}</span></div>
          <div style="margin-top:16px;padding:12px;background:var(--dark);border-radius:8px;font-size:12px;color:var(--text-dim);">
            <strong style="color:var(--text)">Shipping to:</strong><br>
            ${order.address?.fn||''} ${order.address?.ln||''}, ${order.address?.street||''}, ${order.address?.city||''}, ${order.address?.province||''}
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

function getStatusBadge(s) {
  const map = {Pending:'badge-muted',Confirmed:'badge-info',Processing:'badge-warning',Packed:'badge-warning',Shipped:'badge-info','Out for Delivery':'badge-info',Delivered:'badge-success'};
  return map[s]||'badge-muted';
}

// ═══════════════════════════════════════════════════════════════════
//  ACCOUNT
// ═══════════════════════════════════════════════════════════════════

function renderAccount() {
  const sess = getSession();
  if (!sess) { navigate('auth'); return; }
  document.getElementById('account-user-card').innerHTML = `
    <div style="width:44px;height:44px;border-radius:50%;background:var(--gold);display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:700;color:var(--black);flex-shrink:0">${sess.name.charAt(0)}</div>
    <div><div style="font-weight:600;font-size:14px;color:var(--white)">${sess.name}</div><div style="font-size:12px;color:var(--text-dim)">${sess.email}</div></div>`;
  renderMyOrders();
  renderProfileForm();
  renderWishlist();
}

function switchAccount(section, el) {
  document.querySelectorAll('.account-section').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.account-nav-item').forEach(n=>n.classList.remove('active'));
  document.getElementById('acct-'+section).classList.add('active');
  if (el) el.classList.add('active');
}

function renderMyOrders() {
  const sess = getSession();
  const orders = getOrders().filter(o=>o.userId===sess.id).reverse();
  const el = document.getElementById('my-orders-list');
  if (!orders.length) {
    el.innerHTML = `<div class="empty-state" style="padding:40px"><div class="empty-icon">📦</div><div class="empty-title">No orders yet</div><div class="empty-sub">Start shopping to see your orders here</div><button class="btn btn-primary" onclick="navigateProducts()">Shop Now</button></div>`;
    return;
  }
  el.innerHTML = orders.map(o=>`
  <div class="card" style="padding:16px 20px;margin-bottom:12px;">
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
      <div>
        <div style="font-family:'Pacifico';font-size:18px;letter-spacing:2px;color:var(--gold)">${o.id}</div>
        <div style="font-size:12px;color:var(--text-dim)">${new Date(o.createdAt).toLocaleDateString()} · ${o.items.length} item(s)</div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;">
        <span class="badge ${getStatusBadge(o.status)}">${o.status}</span>
        <span style="color:var(--gold);font-weight:600;">₱${o.total.toLocaleString()}</span>
      </div>
    </div>
    <div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">
      ${o.items.slice(0,4).map(i=>`<div style="background:var(--dark);border-radius:4px;padding:2px 8px;font-size:11px;color:var(--text-dim)">${i.emoji||'📦'} ${i.productName?.substring(0,18)||''}</div>`).join('')}
    </div>
    <div style="margin-top:12px;display:flex;gap:8px;">
      <button class="btn btn-outline btn-sm" onclick="navigateTracking('${o.id}')"><i class="fas fa-truck"></i> Track</button>
    </div>
  </div>`).join('');
}

function renderProfileForm() {
  const sess = getSession();
  document.getElementById('profile-form').innerHTML = `
  <div class="card p-3" style="max-width:480px;">
    <div class="form-row">
      <div class="form-group"><label>First Name</label><input class="input" id="pf-fn" value="${sess.name.split(' ')[0]||''}"></div>
      <div class="form-group"><label>Last Name</label><input class="input" id="pf-ln" value="${sess.name.split(' ').slice(1).join(' ')||''}"></div>
    </div>
    <div class="form-group"><label>Email</label><input class="input" id="pf-email" value="${sess.email||''}" readonly style="opacity:.6"></div>
    <div class="form-group"><label>Phone</label><input class="input" id="pf-phone" value="${sess.phone||''}"></div>
    <hr class="divider">
    <div style="font-size:13px;font-weight:600;margin-bottom:16px;color:var(--white)">Change Password</div>
    <div class="form-group"><label>Current Password</label><input class="input" id="pf-cpw" type="password" placeholder="Enter current password"></div>
    <div class="form-group"><label>New Password</label><input class="input" id="pf-npw" type="password" placeholder="Min. 6 characters"></div>
    <button class="btn btn-primary" onclick="saveProfile()">Save Changes</button>
  </div>`;
}

async function saveProfile() {
  const sess = getSession();
  const fn = document.getElementById('pf-fn').value.trim();
  const ln = document.getElementById('pf-ln').value.trim();
  const phone = document.getElementById('pf-phone').value.trim();
  const cpw = document.getElementById('pf-cpw').value;
  const npw = document.getElementById('pf-npw').value;
  const users = getUsers();
  const idx = users.findIndex(u=>u.id===sess.id);
  if (idx<0) return;

  if (cpw && npw) {
    if (users[idx].password !== cpw) { toast('Current password is incorrect.','danger'); return; }
    if (npw.length < 6) { toast('New password must be at least 6 characters.','warning'); return; }
    try {
      await fetch('api/users.php?action=update_password', { method: 'POST', body: JSON.stringify({ id: sess.id, password: npw }) });
      users[idx].password = npw;
    } catch(e) { }
  }

  const newName = fn + (ln?' '+ln:'');
  try {
    await fetch('api/users.php?action=update_profile', { method: 'POST', body: JSON.stringify({ id: sess.id, name: newName, phone }) });
    users[idx].name = newName;
    users[idx].phone = phone;
    setUsers(users);
    setSession(users[idx]);
    renderNavUser();
    toast('Profile updated successfully!','success');
  } catch(e) {
    toast('Error updating profile.', 'danger');
  }
}

function renderWishlist() {
  const wl = getWishlist();
  const products = getProducts();
  const el = document.getElementById('wishlist-section');
  const items = products.filter(p=>wl.includes(p.id));
  if (!items.length) {
    el.innerHTML = `<div class="empty-state" style="padding:40px"><div class="empty-icon">💛</div><div class="empty-title">No items in wishlist</div><div class="empty-sub">Heart products you love to save them here</div></div>`;
    return;
  }
  el.innerHTML = `<div class="grid-4">${items.map(p=>productCard(p)).join('')}</div>`;
}

function toggleWishlist(id) {
  let wl = getWishlist();
  if (wl.includes(id)) {
    wl = wl.filter(i=>i!==id);
    toast('Removed from wishlist.','info');
  } else {
    wl.push(id);
    toast('Added to wishlist!','success');
  }
  setWishlist(wl);
}

// ═══════════════════════════════════════════════════════════════════
//  SEARCH
// ═══════════════════════════════════════════════════════════════════

function handleSearch(q) {
  const dd = document.getElementById('search-dropdown');
  if (!q.trim()) { dd.classList.add('hidden'); return; }
  const products = getProducts().filter(p=>p.name.toLowerCase().includes(q.toLowerCase())||p.category.toLowerCase().includes(q.toLowerCase())).slice(0,6);
  if (!products.length) { dd.classList.add('hidden'); return; }
  dd.innerHTML = products.map(p=>`
    <div class="search-result-item" onmousedown="navigateToProduct(${p.id})">
      <div class="search-result-thumb">${p.emoji}</div>
      <div class="search-result-info">
        <div class="name">${p.name}</div>
        <div class="price">₱${(p.salePrice||p.price).toLocaleString()}</div>
      </div>
    </div>`).join('');
  dd.classList.remove('hidden');
}

// ═══════════════════════════════════════════════════════════════════
//  RBAC - Role-Based Access Control
// ═══════════════════════════════════════════════════════════════════

const RBAC_PERMISSIONS = {
  admin: {
    label: 'Administrator',
    defaultSection: 'dashboard',
    sections: [
      { group: 'Overview', items: [{ id: 'dashboard', icon: 'fa-chart-pie', label: 'Dashboard' }] },
      { group: 'Catalog', items: [
        { id: 'products', icon: 'fa-tshirt', label: 'Products' },
        { id: 'inventory', icon: 'fa-warehouse', label: 'Inventory' }
      ]},
      { group: 'Operations', items: [
        { id: 'orders', icon: 'fa-shopping-cart', label: 'All Orders' },
        { id: 'warehouse', icon: 'fa-boxes', label: 'Warehouse' },
        { id: 'delivery', icon: 'fa-truck', label: 'Delivery' }
      ]},
      { group: 'People', items: [{ id: 'users', icon: 'fa-users', label: 'Customers' }] },
      { group: 'Reports', items: [{ id: 'reports', icon: 'fa-chart-bar', label: 'Reports' }] }
    ]
  },
  warehouse: {
    label: 'Warehouse Staff',
    defaultSection: 'dashboard',
    sections: [
      { group: 'Overview', items: [{ id: 'dashboard', icon: 'fa-chart-pie', label: 'Dashboard' }] },
      { group: 'Warehouse Ops', items: [
        { id: 'inventory', icon: 'fa-warehouse', label: 'Inventory' },
        { id: 'warehouse', icon: 'fa-boxes', label: 'Pack & Ship' }
      ]}
    ]
  },
  delivery: {
    label: 'Delivery Staff',
    defaultSection: 'dashboard',
    sections: [
      { group: 'Overview', items: [{ id: 'dashboard', icon: 'fa-chart-pie', label: 'Dashboard' }] },
      { group: 'Delivery Ops', items: [
        { id: 'delivery', icon: 'fa-truck', label: 'My Deliveries' },
        { id: 'orders', icon: 'fa-shopping-cart', label: 'Order Status' }
      ]}
    ]
  }
};

function getRolePermissions(role) {
  return RBAC_PERMISSIONS[role] || null;
}

function hasPermission(role, section) {
  const perms = getRolePermissions(role);
  if (!perms) return false;
  return perms.sections.some(g => g.items.some(i => i.id === section));
}

function renderAdminSidebar(role) {
  const perms = getRolePermissions(role);
  if (!perms) return;
  const nav = document.getElementById('admin-nav-container');
  let html = '';
  perms.sections.forEach(group => {
    html += `<div class="admin-nav-group">${group.group}</div>`;
    group.items.forEach((item, idx) => {
      const isFirst = (group === perms.sections[0] && idx === 0);
      html += `<div class="admin-nav-item${isFirst ? ' active' : ''}" onclick="switchAdmin('${item.id}',this)"><i class="fas ${item.icon}"></i>${item.label}</div>`;
    });
  });
  html += `<div style="margin:24px 12px 0;padding-top:16px;border-top:1px solid var(--border);">
    <div class="admin-nav-item" onclick="navigate('home')"><i class="fas fa-arrow-left"></i>Back to Store</div>
    <div class="admin-nav-item" onclick="doLogout()"><i class="fas fa-sign-out-alt" style="color:var(--danger)!important;"></i><span style="color:var(--danger)">Sign Out</span></div>
  </div>`;
  nav.innerHTML = html;
}

// ═══════════════════════════════════════════════════════════════════
//  ADMIN DASHBOARD
// ═══════════════════════════════════════════════════════════════════

function renderAdmin() {
  const sess = getSession();
  if (!sess || !['admin','warehouse','delivery'].includes(sess.role)) {
    toast('Access denied.','danger'); navigate('home'); return;
  }
  const perms = getRolePermissions(sess.role);
  document.getElementById('admin-role-label').textContent = perms.label;
  renderAdminSidebar(sess.role);
  switchAdmin(perms.defaultSection);
}

function switchAdmin(section, el) {
  const sess = getSession();
  if (!sess) return;
  // RBAC gate: check if this role can access this section
  if (!hasPermission(sess.role, section)) {
    toast('You do not have access to this section.', 'warning');
    return;
  }
  document.querySelectorAll('.admin-section').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.admin-nav-item').forEach(n=>n.classList.remove('active'));
  document.getElementById('admin-'+section).classList.add('active');
  if (el) el.classList.add('active');
  // Render on demand
  if (section==='dashboard') renderAdminDashboard();
  if (section==='products') renderAdminProducts();
  if (section==='inventory') renderAdminInventory();
  if (section==='orders') renderAdminOrders();
  if (section==='warehouse') renderAdminWarehouse();
  if (section==='delivery') renderAdminDelivery();
  if (section==='users') renderAdminUsers();
  if (section==='reports') renderAdminReports();
}

function renderAdminDashboard() {
  const sess = getSession();
  const role = sess?.role || 'admin';
  if (role === 'admin') renderAdminDashboardFull();
  else if (role === 'warehouse') renderWarehouseDashboard();
  else if (role === 'delivery') renderDeliveryDashboard();
}

// ── Admin: Full dashboard ──
function renderAdminDashboardFull() {
  const orders = getOrders();
  const products = getProducts();
  const totalRev = orders.reduce((s,o)=>s+(o.status!=='Pending'?o.total:0),0);
  const pending = orders.filter(o=>o.status==='Pending').length;
  const delivered = orders.filter(o=>o.status==='Delivered').length;
  const lowStock = products.filter(p=>Object.values(p.stock).some(v=>v>0&&v<=5)).length;
  const todayOrders = orders.filter(o=>o.createdAt?.startsWith(new Date().toISOString().slice(0,10))).length;

  document.getElementById('admin-dashboard-body').innerHTML = `
  <div style="margin-bottom:24px;"><div style="font-family:'Playfair Display',serif;font-size:28px;color:var(--white)">Dashboard Overview</div><div style="color:var(--text-dim);font-size:13px;margin-top:4px;">${new Date().toLocaleDateString('en-PH',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</div></div>
  <div class="grid-4" style="grid-template-columns:repeat(4,1fr);margin-bottom:32px;">
    <div class="stat-card">
      <div class="stat-icon" style="background:rgba(201,169,110,0.1);color:var(--gold)"><i class="fas fa-peso-sign"></i></div>
      <div class="stat-value">₱${totalRev.toLocaleString()}</div>
      <div class="stat-label">Total Revenue</div>
      <div class="stat-change up"><i class="fas fa-arrow-up"></i> 12.5% from last month</div>
    </div>
    <div class="stat-card">
      <div class="stat-icon" style="background:rgba(85,136,224,0.1);color:var(--info)"><i class="fas fa-shopping-bag"></i></div>
      <div class="stat-value">${orders.length}</div>
      <div class="stat-label">Total Orders</div>
      <div class="stat-change up"><i class="fas fa-arrow-up"></i> ${todayOrders} today</div>
    </div>
    <div class="stat-card">
      <div class="stat-icon" style="background:rgba(240,160,48,0.1);color:var(--warning)"><i class="fas fa-clock"></i></div>
      <div class="stat-value">${pending}</div>
      <div class="stat-label">Pending Orders</div>
      ${pending>0?'<div class="stat-change down"><i class="fas fa-exclamation"></i> Needs attention</div>':'<div class="stat-change up">All clear</div>'}
    </div>
    <div class="stat-card">
      <div class="stat-icon" style="background:rgba(224,85,85,0.1);color:var(--danger)"><i class="fas fa-exclamation-triangle"></i></div>
      <div class="stat-value">${lowStock}</div>
      <div class="stat-label">Low Stock Alerts</div>
      ${lowStock>0?'<div class="stat-change down"><i class="fas fa-warning"></i> Restock needed</div>':'<div class="stat-change up">Stock healthy</div>'}
    </div>
  </div>

  <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;">
    <div class="card p-3">
      <div style="font-size:14px;font-weight:600;color:var(--white);margin-bottom:16px;"><i class="fas fa-chart-line" style="color:var(--gold);margin-right:8px;"></i>Recent Orders</div>
      ${orders.slice(-5).reverse().map(o=>`
        <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--border);">
          <div><div style="font-size:13px;color:var(--gold)">${o.id}</div><div style="font-size:12px;color:var(--text-dim)">${o.userName} · ${new Date(o.createdAt).toLocaleDateString()}</div></div>
          <div style="display:flex;align-items:center;gap:10px;"><span class="badge ${getStatusBadge(o.status)}">${o.status}</span><span style="font-size:13px;font-weight:600;">₱${o.total.toLocaleString()}</span></div>
        </div>`).join('')}
      ${!orders.length?'<div style="text-align:center;padding:20px;color:var(--text-dim)">No orders yet</div>':''}
    </div>
    <div class="card p-3">
      <div style="font-size:14px;font-weight:600;color:var(--white);margin-bottom:16px;"><i class="fas fa-tshirt" style="color:var(--gold);margin-right:8px;"></i>Top Selling Products</div>
      ${products.sort((a,b)=>b.sold-a.sold).slice(0,5).map(p=>`
        <div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border);">
          <div style="font-size:22px">${p.emoji}</div>
          <div style="flex:1"><div style="font-size:13px;">${p.name}</div><div style="font-size:12px;color:var(--text-dim)">${p.category} · ${p.sold} sold</div></div>
          <span class="badge badge-gold">₱${(p.salePrice||p.price).toLocaleString()}</span>
        </div>`).join('')}
    </div>
  </div>

  <div class="card p-3" style="margin-top:24px;">
    <div style="font-size:14px;font-weight:600;color:var(--white);margin-bottom:16px;"><i class="fas fa-exclamation-triangle" style="color:var(--warning);margin-right:8px;"></i>Low Stock Alerts</div>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px;">
    ${products.flatMap(p=>Object.entries(p.stock).filter(([s,q])=>q>0&&q<=5).map(([s,q])=>
      `<div style="padding:12px;background:rgba(240,160,48,0.05);border:1px solid rgba(240,160,48,0.2);border-radius:8px;">
        <div style="font-size:22px;margin-bottom:6px">${p.emoji}</div>
        <div style="font-size:12px;font-weight:600;">${p.name}</div>
        <div style="font-size:12px;color:var(--text-dim)">Size ${s}: <span style="color:var(--warning);font-weight:600">${q} left</span></div>
      </div>`)).join('')}
    ${!products.some(p=>Object.values(p.stock).some(v=>v>0&&v<=5))?'<div style="color:var(--text-dim);font-size:13px">All products well-stocked ✓</div>':''}
    </div>
  </div>`;
}

// ── Warehouse: role-specific dashboard ──
function renderWarehouseDashboard() {
  const orders = getOrders();
  const products = getProducts();
  const confirmed = orders.filter(o=>o.status==='Confirmed').length;
  const processing = orders.filter(o=>o.status==='Processing').length;
  const packed = orders.filter(o=>o.status==='Packed').length;
  const lowStock = products.filter(p=>Object.values(p.stock).some(v=>v>0&&v<=5)).length;
  const totalItems = products.reduce((s,p)=>s+Object.values(p.stock).reduce((a,b)=>a+b,0),0);

  document.getElementById('admin-dashboard-body').innerHTML = `
  <div style="margin-bottom:24px;">
    <div style="font-family:'Playfair Display',serif;font-size:28px;color:var(--white)">Warehouse Dashboard</div>
    <div style="color:var(--text-dim);font-size:13px;margin-top:4px;">${new Date().toLocaleDateString('en-PH',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</div>
  </div>
  <div class="grid-4" style="grid-template-columns:repeat(4,1fr);margin-bottom:32px;">
    <div class="stat-card">
      <div class="stat-icon" style="background:rgba(85,136,224,0.1);color:var(--info)"><i class="fas fa-inbox"></i></div>
      <div class="stat-value">${confirmed}</div>
      <div class="stat-label">Awaiting Processing</div>
      ${confirmed>0?'<div class="stat-change down"><i class="fas fa-exclamation"></i> Needs attention</div>':'<div class="stat-change up">All clear</div>'}
    </div>
    <div class="stat-card">
      <div class="stat-icon" style="background:rgba(240,160,48,0.1);color:var(--warning)"><i class="fas fa-cog"></i></div>
      <div class="stat-value">${processing}</div>
      <div class="stat-label">Currently Processing</div>
    </div>
    <div class="stat-card">
      <div class="stat-icon" style="background:rgba(61,171,110,0.1);color:var(--success)"><i class="fas fa-box"></i></div>
      <div class="stat-value">${packed}</div>
      <div class="stat-label">Packed & Ready</div>
    </div>
    <div class="stat-card">
      <div class="stat-icon" style="background:rgba(224,85,85,0.1);color:var(--danger)"><i class="fas fa-exclamation-triangle"></i></div>
      <div class="stat-value">${lowStock}</div>
      <div class="stat-label">Low Stock Alerts</div>
      ${lowStock>0?'<div class="stat-change down"><i class="fas fa-warning"></i> Restock needed</div>':'<div class="stat-change up">Stock healthy</div>'}
    </div>
  </div>

  <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;">
    <div class="card p-3">
      <div style="font-size:14px;font-weight:600;color:var(--white);margin-bottom:16px;"><i class="fas fa-boxes" style="color:var(--gold);margin-right:8px;"></i>Orders to Pack</div>
      ${orders.filter(o=>['Confirmed','Processing'].includes(o.status)).slice(-6).reverse().map(o=>`
        <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--border);">
          <div><div style="font-size:13px;color:var(--gold)">${o.id}</div><div style="font-size:12px;color:var(--text-dim)">${o.userName} · ${o.items.length} item(s)</div></div>
          <span class="badge ${getStatusBadge(o.status)}">${o.status}</span>
        </div>`).join('')}
      ${!orders.some(o=>['Confirmed','Processing'].includes(o.status))?'<div style="text-align:center;padding:20px;color:var(--text-dim)">No orders waiting</div>':''}
    </div>
    <div class="card p-3">
      <div style="font-size:14px;font-weight:600;color:var(--white);margin-bottom:16px;"><i class="fas fa-exclamation-triangle" style="color:var(--warning);margin-right:8px;"></i>Low Stock Items</div>
      ${products.flatMap(p=>Object.entries(p.stock).filter(([s,q])=>q>0&&q<=5).map(([s,q])=>
        `<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border);">
          <div style="font-size:20px">${p.emoji}</div>
          <div style="flex:1"><div style="font-size:12px;">${p.name}</div><div style="font-size:11px;color:var(--text-dim)">Size ${s}</div></div>
          <span class="badge badge-warning">${q} left</span>
        </div>`)).join('')}
      ${!products.some(p=>Object.values(p.stock).some(v=>v>0&&v<=5))?'<div style="text-align:center;padding:20px;color:var(--text-dim)">All well-stocked</div>':''}
    </div>
  </div>

  <div class="card p-3" style="margin-top:24px;">
    <div style="font-size:14px;font-weight:600;color:var(--white);margin-bottom:12px;"><i class="fas fa-chart-bar" style="color:var(--gold);margin-right:8px;"></i>Inventory Summary</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;">
      <div style="text-align:center;padding:16px;background:var(--cream);border-radius:12px;">
        <div style="font-family:'Playfair Display',serif;font-size:28px;color:var(--white)">${products.length}</div>
        <div style="font-size:12px;color:var(--text-dim)">Total Products</div>
      </div>
      <div style="text-align:center;padding:16px;background:var(--cream);border-radius:12px;">
        <div style="font-family:'Playfair Display',serif;font-size:28px;color:var(--white)">${totalItems}</div>
        <div style="font-size:12px;color:var(--text-dim)">Total Items in Stock</div>
      </div>
      <div style="text-align:center;padding:16px;background:var(--cream);border-radius:12px;">
        <div style="font-family:'Playfair Display',serif;font-size:28px;color:${lowStock>0?'var(--warning)':'var(--success)'}">${lowStock}</div>
        <div style="font-size:12px;color:var(--text-dim)">Low Stock Alerts</div>
      </div>
    </div>
  </div>`;
}

// ── Delivery: role-specific dashboard ──
function renderDeliveryDashboard() {
  const orders = getOrders();
  const shipped = orders.filter(o=>o.status==='Shipped').length;
  const outForDelivery = orders.filter(o=>o.status==='Out for Delivery').length;
  const delivered = orders.filter(o=>o.status==='Delivered').length;
  const totalActive = shipped + outForDelivery;

  document.getElementById('admin-dashboard-body').innerHTML = `
  <div style="margin-bottom:24px;">
    <div style="font-family:'Playfair Display',serif;font-size:28px;color:var(--white)">Delivery Dashboard</div>
    <div style="color:var(--text-dim);font-size:13px;margin-top:4px;">${new Date().toLocaleDateString('en-PH',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</div>
  </div>
  <div class="grid-4" style="grid-template-columns:repeat(4,1fr);margin-bottom:32px;">
    <div class="stat-card">
      <div class="stat-icon" style="background:rgba(85,136,224,0.1);color:var(--info)"><i class="fas fa-truck-loading"></i></div>
      <div class="stat-value">${shipped}</div>
      <div class="stat-label">Ready to Deliver</div>
      ${shipped>0?'<div class="stat-change down"><i class="fas fa-exclamation"></i> Pickup needed</div>':'<div class="stat-change up">No pickups</div>'}
    </div>
    <div class="stat-card">
      <div class="stat-icon" style="background:rgba(240,160,48,0.1);color:var(--warning)"><i class="fas fa-truck"></i></div>
      <div class="stat-value">${outForDelivery}</div>
      <div class="stat-label">Out for Delivery</div>
    </div>
    <div class="stat-card">
      <div class="stat-icon" style="background:rgba(61,171,110,0.1);color:var(--success)"><i class="fas fa-check-circle"></i></div>
      <div class="stat-value">${delivered}</div>
      <div class="stat-label">Delivered (Total)</div>
    </div>
    <div class="stat-card">
      <div class="stat-icon" style="background:rgba(31,165,184,0.1);color:var(--info)"><i class="fas fa-route"></i></div>
      <div class="stat-value">${totalActive}</div>
      <div class="stat-label">Active Routes</div>
    </div>
  </div>

  <div class="card p-3">
    <div style="font-size:14px;font-weight:600;color:var(--white);margin-bottom:16px;"><i class="fas fa-truck" style="color:var(--gold);margin-right:8px;"></i>Active Deliveries</div>
    ${orders.filter(o=>['Shipped','Out for Delivery'].includes(o.status)).reverse().map(o=>`
      <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--border);flex-wrap:wrap;gap:8px;">
        <div>
          <div style="font-size:13px;color:var(--gold);font-weight:600">${o.id}</div>
          <div style="font-size:12px;color:var(--text-dim)">${o.userName}</div>
        </div>
        <div style="font-size:12px;color:var(--text-dim)">${o.address?.street||''}, ${o.address?.city||''}</div>
        <div style="display:flex;align-items:center;gap:8px;">
          <span class="badge ${getStatusBadge(o.status)}">${o.status}</span>
          <span style="font-size:13px;font-weight:600;">₱${o.total.toLocaleString()}</span>
        </div>
      </div>`).join('')}
    ${!orders.some(o=>['Shipped','Out for Delivery'].includes(o.status))?'<div style="text-align:center;padding:30px;color:var(--text-dim)">No active deliveries right now</div>':''}
  </div>

  <div class="card p-3" style="margin-top:24px;">
    <div style="font-size:14px;font-weight:600;color:var(--white);margin-bottom:16px;"><i class="fas fa-history" style="color:var(--gold);margin-right:8px;"></i>Recently Delivered</div>
    ${orders.filter(o=>o.status==='Delivered').slice(-5).reverse().map(o=>`
      <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--border);">
        <div><div style="font-size:13px;color:var(--success)">${o.id}</div><div style="font-size:12px;color:var(--text-dim)">${o.userName}</div></div>
        <div style="display:flex;align-items:center;gap:8px;">
          <span class="badge badge-success">Delivered</span>
          <span style="font-size:13px;font-weight:600;">₱${o.total.toLocaleString()}</span>
        </div>
      </div>`).join('')}
    ${!orders.some(o=>o.status==='Delivered')?'<div style="text-align:center;padding:20px;color:var(--text-dim)">No deliveries completed yet</div>':''}
  </div>`;
}

function renderAdminProducts() {
  const products = getProducts();
  document.getElementById('admin-products-body').innerHTML = `
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;">
    <div style="font-family:'Playfair Display',serif;font-size:28px;color:var(--white)">Product Management</div>
    <button class="btn btn-primary" onclick="openAddProduct()"><i class="fas fa-plus"></i> Add Product</button>
  </div>
  <div class="table-wrapper">
    <table>
      <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Sold</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        ${products.map(p=>{
          const totalStock = Object.values(p.stock).reduce((s,v)=>s+v,0);
          return `<tr>
            <td><div style="display:flex;align-items:center;gap:10px"><span style="font-size:22px">${p.emoji}</span><div><div style="font-weight:500">${p.name}</div><div style="font-size:11px;color:var(--text-dim)">ID: ${p.id}</div></div></div></td>
            <td>${p.category}</td>
            <td>₱${(p.salePrice||p.price).toLocaleString()}${p.salePrice?`<br><span style="font-size:11px;color:var(--text-dim);text-decoration:line-through">₱${p.price.toLocaleString()}</span>`:''}</td>
            <td>${totalStock > 0 ? `<span style="color:${totalStock<=10?'var(--warning)':'var(--success)'}">${totalStock} units</span>` : '<span style="color:var(--danger)">Out of Stock</span>'}</td>
            <td>${p.sold}</td>
            <td>${p.isNew?'<span class="badge badge-gold">NEW</span>':''}${p.isSale?'<span class="badge badge-danger">SALE</span>':''}</td>
            <td>
              <div style="display:flex;gap:6px">
                <button class="btn btn-outline btn-sm btn-icon" onclick="openEditProduct(${p.id})" title="Edit"><i class="fas fa-edit"></i></button>
                <button class="btn btn-danger btn-sm btn-icon" onclick="deleteProduct(${p.id})" title="Delete"><i class="fas fa-trash"></i></button>
              </div>
            </td>
          </tr>`;
        }).join('')}
      </tbody>
    </table>
  </div>`;
}

function renderAdminInventory() {
  const products = getProducts();
  document.getElementById('admin-inventory-body').innerHTML = `
  <div style="font-family:'Playfair Display',serif;font-size:28px;color:var(--white);margin-bottom:24px;">Inventory Management</div>
  <div class="table-wrapper">
    <table>
      <thead><tr><th>Product</th><th>Category</th><th>Size Breakdown</th><th>Total Stock</th><th>Status</th><th>Action</th></tr></thead>
      <tbody>
        ${products.map(p=>{
          const total=Object.values(p.stock).reduce((s,v)=>s+v,0);
          const stockBars=Object.entries(p.stock).map(([s,q])=>
            `<span style="display:inline-block;padding:2px 7px;border-radius:4px;font-size:11px;margin:1px;background:${q===0?'rgba(224,85,85,0.1)':q<=5?'rgba(240,160,48,0.1)':'rgba(76,175,125,0.1)'};color:${q===0?'var(--danger)':q<=5?'var(--warning)':'var(--success)'};border:1px solid currentColor;">${s}:${q}</span>`
          ).join('');
          return `<tr>
            <td><div style="display:flex;align-items:center;gap:8px"><span style="font-size:20px">${p.emoji}</span><span style="font-weight:500">${p.name}</span></div></td>
            <td>${p.category}</td>
            <td>${stockBars}</td>
            <td><strong style="color:${total===0?'var(--danger)':total<=10?'var(--warning)':'var(--success)'}">${total}</strong></td>
            <td>${total===0?'<span class="badge badge-danger">Out of Stock</span>':total<=10?'<span class="badge badge-warning">Low Stock</span>':'<span class="badge badge-success">In Stock</span>'}</td>
            <td><button class="btn btn-outline btn-sm" onclick="openEditProduct(${p.id})">Restock</button></td>
          </tr>`;
        }).join('')}
      </tbody>
    </table>
  </div>`;
}

function renderAdminOrders(filter) {
  const orders = getOrders().reverse();
  const f = filter || 'all';
  const filtered = f==='all' ? orders : orders.filter(o=>o.status===f);
  const statusTabs = ['all','Pending','Confirmed','Processing','Packed','Shipped','Out for Delivery','Delivered'];
  document.getElementById('admin-orders-body').innerHTML = `
  <div style="font-family:'Playfair Display',serif;font-size:28px;color:var(--white);margin-bottom:20px;">Order Management</div>
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:20px;">
    ${statusTabs.map(s=>`<button class="btn btn-sm ${f===s?'btn-primary':'btn-outline'}" onclick="renderAdminOrders('${s}')">${s==='all'?'All Orders':s} (${s==='all'?orders.length:orders.filter(o=>o.status===s).length})</button>`).join('')}
  </div>
  <div class="table-wrapper">
    <table>
      <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Payment</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead>
      <tbody>
        ${filtered.map(o=>`<tr>
          <td style="font-family:'Pacifico';letter-spacing:2px;color:var(--gold)">${o.id}</td>
          <td><div>${o.userName}</div><div style="font-size:11px;color:var(--text-dim)">${o.userEmail}</div></td>
          <td>${o.items.length}</td>
          <td style="font-weight:600;">₱${o.total.toLocaleString()}</td>
          <td style="text-transform:capitalize">${o.payment}</td>
          <td><span class="badge ${getStatusBadge(o.status)}">${o.status}</span></td>
          <td>${new Date(o.createdAt).toLocaleDateString()}</td>
          <td>
            <select class="input select" style="width:auto;font-size:11px;padding:4px 24px 4px 8px" onchange="updateOrderStatus('${o.id}',this.value)">
              ${ORDER_STAGES.map(s=>`<option value="${s}" ${o.status===s?'selected':''}>${s}</option>`).join('')}
            </select>
          </td>
        </tr>`).join('')}
        ${!filtered.length?'<tr><td colspan="8" style="text-align:center;padding:40px;color:var(--text-dim)">No orders found</td></tr>':''}
      </tbody>
    </table>
  </div>`;
}

function renderAdminWarehouse() {
  const orders = getOrders().filter(o=>['Confirmed','Processing','Packed'].includes(o.status)).reverse();
  document.getElementById('admin-warehouse-body').innerHTML = `
  <div style="font-family:'Playfair Display',serif;font-size:28px;color:var(--white);margin-bottom:24px;">Warehouse Operations</div>
  <div class="table-wrapper">
    <table>
      <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Current Status</th><th>Update</th></tr></thead>
      <tbody>
        ${orders.map(o=>`<tr>
          <td style="color:var(--gold);font-family:'Pacifico';letter-spacing:2px">${o.id}</td>
          <td>${o.userName}</td>
          <td>${o.items.map(i=>`<span style="font-size:11px;background:var(--dark);padding:2px 6px;border-radius:4px;margin:2px;display:inline-block">${i.emoji||'📦'} ${i.productName?.substring(0,15)||''}</span>`).join('')}</td>
          <td><span class="badge ${getStatusBadge(o.status)}">${o.status}</span></td>
          <td>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${o.status==='Confirmed'?`<button class="btn btn-success btn-sm" onclick="updateOrderStatus('${o.id}','Processing');renderAdminWarehouse()">→ Processing</button>`:''}
              ${o.status==='Processing'?`<button class="btn btn-success btn-sm" onclick="updateOrderStatus('${o.id}','Packed');renderAdminWarehouse()">→ Packed</button>`:''}
              ${o.status==='Packed'?`<button class="btn btn-success btn-sm" onclick="updateOrderStatus('${o.id}','Shipped');renderAdminWarehouse()">→ Shipped</button>`:''}
            </div>
          </td>
        </tr>`).join('')}
        ${!orders.length?'<tr><td colspan="5" style="text-align:center;padding:40px;color:var(--text-dim)">No active warehouse orders</td></tr>':''}
      </tbody>
    </table>
  </div>`;
}

function renderAdminDelivery() {
  const orders = getOrders().filter(o=>['Shipped','Out for Delivery'].includes(o.status)).reverse();
  document.getElementById('admin-delivery-body').innerHTML = `
  <div style="font-family:'Playfair Display',serif;font-size:28px;color:var(--white);margin-bottom:24px;">Delivery Operations</div>
  <div class="table-wrapper">
    <table>
      <thead><tr><th>Order ID</th><th>Customer</th><th>Address</th><th>Total</th><th>Status</th><th>Update</th></tr></thead>
      <tbody>
        ${orders.map(o=>`<tr>
          <td style="color:var(--gold);font-family:'Pacifico';letter-spacing:2px">${o.id}</td>
          <td>${o.userName}<br><span style="font-size:11px;color:var(--text-dim)">${o.userEmail}</span></td>
          <td style="font-size:12px;color:var(--text-dim)">${o.address?.street||''}, ${o.address?.city||''}</td>
          <td style="font-weight:600">₱${o.total.toLocaleString()}</td>
          <td><span class="badge ${getStatusBadge(o.status)}">${o.status}</span></td>
          <td>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${o.status==='Shipped'?`<button class="btn btn-success btn-sm" onclick="updateOrderStatus('${o.id}','Out for Delivery');renderAdminDelivery()">→ Out for Delivery</button>`:''}
              ${o.status==='Out for Delivery'?`<button class="btn btn-success btn-sm" onclick="updateOrderStatus('${o.id}','Delivered');renderAdminDelivery()">→ Delivered</button>`:''}
            </div>
          </td>
        </tr>`).join('')}
        ${!orders.length?'<tr><td colspan="6" style="text-align:center;padding:40px;color:var(--text-dim)">No active deliveries</td></tr>':''}
      </tbody>
    </table>
  </div>`;
}

function renderAdminUsers() {
  const users = getUsers();
  document.getElementById('admin-users-body').innerHTML = `
  <div style="font-family:'Playfair Display',serif;font-size:28px;color:var(--white);margin-bottom:24px;">Customer Management</div>
  <div class="table-wrapper">
    <table>
      <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Joined</th><th>Orders</th><th>Actions</th></tr></thead>
      <tbody>
        ${users.map(u=>{
          const userOrders = getOrders().filter(o=>o.userId===u.id);
          const totalSpent = userOrders.reduce((s,o)=>s+o.total,0);
          return `<tr>
            <td><div style="display:flex;align-items:center;gap:8px"><div style="width:32px;height:32px;border-radius:50%;background:var(--gold);display:flex;align-items:center;justify-content:center;font-weight:700;color:var(--black);font-size:12px">${u.name.charAt(0)}</div><span>${u.name}</span></div></td>
            <td>${u.email}</td>
            <td>${u.phone||'—'}</td>
            <td><span class="badge ${u.role==='admin'?'badge-gold':u.role==='warehouse'||u.role==='delivery'?'badge-info':'badge-muted'}">${u.role}</span></td>
            <td>${u.createdAt||'—'}</td>
            <td>${userOrders.length} orders<br><span style="font-size:11px;color:var(--gold)">₱${totalSpent.toLocaleString()}</span></td>
            <td><button class="btn btn-danger btn-sm btn-icon" onclick="deleteUser('${u.id}')" title="Delete"><i class="fas fa-trash"></i></button></td>
          </tr>`;
        }).join('')}
      </tbody>
    </table>
  </div>`;
}

function renderAdminReports() {
  const orders = getOrders();
  const products = getProducts();
  const totalRev = orders.reduce((s,o)=>s+o.total,0);
  const avgOrder = orders.length ? (totalRev/orders.length).toFixed(2) : 0;
  // Monthly revenue
  const monthlyMap = {};
  orders.forEach(o=>{
    const m = o.createdAt?.slice(0,7)||'Unknown';
    monthlyMap[m] = (monthlyMap[m]||0) + o.total;
  });
  // Status breakdown
  const statusMap = {};
  orders.forEach(o=>statusMap[o.status]=(statusMap[o.status]||0)+1);

  document.getElementById('admin-reports-body').innerHTML = `
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;flex-wrap:wrap;gap:12px;">
    <div style="font-family:'Playfair Display',serif;font-size:28px;color:var(--white)">Reports & Analytics</div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline btn-sm" onclick="exportCSV()"><i class="fas fa-file-csv"></i> Export CSV</button>
      <button class="btn btn-primary btn-sm" onclick="toast('PDF export simulated!','success')"><i class="fas fa-file-pdf"></i> Export PDF</button>
    </div>
  </div>
  <div class="grid-3" style="margin-bottom:24px;">
    <div class="card p-3"><div style="font-size:12px;text-transform:uppercase;letter-spacing:1px;color:var(--text-dim);margin-bottom:8px">Total Revenue</div><div style="font-family:'Playfair Display',serif;font-size:32px;color:var(--gold)">₱${totalRev.toLocaleString()}</div></div>
    <div class="card p-3"><div style="font-size:12px;text-transform:uppercase;letter-spacing:1px;color:var(--text-dim);margin-bottom:8px">Average Order Value</div><div style="font-family:'Playfair Display',serif;font-size:32px;color:var(--white)">₱${parseFloat(avgOrder).toLocaleString()}</div></div>
    <div class="card p-3"><div style="font-size:12px;text-transform:uppercase;letter-spacing:1px;color:var(--text-dim);margin-bottom:8px">Conversion Rate</div><div style="font-family:'Playfair Display',serif;font-size:32px;color:var(--success)">68%</div></div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;">
    <div class="card p-3">
      <div style="font-size:14px;font-weight:600;color:var(--white);margin-bottom:16px;">Monthly Revenue</div>
      ${Object.entries(monthlyMap).reverse().map(([m,v])=>`
        <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border);">
          <span style="font-size:13px;color:var(--text-dim)">${m}</span>
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="width:${Math.min(v/totalRev*200,100)}px;height:6px;background:var(--gold);border-radius:3px"></div>
            <span style="font-weight:600;font-size:13px;">₱${v.toLocaleString()}</span>
          </div>
        </div>`).join('')}
      ${!Object.keys(monthlyMap).length?'<div style="color:var(--text-dim);text-align:center;padding:20px">No revenue data</div>':''}
    </div>
    <div class="card p-3">
      <div style="font-size:14px;font-weight:600;color:var(--white);margin-bottom:16px;">Order Status Breakdown</div>
      ${ORDER_STAGES.map(s=>`
        <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border);">
          <span class="badge ${getStatusBadge(s)}">${s}</span>
          <span style="font-weight:600;font-size:14px;">${statusMap[s]||0}</span>
        </div>`).join('')}
    </div>
  </div>
  <div class="card p-3" style="margin-top:24px;">
    <div style="font-size:14px;font-weight:600;color:var(--white);margin-bottom:16px;">Top 10 Best-Selling Products</div>
    <div class="table-wrapper">
      <table>
        <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Units Sold</th><th>Revenue</th></tr></thead>
        <tbody>
          ${products.sort((a,b)=>b.sold-a.sold).slice(0,10).map(p=>`<tr>
            <td><span style="font-size:18px;margin-right:8px">${p.emoji}</span>${p.name}</td>
            <td>${p.category}</td>
            <td>₱${(p.salePrice||p.price).toLocaleString()}</td>
            <td><strong style="color:var(--gold)">${p.sold}</strong></td>
            <td>₱${((p.salePrice||p.price)*p.sold).toLocaleString()}</td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
  </div>`;
}

async function updateOrderStatus(orderId, status) {
  const orders = getOrders();
  const o = orders.find(o=>o.id===orderId);
  if (!o) return;
  o.status = status;
  o.statusHistory = o.statusHistory||[];
  o.statusHistory.push({ status, time: new Date().toISOString(), note: 'Updated by staff' });
  await fetch('api/orders.php', { method: 'PUT', body: JSON.stringify({ id: orderId, status: o.status, statusHistory: o.statusHistory }) });
  toast(`Order ${orderId} updated to "${status}".`, 'success');
}

async function deleteProduct(id) {
  if (!confirm('Delete this product?')) return;
  await fetch('api/products.php', { method: 'DELETE', body: JSON.stringify({ id }) });
  setProducts(getProducts().filter(p=>p.id!==id));
  renderAdminProducts();
  toast('Product deleted.','info');
}

async function deleteUser(id) {
  const sess = getSession();
  if (id === sess?.id) { toast("You can't delete your own account.",'warning'); return; }
  if (!confirm('Delete this user?')) return;
  await fetch('api/users.php?action=delete', { method: 'POST', body: JSON.stringify({ id }) });
  setUsers(getUsers().filter(u=>u.id!==id));
  renderAdminUsers();
  toast('User deleted.','info');
}

function openAddProduct() {
  openModal('Add New Product', productFormHTML(null), `<button class="btn btn-outline" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveProduct(null)">Add Product</button>`);
}

function openEditProduct(id) {
  const p = getProducts().find(pr=>pr.id===id);
  openModal('Edit Product', productFormHTML(p), `<button class="btn btn-outline" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveProduct(${id})">Save Changes</button>`);
}

function productFormHTML(p) {
  return `
  <div class="form-group"><label>Product Name</label><input class="input" id="pf-name" value="${p?.name||''}"></div>
  <div class="form-row">
    <div class="form-group"><label>Category</label><select class="input select" id="pf-cat"><option ${p?.category==='Men'?'selected':''}>Men</option><option ${p?.category==='Women'?'selected':''}>Women</option><option ${p?.category==='Accessories'?'selected':''}>Accessories</option></select></div>
    <div class="form-group"><label>Emoji Icon</label><input class="input" id="pf-emoji" value="${p?.emoji||'👕'}"></div>
  </div>
  <div class="form-row">
    <div class="form-group"><label>Regular Price (₱)</label><input class="input" id="pf-price" type="number" value="${p?.price||''}"></div>
    <div class="form-group"><label>Sale Price (₱, optional)</label><input class="input" id="pf-sale" type="number" value="${p?.salePrice||''}"></div>
  </div>
  <div class="form-group"><label>Description</label><textarea class="input" id="pf-desc" rows="3">${p?.description||''}</textarea></div>
  <div class="form-group"><label>Stock (Size:Qty format, e.g. S:10,M:15,L:10)</label><input class="input" id="pf-stock" value="${p?Object.entries(p.stock).map(([s,q])=>s+':'+q).join(','):'S:10,M:15,L:10,XL:8'}"></div>
  <div style="display:flex;gap:16px;margin-top:8px;">
    <label style="display:flex;align-items:center;gap:6px;cursor:pointer;font-size:13px;"><input type="checkbox" id="pf-new" ${p?.isNew?'checked':''} style="accent-color:var(--gold)"> New Arrival</label>
    <label style="display:flex;align-items:center;gap:6px;cursor:pointer;font-size:13px;"><input type="checkbox" id="pf-sale-flag" ${p?.isSale?'checked':''} style="accent-color:var(--gold)"> On Sale</label>
  </div>`;
}

async function saveProduct(id) {
  const name = document.getElementById('pf-name').value.trim();
  const price = parseInt(document.getElementById('pf-price').value);
  if (!name || !price) { toast('Please fill in required fields.','warning'); return; }
  const salePrice = parseInt(document.getElementById('pf-sale').value) || null;
  const stockStr = document.getElementById('pf-stock').value;
  const stock = {};
  stockStr.split(',').forEach(pair=>{
    const [s,q] = pair.split(':');
    if (s && q) stock[s.trim()] = parseInt(q)||0;
  });
  
  const pData = {
    id, name, category:document.getElementById('pf-cat').value, emoji:document.getElementById('pf-emoji').value, 
    price, salePrice, description:document.getElementById('pf-desc').value, stock, 
    isNew:document.getElementById('pf-new').checked, isSale:document.getElementById('pf-sale-flag').checked, 
    colors:['#ffffff','#1a1a1a'], sizes:Object.keys(stock), sold:0
  };

  try {
    const res = await fetch('api/products.php', { method: id ? 'PUT' : 'POST', body: JSON.stringify(pData) });
    const data = await res.json();
    if(!id && data.id) pData.id = data.id;

    const products = getProducts();
    if (id) {
      const idx = products.findIndex(p=>p.id===id);
      products[idx] = { ...products[idx], ...pData };
    } else {
      products.push(pData);
    }
    setProducts(products);
    closeModal();
    renderAdminProducts();
    toast(id ? 'Product updated!' : 'Product added!', 'success');
  } catch(e) {
    toast('Error saving product.', 'danger');
  }
}

function exportCSV() {
  const orders = getOrders();
  const headers = ['Order ID','Customer','Email','Total','Status','Date'];
  const rows = orders.map(o=>[o.id,o.userName,o.userEmail,o.total,o.status,o.createdAt?.slice(0,10)]);
  const csv = [headers, ...rows].map(r=>r.map(c=>`"${c}"`).join(',')).join('\n');
  const blob = new Blob([csv],{type:'text/csv'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'velvra_orders_' + new Date().toISOString().slice(0,10) + '.csv';
  a.click();
  toast('CSV exported!','success');
}

// ═══════════════════════════════════════════════════════════════════
//  MODAL
// ═══════════════════════════════════════════════════════════════════

function openModal(title, body, footer='') {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = body;
  document.getElementById('modal-footer').innerHTML = footer;
  document.getElementById('modal-overlay').classList.remove('hidden');
}
function closeModal() { document.getElementById('modal-overlay').classList.add('hidden'); }

// ═══════════════════════════════════════════════════════════════════
//  TOAST
// ═══════════════════════════════════════════════════════════════════

function toast(msg, type='info') {
  const icons = {success:'fa-check-circle',error:'fa-exclamation-circle',info:'fa-info-circle',warning:'fa-exclamation-triangle',danger:'fa-exclamation-circle'};
  const t = document.createElement('div');
  t.className = `toast ${type==='danger'?'error':type}`;
  t.innerHTML = `<i class="fas ${icons[type]||'fa-info-circle'} toast-icon"></i><span class="toast-msg">${msg}</span><button class="toast-close" onclick="this.parentElement.remove()">×</button>`;
  document.getElementById('toast-container').appendChild(t);
  setTimeout(()=>t.remove(), 4000);
}

// ═══════════════════════════════════════════════════════════════════
//  INIT
// ═══════════════════════════════════════════════════════════════════

async function startApp() {
  await initDB();
  renderNavUser();
  updateCartBadge();
  renderHome();
}
startApp();
