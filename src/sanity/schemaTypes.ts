import { defineType } from "sanity";
import { contentEntry } from "./schemas/contentEntry";
import { siteSettings } from "./schemas/siteSettings";

const locales = ["ja", "en", "zh"] as const;

function validateTranslations(value: unknown) {
  if (!value || typeof value !== "object") {
    return "Add Japanese, English, and Simplified Chinese translations.";
  }

  const translations = value as Record<string, unknown>;
  const missing = locales.filter(
    (locale) =>
      typeof translations[locale] !== "string" ||
      translations[locale].trim().length === 0,
  );

  return missing.length
    ? `Complete translations for: ${missing.join(", ")}.`
    : true;
}

export const schemaTypes = [
  defineType({
    name: "localizedString",
    title: "Localized text",
    type: "object",
    fields: locales.map((locale) => ({
      name: locale,
      title:
        locale === "ja"
          ? "Japanese"
          : locale === "en"
            ? "English"
            : "Simplified Chinese",
      type: "string",
    })),
    validation: (rule) => rule.custom(validateTranslations),
  }),
  defineType({
    name: "localizedText",
    title: "Localized description",
    type: "object",
    fields: locales.map((locale) => ({
      name: locale,
      title:
        locale === "ja"
          ? "Japanese"
          : locale === "en"
            ? "English"
            : "Simplified Chinese",
      type: "text",
    })),
    validation: (rule) => rule.custom(validateTranslations),
  }),
  defineType({
    name: "localizedImages",
    title: "Images by language",
    type: "object",
    fields: locales.map((locale) => ({
      name: locale,
      title:
        locale === "ja"
          ? "Japanese"
          : locale === "en"
            ? "English"
            : "Simplified Chinese",
      type: "image",
      options: { hotspot: true },
      fields: [
        {
          name: "alt",
          title: "Alternative text",
          type: "localizedString",
          validation: (rule) => rule.required(),
        },
      ],
    })),
  }),
  defineType({
    name: "localizedUrls",
    title: "Reservation URLs by language",
    type: "object",
    fields: locales.map((locale) => ({
      name: locale,
      title:
        locale === "ja"
          ? "Japanese"
          : locale === "en"
            ? "English"
            : "Simplified Chinese",
      type: "url",
      validation: (rule) => rule.uri({ scheme: ["https"] }),
    })),
  }),
  contentEntry,
  siteSettings,
];
