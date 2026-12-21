"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { presentationTool, defineLocations } from "sanity/presentation";
import { projectId, dataset } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schema";

const singletons = new Set(["siteSettings", "homePage"]);
export default defineConfig({
  name: "default",
  title: "Mana Mart content",
  projectId,
  dataset,
  basePath: "/studio",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Website content")
          .items([
            S.listItem()
              .title("Homepage")
              .child(
                S.document().schemaType("homePage").documentId("homePage"),
              ),
            S.listItem()
              .title("Site settings")
              .child(
                S.document()
                  .schemaType("siteSettings")
                  .documentId("siteSettings"),
              ),
            S.divider(),
            S.documentTypeListItem("productContent").title(
              "Product descriptions & photos",
            ),
            S.documentTypeListItem("trustVideo").title("Trust videos"),
          ]),
    }),
    presentationTool({
      previewUrl: {
        initial: "/",
        previewMode: {
          enable: "/api/draft-mode/enable",
          disable: "/api/draft-mode/disable",
        },
      },
      resolve: {
        locations: {
          homePage: defineLocations({
            select: { title: "hero.title" },
            resolve: () => ({ locations: [{ title: "Homepage", href: "/" }] }),
          }),
          siteSettings: defineLocations({
            select: { title: "brandName" },
            resolve: () => ({
              locations: [{ title: "Storefront", href: "/" }],
            }),
          }),
          productContent: defineLocations({
            select: { title: "productId" },
            resolve: () => ({
              locations: [{ title: "Products", href: "/#shop" }],
            }),
          }),
          trustVideo: defineLocations({
            select: { title: "title" },
            resolve: () => ({
              locations: [{ title: "Trust videos", href: "/#videos" }],
            }),
          }),
        },
      },
    }),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter((template) => !singletons.has(template.schemaType)),
  },
  document: {
    actions: (actions, context) =>
      singletons.has(context.schemaType)
        ? actions.filter(
            (action) =>
              action.action !== "delete" &&
              action.action !== "duplicate" &&
              action.action !== "unpublish",
          )
        : actions,
  },
});
