import { Fragment } from "react";
import Icon from "./Icon";
import Rich from "./Rich";
import HeroShowcase from "./HeroShowcase";
import { hero, config } from "../data/site";
import { resolveDownload } from "../lib/platform";

export default function Hero({ platform }) {
  const known = platform && config.platforms[platform] ? platform : null;
  const dl = known ? resolveDownload(known) : null;

  return (
    <section className="hero" id="beranda">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="badge">{hero.badge}</span>

          <h1>
            {hero.title.map((line, i) => (
              <Fragment key={line}>
                {i > 0 && <br />}
                {line}
              </Fragment>
            ))}
          </h1>

          <p>
            <Rich text={hero.lead} />
          </p>

          <div className="hero-actions">
            <a
              className="btn btn-primary btn-lg"
              href={dl ? dl.href : "#download"}
              title={dl ? dl.title : undefined}
              data-platform={known || "windows"}
            >
              <Icon name="download" className="ic" />
              <span>{dl ? "Download untuk " + dl.label : "Download untuk Windows"}</span>
            </a>
            <a className="btn btn-secondary btn-lg" href="#download">
              {hero.secondary}
            </a>
          </div>

          <ul className="hero-meta">
            <li>
              <strong>{config.version}</strong> · <span>{config.updated}</span>
            </li>
            {hero.meta.map(m => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>

        {/* Showcase jendela aplikasi 3D: miring mengikuti mouse + kartu melayang */}
        <div className="hero-visual" aria-hidden="true">
          <HeroShowcase />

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
