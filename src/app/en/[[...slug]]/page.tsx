import type { Metadata } from "next";
import { getRouteMetadata, RoutedPage } from "@/components/routed-page";

type LocalizedPageProps = {
  params: Promise<{ slug?: string[] }>;
};

const pageSlugs = [
  [],
  ["onsen"],
  ["rooms"],
  ["cuisine"],
  ["facilities"],
  ["access"],
  ["inquiry"],
  ["privacy"],
];

export function generateStaticParams() {
  return pageSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: LocalizedPageProps): Promise<Metadata> {
  const { slug = [] } = await params;
  return getRouteMetadata("en", slug);
}

export default async function EnglishPage({ params }: LocalizedPageProps) {
  const { slug = [] } = await params;
  return <RoutedPage locale="en" slug={slug} />;
}
