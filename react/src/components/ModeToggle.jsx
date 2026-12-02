import { useCallback, useRef } from "react";
import { useMode } from "../hooks/useMode";

/*
  SAKELAR MODE — dua pilihan: ASIK dan ARB.
  -----------------------------------------
  Dibuat sebagai radiogroup (bukan checkbox) karena mode bersifat tunggal:
  - panah kiri/kanan + Tab + Enter/Spasi bekerja (radiogroup asli),
  - tombol aktif memakai aria-checked, indicator geser lewat CSS,
  - label lengkap ("Administrasi Bukti Fisik" / "Analisis Rapor Keuangan")
    ada di title + aria-label supaya tujuan tiap mode jelas.
  Penggantian mode HANYA mengganti palet, teks, dan gambar hero;
  struktur halaman (section, urutan, kartu) tetap sama.
*/

export default function ModeToggle({ current = "" }) {
  const { mode, setMode, modes } = useMode();
  const refs = useRef({});

  const onKeyDown = useCallback(
    e => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const i = modes.findIndex(m => m.id === mode);
      const step = e.key === "ArrowRight" ? 1 : -1;
      const next = modes[(i + step + modes.length) % modes.length];
      setMode(next.id);
      const el = refs.current[next.id];
      if (el) el.focus();
    },
    [mode, modes, setMode]
  );

  const index = Math.max(0, modes.findIndex(m => m.id === mode));

  return (
    <div
      className="mode-switch"
      role="radiogroup"
      aria-label={current ? "Mode aktif: " + current + " — pilih mode" : "Pilih mode aplikasi"}
      onKeyDown={onKeyDown}
      style={{ "--mi": index }}
    >
      <span className="mode-switch-knob" aria-hidden="true" />
      {modes.map(m => {
        const active = m.id === mode;
        return (
          <button
            key={m.id}
            ref={el => {
              refs.current[m.id] = el;
            }}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            className={"mode-opt" + (active ? " on" : "")}
            title={`Mode ${m.label} — ${m.hint}`}
            onClick={() => setMode(m.id)}
          >
            <ModeGlyph id={m.id} />
            <span className="mode-opt-label">{m.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* Gli­f kecil di tombol: kertas (ASIK) / kisi sel (ARB). */
function ModeGlyph({ id }) {
  if (id === "arb") {
    return (
      <svg className="mode-glyph" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <rect x="1.6" y="2.2" width="12.8" height="11.6" rx="2" />
        <path d="M1.6 6.1h12.8M6.6 6.1v7.7M1.6 9.9h12.8" />
      </svg>
    );
  }
  return (
    <svg className="mode-glyph" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M9.1 1.9H4.4a1.6 1.6 0 0 0-1.6 1.6v9a1.6 1.6 0 0 0 1.6 1.6h7.2a1.6 1.6 0 0 0 1.6-1.6V5z" />
      <path d="M9.1 1.9V5h3.1M5.6 9h4.8M5.6 11.6h4.8" />
    </svg>
  );
}
