import { defineConfig } from "tinacms";
import { page } from "./collections/page";
import { blog } from "./collections/blog";
import { work } from "./collections/work";
import { projects } from "./collections/projects";
import { installDarkMode } from "./darkMode";

export default defineConfig({
  branch:
    process.env.TINA_BRANCH || process.env.CF_PAGES_BRANCH || "main",
  clientId: process.env.TINA_CLIENT_ID || "local",
  token: process.env.TINA_TOKEN || "local",
  build: { outputFolder: "admin", publicFolder: "public" },
  media: { tina: { mediaRoot: "uploads", publicFolder: "public", static: false } },
  schema: { collections: [page, blog, work, projects] },
  // Runs in the admin page: follow the OS light/dark setting (see darkMode.ts).
  cmsCallback: (cms) => {
    installDarkMode();
    return cms;
  },
});
