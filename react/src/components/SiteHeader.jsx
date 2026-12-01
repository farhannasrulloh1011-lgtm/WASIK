import { useState } from "react";
import BrandMark from "./BrandMark";
import { brand, nav } from "../data/site";

export default function SiteHeader({ scrolled, active }) {
  const [open, setOpen] = useState(false);

  return (
    <header className={"site-header" + (scrolled ? " scrolled" : "")} id="top">
      <div className="container nav-wrap">
        <a className="brand" href="#beranda" aria-label="ASIK Beranda">
          <BrandMark />
          <span className="brand-text">
            {brand.name}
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
            Download App
          </a>
        </nav>
      </div>
    </header>
  );
}
