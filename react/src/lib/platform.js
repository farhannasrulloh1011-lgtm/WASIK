import { asik } from "../data/asik";

/*
  Utilitas platform & GitHub RELEASE.
  ------------------------------------------------------------
  Fungsi-fungsi di sini TIDAK mengimpor "satu" konfigurasi situs: setiap mode
  (ASIK / ARB) punya config sendiri (config.github, config.platforms), jadi
  konfigurasi selalu dikirim sebagai argumen `cfg` dari komponen.
  Default-nya config ASIK, supaya pemanggil lama tetap bekerja.
*/

/** OS pengunjung → "windows" | "macos" | "linux" | null (desktop-only, tidak ada mobile). */
export function detectPlatform(ua = navigator.userAgent || "") {
  if (/Windows NT/.test(ua)) return "windows";
  if (/Macintosh|Mac OS X|CPU OS X/.test(ua)) return "macos";
  if (/Linux|X11/.test(ua)) return "linux";
  return null;
}

/* ------------------------------------------------------------------
   GitHub Releases sebagai sumber berkas (bukan installer yang dibundel)
   ------------------------------------------------------------------ */

export function releaseApiUrl(cfg = asik.config) {
  const { owner, repo, tag } = cfg?.github || {};
  if (!owner || !repo) return "";
  return `https://api.github.com/repos/${owner}/${repo}/releases/${tag || "latest"}`;
}

/** URL unduhan langsung sebuah aset (tanpa API, cocok untuk tombol). */
export function assetDownloadUrl(asset) {
  return asset?.browser_download_url || asset?.url || "";
}

export function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "";
  const mb = bytes / 1024 / 1024;
  if (mb < 1) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  if (mb < 1000) return `${mb < 10 ? mb.toFixed(1) : Math.round(mb)} MB`;
  return `${(mb / 1024).toFixed(2)} GB`;
}

export function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

/* ------------------------------------------------------------------
   Linux: pilih paket per distro (kalau rilis menyediakan lebih dari satu).
   Deteksi distro dari User-Agent bersifat best-effort (UA modern sering
   "Linux x86_64" polos); selalu ada fallback urutan + section manual.
   ------------------------------------------------------------------ */

const DEBIAN_RE = /\b(Ubuntu|Debian|Mint|Kali|Raspbian|Pop!_OS|elementary|Zorin)\b/i;
const FEDORA_RE = /\b(Fedora|RHEL|CentOS|Rocky|AlmaLinux|openSUSE|SUSE|Mageia)\b/i;

/** urutan ekstensi paket Linux (terbaik dulu) sesuai distro user. */
export function linuxPackagePreference(ua = safeUA()) {
  if (DEBIAN_RE.test(ua)) return [".deb", ".appimage", ".rpm", ".tar.gz"];
  if (FEDORA_RE.test(ua)) return [".rpm", ".appimage", ".deb", ".tar.gz"];
  return [".appimage", ".deb", ".rpm", ".tar.gz"]; // tidak ketahuan → AppImage universal
}

function safeUA() {
  try {
    return (typeof navigator !== "undefined" && navigator.userAgent) || "";
  } catch {
    return "";
  }
}

function extScore(name, order) {
  const n = String(name).toLowerCase();
  for (let i = 0; i < order.length; i++) {
    if (n.endsWith(order[i])) return i;
  }
  return order.length; // ekstensi tak dikenal di paling belakang
}

/**
 * Cocokkan aset release dengan satu platform lewat cfg.platforms[key].match.
 * Regex disusun dari yang paling spesifik. Untuk Linux dengan >1 aset cocok,
 * urutkan ulang: .deb (Debian-like) / .rpm (Fedora-like) / AppImage, lalu sisanya.
 * Aset pertama setelah pengurutan yang dipakai; urutan rilis asli dipertahankan seimbang.
 */
export function matchAsset(release, key, cfg = asik.config) {
  const pattern = cfg?.platforms?.[key]?.match;
  if (!release?.assets?.length || !pattern) return null;
  let re;
  try {
    re = new RegExp(pattern, "i");
  } catch {
    return null;
  }
  const matches = release.assets.filter(a => re.test(a.name));
  if (!matches.length) return null;

  if (key === "linux" && matches.length > 1) {
    const order = linuxPackagePreference();
    // stabil: score dulu, lalu urutan asli di rilis
    return matches
      .map((a, i) => ({ a, i }))
      .sort((x, y) => extScore(x.a.name, order) - extScore(y.a.name, order) || x.i - y.i)
      .map(x => x.a)[0];
  }
  return matches[0];
}

/**
 * Ambil URL unduhan siap pakai untuk satu platform.
 * Prioritas: aset release GitHub → cfg.platforms[key].url → #download.
 * `release` boleh null (API gagal / belum selesai) → tetap memakai cadangan.
 */
export function resolveDownload(key, release = null, cfg = asik.config) {
  const platformCfg = cfg || asik.config;
  const cfgPlatform = platformCfg.platforms?.[key] || {};
  const asset = matchAsset(release, key, platformCfg);
  const fallback = cfgPlatform.url || "";
  const usable = fallback !== "" && !fallback.startsWith("#");

  if (asset) {
    return {
      ready: true,
      source: "release",
      href: assetDownloadUrl(asset),
      title: `Berkas dari GitHub release ${platformCfg.github?.repo || ""} ${release.tag_name || ""}`.trim(),
      size: formatBytes(asset.size) || cfgPlatform.size || "—",
      label: cfgPlatform.label || key,
      fileName: asset.name,
      downloads: asset.download_count,
      repo: platformCfg.github?.repo || "",
      /* dipakai Hero & Download untuk baris versi/rilis */
      tag: release?.tag_name || "",
      date: release?.published_at || ""
    };
  }

  if (usable) {
    return {
      ready: true,
      source: "manual",
      href: fallback,
      title: undefined,
      size: cfgPlatform.size || "—",
      label: cfgPlatform.label || key,
      fileName: fallback.split("/").pop() || ""
    };
  }

  return {
    ready: false,
    source: "none",
    href: "#download",
    title: "Berkas belum dirilis — buat release di GitHub (config mode ini: config.github / config.platforms[*].url)",
    size: cfgPlatform.size || "—",
    label: cfgPlatform.label || key,
    fileName: ""
  };
}
