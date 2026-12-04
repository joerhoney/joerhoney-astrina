import React from "react";

/**
 * Side-scrolling parallax scene of the character/creature art.
 *
 * Scrolling down eases the scene to a stop and pans it sideways, then eases
 * it back into scrolling down. The motion is CSS only (scroll-driven
 * animations): see src/styles/components/_art-parallax.scss. Browsers
 * without them, and visitors who prefer reduced motion, get a still panorama
 * they can scroll sideways.
 *
 * pieces are edited in Tina (Creative page → art scene block), back to front:
 *   depth: 0 = front. Further back pans slower: speed = 100 / (100 + depth)
 *   x:     left edge when the scene settles at the top (% of scene height;
 *          negative = off-screen left)
 *   y:     distance from the top
 *   h, w:  height and width (w only works out where the pan ends)
 *   still: where it sits in the still panorama
 *
 * The tuner (src/motion/artParallaxTuner.jsx) attaches in `astro dev` and
 * inside Tina's visual editor; it reads the data-* attributes below.
 */
export const speed = (depth) => 100 / (100 + depth);
export const round = (n) => Math.round(n * 1000) / 1000;
export const defaultEndAt = 85;

// The pan ends when the right edge of the last character (depth under 500;
// the dragon, trees and sky don't count) reaches endAt % of the screen width.
export const panEndFor = (list, at = defaultEndAt) => {
  const chars = list.filter(({ depth }) => depth < 500);
  if (!chars.length) return "100cqh";
  return `max(${chars
    .map(({ depth, x, w }) => `(${round(x + w)}cqh - ${at}cqw) / ${round(speed(depth))}`)
    .join(", ")}, 100cqh)`;
};

const ArtParallax = ({ id, pieces, endAt = defaultEndAt }) => (
  <div
    className="art-parallax"
    id={id}
    data-end-at={endAt ?? defaultEndAt}
    style={{ "--pan-end": panEndFor(pieces, endAt ?? defaultEndAt) }}
  >
    <div className="art-parallax__stage">
      {pieces.map(({ src, alt, depth, x, still, y, h, w }, index) => (
        <img
          key={src + index}
          className="art-parallax__piece"
          src={src}
          alt={alt ?? ""}
          draggable="false"
          data-piece={index}
          data-depth={depth}
          data-x={x}
          data-y={y}
          data-h={h}
          data-w={w}
          data-still={still}
          style={{ "--v": round(speed(depth)), "--x": x, "--still": still, "--y": y, "--h": h }}
        />
      ))}
    </div>
  </div>
);

export default ArtParallax;
