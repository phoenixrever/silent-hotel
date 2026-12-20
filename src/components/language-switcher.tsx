"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { isAppLocale } from "@/i18n/routing";

export function LanguageSwitcher() {
  const locale = useLocale();
  const t = useTranslations("header");
  const languageT = useTranslations("languageNames");
  const pathname = usePathname();
  const router = useRouter();

  function changeLanguage(nextLocale: string) {
    if (!isAppLocale(nextLocale)) return;

    const query: Record<string, string | string[]> = {};
    new URLSearchParams(window.location.search).forEach((value, key) => {
      const current = query[key];
      query[key] =
        current === undefined
          ? value
          : Array.isArray(current)
            ? [...current, value]
            : [current, value];
    });

    router.replace(
      {
        pathname,
        query,
      },
      { locale: nextLocale, scroll: false },
    );
  }

  return (
    <label className="language-control">
      <span className="visually-hidden sr-only">{t("language")}</span>
      <select
        aria-label={t("language")}
        value={locale}
        onChange={(event) => changeLanguage(event.currentTarget.value)}
      >
        <option value="ja">{languageT("ja")}</option>
        <option value="en">{languageT("en")}</option>
        <option value="zh">{languageT("zh")}</option>
      </select>
    </label>
  );
}
