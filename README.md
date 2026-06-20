# ☕ [Nama Cafe] — Specialty Coffee & Brunch
### Demo Website · Portofolio Template

> **Versi DEMO** — Semua identitas bisnis (nama, logo, kontak, alamat) adalah placeholder dan SENGAJA dikosongkan. Aman digunakan sebagai contoh portofolio ke calon klien.

---

## 🌟 Fitur yang Sudah Selesai

### ✅ Tampilan & UX
- **Hero section** fullscreen dengan foto interior cafe nyata, headline serif yang impactful, dan dual CTA
- **Navbar transparan** yang berubah menjadi frosted-glass saat scroll, dengan hamburger menu di mobile
- **Animasi fade-in** berbasis Intersection Observer untuk setiap section saat masuk viewport
- **Smooth scroll** dengan offset otomatis sesuai tinggi navbar sticky
- **Responsive mobile-first** di semua breakpoint (480px / 768px / 900px / 1024px)

### ✅ Halaman & Section
| Section | Fitur |
|---------|-------|
| **Hero** | Foto bg, overlay gradient, headline Playfair Display italic, CTA buttons, meta info jam & alamat |
| **Tentang** | Teks filosofi, 3 pillars (biji, brewing, brunch), galeri 4 foto dengan lightbox |
| **Menu** | 4 tab kategori (Coffee, Non-Coffee, Brunch, Pastry), 17 item dengan foto, deskripsi, harga & tag |
| **Reservasi** | Form lengkap dengan validasi, ringkasan pesanan real-time, info card, WA click-to-chat |
| **Lokasi** | Placeholder Google Maps embed, 4 kontak card (alamat, jam, WA, Instagram) |
| **Footer** | Brand tagline, nav links, jam buka, kontak, social icons |

### ✅ Fitur Interaktif
- **Cart / Keranjang** — Sidebar slide-in dari kanan, add/remove/qty, total estimasi real-time
- **Cart Badge** — Counter animasi di navbar icon
- **Ringkasan Reservasi** — Sinkron otomatis dengan cart, tampil di form reservasi
- **WhatsApp Builder** — Pesan otomatis terformat lengkap (nama, tanggal, jam, orang, pesanan, total, catatan)
- **Form Validation** — Validasi client-side dengan error inline per field
- **Lightbox Gallery** — Open/close, navigasi prev/next, keyboard support (Esc, ←, →)
- **Toast Notification** — Feedback visual pada setiap aksi (add cart, error form, dsb)
- **Menu Tab Switching** — Animasi smooth, state tombol keranjang dipertahankan

---

## 📁 Struktur File

```
/
├── index.html          ← Halaman utama (semua section)
├── css/
│   └── style.css       ← Seluruh styling (clean, BEM-inspired, custom properties)
├── js/
│   └── main.js         ← Semua logika JS (navbar, menu, cart, form, lightbox)
└── README.md
```

---

## 🎨 Design System

| Token | Nilai | Keterangan |
|-------|-------|------------|
| `--cream` | `#FAF7F2` | Background utama |
| `--latte` | `#C8A882` | Aksen latte |
| `--latte-dark` | `#8B6347` | CTA & heading aksen |
| `--sage` | `#7A9E7E` | Aksen hijau sage |
| `--charcoal` | `#2C2C2C` | Warna teks utama |
| Font Heading | Playfair Display | Serif elegan untuk title |
| Font Body | Inter | Sans-serif modern & bersih |

---

## 🍽️ Data Menu (17 Item)

| Kategori | Item | Harga |
|----------|------|-------|
| ☕ Coffee | Signature Latte, Pour-Over Single Origin, Cold Brew Tonic, Cappuccino, Flat White, Espresso Tonic | Rp 35.000 – 45.000 |
| 🍵 Non-Coffee | Matcha Latte, Hojicha Latte, Strawberry Rose Soda, Sparkling Lemonade | Rp 32.000 – 42.000 |
| 🍳 Brunch/Main | Avocado Toast, Eggs Benedict, Ricotta Pancakes, Shakshuka, Salmon Gravlax Bowl | Rp 72.000 – 92.000 |
| 🥐 Pastry | Butter Croissant, Banana Walnut Loaf, Matcha Basque Cheesecake, Pain au Chocolat, Seasonal Fruit Tart | Rp 28.000 – 45.000 |

---

## 🔗 Entry Points / URI

| Path | Keterangan |
|------|------------|
| `/` atau `index.html` | Halaman utama |
| `index.html#about` | Langsung ke section Tentang |
| `index.html#menu` | Langsung ke section Menu |
| `index.html#reservasi` | Langsung ke form Reservasi |
| `index.html#lokasi` | Langsung ke Lokasi & Kontak |

---

## 🛠️ Cara Kustomisasi (untuk Klien Nyata)

### 1. Ganti Identitas Bisnis
Cari dan ganti semua placeholder berikut di `index.html`:
```
[Nama Cafe]          → nama cafe nyata
[kosongkan / isi nanti] → nomor WA: 628XXXXXXXX
[username_instagram] → username IG
[Alamat Cafe]        → alamat lengkap
[Nama Jalan, No.]    → alamat detail
[Kota, Kode Pos]     → kota & kode pos
```

### 2. Ganti Nomor WhatsApp
Di `js/main.js` baris ~261:
```javascript
const waNumber = '628XXXXXXXXXX'; // ← ganti dengan nomor WA nyata (format internasional)
```

### 3. Embed Google Maps
Di `index.html`, section lokasi, uncomment dan ganti URL iframe:
```html
<iframe
  src="https://www.google.com/maps/embed?pb=YOUR_EMBED_URL"
  width="100%" height="400" style="border:0;" allowfullscreen="" loading="lazy">
</iframe>
```

### 4. Ganti Foto Menu / Galeri
- Ganti `img:` di array `MENU` di `js/main.js` dengan URL foto nyata
- Ganti `data-src` di gallery items di `index.html`

### 5. Edit Harga Menu
Di `js/main.js`, ubah nilai `price` pada masing-masing item di array `MENU`.

---

## ⚙️ Teknologi

- **HTML5** semantic — tanpa framework
- **CSS3** custom properties, Grid, Flexbox, clamp()
- **JavaScript ES6+** — vanilla JS, no dependencies
- **Google Fonts** CDN: Playfair Display + Inter
- **Font Awesome 6** CDN: icon pack
- **Gambar** dari sumber bebas lisensi (Rawpixel, PxHere, PickPik, Dreamstime CC)

---

## 🚀 Yang Belum Diimplementasi (Rekomendasi Next Steps)

- [ ] **Google Maps embed** nyata (perlu URL dari Google Maps)
- [ ] **Logo custom** (SVG/PNG) menggantikan emoji ☕
- [ ] **Foto menu nyata** dari fotografi profesional klien
- [ ] **Integrasi reservasi ke database** (via table API atau backend)
- [ ] **Halaman konfirmasi reservasi** setelah submit
- [ ] **Multi-bahasa** (EN/ID toggle)
- [ ] **Dark mode** toggle
- [ ] **Google Analytics / Meta Pixel** tracking
- [ ] **SEO meta tags** lengkap (Open Graph, Twitter Card)
- [ ] **PWA** manifest untuk installable web app

---

## 📋 Catatan Demo

File ini **aman digunakan sebagai contoh portofolio** ke calon klien karena:
- ✅ Tidak memuat nama bisnis nyata
- ✅ Tidak memuat nomor kontak nyata
- ✅ Tidak memuat alamat nyata
- ✅ Semua foto dari sumber free/CC license
- ✅ Nomor WhatsApp adalah placeholder (`628XXXXXXXXXX`)

---

*© 2025 — Demo Website Template. Crafted with ☕ & passion.*
