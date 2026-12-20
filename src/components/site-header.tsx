"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { LanguageSwitcher } from "./language-switcher";
import { MobileNavigation } from "./mobile-navigation";
import { ReservationAction } from "./reservation-action";
import styles from "./site-header.module.css";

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
    <header className="sticky top-0 z-10 border-b border-[var(--line)] bg-paper">
      <div className="mx-auto flex min-h-[88px] w-[min(1440px,calc(100%_-_6rem))] items-center justify-between gap-6 max-[1120px]:w-[calc(100%_-_3rem)] max-[1120px]:gap-4 max-[640px]:min-h-[76px] max-[640px]:w-[calc(100%_-_2rem)] max-[640px]:gap-2">
        <Link className="grid shrink-0 gap-px no-underline" href="/">
          <span className="font-serif text-[1.15rem] leading-[1.4] tracking-[0.08em] max-[640px]:max-w-[10rem] max-[640px]:text-[0.98rem]" translate="no">{brandName}</span>
          <span className="text-[0.68rem] tracking-[0.08em] text-cedar max-[640px]:text-[0.62rem]">{headerT("propertyType")}</span>
        </Link>
        <nav
          className={`${styles.desktopNav} items-center gap-[clamp(0.85rem,1.5vw,1.55rem)] max-[1120px]:gap-[0.8rem]`}
          aria-label={headerT("menu")}
        >
          {navigationItems.map(([label, href]) => (
            <Link
              href={href}
              key={href}
              className={`${styles.navLink} py-[0.8rem] text-[0.83rem] whitespace-nowrap no-underline hover:text-pine max-[1120px]:text-[0.78rem] ${
                pathname === href ? `${styles.activeNavLink} font-bold text-pine` : ""
              }`}
              aria-current={pathname === href ? "page" : undefined}
            >
              {t(label)}
            </Link>
          ))}
        </nav>
        <div className="header-actions flex items-center gap-[0.9rem] max-[1120px]:gap-[0.45rem] max-[640px]:ml-auto">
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
