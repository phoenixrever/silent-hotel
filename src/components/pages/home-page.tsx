import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { getReservationUrl } from "@/lib/reservation";
import { getContentEntries, getSiteSettings } from "@/lib/sanity";
import { localizedMetadata, openGraphLocale } from "@/lib/metadata";
import {
  ReferencePhoto,
  type ReferencePhotoKind,
} from "@/components/reference-photo";
import { ReservationAction } from "@/components/reservation-action";
import { ContentEntries } from "@/components/content-entries";
import storyStyles from "@/components/stay-stories.module.css";

type HomePageProps = {
  locale: AppLocale;
};

type Story = {
  title: string;
  text: string;
};

const sections = [
  "onsen",
  "rooms",
  "cuisine",
  "facilities",
  "access",
] as const;

const sectionHrefs = {
  onsen: "/onsen",
  rooms: "/rooms",
  cuisine: "/cuisine",
  facilities: "/facilities",
  access: "/access",
} as const;

const sectionPhotos: Record<(typeof sections)[number], ReferencePhotoKind> = {
  onsen: "onsen",
  rooms: "room",
  cuisine: "cuisine",
  facilities: "garden",
  access: "access",
};

export async function getHomeMetadata(locale: AppLocale): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    title: { absolute: t("title") },
    description: t("description"),
    openGraph: {
      title: t("title"),
      description: t("description"),
      locale: openGraphLocale(locale),
      type: "website",
    },
    ...localizedMetadata(locale, "/"),
  };
}

export async function HomePage({ locale }: HomePageProps) {
  setRequestLocale(locale);
  const [
    heroT,
    introT,
    sectionT,
    reservationT,
    seasonalT,
    updatesT,
    settings,
    newsEntries,
    promotionEntries,
  ] = await Promise.all([
    getTranslations("home.hero"),
    getTranslations("home.introduction"),
    getTranslations("home.sections"),
    getTranslations("home.reservation"),
    getTranslations("home.seasonal"),
    getTranslations("home.updates"),
    getSiteSettings(locale),
    getContentEntries("news", locale),
    getContentEntries("promotion", locale),
  ]);
  const brandName = settings?.name ?? heroT("title");
  const introduction = settings?.introduction ?? introT("description");
  const reservationUrl = getReservationUrl(locale, settings?.reservationUrl);
  const showJapaneseDetails = locale === "ja";

  return (
    <main id="main">
      <section className="home-hero">
        <div className="hero-copy">
          <p className="hero-eyebrow">{heroT("eyebrow")}</p>
          <h1>{brandName}</h1>
          <p className="hero-description">{heroT("description")}</p>
          <p className="hero-note">{heroT("note")}</p>
          <a className="text-link" href="#introduction">
            {introT("title")}
          </a>
        </div>
        <ReferencePhoto className="hero-art" kind="onsen" priority />
      </section>

      {newsEntries.length > 0 || promotionEntries.length > 0 ? (
        <section className="updates-section updates-section--top section-shell">
          <div className="section-heading">
            <p className="section-kicker">{updatesT("title")}</p>
            <h2>{updatesT("description")}</h2>
          </div>
          {newsEntries.length > 0 ? (
            <div className="update-group">
              <h3>{updatesT("news")}</h3>
              <ContentEntries entries={newsEntries} headingLevel="h4" />
            </div>
          ) : null}
          {promotionEntries.length > 0 ? (
            <div className="update-group">
              <h3>{updatesT("events")}</h3>
              <ContentEntries entries={promotionEntries} headingLevel="h4" />
            </div>
          ) : null}
        </section>
      ) : showJapaneseDetails ? (
        <section className="updates-section updates-section--top section-shell">
          <div className="section-heading">
            <p className="section-kicker">{updatesT("title")}</p>
            <h2>{updatesT("description")}</h2>
          </div>
          <div className="update-list">
            <article>
              <time dateTime="2026-10-01">2026.10.01</time>
              <div>
                <p className="update-kind">季節のお知らせ</p>
                <h3>秋の山菜・きのこ会席をはじめました</h3>
                <p>谷のきのこ、栗、木の実を使った秋の夕食を提供しています。</p>
              </div>
            </article>
            <article>
              <time dateTime="2026-09-15">2026.09.15</time>
              <div>
                <p className="update-kind">館内案内</p>
                <h3>貸切風呂「月見の湯」利用案内</h3>
                <p>庭を望む貸切風呂は、ご到着後に受付へお申し込みください。</p>
              </div>
            </article>
            <article>
              <time dateTime="2026-08-20">2026.08.20</time>
              <div>
                <p className="update-kind">旅のご案内</p>
                <h3>夏の夕立後の静かな庭散策</h3>
                <p>雨上がりには苔の香りが高まります。館内では散策のご案内を行っています。</p>
              </div>
            </article>
          </div>
        </section>
      ) : null}

      <section className="introduction section-shell" id="introduction">
        <div className="section-heading">
          <p className="section-kicker">{heroT("eyebrow")}</p>
          <h2>{introT("title")}</h2>
        </div>
        <p className="introduction-copy">{introduction}</p>
        <div
          className="col-span-full grid grid-cols-[repeat(3,minmax(0,1fr))] gap-5 mt-14 max-[640px]:grid-cols-1 max-[640px]:gap-4 max-[640px]:mt-8"
          aria-label={introT("storyTitle")}
        >
          {(introT.raw("stories") as Story[]).map((story, index) => (
            <article
              className={`${storyStyles.story} relative min-h-[210px] overflow-hidden border border-[rgba(48,70,60,0.28)] bg-[linear-gradient(145deg,#f7f4eb_0%,#e6e1d2_100%)] p-[clamp(1.7rem,3vw,2.7rem)] max-[640px]:min-h-0`}
              key={story.title}
            >
              <span
                className="mb-5 grid h-11 w-11 place-items-center rounded-full border border-[rgba(48,70,60,0.35)] bg-[rgba(242,239,230,0.7)] font-serif text-[1.15rem]"
                aria-hidden="true"
              >
                {["♨", "🍁", "🌿"][index]}
              </span>
              <h3 className="mb-4 font-serif text-[1.35rem] font-normal">{story.title}</h3>
              <p className="m-0 text-[#4a504b] leading-[2]">{story.text}</p>
            </article>
          ))}
        </div>
      </section>

      {showJapaneseDetails ? (
        <section className="owner-letter section-shell" aria-labelledby="owner-letter-title">
          <div className="owner-mark" aria-hidden="true">親</div>
          <div>
            <p className="section-kicker">女将からのご挨拶</p>
            <h2 id="owner-letter-title">旅先で出会う、小さなおいしいを。</h2>
            <p>
              熊谷の山は、朝と夕で表情が変わります。朝の湯で森の匂いを感じ、
              昼は庭から季節を見つけ、夕食には谷で育ったものをお出しする。
              その日の旅館を、その日の人たちと一緒に選ぶことが、私たちの仕事です。
            </p>
            <p className="owner-signature">熊谷温泉旅館 女将</p>
          </div>
        </section>
      ) : null}

      <section className="seasonal-note section-shell">
        <div className="section-heading">
          <p className="section-kicker">{seasonalT("title")}</p>
          <h2>{seasonalT("description")}</h2>
          <p className="seasonal-copy">{seasonalT("text")}</p>
          <p className="seasonal-meta">{seasonalT("meta")}</p>
        </div>
        <ReferencePhoto className="seasonal-art" kind="garden" />
      </section>

      {showJapaneseDetails ? (
        <>
          <section className="stay-flow section-shell" aria-labelledby="stay-flow-title">
            <div className="section-heading">
              <p className="section-kicker">{introT("storyTitle")}</p>
              <h2 id="stay-flow-title">一日の流れ</h2>
            </div>
            <ol className="flow-list">
              <li>
                <time>15:00</time>
                <div>
                  <h3>チェックイン・茶のご挨拶</h3>
                  <p>縁側で山茶と季節の菓子をいただき、湯の時間から旅を始めます。</p>
                </div>
              </li>
              <li>
                <time>17:30</time>
                <div>
                  <h3>夕食・熊谷の会席</h3>
                  <p>谷の素材とその日の収穫を、食事処の静かな卓に並べます。</p>
                </div>
              </li>
              <li>
                <time>20:30</time>
                <div>
                  <h3>夜の湯・囲炉裏の灯り</h3>
                  <p>湯上がりには囲炉裏ラウンジで、焚き火と夜の茶をゆっくり味わいます。</p>
                </div>
              </li>
              <li>
                <time>07:30</time>
                <div>
                  <h3>朝食・山の朝湯</h3>
                  <p>朝の内湯を終えたあと、温泉粥と焼きたての川魚で一日を始めます。</p>
                </div>
              </li>
            </ol>
          </section>

          <section className="stay-plans section-shell" aria-labelledby="stay-plans-title">
            <div className="section-heading">
              <p className="section-kicker">おすすめの滞在</p>
              <h2 id="stay-plans-title">旅の目的から選ぶ</h2>
            </div>
            <div className="plan-grid">
              <article className="plan-feature">
                <ReferencePhoto kind="roomOpenAir" sizes="(max-width: 640px) 100vw, 50vw" />
                <div>
                  <p className="plan-type">湯にとどまる</p>
                  <h3>静かな一泊、半露天の間</h3>
                  <p>夕方の露天風呂と夜明け前の湯を、客室の湯処でゆっくり過ごす滞在です。</p>
                  <Link className="text-link" href="/rooms">客室を探す</Link>
                </div>
              </article>
              <article className="plan-feature">
                <ReferencePhoto kind="cuisineDetail" sizes="(max-width: 640px) 100vw, 50vw" />
                <div>
                  <p className="plan-type">食を味わう</p>
                  <h3>山と川の季節会席</h3>
                  <p>旬の山菜、きのこ、川魚と谷の野菜を、器ごとに重ねた夕食をお召し上がりください。</p>
                  <Link className="text-link" href="/cuisine">料理を見る</Link>
                </div>
              </article>
            </div>
          </section>

          <section className="arrival-section" aria-labelledby="arrival-title">
            <div>
              <p className="section-kicker">ご到着のご案内</p>
              <h2 id="arrival-title">森の入口で、旅はほどける</h2>
              <p>熊谷温泉駅からは森の遊歩道を約20分。お車の場合は温泉郷入口の案内標識を目印に、ゆるやかな山道を進んでください。</p>
              <Link className="text-link" href="/access">アクセスを確認する</Link>
            </div>
            <ReferencePhoto kind="access" sizes="(max-width: 640px) 100vw, 45vw" />
          </section>
        </>
      ) : null}

      <section className="page-index section-shell" aria-label={introT("title")}>
        {sections.map((key) => (
          <article className="index-row" key={key}>
            <ReferencePhoto
              className="index-photo"
              kind={sectionPhotos[key]}
              sizes="(max-width: 640px) 100vw, 28vw"
            />
            <div className="index-copy">
              <h2>{sectionT(`${key}.title`)}</h2>
              <p>{sectionT(`${key}.description`)}</p>
              <Link className="text-link" href={sectionHrefs[key]}>
                {sectionT(`${key}.link`)}
              </Link>
            </div>
          </article>
        ))}
      </section>

      {reservationUrl ? (
        <section className="reservation-band">
          <div>
            <p className="section-kicker">{heroT("eyebrow")}</p>
            <h2>{reservationT("title")}</h2>
            <p>{reservationT("description")}</p>
          </div>
          <ReservationAction href={reservationUrl} />
        </section>
      ) : null}
    </main>
  );
}
