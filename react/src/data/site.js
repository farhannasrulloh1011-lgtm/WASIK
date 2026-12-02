/* ============================================================
   SHIM KOMPATIBILITAS
   ------------------------------------------------------------
   Sejak ada sakelar mode (ASIK ⇄ ARB), isi halaman tidak lagi tinggal di
   satu file: tiap mode punya filenya sendiri.

     src/data/asik.js   → mode ASIK (biru, showcase jendela aplikasi)
     src/data/arb.js    → mode ARB (hijau, showcase logo MS Excel 3D)
     src/data/modes.js  → daftar mode + favicon + mode default

   File ini hanya mengekspor ulang mode ASIK dengan nama lama supaya kode
   lama tidak rusak. EDIT KONTEK SEBENARNYA DI asik.js / arb.js.
   ============================================================ */

import { asik } from "./asik";

export const config = asik.config;
export const brand = asik.brand;
export const nav = asik.nav;
export const sectionOrder = asik.sectionOrder;
export const hero = asik.hero;
export const featuresHead = asik.featuresHead;
export const features = asik.features;
export const about = asik.about;
export const download = asik.download;
export const contact = asik.contact;
export const footer = asik.footer;

export default asik;
