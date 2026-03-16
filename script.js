/* =============================================================
   script.js — Mahaveer Electronic & Furniture
   Products load from JSONBin.io (cloud) so all devices stay
   in sync. Falls back to localStorage if cloud is unavailable.
   ============================================================= */

/* ─── JSONBIN CONFIG (set these after creating your bin) ──────
   HOW TO SETUP:
   1. Go to https://jsonbin.io and create a free account
   2. Go to API Keys → copy your Secret Key
   3. Paste it below as JSONBIN_SECRET
   4. Leave JSONBIN_BIN_ID empty on first run — it auto-creates
   ──────────────────────────────────────────────────────────── */
const JSONBIN_SECRET  = "$2a$10$RnVRiRdiU9Nu16PPFyRDfudWqTlOTYAnIFL8VSwJElZ5lAdWLgobe";
const JSONBIN_BIN_ID  = "YOUR_BIN_ID_HERE";        // ← Auto-filled after first admin save

const SHOP_PHONE           = "84218888476";
const PRODUCTS_STORAGE_KEY = "mahaveer_products";  // localStorage fallback key

/* ─── DEFAULT PRODUCTS (used if cloud + localStorage both empty) */
const DEFAULT_PRODUCT_DATA = [
  {
    id: 1, category: "Electronics",
    name: 'Samsung 43" 4K Smart TV',
    desc: "Experience stunning 4K UHD resolution with crystal-clear picture quality. Smart TV with built-in apps, voice control and seamless connectivity.",
    price: 28999, originalPrice: 38000, discount: 24,
    img: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&auto=format&fit=crop&q=80"
  },
  {
    id: 2, category: "Speakers",
    name: "JBL Bluetooth Speaker",
    desc: "Powerful 20W portable Bluetooth speaker with 360° surround sound, IPX5 waterproof rating and 12-hour battery life.",
    price: 3499, originalPrice: 5000, discount: 30,
    img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&auto=format&fit=crop&q=80"
  },
  {
    id: 3, category: "Mobile Accessories",
    name: "Wireless Earbuds Pro",
    desc: "True wireless earbuds with active noise cancellation, 30-hour total battery life and premium sound quality.",
    price: 1899, originalPrice: 2999, discount: 37,
    img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&auto=format&fit=crop&q=80"
  },
  {
    id: 4, category: "Furniture",
    name: "Modern Sofa Set (3+1+1)",
    desc: "Premium fabric sofa set with solid wood frame. Ultra-comfortable seating with stylish modern design for your living room.",
    price: 24999, originalPrice: 35000, discount: 29,
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&auto=format&fit=crop&q=80"
  },
  {
    id: 5, category: "Chargers",
    name: "65W Fast Charger USB-C",
    desc: "Super fast 65W GaN charger with 3 ports (2×USB-C + 1×USB-A). Charges your laptop, phone and tablet simultaneously.",
    price: 1299, originalPrice: 1999, discount: 35,
    img: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&auto=format&fit=crop&q=80"
  },
  {
    id: 6, category: "Furniture",
    name: "Study Table with Shelf",
    desc: "Sturdy engineered wood study table with 3-tier bookshelf and cable management. Perfect for students and professionals.",
    price: 4999, originalPrice: 7500, discount: 33,
    img: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&auto=format&fit=crop&q=80"
  },
  {
    id: 7, category: "Accessories",
    name: "HDMI Cable 4K (2m)",
    desc: "High-speed HDMI 2.0 cable supporting 4K@60Hz, HDR, and 18Gbps bandwidth. Gold-plated connectors for best signal.",
    price: 399, originalPrice: 699, discount: 43,
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&auto=format&fit=crop&q=80"
  },
  {
    id: 8, category: "Electronics",
    name: "Ceiling Fan with Remote",
    desc: "Energy-efficient BLDC ceiling fan with remote control, 5-speed setting, and LED light. Saves up to 65% electricity.",
    price: 3999, originalPrice: 5500, discount: 27,
    img: "https://images.unsplash.com/photo-1567201080580-bfcc97dae346?w=400&auto=format&fit=crop&q=80"
  }
];

/* ─── FALLBACK IMAGE ─────────────────────────────────────────── */
const FALLBACK_IMG =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">' +
    '<rect width="200" height="200" fill="#e5e8f0"/>' +
    '<text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="#9ca3af" font-size="14">No Image</text>' +
    '</svg>'
  );

/* ─── LOAD PRODUCTS FROM JSONBIN (cloud) ────────────────────── */
async function loadProductsFromCloud() {
  if (!JSONBIN_SECRET || JSONBIN_SECRET === "YOUR_SECRET_KEY_HERE") {
    return null; // not configured yet
  }
  if (!JSONBIN_BIN_ID || JSONBIN_BIN_ID === "YOUR_BIN_ID_HERE") {
    return null; // bin not created yet
  }
  try {
    const res = await fetch(`https://api.jsonbin.io/v3/b/${JSONBIN_BIN_ID}/latest`, {
      headers: { "X-Master-Key": JSONBIN_SECRET }
    });
    if (!res.ok) return null;
    const data = await res.json();
    const products = data.record?.products;
    if (Array.isArray(products) && products.length > 0) {
      // Cache in localStorage for offline fallback
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
      return products;
    }
  } catch (e) { /* network error — fall through */ }
  return null;
}

/* ─── LOAD PRODUCTS (cloud → localStorage → defaults) ───────── */
async function loadProducts() {
  // 1. Try cloud first
  const cloud = await loadProductsFromCloud();
  if (cloud) return cloud;

  // 2. Fall back to localStorage cache
  try {
    const stored = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch (e) {}

  // 3. Last resort: built-in defaults
  localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(DEFAULT_PRODUCT_DATA));
  return DEFAULT_PRODUCT_DATA;
}

/* ─── RENDER PRODUCTS ────────────────────────────────────────── */
function renderProducts(list, filter = null) {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  const filtered = filter ? list.filter(p => p.category === filter) : list;

  if (filtered.length === 0) {
    grid.innerHTML = '<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;padding:40px 0">No products found in this category.</p>';
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <div class="product-card fade-up" onclick="openModal(${p.id})" role="button" aria-label="View ${p.name}">
      <div class="product-img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.src='${FALLBACK_IMG}'">
        <span class="discount-badge">${p.discount}% OFF</span>
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-pricing">
          <span class="price-new">₹${p.price.toLocaleString("en-IN")}</span>
          <span class="price-old">₹${p.originalPrice.toLocaleString("en-IN")}</span>
        </div>
        <button class="btn-view">View Details</button>
      </div>
    </div>
  `).join("");

  observeFadeUps();
}

/* ─── FILTER BY CATEGORY ─────────────────────────────────────── */
let _allProducts = [];

function filterCategory(cat) {
  renderProducts(_allProducts, cat);
  setTimeout(() => {
    const sec = document.getElementById("products");
    if (sec) sec.scrollIntoView({ behavior: "smooth" });
  }, 100);
}

/* ─── PRODUCT MODAL ──────────────────────────────────────────── */
function openModal(id) {
  const p = _allProducts.find(x => x.id === id);
  if (!p) return;

  document.getElementById("modalImg").src              = p.img;
  document.getElementById("modalImg").alt              = p.name;
  document.getElementById("modalCat").textContent      = p.category;
  document.getElementById("modalTitle").textContent    = p.name;
  document.getElementById("modalDesc").textContent     = p.desc;
  document.getElementById("modalPriceNew").textContent = "₹" + p.price.toLocaleString("en-IN");
  document.getElementById("modalPriceOld").textContent = "₹" + p.originalPrice.toLocaleString("en-IN");
  document.getElementById("modalDiscount").textContent = p.discount + "% OFF";

  const msg = `Hi! I'm interested in *${p.name}* (₹${p.price.toLocaleString("en-IN")}). Please provide more details.`;
  document.getElementById("modalWA").href = `https://wa.me/${SHOP_PHONE}?text=${encodeURIComponent(msg)}`;

  document.getElementById("modalOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

function closeModalOnBg(e) {
  if (e.target === document.getElementById("modalOverlay")) closeModal();
}

document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

/* ─── HERO SLIDER ────────────────────────────────────────────── */
let currentSlide = 0;
const TOTAL_SLIDES = 4;
let autoTimer;

(function buildDots() {
  const nav = document.getElementById("sliderNav");
  if (!nav) return;
  for (let i = 0; i < TOTAL_SLIDES; i++) {
    const dot = document.createElement("button");
    dot.className = "slider-dot" + (i === 0 ? " active" : "");
    dot.addEventListener("click", () => { goSlide(i); resetAuto(); });
    nav.appendChild(dot);
  }
})();

function goSlide(n) {
  currentSlide = ((n % TOTAL_SLIDES) + TOTAL_SLIDES) % TOTAL_SLIDES;
  const slider = document.getElementById("slider");
  if (slider) slider.style.transform = `translateX(-${currentSlide * 100}%)`;
  document.querySelectorAll(".slider-dot").forEach((d, i) =>
    d.classList.toggle("active", i === currentSlide));
}

function changeSlide(dir) { goSlide(currentSlide + dir); resetAuto(); }

function resetAuto() {
  clearInterval(autoTimer);
  autoTimer = setInterval(() => changeSlide(1), 5000);
}

const heroEl = document.querySelector(".hero");
if (heroEl) {
  heroEl.addEventListener("mouseenter", () => clearInterval(autoTimer));
  heroEl.addEventListener("mouseleave", resetAuto);
}
resetAuto();

/* ─── MOBILE MENU ────────────────────────────────────────────── */
function toggleMenu() {
  const menu = document.getElementById("mobileMenu");
  if (!menu) return;
  const isOpen = menu.classList.toggle("open");
  document.body.style.overflow = isOpen ? "hidden" : "";
}

function closeMobileOnBg(e) {
  if (e.target === document.getElementById("mobileMenu")) toggleMenu();
}

/* ─── BACK TO TOP ────────────────────────────────────────────── */
window.addEventListener("scroll", () => {
  const btn = document.getElementById("backTop");
  if (btn) btn.classList.toggle("visible", window.scrollY > 400);
});

/* ─── FADE-UP ANIMATION ──────────────────────────────────────── */
function observeFadeUps() {
  const els = document.querySelectorAll(".fade-up:not(.visible)");
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  els.forEach(el => obs.observe(el));
}

/* ─── INIT ───────────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", async () => {
  _allProducts = await loadProducts();
  renderProducts(_allProducts);
  observeFadeUps();
});
