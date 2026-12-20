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
  const className = compact
    ? "reservation-action is-compact inline-flex min-h-10 items-center justify-center px-[0.9rem] py-[0.4rem] border border-pine bg-pine text-[0.78rem] text-paper no-underline"
    : "reservation-action inline-flex min-h-12 items-center justify-center px-[1.35rem] py-[0.68rem] border border-pine bg-pine text-[0.86rem] text-paper no-underline";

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
