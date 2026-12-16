# CariStudio Landing Page

Halaman arahan (_landing page_) untuk **CariStudio**, direktori pencarian studio musik latihan dan rekaman di wilayah Bekasi dan sekitarnya, yang menghubungkan pengguna ke aplikasi utama [`caristudio.vercel.app`](https://caristudio.vercel.app/).

## Fitur Utama

- **Hero & Pratinjau Studio:** Pengenalan singkat direktori studio musik Bekasi beserta kartu pratinjau studio dan tautan cepat ke aplikasi utama.
- **Highlight & Kartu Fitur:** Ringkasan keunggulan (fokus wilayah Bekasi, informasi harga transparan, lokasi & peta jelas, serta alur konfirmasi lewat WhatsApp).
- **Alur Cara Kerja Interaktif:** Simulasi langkah `01`–`04` dengan _phone preview_ bertransisi halus, termasuk estimasi durasi dan jam mulai latihan.
- **Bagikan Halaman:** Mendukung Web Share API dengan _fallback_ modal salin tautan dan bagikan ke WhatsApp.
- **Aksesibilitas & Preferensi Gerak:** Mendukung navigasi _keyboard_, _focus-visible_, serta menghormati `prefers-reduced-motion`.

## Tech Stack

- **React 19** & **TypeScript**
- **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React**
- **Google Fonts:** `Manrope` & `DM Sans`

## Struktur Proyek

```text
src/
├── assets/         # Aset visual statis
├── components/     # Komponen UI (Navbar, HeroSection, HowItWorksSection, CtaBannerSection, Footer, dll.)
├── data/           # Data studio (studios.json) dan konstanta landing page (landingData.ts)
├── types/          # Definisi tipe TypeScript (studio.ts)
├── App.tsx         # Root aplikasi, state splash, dan scroll reveal
├── index.css       # Theme Tailwind v4, keyframes, dan utility animasi
└── main.tsx        # Entry point aplikasi
```
