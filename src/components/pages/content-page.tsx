import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContentEntries } from "@/components/content-entries";
import { SiteIcon } from "@/components/site-icon";
import {
  ReferencePhoto,
  ReferencePhotoGallery,
} from "@/components/reference-photo";
import { ReservationAction } from "@/components/reservation-action";
import type { AppLocale } from "@/i18n/routing";
import { localizedMetadata, openGraphLocale } from "@/lib/metadata";
import { getReservationUrl } from "@/lib/reservation";
import { getContentEntries, getSiteSettings } from "@/lib/sanity";
import {
  isContentPageSlug,
  sitePages,
  type ContentPageSlug,
} from "@/lib/site-pages";
import { CuisineSection } from "./cuisine-section";
import type { AccessDetail, PageFeature } from "./content-types";
import { OnsenSection } from "./onsen-section";
import { RoomServiceSection, RoomsSection } from "./rooms-sections";
import {
  AccessSection,
  FeatureSection,
  PageGuideSection,
} from "./standard-content-sections";

type ContentPageProps = {
  locale: AppLocale;
  slug: ContentPageSlug;
};

export async function getContentPageMetadata(
  locale: AppLocale,
  slug: string,
): Promise<Metadata> {
  if (!isContentPageSlug(slug)) return {};

  const t = await getTranslations({ locale, namespace: `pages.${slug}` });
  return {
    title: t("title"),
    description: t("description"),
    openGraph: {
      title: t("title"),
      description: t("description"),
      locale: openGraphLocale(locale),
      type: "website",
    },
    ...localizedMetadata(locale, `/${slug}`),
  };
}

export async function ContentPage({ locale, slug }: ContentPageProps) {
  setRequestLocale(locale);
  const page = sitePages[slug];
  const shouldFetchEntries = page.showEntries || page.layout === "rooms";
  const [t, sectionT, entries, settings, homeT, contentT, reservationT] =
    await Promise.all([
      getTranslations(`pages.${slug}`),
      getTranslations(`home.sections.${slug}`),
      shouldFetchEntries ? getContentEntries(slug, locale) : Promise.resolve([]),
      getSiteSettings(locale),
      getTranslations("home.hero"),
      getTranslations("content"),
      getTranslations("home.reservation"),
    ]);
  const reservationUrl = getReservationUrl(locale, settings?.reservationUrl);
  const translatedFeatures =
    page.layout === "features"
      ? (t.raw("features") as PageFeature[])
      : page.layout === "rooms" || page.layout === "cuisine"
        ? (t.raw("features") as PageFeature[] | undefined) ?? []
        : [];
  const contentFeatures = entries.map((entry) => ({
    id: entry._id,
    title: entry.title,
    text: entry.description,
    meta: entry.meta ?? "",
    details: entry.details,
    priceLabel: entry.priceLabel,
    price: entry.price,
    specs: entry.specs,
    imageUrl: entry.imageUrl,
    imageAlt: entry.imageAlt,
    gallery: entry.gallery,
  }));
  const features =
    (page.layout === "rooms" || page.layout === "cuisine") &&
    contentFeatures.length > 0
      ? contentFeatures
      : translatedFeatures;
  const hasDraftCopy =
    slug === "rooms" || slug === "cuisine" || slug === "facilities";
  const hasGuide =
    page.layout === "rooms" ||
    page.layout === "access";
  const guide =
    locale === "ja" && hasGuide
      ? (t.raw("guide") as PageFeature[] | undefined) ?? []
      : [];
  const onsenFeatures =
    page.layout === "onsen"
      ? (t.raw(
          locale === "ja" ? "guide" : "features",
        ) as PageFeature[] | undefined) ?? []
      : [];

  return (
    <main id="main" className="content-page">
      <header className="page-hero section-shell">
        <div>
          <p className="section-kicker">{homeT("eyebrow")}</p>
          <h1>{t("title")}</h1>
          <p className="page-intro">{t("description")}</p>
          {hasDraftCopy ? (
            <p className="content-draft-note">{contentT("draftNotice")}</p>
          ) : null}
        </div>
        <ReferencePhoto className="page-art" kind={page.photo} />
      </header>
      {page.layout === "onsen" ? (
        <OnsenSection
          locale={locale}
          title={t("title")}
          description={t("description")}
          features={onsenFeatures}
        />
      ) : null}
      {page.layout === "rooms" ? (
        <RoomsSection
          locale={locale}
          title={t("title")}
          description={t("description")}
          sectionTitle={sectionT("title")}
          features={features}
        />
      ) : null}
      {page.layout === "cuisine" ? (
        <CuisineSection
          locale={locale}
          title={t("title")}
          description={t("description")}
          sectionTitle={sectionT("title")}
          features={features}
        />
      ) : null}
      {page.layout === "features" ? (
        <FeatureSection
          sectionTitle={sectionT("title")}
          features={t.raw("features") as PageFeature[]}
        />
      ) : null}
      {page.layout === "access" ? (
        <AccessSection details={t.raw("details") as AccessDetail[]} />
      ) : null}
      {(page.layout === "rooms" || page.layout === "cuisine") &&
      reservationUrl ? (
        <section className="reservation-band room-reservation section-shell">
          <div>
            <p className="section-kicker">
              {locale === "ja" ? "宿泊プラン・ご予約" : reservationT("title")}
            </p>
            <h2>
              {locale === "ja"
                ? page.layout === "rooms"
                  ? "お部屋と宿泊プランを確認する"
                  : "お料理付きの宿泊プランを確認する"
                : reservationT("title")}
            </h2>
            <p>{reservationT("description")}</p>
          </div>
          <ReservationAction href={reservationUrl} />
        </section>
      ) : null}
      {locale === "ja" && page.layout === "rooms" ? (
        <RoomServiceSection items={guide} />
      ) : null}
      {page.gallery.length > 0 ? (
        <section className="photo-gallery-section section-shell">
          <ReferencePhotoGallery kinds={page.gallery} />
        </section>
      ) : null}
      {locale === "ja" &&
      page.layout === "access" ? (
        <PageGuideSection title={t("title")} items={guide} />
      ) : null}
      {page.layout === "access" && (settings?.address || settings?.phone) ? (
        <section className="access-details section-shell">
          <dl>
            {settings.address ? (
              <div>
                <dt>
                  <span className="site-icon-badge">
                    <SiteIcon name="location" />
                  </span>
                  {contentT("location")}
                </dt>
                <dd>{settings.address}</dd>
              </div>
            ) : null}
            {settings.phone ? (
              <div>
                <dt>
                  <span className="site-icon-badge">
                    <SiteIcon name="phone" />
                  </span>
                  {contentT("telephone")}
                </dt>
                <dd>{settings.phone}</dd>
              </div>
            ) : null}
          </dl>
        </section>
      ) : null}
      {page.showEntries && page.layout !== "cuisine" && entries.length > 0 ? (
        <section className="entry-section section-shell">
          <div className="section-heading">
            <p className="section-kicker">{sectionT("title")}</p>
            <h2>{sectionT("description")}</h2>
          </div>
          <ContentEntries entries={entries} />
        </section>
      ) : null}
    </main>
  );
}
