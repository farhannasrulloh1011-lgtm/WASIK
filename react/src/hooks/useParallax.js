import { useCallback, useEffect, useRef, useState } from "react";

/*
  Parallax 3D untuk showcase hero — dipakai dua showcase:
    mode ASIK : jendela aplikasi   (src/components/HeroShowcase.jsx)
    mode ARB  : logo MS Excel 3D   (src/components/ExcelShowcase.jsx)

  Hasilnya CSS custom property pada elemen target:
    --rx / --ry : kemiringan (derajat) relatif ke pusat elemen
    --mx / --my : simpangan -0.5..0.5 untuk kartu yang melayang

  Aturan pakai:
    - hanya bila pointer presisi (bukan layar sentuh)
    - hanya bila pengunjung tidak meminta pengurangan gerak
    - nilai ditulis langsung ke gaya elemen (bukan state React) karena
      gerakan mouse bisa puluhan event per detik
  Nilai kosong ("") berarti kembali ke pose istirahat yang diatur CSS.
*/

const canTrack = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function useParallax({ tiltX = 9, tiltY = 13 } = {}) {
  const ref = useRef(null);
  const [tracking, setTracking] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!canTrack()) {
      setTracking(false);
      reset(el);
      return;
    }
    setTracking(true);
    reset(el);
    const rest = () => reset(el);
    window.addEventListener("blur", rest);
    return () => window.removeEventListener("blur", rest);
  }, []);

  const onMouseMove = useCallback(
    e => {
      const el = ref.current;
      if (!el || !canTrack()) return;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--ry", (x * tiltY).toFixed(2) + "deg");
      el.style.setProperty("--rx", (-y * tiltX).toFixed(2) + "deg");
      el.style.setProperty("--mx", x.toFixed(3));
      el.style.setProperty("--my", y.toFixed(3));
    },
    [tiltX, tiltY]
  );

  const onMouseLeave = useCallback(() => {
    if (ref.current) reset(ref.current);
  }, []);

  return { ref, tracking, onMouseMove, onMouseLeave };
}

function reset(el) {
  el.style.removeProperty("--rx");
  el.style.removeProperty("--ry");
  el.style.removeProperty("--mx");
  el.style.removeProperty("--my");
}
