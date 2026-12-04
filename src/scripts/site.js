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

document.addEventListener("astro:page-load", () => {
  initScheme();
  initGradientFields();
});
