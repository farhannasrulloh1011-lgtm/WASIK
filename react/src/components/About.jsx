import Rich from "./Rich";
import { useContent } from "../hooks/useMode";

export default function About() {
  const { about } = useContent();

  return (
    <section className="section section-alt" id="tentang">
      <div className="wrap about-grid">
        <div className="reveal">
          <span className="eyebrow">{about.eyebrow}</span>
          <h2>{about.title}</h2>
          {about.paragraphs.map(p => (
            <p key={p}>
              <Rich text={p} />
            </p>
          ))}
          <ul className="check-list">
            {about.highlights.map(h => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>

        <aside className="about-card reveal">
          <h3>{about.cardTitle}</h3>
          <ul>
            {about.audience.map(a => (
              <li key={a.role}>
                <strong>{a.role}</strong>
                <br />
                <span>{a.note}</span>
              </li>
            ))}
          </ul>
          <a className="btn btn-primary btn-block" href="#download">
            {about.cardCta}
          </a>
          <p className="muted center">{about.cardNote}</p>
        </aside>
      </div>
    </section>
  );
}
