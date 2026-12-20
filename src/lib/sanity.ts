import { cache } from "react";
import { createClient, type SanityClient } from "next-sanity";
import type { AppLocale } from "@/i18n/routing";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

export const hasSanityConfig = Boolean(projectId && dataset);

let cachedClient: SanityClient | null = null;

function getClient() {
  if (!projectId || !dataset) return null;
  if (cachedClient) return cachedClient;

  const token = process.env.SANITY_API_READ_TOKEN;
  cachedClient = createClient({
    projectId,
    dataset,
    apiVersion: "2026-10-01",
    useCdn: !token,
    token,
  });

  return cachedClient;
}

export type SiteSettings = {
  name?: string;
  introduction?: string;
  address?: string;
  phone?: string;
  reservationUrl?: string;
};

export type ContentEntry = {
  _id: string;
  title: string;
  description: string;
  details?: string;
  meta?: string;
  priceLabel?: string;
  price?: string;
  specs?: Array<{
    label: string;
    value: string;
  }>;
  imageUrl?: string;
  imageAlt?: string;
  gallery?: Array<{
    imageUrl?: string;
    imageAlt?: string;
  }>;
};

export const getSiteSettings = cache(
  async (locale: AppLocale): Promise<SiteSettings | null> => {
    const client = getClient();
    if (!client) return null;

    return client.fetch<SiteSettings | null>(
      `*[_type == "siteSettings"][0]{
        "name": name[$locale],
        "introduction": introduction[$locale],
        "address": address[$locale],
        "phone": phone[$locale],
        "reservationUrl": reservationUrls[$locale]
      }`,
      { locale },
      { next: { revalidate: 60 } },
    );
  },
);

export const getContentEntries = cache(
  async (category: string, locale: AppLocale): Promise<ContentEntry[]> => {
    const client = getClient();
    if (!client) return [];

    return client.fetch<ContentEntry[]>(
      `*[
        _type == "contentEntry" &&
        category == $category &&
        defined(title[$locale]) &&
        defined(description[$locale])
      ] | order(sortOrder asc, _updatedAt desc) {
        _id,
        "title": title[$locale],
        "description": description[$locale],
        "details": details[$locale],
        "meta": meta[$locale],
        "priceLabel": priceLabel[$locale],
        "price": price[$locale],
        "specs": specs[]{
          "label": label[$locale],
          "value": value[$locale]
        },
        "imageUrl": images[$locale].asset->url,
        "imageAlt": images[$locale].alt[$locale],
        "gallery": gallery[]{
          "imageUrl": @[$locale].asset->url,
          "imageAlt": @[$locale].alt[$locale]
        }
      }`,
      { category, locale },
      { next: { revalidate: 60 } },
    );
  },
);
