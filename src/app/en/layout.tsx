import type { Metadata } from "next";
import "../[locale]/globals.css";
import { getLocaleRootMetadata, LocaleRoot } from "@/components/locale-root";

export function generateMetadata(): Promise<Metadata> {
  return getLocaleRootMetadata("en");
}

export default function EnglishLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <LocaleRoot locale="en">{children}</LocaleRoot>;
}
