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
import { getReservationUrl } from "@/lib/reservation";
import { getContentEntries, getSiteSettings } from "@/lib/sanity";
import { ReservationAction } from "@/components/reservation-action";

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
  specs?: Array<{
    label: string;
    value: string;
  }>;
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
  cuisine: [],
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
  const [t, sectionT, entries, settings, homeT, contentT, reservationT] =
    await Promise.all([
      getTranslations(`pages.${slug}`),
      getTranslations(`home.sections.${slug}`),
      getContentEntries(slug, locale),
      getSiteSettings(locale),
      getTranslations("home.hero"),
      getTranslations("content"),
      getTranslations("home.reservation"),
    ]);
  const photo = pagePhotos[slug];
  const reservationUrl = getReservationUrl(locale, settings?.reservationUrl);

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
          <nav className="room-index" aria-label={locale === "ja" ? "客室一覧" : locale === "zh" ? "客房列表" : "Room list"}>
            {((t.raw("features") as PageFeature[] | undefined) ?? []).map((room, index) => (
              <a key={room.title} href={`#room-${index + 1}`}>
                <span>{room.meta}</span>
                <strong>{room.title}</strong>
                {room.specs?.length ? (
                  <small>
                    {room.specs[0]?.value} / {room.specs[1]?.value}
                  </small>
                ) : null}
              </a>
            ))}
          </nav>
          <div className="room-list">
            {((t.raw("features") as PageFeature[] | undefined) ?? []).map((room, index) => (
              <article className="room-row" id={`room-${index + 1}`} key={room.title}>
                <ReferencePhoto
                  className="room-row-photo"
                  kind={index === 1 ? "roomOpenAir" : "room"}
                  sizes="(max-width: 640px) 100vw, 44vw"
                />
                <div className="room-row-copy">
                  <p className="room-meta">{room.meta}</p>
                  <h3>{room.title}</h3>
                  <p>{room.text}</p>
                  {room.specs?.length ? (
                    <dl className="room-facts">
                      {room.specs.map((spec) => (
                        <div key={spec.label}>
                          <dt>{spec.label}</dt>
                          <dd>{spec.value}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : slug === "cuisine" ? (
        <section className="cuisine-catalog section-shell" aria-label={sectionT("title")}>
          <div className="cuisine-catalog-heading">
            <p className="section-kicker">{locale === "ja" ? "お料理のご案内" : t("title")}</p>
            <h2>{locale === "ja" ? "夕と朝、ふたつの流れ" : t("description")}</h2>
          </div>
          <div className="cuisine-list">
            {((t.raw("features") as PageFeature[] | undefined) ?? []).slice(0, 2).map((meal, index) => (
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
                      {locale === "ja" ? "夕食料金目安" : locale === "zh" ? "晚餐参考价格" : "Dinner reference"}
                      <strong>{locale === "ja" ? "18,800円／人" : locale === "zh" ? "18,800日元／人" : "JPY 18,800 / person"}</strong>
                    </span>
                  ) : (
                    <span className="cuisine-price">
                      {locale === "ja" ? "朝食料金目安" : locale === "zh" ? "早餐参考价格" : "Breakfast reference"}
                      <strong>{locale === "ja" ? "3,800円／人" : locale === "zh" ? "3,800日元／人" : "JPY 3,800 / person"}</strong>
                    </span>
                  )}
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
      {(slug === "rooms" || slug === "cuisine") && reservationUrl ? (
        <section className="reservation-band room-reservation section-shell">
          <div>
            <p className="section-kicker">{locale === "ja" ? "宿泊プラン・ご予約" : reservationT("title")}</p>
            <h2>{locale === "ja"
              ? slug === "rooms" ? "お部屋と宿泊プランを確認する" : "お料理付きの宿泊プランを確認する"
              : reservationT("title")}</h2>
            <p>{reservationT("description")}</p>
          </div>
          <ReservationAction href={reservationUrl} />
        </section>
      ) : null}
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
      {locale === "ja" && !["onsen", "rooms", "cuisine"].includes(slug) ? (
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
