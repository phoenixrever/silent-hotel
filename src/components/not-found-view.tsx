import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";

const copy: Record<
  AppLocale,
  { kicker: string; title: string; description: string; cta: string }
> = {
  ja: {
    kicker: "404",
    title: "ページが見つかりません",
    description:
      "お探しのページは移動または削除された可能性があります。トップページよりご案内をご覧ください。",
    cta: "トップページへ戻る",
  },
  en: {
    kicker: "404",
    title: "Page not found",
    description:
      "The page you are looking for may have moved or been removed. Please return to the home page.",
    cta: "Back to home",
  },
  zh: {
    kicker: "404",
    title: "未找到页面",
    description: "您访问的页面可能已移动或删除，请返回首页继续浏览。",
    cta: "返回首页",
  },
};

export function NotFoundView({ locale }: { locale: AppLocale }) {
  const text = copy[locale];

  return (
    <main id="main" className="content-page">
      <header className="page-hero section-shell">
        <div>
          <p className="section-kicker">{text.kicker}</p>
          <h1>{text.title}</h1>
          <p className="page-intro">{text.description}</p>
          <p className="mt-8">
            <Link className="text-link" href="/">
              {text.cta}
            </Link>
          </p>
        </div>
      </header>
    </main>
  );
}
