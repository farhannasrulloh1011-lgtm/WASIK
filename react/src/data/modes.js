/* ============================================================
   PUSTAKA MODE
   ------------------------------------------------------------
   Setiap mode = satu objek dengan BENTUK sama (asik.js / arb.js).
   Komponen tidak tahu mode mana yang aktif: mereka membaca
   `content.<bagian>` dari context (lihat src/hooks/useMode.jsx).
   ============================================================ */

import { asik } from "./asik";
import { arb } from "./arb";

export const modes = { asik, arb };

/* Urutan = urutan tombol pada sakelar mode di header. */
export const modeList = [
  { id: "asik", label: "ASIK", hint: "Administrasi Bukti Fisik" },
  { id: "arb", label: "ARB", hint: "Analisis Rapor Keuangan" }
];

export const defaultMode = "asik";

export function modeOf(id) {
  return modes[id] || modes[defaultMode];
}

/*
  Ikon per mode (berkas PNG hasil olah dari logo asli, ada di react/public/):
  favicon = tile membulat; apple-touch = kanvas penuh 180px untuk iOS.
  Ditukar lewat useMode.jsx supaya tab ikut ganti saat sakelar mode dipindah.
*/
export const favicons = {
  asik: { icon: "./favicon-asik.png", touch: "./apple-touch-asik.png" },
  arb: { icon: "./favicon-arb.png", touch: "./apple-touch-arb.png" }
};
