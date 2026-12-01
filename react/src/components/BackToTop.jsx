export default function BackToTop({ show }) {
  return (
    <a className={"back-top" + (show ? " show" : "")} href="#beranda" aria-label="Kembali ke atas">
      ↑
    </a>
  );
}
