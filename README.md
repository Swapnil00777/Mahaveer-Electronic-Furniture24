# Mahaveer Electronic & Furniture — Website

A fully responsive, professional shop-showcase website for **Mahaveer Electronic & Furniture**, Nashik.  
Built with plain HTML, CSS, and JavaScript — no frameworks, no backend required.

---

## 📁 File Structure

```
mahaveer-shop/
├── index.html   ← Shop page — structure & all HTML markup
├── style.css    ← All styling, layout, animations, responsive rules
├── script.js    ← Products data (reads from localStorage), slider, modal
├── admin.html   ← Admin Panel — add, edit, delete products
├── admin.css    ← Admin Panel styling
├── admin.js     ← Admin Panel logic, localStorage, login
└── README.md    ← This file
```

---

## 🔐 Admin Panel

The Admin Panel lets you manage all products **without touching any code**.

### How to open it

1. Open `admin.html` in your browser (same folder as `index.html`).
2. Enter the admin password. **Default password: `mahaveer2024`**
3. Change the password after first login (Settings tab).

> A discreet ⚙ Admin link is also in the footer of the shop page.

### Features

| Feature | Description |
|---|---|
| **Dashboard** | Total products, discount count, categories, recent list |
| **All Products** | Full table with search & category filter, edit & delete |
| **Add Product** | Form with image preview and auto discount calculation |
| **Edit Product** | Click Edit on any product row to update its details |
| **Delete Product** | Confirmation dialog before permanently removing |
| **Change Password** | Settings tab — update login password |
| **Export JSON** | Download a backup of all products |
| **Import JSON** | Restore from a previously exported backup |
| **Reset to Defaults** | Restore the original 8 default products |

### How changes reach the shop

The admin panel saves products to **localStorage**.
The shop (`index.html`) reads from localStorage on every load.
Changes made in admin are **immediately visible** on the shop — just refresh.

### Default password

```
mahaveer2024
```

Change it via: Admin Panel → Settings → Change Password

---

## 🚀 How to Run

1. Download or unzip all four files into the **same folder**.
2. Open `index.html` in any modern web browser (Chrome, Firefox, Edge, Safari).
3. That's it — no server, no build step needed.

> **Tip:** To share the site online, upload all four files to any static hosting service such as GitHub Pages, Netlify, or Vercel.

---

## ✏️ How to Update Products

Open **`script.js`** and edit the `products` array near the top of the file.  
Each product entry looks like this:

```js
{
  id: 1,                          // Unique number — must not repeat
  category: "Electronics",        // Shown as filter tag
  name: "Samsung 43\" 4K Smart TV",
  desc: "Full product description shown in the modal.",
  price: 28999,                   // Selling price (₹)
  originalPrice: 38000,           // Original / MRP (₹)
  discount: 24,                   // Discount % shown on the badge
  img: "https://..."              // Direct image URL
}
```

### To add a product
Copy any existing object, paste it at the end of the array, and update every field.  
Make sure `id` is a new unique number.

### To remove a product
Delete its `{ ... }` block from the array (including the trailing comma).

### To use your own product photos
- Upload your photos to a free image host (e.g. [imgbb.com](https://imgbb.com), [Cloudinary](https://cloudinary.com)).
- Replace the `img` URL with the direct link to your photo.
- Recommended image size: **600 × 600 px**, square crop works best.

---

## 📞 Updating Contact Details

All contact info is in two places:

| What to change | Where |
|---|---|
| Phone / WhatsApp number | `script.js` → `const SHOP_PHONE = "84218888476";` |
| Google Maps link | `index.html` — search for `share.google` and replace all occurrences |
| Address text | `index.html` → inside the `<div class="contact-address">` block |

After changing the phone number in `script.js`, also do a find-and-replace for `84218888476` in `index.html` to update the navbar buttons, footer, and floating buttons.

---

## 🎨 Customising the Design

All design tokens (colours, spacing, fonts) live at the top of **`style.css`** inside `:root { }`:

```css
:root {
  --primary:       #1a3c6b;   /* Dark blue — navbar, buttons */
  --primary-light: #2255a0;   /* Lighter blue — hover states */
  --accent:        #f4a228;   /* Orange — badges, CTA buttons */
  --accent2:       #e8f0fe;   /* Light blue — icon backgrounds */
  --bg:            #f7f8fc;   /* Page background */
  --surface:       #ffffff;   /* Cards and panels */
  --text:          #1a1d2e;   /* Body text */
  --text-muted:    #6b7280;   /* Secondary / muted text */
  --border:        #e5e8f0;   /* Card borders */
  --radius:        16px;      /* Card corner radius */
  --whatsapp:      #25D366;   /* WhatsApp green */
}
```

Change any value and save — the whole site updates instantly.

---

## 🏷️ Updating Banner Slides

The hero slider has 4 slides defined directly in **`index.html`** inside `<section class="hero">`.  
Each slide contains:

- `.slide-badge` — small coloured label (e.g. "🔥 New Arrivals")
- `.slide-title` — main heading
- `.slide-sub` — supporting paragraph
- `.slide-btns` — one or two call-to-action links
- `<img class="slide-image">` — decorative product photo (right side)

To change a slide's image, update the `src` attribute of `<img class="slide-image">`.

---

## 🗂️ Adding a New Category

1. In `index.html`, copy one `<a class="cat-card">` block inside `.categories-grid`.
2. Update the category name in `.cat-name` and subtitle in `.cat-count`.
3. Change the `onclick="filterCategory('...')"` value to match the exact category name used in `script.js`.
4. Replace the SVG icon path if desired — use any 24 × 24 Heroicons outline SVG.

---

## 📱 Browser & Device Support

| Device | Support |
|---|---|
| Mobile phones (360 px+) | ✅ Full |
| Tablets (768 px+) | ✅ Full |
| Laptops / Desktops | ✅ Full |
| Chrome, Firefox, Edge, Safari | ✅ Full |
| Internet Explorer | ❌ Not supported |

---

## ⚙️ Features at a Glance

| Feature | Details |
|---|---|
| Hero Slider | Auto-plays every 5 s, pauses on hover, dot + arrow controls |
| Product Cards | Hover lift effect, discount badge, click to open modal |
| Product Modal | Full description, pricing, direct WhatsApp enquiry & Call |
| Category Filter | Click a category card to filter products instantly |
| Mobile Menu | Slide-in drawer with all nav links and contact buttons |
| Floating Buttons | WhatsApp, Call, Google Maps — always visible |
| Fade-up Animations | Cards animate in as they scroll into view |
| Back to Top | Appears after scrolling 400 px; smooth scroll to top |
| SEO | Meta title, description, and semantic HTML |
| No Login Required | Fully public — no authentication whatsoever |

---

## 📄 License

This website was built specifically for **Mahaveer Electronic & Furniture**, Nashik.  
You are free to use and modify it for your shop.

---

*For any changes or support, contact the developer or edit the files directly as described above.*
