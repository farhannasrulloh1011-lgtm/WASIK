import Icon from "./Icon";
import SectionHead from "./SectionHead";
import { features, featuresHead } from "../data/site";

export default function Features() {
  return (
    <section className="section" id="layanan">
      <div className="container">
        <SectionHead align="left" {...featuresHead} />

        <div className="features-grid">
          {features.map(f => (
            <article className="feature-card reveal" key={f.title}>
              <div className="feature-icon">
                <Icon name={f.icon} />
              </div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
