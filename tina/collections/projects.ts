import type { Collection } from "tinacms";

// Side projects: listed on /projects, each linking out to the project itself.
export const projects: Collection = {
  name: "projects",
  label: "Projects",
  path: "src/content/projects",
  format: "md",
  ui: { router: () => "/projects" },
  defaultItem: () => ({ published: new Date().toISOString(), draft: true }),
  fields: [
    { type: "string", name: "title", label: "Title", isTitle: true, required: true },
    { type: "string", name: "description", label: "Description", ui: { component: "textarea" } },
    { type: "datetime", name: "published", label: "Published" },
    { type: "boolean", name: "draft", label: "Draft (hidden from the site)" },
    { type: "string", name: "link", label: "Project URL" },
    { type: "image", name: "image", label: "Screenshot" },
    { type: "string", name: "imageAlt", label: "Screenshot alt text" },
    { type: "rich-text", name: "body", label: "Notes (not shown yet)", isBody: true },
  ],
};
