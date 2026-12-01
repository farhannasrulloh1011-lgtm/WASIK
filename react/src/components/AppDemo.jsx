import { useState } from "react";
import Icon from "./Icon";

/*
  Demo antarmuka ASIK di dalam layar laptop — INTERAKTIF.
  Menu samping mengganti daftar, baris bisa dipilih, panel detail merespons.
  Semua datanya lokal (hiasan), tapi perilakunya nyata: klik, hover, keyboard.
*/
const MENUS = [
  {
    id: "berkas",
    label: "Berkas SPJ",
    icon: "file",
    title: "Daftar Berkas SPJ",
    count: "128 dokumen · tersusun & siap cetak",
    rows: [
      { id: "SPJ-001", tag: "Arsip", ok: true },
      { id: "SPJ-002", tag: "Selesai", ok: true },
      { id: "BKU-014", tag: "Proses", ok: false },
      { id: "LPJ-006", tag: "Arsip", ok: true }
    ]
  },
  {
    id: "bku",
    label: "Buku Kas Umum",
    icon: "book",
    title: "Buku Kas Umum",
    count: "54 transaksi · saldo terkunci otomatis",
    rows: [
      { id: "BKU-014", tag: "Proses", ok: false },
      { id: "BKU-015", tag: "Selesai", ok: true },
      { id: "BKU-016", tag: "Selesai", ok: true },
      { id: "BKU-017", tag: "Arsip", ok: true }
    ]
  },
  {
    id: "lpj",
    label: "Laporan LPJ",
    icon: "folder",
    title: "Laporan LPJ",
    count: "12 laporan · 3 menunggu tanda tangan",
    rows: [
      { id: "LPJ-006", tag: "Arsip", ok: true },
      { id: "LPJ-007", tag: "Proses", ok: false },
      { id: "LPJ-008", tag: "Draft", ok: false },
      { id: "LPJ-009", tag: "Arsip", ok: true }
    ]
  }
];

export default function AppDemo() {
  const [menuId, setMenuId] = useState("berkas");
  const [picked, setPicked] = useState(null);

  const menu = MENUS.find(m => m.id === menuId);
  const row = menu.rows.find(r => r.id === picked);

  const pilihMenu = id => {
    setMenuId(id);
    setPicked(null);
  };

  return (
    <div className="app-demo" role="group" aria-label="Demo antarmuka aplikasi ASIK — boleh diklik">
      <div className="app-bar">
        <i />
        <i />
        <i />
        <b>ASIK — Administrasi Bukti Fisik</b>
        <span className="app-live">demo</span>
      </div>

      <div className="app-body">
        <aside className="app-side" aria-label="Menu demo">
          {MENUS.map(m => (
            <button
              key={m.id}
              type="button"
              className={"side-btn" + (m.id === menuId ? " active" : "")}
              title={m.label}
              aria-pressed={m.id === menuId}
              onClick={() => pilihMenu(m.id)}
            >
              <Icon name={m.icon} />
            </button>
          ))}
        </aside>

        {/* key={menu.id} → remount saat ganti menu, animasi fade diputar ulang */}
        <div className="app-main" key={menu.id}>
          <div className="main-title">
            <strong>{menu.title}</strong>
            <small>{menu.count}</small>
          </div>

          <div className="app-rows">
            {menu.rows.map(r => (
              <button
                key={r.id}
                type="button"
                className={"file-row" + (picked === r.id ? " picked" : "")}
                aria-pressed={picked === r.id}
                onClick={() => setPicked(p => (p === r.id ? null : r.id))}
              >
                <em>{r.id}</em>
                <span />
                <i className={"tag" + (r.ok ? " ok" : "")}>{r.tag}</i>
              </button>
            ))}
          </div>

          <div className={"app-detail" + (row ? " show" : "")} aria-live="polite">
            {row ? (
              <>
                <strong>{row.id}</strong> · {row.tag} — siap diarsip &amp; dicetak ✓
              </>
            ) : (
              "Pilih salah satu berkas untuk melihat detail…"
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
