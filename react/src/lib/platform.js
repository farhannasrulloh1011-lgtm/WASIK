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

/**
 * Cocokkan aset release dengan satu platform lewat cfg.platforms[key].match.
 * Regex disusun dari yang paling spesifik, jadi aset pertama yang cocok dipakai.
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
  return release.assets.find(a => re.test(a.name)) || null;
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
