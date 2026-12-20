import type { Metadata } from "next";
import { getRouteMetadata, RoutedPage } from "@/components/routed-page";
import { getSitePageStaticParams } from "@/lib/site-pages";

type DefaultPageProps = {
  params: Promise<{ slug?: string[] }>;
};

const defaultLocale = "ja";

export async function generateStaticParams() {
  return getSitePageStaticParams();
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
