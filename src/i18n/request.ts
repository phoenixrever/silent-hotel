import { getRequestConfig } from "next-intl/server";
import { isAppLocale, routing } from "./routing";

const messageLoaders = {
  ja: () => import("../../messages/ja.json"),
  en: () => import("../../messages/en.json"),
  zh: () => import("../../messages/zh.json"),
};

export default getRequestConfig(async ({ requestLocale }) => {
  const requestedLocale = await requestLocale;
  const locale =
    requestedLocale && isAppLocale(requestedLocale)
      ? requestedLocale
      : routing.defaultLocale;

  return {
    locale,
    messages: (await messageLoaders[locale]()).default,
  };
});
