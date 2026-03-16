/* =============================================================
   admin.js — Mahaveer Admin Panel
   Handles: login, product CRUD, localStorage, export/import
   ============================================================= */

/* ─── CONFIGURATION ─────────────────────────────────────────── */
const ADMIN_PASSWORD_KEY = "mahaveer_admin_pw";
const PRODUCTS_KEY       = "mahaveer_products";
const SESSION_KEY        = "mahaveer_admin_session";
const DEFAULT_PASSWORD   = "mahaveer2024";   // ← Change after first login

/* ─── DEFAULT PRODUCT CATALOGUE ────────────────────────────── */
const DEFAULT_PRODUCTS = [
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


/* ═══════════════════════════════════════════════════════════════
   STORAGE HELPERS
   ═══════════════════════════════════════════════════════════════ */

function getPassword() {
  return localStorage.getItem(ADMIN_PASSWORD_KEY) || DEFAULT_PASSWORD;
}

function setPassword(pw) {
  localStorage.setItem(ADMIN_PASSWORD_KEY, pw);
}

function getProducts() {
  const raw = localStorage.getItem(PRODUCTS_KEY);
  if (raw) {
    try { return JSON.parse(raw); } catch (e) { /* fall through */ }
  }
  // First run — seed defaults
  saveProducts(DEFAULT_PRODUCTS);
  return DEFAULT_PRODUCTS;
}

function saveProducts(list) {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(list));
}

function isLoggedIn() {
  return sessionStorage.getItem(SESSION_KEY) === "1";
}


/* ═══════════════════════════════════════════════════════════════
   LOGIN / LOGOUT
   ═══════════════════════════════════════════════════════════════ */

function doLogin() {
  const pw = document.getElementById("loginPassword").value;
  const err = document.getElementById("loginError");

  if (!pw.trim()) {
    err.textContent = "Please enter a password.";
    return;
  }

  if (pw === getPassword()) {
    sessionStorage.setItem(SESSION_KEY, "1");
    err.textContent = "";
    showPanel();
  } else {
    err.textContent = "Incorrect password. Please try again.";
    document.getElementById("loginPassword").value = "";
    document.getElementById("loginPassword").focus();
  }
}

function doLogout() {
  sessionStorage.removeItem(SESSION_KEY);
  location.reload();
}

function showPanel() {
  document.getElementById("loginScreen").classList.add("hidden");
  document.getElementById("adminPanel").classList.remove("hidden");
  initDashboard();
}

/* Auto-show panel if already logged in this browser session */
document.addEventListener("DOMContentLoaded", () => {
  if (isLoggedIn()) {
    showPanel();
  }
  // Allow Enter key on password field
  const pwInput = document.getElementById("loginPassword");
  if (pwInput) pwInput.focus();
});

/* Toggle password visibility on login screen */
function togglePasswordVisibility(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const isText = input.type === "text";
  input.type = isText ? "password" : "text";
  btn.title = isText ? "Show password" : "Hide password";
}


/* ═══════════════════════════════════════════════════════════════
   TAB NAVIGATION
   ═══════════════════════════════════════════════════════════════ */

const tabTitles = {
  dashboard:  "Dashboard",
  products:   "All Products",
  addProduct: "Add Product",
  settings:   "Settings"
};

function showTab(name, triggerEl) {
  // Hide all tab contents
  document.querySelectorAll(".tab-content").forEach(t => t.classList.remove("active"));
  // Deactivate all nav items
  document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));

  // Show target tab
  const tab = document.getElementById("tab-" + name);
  if (tab) tab.classList.add("active");

  // Activate nav item
  if (triggerEl) triggerEl.classList.add("active");

  // Update top-bar title
  document.getElementById("topbarTitle").textContent = tabTitles[name] || name;

  // Tab-specific init
  if (name === "dashboard")  initDashboard();
  if (name === "products")   renderAdminProducts();
  if (name === "addProduct") initAddForm();

  // Close sidebar on mobile after navigation
  document.getElementById("sidebar").classList.remove("open");
}

function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("open");
}


/* ═══════════════════════════════════════════════════════════════
   DASHBOARD
   ═══════════════════════════════════════════════════════════════ */

function initDashboard() {
  const prods = getProducts();

  document.getElementById("statTotal").textContent = prods.length;
  document.getElementById("statDiscount").textContent =
    prods.filter(p => p.discount > 0).length;

  const prices = prods.map(p => p.price);
  document.getElementById("statMinPrice").textContent =
    prices.length ? "₹" + Math.min(...prices).toLocaleString("en-IN") : "—";

  const cats = [...new Set(prods.map(p => p.category))];
  document.getElementById("statCategories").textContent = cats.length;

  // Recent 5 products table
  const tbody = document.getElementById("recentTableBody");
  const recent = [...prods].slice(-5).reverse();
  tbody.innerHTML = recent.map(p => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:10px">
          <img src="${p.img}" alt="${p.name}" class="table-product-img"
               onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'44\' height=\'44\'%3E%3Crect width=\'44\' height=\'44\' fill=\'%23e5e8f0\'/%3E%3C/svg%3E'">
          <span class="table-product-name">${p.name}</span>
        </div>
      </td>
      <td><span class="badge-cat">${p.category}</span></td>
      <td><strong>₹${p.price.toLocaleString("en-IN")}</strong></td>
      <td><span class="badge-discount">${p.discount}% OFF</span></td>
      <td>
        <div class="action-btns">
          <button class="btn-edit" onclick="editProduct(${p.id})">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            Edit
          </button>
        </div>
      </td>
    </tr>
  `).join("");
}


/* ═══════════════════════════════════════════════════════════════
   PRODUCTS LIST (tab-products)
   ═══════════════════════════════════════════════════════════════ */

function renderAdminProducts() {
  const prods   = getProducts();
  const search  = (document.getElementById("searchInput")?.value || "").toLowerCase();
  const catFilt = document.getElementById("filterCat")?.value || "";

  // Populate category filter dropdown
  const allCats = [...new Set(prods.map(p => p.category))].sort();
  const catSel  = document.getElementById("filterCat");
  if (catSel) {
    const current = catSel.value;
    catSel.innerHTML = '<option value="">All Categories</option>' +
      allCats.map(c => `<option value="${c}" ${c === current ? "selected" : ""}>${c}</option>`).join("");
  }

  const filtered = prods.filter(p => {
    const matchSearch = !search ||
      p.name.toLowerCase().includes(search) ||
      p.category.toLowerCase().includes(search) ||
      p.desc.toLowerCase().includes(search);
    const matchCat = !catFilt || p.category === catFilt;
    return matchSearch && matchCat;
  });

  const tbody = document.getElementById("adminTableBody");
  const noMsg = document.getElementById("noProducts");

  if (filtered.length === 0) {
    tbody.innerHTML = "";
    noMsg.classList.remove("hidden");
    return;
  }

  noMsg.classList.add("hidden");

  tbody.innerHTML = filtered.map(p => `
    <tr>
      <td>
        <img src="${p.img}" alt="${p.name}" class="table-product-img"
             onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'44\' height=\'44\'%3E%3Crect width=\'44\' height=\'44\' fill=\'%23e5e8f0\'/%3E%3C/svg%3E'">
      </td>
      <td class="table-product-name">${p.name}</td>
      <td><span class="badge-cat">${p.category}</span></td>
      <td><strong>₹${p.price.toLocaleString("en-IN")}</strong></td>
      <td style="color:var(--text-muted);text-decoration:line-through">₹${p.originalPrice.toLocaleString("en-IN")}</td>
      <td><span class="badge-discount">${p.discount}% OFF</span></td>
      <td>
        <div class="action-btns">
          <button class="btn-edit" onclick="editProduct(${p.id})">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            Edit
          </button>
          <button class="btn-delete" onclick="confirmDelete(${p.id}, '${p.name.replace(/'/g, "\\'")}')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
            Delete
          </button>
        </div>
      </td>
    </tr>
  `).join("");
}


/* ═══════════════════════════════════════════════════════════════
   ADD / EDIT PRODUCT FORM
   ═══════════════════════════════════════════════════════════════ */

function initAddForm(product = null) {
  const isEdit = !!product;

  document.getElementById("formTitle").textContent = isEdit ? "Edit Product" : "Add New Product";
  document.getElementById("formDesc").textContent  = isEdit
    ? "Update the product details and click Save."
    : "Fill in all fields and click Save.";

  document.getElementById("editProductId").value = isEdit ? product.id : "";
  document.getElementById("fName").value          = isEdit ? product.name : "";
  document.getElementById("fCategory").value      = isEdit ? product.category : "";
  document.getElementById("fPrice").value         = isEdit ? product.price : "";
  document.getElementById("fOriginalPrice").value = isEdit ? product.originalPrice : "";
  document.getElementById("fDiscount").value      = isEdit ? product.discount : "";
  document.getElementById("fDesc").value          = isEdit ? product.desc : "";
  document.getElementById("fImg").value           = isEdit ? product.img : "";

  hideMsg("formError");
  hideMsg("formSuccess");

  if (isEdit && product.img) {
    showImagePreview(product.img);
  } else {
    document.getElementById("imgPreviewWrap").classList.add("hidden");
  }
}

function editProduct(id) {
  const p = getProducts().find(x => x.id === id);
  if (!p) return;
  initAddForm(p);
  showTab("addProduct", document.querySelector('[onclick*="addProduct"]'));
}

function cancelForm() {
  initAddForm();
  showTab("products", document.querySelector('[onclick*="products"]'));
}

function autoDiscount() {
  const price = parseFloat(document.getElementById("fPrice").value);
  const mrp   = parseFloat(document.getElementById("fOriginalPrice").value);
  if (price > 0 && mrp > 0 && mrp > price) {
    const disc = Math.round(((mrp - price) / mrp) * 100);
    document.getElementById("fDiscount").value = disc;
  }
}

function previewImage() {
  const url = document.getElementById("fImg").value.trim();
  if (url) showImagePreview(url);
  else document.getElementById("imgPreviewWrap").classList.add("hidden");
}

function showImagePreview(url) {
  const img = document.getElementById("imgPreview");
  img.src = url;
  img.onerror = () => document.getElementById("imgPreviewWrap").classList.add("hidden");
  img.onload  = () => document.getElementById("imgPreviewWrap").classList.remove("hidden");
}

function saveProduct() {
  const idVal       = document.getElementById("editProductId").value;
  const name        = document.getElementById("fName").value.trim();
  const category    = document.getElementById("fCategory").value;
  const price       = parseFloat(document.getElementById("fPrice").value);
  const origPrice   = parseFloat(document.getElementById("fOriginalPrice").value);
  const discount    = parseInt(document.getElementById("fDiscount").value) || 0;
  const desc        = document.getElementById("fDesc").value.trim();
  const img         = document.getElementById("fImg").value.trim();

  // Validation
  if (!name)             return showError("Product name is required.");
  if (!category)         return showError("Please select a category.");
  if (!price || price < 0) return showError("Enter a valid selling price.");
  if (!origPrice || origPrice < 0) return showError("Enter a valid original MRP.");
  if (price > origPrice) return showError("Selling price cannot be higher than MRP.");
  if (!desc)             return showError("Product description is required.");
  if (!img)              return showError("Product image URL is required.");

  const products = getProducts();
  const isEdit   = !!idVal;

  if (isEdit) {
    const idx = products.findIndex(p => p.id === parseInt(idVal));
    if (idx !== -1) {
      products[idx] = { id: parseInt(idVal), category, name, desc, price, originalPrice: origPrice, discount, img };
    }
  } else {
    const newId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
    products.push({ id: newId, category, name, desc, price, originalPrice: origPrice, discount, img });
  }

  saveProducts(products);
  hideMsg("formError");
  showSuccess(isEdit ? `"${name}" updated successfully!` : `"${name}" added successfully!`);

  // After a short delay, redirect to products tab
  setTimeout(() => {
    showTab("products", document.querySelector('[onclick*="products"]'));
    hideMsg("formSuccess");
  }, 1800);
}

function showError(msg) {
  const el = document.getElementById("formError");
  el.textContent = msg;
  el.classList.remove("hidden");
  hideMsg("formSuccess");
}

function showSuccess(msg) {
  const el = document.getElementById("formSuccess");
  el.textContent = msg;
  el.classList.remove("hidden");
  hideMsg("formError");
}

function hideMsg(id) {
  document.getElementById(id)?.classList.add("hidden");
}


/* ═══════════════════════════════════════════════════════════════
   DELETE PRODUCT
   ═══════════════════════════════════════════════════════════════ */

let pendingDeleteId = null;

function confirmDelete(id, name) {
  pendingDeleteId = id;
  document.getElementById("confirmDesc").textContent =
    `Are you sure you want to delete "${name}"? This cannot be undone.`;
  document.getElementById("deleteModal").classList.add("open");

  document.getElementById("confirmDeleteBtn").onclick = () => {
    const products = getProducts().filter(p => p.id !== pendingDeleteId);
    saveProducts(products);
    closeDeleteModal();
    renderAdminProducts();
    initDashboard();
  };
}

function closeDeleteModal() {
  document.getElementById("deleteModal").classList.remove("open");
  pendingDeleteId = null;
}

// Close modal on backdrop click
document.getElementById("deleteModal").addEventListener("click", e => {
  if (e.target === document.getElementById("deleteModal")) closeDeleteModal();
});


/* ═══════════════════════════════════════════════════════════════
   SETTINGS — CHANGE PASSWORD
   ═══════════════════════════════════════════════════════════════ */

function changePassword() {
  const current  = document.getElementById("sCurrent").value;
  const newPw    = document.getElementById("sNew").value;
  const confirm  = document.getElementById("sConfirm").value;
  const errEl    = document.getElementById("pwError");
  const okEl     = document.getElementById("pwSuccess");

  errEl.classList.add("hidden");
  okEl.classList.add("hidden");

  if (!current || !newPw || !confirm) {
    errEl.textContent = "Please fill in all password fields.";
    errEl.classList.remove("hidden");
    return;
  }

  if (current !== getPassword()) {
    errEl.textContent = "Current password is incorrect.";
    errEl.classList.remove("hidden");
    return;
  }

  if (newPw.length < 6) {
    errEl.textContent = "New password must be at least 6 characters.";
    errEl.classList.remove("hidden");
    return;
  }

  if (newPw !== confirm) {
    errEl.textContent = "New passwords do not match.";
    errEl.classList.remove("hidden");
    return;
  }

  setPassword(newPw);
  document.getElementById("sCurrent").value = "";
  document.getElementById("sNew").value     = "";
  document.getElementById("sConfirm").value = "";
  okEl.textContent = "Password changed successfully!";
  okEl.classList.remove("hidden");
}


/* ═══════════════════════════════════════════════════════════════
   SETTINGS — EXPORT / IMPORT / RESET
   ═══════════════════════════════════════════════════════════════ */

function exportProducts() {
  const data = JSON.stringify(getProducts(), null, 2);
  const blob = new Blob([data], { type: "application/json" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href     = url;
  a.download = "mahaveer_products_backup.json";
  a.click();
  URL.revokeObjectURL(url);

  const msg = document.getElementById("dataMsg");
  msg.textContent = "Products exported successfully!";
  msg.classList.remove("hidden");
  setTimeout(() => msg.classList.add("hidden"), 3000);
}

function importProducts(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = e => {
    const msg = document.getElementById("dataMsg");
    try {
      const imported = JSON.parse(e.target.result);
      if (!Array.isArray(imported)) throw new Error("Not a valid product array.");

      // Basic validation
      const valid = imported.every(p =>
        p.id && p.name && p.category && p.price !== undefined
      );

      if (!valid) throw new Error("Some products are missing required fields.");

      saveProducts(imported);
      msg.textContent = `${imported.length} products imported successfully!`;
      msg.classList.remove("hidden");
      setTimeout(() => msg.classList.add("hidden"), 3000);
    } catch (err) {
      msg.style.background = "#fee2e2";
      msg.style.color = "var(--red)";
      msg.textContent = "Import failed: " + err.message;
      msg.classList.remove("hidden");
      setTimeout(() => {
        msg.classList.add("hidden");
        msg.style.background = "";
        msg.style.color = "";
      }, 4000);
    }
    event.target.value = ""; // reset input
  };
  reader.readAsText(file);
}

function resetToDefaults() {
  if (!confirm("Are you sure? This will replace ALL your products with the default catalogue. This cannot be undone.")) return;
  saveProducts(DEFAULT_PRODUCTS);
  const msg = document.getElementById("dataMsg");
  msg.textContent = "Products reset to defaults successfully!";
  msg.classList.remove("hidden");
  setTimeout(() => msg.classList.add("hidden"), 3000);
  initDashboard();
}
