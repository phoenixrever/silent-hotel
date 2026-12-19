import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { InquiryForm } from "@/components/inquiry-form";
import type { AppLocale } from "@/i18n/routing";
import { localizedMetadata, openGraphLocale } from "@/lib/metadata";
import { getPrivacyPolicyUrl } from "@/lib/reservation";

type InquiryPageProps = {
  locale: AppLocale;
};

export async function getInquiryMetadata(
  locale: AppLocale,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "pages.inquiry" });

  return {
    title: t("title"),
    description: t("description"),
    openGraph: {
      title: t("title"),
      description: t("description"),
      locale: openGraphLocale(locale),
      type: "website",
    },
    ...localizedMetadata(locale, "/inquiry"),
  };
}

export async function InquiryPage({ locale }: InquiryPageProps) {
  setRequestLocale(locale);
  const t = await getTranslations("inquiry");

  return (
    <main id="main" className="content-page">
      <header className="page-hero section-shell">
        <div>
          <p className="section-kicker">{t("title")}</p>
          <h1>{t("title")}</h1>
          <p className="page-intro">{t("description")}</p>
        </div>
      </header>
      <section className="inquiry-section section-shell">
        <InquiryForm privacyPolicyUrl={getPrivacyPolicyUrl()} />
      </section>
    </main>
  );
}
