import { asik } from "../data/asik";

/* komponen lama (tidak dipakai di halaman saat ini) — ikut sumber data mode ASIK */
const { hero, brand } = asik;

/** Mockup laptop + daftar berkas (murni dekoratif, aria-hidden di Hero). */
export default function LaptopMock() {
  const s = hero.screen;
  return (
    <div className="laptop">
      <div className="laptop-lid">
        <div className="laptop-screen">
          <div className="app-bar">
            <i />
            <i />
            <i />
            <b>{brand.name} — {brand.tagline}</b>
          </div>
          <div className="app-body">
            <aside className="app-side">
              <div className="side-logo">A</div>
              <div className="side-item active" />
              <div className="side-item" />
              <div className="side-item" />
              <div className="side-item" />
            </aside>
            <div className="app-main">
              <div className="main-title">
                <strong>{s.title}</strong>
                <small>{s.subtitle}</small>
              </div>
              {s.rows.map(row => (
                <div className="file-row" key={row.id}>
                  <em>{row.id}</em>
                  <span />
                  <i className={"tag" + (row.ok ? " ok" : "")}>{row.tag}</i>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="laptop-base">
        <span className="base-groove" />
      </div>
    </div>
  );
}
