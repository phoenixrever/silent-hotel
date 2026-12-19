import type { Metadata } from "next";
import type { AppLocale } from "@/i18n/routing";

function siteUrl(): URL | null {
  const value = process.env.NEXT_PUBLIC_SITE_URL;
  if (!value) return null;

  try {
    return new URL(value);
  } catch {
    return null;
  }
}

export function localizedMetadata(
  locale: AppLocale,
  pathname: string,
): Pick<Metadata, "alternates"> {
  const baseUrl = siteUrl();
  if (!baseUrl) return {};

  const path = pathname === "/" ? "" : pathname;
  const paths = {
    ja: path || "/",
    en: `/en${path}`,
    zh: `/zh${path}`,
  };
  const currentPath = locale === "ja" ? paths.ja : paths[locale];

  return {
    alternates: {
      canonical: new URL(currentPath, baseUrl).toString(),
      languages: {
        ja: new URL(paths.ja, baseUrl).toString(),
        en: new URL(paths.en, baseUrl).toString(),
        zh: new URL(paths.zh, baseUrl).toString(),
        "x-default": new URL(paths.ja, baseUrl).toString(),
      },
    },
  };
}

export function openGraphLocale(locale: AppLocale): string {
  return {
    ja: "ja_JP",
    en: "en_US",
    zh: "zh_CN",
  }[locale];
}
