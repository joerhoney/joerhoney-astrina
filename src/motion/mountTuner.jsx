// Mounts the art parallax tuner into every scene on the page. Imported
// dynamically (dev / Tina editor only), so it is never part of a visitor's load.
import React from "react";
import { createRoot } from "react-dom/client";
import Tuner from "./ArtParallaxTuner.jsx";
import { panEndFor, round, speed } from "../components/ArtParallax.jsx";

export default function mountTuners() {
  const roots = [];
  document.querySelectorAll(".art-parallax").forEach((scene) => {
    if (scene.dataset.tuned) return;
    scene.dataset.tuned = "";
    const pieces = [...scene.querySelectorAll(".art-parallax__piece")].map((img) => ({
      src: img.getAttribute("src"),
      depth: +img.dataset.depth,
      x: +img.dataset.x,
      y: +img.dataset.y,
      h: +img.dataset.h,
      w: +img.dataset.w,
      still: +img.dataset.still,
    }));
    const host = document.createElement("div");
    host.dataset.tunerHost = "";
    // Outside the scene: in Tina's editor the scene is a hydrated React tree.
    document.body.append(host);
    const root = createRoot(host);
    root.render(
      <Tuner
        scene={scene}
        pieces={pieces}
        endAt={+scene.dataset.endAt || 85}
        panEndFor={panEndFor}
        speed={speed}
        round={round}
      />,
    );
    roots.push(() => {
      root.unmount();
      host.remove();
      delete scene.dataset.tuned;
    });
  });
  return () => roots.forEach((stop) => stop());
}
