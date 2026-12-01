import { config } from "../data/site";

/** OS pengunjung → "windows" | "macos" | "linux" | null (desktop-only, tidak ada mobile). */
export function detectPlatform(ua = navigator.userAgent || "") {
  if (/Windows NT/.test(ua)) return "windows";
  if (/Macintosh|Mac OS X|CPU OS X/.test(ua)) return "macos";
  if (/Linux|X11/.test(ua)) return "linux";
  return null;
}

/**
 * Ambil URL unduhan siap pakai untuk satu platform.
 * Bila config.platforms[key].url masih kosong / "#..." → dianggap belum dipasang,
 * tombol diarahkan ke #download dan diberi title penjelas (perilaku versi statis).
 */
export function resolveDownload(key) {
  const url = (config.platforms[key] && config.platforms[key].url) || "";
  const ready = url !== "" && !url.startsWith("#");
  return {
    ready,
    href: ready ? url : "#download",
    title: ready ? undefined : "Tautan download belum dipasang — edit src/data/site.js (config.platforms)",
    size: config.platforms[key] ? config.platforms[key].size : "—",
    label: config.platforms[key] ? config.platforms[key].label : key
  };
}
