// Site-wide behaviour. Page blocks are static HTML in production (React only
// hydrates inside Tina's editor), so anything interactive attaches here, on
// every page load including client-side route swaps.
import { installShutter } from "../motion/shutter.js";
import startGradientField from "../motion/gradientField.js";

let stops = [];

function initScheme() {
  let saved = "auto";
  try {
    saved = localStorage.getItem("colorScheme") ?? "auto";
  } catch (e) {}
  const input = document.getElementById(`${saved}-scheme`);
  if (input) input.checked = true;
  document.querySelectorAll('input[name="color-scheme"]').forEach((el) =>
    el.addEventListener("change", (event) => {
      try {
        localStorage.setItem("colorScheme", event.target.value);
      } catch (e) {}
    }),
  );
}

function initGradientFields() {
  document
    .querySelectorAll("canvas.glyph-hero__field")
    .forEach((canvas) => stops.push(startGradientField(canvas)));
}

installShutter();

// Links marked data-back go back in history when the visitor came from this
// site, and otherwise follow their href.
document.addEventListener("click", (event) => {
  const link = event.target.closest && event.target.closest("a[data-back]");
  if (!link) return;
  let sameSite = false;
  try {
    sameSite = new URL(document.referrer).origin === location.origin;
  } catch (e) {}
  if (sameSite && history.length > 1) {
    event.preventDefault();
    history.back();
  }
}, true);

document.addEventListener("astro:before-swap", () => {
  stops.forEach((stop) => stop && stop());
  stops = [];
});

// Art parallax tuner: only on a local server (pnpm dev / preview) or inside
// Tina's visual editor (an iframe). Checked at runtime rather than with
// import.meta.env.DEV, which `tinacms dev -c "astro build"` sets to true. The
// dynamic import keeps the tuner out of visitors' downloads.
async function initTuner() {
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  const editing = local || window.self !== window.top;
  if (!editing || !document.querySelector(".art-parallax")) return;
  const { default: mountTuners } = await import("../motion/mountTuner.jsx");
  stops.push(mountTuners());
}

document.addEventListener("astro:page-load", () => {
  initScheme();
  initGradientFields();
  initTuner();
});
