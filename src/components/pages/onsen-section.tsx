import type { AppLocale } from "@/i18n/routing";
import type { PageFeature } from "./content-types";

type OnsenSectionProps = {
  locale: AppLocale;
  title: string;
  description: string;
  features: PageFeature[];
};

export function OnsenSection({
  locale,
  title,
  description,
  features,
}: OnsenSectionProps) {
  return (
    <section
      className="bath-guide section-shell"
      aria-label={locale === "ja" ? `${title}のご案内` : title}
    >
      <div className="bath-guide-heading">
        <p className="section-kicker">
          {locale === "ja" ? "湯のご案内" : title}
        </p>
        <h2>
          {locale === "ja" ? "朝と夕、湯の表情を分けて" : description}
        </h2>
        <p>
          {locale === "ja"
            ? "大きな湯舟を競う場所ではなく、森の内湯と谷の露天風呂で、それぞれ違う静けさを味わっていただくための湯です。"
            : description}
        </p>
      </div>
      <div className="bath-list">
        {features.map((item, index) => (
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
  );
}
