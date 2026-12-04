// Server-side helpers for reading Tina content in Astro pages.
import client from "../../tina/__generated__/client";

/** Every document node in a collection, e.g. all("blog"). */
export async function all(collection) {
  const res = await client.queries[`${collection}Connection`]({ first: 500 });
  return res.data[`${collection}Connection`].edges.map((e) => e.node);
}

/** Newest first, drafts removed. */
export const published = (nodes) =>
  nodes
    .filter((n) => !n.draft)
    .sort((a, b) => new Date(b.published ?? 0) - new Date(a.published ?? 0));

export { client };

/** Drafts get pages only in `astro dev` (never in any build, even build:local). */
export const showDrafts = !process.argv.includes("build") && import.meta.env.DEV;
