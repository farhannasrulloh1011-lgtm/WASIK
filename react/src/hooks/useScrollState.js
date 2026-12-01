import { useEffect, useState } from "react";
import { sectionOrder } from "../data/site";

const docTop = el => el.getBoundingClientRect().top + window.scrollY;

/**
 * Satu listener untuk tiga hal yang sama-sama bergantung posisi scroll:
 * header "kaca pekat", tombol kembali ke atas, dan menu aktif.
 * Sengaja TANPA requestAnimationFrame: di tab yang tidak di-render Chrome,
 * rAF dibekukan, sedangkan bacaan ini cukup murah untuk dijalankan per event.
 */
export default function useScrollState() {
  const [state, setState] = useState({
    scrolled: false,
    showTop: false,
    active: sectionOrder[0]
  });

  useEffect(() => {
    const read = () => {
      const y = window.scrollY;
      const h = window.innerHeight || document.documentElement.clientHeight;
      const line = y + h * 0.35;

      let active = sectionOrder[0];
      for (const id of sectionOrder) {
        const el = document.getElementById(id);
        if (el && docTop(el) <= line) active = id;
      }
      // Di dasar halaman (footer), section terakhir yang menang.
      if (y + h >= document.documentElement.scrollHeight - 8) {
        active = sectionOrder[sectionOrder.length - 1];
      }

      const next = { scrolled: y > 12, showTop: y > 500, active };
      setState(prev =>
        prev.scrolled === next.scrolled && prev.showTop === next.showTop && prev.active === next.active
          ? prev
          : next
      );
    };

    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    window.addEventListener("pageshow", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
      window.removeEventListener("pageshow", read);
    };
  }, []);

  return state;
}
