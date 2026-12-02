import Icon from "./Icon";
import SectionHead from "./SectionHead";
import { useContent } from "../hooks/useMode";

export default function Features() {
  const { features, featuresHead } = useContent();

  return (
    <section className="section" id="layanan">
      <div className="wrap">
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
