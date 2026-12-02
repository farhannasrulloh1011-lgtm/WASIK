import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { defaultMode, favicons, modeList, modeOf, modes } from "../data/modes";

/*
  SAKELAR MODE — ASIK ⇄ ARB
  ============================================================
  Satu context dipakai seluruh komponen: mereka membaca `content` (objek
  mode aktif) dan tidak pernah mengimpor data mode tertentu.

  - Mode disimpan di localStorage, dibaca SEBELUM render (lihat skrip
    pra-cetak di react/index.html) sehingga tidak ada kedip warna.
  - Atribut data-mode di <html> mengendalikan SELURUH palet lewat CSS
    (src/styles/modes.css) + gambar latar + logo & ikon per mode.
  - Judul tab, description, theme-color, favicon, dan apple-touch-icon
    ikut berganti.
*/

export const STORAGE_KEY = "wasik:mode";

function readStored() {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v && modeOf(v).id === v ? v : defaultMode;
  } catch {
    return defaultMode; // mode privat / storage diblokir
  }
}

const Ctx = createContext(null);

export function ModeProvider({ children }) {
  const [mode, setMode] = useState(readStored);
  const content = modeOf(mode);


  useEffect(() => {
    const root = document.documentElement;
    root.dataset.mode = content.id;

    document.title = content.documentTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", content.description);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", content.themeColor);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", content.documentTitle);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", content.description);

    /* favicon & ikon iOS ditukar sesuai mode (PNG asli dari logo, public/) */
    const fp = favicons[content.id];
    if (fp) {
      const ensure = rel => {
        let el = document.querySelector('link[rel="' + rel + '"]');
        if (!el) {
          el = document.createElement("link");
          el.rel = rel;
          document.head.appendChild(el);
        }
        return el;
      };
      ensure("icon").setAttribute("href", fp.icon);
      ensure("apple-touch-icon").setAttribute("href", fp.touch);
    }

    try {
      localStorage.setItem(STORAGE_KEY, content.id);
    } catch {
      /* abaikan: cukup tidak tersimpan */
    }
  }, [content]);

  const value = useMemo(
    () => ({
      mode: content.id,
      content,
      modes: modeList,
      setMode: next => {
        if (modes[next]) setMode(() => next);
      },
      toggle: () => setMode(m => (m === "asik" ? "arb" : m === "arb" ? "asik" : defaultMode))
    }),
    [content]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useMode() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useMode() harus dipakai di dalam <ModeProvider>");
  return ctx;
}

export default useMode;

/** Ringkas: hanya butuh kontennya saja. */
export function useContent() {
  return useMode().content;
}

/** Ringkas: id mode aktif saja (dipakai Hero untuk memilih showcase). */
export function useModeId() {
  return useMode().mode;
}
