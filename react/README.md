# Website ASIK — versi React (Vite)

Gerbang download aplikasi desktop **ASIK — Administrasi Bukti Fisik**.
Rebuild dari versi statis (`../index.html`) dengan hasil tampilan identik:
premium · glass · calm, palet mengikuti token aplikasi (`--primary:#004ac6`).

## Jalankan

```bash
cd react
npm install     # sekali saja
npm run dev     # http://localhost:5180  (sengaja bukan 5173 agar tidak bentrok dengan spj-frontend)
npm run build   # hasil statis di dist/
npm run preview # cek hasil build
```

`vite.config.js` memakai `base: "./"` sehingga isi `dist/` bisa disajikan dari
subfolder mana pun (GitHub Pages proyek, `/website/`, Netlify, Vercel) tanpa perubahan.

## Struktur

```
react/
├── index.html                  meta, OG, favicon PNG per mode + skrip pra-cetak
├── public/                     ★ logo asli + ikon per mode (olahan Design/Logo)
├── vite.config.js              base './', port 5180
└── src/
    ├── main.jsx                createRoot + StrictMode + import styles/main.css
    ├── components/App.jsx      perakit halaman + 3 hook global
    ├── data/site.js            ★ SEMUA KONTE & KONFIGURASI DI SINI
    ├── lib/platform.js         deteksi OS + resolveDownload()
    ├── hooks/
    │   ├── usePlatform.js      OS pengunjung → windows|macos|linux|null
    │   ├── useScrollState.js   header buram, tombol ↑, menu aktif (1 listener)
    │   └── useReveal.js        munculkan .reveal + "sweep" penjaga
    ├── styles/
    │   ├── main.css            ★ ENTRI tunggal: Tailwind v4 + layer kaskade (hybrid Opsi A)
    │   ├── tokens.css          token :root per mode — unlayered (menang atas injeksi luar)
    │   ├── global.css          gaya kustom (glass, hero, kartu) — layer components
    │   └── modes.css           override per mode + showcase ARB — layer components
    └── components/
        ├── BrandMark.jsx       <img> logo asli per mode (public/logo-*.png)
        ├── Icon.jsx            15 ikon garis (stroke) satu tempat
        ├── Rich.jsx            **tebal** *miring* `kode` → elemen React
        ├── SectionHead.jsx     label hairline + judul + pengantar (align center|left)
        ├── SiteHeader.jsx Hero.jsx LaptopMock.jsx Features.jsx About.jsx
        ├── Download.jsx Contact.jsx SiteFooter.jsx BackToTop.jsx
```

## Yang biasa diganti

`src/data/site.js`:

| Bagian | Isi |
|---|---|
| `config.platforms[*].url` | URL installer. `""` atau diawali `#` = belum dipasang → tombol otomatis ke `#download` + `title` penjelas |
| `config.platforms[*].size` | ukuran berkas (muncul di kartu & dipakai ulang) |
| `config.version` / `updated` / `changelog` | catatan versi |
| `config.contact.formEndpoint` | URL Formspree/Web3Forms; kosong = mode demo |
| `contact.email` / `whatsapp` / `whatsappNumber` / `address` / `hours` | data kontak asli |
| `hero`, `features`, `about`, `download`, `footer`, `nav` | seluruh teks halaman |

Perilaku yang dipertahankan dari versi statis:

- Tombol utama hero menyesuaikan OS pengunjung; kartu platform yang cocok ditandai `is-mine` + badge "✓ Untuk komputer ini".
- Konten tidak pernah terkunci: bila `IntersectionObserver` tidak sempat memanggil callback (tab beku), `useReveal` tetap menampilkan elemen di atas garis bawah layar.
- `prefers-reduced-motion` mematikan animasi; ada fallback bila browser tanpa `backdrop-filter`.

## Catatan

- React SPA: konten di bawah `<noscript>` tidak ter-render. Untuk SEO lebih dalam,
  teks meta sudah ada di `index.html`; bila perlu prerender/SSG, langkah berikutnya
  `vite-plugin-ssg` atau migrasi ke Next/Astro.
- Versi statis di `../` dibiarkan utuh sebagai pembanding / fallback hosting.
