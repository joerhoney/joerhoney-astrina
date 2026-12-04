import type { Collection } from "tinacms";

export const page: Collection = {
  name: "page",
  label: "Pages",
  path: "src/content/page",
  format: "mdx",
  ui: {
    router: ({ document }) =>
      document._sys.filename === "home" ? "/" : `/${document._sys.filename}`,
  },
  fields: [
    { type: "string", name: "title", label: "Title", isTitle: true, required: true },
    { type: "string", name: "description", label: "Meta Description", ui: { component: "textarea" } },
    { type: "object", name: "blocks", label: "Page Sections", list: true, templates: [
      { name: "text", label: "Text", fields: [{ type: "rich-text", name: "body", label: "Body" }] },
    ] },
    { type: "rich-text", name: "body", label: "Body", isBody: true },
  ],
};
