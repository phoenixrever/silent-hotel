import { PhotoViewer, type PhotoImage } from "@/components/photo-viewer";
import {
  getReferencePhotoSource,
  type ReferencePhotoKind,
} from "@/components/reference-photo";
import { SiteIcon } from "@/components/site-icon";
import type { AppLocale } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import type { PageFeature } from "./content-types";

type CuisineSectionProps = {
  locale: AppLocale;
  title: string;
  description: string;
  sectionTitle: string;
  features: PageFeature[];
};

function CuisinePhoto({
  meal,
  index,
}: {
  meal: PageFeature;
  index: number;
}) {
  const photoT = useTranslations("photos");
  const cmsImages: PhotoImage[] = [
    ...(meal.imageUrl
      ? [{ src: meal.imageUrl, alt: meal.imageAlt || meal.title }]
      : []),
    ...(meal.gallery ?? []).flatMap((image) =>
      image.imageUrl
        ? [
            {
              src: image.imageUrl,
              alt: image.imageAlt || meal.title,
            },
          ]
        : [],
    ),
  ];
  const imageKinds: ReferencePhotoKind[] = meal.imageKinds?.length
    ? meal.imageKinds
    : [index === 0 ? "cuisine" : "cuisineDetail"];
  const images =
    cmsImages.length > 0
      ? cmsImages
      : imageKinds.map((kind) => ({
          src: getReferencePhotoSource(kind),
          alt: photoT(`${kind}Alt`),
        }));

  return (
    <figure className="reference-photo cuisine-row-photo">
      <PhotoViewer
        className="cuisine-image-gallery"
        images={images}
        mode="carousel"
        badge={cmsImages.length === 0 ? photoT("badge") : undefined}
        sizes="(max-width: 900px) 100vw, 48vw"
      />
    </figure>
  );
}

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
        <h2>{locale === "ja" ? "夕と朝、季節の一品" : description}</h2>
      </div>
      {features.length > 1 ? (
        <nav
          className="cuisine-index"
          aria-label={
            locale === "ja"
              ? "お料理一覧"
              : locale === "zh"
                ? "餐饮列表"
                : "Dining menu"
          }
        >
          {features.map((meal, index) => (
            <a key={meal.id ?? meal.title} href={`#cuisine-${index + 1}`}>
              {meal.meta ? <span>{meal.meta}</span> : null}
              <strong>{meal.title}</strong>
              {meal.price ? (
                <small>{meal.price}</small>
              ) : meal.specs?.[0]?.value ? (
                <small>{meal.specs[0].value}</small>
              ) : null}
              <SiteIcon name="chevron-right" className="cuisine-index__icon" />
            </a>
          ))}
        </nav>
      ) : null}
      <div className="cuisine-list">
        {features.map((meal, index) => {
          const isEditorial = !meal.specs?.length && !meal.price;
          return (
            <article
              className={`cuisine-row${isEditorial ? " cuisine-row--editorial" : ""}`}
              id={`cuisine-${index + 1}`}
              key={meal.id ?? meal.title}
            >
              <div className="cuisine-row-media">
                <CuisinePhoto meal={meal} index={index} />
              </div>
              <div className="cuisine-row-body">
                {meal.meta ? (
                  <p className="cuisine-row-meta">{meal.meta}</p>
                ) : null}
                <h3>{meal.title}</h3>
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
          );
        })}
      </div>
    </section>
  );
}
