import { useRef } from "react";
import Icon from "./Icon";

/*
  Showcase hero: jendela aplikasi ASIK yang miring 3D mengikuti gerakan
  mouse (parallax), dikelilingi kartu kaca melayang. Murni CSS/SVG — tanpa
  gambar. Dekoratif (aria-hidden), tapi tetap terbaca sebagai "preview".
  Gerakan mouse hanya aktif bila ada pendingin presisi (bukan sentuh) dan
  prefers-reduced-motion tidak aktif; kalau tidak, tampil statis miring.
*/
const ROWS = [
  { id: "SPJ-001", tag: "Arsip", tone: "ok", bar: null },
  { id: "SPJ-002", tag: "Selesai", tone: "ok", bar: null },
  { id: "BKU-014", tag: "Proses", tone: "warn", bar: true },
  { id: "LPJ-006", tag: "Arsip", tone: "ok", bar: null }
];

const MENUS = ["file", "book", "folder", "printer"];

export default function HeroShowcase() {
  const ref = useRef(null);

  const onMove = e => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const r = el.getBoundingClientRect();
    if (!r.width) return;
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", (x * 13).toFixed(2) + "deg");
    el.style.setProperty("--rx", (-y * 9).toFixed(2) + "deg");
    el.style.setProperty("--mx", x.toFixed(3));
    el.style.setProperty("--my", y.toFixed(3));
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--mx", "0");
    el.style.setProperty("--my", "0");
  };

  return (
    <div
      className="showcase"
      ref={ref}
      aria-hidden="true"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="showcase-glow" />

      <div className="app-window">
        <div className="sw-bar">
          <i className="sw-dot d1" />
          <i className="sw-dot d2" />
          <i className="sw-dot d3" />
          <b>ASIK — Administrasi Bukti Fisik</b>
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
              <strong>Daftar Berkas SPJ</strong>
              <small>128 dokumen · siap cetak</small>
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
                <span>Pemberkasan minggu ini</span>
              </div>
              <div className="sw-chips">
                <span className="sw-chip ok">✓ Tersimpan</span>
                <span className="sw-chip">Offline</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="float-chip fc-1">
        <span className="fc-in">
          <b className="fc-tick">✓</b> SPJ-013 terbit
        </span>
      </div>
      <div className="float-chip fc-2">
        <span className="fc-in">
          <b className="fc-tick">✓</b> Saldo BKU seimbang
        </span>
      </div>
      <div className="float-chip fc-3">
        <span className="fc-in">
          <Icon name="folder" className="fc-ico" /> 128 dokumen siap arsip
        </span>
      </div>
    </div>
  );
}
