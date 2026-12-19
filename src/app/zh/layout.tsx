import type { Metadata } from "next";
import "../[locale]/globals.css";
import { getLocaleRootMetadata, LocaleRoot } from "@/components/locale-root";

export function generateMetadata(): Promise<Metadata> {
  return getLocaleRootMetadata("zh");
}

export default function ChineseLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <LocaleRoot locale="zh">{children}</LocaleRoot>;
}
