import type { Metadata } from "next";
import { getRouteMetadata, RoutedPage } from "@/components/routed-page";

type DefaultPageProps = {
  params: Promise<{ slug?: string[] }>;
};

const defaultLocale = "ja";

export async function generateStaticParams() {
  return [
    [],
    ["onsen"],
    ["rooms"],
    ["cuisine"],
    ["facilities"],
    ["access"],
    ["inquiry"],
    ["privacy"],
  ].map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: DefaultPageProps): Promise<Metadata> {
  const { slug = [] } = await params;
  return getRouteMetadata(defaultLocale, slug);
}

export default async function DefaultLocalePage({ params }: DefaultPageProps) {
  const { slug = [] } = await params;
  return <RoutedPage locale={defaultLocale} slug={slug} />;
}
