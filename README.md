# KOPI NARA — Specialty Coffee Shop Website

> **IFRATIVE Portfolio Project 01**  
> Status bisnis: **Fiktif** (khusus demonstrasi portofolio). Seluruh nama produk, harga, alamat, nomor WhatsApp, Instagram, dan tautan Google Maps merupakan data placeholder yang dapat dikonfigurasi.

## Tech Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Lucide Icons**
- **Google Fonts:** Playfair Display & Montserrat

## Fitur Utama
- Single-page landing page dengan navigasi anchor halus (`#home`, `#about`, `#menu`, `#gallery`, `#contact`).
- **Bilingual Switcher (ID / EN)** — Bahasa Indonesia sebagai default.
- Responsive mobile hamburger menu.
- Filter kategori menu interaktif (**Semua / Coffee / Non-Coffee / Signature**) untuk 9 produk.
- Galeri editorial 2×2 dengan pratinjau lightbox yang aksesibel (mendukung tombol `Escape`).
- CTA pemesanan WhatsApp dinamis per produk & global.
- Konfigurasi terpusat untuk placeholder bisnis di `src/lib/config.ts`.
- Metadata SEO & Open Graph lengkap (`public/images/social/og-image.jpg`).

## Struktur Direktori
```text
kopi-nara/
├── public/
│   ├── icons/favicon.svg
│   └── images/
│       ├── branding/       # 4 SVG logo transparan
│       ├── hero/           # hero-coffee.jpg
│       ├── menu/           # 9 foto produk 1:1
│       ├── gallery/        # 4 foto suasana & interior 4:3
│       └── social/         # og-image.jpg
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── Gallery.tsx
│   │   ├── Hero.tsx
│   │   ├── LandingPageClient.tsx
│   │   ├── LanguageSwitcher.tsx
│   │   ├── Menu.tsx
│   │   └── Navbar.tsx
│   ├── data/
│   │   ├── content.ts
│   │   └── menu.ts
│   └── lib/
│       └── config.ts
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
```
Buka `http://localhost:3000` di browser.

## Konfigurasi Data Bisnis
Ubah placeholder alamat, jam operasional, nomor WhatsApp, akun Instagram, dan tautan Google Maps pada satu file:
`src/lib/config.ts`

## Build & Deployment (Vercel)
1. Push repository ke GitHub.
2. Import repository di [Vercel](https://vercel.com/).
3. Vercel otomatis mendeteksi Next.js (`npm run build`).
4. Klik **Deploy**.

## Checklist QA (Phase 6 — Wajib Diuji Sebelum Launch)
- [ ] `npm run build` sukses tanpa error TypeScript / ESLint.
- [ ] Navigasi desktop & mobile hamburger menu berfungsi.
- [ ] Language switcher ID ↔ EN mengubah seluruh teks secara konsisten.
- [ ] Filter kategori menu menampilkan item yang tepat (4 Coffee, 3 Non-Coffee, 2 Signature).
- [ ] Modal lightbox galeri terbuka saat diklik dan tertutup dengan tombol `X` atau `Escape`.
- [ ] Semua tautan WhatsApp, Instagram, dan Google Maps mengarah ke URL yang benar.
- [ ] Tidak ada horizontal overflow pada lebar `360px`, `640px`, `1024px`, dan `1280px`.
