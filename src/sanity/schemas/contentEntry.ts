import { defineField, defineType } from "sanity";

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
          { title: "Onsen", value: "onsen" },
          { title: "Guest rooms", value: "rooms" },
          { title: "Cuisine", value: "cuisine" },
          { title: "Facilities", value: "facilities" },
          { title: "Access information", value: "access" },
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
