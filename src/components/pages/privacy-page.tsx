import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { localizedMetadata, openGraphLocale } from "@/lib/metadata";
import { getPrivacyPolicyUrl } from "@/lib/reservation";
import { SiteIcon } from "@/components/site-icon";

type PrivacyPageProps = {
  locale: AppLocale;
};

export async function getPrivacyMetadata(locale: AppLocale): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "pages.privacy" });

  return {
    title: t("title"),
    description: t("description"),
    openGraph: {
      title: t("title"),
      description: t("description"),
      locale: openGraphLocale(locale),
      type: "website",
    },
    ...localizedMetadata(locale, "/privacy"),
  };
}

export async function PrivacyPage({ locale }: PrivacyPageProps) {
  setRequestLocale(locale);
  const t = await getTranslations("pages.privacy");
  const privacyPolicyUrl = getPrivacyPolicyUrl();

  return (
    <main id="main" className="content-page">
      <header className="page-hero section-shell">
        <div>
          <p className="section-kicker">{t("title")}</p>
          <h1>{t("title")}</h1>
          <p className="page-intro">{t("description")}</p>
        </div>
      </header>
      <section className="privacy-section section-shell">
        <p>{t("notice")}</p>
        {privacyPolicyUrl ? (
          <a
            className="text-link inline-flex items-center gap-1.5"
            href={privacyPolicyUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("title")}
            <SiteIcon name="external-link" className="reservation-action__icon" />
          </a>
        ) : null}
      </section>
    </main>
  );
}
