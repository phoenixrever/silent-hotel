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
  return getRouteMetadata("zh", slug);
}

export default async function ChinesePage({ params }: LocalizedPageProps) {
  const { slug = [] } = await params;
  return <RoutedPage locale="zh" slug={slug} />;
}
