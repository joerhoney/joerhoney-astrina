import type { Collection } from "tinacms";

export const blog: Collection = {
  name: "blog",
  label: "Blog",
  path: "src/content/blog",
  format: "md",
  ui: { router: ({ document }) => `/blog/${document._sys.filename}` },
  defaultItem: () => ({ published: new Date().toISOString(), draft: true }),
  fields: [
    { type: "string", name: "title", label: "Title", isTitle: true, required: true },
    { type: "string", name: "description", label: "Description", ui: { component: "textarea" } },
    { type: "datetime", name: "published", label: "Published" },
    { type: "boolean", name: "draft", label: "Draft (hidden from the site)" },
    { type: "image", name: "image", label: "Featured image" },
    { type: "string", name: "imageAlt", label: "Featured image alt text" },
    { type: "rich-text", name: "body", label: "Body", isBody: true },
  ],
};
