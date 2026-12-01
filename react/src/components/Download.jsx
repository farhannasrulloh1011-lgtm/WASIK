import Icon from "./Icon";
import Rich from "./Rich";
import SectionHead from "./SectionHead";
import { download, config } from "../data/site";
import { resolveDownload } from "../lib/platform";

export default function Download({ platform }) {
  return (
    <section className="section" id="download">
      <div className="container">
        <SectionHead eyebrow={download.eyebrow} title={download.title} lead={download.lead} />

        <div className="download-grid">
          {download.platforms.map(p => {
            const dl = resolveDownload(p.key);
            const mine = platform === p.key;
            return (
              <article key={p.key} className={"download-card reveal" + (mine ? " is-mine" : "")}>
                {mine && <span className="os-badge">{download.badge}</span>}

                <div className="platform-icon">
                  <Icon name={p.icon} />
                </div>
                <h3>{p.title}</h3>
                <p className="muted">
                  {p.format} · <span>{dl.size}</span>
                </p>

                <ul className="spec-list">
                  {p.specs.map(s => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>

                <a className={"btn btn-" + p.style + " btn-block"} href={dl.href} title={dl.title}>
                  <Icon name="download" className="ic" /> {p.cta}
                </a>

                <p className="muted small center">
                  <Rich text={p.note} />
                </p>
              </article>
            );
          })}
        </div>

        <div className="steps-grid">
          {download.steps.map(s => (
            <div className="step reveal" key={s.n}>
              <span>{s.n}</span>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </div>
          ))}
        </div>

        <details className="changelog reveal">
          <summary>{download.changelogSummary}</summary>
          <div>
            <ul>
              {config.changelog.map(line => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <p className="muted small">
              Teks ini diubah lewat <code>src/data/site.js</code> → <code>config.changelog</code>.
            </p>
          </div>
        </details>
      </div>
    </section>
  );
}
