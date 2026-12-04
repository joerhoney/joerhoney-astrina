# joerhoney.com (Astrina)

Astro 5 + TinaCMS 3. Static site; pages are edited in Tina's visual editor.

## Commands

| Command            | What it does                                                                                           |
| ------------------ | ------------------------------------------------------------------------------------------------------ |
| `pnpm dev`         | Tina (local mode) + Astro dev server. Site: http://localhost:4321, editor: http://localhost:4321/admin |
| `pnpm build`       | Production build (needs Tina Cloud env vars, below) → `dist/`                                          |
| `pnpm build:local` | Build against local content, no Tina Cloud needed (for checking builds)                                |
| `pnpm preview`     | Serve `dist/`                                                                                          |

## Where things live

- `src/content/` — all content (markdown). `page/` = page sections (blocks), plus `blog/`, `work/`, `projects/`.
- `tina/collections/` — the Tina schema. `page.ts` holds every block template.
- `tina/pages/` — Tina-aware React views (`Page`, `Post`, `Work`). They hydrate only inside the editor; visitors get static HTML.
- `src/components/blocks/` — the block components (heroes + sections).
- `src/scripts/site.js` — all client behaviour (colour-scheme memory, WebGPU gradient field, shutter page transition, art parallax tuner loader). Anything interactive must live here, not in React effects.
- `src/styles/` — SCSS, carried over from the Gatsby site.

## Content notes

- **Work** entries have a type: `showcase` / `compare` get a `/work/<slug>` page; `card` has no page (its card links to the live site). Pages show cards by referencing entries in a "Work cards" block.
- Rich-text fields accept `{{years}}` (years since 2006).
- Drafts (`draft: true`) appear only in `pnpm dev`.

## Art parallax tuner

On the Creative page, click a piece of art to tune it. It loads only on localhost or inside Tina's editor, never for visitors. "Copy changes" copies the changed values; enter them in Tina (Creative → Art parallax → Pieces).

## Tina dark mode

The admin follows the OS light/dark setting. Tina has no theme support, so
`tina/darkMode.ts` (run from `cmsCallback` in `tina/config.ts`) rewrites every
colour in Tina's CSS as `light-dark(original, dark)` using one lightness rule,
without targeting class names. To force a theme, run
`localStorage.tinaTheme = "dark"` (or `"light"`) in the admin's console and
reload.

## Deploying (Cloudflare Pages)

- Build command `pnpm build`, output directory `dist`.
- Env vars: `TINA_CLIENT_ID`, `TINA_TOKEN` (from a Tina Cloud project connected to this repo), optionally `TINA_BRANCH` and `SITE_URL`.
- Redirects: `public/_redirects`.

## Maintenance note

`patches/@tinacms__cli@4.0.5.patch` makes the Tina CLI pass relative query globs, because the project path contains a space ("Joe Rhoney") and graphql-tools rejects such paths. If the CLI is upgraded, check whether the patch is still needed (it can be dropped if the folder has no spaces).
