import laptopImg from "../assets/laptop3d.webp";
import printerImg from "../assets/printer3d.webp";

/*
  Adegan cetak 3D (siklus 9 detik, selaras lewat satu timeline):
  laptop ASIK mengirim berkas -> printer mencetak -> lembar jatuh
  ke tumpukan -> tumpukan "menerima" -> kartu ARSIP muncul. Berulang.
  Seluruhnya dekoratif (aria-hidden), semua posisi dalam % agar ikut
  menskalakan, dan perjalanan elemen memakai % ukuran elemen sendiri.
*/
export default function PrintScene() {
  return (
    <div className="print-scene" aria-hidden="true">
      <img className="ps-laptop" src={laptopImg} alt="" draggable="false" />
      <span className="ps-send ps-send-1" />
      <span className="ps-send ps-send-2" />
      <img className="ps-printer" src={printerImg} alt="" draggable="false" />

      <span className="ps-page">
        <i className="ps-page-head" />
        <i className="ps-line" />
        <i className="ps-line" />
      </span>

      <div className="ps-stack">
        <i className="card c1" />
        <i className="card c2" />
        <i className="card c3" />
        <i className="card c4" />
      </div>
      <span className="ps-tag">ARSIP ✓</span>

      <div className="ps-status">
        <span>ASIK mengirim berkas ke antrean cetak…</span>
        <span>Mencetak SPJ-013 · pemberkasan otomatis…</span>
        <span>Tersusun rapi &amp; siap diarsip ✓</span>
      </div>
    </div>
  );
}
