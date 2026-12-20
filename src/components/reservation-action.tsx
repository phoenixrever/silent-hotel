import { useTranslations } from "next-intl";
import { SiteIcon } from "./site-icon";

type ReservationActionProps = {
  href: string | null;
  compact?: boolean;
};

export function ReservationAction({
  href,
  compact = false,
}: ReservationActionProps) {
  const t = useTranslations("header");
  const commonT = useTranslations("common");
  const className = compact
    ? "reservation-action inline-flex min-h-10 items-center justify-center border border-pine bg-pine px-[0.9rem] py-[0.4rem] text-[0.78rem] text-paper no-underline transition-[background-color,color] duration-[160ms] hover:bg-transparent hover:text-pine"
    : "reservation-action inline-flex min-h-12 items-center justify-center border border-pine bg-pine px-[1.35rem] py-[0.68rem] text-[0.86rem] text-paper no-underline transition-[background-color,color] duration-[160ms] hover:bg-transparent hover:text-pine";

  if (!href) {
    return null;
  }

  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t("reservation")} (${commonT("externalReservation")})`}
    >
      {t("reservation")}
      <SiteIcon name="external-link" className="reservation-action__icon" />
    </a>
  );
}
