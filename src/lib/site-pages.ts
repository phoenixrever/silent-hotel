import type { ReferencePhotoKind } from "@/components/reference-photo";

type PageNavigation = {
  href: string;
  labelKey: string;
};

type PageDefinition =
  | {
      type: "content";
      layout: "onsen" | "rooms" | "cuisine" | "features" | "access";
      navigation: PageNavigation;
      photo: ReferencePhotoKind;
      gallery: readonly ReferencePhotoKind[];
      categoryTitle: string;
      showEntries: boolean;
    }
  | {
      type: "inquiry";
      navigation: PageNavigation;
    }
  | {
      type: "privacy";
    };

export const sitePages = {
  onsen: {
    type: "content",
    layout: "onsen",
    navigation: { href: "/onsen", labelKey: "onsen" },
    photo: "onsen",
    gallery: ["onsenDetail"],
    categoryTitle: "Onsen",
    showEntries: false,
  },
  rooms: {
    type: "content",
    layout: "rooms",
    navigation: { href: "/rooms", labelKey: "rooms" },
    photo: "room",
    gallery: [],
    categoryTitle: "Guest rooms",
    showEntries: false,
  },
  cuisine: {
    type: "content",
    layout: "cuisine",
    navigation: { href: "/cuisine", labelKey: "cuisine" },
    photo: "cuisine",
    gallery: [],
    categoryTitle: "Cuisine",
    showEntries: true,
  },
  facilities: {
    type: "content",
    layout: "features",
    navigation: { href: "/facilities", labelKey: "facilities" },
    photo: "garden",
    gallery: ["facility"],
    categoryTitle: "Facilities",
    showEntries: true,
  },
  access: {
    type: "content",
    layout: "access",
    navigation: { href: "/access", labelKey: "access" },
    photo: "access",
    gallery: [],
    categoryTitle: "Access information",
    showEntries: true,
  },
  inquiry: {
    type: "inquiry",
    navigation: { href: "/inquiry", labelKey: "inquiry" },
  },
  privacy: {
    type: "privacy",
  },
} as const satisfies Record<string, PageDefinition>;

export type SitePageSlug = keyof typeof sitePages;
export type ContentPageSlug = {
  [Slug in SitePageSlug]: (typeof sitePages)[Slug] extends {
    type: "content";
  }
    ? Slug
    : never;
}[SitePageSlug];

export const sitePageSlugs = Object.keys(sitePages) as SitePageSlug[];
const sitePageSlugSet = new Set<string>(sitePageSlugs);

export function isSitePageSlug(slug: string): slug is SitePageSlug {
  return sitePageSlugSet.has(slug);
}

export function isContentPageSlug(slug: string): slug is ContentPageSlug {
  return isSitePageSlug(slug) && sitePages[slug].type === "content";
}

export function getSitePageDefinition(slug: string) {
  return isSitePageSlug(slug) ? sitePages[slug] : null;
}

export const contentPageSlugs = sitePageSlugs.filter(isContentPageSlug);

export const navigationItems = sitePageSlugs.flatMap((slug) => {
  const page = sitePages[slug];
  return "navigation" in page ? [{ slug, ...page.navigation }] : [];
});

export const contentPageItems = contentPageSlugs.map((slug) => ({
  slug,
  ...sitePages[slug].navigation,
  photo: sitePages[slug].photo,
}));

export function getSitePageStaticParams(): Array<{ slug: string[] }> {
  return [
    { slug: [] },
    ...sitePageSlugs.map((slug) => ({ slug: [slug] })),
  ];
}
