// ===== PRODUCT DATA =====
const products = [
  {
    id: 1, category: 'engine',
    icon: '⚙️', brand: 'HINO', badge: 'অরিজিনাল',
    name: 'ইঞ্জিন পিস্টন সেট',
    desc: 'HINO Ranger/Dutro ইঞ্জিনের জন্য উচ্চমানের পিস্টন সেট (৬ পিস)।',
    compat: ['HINO Ranger', 'HINO Dutro'],
    price: 18500, oldPrice: 21000
  },
  {
    id: 2, category: 'brake',
    icon: '🔧', brand: 'ISUZU', badge: 'সেল',
    name: 'ফ্রন্ট ব্রেক প্যাড সেট',
    desc: 'ISUZU Forward/Giga ট্রাকের জন্য উন্নত মানের সিরামিক ব্রেক প্যাড।',
    compat: ['ISUZU Forward', 'ISUZU Giga'],
    price: 4800, oldPrice: 5500
  },
  {
    id: 3, category: 'filter',
    icon: '🪄', brand: 'MANN+HUMMEL', badge: 'জনপ্রিয়',
    name: 'এয়ার ফিল্টার',
    desc: 'সকল প্রধান ব্র্যান্ডের ট্রাক ও লরির জন্য উচ্চকার্যকর এয়ার ফিল্টার।',
    compat: ['HINO', 'ISUZU', 'TATA'],
    price: 1200, oldPrice: null
  },
  {
    id: 4, category: 'electrical',
    icon: '⚡', brand: 'DENSO', badge: 'অরিজিনাল',
    name: 'অলটারনেটর ১২V/১৫০A',
    desc: 'HINO/ISUZU ট্রাকের জন্য টেকসই ডেনসো অলটারনেটর, লং লাইফ ওয়ারেন্টি সহ।',
    compat: ['HINO 700', 'ISUZU CXZ'],
    price: 22000, oldPrice: 25000
  },
  {
    id: 5, category: 'suspension',
    icon: '🔩', brand: 'TATA', badge: 'সেল',
    name: 'লিফ স্প্রিং সেট (রিয়ার)',
    desc: 'TATA LPT/Prima সিরিজের জন্য মজবুত রিয়ার লিফ স্প্রিং সেট।',
    compat: ['TATA LPT 709', 'TATA Prima'],
    price: 12500, oldPrice: 14000
  },
  {
    id: 6, category: 'cooling',
    icon: '❄️', brand: 'ASHOK LEYLAND', badge: 'নতুন',
    name: 'রেডিয়েটর অ্যাসেম্বলি',
    desc: 'Ashok Leyland 1616/2516 ট্রাকের জন্য পূর্ণ রেডিয়েটর অ্যাসেম্বলি।',
    compat: ['AL 1616', 'AL 2516'],
    price: 32000, oldPrice: 36000
  },
  {
    id: 7, category: 'engine',
    icon: '⚙️', brand: 'MITSUBISHI', badge: 'অরিজিনাল',
    name: 'ক্র্যাংকশ্যাফট বেয়ারিং',
    desc: 'Mitsubishi Fuso ইঞ্জিনের জন্য উচ্চমানের ক্র্যাংকশ্যাফট বেয়ারিং সেট।',
    compat: ['Mitsubishi Fuso', 'Canter'],
    price: 6500, oldPrice: null
  },
  {
    id: 8, category: 'filter',
    icon: '🪄', brand: 'MANN+HUMMEL', badge: 'জনপ্রিয়',
    name: 'অয়েল ফিল্টার',
    desc: 'সব ধরনের ডিজেল ইঞ্জিনের জন্য প্রিমিয়াম অয়েল ফিল্টার — দীর্ঘস্থায়ী সুরক্ষা।',
    compat: ['HINO', 'ISUZU', 'Mitsubishi'],
    price: 850, oldPrice: null
  },
  {
    id: 9, category: 'brake',
    icon: '🔧', brand: 'VOLVO', badge: 'প্রিমিয়াম',
    name: 'ব্রেক ড্রাম',
    desc: 'Volvo FH/FM সিরিজের জন্য টেকসই ঢালাই লোহার ব্রেক ড্রাম।',
    compat: ['Volvo FH', 'Volvo FM'],
    price: 15000, oldPrice: 17500
  },
  {
    id: 10, category: 'electrical',
    icon: '⚡', brand: 'DENSO', badge: 'অরিজিনাল',
    name: 'স্টার্টার মোটর ২৪V',
    desc: 'HINO/ISUZU বড় ট্রাকের জন্য শক্তিশালী ২৪V স্টার্টার মোটর।',
    compat: ['HINO 500', 'ISUZU EXZ'],
    price: 19800, oldPrice: 22000
  },
  {
    id: 11, category: 'suspension',
    icon: '🔩', brand: 'ISUZU', badge: 'সেল',
    name: 'শক অ্যাবজর্বার (ফ্রন্ট)',
    desc: 'ISUZU Forward সিরিজের জন্য উন্নত গ্যাস-ফিলড শক অ্যাবজর্বার।',
    compat: ['ISUZU Forward', 'NHR'],
    price: 8500, oldPrice: 9800
  },
  {
    id: 12, category: 'cooling',
    icon: '❄️', brand: 'HINO', badge: 'নতুন',
    name: 'কুলিং ফ্যান ক্লাচ',
    desc: 'HINO 500/700 সিরিজের জন্য অটো টেম্পারেচার-কন্ট্রোল কুলিং ফ্যান ক্লাচ।',
    compat: ['HINO 500', 'HINO 700'],
    price: 14500, oldPrice: 16000
  }
];

// ===== STATE =====
let cart = [];
let activeCategory = 'all';
let selectedPaymentMethod = '';

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderProducts(products);
});

// ===== RENDER PRODUCTS =====
function renderProducts(list) {
  const grid = document.getElementById('productsGrid');
  if (list.length === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:3rem;color:#64748b">কোনো পণ্য পাওয়া যায়নি।</div>';
    return;
  }
  grid.innerHTML = list.map((p, i) => `
    <div class="product-card" style="animation-delay:${i * 0.07}s">
      <div class="product-img">
        <span>${p.icon}</span>
        ${p.badge ? `<div class="product-badge">${p.badge}</div>` : ''}
      </div>
      <div class="product-info">
        <div class="product-brand">${p.brand}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-compat">
          ${p.compat.map(c => `<span class="compat-tag">${c}</span>`).join('')}
        </div>
        <div class="product-footer">
          <div class="product-price">
            <span class="price-main">৳${p.price.toLocaleString('bn-BD')}</span>
            ${p.oldPrice ? `<span class="price-old">৳${p.oldPrice.toLocaleString('bn-BD')}</span>` : ''}
          </div>
          <button class="add-btn" onclick="addToCart(${p.id})">+ কার্টে যোগ করুন</button>
        </div>
      </div>
    </div>
  `).join('');
}

// ===== FILTER =====
function filterByCategory(cat) {
  activeCategory = cat;
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.classList.toggle('active', b.textContent.trim() === getCatLabel(cat) || cat === 'all' && b.textContent.trim() === 'সব পণ্য');
  });
  const filtered = cat === 'all' ? products : products.filter(p => p.category === cat);
  renderProducts(filtered);
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

function getCatLabel(cat) {
  const map = { all: 'সব পণ্য', engine: 'ইঞ্জিন', brake: 'ব্রেক', filter: 'ফিল্টার', electrical: 'ইলেকট্রিক্যাল', suspension: 'সাসপেনশন', cooling: 'কুলিং' };
  return map[cat] || '';
}

function filterProducts(query) {
  const q = query.toLowerCase().trim();
  if (!q) { renderProducts(products); return; }
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q) ||
    p.desc.toLowerCase().includes(q) ||
    p.compat.some(c => c.toLowerCase().includes(q))
  );
  renderProducts(filtered);
}

// ===== CART =====
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCart();
  showToast(`✓ "${product.name}" কার্টে যোগ হয়েছে`);
}

function updateCart() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartCount').textContent = count;
  renderCartItems();
  updateCartTotal();
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  if (cart.length === 0) {
    container.innerHTML = '<div class="cart-empty">কার্ট খালি আছে 🛒</div>';
    footer.style.display = 'none';
    return;
  }
  footer.style.display = 'block';
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-icon">${item.icon}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">৳${(item.price * item.qty).toLocaleString('bn-BD')}</div>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
        <span class="qty-val">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    </div>
  `).join('');
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  updateCart();
}

function updateCartTotal() {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('cartTotal').textContent = `৳${total.toLocaleString('bn-BD')}`;
}

// ===== TOGGLE CART =====
function toggleCart() {
  document.getElementById('cartSidebar').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
}

// ===== TOGGLE SEARCH =====
function toggleSearch() {
  document.getElementById('searchBar').classList.toggle('open');
}

// ===== TOGGLE MENU (mobile) =====
function toggleMenu() {
  const nav = document.querySelector('.nav-links');
  if (nav.style.display === 'flex') {
    nav.style.display = 'none';
  } else {
    nav.style.display = 'flex';
    nav.style.flexDirection = 'column';
    nav.style.position = 'absolute';
    nav.style.top = '100%';
    nav.style.left = '0'; nav.style.right = '0';
    nav.style.background = '#0a1628';
    nav.style.padding = '1rem 1.5rem 1.5rem';
    nav.style.gap = '1rem';
    nav.style.zIndex = '999';
  }
}

// ===== PAYMENT =====
function showPayment() {
  if (cart.length === 0) { showToast('কার্ট খালি আছে!'); return; }
  toggleCart();
  document.getElementById('paymentModal').style.display = 'flex';
}

function closePayment() {
  document.getElementById('paymentModal').style.display = 'none';
  document.getElementById('orderForm').style.display = 'none';
  document.getElementById('cardFields').style.display = 'none';
  document.getElementById('mobilePay').style.display = 'none';
}

function selectPayment(method) {
  selectedPaymentMethod = method;
  const form = document.getElementById('orderForm');
  const cardFields = document.getElementById('cardFields');
  const mobilePay = document.getElementById('mobilePay');

  form.style.display = 'flex';
  cardFields.style.display = 'none';
  mobilePay.style.display = 'none';

  const labels = {
    'bKash': '📱 bKash দিয়ে পেমেন্ট',
    'Nagad': '📱 Nagad দিয়ে পেমেন্ট',
    'Rocket': '📱 Rocket দিয়ে পেমেন্ট',
    'Card': '💳 কার্ড দিয়ে পেমেন্ট',
    'COD': '💵 ক্যাশ অন ডেলিভারি'
  };
  document.getElementById('selectedMethod').textContent = labels[method] || method;

  if (method === 'Card') {
    cardFields.style.display = 'block';
  } else if (['bKash', 'Nagad', 'Rocket'].includes(method)) {
    mobilePay.style.display = 'block';
  }
}

function placeOrder() {
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const address = document.getElementById('custAddress').value.trim();

  if (!name || !phone || !address) {
    showToast('⚠️ সকল তথ্য পূরণ করুন');
    return;
  }

  closePayment();
  cart = [];
  updateCart();

  showToast(`🎉 অর্ডার সফল! ধন্যবাদ ${name}!`);
}

// ===== CONTACT =====
function submitContact(e) {
  e.preventDefault();
  showToast('✓ বার্তা পাঠানো হয়েছে। আমরা শীঘ্রই যোগাযোগ করব!');
  e.target.reset();
}

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}
