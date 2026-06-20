/* =============================================
   SHOEZY — JavaScript Functionality
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  // الطلبات بتتمسح مع كل reload (session نظيفة)
  localStorage.removeItem('shoezy-orders');
  placedOrders = [];

  initLanguage();
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  initCountdown();
  renderProducts();
  initProductTabs();
  initCart();
  initCartForm();
  initColorSelection();
  initForms();
  initSearch();
  initFAQ();
  initCategoryLinks();
  initSizeInputs();
  initOrdersModal();
});

/* ---------- Category Product Data ---------- */
const menShoes = [
  { name: 'Classic Leather Oxford', price: 199.99, rating: 4.9, reviews: 189, image: 'cheaney-lime-classic-oxford-in-black-calf-leather-leather-sole-p34-1274_image.jpg', badge: 'Best Seller' },
  { name: 'Urban Street Sneaker', price: 129.99, oldPrice: 159.99, rating: 4.7, reviews: 312, image: 'OIP (1).webp', badge: 'Sale' },
  { name: 'Premium Chelsea Boot', price: 249.99, rating: 4.9, reviews: 145, image: 'Mens-Britton-Road-Chelsea-Boot.avif' },
  { name: 'Retro High-Top Sneaker', price: 139.99, rating: 4.7, reviews: 203, image: 'OIP (2).webp' },
  { name: 'Performance Training Shoe', price: 169.99, rating: 4.8, reviews: 278, image: 'images/products/men-training.jpg', badge: 'New' },
  { name: 'Minimalist White Sneaker', price: 119.99, rating: 4.8, reviews: 367, image: 'images/products/men-white.jpg' }
];

const womenShoes = [
  { name: 'sneakers Nitro Walk', price: 159.99, rating: 4.8, reviews: 235, image: 'OIP (3).webp', badge: 'Best Seller' },
  { name: 'Cloud Walk Lite', price: 134.99, rating: 5.0, reviews: 142, image: 'images/products/women-sneaker.jpg', badge: 'New' },
  { name: 'loafer flat', price: 89.99, oldPrice: 109.99, rating: 4.6, reviews: 98, image: 'OIP (4).webp', badge: 'Sale' },
  { name: 'Classic Ballet Flat', price: 79.99, rating: 4.7, reviews: 176, image: 'images/products/women-flat.jpg' },
  { name: 'Platform Sneaker', price: 149.99, rating: 4.8, reviews: 211, image: 'OIP (5).webp' },
  { name: 'Ankle Boot Classic', price: 189.99, rating: 4.9, reviews: 154, image: 'OIP (6).webp' }
];

const kidsShoes = [
  { name: 'Kids Rainbow Runner', price: 59.99, rating: 4.8, reviews: 312, image: 'Sa179257a62524e499ef83623e65e9905O.avif', badge: 'Best Seller' },
  { name: 'Little Explorer Sneaker', price: 49.99, rating: 4.7, reviews: 189, image: 'enyan-Sport-Shoes-for-Boys-Casual-Shoes-for-Children-Boys-Shoes-Kids-Running-Lightweight-Breathable-Sport-Sneakers-Pink-2-5_53f6de19-426a-4b71-8bd0-b28a79bc478f.98a6ca8fc98950a631001d9188fc0405.webp' },
  { name: 'School Day Classic', price: 44.99, oldPrice: 54.99, rating: 4.6, reviews: 245, image: 'OIP (7).webp', badge: 'Sale' },
  { name: 'Sporty Kids Trainer', price: 64.99, rating: 4.9, reviews: 167, image: 'SILLENORTH-Kids-Toddler-Shoes-Boys-Girls-Breathable-Sneakers-Athletic-Running-Shoes-Toddler-Little-Kids-Big-Kids_cc554195-9ee3-41c7-ab88-d1f96d3a71bc.c05d66f8ea92f4110da1f836cd0c792d.avif', badge: 'New' },
  { name: 'Comfy Kids Slip-On', price: 39.99, rating: 4.5, reviews: 203, image: '1005Cedar_1_1080x1080.webp' },
  { name: 'Adventure Hiking Kids', price: 69.99, rating: 4.8, reviews: 98, image: '41PAQgtT-cL.jpg' }
];

/* ---------- Product Data ---------- */
const bestSellers = [
  {
    name: 'Air Max Pro Runner',
    price: 149.99,
    oldPrice: 189.99,
    rating: 4.8,
    reviews: 234,
    image: 'images/products/runner.jpg',
    badge: 'Best Seller'
  },
  {
    name: 'Classic Leather Oxford',
    price: 199.99,
    rating: 4.9,
    reviews: 189,
    image: 'images/products/men-oxford.jpg'
  },
  {
    name: 'Urban Street Sneaker',
    price: 129.99,
    oldPrice: 159.99,
    rating: 4.7,
    reviews: 312,
    image: 'images/products/men-sneaker.jpg',
    badge: 'Sale'
  },
  {
    name: 'Comfort Slide Sandal',
    price: 59.99,
    rating: 4.6,
    reviews: 156,
    image: 'images/products/sandal-slide.jpg'
  },
  {
    name: 'Performance Training Shoe',
    price: 169.99,
    rating: 4.8,
    reviews: 278,
    image: 'images/products/men-training.jpg',
    badge: 'New'
  },
  {
    name: 'Premium Chelsea Boot',
    price: 249.99,
    rating: 4.9,
    reviews: 145,
    image: 'images/products/men-boot.jpg'
  },
  {
    name: 'Retro High-Top Sneaker',
    price: 139.99,
    oldPrice: 179.99,
    rating: 4.7,
    reviews: 203,
    image: 'images/products/men-hightop.jpg',
    badge: 'Sale'
  },
  {
    name: 'Minimalist White Sneaker',
    price: 119.99,
    rating: 4.8,
    reviews: 367,
    image: 'images/products/men-white.jpg',
    badge: 'Best Seller'
  }
];

const newArrivals = [
  {
    name: 'Cloud Walk Lite',
    price: 134.99,
    rating: 5.0,
    reviews: 42,
    image: 'images/products/women-sneaker.jpg',
    badge: 'New'
  },
  {
    name: 'Velocity Sprint X',
    price: 189.99,
    rating: 4.9,
    reviews: 28,
    image: 'images/products/red-sneaker.jpg',
    badge: 'New'
  },
  {
    name: 'Elegance Heel Pump',
    price: 159.99,
    rating: 4.8,
    reviews: 35,
    image: 'images/products/women-heel.jpg',
    badge: 'New'
  },
  {
    name: 'Trail Blazer Hiking',
    price: 179.99,
    rating: 4.7,
    reviews: 19,
    image: 'images/products/hiking.jpg',
    badge: 'New'
  }
];

const productCollections = { men: menShoes, women: womenShoes, kids: kidsShoes };
let activeProductTab = 'men';
let selectedProductPrice = 0;
let selectedProductSize = '';

/* ---------- Search Index ---------- */
const searchPages = [
  { title: 'Home', desc: 'Back to homepage', href: '#home', icon: 'fa-house', keywords: ['home', 'main', 'start', 'الرئيسية', 'hero'] },
  { title: 'Why Us', desc: 'Our promise and features', href: '#why-us', icon: 'fa-gem', keywords: ['why', 'why us', 'promise', 'features', 'لماذا', 'لماذا نحن'] },
  { title: 'Categories', desc: 'Shop by category', href: '#categories', icon: 'fa-layer-group', keywords: ['categories', 'category', 'sections', 'أقسام', 'الأقسام'] },
  { title: 'New Arrivals', desc: 'Latest designs', href: '#new-arrivals', icon: 'fa-sparkles', keywords: ['new', 'arrivals', 'latest', 'وصل', 'حديثاً', 'جديد'] },
  { title: 'Sale', desc: 'Up to 50% off — limited time offers', href: '#sale', icon: 'fa-tag', keywords: ['sale', 'discount', 'off', 'deal', 'promo', 'تخفيضات', 'خصم'] },
  { title: 'Products', desc: 'Browse all footwear', href: '#products', icon: 'fa-shopping-bag', keywords: ['products', 'shop', 'shoes', 'men', 'women', 'kids', 'منتجات', 'رجالي', 'حريمي', 'أطفال'] },
  { title: 'Cart', desc: 'Complete your order', href: '#cart', icon: 'fa-cart-shopping', keywords: ['cart', 'checkout', 'order', 'buy', 'سلة', 'طلب'] },
  { title: 'Reviews', desc: 'Customer testimonials', href: '#reviews', icon: 'fa-star', keywords: ['reviews', 'testimonials', 'ratings', 'تقييمات', 'آراء'] },
  { title: 'Subscribe', desc: 'Newsletter & offers', href: '#newsletter', icon: 'fa-envelope-open-text', keywords: ['subscribe', 'newsletter', 'offers', 'اشترك', 'عروض'] },
  { title: 'Contact', desc: 'Get in touch with our team', href: '#contact', icon: 'fa-envelope', keywords: ['contact', 'email', 'phone', 'address', 'support', 'help', 'تواصل', 'اتصل'] },
  { title: 'FAQ', desc: 'Frequently asked questions', href: '#faq', icon: 'fa-circle-question', keywords: ['faq', 'questions', 'help', 'أسئلة', 'مساعدة'] }
];

function getAllProducts() {
  return [
    ...menShoes.map(p => ({ ...p, category: 'Men Shoes', href: '#products' })),
    ...womenShoes.map(p => ({ ...p, category: 'Women Shoes', href: '#products' })),
    ...kidsShoes.map(p => ({ ...p, category: 'Kids Shoes', href: '#products' })),
    ...newArrivals.map(p => ({ ...p, category: 'New Arrivals', href: '#new-arrivals' }))
  ];
}

/* ---------- Generate Star Rating HTML ---------- */
function generateStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  let starsHTML = '';

  for (let i = 0; i < fullStars; i++) {
    starsHTML += '<i class="fas fa-star"></i>';
  }
  if (hasHalf) {
    starsHTML += '<i class="fas fa-star-half-stroke"></i>';
  }
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);
  for (let i = 0; i < emptyStars; i++) {
    starsHTML += '<i class="far fa-star"></i>';
  }

  return starsHTML;
}

/* ---------- Product Color Options ---------- */
const COLOR_PALETTES = [
  [{ name: 'Black', hex: '#111111' }, { name: 'White', hex: '#f5f5f5' }, { name: 'Gray', hex: '#6b7280' }],
  [{ name: 'Navy', hex: '#1e3a5f' }, { name: 'Brown', hex: '#8B4513' }, { name: 'Tan', hex: '#d2b48c' }],
  [{ name: 'Black', hex: '#111111' }, { name: 'Red', hex: '#dc2626' }, { name: 'White', hex: '#ffffff' }],
  [{ name: 'Pink', hex: '#ec4899' }, { name: 'White', hex: '#ffffff' }, { name: 'Gold', hex: '#d4af37' }],
  [{ name: 'Blue', hex: '#2563eb' }, { name: 'Green', hex: '#16a34a' }, { name: 'Orange', hex: '#ff6b35' }],
  [{ name: 'Burgundy', hex: '#7f1d1d' }, { name: 'Black', hex: '#111111' }, { name: 'Beige', hex: '#f5f5dc' }]
];

function getProductColors(product, index) {
  if (product.colors) return product.colors;
  return COLOR_PALETTES[index % COLOR_PALETTES.length];
}

function generateColorOptions(colors) {
  const swatches = colors.map((color, i) => {
    const lightBorder = ['#ffffff', '#f5f5f5', '#f5f5dc', '#d2b48c'].includes(color.hex.toLowerCase());
    return `
      <button type="button"
        class="color-swatch${i === 0 ? ' active' : ''}"
        style="background-color: ${color.hex};${lightBorder ? ' border: 1px solid #ddd;' : ''}"
        data-color="${color.name}"
        aria-label="Select ${color.name}"
        title="${color.name}">
      </button>
    `;
  }).join('');

  return `
    <div class="product-colors">
      <span class="color-label">Color</span>
      <div class="color-swatches">${swatches}</div>
      <span class="selected-color-name">${colors[0].name}</span>
    </div>
  `;
}

/* ---------- Render Product Cards ---------- */
function createProductCard(product, index = 0) {
  const priceHTML = product.oldPrice
    ? `$${product.price.toFixed(2)}<span class="old-price">$${product.oldPrice.toFixed(2)}</span>`
    : `$${product.price.toFixed(2)}`;

  const badgeHTML = product.badge
    ? `<span class="product-badge">${product.badge}</span>`
    : '';

  const colors = getProductColors(product, index);
  const colorOptionsHTML = generateColorOptions(colors);

  return `
    <article class="product-card reveal">
      <div class="product-media">
        <div class="product-image">
          <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='images/products/runner.jpg'">
          ${badgeHTML}
          <button class="product-wishlist" aria-label="Add to wishlist">
            <i class="far fa-heart"></i>
          </button>
        </div>
        ${colorOptionsHTML}
      </div>
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <div class="product-rating">
          <div class="stars">${generateStars(product.rating)}</div>
          <span class="rating-count">(${product.reviews})</span>
        </div>
        <div class="product-footer">
          <span class="product-price">${priceHTML}</span>
          <div class="product-actions">
            <div class="product-size">
              <label class="size-label">${t('size')}</label>
              <input type="text" class="size-input" inputmode="numeric" placeholder="${t('size_ph')}" aria-label="Size for ${product.name}">
            </div>
            <button class="add-to-cart" data-name="${product.name}" data-price="${product.price}" data-color="${colors[0].name}" aria-label="Add ${product.name} to cart">
              <i class="fas fa-shopping-bag"></i>
            </button>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderProducts() {
  const newGrid = document.getElementById('newArrivalsGrid');
  if (newGrid) {
    newGrid.innerHTML = newArrivals.map((p, i) => createProductCard(p, i)).join('');
  }
  renderProductsTab(activeProductTab);
  observeRevealElements();
}

function renderProductsTab(tab) {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  const products = productCollections[tab] || menShoes;
  grid.innerHTML = products.map((p, i) => createProductCard(p, i)).join('');
  observeRevealElements();
}

function initProductTabs() {
  document.querySelectorAll('.product-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.product-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeProductTab = btn.dataset.tab;
      renderProductsTab(activeProductTab);
    });
  });
}

function initCategoryLinks() {
  document.querySelectorAll('.category-card[data-category]').forEach(card => {
    card.addEventListener('click', (e) => {
      const cat = card.dataset.category;
      if (!cat) return;
      e.preventDefault();
      activeProductTab = cat;
      document.querySelectorAll('.product-tab').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === cat);
      });
      renderProductsTab(cat);
      document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* ---------- Sticky Navbar ---------- */
function initNavbar() {
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active nav link based on scroll position
    const sections = document.querySelectorAll('section[id]');
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ---------- Mobile Menu Toggle ---------- */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
  });

  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

/* ---------- Scroll Reveal Animations ---------- */
function observeRevealElements() {
  const reveals = document.querySelectorAll('.reveal:not(.observed)');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('active');
          }, index * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  reveals.forEach(el => {
    el.classList.add('observed');
    observer.observe(el);
  });
}

function initScrollReveal() {
  observeRevealElements();
}

/* ---------- Sale Countdown Timer ---------- */
function initCountdown() {
  // Set sale end date to 7 days from now
  const saleEndDate = new Date();
  saleEndDate.setDate(saleEndDate.getDate() + 7);
  saleEndDate.setHours(23, 59, 59, 0);

  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = saleEndDate.getTime() - now;

    if (distance < 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

/* ---------- Shopping Cart ---------- */
let cartCount = 0;
let selectedShippingFee = null;
let placedOrders = JSON.parse(localStorage.getItem('shoezy-orders') || '[]');

function saveOrders() {
  localStorage.setItem('shoezy-orders', JSON.stringify(placedOrders));
}

function detectShippingFromAddress(address) {
  if (!address || !address.trim()) return null;
  const normalized = address.toLowerCase().trim();
  const cairoPatterns = ['cairo', 'القاهرة', 'قاهرة', 'nasr city', 'مدينة نصر', 'maadi', 'المعادي', 'heliopolis', 'مصر الجديدة', 'zamalek', 'الزمالك', 'downtown', 'وسط البلد'];
  const isCairo = cairoPatterns.some(p => normalized.includes(p));
  return isCairo ? 50 : 100;
}

function formatShippingLabel(fee) {
  if (fee === 50) return t('cart_shipping_cairo');
  if (fee === 100) return t('cart_shipping_out');
  return '';
}

function fillCartForm(name, price, color, size) {
  const productField = document.getElementById('cartProductName');
  const priceField = document.getElementById('cartPrice');
  const emptyNote = document.getElementById('cartEmptyNote');

  const productLabel = [name, color ? `(${color})` : ''].filter(Boolean).join(' ');
  if (productField) productField.value = productLabel;
  if (priceField) priceField.value = `$${parseFloat(price).toFixed(2)}`;
  selectedProductPrice = parseFloat(price);

  const cartSizeField = document.getElementById('cartSize');
  if (cartSizeField && size) cartSizeField.value = size;
  selectedProductSize = cartSizeField?.value.trim() || size || '';
  if (emptyNote) emptyNote.style.display = 'none';

  updateCartTotal();
  document.getElementById('cart')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function updateCartTotal() {
  const totalField = document.getElementById('cartTotal');
  const shippingField = document.getElementById('cartShipping');
  const addressInput = document.getElementById('cartAddress');
  if (!totalField || !shippingField) return;

  const address = addressInput?.value.trim() || '';
  if (address) {
    selectedShippingFee = detectShippingFromAddress(address);
    shippingField.value = formatShippingLabel(selectedShippingFee);
  } else {
    selectedShippingFee = null;
    shippingField.value = '';
    shippingField.placeholder = t('cart_shipping_pending');
  }

  if (selectedProductPrice > 0 && selectedShippingFee !== null) {
    const total = selectedProductPrice + selectedShippingFee;
    totalField.value = `$${total.toFixed(2)}`;
  } else if (selectedProductPrice > 0) {
    totalField.value = `$${selectedProductPrice.toFixed(2)}`;
  } else {
    totalField.value = '';
  }
}

function initSizeInputs() {
  document.addEventListener('input', (e) => {
    const sizeInput = e.target.closest('.size-input, #cartSize');
    if (!sizeInput) return;
    sizeInput.value = sizeInput.value.replace(/[^0-9]/g, '');
    sizeInput.classList.remove('size-error');
    if (sizeInput.id === 'cartSize') {
      selectedProductSize = sizeInput.value.trim();
    }
  });
}

function initCart() {
  document.addEventListener('click', (e) => {
    const cartBtn = e.target.closest('.add-to-cart');
    if (cartBtn) {
      const card = cartBtn.closest('.product-card');
      const sizeInput = card?.querySelector('.size-input');
      const productSize = sizeInput?.value.trim() || '';

      const productName = cartBtn.dataset.name;
      const productPrice = cartBtn.dataset.price;
      const productColor = cartBtn.dataset.color || '';
      fillCartForm(productName, productPrice, productColor, productSize);
      showToast(`${productName} ${t('toast_added')}`);

      const cartSizeField = document.getElementById('cartSize');
      cartSizeField?.focus();

      cartBtn.style.transform = 'scale(1.3)';
      setTimeout(() => { cartBtn.style.transform = ''; }, 300);
    }

    const wishlistBtn = e.target.closest('.product-wishlist');
    if (wishlistBtn) {
      const icon = wishlistBtn.querySelector('i');
      icon.classList.toggle('far');
      icon.classList.toggle('fas');
      if (icon.classList.contains('fas')) {
        wishlistBtn.style.color = '#ff6b35';
        showToast(t('toast_wishlist'));
      }
    }
  });
}

function initCartForm() {
  const form = document.getElementById('cartForm');
  const nameInput = document.getElementById('cartBuyerName');
  const phoneInput = document.getElementById('cartPhone');
  const emailInput = document.getElementById('cartEmail');
  const addressInput = document.getElementById('cartAddress');
  const sizeInput = document.getElementById('cartSize');

  addressInput?.addEventListener('input', updateCartTotal);

  nameInput?.addEventListener('input', () => {
    nameInput.value = nameInput.value.replace(/[^A-Za-z\u0600-\u06FF\s]/g, '');
  });

  phoneInput?.addEventListener('input', () => {
    phoneInput.value = phoneInput.value.replace(/[^0-9]/g, '');
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const errName = document.getElementById('errName');
    const errPhone = document.getElementById('errPhone');
    const errEmail = document.getElementById('errEmail');
    const errAddress = document.getElementById('errAddress');
    const errSize = document.getElementById('errSize');

    [errName, errPhone, errEmail, errAddress, errSize].forEach(el => { if (el) el.textContent = ''; });

    if (!nameInput.value.trim() || !/^[A-Za-z\u0600-\u06FF\s]+$/.test(nameInput.value.trim())) {
      if (errName) errName.textContent = t('err_name');
      valid = false;
    }
    if (!phoneInput.value.trim() || !/^[0-9]+$/.test(phoneInput.value.trim())) {
      if (errPhone) errPhone.textContent = t('err_phone');
      valid = false;
    }
    if (!emailInput.value.trim() || !emailInput.validity.valid) {
      if (errEmail) errEmail.textContent = t('err_email');
      valid = false;
    }
    if (!document.getElementById('cartProductName')?.value.trim()) {
      showToast(t('cart_empty'));
      valid = false;
    }
    if (!sizeInput?.value.trim() || !/^[0-9]+$/.test(sizeInput.value.trim())) {
      if (errSize) errSize.textContent = t('err_size');
      sizeInput?.classList.add('size-error');
      valid = false;
    }
    if (!addressInput.value.trim()) {
      if (errAddress) errAddress.textContent = t('err_required');
      valid = false;
    }

    updateCartTotal();
    if (valid && selectedShippingFee === null) {
      if (errAddress) errAddress.textContent = t('err_address_shipping');
      valid = false;
    }

    if (valid) {
      const order = {
        id: Date.now(),
        buyerName: nameInput.value.trim(),
        phone: phoneInput.value.trim(),
        email: emailInput.value.trim(),
        product: document.getElementById('cartProductName').value.trim(),
        size: selectedProductSize,
        price: selectedProductPrice,
        shipping: selectedShippingFee,
        shippingLabel: formatShippingLabel(selectedShippingFee),
        address: addressInput.value.trim(),
        total: selectedProductPrice + selectedShippingFee,
        date: new Date().toLocaleString(currentLang === 'ar' ? 'ar-EG' : 'en-US')
      };

      placedOrders.unshift(order);
      saveOrders();
      updateCartCountFromOrders();

      showToast(t('toast_order'));
      form.reset();
      selectedProductPrice = 0;
      selectedProductSize = '';
      selectedShippingFee = null;
      document.getElementById('cartEmptyNote').style.display = 'block';
      document.getElementById('cartShipping').placeholder = t('cart_shipping_pending');
    }
  });
}

function updateCartCountFromOrders() {
  cartCount = placedOrders.length;
  updateCartCount();
}

function renderOrdersList() {
  const list = document.getElementById('ordersList');
  if (!list) return;

  if (placedOrders.length === 0) {
    list.innerHTML = `<p class="orders-empty" data-i18n="orders_empty">${t('orders_empty')}</p>`;
    return;
  }

  list.innerHTML = placedOrders.map(order => `
    <article class="order-item">
      <div class="order-item-header">
        <strong>${order.product}</strong>
        <span class="order-total">$${order.total.toFixed(2)}</span>
      </div>
      <div class="order-item-details">
        <span>${t('cart_price')}: $${order.price.toFixed(2)}</span>
        <span>${t('cart_shipping')}: ${order.shippingLabel || order.shipping + ' EGP'}</span>
        <span>${t('size')}: ${order.size || '—'}</span>
      </div>
      <div class="order-item-meta">
        <span><i class="fas fa-user"></i> ${order.buyerName}</span>
        <span><i class="fas fa-map-marker-alt"></i> ${order.address}</span>
        <span><i class="fas fa-clock"></i> ${order.date}</span>
      </div>
    </article>
  `).join('');
}

function initOrdersModal() {
  const headerCartBtn = document.getElementById('headerCartBtn');
  const ordersOverlay = document.getElementById('ordersOverlay');
  const ordersClose = document.getElementById('ordersClose');

  updateCartCountFromOrders();

  function openOrders() {
    renderOrdersList();
    ordersOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeOrders() {
    ordersOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  headerCartBtn?.addEventListener('click', openOrders);
  ordersClose?.addEventListener('click', closeOrders);

  ordersOverlay?.addEventListener('click', (e) => {
    if (e.target === ordersOverlay) closeOrders();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && ordersOverlay?.classList.contains('active')) {
      closeOrders();
    }
  });
}

function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

function updateCartCount() {
  const cartCountEl = document.querySelector('.cart-count');
  if (cartCountEl) {
    cartCountEl.textContent = cartCount;
    cartCountEl.style.transform = 'scale(1.3)';
    setTimeout(() => {
      cartCountEl.style.transform = '';
    }, 200);
  }
}

/* ---------- Color Selection ---------- */
function initColorSelection() {
  document.addEventListener('click', (e) => {
    const swatch = e.target.closest('.color-swatch');
    if (!swatch) return;

    e.preventDefault();
    const card = swatch.closest('.product-card');
    if (!card) return;

    card.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
    swatch.classList.add('active');

    const colorName = swatch.dataset.color;
    const colorLabel = card.querySelector('.selected-color-name');
    if (colorLabel) colorLabel.textContent = colorName;

    const cartBtn = card.querySelector('.add-to-cart');
    if (cartBtn) cartBtn.dataset.color = colorName;
  });
}

/* ---------- Form Handlers ---------- */
function initForms() {
  const newsletterForm = document.getElementById('newsletterForm');
  const contactForm = document.getElementById('contactForm');

  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast(t('toast_subscribe'));
    e.target.reset();
  });

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast(t('toast_contact'));
    e.target.reset();
  });
}

/* ---------- Toast Notification ---------- */
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

/* ---------- Search Functionality ---------- */
function initSearch() {
  const searchBtn = document.getElementById('searchBtn');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchClose = document.getElementById('searchClose');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');

  function openSearch() {
    searchOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(() => searchInput.focus(), 300);
  }

  function closeSearch() {
    searchOverlay.classList.remove('active');
    document.body.style.overflow = '';
    searchInput.value = '';
    searchResults.innerHTML = '';
  }

  function getSearchTarget(query) {
    const normalizedQuery = query.toLowerCase();

    const matchedPage = searchPages.find(page =>
      page.title.toLowerCase().includes(normalizedQuery) ||
      page.keywords.some(keyword => keyword.includes(normalizedQuery) || normalizedQuery.includes(keyword))
    );

    if (matchedPage) {
      return matchedPage.href;
    }

    const matchedProduct = getAllProducts().find(product =>
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery)
    );

    return matchedProduct ? matchedProduct.href : '';
  }

  function goToSearchTarget(query) {
    const targetHref = getSearchTarget(query);

    if (!targetHref) {
      searchResults.innerHTML = `
        <div class="search-no-results">
          <i class="fas fa-search"></i>
          <p>No results for "<strong>${query}</strong>"</p>
        </div>
      `;
      return;
    }

    closeSearch();

    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (hamburger && navLinks) {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    }

    const target = document.querySelector(targetHref);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  searchBtn.addEventListener('click', openSearch);
  searchClose.addEventListener('click', closeSearch);

  searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) closeSearch();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
      closeSearch();
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      openSearch();
    }
  });

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      goToSearchTarget(searchInput.value.trim());
    }
  });

  searchInput.addEventListener('input', () => {
    searchResults.innerHTML = '';
  });
}