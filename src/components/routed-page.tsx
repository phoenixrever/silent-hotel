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

const contentPages = new Set([
  "onsen",
  "rooms",
  "cuisine",
  "facilities",
  "access",
]);

export async function getRouteMetadata(
  locale: AppLocale,
  slug: string[] = [],
): Promise<Metadata> {
  if (slug.length === 0) return getHomeMetadata(locale);
  if (slug.length !== 1) return {};

  const [page] = slug;
  if (contentPages.has(page)) return getContentPageMetadata(locale, page);
  if (page === "inquiry") return getInquiryMetadata(locale);
  if (page === "privacy") return getPrivacyMetadata(locale);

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
  if (contentPages.has(page)) {
    return <ContentPage locale={locale} slug={page} />;
  }
  if (page === "inquiry") return <InquiryPage locale={locale} />;
  if (page === "privacy") return <PrivacyPage locale={locale} />;

  notFound();
}
