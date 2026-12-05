/* =========================================
   KOPI SENJA — script.js
   ========================================= */
'use strict';

// Menandai bahwa JavaScript aktif (dipakai CSS untuk animasi)
document.documentElement.classList.add('js');

/* ---------- PENGATURAN (ubah di sini) ---------- */
const CONFIG = {
  waNumber: '6281234567890',        // GANTI dengan nomor WhatsApp, format 62 tanpa 0 / +
  shopName: 'KOPI SENJA',
  timeZone: 'Asia/Jakarta'
};

/* ---------- DATA MENU ---------- */
const MENU = [
  // Kopi
  { id: 'k1', category: 'kopi', name: 'Kopi Susu Senja', desc: 'Espresso, susu segar, dan gula aren.', price: 26000, badge: 'Signature' },
  { id: 'k2', category: 'kopi', name: 'Espresso', desc: 'Double shot, pekat dan harum.', price: 18000 },
  { id: 'k3', category: 'kopi', name: 'Americano', desc: 'Espresso dengan air panas, ringan dan bersih.', price: 22000 },
  { id: 'k4', category: 'kopi', name: 'Cafe Latte', desc: 'Espresso dengan susu steamed yang lembut.', price: 28000 },
  { id: 'k5', category: 'kopi', name: 'Cappuccino', desc: 'Espresso, susu, dan foam tebal.', price: 28000 },
  { id: 'k6', category: 'kopi', name: 'V60 Manual Brew', desc: 'Seduh manual, biji pilihan hari ini.', price: 32000 },

  // Non-Kopi
  { id: 'n1', category: 'nonkopi', name: 'Matcha Latte', desc: 'Matcha premium dengan susu.', price: 30000 },
  { id: 'n2', category: 'nonkopi', name: 'Cokelat Hangat', desc: 'Cokelat pekat yang creamy.', price: 26000 },
  { id: 'n3', category: 'nonkopi', name: 'Teh Rempah Senja', desc: 'Teh hitam, jahe, dan serai.', price: 20000 },
  { id: 'n4', category: 'nonkopi', name: 'Lemon Tea', desc: 'Teh dingin dengan perasan lemon segar.', price: 18000 },

  // Makanan
  { id: 'm1', category: 'makanan', name: 'Croissant Butter', desc: 'Renyah di luar, lembut di dalam.', price: 24000 },
  { id: 'm2', category: 'makanan', name: 'Roti Bakar Cokelat Keju', desc: 'Roti tebal dengan cokelat dan keju.', price: 22000 },
  { id: 'm3', category: 'makanan', name: 'Nasi Goreng Kampung', desc: 'Dengan telur, ayam suwir, dan kerupuk.', price: 35000 },
  { id: 'm4', category: 'makanan', name: 'Kentang Goreng', desc: 'Garing, dengan saus sambal atau mayo.', price: 20000 },
  { id: 'm5', category: 'makanan', name: 'Banana Cake', desc: 'Kue pisang lembut, dipanggang setiap pagi.', price: 22000 }
];

/* ---------- FUNGSI BANTU ---------- */
const $  = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);
const rupiah = (angka) => 'Rp ' + angka.toLocaleString('id-ID');

/* =========================================
   1. NAVBAR & MENU MOBILE
   ========================================= */
const navbar = $('#navbar');
const navToggle = $('#navToggle');
const navMenu = $('#navMenu');

function setNav(open) {
  navMenu.classList.toggle('open', open);
  navToggle.classList.toggle('active', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
  document.body.classList.toggle('no-scroll', open);
}

navToggle.addEventListener('click', () => setNav(!navMenu.classList.contains('open')));
$$('#navMenu a').forEach((link) => link.addEventListener('click', () => setNav(false)));
window.addEventListener('resize', () => { if (window.innerWidth >= 900) setNav(false); });

// Navbar menjadi gelap saat halaman di-scroll
function handleScroll() {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}
window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

/* =========================================
   2. ANIMASI MUNCUL SAAT SCROLL
   ========================================= */
const revealItems = $$('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((el) => observer.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add('visible'));
}

/* =========================================
   3. LINK WHATSAPP UMUM
   ========================================= */
function buildWaLink(message) {
  return 'https://wa.me/' + CONFIG.waNumber + '?text=' + encodeURIComponent(message);
}

$$('[data-wa]').forEach((link) => {
  link.href = buildWaLink('Halo ' + CONFIG.shopName + ', saya ingin memesan / bertanya.');
  link.target = '_blank';
  link.rel = 'noopener';
});

/* =========================================
   4. MENU (TAB + DAFTAR)
   ========================================= */
const menuList = $('#menuList');
const tabs = $$('.tab');

function renderMenu(category) {
  const items = MENU.filter((item) => item.category === category);

  menuList.innerHTML = items.map((item, i) => `
    <li class="menu-item" style="animation-delay:${i * 60}ms">
      <div class="menu-info">
        <div class="menu-head">
          <h3>${item.name}${item.badge ? `<span class="badge">${item.badge}</span>` : ''}</h3>
          <span class="menu-line"></span>
          <span class="menu-price">${rupiah(item.price)}</span>
        </div>
        <p class="menu-desc">${item.desc}</p>
      </div>
      <button class="add-btn" data-id="${item.id}" aria-label="Tambah ${item.name} ke pesanan">+</button>
    </li>
  `).join('');
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    renderMenu(tab.dataset.category);
  });
});

// Tombol "+" memakai event delegation (satu listener untuk semua tombol)
menuList.addEventListener('click', (e) => {
  const btn = e.target.closest('.add-btn');
  if (btn) addToCart(btn.dataset.id);
});

renderMenu('kopi');

/* =========================================
   5. KERANJANG PESANAN + WHATSAPP
   ========================================= */
const cart = {};   // contoh isi: { k1: 2, m1: 1 }

const orderFab = $('#orderFab');
const fabCount = $('#fabCount');
const orderPanel = $('#orderPanel');
const overlay = $('#overlay');
const orderList = $('#orderList');
const orderEmpty = $('#orderEmpty');
const orderTotal = $('#orderTotal');
const customerName = $('#customerName');
const sendWA = $('#sendWA');

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  renderCart();
  orderFab.classList.remove('bump');
  void orderFab.offsetWidth;          // memulai ulang animasi
  orderFab.classList.add('bump');
}

function changeQty(id, delta) {
  cart[id] = (cart[id] || 0) + delta;
  if (cart[id] <= 0) delete cart[id];
  renderCart();
}

function getCartItems() {
  return Object.keys(cart).map((id) => ({
    item: MENU.find((m) => m.id === id),
    qty: cart[id]
  }));
}

function buildOrderMessage(items, total) {
  const lines = ['Halo ' + CONFIG.shopName + ', saya ingin memesan:', ''];
  items.forEach(({ item, qty }) => {
    lines.push(qty + 'x ' + item.name + ' (' + rupiah(item.price * qty) + ')');
  });
  lines.push('', 'Total: ' + rupiah(total));

  const name = customerName.value.trim();
  if (name) lines.push('Atas nama: ' + name);
  return lines.join('\n');
}

function renderCart() {
  const items = getCartItems();
  const total = items.reduce((sum, { item, qty }) => sum + item.price * qty, 0);
  const count = items.reduce((sum, { qty }) => sum + qty, 0);

  fabCount.textContent = count;
  orderTotal.textContent = rupiah(total);
  orderEmpty.style.display = items.length ? 'none' : 'block';

  orderList.innerHTML = items.map(({ item, qty }) => `
    <li class="order-item">
      <div>
        <div class="order-item-name">${item.name}</div>
        <div class="order-item-price">${rupiah(item.price)} × ${qty} = ${rupiah(item.price * qty)}</div>
      </div>
      <div class="qty">
        <button data-id="${item.id}" data-delta="-1" aria-label="Kurangi ${item.name}">−</button>
        <span>${qty}</span>
        <button data-id="${item.id}" data-delta="1" aria-label="Tambah ${item.name}">+</button>
      </div>
    </li>
  `).join('');

  // Perbarui link WhatsApp setiap kali pesanan berubah
  if (items.length) {
    sendWA.href = buildWaLink(buildOrderMessage(items, total));
    sendWA.setAttribute('aria-disabled', 'false');
  } else {
    sendWA.href = '#';
    sendWA.setAttribute('aria-disabled', 'true');
  }
}

orderList.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-id]');
  if (btn) changeQty(btn.dataset.id, Number(btn.dataset.delta));
});

customerName.addEventListener('input', renderCart);

sendWA.addEventListener('click', (e) => {
  if (sendWA.getAttribute('aria-disabled') === 'true') e.preventDefault();
});

$('#clearOrder').addEventListener('click', () => {
  Object.keys(cart).forEach((id) => delete cart[id]);
  renderCart();
});

function setPanel(open) {
  orderPanel.classList.toggle('open', open);
  overlay.classList.toggle('show', open);
  orderPanel.setAttribute('aria-hidden', String(!open));
  document.body.classList.toggle('no-scroll', open);
}

orderFab.addEventListener('click', () => setPanel(true));
$('#orderClose').addEventListener('click', () => setPanel(false));
overlay.addEventListener('click', () => setPanel(false));

renderCart();

/* =========================================
   6. GALERI + LIGHTBOX
   ========================================= */
const galleryItems = Array.from($$('.gallery-item'));
const lightbox = $('#lightbox');
const lbImg = $('#lbImg');
const lbCaption = $('#lbCaption');
let currentIndex = 0;

function showPhoto(index) {
  currentIndex = (index + galleryItems.length) % galleryItems.length;
  const img = galleryItems[currentIndex].querySelector('img');
  lbImg.src = img.src.replace('w=700', 'w=1600');   // versi resolusi lebih besar
  lbImg.alt = img.alt;
  lbCaption.textContent = img.alt;
}

function setLightbox(open) {
  lightbox.classList.toggle('open', open);
  lightbox.setAttribute('aria-hidden', String(!open));
  document.body.classList.toggle('no-scroll', open);
}

galleryItems.forEach((item, index) => {
  item.addEventListener('click', () => {
    showPhoto(index);
    setLightbox(true);
  });
});

$('#lbClose').addEventListener('click', () => setLightbox(false));
$('#lbPrev').addEventListener('click', () => showPhoto(currentIndex - 1));
$('#lbNext').addEventListener('click', () => showPhoto(currentIndex + 1));
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) setLightbox(false); });

// Keyboard: Escape menutup, panah kiri/kanan berpindah foto
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    setLightbox(false);
    setPanel(false);
    setNav(false);
  }
  if (lightbox.classList.contains('open')) {
    if (e.key === 'ArrowLeft') showPhoto(currentIndex - 1);
    if (e.key === 'ArrowRight') showPhoto(currentIndex + 1);
  }
});

// Geser (swipe) di layar sentuh
let touchStartX = 0;
lightbox.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
lightbox.addEventListener('touchend', (e) => {
  const diff = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(diff) > 50) showPhoto(currentIndex + (diff < 0 ? 1 : -1));
}, { passive: true });

/* =========================================
   7. JAM OPERASIONAL & STATUS BUKA/TUTUP
   ========================================= */
function updateOpenStatus() {
  // Waktu sekarang di zona waktu kedai (WIB)
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: CONFIG.timeZone }));
  const day = now.getDay();                                  // 0 = Minggu ... 6 = Sabtu
  const minutes = now.getHours() * 60 + now.getMinutes();

  const openAt = 8 * 60;                                     // 08.00
  const closeAt = (day === 0 || day === 6) ? 23 * 60 : 22 * 60;
  const isOpen = minutes >= openAt && minutes < closeAt;

  $('#statusDot').className = 'status-dot ' + (isOpen ? 'open' : 'closed');
  $('#openStatus').textContent = isOpen
    ? 'Buka sekarang · tutup pukul ' + (closeAt / 60) + '.00 WIB'
    : 'Tutup sekarang · buka pukul 08.00 WIB';

  // Tandai baris hari ini pada tabel jam
  $$('.hours tr').forEach((row) => {
    const days = row.dataset.days.split(',');
    row.classList.toggle('today', days.includes(String(day)));
  });
}
updateOpenStatus();
setInterval(updateOpenStatus, 60000);

/* =========================================
   8. LAIN-LAIN
   ========================================= */
// Tahun otomatis di footer
$('#year').textContent = new Date().getFullYear();

// Jika sebuah gambar gagal dimuat, tampilkan latar cokelat sebagai cadangan
function markBrokenImage(img) {
  if (img.parentElement) img.parentElement.classList.add('img-fallback');
}
$$('img').forEach((img) => {
  if (img.complete && img.naturalWidth === 0) markBrokenImage(img);
  img.addEventListener('error', () => markBrokenImage(img));
});
