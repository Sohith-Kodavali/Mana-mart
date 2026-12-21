import { defineType, defineField, defineArrayMember } from "sanity";
import { HomeIcon } from "@sanity/icons/Home";
import { CogIcon } from "@sanity/icons/Cog";
import { PackageIcon } from "@sanity/icons/Package";
import { PlayIcon } from "@sanity/icons/Play";
import { defaultHome, defaultSettings } from "./defaults";

const shortText = (name: string, max = 100) =>
  defineField({
    name,
    type: "string",
    validation: (rule) => rule.required().max(max),
  });
const paragraph = (name: string) =>
  defineField({
    name,
    type: "text",
    rows: 3,
    validation: (rule) => rule.required().max(700),
  });
const headingFields = [
  shortText("eyebrow"),
  shortText("title", 80),
  shortText("emphasis", 80),
];
const photo = (name: string) =>
  defineField({
    name,
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Alternative text",
        type: "string",
        validation: (rule) => rule.required().max(180),
      }),
    ],
  });

export const siteSettings = defineType({
  name: "siteSettings",
  type: "document",
  icon: CogIcon,
  initialValue: defaultSettings,
  fields: [
    shortText("brandName", 32),
    shortText("tagline", 60),
    shortText("announcement", 150),
    paragraph("footerMessage"),
    shortText("footerNote", 150),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});

export const homePage = defineType({
  name: "homePage",
  type: "document",
  icon: HomeIcon,
  initialValue: defaultHome,
  groups: [
    { name: "hero", title: "Introduction", default: true },
    { name: "shop", title: "Products" },
    { name: "story", title: "Our story" },
    { name: "monthly", title: "Monthly plan" },
    { name: "faq", title: "FAQs" },
    { name: "videos", title: "Videos" },
    { name: "closing", title: "Closing" },
  ],
  fields: [
    defineField({
      name: "hero",
      type: "object",
      group: "hero",
      fields: [
        shortText("eyebrow"),
        defineField({
          name: "title",
          type: "text",
          rows: 2,
          description: "Use a line break to split the introduction heading.",
          validation: (rule) => rule.required().max(80),
        }),
        shortText("emphasis", 50),
        paragraph("description"),
        shortText("buttonLabel", 40),
        shortText("footnote", 100),
        shortText("footnoteEmphasis", 100),
        shortText("imageCaption", 100),
        photo("image"),
      ],
    }),
    defineField({
      name: "shop",
      type: "object",
      group: "shop",
      fields: [...headingFields, paragraph("description")],
    }),
    defineField({
      name: "story",
      type: "object",
      group: "story",
      fields: [
        ...headingFields,
        paragraph("description"),
        defineField({
          name: "points",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              fields: [shortText("title"), paragraph("text")],
            }),
          ],
          validation: (rule) => rule.min(1).max(5),
        }),
      ],
    }),
    defineField({
      name: "monthly",
      type: "object",
      group: "monthly",
      description:
        "This is marketing copy only. Pricing, discounts and plan operations are managed separately.",
      fields: [
        ...headingFields,
        paragraph("description"),
        shortText("buttonLabel", 40),
      ],
    }),
    defineField({
      name: "faq",
      type: "object",
      group: "faq",
      fields: [
        ...headingFields,
        defineField({
          name: "items",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              fields: [shortText("question", 180), paragraph("answer")],
            }),
          ],
          validation: (rule) => rule.min(1).max(20),
        }),
      ],
    }),
    defineField({
      name: "videos",
      type: "object",
      group: "videos",
      description: "Add the actual clips in Trust Videos in the left menu.",
      fields: [shortText("title", 100), paragraph("description")],
    }),
    defineField({
      name: "closing",
      type: "object",
      group: "closing",
      fields: [shortText("title", 120), shortText("buttonLabel", 40)],
    }),
  ],
  preview: { prepare: () => ({ title: "Homepage" }) },
});

export const productContent = defineType({
  name: "productContent",
  type: "document",
  icon: PackageIcon,
  description:
    "Descriptions and photography only. Names, prices, sizes, inventory and orders stay in Supabase.",
  fields: [
    defineField({
      name: "productId",
      title: "Supabase product ID",
      type: "string",
      description:
        "Match the product ID in Supabase, such as groundnut. Do not change it when editing the description.",
      validation: (rule) => rule.required().regex(/^[a-z][a-z0-9-]*$/),
    }),
    shortText("note", 180),
    paragraph("description"),
    paragraph("allergenNote"),
    photo("image"),
  ],
  preview: { select: { title: "productId", subtitle: "note", media: "image" } },
});

export const trustVideo = defineType({
  name: "trustVideo",
  type: "document",
  icon: PlayIcon,
  initialValue: { visible: true, sortOrder: 0 },
  fields: [
    shortText("title", 120),
    paragraph("caption"),
    defineField({
      name: "videoFile",
      type: "file",
      options: { accept: "video/mp4,video/webm" },
      description:
        "Upload an optimized MP4 or WebM, or supply a direct video URL below.",
    }),
    defineField({
      name: "videoUrl",
      type: "url",
      description:
        "Direct HTTPS MP4/WebM URL, not an Instagram/YouTube page link.",
      validation: (rule) => rule.uri({ scheme: ["https"] }),
    }),
    photo("poster"),
    defineField({
      name: "captionsFile",
      type: "file",
      options: { accept: ".vtt,text/vtt" },
      description: "Optional English WebVTT subtitles.",
    }),
    defineField({ name: "visible", type: "boolean" }),
    defineField({
      name: "sortOrder",
      type: "number",
      validation: (rule) => rule.integer().min(0),
    }),
  ],
  validation: (rule) =>
    rule.custom((value) =>
      value?.videoFile || value?.videoUrl
        ? true
        : "Upload a video file or provide a direct video URL.",
    ),
  preview: { select: { title: "title", media: "poster" } },
});

export const schemaTypes = [siteSettings, homePage, productContent, trustVideo];
