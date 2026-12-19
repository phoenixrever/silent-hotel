import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContentEntries } from "@/components/content-entries";
import {
  ReferencePhoto,
  ReferencePhotoGallery,
  type ReferencePhotoKind,
} from "@/components/reference-photo";
import type { AppLocale } from "@/i18n/routing";
import { localizedMetadata, openGraphLocale } from "@/lib/metadata";
import { getContentEntries, getSiteSettings } from "@/lib/sanity";

const pageSlugs = [
  "onsen",
  "rooms",
  "cuisine",
  "facilities",
  "access",
] as const;

type PageSlug = (typeof pageSlugs)[number];
type ContentPageProps = {
  locale: AppLocale;
  slug: string;
};

type PageFeature = {
  title: string;
  text: string;
  meta: string;
};

type AccessDetail = {
  label: string;
  text: string;
};

const pagePhotos: Record<PageSlug, ReferencePhotoKind> = {
  onsen: "onsen",
  rooms: "room",
  cuisine: "cuisine",
  facilities: "garden",
  access: "access",
};

const pageGalleries: Record<PageSlug, readonly ReferencePhotoKind[]> = {
  onsen: ["onsenDetail"],
  rooms: [],
  cuisine: ["cuisineDetail"],
  facilities: ["facility"],
  access: [],
};

function isPageSlug(slug: string): slug is PageSlug {
  return pageSlugs.includes(slug as PageSlug);
}

export async function getContentPageMetadata(
  locale: AppLocale,
  slug: string,
): Promise<Metadata> {
  if (!isPageSlug(slug)) return {};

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
  if (!isPageSlug(slug)) return null;

  setRequestLocale(locale);
  const [t, sectionT, entries, settings, homeT, contentT] =
    await Promise.all([
      getTranslations(`pages.${slug}`),
      getTranslations(`home.sections.${slug}`),
      getContentEntries(slug, locale),
      getSiteSettings(locale),
      getTranslations("home.hero"),
      getTranslations("content"),
    ]);
  const photo = pagePhotos[slug];

  return (
    <main id="main" className="content-page">
      <header className="page-hero section-shell">
        <div>
          <p className="section-kicker">{homeT("eyebrow")}</p>
          <h1>{t("title")}</h1>
          <p className="page-intro">{t("description")}</p>
        </div>
        <ReferencePhoto className="page-art" kind={photo} />
      </header>
      {slug === "onsen" ? (
        <section className="bath-guide section-shell" aria-label={`${t("title")}のご案内`}>
            <div className="bath-guide-heading">
              <p className="section-kicker">{locale === "ja" ? "湯のご案内" : t("title")}</p>
              <h2>{locale === "ja" ? "朝と夕、湯の表情を分けて" : t("description")}</h2>
              <p>{locale === "ja" ? "大きな湯舟を競う場所ではなく、森の内湯と谷の露天風呂で、それぞれ違う静けさを味わっていただくための湯です。" : t("description")}</p>
            </div>
            <div className="bath-list">
              {((t.raw(locale === "ja" ? "guide" : "features") as PageFeature[] | undefined) ?? []).map((item, index) => (
                <article className="bath-row" key={item.title}>
                  <div className="bath-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <p className="bath-meta">{item.meta}</p>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
        </section>
      ) : slug === "rooms" ? (
        <section className="room-catalog section-shell" aria-label={sectionT("title")}>
          <div className="room-catalog-heading">
            <p className="section-kicker">{locale === "ja" ? "客室の選び方" : t("title")}</p>
            <h2>{locale === "ja" ? "窓辺、灯り、湯の静けさから選ぶ" : t("description")}</h2>
          </div>
          <div className="room-list">
            {((t.raw("features") as PageFeature[] | undefined) ?? []).map((room, index) => (
              <article className="room-row" key={room.title}>
                <ReferencePhoto
                  className="room-row-photo"
                  kind={index === 1 ? "roomOpenAir" : "room"}
                  sizes="(max-width: 640px) 100vw, 44vw"
                />
                <div className="room-row-copy">
                  <p className="room-meta">{room.meta}</p>
                  <h3>{room.title}</h3>
                  <p>{room.text}</p>
                  {locale === "ja" ? (
                    <dl className="room-facts">
                      <div><dt>滞在の目安</dt><dd>{index === 1 ? "湯と静けさを長く味わう" : index === 2 ? "自分たちだけの湯時間" : "谷の景色と縁側を楽しむ"}</dd></div>
                      <div><dt>朝夕</dt><dd>{index === 2 ? "客室湯と朝の内湯" : "館内の湯を朝夕利用"}</dd></div>
                    </dl>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : slug !== "access" ? (
        <section className="feature-section section-shell" aria-label={sectionT("title")}>
          {(t.raw("features") as PageFeature[]).map((feature) => (
            <article className="feature-row" key={feature.title}>
              <p className="feature-meta">{feature.meta}</p>
              <h2>{feature.title}</h2>
              <p>{feature.text}</p>
            </article>
          ))}
        </section>
      ) : (
        <section className="access-guide section-shell">
          {(t.raw("details") as AccessDetail[]).map((detail) => (
            <dl key={detail.label}>
              <dt>{detail.label}</dt>
              <dd>{detail.text}</dd>
            </dl>
          ))}
        </section>
      )}
      {locale === "ja" && slug === "rooms" ? (
        <section className="room-service section-shell" aria-label="ご滞在のご案内">
          <div className="room-service-heading">
            <p className="section-kicker">滞在について</p>
            <h2>到着前と館内で知っておくこと</h2>
          </div>
          <div className="room-service-list">
            {((t.raw("guide") as PageFeature[] | undefined) ?? []).map((item) => (
              <article key={item.title}>
                <p>{item.meta}</p>
                <h3>{item.title}</h3>
                <div>{item.text}</div>
              </article>
            ))}
          </div>
        </section>
      ) : null}
      {pageGalleries[slug].length > 0 ? (
        <section className="photo-gallery-section section-shell">
          <ReferencePhotoGallery kinds={pageGalleries[slug]} />
        </section>
      ) : null}
      {locale === "ja" && !["onsen", "rooms"].includes(slug) ? (
        <section className="page-guide section-shell" aria-label={`${t("title")}のご案内`}>
          {((t.raw("guide") as PageFeature[] | undefined) ?? []).map((item) => (
            <article className="guide-row" key={item.title}>
              <p className="guide-meta">{item.meta}</p>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </article>
          ))}
        </section>
      ) : null}
      {slug === "access" && (settings?.address || settings?.phone) ? (
        <section className="access-details section-shell">
          <dl>
            {settings.address ? (
              <div>
                <dt>{contentT("location")}</dt>
                <dd>{settings.address}</dd>
              </div>
            ) : null}
            {settings.phone ? (
              <div>
                <dt>{contentT("telephone")}</dt>
                <dd>{settings.phone}</dd>
              </div>
            ) : null}
          </dl>
        </section>
      ) : null}
      {slug !== "onsen" && slug !== "rooms" ? (
      <section className="entry-section section-shell">
        <div className="section-heading">
          <p className="section-kicker">{sectionT("title")}</p>
          <h2>{sectionT("description")}</h2>
        </div>
        {entries.length > 0 ? <ContentEntries entries={entries} /> : null}
      </section>
      ) : null}
    </main>
  );
}
