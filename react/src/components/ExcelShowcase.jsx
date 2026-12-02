import useParallax from "../hooks/useParallax";

/*
  SHOWCASE HERO — MODE ARB
  ============================================================
  Padanan HeroShowcase.jsx (mode ASIK): panggung 3D yang miring mengikuti
  mouse dengan kartu kaca melayang. Yang berbeda isinya:

    • depan   : logo MS Excel 3D — balok hijau bersisi tebal, baris Rumus
                (fx), kisi sel, tab lembar, laci bertanda "X"
    • belakang: TUMPUKAN DOKUMEN — empat lembar kertas bertingkat di sumbu Z
    • hover   : balok naik ke arah pengunjung + sisi memendek (terasa
                "berputar ke depan"), dokumen mengembang seperti dikibaskan,
                kilau melewati face, panel grafik realisasi tumbuh,
                baris sel berdenyut

  Gaya: src/styles/modes.css (blok `.excel` / `.ex-*`).
  Dekoratif: aria-hidden, tanpa tab-focus; diam bila prefers-reduced-motion.
*/

/* Empat baris isi kisi — " " = sel kosong, n = batang tipis, s = sel TOTAL */
const ROWS = [
  { cells: [{ v: 52 }, { v: 128 }, { n: 0.72 }, { s: 0.55 }] },
  { cells: [{ n: 0.4 }, { v: 60 }, { }, { s: 0.8 }] },
  { cells: [{ v: 88 }, { }, { n: 0.88 }, { s: 0.38 }] },
  { cells: [{ }, { n: 0.5 }, { v: 34 }, { s: 0.68 }] }
];

/* txn → angka rupiah ringkas (jt / milyar) seperti sel spreadsheet asli */
const rupiah = n => (n >= 1000 ? `${(n / 1000).toFixed(1)} milyar` : `${n} jt`);

const COLS = ["A", "B", "C", "D"];
const TABS = ["Rapor", "Analisa", "Validasi"];
const DOCS = [
  { n: 1, stamp: "RKAS" },
  { n: 2, stamp: "BKU" },
  { n: 3, stamp: "LPJ" },
  { n: 4, stamp: "PPS" }
];
export default function ExcelShowcase({ text }) {
  const t = text || {};
  const label = t.label || "ARB.xlsx";
  const formula = t.formula || '=SUMIF(Kode;"5.1";Realisasi)';
  const value = t.value || "Rp 166,5 jt";
  const tabs = t.tabs || ["Rapor", "Analisa", "Validasi"];
  const chips = t.chips || [];
  const peek = t.peek || { title: "Realisasi per triwulan", bars: [42, 58, 71, 88], note: "78% terserap · sisa Rp 0" };
  const { ref, tracking, onMouseMove, onMouseLeave } = useParallax({ tiltX: 8, tiltY: 14 });

  /* tanpa pointer presisi (layar sentuh) atau saat gerak dikurangi:
     pose "hover" ditampilkan permanen supaya panel intip tidak tersembunyi */
  const cls = "excel" + (tracking ? "" : " is-hot");

  return (
    <div
      className={cls}
      ref={ref}
      aria-hidden="true"
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <div className="ex-glow" />
      <div className="ex-shadow" />

      <div className="ex-tilt">
        {/* ---------- tumpukan dokumen di belakang logo ---------- */}
        <div className="ex-stack">
          {DOCS.map(d => (
            <div key={d.n} className={"ex-doc d" + d.n}>
              <em />
              <i className="ex-doc-line" />
              <i className="ex-doc-line" />
              <span className={"ex-stamp" + (d.n === 2 ? " warn" : "")}>{d.stamp}</span>
            </div>
          ))}
        </div>

        {/* ---------- balok logo Excel ---------- */}
        <div className="ex-logo">
          <span className="ex-back" />
          <span className="ex-side ex-side-l" />
          <span className="ex-side ex-side-r" />
          <span className="ex-side ex-side-b" />

          <div className="ex-face">
            <div className="ex-bar">
              <i />
              <i />
              <i />
              <b>{label}</b>
            </div>

            <div className="ex-formula">
              <span>fx</span>
              <em>{formula}</em>
              <b>{value}</b>
            </div>

            <div className="ex-grid">
              <div className="ex-corner">
                <i />
              </div>
              {COLS.map(c => (
                <div key={c} className="ex-colhead">
                  <span>{c}</span>
                </div>
              ))}

              {ROWS.map((row, r) => (
                <div key={r} className="ex-rowcells" style={{ "--r": r }}>
                  <div className="ex-rowhead">
                    <span>{r + 1}</span>
                  </div>
                  {row.cells.map((cell, c) => {
                    if (cell.s !== undefined)
                      return (
                        <div key={c} className="ex-cell sum" style={{ "--w": cell.s }}>
                          <i />
                        </div>
                      );
                    if (cell.n !== undefined)
                      return (
                        <div key={c} className="ex-cell note" style={{ "--w": cell.n }}>
                          <i />
                        </div>
                      );
                    if (cell.v !== undefined)
                      return (
                        <div key={c} className="ex-cell">
                          <b>{rupiah(cell.v)}</b>
                        </div>
                      );
                    return <div key={c} className="ex-cell" />;
                  })}
                </div>
              ))}
            </div>

            <div className="ex-tabs">
              <button type="button" tabIndex={-1} className="ex-add" aria-hidden="true">
                +
              </button>
              {tabs.map((tab, i) => (
                <button
                  key={tab}
                  type="button"
                  tabIndex={-1}
                  aria-selected={i === 0 ? "true" : "false"}
                >
                  {tab}
                </button>
              ))}
            </div>

            <span className="ex-sweep" />
          </div>

          {/* laci hijau dengan tanda X */}
          <div className="ex-drawer">
            <svg viewBox="0 0 44 44" focusable="false" aria-hidden="true">
              <rect className="ex-ribbon" x="1.5" y="1.5" width="41" height="41" rx="14" />
              <g className="ex-x">
                <path d="M7 6.5h9.4L37 37.5h-9.4z" />
                <path d="M37 6.5h-9.4L7 37.5h9.4z" />
              </g>
            </svg>
            <i className="ex-ticker" />
          </div>

          <span className="ex-wordmark">MS EXCEL</span>
        </div>

        {/* ---------- panel intip: tumbuh saat hover ---------- */}
        <div className="ex-peek">
          <strong>{peek.title}</strong>
          <div className="ex-bars">
            {peek.bars.map((h, i) => (
              <i key={i} style={{ "--h": h + "%", "--d": i * 120 + "ms" }} />
            ))}
          </div>
          <span>{peek.note}</span>
        </div>
      </div>

      {/* ---------- kartu kaca melayang (kelas warisan mode ASIK) ---------- */}
      {chips.map((chip, i) => (
        <div key={chip} className={"float-chip fc-" + (i + 1)}>
          <span className="fc-in">
            <b className={"fc-tick" + (chip.tone === "note" ? " soft" : "")}>
              {chip.mark || ["✓", "Σ", "↧"][i] || "✓"}
            </b>{" "}
            {chip.label}
          </span>
        </div>
      ))}
    </div>
  );
}
