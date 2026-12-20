import { CmsImage } from "@/components/cms-image";
import { ReferencePhoto } from "@/components/reference-photo";
import type { AppLocale } from "@/i18n/routing";
import type { PageFeature } from "./content-types";

type CuisineSectionProps = {
  locale: AppLocale;
  title: string;
  description: string;
  sectionTitle: string;
  features: PageFeature[];
  showAllItems?: boolean;
};

function CuisinePhoto({
  meal,
  index,
}: {
  meal: PageFeature;
  index: number;
}) {
  const sizes = "(max-width: 640px) 100vw, 28vw";

  if (!meal.imageUrl) {
    return (
      <ReferencePhoto
        className="cuisine-row-photo"
        kind={index === 0 ? "cuisine" : "cuisineDetail"}
        sizes={sizes}
      />
    );
  }

  return (
    <figure className="reference-photo cuisine-row-photo">
      <div className="reference-photo__frame">
        <CmsImage
          src={meal.imageUrl}
          alt={meal.imageAlt || meal.title}
          sizes={sizes}
          className="reference-photo__image"
        />
      </div>
    </figure>
  );
}

export function CuisineSection({
  locale,
  title,
  description,
  sectionTitle,
  features,
  showAllItems = false,
}: CuisineSectionProps) {
  return (
    <section
      className="cuisine-catalog section-shell"
      aria-label={sectionTitle}
    >
      <div className="cuisine-catalog-heading">
        <p className="section-kicker">
          {locale === "ja" ? "お料理のご案内" : title}
        </p>
        <h2>{locale === "ja" ? "夕と朝、ふたつの流れ" : description}</h2>
      </div>
      <div className="cuisine-list">
        {(showAllItems ? features : features.slice(0, 2)).map((meal, index) => (
          <article className="cuisine-row" key={meal.id ?? meal.title}>
            <div className="cuisine-row-heading">
              <CuisinePhoto meal={meal} index={index} />
              <div>
                {meal.meta ? <p>{meal.meta}</p> : null}
                <h3>{meal.title}</h3>
              </div>
            </div>
            <div className="cuisine-row-body">
              <p>{meal.text}</p>
              {meal.details ? <p>{meal.details}</p> : null}
              {meal.specs?.length ? (
                <dl className="cuisine-facts">
                  {meal.specs.map((spec) => (
                    <div key={spec.label}>
                      <dt>{spec.label}</dt>
                      <dd>{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              {meal.price ? (
                <span className="cuisine-price">
                  {meal.priceLabel ? <span>{meal.priceLabel}</span> : null}
                  <strong>{meal.price}</strong>
                </span>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
