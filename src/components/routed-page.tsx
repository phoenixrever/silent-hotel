import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { AppLocale } from "@/i18n/routing";
import {
  ContentPage,
  getContentPageMetadata,
} from "@/components/pages/content-page";
import {
  HomePage,
  getHomeMetadata,
} from "@/components/pages/home-page";
import {
  InquiryPage,
  getInquiryMetadata,
} from "@/components/pages/inquiry-page";
import {
  PrivacyPage,
  getPrivacyMetadata,
} from "@/components/pages/privacy-page";
import { getSitePageDefinition, isContentPageSlug } from "@/lib/site-pages";

export async function getRouteMetadata(
  locale: AppLocale,
  slug: string[] = [],
): Promise<Metadata> {
  if (slug.length === 0) return getHomeMetadata(locale);
  if (slug.length !== 1) return {};

  const [page] = slug;
  if (isContentPageSlug(page)) return getContentPageMetadata(locale, page);
  const definition = getSitePageDefinition(page);
  if (definition?.type === "inquiry") return getInquiryMetadata(locale);
  if (definition?.type === "privacy") return getPrivacyMetadata(locale);

  return {};
}

export function RoutedPage({
  locale,
  slug = [],
}: {
  locale: AppLocale;
  slug?: string[];
}) {
  if (slug.length === 0) return <HomePage locale={locale} />;
  if (slug.length !== 1) notFound();

  const [page] = slug;
  if (isContentPageSlug(page)) {
    return <ContentPage locale={locale} slug={page} />;
  }
  const definition = getSitePageDefinition(page);
  if (definition?.type === "inquiry") return <InquiryPage locale={locale} />;
  if (definition?.type === "privacy") return <PrivacyPage locale={locale} />;

  notFound();
}
