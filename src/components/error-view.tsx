"use client";

import { useEffect } from "react";
import type { AppLocale } from "@/i18n/routing";

const copy: Record<
  AppLocale,
  { kicker: string; title: string; description: string; retry: string }
> = {
  ja: {
    kicker: "Error",
    title: "ページの読み込みに失敗しました",
    description:
      "一時的な問題が発生した可能性があります。しばらくしてから再度お試しください。",
    retry: "再読み込みする",
  },
  en: {
    kicker: "Error",
    title: "Something went wrong",
    description:
      "A temporary error occurred while loading this page. Please try again.",
    retry: "Try again",
  },
  zh: {
    kicker: "Error",
    title: "页面加载失败",
    description: "加载页面时出现临时问题，请稍后重试。",
    retry: "重新加载",
  },
};

export function ErrorView({
  locale,
  error,
  retry,
}: {
  locale: AppLocale;
  error: unknown;
  retry: () => void;
}) {
  const text = copy[locale];

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="content-page">
      <header className="page-hero section-shell">
        <div>
          <p className="section-kicker">{text.kicker}</p>
          <h1>{text.title}</h1>
          <p className="page-intro">{text.description}</p>
          <div className="mt-8">
            <button type="button" className="form-submit" onClick={retry}>
              {text.retry}
            </button>
          </div>
        </div>
      </header>
    </main>
  );
}
