import { useState } from "react";
import BrandMark from "./BrandMark";
import ModeToggle from "./ModeToggle";
import { useContent } from "../hooks/useMode";

export default function SiteHeader({ scrolled, active }) {
  const content = useContent();
  const [open, setOpen] = useState(false);
  const { brand, nav } = content;

  return (
    <header className={"site-header" + (scrolled ? " scrolled" : "")} id="top">
      <div className="wrap nav-wrap">
        <a className="brand" href="#beranda" aria-label={brand.name + " — Beranda"}>
          <BrandMark />
          {/* nama merek sudah ada di logo; teks hanya tagline */}
          <span className="brand-text">
            <small>{brand.tagline}</small>
          </span>
        </a>

        <button
          className="nav-toggle"
          aria-label="Buka menu"
          aria-expanded={open}
          aria-controls="navLinks"
          onClick={() => setOpen(o => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          className={"nav-links" + (open ? " open" : "")}
          id="navLinks"
          aria-label="Navigasi utama"
          onClick={() => setOpen(false)}
        >
          {nav.map(item => (
            <a
              key={item.href}
              href={item.href}
              className={active === item.href.slice(1) ? "active" : undefined}
            >
              {item.label}
            </a>
          ))}

          <a className="btn btn-primary nav-cta" href="#download">
            Download {brand.name}
          </a>
        </nav>

        {/* Sakelar mode ASIK ⇄ ARB — selalu terlihat, juga di layar sempit */}
        <ModeToggle current={brand.name} />

      </div>

      {/* bilah kemajuan scroll — diisi lewat CSS var --sp (useScrollState) */}
      <span className="scroll-progress" aria-hidden="true" />
    </header>
  );
}
