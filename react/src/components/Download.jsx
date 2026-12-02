import Icon from "./Icon";
import Rich from "./Rich";
import SectionHead from "./SectionHead";
import { useContent } from "../hooks/useMode";
import { resolveDownload, formatDate } from "../lib/platform";

/*
  Section Download — tata letak identik di kedua mode.
  Yang berbeda hanya isi (content.download/config mode aktif) dan sumber
  berkas: release GitHub mode itu, lalu cadangan manifest, lalu #download.
*/
export default function Download({ platform, release }) {
  const content = useContent();
  const { download, config } = content;
  const releases = {};
  for (const p of download.platforms) releases[p.key] = resolveDownload(p.key, release, config);
  const live = Object.values(releases).some(r => r.source === "release");

  return (
    <section className="section" id="download">
      <div className="wrap">
        <SectionHead eyebrow={download.eyebrow} title={download.title} lead={download.lead} />

        <div className="download-grid">
          {download.platforms.map(p => {
            const dl = releases[p.key];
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

                <a
                  className={"btn btn-" + p.style + " btn-block"}
                  href={dl.href}
                  title={dl.title}
                  data-ready={dl.ready ? "1" : "0"}
                >
                  <Icon name="download" className="ic" /> {p.cta}
                </a>

                {dl.source === "release" && (
                  <p className="dl-source muted small center">
                    <Icon name="spark" className="ic-xs" />{" "}
                    {dl.tag} · {formatDate(dl.date) || "rilis terbaru"}
                    {dl.downloads > 0 ? ` · ${dl.downloads}× unduhan` : ""}
                  </p>
                )}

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
              {live ? (
                <>
                  Berkas diambil dari release GitHub <code>{config.github.repo}</code>. Teks catatan
                  versi diubah lewat <code>src/data/{content.id}.js</code> →{" "}
                  <code>config.changelog</code>.
                </>
              ) : (
                <>
                  Belum ada release terpasang — tautan memakai cadangan. Isi <code>config.github</code>{" "}
                  dan <code>config.platforms[*].url</code> di file data mode ini.
                </>
              )}
            </p>
          </div>
        </details>
      </div>
    </section>
  );
}
