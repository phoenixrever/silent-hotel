import { useTranslations } from "next-intl";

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
  const className = compact ? "reservation-action is-compact" : "reservation-action";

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
    </a>
  );
}
