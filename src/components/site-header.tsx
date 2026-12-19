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
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand-link" href="/">
          <span className="brand-name" translate="no">{brandName}</span>
          <span className="brand-kind">{headerT("propertyType")}</span>
        </Link>
        <nav className="desktop-nav" aria-label={headerT("menu")}>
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
