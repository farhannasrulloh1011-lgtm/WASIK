import Icon from "./Icon";
import useParallax from "../hooks/useParallax";

/*
  Showcase hero MODE ASIK: jendela aplikasi yang miring 3D mengikuti gerakan
  mouse (parallax), dikelilingi kartu kaca melayang. Murni CSS/SVG — tanpa
  gambar. Dekoratif (aria-hidden), tapi tetap terbaca sebagai "preview".
  Logika parallax dipakai bersama dengan showcase ARB -> hooks/useParallax.js.
  Teks di dalam showcase diambil dari data mode (hero.showcase) supaya
  tidak ada string yang tercecer di komponen.
*/
const ROWS = [
  { id: "SPJ-001", tag: "Arsip", tone: "ok", bar: null },
  { id: "SPJ-002", tag: "Selesai", tone: "ok", bar: null },
  { id: "BKU-014", tag: "Proses", tone: "warn", bar: true },
  { id: "LPJ-006", tag: "Arsip", tone: "ok", bar: null }
];

const MENUS = ["file", "book", "folder", "printer"];
const TICKS = ["✓", "✓", null];

export default function HeroShowcase({ text }) {
  const { ref, onMouseMove, onMouseLeave } = useParallax({ tiltX: 9, tiltY: 13 });
  const t = text || {};
  const chips = t.chips || [];

  return (
    <div
      className="showcase"
      ref={ref}
      aria-hidden="true"
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <div className="showcase-glow" />

      <div className="app-window">
        <div className="sw-bar">
          <i className="sw-dot d1" />
          <i className="sw-dot d2" />
          <i className="sw-dot d3" />
          <b>{t.window || "ASIK — Administrasi Bukti Fisik"}</b>
          <span className="sw-ver">v1.0</span>
        </div>

        <div className="sw-body">
          <aside className="sw-side">
            {MENUS.map((m, i) => (
              <span key={m} className={"sw-ico" + (i === 0 ? " active" : "")}>
                <Icon name={m} />
              </span>
            ))}
          </aside>

          <div className="sw-main">
            <div className="sw-head">
              <strong>{t.head || "Daftar Berkas SPJ"}</strong>
              <small>{t.sub || "128 dokumen · siap cetak"}</small>
            </div>

            <div className="sw-rows">
              {ROWS.map(r => (
                <div className="sw-row" key={r.id}>
                  <em>{r.id}</em>
                  {r.bar ? (
                    <span className="sw-bar-line">
                      <i />
                    </span>
                  ) : (
                    <span className="sw-line" />
                  )}
                  <i className={"sw-tag " + r.tone}>{r.tag}</i>
                </div>
              ))}
            </div>

            <div className="sw-foot">
              <div className="sw-chart">
                <svg viewBox="0 0 120 34" preserveAspectRatio="none" aria-hidden="true">
                  <polyline
                    points="0,26 16,20 30,22 44,14 58,16 72,10 86,12 100,6 120,8"
                    fill="none"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>{t.chart || "Pemberkasan minggu ini"}</span>
              </div>
              <div className="sw-chips">
                <span className="sw-chip ok">✓ Tersimpan</span>
                <span className="sw-chip">Offline</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {chips.map((label, i) => (
        <div key={label} className={"float-chip fc-" + (i + 1)}>
          <span className="fc-in">
            {TICKS[i] ? (
              <b className="fc-tick">{TICKS[i]}</b>
            ) : (
              <Icon name="folder" className="fc-ico" />
            )}{" "}
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
