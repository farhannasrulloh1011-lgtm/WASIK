import BrandMark from "./BrandMark";
import { brand, nav, download, footer } from "../data/site";
import { resolveDownload } from "../lib/platform";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <a className="brand" href="#beranda">
            <BrandMark />
            <span className="brand-text">
              {brand.name}
              <small>{brand.tagline}</small>
            </span>
          </a>
          <p>{brand.footerNote}</p>
        </div>

        <nav aria-label="Tautan footer">
          <strong>{footer.linksTitle}</strong>
          {nav.map(n => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>

        <div>
          <strong>{footer.downloadTitle}</strong>
          {download.platforms.map(p => {
            const dl = resolveDownload(p.key);
            return (
              <a key={p.key} href={dl.href} title={dl.title}>
                {p.title} ({p.ext})
              </a>
            );
          })}
          <a href="#kontak">{footer.help}</a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {year} {brand.name} — {brand.tagline}. {footer.rights}
        </span>
        <span>{footer.madeFor}</span>
      </div>
    </footer>
  );
}
