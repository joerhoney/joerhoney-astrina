import React from "react";

/**
 * Door hero: a letterform printed from words (see src/content/glyphs.js),
 * the door's illustration behind it, its name across it, and a WebGPU
 * gradient field behind everything (CSS gradient when WebGPU is missing).
 *
 * The gradient field is started by src/scripts/site.js (blocks are static
 * HTML in production, so no React effects run there).
 *
 * On arrival the glyph prints row by row (each row slides in from the
 * left). The title uses the site's heading slant. As the page scrolls, the
 * glyph and the illustration drift down at different speeds.
 *
 *   <Page hero={<GlyphHero door="developer" title="developer" rows={developerGlyph} img={dragon} />}>
 *
 * Without rows or a title, it's just the backdrop (field, colours, height):
 * its children lay out the hero themselves (e.g. the freelance page).
 */
const GlyphHero = ({ door, title, rows, img, alt = "", children }) => {
  return (
    <section className={`glyph-hero glyph-hero--${door}`}>
      <canvas className="glyph-hero__field" aria-hidden="true" />
      {img && <img className="glyph-hero__art" src={img} alt={alt} />}
      {rows ? (
        <pre className="glyph-hero__glyph" aria-hidden="true">
          {rows.map((row, i) => (
            <span key={i} style={{ "--row": i }}>
              {row || " "}
            </span>
          ))}
        </pre>
      ) : (
        children
      )}
      {title && <h1 className="glyph-hero__title">{title}</h1>}
    </section>
  );
};

export default GlyphHero;
