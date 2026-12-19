import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Hotel information",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Hotel name",
      type: "localizedString",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "introduction",
      title: "Introduction",
      type: "localizedText",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "address",
      title: "Address",
      type: "localizedString",
    }),
    defineField({
      name: "phone",
      title: "Telephone",
      type: "localizedString",
    }),
    defineField({
      name: "reservationUrls",
      title: "External reservation URLs",
      type: "localizedUrls",
    }),
  ],
  preview: {
    select: {
      title: "name.ja",
    },
  },
});
