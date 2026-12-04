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

document.addEventListener("astro:before-swap", () => {
  stops.forEach((stop) => stop && stop());
  stops = [];
});

document.addEventListener("astro:page-load", () => {
  initScheme();
  initGradientFields();
});
