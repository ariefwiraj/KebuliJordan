# 🚀 Implementation Plan — Website Kebuli Jordan

## Overview

Membangun website multi-page untuk Kebuli Jordan menggunakan **React (Vite) + Tailwind CSS + Framer Motion + React Router**. Website fokus pada konversi (lihat menu → order via WhatsApp/GoFood/GrabFood) dengan desain clean, mobile-first, dan SEO-ready.

---

## ⚠️ PRD Gaps — Butuh Konfirmasi Sebelum Mulai

> [!TIP]
> Semua keputusan sudah dikonfirmasi oleh user. Plan ini **siap untuk dieksekusi**.

### ✅ Keputusan yang Sudah Dikonfirmasi

| Item | Keputusan |
|------|----------|
| Konten & Aset | **Dummy/placeholder data** — akan di-replace nanti dengan data asli |
| Harga di Menu | **Ya, ditampilkan** di setiap menu card |
| Tailwind CSS | **v3** (stabil, hindari issue v4) |
| Kategori Menu | **Dikelompokkan** (Nasi Kebuli, Lauk, Minuman, dll) |
| Domain | **Vercel subdomain** (`.vercel.app`) dulu |
| Navbar | **Ya, sticky navbar** dengan mobile hamburger |
| Footer | **Ya, footer lengkap** dengan kontak & social links |
| Link WhatsApp/GoFood/GrabFood | **Placeholder** dulu — user bisa ganti nanti di `config.js` |

---

## Proposed Architecture

```mermaid
graph TD
    A[App.jsx] --> B[Layout.jsx]
    B --> C[Navbar]
    B --> D[Footer]
    B --> E[WhatsApp Sticky Button]
    B --> F[Router Outlet]
    F --> G[HomePage]
    F --> H[MenuPage]
    F --> I[CabangPage]
    F --> J[AboutPage]
    
    G --> G1[HeroSection]
    G --> G2[HighlightMenu]
    G --> G3[ValueProposition]
    G --> G4[CTASection]
    
    H --> H1[MenuGrid]
    H --> H2[MenuCard]
    
    I --> I1[BranchList]
    I --> I2[BranchCard + Maps]
    
    J --> J1[BrandStory]
    J --> J2[ValueSection]
```

---

## Proposed Changes

### Phase 1: Project Setup & Foundation

#### [NEW] Project Scaffolding
- Init Vite + React project di `d:\Coding\KebuliJordan`
- Install dependencies:
  - `react-router-dom` (routing)
  - `tailwindcss` + `postcss` + `autoprefixer` (styling)
  - `framer-motion` (animasi)
  - `react-helmet-async` (SEO meta tags)
  - `react-icons` (icons)

#### [NEW] [tailwind.config.js](file:///d:/Coding/KebuliJordan/tailwind.config.js)
- Custom color palette:
  - Primary: `#0F0F0F` (soft black)
  - Background: `#F5F5F5` (off-white)
  - Accent: `#C1121F` (deep red)
  - Accent hover: `#8A0F1A` (dark red)
- Font family: Poppins (heading), Inter (body)
- Responsive breakpoints (mobile-first)

#### [NEW] [src/index.css](file:///d:/Coding/KebuliJordan/src/index.css)
- Tailwind directives (`@tailwind base/components/utilities`)
- Google Fonts import (Poppins + Inter)
- Global base styles
- Custom utility classes

---

### Phase 2: Layout & Shared Components

#### [NEW] [src/components/Layout.jsx](file:///d:/Coding/KebuliJordan/src/components/Layout.jsx)
- Wraps all pages
- Contains Navbar, Footer, WhatsApp button
- `<Outlet />` for React Router

#### [NEW] [src/components/Navbar.jsx](file:///d:/Coding/KebuliJordan/src/components/Navbar.jsx)
- Sticky top navbar
- Logo + navigation links (Home, Menu, Cabang, About)
- Mobile hamburger menu (slide-in)
- Scroll effect (background opacity change)

#### [NEW] [src/components/Footer.jsx](file:///d:/Coding/KebuliJordan/src/components/Footer.jsx)
- Logo + brand tagline
- Quick links
- Social media icons
- Jam operasional
- Copyright

#### [NEW] [src/components/WhatsAppButton.jsx](file:///d:/Coding/KebuliJordan/src/components/WhatsAppButton.jsx)
- Fixed position (bottom-right)
- WhatsApp icon + tooltip
- Link ke `https://wa.me/{nomor}`
- Pulse animation untuk menarik perhatian

#### [NEW] [src/components/ScrollToTop.jsx](file:///d:/Coding/KebuliJordan/src/components/ScrollToTop.jsx)
- Auto scroll to top saat pindah halaman

#### [NEW] [src/components/AnimatedSection.jsx](file:///d:/Coding/KebuliJordan/src/components/AnimatedSection.jsx)
- Wrapper component pakai Framer Motion
- Fade-in on scroll (intersection observer)
- Reusable di semua page

---

### Phase 3: Pages

#### [NEW] [src/pages/HomePage.jsx](file:///d:/Coding/KebuliJordan/src/pages/HomePage.jsx)
Sections:
1. **Hero Section** — Full-width background image, headline, subtext, CTA button "Lihat Menu"
2. **Highlight Menu** — 3-4 menu unggulan dalam card grid
3. **Value Proposition** — 3 cards (Halal, Premium, Cepat) dengan icons
4. **CTA Section** — Banner "Pesan Sekarang" dengan link ke WhatsApp/marketplace

#### [NEW] [src/pages/MenuPage.jsx](file:///d:/Coding/KebuliJordan/src/pages/MenuPage.jsx)
- Page header (judul + deskripsi)
- **Tab/filter kategori**: Semua, Nasi Kebuli, Lauk, Minuman, dll
- Grid menu cards:
  - Foto makanan
  - Nama menu
  - Deskripsi singkat
  - **Harga** (format Rupiah)
  - Button "Pesan Sekarang" → WhatsApp/GoFood
- Hover animation (scale + shadow)

#### [NEW] [src/pages/CabangPage.jsx](file:///d:/Coding/KebuliJordan/src/pages/CabangPage.jsx)
- Page header
- List cabang dalam card layout:
  - Nama cabang
  - Alamat lengkap
  - Jam operasional
  - Google Maps embed (iframe)
  - Button "Buka di Google Maps"

#### [NEW] [src/pages/AboutPage.jsx](file:///d:/Coding/KebuliJordan/src/pages/AboutPage.jsx)
- Hero image / banner
- Brand story section
- Value / keunggulan (icon cards)
- CTA penutup

---

### Phase 4: Data & Configuration

#### [NEW] [src/data/menu.js](file:///d:/Coding/KebuliJordan/src/data/menu.js)
- Array of menu items dengan fields: `nama`, `deskripsi`, `harga` (number), `image`, `kategori`
- Kategori: `"Nasi Kebuli"`, `"Lauk"`, `"Minuman"`, `"Paket"`
- **Dummy data** ~10-12 item menu dengan harga realistis
- Mudah di-update tanpa ubah component

#### [NEW] [src/data/branches.js](file:///d:/Coding/KebuliJordan/src/data/branches.js)
- Array of branch info (nama, alamat, jam, coordinates, maps link)

#### [NEW] [src/data/config.js](file:///d:/Coding/KebuliJordan/src/data/config.js)
- WhatsApp number
- Social media links
- GoFood / GrabFood links
- Brand info (nama, tagline)

---

### Phase 5: SEO & Performance

#### [NEW] [src/components/SEO.jsx](file:///d:/Coding/KebuliJordan/src/components/SEO.jsx)
- Wrapper untuk `react-helmet-async`
- Props: title, description, keywords, og:image
- Dipanggil di setiap page

#### [NEW] [public/robots.txt](file:///d:/Coding/KebuliJordan/public/robots.txt)
- Allow all crawlers
- Sitemap reference

#### [NEW] [public/sitemap.xml](file:///d:/Coding/KebuliJordan/public/sitemap.xml)
- Manual sitemap untuk 4 halaman

---

### Phase 6: Routing & App Entry

#### [NEW] [src/App.jsx](file:///d:/Coding/KebuliJordan/src/App.jsx)
- React Router setup
- Routes: `/`, `/menu`, `/cabang`, `/about`
- Layout wrapper
- HelmetProvider

#### [MODIFY] [src/main.jsx](file:///d:/Coding/KebuliJordan/src/main.jsx)
- BrowserRouter wrapper
- Import global CSS

---

## File Structure (Final)

```
KebuliJordan/
├── public/
│   ├── images/           # Menu & hero images
│   ├── robots.txt
│   ├── sitemap.xml
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Layout.jsx
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── WhatsAppButton.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── AnimatedSection.jsx
│   │   ├── SEO.jsx
│   │   └── MenuCard.jsx
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── MenuPage.jsx
│   │   ├── CabangPage.jsx
│   │   └── AboutPage.jsx
│   ├── data/
│   │   ├── menu.js
│   │   ├── branches.js
│   │   └── config.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── package.json
└── index.html
```

---

## Execution Order

| Step | Task | Est. Time |
|------|------|-----------|
| 1 | Project scaffolding + dependencies | 5 min |
| 2 | Tailwind config + global styles + fonts | 10 min |
| 3 | Layout + Navbar + Footer + WhatsApp button | 20 min |
| 4 | Data files (menu, branches, config) — placeholder | 10 min |
| 5 | HomePage | 20 min |
| 6 | MenuPage + MenuCard | 15 min |
| 7 | CabangPage | 15 min |
| 8 | AboutPage | 10 min |
| 9 | SEO components + robots.txt + sitemap | 10 min |
| 10 | Routing + App entry | 5 min |
| 11 | Final polish + responsive testing | 15 min |
| **Total** | | **~2-2.5 jam** |

---

## Verification Plan

### Automated Tests
- `npm run build` — memastikan build production sukses tanpa error
- Lighthouse audit via browser DevTools (target: Performance > 80, SEO > 90)

### Manual Verification
- Browser testing responsive di viewport: 375px (mobile), 768px (tablet), 1440px (desktop)
- Semua link navigasi berfungsi
- WhatsApp button redirect ke nomor yang benar
- Google Maps embed load dengan benar
- Animasi scroll smooth dan tidak laggy
- SEO meta tags muncul di page source

---

## Open Questions

> [!TIP]
> ✅ Semua pertanyaan sudah terjawab. Tidak ada open question. Siap untuk eksekusi.
