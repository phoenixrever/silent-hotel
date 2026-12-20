import type { AppLocale } from "@/i18n/routing";
import { ReferencePhoto } from "@/components/reference-photo";
import type { PageFeature } from "./content-types";

type CuisineSectionProps = {
  locale: AppLocale;
  title: string;
  description: string;
  sectionTitle: string;
  features: PageFeature[];
};

export function CuisineSection({
  locale,
  title,
  description,
  sectionTitle,
  features,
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
        {features.slice(0, 2).map((meal, index) => (
          <article className="cuisine-row" key={meal.title}>
            <div className="cuisine-row-heading">
              <ReferencePhoto
                className="cuisine-row-photo"
                kind={index === 0 ? "cuisine" : "cuisineDetail"}
                sizes="(max-width: 640px) 100vw, 28vw"
              />
              <div>
                <p>{meal.meta}</p>
                <h3>{meal.title}</h3>
              </div>
            </div>
            <div className="cuisine-row-body">
              <p>{meal.text}</p>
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
              {index === 0 ? (
                <span className="cuisine-price">
                  {locale === "ja"
                    ? "夕食料金目安"
                    : locale === "zh"
                      ? "晚餐参考价格"
                      : "Dinner reference"}
                  <strong>
                    {locale === "ja"
                      ? "18,800円／人"
                      : locale === "zh"
                        ? "18,800日元／人"
                        : "JPY 18,800 / person"}
                  </strong>
                </span>
              ) : (
                <span className="cuisine-price">
                  {locale === "ja"
                    ? "朝食料金目安"
                    : locale === "zh"
                      ? "早餐参考价格"
                      : "Breakfast reference"}
                  <strong>
                    {locale === "ja"
                      ? "3,800円／人"
                      : locale === "zh"
                        ? "3,800日元／人"
                        : "JPY 3,800 / person"}
                  </strong>
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
