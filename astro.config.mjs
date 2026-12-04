// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import tinaDirective from "./astro-tina-directive/register";
import fixMissingBlocks from "./fix-missing-blocks.mjs";

export default defineConfig({
  site: process.env.SITE_URL || "https://joerhoney.com",
  trailingSlash: "ignore",
  integrations: [mdx(), sitemap(), react(), tinaDirective(), fixMissingBlocks()],
  redirects: {
    "/story": "/blog/journey-of-an-artist/",
    "/artist": "/creative/",
  },
});
