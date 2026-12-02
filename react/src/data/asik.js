/* ============================================================
   MODE 1 — ASIK (Administrasi Bukti Fisik)
   ------------------------------------------------------------
   Isi konten + konfigurasi untuk mode ASIK. Struktur objeknya dipakai
   persis sama oleh mode lain (lihat src/data/arb.js), jadi komponen
   hanya membaca `content.hero`, `content.features`, dst. tanpa tahu
   mode mana yang aktif.

   ASIK = aplikasi DESKTOP (Windows, macOS, Linux) — tidak ada versi mobile.
   Palet: biru (token --primary dkk di src/styles/global.css + ars/modela
   override html[data-mode="asik"] di src/styles/modes.css).

   Yang biasanya perlu diganti:
   1) config.github       → pemilik + nama repo yang MENYIMPAN RELEASE installer
   2) config.platforms[*].match → pola nama berkas aset di release tsb
   3) config.version / updated / changelog
   4) contact.email / whatsapp / address / hours → data asli sekolah
   5) contact.formEndpoint → Formspree/Web3Forms, "" = mode demo
   ============================================================ */

export const asik = {
  id: "asik",
  label: "ASIK",
  /* dipakai untuk judul tab, meta, dan aria-label */
  documentTitle: "ASIK — Administrasi Bukti Fisik",
  description:
    "ASIK adalah aplikasi administrasi bukti fisik (SPJ BOS) untuk sekolah. Unduh versi desktop untuk Windows, macOS, dan Linux.",
  themeColor: "#1d4ed8",

  brand: {
    name: "ASIK",
    tagline: "Administrasi Bukti Fisik",
    /* logo kata resmi (Design/Logo/asik-logo.png → public/) */
    logo: "./logo-asik.png",
    footerNote:
      "Aplikasi administrasi bukti fisik (SPJ BOS) untuk sekolah — cepat, rapi, dan siap cetak."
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
    title: "Administrasi Bukti Fisik Jadi Cepat, Rapi, dan Siap Cetak.",
    lead: "Gerbang resmi untuk mengunduh **ASIK** versi aplikasi desktop. Kelola Surat Perintah Jalan, honorarium, BKU, LPJ, dan dokumen SPJ BOS dari satu tempat — tanpa ribet.",
    secondary: "Lihat semua platform →",
    ctaFallback: "Download untuk Windows",
    meta: ["Windows · macOS · Linux", "Gratis untuk sekolah"],
    caption: ["Pemberkasan otomatis", "Siap arsip & cetak"],
    /* teks pada kartu melayang di showcase (di bawah, dari file AppDemo.jsx) */
    showcase: {
      window: "ASIK — Administrasi Bukti Fisik",
      head: "Daftar Berkas SPJ",
      sub: "128 dokumen · siap cetak",
      chart: "Pemberkasan minggu ini",
      chips: ["SPJ-013 terbit", "Saldo BKU seimbang", "128 dokumen siap arsip"]
    }
  },

  featuresHead: {
    eyebrow: "Layanan & Fitur",
    title: ["Semua Kebutuhan Administrasi SPJ", "dalam Satu Aplikasi"],
    lead: "Dirancang khusus untuk admin sekolah, operator BOS, dan guru — dengan alur yang sederhana dan terdokumentasi."
  },
  features: [
    {
      icon: "file",
      title: "Dokumen SPJ",
      text: "Buat, edit, dan terbitkan Surat Perintah Jalan dengan template rapi dan nomor surat otomatis."
    },
    {
      icon: "users",
      title: "Data Guru & Honorarium",
      text: "Kelola data guru, jabatan, dan perhitungan honorarium dengan helper yang meminimalkan salah hitung."
    },
    {
      icon: "book",
      title: "Buku Kas Umum (BKU)",
      text: "Pencatatan pemasukan dan pengeluaran BOS yang terstruktur, mudah dicari, dan siap direkap."
    },
    {
      icon: "folder",
      title: "LPJ & Arsip Dokumen",
      text: "Susun LPJ dan simpan dokumen pendukung dalam satu arsip yang tertib dan mudah ditelusur."
    },
    {
      icon: "printer",
      title: "Laporan & Cetak",
      text: "Ringkasan, preview dokumen, dan cetak PDF dengan tampilan yang bersih untuk kebutuhan administrasi."
    },
    {
      icon: "shield",
      title: "Offline & Aman",
      text: "Data tersimpan di perangkat Anda. Cadangkan secara berkala dan kendalikan akses aplikasi."
    }
  ],

  about: {
    eyebrow: "Tentang ASIK",
    title: "Kenapa Sekolah Memilih ASIK?",
    paragraphs: [
      "ASIK lahir dari kebutuhan nyata di sekolah: administrasi SPJ dan BOS yang sering tercecer di banyak file, sulit dilacak, dan memakan waktu. ASIK menyatukannya dalam aplikasi desktop yang ringan, cepat dibuka, dan enak dipakai setiap hari.",
      "Website ini adalah **gerbang pertama** sebelum Anda mengunduh aplikasi. Semua file download, catatan versi, dan panduan instalasi dikumpulkan di satu tempat agar mudah dibagikan ke rekan sekolah."
    ],
    highlights: [
      "Fokus untuk administrasi sekolah & BOS",
      "Tampilan sederhana, tidak membingungkan",
      "Dapat dipakai tanpa koneksi internet untuk pekerjaan harian",
      "Terus diperbaiki berdasarkan masukan pengguna"
    ],
    cardTitle: "Untuk Siapa?",
    cardCta: "Unduh ASIK Sekarang",
    cardNote: "Gratis · Tanpa perlu daftar di website ini",
    audience: [
      { role: "Admin / Operator Sekolah", note: "Kelola SPJ, BKU, dan LPJ harian." },
      { role: "Guru & Tenaga Kependidikan", note: "Lihat dan cetak dokumen terkait perjalanan dinas." },
      { role: "Kepala Sekolah", note: "Pantau rekap dan dokumen yang sudah terbit." }
    ]
  },

  download: {
    eyebrow: "Download",
    title: "Pilih Platform Komputer Anda",
    lead: "ASIK tersedia untuk Windows, macOS, dan Linux. Unduh berkas yang sesuai, lalu ikuti panduan instalasi singkat di bawah ini.",
    badge: "Untuk komputer ini",
    platforms: [
      {
        key: "windows",
        icon: "windows",
        title: "ASIK untuk Windows",
        format: "File Installer (.exe)",
        specs: ["Windows 10 / 11 (64-bit)", "RAM minimal 4 GB", "Ruang kosong ±500 MB"],
        cta: "Download .exe",
        style: "primary",
        ext: ".exe",
        note: "Jalankan installer, lalu buka ASIK dari Start Menu. Bila SmartScreen muncul: *More info → Run anyway*."
      },
      {
        key: "macos",
        icon: "apple",
        title: "ASIK untuk macOS",
        format: "Disk Image (.dmg)",
        specs: ["macOS 12 Monterey ke atas", "Intel & Apple Silicon (universal)", "Ruang kosong ±500 MB"],
        cta: "Download .dmg",
        style: "secondary",
        ext: ".dmg",
        note: "Seret ASIK ke folder Applications. Bila ditolak Gatekeeper: klik kanan aplikasi → *Open*."
      },
      {
        key: "linux",
        icon: "terminal",
        title: "ASIK untuk Linux",
        format: ".deb · .rpm · AppImage",
        specs: ["Ubuntu 20.04+ / Debian 11+", "Fedora / RHEL (.rpm)", "Distro lain via AppImage"],
        cta: "Download Linux",
        style: "secondary",
        ext: ".deb/.rpm/AppImage",
        note: "Untuk AppImage: `chmod +x ASIK.AppImage` lalu jalankan. Paket .deb/.rpm ikuti manajer paket Anda."
      }
    ],
    changelogSummary: "Catatan versi & changelog terbaru",
    steps: [
      { n: "1", title: "Unduh", text: "Klik salah satu tombol download di atas." },
      { n: "2", title: "Pasang", text: "Jalankan file yang terunduh dan ikuti panduan instalasi." },
      { n: "3", title: "Mulai", text: "Buka ASIK, buat data awal sekolah Anda, dan mulai administrasi." }
    ]
  },

  contact: {
    eyebrow: "Kontak",
    title: ["Butuh Bantuan", "atau Masukan?"],
    lead: "Kirim pertanyaan seputar download, instalasi, atau fitur ASIK. Kami akan membalas secepatnya pada jam kerja.",
    email: "asik@sekolah.sch.id",
    whatsapp: "+62 812-3456-7890",
    whatsappNumber: "6281234567890",
    address: "Jl. Pendidikan No. 1, Kota Anda",
    hours: "Senin–Jumat · 08.00–15.00 WIB",
    submit: "Kirim Pesan",
    demoNote:
      "Formulir ini demo tampilan. Hubungkan ke email/API lewat `src/data/asik.js` → `contact.formEndpoint` bila Anda sudah siap.",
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
        `Terima kasih, ${nama}! Pesan Anda sudah dicatat (mode demo — isi contact.formEndpoint di src/data/asik.js untuk pengiriman nyata).`,
      sent: nama => `Terima kasih, ${nama}! Pesan Anda sudah terkirim.`,
      failed: "Maaf, pesan gagal terkirim. Silakan coba lagi atau hubungi kami lewat WhatsApp/email."
    },
    topics: [
      "Kendala download / instalasi",
      "Pertanyaan fitur",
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

  /* ---------- konfigurasi teknis ---------- */
  config: {
    /* Sumber berkas = GitHub Releases. Kosongkan owner/repo untuk mematikan API. */
    github: {
      owner: "farhannasrulloh1011-lgtm",
      repo: "WASIK",
      tag: "latest",
      timeout: 6000
    },
    version: "v1.0.0",
    updated: "Terbaru",
    platforms: {
      windows: { label: "Windows", match: "\\.exe$|\\.msi$", url: "", size: "±60 MB" },
      macos: { label: "macOS", match: "\\.dmg$|\\.pkg$", url: "", size: "±65 MB" },
      linux: {
        label: "Linux",
        match: "\\.appimage$|\\.deb$|\\.rpm$|\\.tar\\.gz$",
        url: "",
        size: "±70 MB"
      }
    },
    changelog: [
      "Website gerbang download ASIK resmi.",
      "Fitur inti: SPJ, Data Guru/Honor, BKU, LPJ, cetak dokumen.",
      "Toggle mode ASIK ⇄ ARB ditambahkan di header."
    ]
  },

  /* Gaya showcase hero: "window" = jendela aplikasi ASIK, "excel" = logo Excel */
  showcase: "window"
};

export default asik;
