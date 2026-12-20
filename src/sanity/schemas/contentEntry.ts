import { defineField, defineType } from "sanity";
import { contentPageSlugs, sitePages } from "@/lib/site-pages";

export const contentEntry = defineType({
  name: "contentEntry",
  title: "Website content",
  type: "document",
  fields: [
    defineField({
      name: "category",
      title: "Section",
      type: "string",
      options: {
        list: [
          ...contentPageSlugs.map((slug) => ({
            title: sitePages[slug].categoryTitle,
            value: slug,
          })),
          { title: "News", value: "news" },
          { title: "Promotions and events", value: "promotion" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "localizedString",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "localizedText",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "details",
      title: "Additional information",
      type: "localizedText",
    }),
    defineField({
      name: "images",
      title: "Images by language",
      type: "localizedImages",
    }),
    defineField({
      name: "slug",
      title: "Content identifier",
      type: "slug",
      options: { source: "title.ja", maxLength: 96 },
    }),
    defineField({
      name: "sortOrder",
      title: "Display order",
      type: "number",
      initialValue: 0,
      validation: (rule) => rule.integer().min(0),
    }),
  ],
  preview: {
    select: {
      title: "title.ja",
      subtitle: "category",
    },
  },
});
