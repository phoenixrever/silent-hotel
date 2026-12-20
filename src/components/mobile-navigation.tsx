"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { usePathname } from "@/i18n/navigation";
import styles from "./mobile-navigation.module.css";

type MobileNavigationProps = {
  label: string;
  children: ReactNode;
};

export function MobileNavigation({
  label,
  children,
}: MobileNavigationProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    detailsRef.current?.removeAttribute("open");
  }, [pathname]);

  function closeAfterNavigation(event: MouseEvent<HTMLDetailsElement>) {
    if (event.target instanceof Element && event.target.closest("a")) {
      detailsRef.current?.removeAttribute("open");
    }
  }

  return (
    <details
      className={`${styles.mobileNavigation} relative order-3 max-[640px]:flex-none`}
      ref={detailsRef}
      onClick={closeAfterNavigation}
    >
      <summary aria-label={label}>
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </summary>
      <nav aria-label={label}>{children}</nav>
    </details>
  );
}
