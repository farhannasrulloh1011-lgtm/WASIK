/* ============================================================
   SATU-SATUNYA TEMPAT EDIT KONTE & KONFIGURASI
   ------------------------------------------------------------
   ASIK adalah aplikasi DESKTOP (Windows, macOS, Linux) — tidak ada versi mobile.

   Yang biasanya perlu Anda ganti:
   1) config.platforms[*].url  → URL berkas installer (contoh: "downloads/ASIK-Setup-1.0.0.exe")
   2) config.platforms[*].size → ukuran berkas
   3) config.version / updated / changelog
   4) data.contact.email / whatsapp / address / hours  → data asli sekolah
   5) config.contact.formEndpoint → Formspree/Web3Forms, kosongkan "" untuk mode demo
   ============================================================ */

export const config = {
  version: "v1.0.0",
  updated: "Terbaru",
  platforms: {
    windows: {
      label: "Windows",
      url: "", // "" atau "#..." dianggap BELUM dipasang → tombol diarahkan ke #download
      size: "±60 MB"
    },
    macos: {
      label: "macOS",
      url: "",
      size: "±65 MB"
    },
    linux: {
      label: "Linux",
      url: "",
      size: "±70 MB"
    }
  },
  changelog: [
    "Website gerbang download ASIK resmi.",
    "Fitur inti: SPJ, Data Guru/Honor, BKU, LPJ, cetak dokumen.",
    "Perbaikan dan peningkatan akan dicatat di sini setiap rilis."
  ],
  contact: {
    formEndpoint: ""
  }
};

export const brand = {
  name: "ASIK",
  tagline: "Administrasi Bukti Fisik",
  footerNote: "Aplikasi administrasi bukti fisik (SPJ BOS) untuk sekolah — cepat, rapi, dan siap cetak."
};

/* Urutan = urutan section di DOM, dipakai scroll-spy untuk menandai menu aktif. */
export const sectionOrder = ["beranda", "layanan", "tentang", "download", "kontak"];

export const nav = [
  { href: "#beranda", label: "Beranda" },
  { href: "#tentang", label: "Tentang" },
  { href: "#layanan", label: "Layanan" },
  { href: "#download", label: "Download" },
  { href: "#kontak", label: "Kontak" }
];

export const hero = {
  badge: "Khusus desktop · Windows, macOS, Linux",
  title: ["ASIK — Administrasi", "Bukti Fisik Jadi Cepat,", "Rapi, dan Siap Cetak."],
  lead: "Gerbang resmi untuk mengunduh **ASIK** versi aplikasi desktop. Kelola Surat Perintah Jalan, honorarium, BKU, LPJ, dan dokumen SPJ BOS dari satu tempat — tanpa ribet.",
  secondary: "Lihat semua platform →",
  meta: ["Windows · macOS · Linux", "Gratis untuk sekolah"],
  caption: ["Pemberkasan otomatis", "Siap arsip & cetak"]
  /* Catatan: isi layar laptop kini demo interaktif — data & perilakunya di
     src/components/AppDemo.jsx (menu Berkas SPJ / BKU / LPJ bisa diklik). */
};

export const featuresHead = {
  eyebrow: "Layanan & Fitur",
  title: ["Semua Kebutuhan Administrasi SPJ", "dalam Satu Aplikasi"],
  lead: "Dirancang khusus untuk admin sekolah, operator BOS, dan guru — dengan alur yang sederhana dan terdokumentasi."
};

export const features = [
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
];

export const about = {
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
};

export const download = {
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
};

export const contact = {
  eyebrow: "Kontak",
  title: ["Butuh Bantuan", "atau Masukan?"],
  lead: "Kirim pertanyaan seputar download, instalasi, atau fitur ASIK. Kami akan membalas secepatnya pada jam kerja.",
  email: "asik@sekolah.sch.id",
  whatsapp: "+62 812-3456-7890",
  whatsappNumber: "6281234567890",
  address: "Jl. Pendidikan No. 1, Kota Anda",
  hours: "Senin–Jumat · 08.00–15.00 WIB",
  submit: "Kirim Pesan",
  demoNote: "Formulir ini demo tampilan. Hubungkan ke email/API lewat `src/data/site.js` bila Anda sudah siap.",
  fields: [
    { name: "nama", label: "Nama lengkap", type: "text", placeholder: "Nama Anda", required: true },
    { name: "kontak", label: "Email / WhatsApp", type: "text", placeholder: "email@contoh.com / 08xx", required: true },
    { name: "topik", label: "Keperluan", type: "select" },
    { name: "pesan", label: "Pesan", type: "textarea", placeholder: "Tulis pesan Anda...", rows: 5, required: true }
  ],
  messages: {
    incomplete: "Mohon lengkapi nama, kontak, dan pesan terlebih dahulu.",
    sending: "Mengirim...",
    demo: nama => `Terima kasih, ${nama}! Pesan Anda sudah dicatat (mode demo — isi config.contact.formEndpoint di src/data/site.js untuk pengiriman nyata).`,
    sent: nama => `Terima kasih, ${nama}! Pesan Anda sudah terkirim.`,
    failed: "Maaf, pesan gagal terkirim. Silakan coba lagi atau hubungi kami lewat WhatsApp/email."
  },
  topics: [
    "Kendala download / instalasi",
    "Pertanyaan fitur",
    "Laporan bug",
    "Usulan fitur",
    "Lainnya"
  ]
};

export const footer = {
  linksTitle: "Tautan",
  downloadTitle: "Download",
  help: "Butuh bantuan?",
  rights: "Seluruh hak cipta dilindungi.",
  madeFor: "Dibuat untuk sekolah Indonesia."
};
