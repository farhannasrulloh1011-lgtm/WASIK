import BrandMark from "./BrandMark";
import { useContent } from "../hooks/useMode";
import { resolveDownload } from "../lib/platform";

export default function SiteFooter() {
  const { brand, nav, download, footer, config } = useContent();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <a className="brand" href="#beranda">
            <BrandMark />
            <span className="brand-text">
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
            const dl = resolveDownload(p.key, null, config);
            return (
              <a key={p.key} href={dl.href} title={dl.title}>
                {p.title} ({p.ext})
              </a>
            );
          })}
          <a href="#kontak">{footer.help}</a>
        </div>
      </div>

      <div className="wrap footer-bottom">
        <span>
          © {year} {brand.name} — {brand.tagline}. {footer.rights}
        </span>
        <span>{footer.madeFor}</span>
      </div>
    </footer>
  );
}
