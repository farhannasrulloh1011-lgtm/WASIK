import { Fragment } from "react";
import Icon from "./Icon";
import Rich from "./Rich";
import HeroShowcase from "./HeroShowcase";
import ExcelShowcase from "./ExcelShowcase";
import { useContent } from "../hooks/useMode";
import { resolveDownload, formatDate } from "../lib/platform";

/*
  Hero — struktur identik untuk kedua mode (ASIK & ARB).
  Yang ikut mode HANYA: teks (content.hero), tombol download (config mode itu),
  dan GAMBAR: mode ASIK memakai jendela aplikasi (HeroShowcase),
  mode ARB memakai logo MS Excel 3D + tumpukan dokumen (ExcelShowcase).
*/
export default function Hero({ platform, release }) {
  const content = useContent();
  const { hero, config } = content;

  const known = platform && config.platforms[platform] ? platform : null;
  /* tidak ketahuan OS → default windows (konsisten dgn data-platform & label fallback) */
  const key = known || "windows";
  const dl = resolveDownload(key, release, config);
  const released = dl.source === "release";

  return (
    <section className="hero" id="beranda">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="badge">{hero.badge}</span>

          <h1>
            {/* nama merek = baris pertama sendiri, kalimatnya turun ke bawah */}
            <span className="hero-brand">{content.brand.name}</span>
            {Array.isArray(hero.title) ? hero.title.join(" ") : hero.title}
          </h1>

          <p>
            <Rich text={hero.lead} />
          </p>

          <div className="hero-actions">
            <a
              className="btn btn-primary btn-lg"
              href={dl.href}
              title={dl.title}
              data-platform={key}
            >
              <Icon name="download" className="ic" />
              <span>
                {dl.ready ? "Download untuk " + dl.label : hero.ctaFallback}
              </span>
            </a>
            <a className="btn btn-secondary btn-lg" href="#download">
              {hero.secondary}
            </a>
          </div>

          <ul className="hero-meta">
            <li>
              <strong>{released ? dl.tag : config.version}</strong> ·{" "}
              <span>{released ? formatDate(dl.date) || config.updated : config.updated}</span>
            </li>
            {hero.meta.map(m => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>

        {/* Visual 3D: ikut mode aktif */}
        <div className="hero-visual" aria-hidden="true">
          {content.showcase === "excel" ? (
            <ExcelShowcase text={hero.showcase} />
          ) : (
            <HeroShowcase text={hero.showcase} />
          )}

          <div className="hero-caption">
            {hero.caption.map((c, i) => (
              <Fragment key={c}>
                {i > 0 && <i />}
                <span>✓ {c}</span>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
