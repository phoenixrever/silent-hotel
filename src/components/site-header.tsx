"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { LanguageSwitcher } from "./language-switcher";
import { MobileNavigation } from "./mobile-navigation";
import { ReservationAction } from "./reservation-action";

type SiteHeaderProps = {
  brandName: string;
  reservationUrl: string | null;
};

const navigationItems = [
  ["onsen", "/onsen"],
  ["rooms", "/rooms"],
  ["cuisine", "/cuisine"],
  ["facilities", "/facilities"],
  ["access", "/access"],
  ["inquiry", "/inquiry"],
] as const;

export function SiteHeader({
  brandName,
  reservationUrl,
}: SiteHeaderProps) {
  const t = useTranslations("nav");
  const headerT = useTranslations("header");
  const pathname = usePathname();

  return (
    <header className="site-header relative z-10 border-b border-[var(--line)] bg-paper">
      <div className="header-inner mx-auto flex items-center justify-between">
        <Link className="brand-link grid shrink-0 gap-px no-underline" href="/">
          <span className="brand-name font-serif leading-[1.4] tracking-[0.08em]" translate="no">{brandName}</span>
          <span className="brand-kind text-[0.68rem] tracking-[0.08em] text-cedar">{headerT("propertyType")}</span>
        </Link>
        <nav className="desktop-nav flex items-center" aria-label={headerT("menu")}>
          {navigationItems.map(([label, href]) => (
            <Link
              href={href}
              key={href}
              className={pathname === href ? "is-active" : undefined}
              aria-current={pathname === href ? "page" : undefined}
            >
              {t(label)}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <LanguageSwitcher />
          <ReservationAction href={reservationUrl} compact />
        </div>
        <MobileNavigation label={headerT("menu")}>
          {navigationItems.map(([label, href]) => (
            <Link
              href={href}
              key={href}
              className={pathname === href ? "is-active" : undefined}
              aria-current={pathname === href ? "page" : undefined}
            >
              {t(label)}
            </Link>
          ))}
          <ReservationAction href={reservationUrl} />
        </MobileNavigation>
      </div>
    </header>
  );
}
