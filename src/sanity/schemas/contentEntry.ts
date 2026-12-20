import { defineArrayMember, defineField, defineType } from "sanity";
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
      name: "meta",
      title: "Category label",
      type: "localizedString",
    }),
    defineField({
      name: "priceLabel",
      title: "Price label",
      type: "localizedString",
    }),
    defineField({
      name: "price",
      title: "Price (include currency and unit)",
      type: "localizedString",
    }),
    defineField({
      name: "specs",
      title: "Specifications",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "localizedString",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "value",
              title: "Value",
              type: "localizedString",
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "images",
      title: "Images by language",
      type: "localizedImages",
    }),
    defineField({
      name: "gallery",
      title: "Additional cuisine photos",
      description:
        "Optional ordered photos displayed with the cover image in the cuisine gallery.",
      type: "array",
      hidden: ({ parent }) => parent?.category !== "cuisine",
      of: [defineArrayMember({ type: "localizedImages" })],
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
