import type { Metadata } from "next";
import { getRouteMetadata, RoutedPage } from "@/components/routed-page";
import { getSitePageStaticParams } from "@/lib/site-pages";

type LocalizedPageProps = {
  params: Promise<{ slug?: string[] }>;
};

export function generateStaticParams() {
  return getSitePageStaticParams();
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
