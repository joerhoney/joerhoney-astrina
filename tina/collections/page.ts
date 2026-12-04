import type { Collection, Template, TinaField } from "tinacms";

/*
  Pages are built from blocks. Hero blocks at the top of the list render
  above the page's <main> (like the old <Page hero={…}>); everything else
  renders inside it. Block components: src/components/blocks/.

  "Layout classes" fields hold the site's utility classes (layer-skew,
  layer-cta, pb-md, mt-tilt-half…). Leave them empty for each block's default.
*/

const layout = (fallback: string): TinaField[] => [
  { type: "string", name: "className", label: "Layout classes", description: `Default: ${fallback}` },
  { type: "string", name: "sectionId", label: "Anchor ID (for #links)" },
];
const text = (name: string, label: string): TinaField => ({ type: "rich-text", name, label });
const str = (name: string, label: string, extra: Partial<TinaField> = {}): TinaField =>
  ({ type: "string", name, label, ...extra }) as TinaField;
const img = (name = "image", label = "Image"): TinaField[] => [
  { type: "image", name, label },
  { type: "string", name: `${name}Alt`, label: `${label} alt text` },
];
const titled = (prefix: string, key: string) => ({
  itemProps: (item: any) => ({ label: item?.[key] ? `${prefix}  ${item[key]}` : prefix }),
});
const workRef: TinaField = { type: "reference", name: "work", label: "Work entry", collections: ["work"] };

// ── Heroes ─────────────────────────────────────────────────────────────────
const homeHero: Template = {
  name: "homeHero",
  label: "▲ Hero: Home",
  ui: titled("▲ Home hero", "heading"),
  fields: [
    ...img("portrait", "Portrait"),
    str("heading", "Heading"),
    { ...text("body", "Text"), description: "Type {{years}} for years since 2006." } as TinaField,
    str("jumpTo", "Arrow jumps to (anchor ID)"),
  ],
};
const doorHero: Template = {
  name: "doorHero",
  label: "▲ Hero: Door (Creative / Developer)",
  ui: titled("▲ Door hero", "title"),
  fields: [
    str("title", "Title"),
    str("door", "Colour scheme", { options: ["creative", "developer", "freelance"] }),
    str("glyph", "Text-art letter", { options: ["creative", "developer"] }),
    ...img("image", "Illustration"),
  ],
};
const freelanceHero: Template = {
  name: "freelanceHero",
  label: "▲ Hero: Solutions",
  ui: titled("▲ Solutions hero", "hook"),
  fields: [
    str("h1", "Main heading (H1, for search)"),
    str("hook", "Hook (big line)"),
    str("h2", "Subheading (H2)"),
    str("promises", "Promises", { list: true }),
    str("button", "Button label"),
    str("buttonLink", "Button link", { description: "Default: #contact" }),
    str("link", "Secondary link label"),
    str("linkTarget", "Secondary link target", { description: "Default: #work" }),
    ...img("image", "Art"),
  ],
};
const simpleHero: Template = {
  name: "simpleHero",
  label: "▲ Hero: Simple",
  ui: titled("▲ Hero", "title"),
  fields: [str("title", "Title"), ...img("image", "Background image")],
};

// ── Sections ───────────────────────────────────────────────────────────────
const buttons: TinaField = {
  type: "object", name: "buttons", label: "Buttons", list: true,
  ui: titled("Button", "label"),
  fields: [str("label", "Label"), str("link", "Link")],
};

const prose: Template = {
  name: "prose",
  label: "☰ Text",
  ui: titled("☰", "heading"),
  fields: [
    str("heading", "Heading"),
    { type: "boolean", name: "tilt", label: "Tilted heading" },
    text("body", "Text"),
    buttons,
    ...img("image", "Portrait"),
    str("imageClass", "Portrait classes"),
    ...layout("alignable pb-md"),
    str("articleClass", "Article classes (e.g. self-center)"),
    str("textClass", "Text wrapper classes"),
  ],
};

const columns: Template = {
  name: "columns",
  label: "▥ Columns",
  ui: titled("▥", "heading"),
  fields: [
    str("heading", "Heading"),
    { type: "boolean", name: "tiltItems", label: "Tilted column headings" },
    {
      type: "object", name: "items", label: "Columns", list: true,
      ui: titled("Column", "title"),
      fields: [
        str("title", "Title"),
        text("body", "Text"),
        str("buttonLabel", "Button label"),
        str("buttonLink", "Button link"),
        str("anchor", "Anchor ID"),
      ],
    },
    ...img("image", "Portrait"),
    str("imageClass", "Portrait classes", { description: "Default: portrait translucent" }),
    ...layout("alignable pt-md"),
    str("columnsClass", "Columns classes", { description: "Default: columns-few columns-few--tilt pb-md" }),
  ],
};

const split: Template = {
  name: "split",
  label: "◧ Split (two doors)",
  ui: { itemProps: () => ({ label: "◧ Split" }) },
  fields: [
    {
      type: "object", name: "halves", label: "Halves (two)", list: true,
      ui: titled("Half", "heading"),
      fields: [
        str("heading", "Heading"),
        text("text", "Text"),
        str("button", "Button label"),
        str("link", "Button link"),
        ...img("image", "Image"),
        str("position", "Image position (CSS object-position)"),
        str("anchor", "Anchor ID"),
        { type: "boolean", name: "arrow", label: "Hand-drawn arrow" },
      ],
    },
    ...layout("mt-tilt-half"),
  ],
};

const contact: Template = {
  name: "contact",
  label: "✉ Contact",
  ui: titled("✉", "heading"),
  fields: [
    str("heading", "Heading"),
    text("body", "Text"),
    { type: "boolean", name: "signoff", label: "End with :j" },
    str("button", "Button label", { description: "Default: Email Me" }),
    str("subject", "Email subject", { description: "Default: General Inquiry" }),
    {
      type: "object", name: "pulls", label: "Side notes", list: true,
      ui: titled("Note", "title"),
      fields: [str("title", "Title"), str("text", "Text", { ui: { component: "textarea" } })],
    },
    ...img("image", "Portrait"),
    ...layout("layer-skew layer-cta pb-sm"),
  ],
};

const skills: Template = {
  name: "skills",
  label: "★ Skills",
  ui: titled("★", "heading"),
  fields: [
    str("heading", "Heading"),
    text("intro", "Intro"),
    {
      type: "object", name: "featured", label: "Featured skills", list: true,
      ui: titled("★", "name"),
      fields: [str("name", "Skill"), str("note", "Note")],
    },
    str("othersLabel", "Label for the rest", { description: "Default: Also:" }),
    str("others", "Other skills", { list: true }),
    ...layout("alignable pb-md pt-sm"),
  ],
};

const work: Template = {
  name: "work",
  label: "▣ Work cards",
  ui: titled("▣", "heading"),
  fields: [
    str("heading", "Heading"),
    text("intro", "Intro"),
    { type: "boolean", name: "spaceFirst", label: "Extra space above the first card" },
    {
      type: "object", name: "items", label: "Cards", list: true,
      templates: [
        {
          name: "card",
          label: "Card",
          ui: { itemProps: (item: any) => ({ label: `▣ ${item?.work?.split("/").pop()?.replace(/\.md$/, "") ?? "Card"}` }) },
          fields: [workRef],
        },
        {
          name: "group",
          label: "Group of entries",
          ui: titled("▤", "title"),
          fields: [
            str("title", "Title"),
            str("desc", "One-line summary"),
            text("body", "Text"),
            str("skills", "Skills", { list: true }),
            { type: "object", name: "works", label: "Entries", list: true, fields: [workRef] },
          ],
        },
      ],
    },
    ...layout("alignable layer-skew layer-tint1"),
  ],
};

const reel: Template = {
  name: "reel",
  label: "▶ Animation reel",
  ui: titled("▶", "heading"),
  fields: [
    str("heading", "Heading"),
    text("body", "Text"),
    ...img("sprite", "Animated image"),
    ...img("frames", "Frames image"),
    ...layout("alignable layer-skew layer-tint3"),
  ],
};

const num = (name: string, label: string): TinaField => ({ type: "number", name, label });
const artScene: Template = {
  name: "artScene",
  label: "⛰ Art parallax",
  ui: titled("⛰", "heading"),
  fields: [
    str("heading", "Heading"),
    text("body", "Text"),
    num("endAt", "Pan ends when the last character's right edge reaches (% of width)"),
    {
      type: "object", name: "pieces", label: "Pieces (back to front)", list: true,
      ui: titled("◆", "alt"),
      fields: [
        { type: "image", name: "src", label: "Image" },
        str("alt", "Alt text"),
        num("depth", "Depth (0 = front; further back pans slower)"),
        num("x", "x: left edge at settle (% of scene height)"),
        num("y", "y: from top"),
        num("h", "h: height"),
        num("w", "w: width (only for the pan's end)"),
        num("still", "Still-panorama position"),
      ],
    },
    ...layout("mb-tilt"),
  ],
};

const listItems = (label: string): TinaField => ({
  type: "object", name: "items", label, list: true,
  ui: titled("•", "title"),
  fields: [str("title", "Title"), str("text", "Text", { ui: { component: "textarea" } })],
});
const benefits: Template = {
  name: "benefits",
  label: "✦ Benefits band",
  ui: titled("✦", "heading"),
  fields: [str("heading", "Heading"), str("stars", "Stars line"), listItems("Benefits"), ...layout("half2 layer-skew text-color1 freelance-benefits")],
};
const steps: Template = {
  name: "steps",
  label: "1. Steps",
  ui: titled("1.", "heading"),
  fields: [str("heading", "Heading"), listItems("Steps"), ...layout("alignable layer-skew layer-tint1 pt-sm pb-md jump-target")],
};
const workList: Template = {
  name: "workList",
  label: "▦ Work list (compact)",
  ui: titled("▦", "heading"),
  fields: [
    str("heading", "Heading"),
    {
      type: "object", name: "items", label: "Entries", list: true,
      fields: [workRef, str("text", "Text (default: the entry's summary)")],
    },
    ...layout("alignable pt-sm pb-md jump-target"),
  ],
};
const spacer: Template = {
  name: "spacer",
  label: "▁ Spacer band",
  ui: { itemProps: () => ({ label: "▁ Spacer" }) },
  fields: [str("className", "Layout classes", { description: "Default: alignable mt-tilt layer-tint3" })],
};

export const page: Collection = {
  name: "page",
  label: "Pages",
  path: "src/content/page",
  format: "md",
  ui: {
    router: ({ document }) => {
      const f = document._sys.filename;
      return f === "home" ? "/" : f === "not-found" ? "/404" : `/${f}`;
    },
  },
  fields: [
    str("title", "Title (browser tab / search)", { isTitle: true, required: true }),
    str("fullTitle", "Full title override", { description: "Replaces “Title | :joe rhoney”" }),
    str("description", "Meta description", { ui: { component: "textarea" } }),
    str("keywords", "Meta keywords"),
    { type: "boolean", name: "hideNav", label: "Hide the nav" },
    { type: "boolean", name: "hideScheme", label: "Hide the light/dark picker" },
    { type: "boolean", name: "hideProfiles", label: "Hide “Find me on”" },
    {
      type: "object", name: "blocks", label: "Page Sections", list: true,
      templates: [
        homeHero, doorHero, freelanceHero, simpleHero,
        prose, columns, split, contact, skills, work, reel, artScene,
        benefits, steps, workList, spacer,
      ],
    },
  ],
};
