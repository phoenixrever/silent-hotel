import type { MetadataRoute } from "next";
import { sitePageSlugs } from "@/lib/site-pages";

function getSiteUrl(): URL | null {
  const value = process.env.NEXT_PUBLIC_SITE_URL;
  if (!value) return null;

  try {
    return new URL(value);
  } catch {
    return null;
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  if (!baseUrl) return [];

  const paths = ["", ...sitePageSlugs.map((slug) => `/${slug}`)];
  return paths.map((path) => {
    const jaUrl = new URL(path || "/", baseUrl).toString();
    const enUrl = new URL(`/en${path}`, baseUrl).toString();
    const zhUrl = new URL(`/zh${path}`, baseUrl).toString();

    return {
      url: jaUrl,
      alternates: {
        languages: {
          ja: jaUrl,
          en: enUrl,
          zh: zhUrl,
        },
      },
    };
  });
}
