import type { Collection } from "tinacms";

/*
  Portfolio entries. Every entry can appear as a card (in a page's "Work
  cards" section). The type decides whether it also gets its own page:
    showcase  /work/<slug>: lead screenshot, facts, story, gallery
    compare   /work/<slug>: two screenshots compared (e.g. mockup vs. build)
    card      no page; the card links to the live site
*/
export const work: Collection = {
  name: "work",
  label: "Work",
  path: "src/content/work",
  format: "md",
  ui: {
    router: ({ document }) =>
      (document as any).type === "card" ? undefined : `/work/${document._sys.filename}`,
  },
  fields: [
    { type: "string", name: "title", label: "Title", isTitle: true, required: true },
    {
      type: "string", name: "type", label: "Type",
      options: [
        { value: "showcase", label: "Showcase (own page)" },
        { value: "compare", label: "Compare (own page, two screenshots)" },
        { value: "card", label: "Card only (no page)" },
      ],
    },
    { type: "string", name: "summary", label: "Card: one-line summary" },
    { type: "image", name: "screenshot", label: "Card: screenshot" },
    { type: "rich-text", name: "cardBody", label: "Card: body" },
    { type: "string", name: "skills", label: "Skills", list: true },
    { type: "string", name: "link", label: "Live site URL" },
    { type: "string", name: "linkText", label: "Live site button text" },
    { type: "string", name: "description", label: "Page: meta description", ui: { component: "textarea" } },
    { type: "datetime", name: "published", label: "Launched" },
    { type: "number", name: "weight", label: "Sort weight" },
    { type: "string", name: "client", label: "Showcase: client" },
    { type: "string", name: "role", label: "Showcase: role" },
    { type: "image", name: "ogImage", label: "Social share image" },
    { type: "image", name: "feat1img", label: "Lead / 'before' image" },
    { type: "string", name: "feat1alt", label: "Lead / 'before' alt text" },
    { type: "string", name: "feat1btn", label: "Compare: 'before' button label" },
    { type: "string", name: "feat1tip", label: "Compare: 'before' button tooltip" },
    { type: "image", name: "feat2img", label: "Second / 'after' image" },
    { type: "string", name: "feat2alt", label: "Second / 'after' alt text" },
    { type: "string", name: "feat2btn", label: "Compare: 'after' button label" },
    { type: "string", name: "feat2tip", label: "Compare: 'after' button tooltip" },
    { type: "string", name: "bothtext", label: "Compare: 'both' button label" },
    { type: "string", name: "bothdesc", label: "Compare: 'both' button tooltip" },
    {
      type: "object", name: "gallery", label: "Showcase: gallery", list: true,
      ui: { itemProps: (item) => ({ label: item?.alt || "Image" }) },
      fields: [
        { type: "image", name: "img", label: "Image" },
        { type: "string", name: "alt", label: "Alt text" },
        { type: "string", name: "caption", label: "Caption" },
      ],
    },
    { type: "rich-text", name: "body", label: "Page: story", isBody: true },
  ],
};
