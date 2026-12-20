import type { MetadataRoute } from "next";

function getSitemapUrl(): string | undefined {
  const value = process.env.NEXT_PUBLIC_SITE_URL;
  if (!value) return undefined;

  try {
    return new URL("/sitemap.xml", value).toString();
  } catch {
    return undefined;
  }
}

export default function robots(): MetadataRoute.Robots {
  const sitemap = getSitemapUrl();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/studio",
    },
    ...(sitemap ? { sitemap } : {}),
  };
}
