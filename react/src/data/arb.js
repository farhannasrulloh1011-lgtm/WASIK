/* ============================================================
   MODE 2 — ARB
   ------------------------------------------------------------
   Dibangun dari nol, struktur kontennya SAMA persis dengan mode ASIK
   (lihat src/data/asik.js) sehingga semua komponen dibuat ulang tanpa
   perubahan bentuk: hanya warna dominan (hijau) dan visual hero
   (logo MS Excel 3D + tumpukan dokumen di belakangnya) yang berbeda.

   CATATAN: nama panjang, tagline, dan butir fitur di bawah adalah draf
   — ubah semuanya cukup di SATU file ini, tanpa menyentuh komponen/CSS.
   ============================================================ */

export const arb = {
  id: "arb",
  label: "ARB",
  documentTitle: "ARB — Analisis Rapor Keuangan Sekolah",
  description:
    "ARB adalah aplikasi analisis dan pelaporan keuangan sekolah berbasis lembar kerja. Unduh versi desktop untuk Windows, macOS, dan Linux.",
  themeColor: "#15803d",

  brand: {
    name: "ARB",
    tagline: "Analisis Rapor Keuangan",
    /* logo kata resmi (Design/Logo/arb-logo.png → public/, sudah dipangkas) */
    logo: "./logo-arb.png",
    footerNote:
      "Aplikasi analisis & rapor keuangan sekolah berbasis lembar kerja — angka terhitung, rapor siap cetak."
  },

  nav: [
    { href: "#beranda", label: "Beranda" },
    { href: "#tentang", label: "Tentang" },
    { href: "#layanan", label: "Layanan" },
    { href: "#download", label: "Download" },
    { href: "#kontak", label: "Kontak" }
  ],
  sectionOrder: ["beranda", "layanan", "tentang", "download", "kontak"],

  hero: {
    badge: "Khusus desktop · Windows, macOS, Linux",
    title: "Analisis Rapor Keuangan Sekolah Jadi Otomatis dan Valid.",
    lead: "Gerbang resmi untuk mengunduh **ARB** versi aplikasi desktop. Olah data anggaran dan realisasi di lembar kerja serupa Excel: angka terhitung sendiri, selisih langsung terlihat, dan rapor siap dicetak.",
    secondary: "Lihat semua platform →",
    ctaFallback: "Download untuk Windows",
    meta: ["Windows · macOS · Linux", "Gratis untuk sekolah"],
    caption: ["Perhitungan otomatis", "Rapor siap cetak"],
    /* isi kartu-kartu di dalam showcase logo Excel (ExcelShowcase.jsx) */
    showcase: {
      label: "ARB_Rapor_2025.xlsx",
      formula: '=SUMIF(Kode;"5.1";Realisasi)',
      value: "Rp 166,5 jt",
      tabs: ["Rapor", "Analisa", "Validasi"],
      chips: [
        { label: "148 sel terverifikasi", mark: "✓" },  /* fc-1: kanan atas */
        { label: "Selisih RKAS: Rp 0", mark: "Σ" }      /* fc-2: kiri bawah */
      ],
      /* panel kecil yang tumbuh saat logo di-hover */
      peek: {
        title: "Realisasi per triwulan",
        bars: [42, 58, 71, 88],
        note: "78% terserap · sisa Rp 0"
      }
    }
  },

  featuresHead: {
    eyebrow: "Layanan & Fitur",
    title: ["Semua Analisis Keuangan Sekolah", "dalam Satu Lembar Kerja"],
    lead: "Dirancang untuk bendahara, operator, dan kepala sekolah — menghitung, memvalidasi, lalu menyajikan laporan tanpa perlu mahir rumus."
  },
  features: [
    {
      icon: "sheet",
      title: "Lembar Kerja Nyaman",
      text: "Kisi, kolom, dan baris seperti spreadsheet sungguhan: isian cepat, blok sel, dan format angka rupiah yang rapi."
    },
    {
      icon: "formula",
      title: "Rumus & Total Otomatis",
      text: "Penjumlahan per kode rekening, persentase serapan, dan saldo berjalan dihitung sendiri saat data berubah."
    },
    {
      icon: "chart",
      title: "Rapor & Grafik Realisasi",
      text: "Ringkasan bulanan dan triwulan dalam tabel plus grafik tren, siap dilampirkan pada laporan."
    },
    {
      icon: "validate",
      title: "Validasi Selisih",
      text: "Rapor anggaran dibandingkan dengan realisasi: selisih, sel kosong, dan angka janggal ditandai otomatis."
    },
    {
      icon: "printer",
      title: "Cetak & Ekspor",
      text: "Terbitkan rapor ke PDF atau ekspor .xlsx dan .csv dengan layout yang sudah rapi untuk tanda tangan."
    },
    {
      icon: "shield",
      title: "Offline & Aman",
      text: "Data tersimpan di perangkat Anda. Cadangkan berkala, pulihkan kapan pun, tanpa perlu server."
    }
  ],

  about: {
    eyebrow: "Tentang ARB",
    title: "Kenapa Sekolah Memilih ARB?",
    paragraphs: [
      "Rekap anggaran sekolah biasanya hidup di puluhan berkas spreadsheet: rumus berbeda-beda, total sering selisih, dan laporan harus disusun ulang setiap kali ditagih. ARB menyatukan perhitungan, validasi, dan penyajian rapor dalam satu aplikasi desktop yang ringan.",
      "Website ini adalah **gerbang pertama** sebelum Anda mengunduh aplikasi. Semua berkas unduhan, catatan versi, dan panduan instalasi dikumpulkan di satu tempat agar mudah dibagikan ke rekan sekolah."
    ],
    highlights: [
      "Lembar kerja familiar, hasil langsung terhitung",
      "Validasi otomatis sebelum laporan dikirim",
      "Tetap bisa dipakai tanpa internet untuk kerja harian",
      "Seirama dengan format laporan sekolah yang berlaku"
    ],
    cardTitle: "Untuk Siapa?",
    cardCta: "Unduh ARB Sekarang",
    cardNote: "Gratis · Tanpa perlu daftar di website ini",
    audience: [
      { role: "Bendahara Sekolah", note: "Rekap penerimaan, belanja, dan saldo tiap periode." },
      { role: "Operator / Tim BOS", note: "Validasi angka sebelum laporan dikirim ke dinas." },
      { role: "Kepala Sekolah", note: "Baca rapor ringkas dan grafik realisasi sekilas." }
    ]
  },

  download: {
    eyebrow: "Download",
    title: "Pilih Platform Komputer Anda",
    lead: "ARB tersedia untuk Windows, macOS, dan Linux. Unduh berkas yang sesuai, lalu ikuti panduan instalasi singkat di bawah ini.",
    badge: "Untuk komputer ini",
    platforms: [
      {
        key: "windows",
        icon: "windows",
        title: "ARB untuk Windows",
        format: "File Installer (.exe)",
        specs: ["Windows 10 / 11 (64-bit)", "RAM minimal 4 GB", "Ruang kosong ±400 MB"],
        cta: "Download .exe",
        style: "primary",
        ext: ".exe",
        note: "Jalankan installer, lalu buka ARB dari Start Menu. Bila SmartScreen muncul: *More info → Run anyway*."
      },
      {
        key: "macos",
        icon: "apple",
        title: "ARB untuk macOS",
        format: "Disk Image (.dmg)",
        specs: ["macOS 12 Monterey ke atas", "Intel & Apple Silicon (universal)", "Ruang kosong ±400 MB"],
        cta: "Download .dmg",
        style: "secondary",
        ext: ".dmg",
        note: "Seret ARB ke folder Applications. Bila ditolak Gatekeeper: klik kanan aplikasi → *Open*."
      },
      {
        key: "linux",
        icon: "terminal",
        title: "ARB untuk Linux",
        format: ".deb · .rpm · AppImage",
        specs: ["Ubuntu 20.04+ / Debian 11+", "Fedora / RHEL (.rpm)", "Distro lain via AppImage"],
        cta: "Download Linux",
        style: "secondary",
        ext: ".deb/.rpm/AppImage",
        note: "Untuk AppImage: `chmod +x ARB.AppImage` lalu jalankan. Paket .deb/.rpm ikuti manajer paket Anda."
      }
    ],
    changelogSummary: "Catatan versi & changelog terbaru",
    steps: [
      { n: "1", title: "Unduh", text: "Klik salah satu tombol download di atas." },
      { n: "2", title: "Pasang", text: "Jalankan file yang terunduh dan ikuti panduan instalasi." },
      { n: "3", title: "Mulai", text: "Impor data anggaran, biarkan ARB menghitung, lalu cetak rapor." }
    ]
  },

  contact: {
    eyebrow: "Kontak",
    title: ["Butuh Bantuan", "atau Masukan?"],
    lead: "Kirim pertanyaan seputar download, instalasi, atau fitur ARB. Kami akan membalas secepatnya pada jam kerja.",
    email: "arb@sekolah.sch.id",
    whatsapp: "+62 812-3456-7890",
    whatsappNumber: "6281234567890",
    address: "Jl. Pendidikan No. 1, Kota Anda",
    hours: "Senin–Jumat · 08.00–15.00 WIB",
    submit: "Kirim Pesan",
    demoNote:
      "Formulir ini demo tampilan. Hubungkan ke email/API lewat `src/data/arb.js` → `contact.formEndpoint` bila Anda sudah siap.",
    fields: [
      { name: "nama", label: "Nama lengkap", type: "text", placeholder: "Nama Anda", required: true },
      { name: "kontak", label: "Email / WhatsApp", type: "text", placeholder: "email@contoh.com / 08xx", required: true },
      { name: "topik", label: "Keperluan", type: "select" },
      { name: "pesan", label: "Pesan", type: "textarea", placeholder: "Tulis pesan Anda...", rows: 5, required: true }
    ],
    messages: {
      incomplete: "Mohon lengkapi nama, kontak, dan pesan terlebih dahulu.",
      sending: "Mengirim...",
      demo: nama =>
        `Terima kasih, ${nama}! Pesan Anda sudah dicatat (mode demo — isi contact.formEndpoint di src/data/arb.js untuk pengiriman nyata).`,
      sent: nama => `Terima kasih, ${nama}! Pesan Anda sudah terkirim.`,
      failed: "Maaf, pesan gagal terkirim. Silakan coba lagi atau hubungi kami lewat WhatsApp/email."
    },
    topics: [
      "Kendala download / instalasi",
      "Pertanyaan fitur & rumus",
      "Laporan bug",
      "Usulan fitur",
      "Lainnya"
    ],
    formEndpoint: ""
  },

  footer: {
    linksTitle: "Tautan",
    downloadTitle: "Download",
    help: "Butuh bantuan?",
    rights: "Seluruh hak cipta dilindungi.",
    madeFor: "Dibuat untuk sekolah Indonesia."
  },

  /* ---------- konfigurasi teknis ----------
     Ganti owner/repo begitu rilis ARB tersedia di GitHub.
     Selama kosong / belum ada release, tombol memakai cadangan lalu #download. */
  config: {
    github: {
      owner: "farhannasrulloh1011-lgtm",
      repo: "ARB",
      tag: "latest",
      timeout: 6000
    },
    version: "v0.1.0",
    updated: "Rilis perdana",
    platforms: {
      windows: { label: "Windows", match: "\\.exe$|\\.msi$", url: "", size: "±55 MB" },
      macos: { label: "macOS", match: "\\.dmg$|\\.pkg$", url: "", size: "±60 MB" },
      linux: {
        label: "Linux",
        match: "\\.appimage$|\\.deb$|\\.rpm$|\\.tar\\.gz$",
        url: "",
        size: "±65 MB"
      }
    },
    changelog: [
      "Rilis perdana ARB: lembar kerja, total otomatis, dan rapor triwulan.",
      "Validasi selisih anggaran vs realisasi + ekspor .xlsx / PDF.",
      "Toggle mode ASIK ⇄ ARB di website gerbang download."
    ]
  },

  /* Gaya showcase hero: "excel" = logo MS Excel 3D + tumpukan dokumen */
  showcase: "excel"
};

export default arb;
