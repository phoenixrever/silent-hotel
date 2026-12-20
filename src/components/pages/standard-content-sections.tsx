import type { AccessDetail, PageFeature } from "./content-types";

export function FeatureSection({
  sectionTitle,
  features,
}: {
  sectionTitle: string;
  features: PageFeature[];
}) {
  return (
    <section className="feature-section section-shell" aria-label={sectionTitle}>
      {features.map((feature) => (
        <article className="feature-row" key={feature.title}>
          <p className="feature-meta">{feature.meta}</p>
          <h2>{feature.title}</h2>
          <p>{feature.text}</p>
        </article>
      ))}
    </section>
  );
}

export function AccessSection({ details }: { details: AccessDetail[] }) {
  return (
    <section className="access-guide section-shell">
      {details.map((detail) => (
        <dl key={detail.label}>
          <dt>{detail.label}</dt>
          <dd>{detail.text}</dd>
        </dl>
      ))}
    </section>
  );
}

export function PageGuideSection({
  title,
  items,
}: {
  title: string;
  items: PageFeature[];
}) {
  return (
    <section className="page-guide section-shell" aria-label={`${title}のご案内`}>
      {items.map((item) => (
        <article className="guide-row" key={item.title}>
          <p className="guide-meta">{item.meta}</p>
          <h2>{item.title}</h2>
          <p>{item.text}</p>
        </article>
      ))}
    </section>
  );
}
