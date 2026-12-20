import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { localizedMetadata, openGraphLocale } from "@/lib/metadata";
import { getReservationUrl } from "@/lib/reservation";
import { getSiteSettings } from "@/lib/sanity";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export async function getLocaleRootMetadata(
  locale: AppLocale,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    title: { default: t("title"), template: `%s | ${t("title")}` },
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

export async function LocaleRoot({
  locale,
  children,
}: Readonly<{ locale: AppLocale; children: React.ReactNode }>) {
  setRequestLocale(locale);
  const [messages, settings, heroT, commonT] = await Promise.all([
    getMessages(),
    getSiteSettings(locale),
    getTranslations("home.hero"),
    getTranslations("common"),
  ]);
  const brandName = settings?.name ?? heroT("title");
  const reservationUrl = getReservationUrl(locale, settings?.reservationUrl);

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <a
            className="skip-link fixed top-3 left-3 z-20 bg-ink px-[1rem] py-[0.65rem] text-paper no-underline"
            href="#main"
          >
            {commonT("skipToMain")}
          </a>
          <SiteHeader brandName={brandName} reservationUrl={reservationUrl} />
          {children}
          <SiteFooter brandName={brandName} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
