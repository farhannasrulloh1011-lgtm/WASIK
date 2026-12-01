/* ============================================================
   ASIK — Konfigurasi aplikasi & interaksi website
   ------------------------------------------------------------
   ASIK adalah aplikasi DESKTOP (Windows, macOS, Linux) — tidak ada versi mobile.

   GANTI di sini:
   1) URL berkas installer tiap platform (saat ini placeholder "#").
   2) Versi, ukuran file, dan teks changelog.
   3) Endpoint form kontak bila sudah ada backend/email service.
   ============================================================ */
const APP_CONFIG = {
  version: "v1.0.0",
  updated: "Terbaru",
  platforms: {
    windows: {
      label: "Windows",
      url: "#download-windows",   // contoh: "downloads/ASIK-Setup-1.0.0.exe"
      size: "±60 MB"
    },
    macos: {
      label: "macOS",
      url: "#download-macos",     // contoh: "downloads/ASIK-1.0.0.dmg"
      size: "±65 MB"
    },
    linux: {
      label: "Linux",
      url: "#download-linux",     // contoh: "downloads/ASIK-1.0.0.AppImage"
      size: "±70 MB"
    }
  },
  changelog: [
    "v1.0.0 — Rilis awal: SPJ, Data Guru/Honor, BKU, LPJ, cetak dokumen."
  ],
  contact: {
    // Isi URL form-handler (mis. Formspree/Web3Forms) bila ingin form benar-benar terkirim.
    // Kosongkan ("") untuk mode demo tampilan saja.
    formEndpoint: ""
  }
};

/* ---------- Deteksi OS pengunjung ---------- */
function detectPlatform() {
  const ua = navigator.userAgent || "";
  if (/Windows NT/.test(ua)) return "windows";
  if (/Macintosh|Mac OS X|CPU OS X/.test(ua)) return "macos";
  if (/Linux|X11/.test(ua)) return "linux";
  return null;
}

/* ---------- Terapkan konfigurasi ke halaman ---------- */
(function applyConfig() {
  const $ = (s, c = document) => c.querySelector(s);

  $("#appVersion") && ($("#appVersion").textContent = APP_CONFIG.version);
  $("#appUpdated") && ($("#appUpdated").textContent = APP_CONFIG.updated);

  const bind = (id, url) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (url && url !== "#" && !/^#download-/.test(url)) {
      el.href = url;
      el.removeAttribute("title");
    } else {
      el.href = "#download";
      el.title = "Tautan download belum dipasang — edit js/script.js (APP_CONFIG.platforms)";
    }
  };

  Object.entries(APP_CONFIG.platforms).forEach(([key, p]) => {
    const cap = key[0].toUpperCase() + key.slice(1);
    const size = document.getElementById("size" + cap);
    if (size) size.textContent = p.size;
    bind("btn" + cap, p.url);
    bind("footer" + cap, p.url);
  });

  const mine = detectPlatform();

  // Tombol utama hero mengikuti OS pengunjung.
  const heroBtn = document.getElementById("heroPrimary");
  const heroLabel = document.getElementById("heroPrimaryLabel");
  if (heroBtn && mine && APP_CONFIG.platforms[mine]) {
    heroBtn.dataset.platform = mine;
    if (heroLabel) heroLabel.textContent = "Download untuk " + APP_CONFIG.platforms[mine].label;
    const url = APP_CONFIG.platforms[mine].url;
    if (url && !/^#download-/.test(url)) heroBtn.href = url;
  }

  // Tandai kartu platform yang cocok dengan komputer pengunjung.
  document.querySelectorAll(".download-card[data-platform]").forEach(card => {
    if (mine && card.dataset.platform === mine) {
      card.classList.add("is-mine");
      const badge = card.querySelector(".os-badge");
      if (badge) badge.hidden = false;
    }
  });

  const log = $("#changelogBody");
  if (log && Array.isArray(APP_CONFIG.changelog) && APP_CONFIG.changelog.length) {
    log.innerHTML = "<ul>" + APP_CONFIG.changelog.map(i => `<li>${i}</li>`).join("") + "</ul>"
      + '<p class="muted small">Teks ini diubah lewat <code>js/script.js</code> → <code>APP_CONFIG.changelog</code>.</p>';
  }
})();

/* ---------- Menu mobile ---------- */
(function mobileNav() {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  links.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
})();

/* ---------- Posisi elemen relatif ke atas dokumen (tidak bergantung scroll) ---------- */
function docTop(el) {
  let t = 0;
  for (let n = el; n; n = n.offsetParent) t += n.offsetTop;
  return t;
}

/* ---------- Tautan aktif mengikuti posisi scroll ---------- */
(function activeLink() {
  const secs = ["beranda", "tentang", "layanan", "download", "kontak"]
    .map(id => document.getElementById(id)).filter(Boolean);
  const links = [...document.querySelectorAll(".nav-links a[href^='#']:not(.btn)")];
  if (!secs.length) return;

  const onScroll = () => {
    const line = window.scrollY + window.innerHeight * 0.35;
    let cur = secs[0];
    secs.forEach(s => { if (docTop(s) <= line) cur = s; });
    // Di dasar halaman (footer), aktifkan section terakhir.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
      cur = secs[secs.length - 1];
    }
    links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + cur.id));
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
})();

/* ---------- Animasi muncul saat scroll (+ penjaga agar konten tak pernah terkunci) ---------- */
(function reveal() {
  const items = [...document.querySelectorAll(".reveal")];
  const show = (el) => el.classList.add("visible");

  // Fallback: tampilkan elemen yang sudah berada di atas garis bawah layar (termasuk yang ter-skip).
  const sweep = () => {
    const h = window.innerHeight || document.documentElement.clientHeight;
    const line = window.scrollY + h;
    items.forEach(el => {
      if (!el.classList.contains("visible") && docTop(el) <= line) show(el);
    });
  };

  if (!("IntersectionObserver" in window)) { items.forEach(show); return; }

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { show(e.target); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  items.forEach(i => obs.observe(i));

  // Pengaman bila observer tidak sempat memanggil callback (tab beku, dsb).
  window.addEventListener("load", sweep, { once: true });
  setTimeout(sweep, 1200);
  setTimeout(sweep, 4000);
  window.addEventListener("scroll", sweep, { passive: true });
  // Berhenti memantau bila semua sudah tampil.
  const stop = setInterval(() => {
    if (items.every(el => el.classList.contains("visible"))) {
      window.removeEventListener("scroll", sweep);
      clearInterval(stop);
    }
  }, 3000);
})();

/* ---------- Form kontak ---------- */
(function contactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  const note = document.getElementById("formNote");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const nama = (data.get("nama") || "").toString().trim();
    const kontak = (data.get("kontak") || "").toString().trim();
    const pesan = (data.get("pesan") || "").toString().trim();

    note.classList.remove("ok", "err");
    if (!nama || !kontak || !pesan) {
      note.textContent = "Mohon lengkapi nama, kontak, dan pesan terlebih dahulu.";
      note.classList.add("err");
      return;
    }

    if (!APP_CONFIG.contact.formEndpoint) {
      note.textContent = `Terima kasih, ${nama}! Pesan Anda sudah dicatat (mode demo — hubungkan formEndpoint di js/script.js untuk pengiriman nyata).`;
      note.classList.add("ok");
      form.reset();
      return;
    }

    note.textContent = "Mengirim...";
    try {
      const res = await fetch(APP_CONFIG.contact.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(Object.fromEntries(data.entries()))
      });
      if (!res.ok) throw new Error("Gagal mengirim");
      note.textContent = `Terima kasih, ${nama}! Pesan Anda sudah terkirim.`;
      note.classList.add("ok");
      form.reset();
    } catch {
      note.textContent = "Maaf, pesan gagal terkirim. Silakan coba lagi atau hubungi kami lewat WhatsApp/email.";
      note.classList.add("err");
    }
  });
})();

/* ---------- Tombol kembali ke atas (muncul setelah scroll) ---------- */
(function scrollState() {
  const btn = document.querySelector(".back-top");
  const header = document.querySelector(".site-header");
  const onScroll = () => {
    if (btn) btn.classList.toggle("show", window.scrollY > 500);
    if (header) header.classList.toggle("scrolled", window.scrollY > 12);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("pageshow", onScroll);
})();

/* ---------- Tahun otomatis ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
