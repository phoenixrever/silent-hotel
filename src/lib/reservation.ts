import type { AppLocale } from "@/i18n/routing";

function verifiedHttpsUrl(value?: string | null): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

export function getReservationUrl(
  locale: AppLocale,
  cmsUrl?: string | null,
): string | null {
  const configuredUrl = {
    ja: process.env.NEXT_PUBLIC_RESERVATION_URL_JA,
    en: process.env.NEXT_PUBLIC_RESERVATION_URL_EN,
    zh: process.env.NEXT_PUBLIC_RESERVATION_URL_ZH,
  }[locale];

  return verifiedHttpsUrl(cmsUrl) ?? verifiedHttpsUrl(configuredUrl);
}

export function getPrivacyPolicyUrl(): string | null {
  return verifiedHttpsUrl(process.env.NEXT_PUBLIC_PRIVACY_POLICY_URL);
}
