# WASIK
WASIK adalah merupakan Website ASIK yang menjadi sarana pengguna untuk mengunduh dan menggunakan ASIK (Administrasi Bukti Fisik)

# Website ASIK — Gerbang Download Aplikasi Desktop

Website publik satu halaman (HTML + CSS + JS murni, tanpa build step)
sebagai **gerbang pertama** sebelum pengguna mengunduh **ASIK** versi aplikasi
desktop. ASIK tersedia untuk **Windows, macOS, dan Linux** — tidak ada versi mobile.

## Halaman / Bagian (satu halaman, navigasi anchor)

| Bagian | ID | Isi |
|---|---|---|
| Beranda | `#beranda` | Judul, CTA download sesuai OS pengunjung, info versi |
| Layanan | `#layanan` | 6 fitur: SPJ, Guru/Honor, BKU, LPJ, Cetak, Offline & Aman |
| Tentang | `#tentang` | Alasan ASIK dibuat + untuk siapa aplikasi ini |
| Download | `#download` | Kartu Windows (.exe), macOS (.dmg), Linux (.deb/.rpm/AppImage), panduan 3 langkah, changelog |
| Kontak | `#kontak` | Info kontak + formulir pesan |

## Struktur folder

Dua implementasi dalam satu repo:

```
Website ASIK/
├── index.html        ← versi statis (HTML+CSS+JS murni, tanpa build) — fallback/band­ing
├── css/
│   └── style.css     ← desain versi statis
├── js/
│   └── script.js     ← konfigurasi + interaksi versi statis
├── react/            ← VERSI AKTIF (React 19 + Vite 8)
│   ├── index.html
│   ├── vite.config.js
│   └── src/
│       ├── data/site.js      ← SEMUA teks & konfigurasi (platform, kontak, versi)
│       ├── components/       ← HeroShowcase (jendela aplikasi 3D parallax), Features,
│       │                     Download, Contact, SiteHeader/Footer, dll.
│       ├── hooks/            ← usePlatform, useScrollState, useReveal
│       ├── styles/global.css ← token tema gelap + animasi latar ombak
│       └── assets/           ← latar webp (33 KB)
└── README.md
```

### Menjalankan versi React

```bash
cd react
npm install        # sekali saja
npm run dev        # http://localhost:5180
npm run build      # hasil statis di react/dist/ (portable, base relatif)
```

`react/dist/` bisa di-host di mana saja (GitHub Pages, Netlify, Vercel) karena
`vite.config.js` memakai `base: "./"` sehingga aset tetap jalan dari subfolder.

### Mengubah isi halaman

Hampir semua teks, tautan download, versi aplikasi, dan data kontak ada di satu
file: **`react/src/data/site.js`**. Warna/tema ada di blok `:root` pada
`react/src/styles/global.css`.

## Konsep desain: premium · glass · calm

- **Permukaan kaca (frosted glass)** — header, kartu fitur, kartu download, form,
  dan kartu melayang memakai latar translusen + `backdrop-filter: blur(18px) saturate(150%)`,
  garis tepi putih semi-transparan, dan bayangan lembut berlapis.
  Ada fallback `@supports not (backdrop-filter)` untuk browser lama.
- **Latar menenangkan** — tiga gradien radial biru/cyan sangat lembut di `body`
  dengan `background-attachment: fixed`, jadi halaman terasa bercahaya, tidak flat.
- **Ruang napas** — section 112px, radius besar (24px), tipografi heading 600
  (bukan 800) dengan letter-spacing negatif, teks isi `#41506a` yang tidak menyilaukan.
- **Gerak halus** — hanya fade-up 0,8s dengan easing `cubic-bezier(.22,.68,.28,1)`;
  berkas di mockup melayang 9s; semua dinonaktifkan pada `prefers-reduced-motion`.
- **Palet** tetap berpijak pada token aplikasi ASIK (`#004ac6`), dilembutkan ke
  biru dingin: `--accent #60a5fa`, `--cyan #98e6e6`, tinta `#0b1a2e`.

Semua nilai itu terpusat di blok `:root` `css/style.css` — ganti satu token,
seluruh halaman ikut berubah.

## Palet warna

Warna website mengadopsi token aplikasi ASIK (`spj-frontend/src/css/tokens.css`),
didefinisikan ulang di blok `:root` pada `css/style.css`:

| Token | Nilai | Pemakaian |
|---|---|---|
| `--primary` | `#004ac6` | tombol, tautan, ikon, aksen |
| `--primary-dark` | `#003ea8` | hover tombol |
| `--primary-light` | `#dbe1ff` | chip, badge, status "Arsip" |
| `--bg` / `--card` | `#f8f9fb` / `#ffffff` | latar halaman / kartu |
| `--bg-alt` | `#eef3fd` | section berselang-seling |
| `--text` / `--muted` | `#111827` / `#64748b` | judul / teks sekunder |
| `--ink` / `--ink-soft` | `#070c18` / `#0d1424` | footer & bingkai laptop |
| `--accent` | `#60a5fa` | aksen di atas permukaan gelap |
| `--success` `--danger` | `#059669` `#dc2626` | status form |

Radius (`16px`/`12px`) dan bayangan (`--shadow`, `--shadow-primary`) juga mengikuti token app.

## Cara mengganti tautan download

Edit **satu tempat** di `js/script.js` → `APP_CONFIG`:

```js
platforms: {
  windows: { label: "Windows", url: "downloads/ASIK-Setup-1.0.0.exe",   size: "±60 MB" },
  macos:   { label: "macOS",   url: "downloads/ASIK-1.0.0.dmg",         size: "±65 MB" },
  linux:   { label: "Linux",   url: "downloads/ASIK-1.0.0.AppImage",    size: "±70 MB" }
}
```

Versi, ukuran file, dan isi changelog juga diatur di blok yang sama
(`version`, `updated`, `changelog`). Semua tombol download
(hero, tiga kartu download, footer) otomatis mengikuti pengaturan ini.

Tombol utama di hero dan kartu yang disorot (`✓ Untuk komputer ini` + garis biru)
ditentukan otomatis dari OS pengunjung lewat `detectPlatform()` di `js/script.js`.

## Cara melihat pratinjau lokal

- Buka langsung `index.html` di browser (klik dua kali), atau
- Jalankan server lokal: `npx serve .` lalu buka `http://localhost:3000`

## Cara deploy (gratis & cepat)

- **GitHub Pages / Netlify / Vercel:** unggah seluruh folder ini apa adanya,
  tanpa proses build — sudah siap pakai.
- Berkas installer (.exe / .dmg / .deb / .rpm / .AppImage): taruh di folder
  `downloads/` di samping `index.html`, lalu arahkan `APP_CONFIG.platforms`
  ke path tersebut (contoh di atas). Untuk file besar, pertimbangkan hosting
  terpisah (mis. GitHub Releases, Google Drive direct link, atau R2)
  lalu tempel URL-nya.

## Catatan form kontak

Formulir saat ini mode **demo** (validasi + pesan terima kasih di halaman).
Bila sudah siap menerima pesan nyata, isi
`APP_CONFIG.contact.formEndpoint` di `js/script.js` dengan URL
form-handler (mis. Formspree / Web3Forms) — tidak perlu mengubah HTML.
