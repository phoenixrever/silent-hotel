import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

type SiteFooterProps = {
  brandName: string;
};

export function SiteFooter({ brandName }: SiteFooterProps) {
  const nav = useTranslations("nav");
  const t = useTranslations("footer");

  return (
    <footer className="site-footer">
      <div className="footer-inner grid items-start">
        <Link href="/" className="footer-brand font-serif no-underline">
          <span translate="no">{brandName}</span>
        </Link>
        <nav className="footer-nav" aria-label={t("navigationLabel")}>
          <Link href="/onsen">{nav("onsen")}</Link>
          <Link href="/rooms">{nav("rooms")}</Link>
          <Link href="/cuisine">{nav("cuisine")}</Link>
          <Link href="/facilities">{nav("facilities")}</Link>
          <Link href="/access">{nav("access")}</Link>
          <Link href="/inquiry">{nav("inquiry")}</Link>
          <Link href="/privacy">{nav("privacy")}</Link>
        </nav>
        <small>{t("copyright", { name: brandName })}</small>
      </div>
    </footer>
  );
}
