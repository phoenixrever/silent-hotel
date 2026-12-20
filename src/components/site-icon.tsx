type SiteIconName =
  | "external-link"
  | "chevron-left"
  | "chevron-right"
  | "location"
  | "phone"
  | "area"
  | "guests"
  | "bed"
  | "bath"
  | "steam"
  | "leaf"
  | "moon";

type SiteIconProps = {
  name: SiteIconName;
  className?: string;
};

export function SiteIcon({ name, className }: SiteIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      focusable="false"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
    >
      {name === "external-link" ? (
        <>
          <path d="M14 4h6v6" />
          <path d="m20 4-9 9" />
          <path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" />
        </>
      ) : null}
      {name === "chevron-left" ? <path d="m15 18-6-6 6-6" /> : null}
      {name === "chevron-right" ? <path d="m9 18 6-6-6-6" /> : null}
      {name === "location" ? (
        <>
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </>
      ) : null}
      {name === "phone" ? (
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 8.9a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.8 2.1Z" />
      ) : null}
      {name === "area" ? (
        <>
          <path d="m4 20 16-16" />
          <path d="m7 17 2 2" />
          <path d="m10 14 2 2" />
          <path d="m13 11 2 2" />
          <path d="m16 8 2 2" />
        </>
      ) : null}
      {name === "guests" ? (
        <>
          <circle cx="9" cy="8" r="3" />
          <path d="M3 20v-1a6 6 0 0 1 12 0v1" />
          <path d="M16 5.2a3 3 0 0 1 0 5.6" />
          <path d="M18 14a5 5 0 0 1 3 4.5V20" />
        </>
      ) : null}
      {name === "bed" ? (
        <>
          <path d="M3 18V8" />
          <path d="M21 18v-6a2 2 0 0 0-2-2H8a3 3 0 0 0-3 3v5" />
          <path d="M3 15h18" />
          <path d="M7 10V7a2 2 0 0 0-4 0v3" />
        </>
      ) : null}
      {name === "bath" ? (
        <>
          <path d="M4 12V6a3 3 0 0 1 6 0" />
          <path d="M3 12h18l-1.5 6h-15L3 12Z" />
          <path d="M6 18v2M18 18v2" />
        </>
      ) : null}
      {name === "steam" ? (
        <>
          <path d="M8 10c0-1.5 1.2-2.2 1.2-3.5S8 4.5 8 3" />
          <path d="M12 10c0-1.5 1.2-2.2 1.2-3.5S12 4.5 12 3" />
          <path d="M16 10c0-1.5 1.2-2.2 1.2-3.5S16 4.5 16 3" />
          <path d="M4 14h16c0 4-3.6 6-8 6s-8-2-8-6Z" />
        </>
      ) : null}
      {name === "leaf" ? (
        <>
          <path d="M5 19c0-7 5-13 14-14-1 9-7 14-14 14Z" />
          <path d="M5 19 14 10" />
        </>
      ) : null}
      {name === "moon" ? (
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      ) : null}
    </svg>
  );
}
