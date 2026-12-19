import type { Metadata } from "next";
import "../[locale]/globals.css";
import { getLocaleRootMetadata, LocaleRoot } from "@/components/locale-root";

export function generateMetadata(): Promise<Metadata> {
  return getLocaleRootMetadata("ja");
}

export default function DefaultLocaleLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <LocaleRoot locale="ja">{children}</LocaleRoot>;
}
