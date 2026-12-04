import React from "react";
import { tinaField } from "tinacms/dist/react";
import HeroHome from "../HeroHome.jsx";
import GlyphHero from "../GlyphHero.jsx";
import Hero from "../Hero.jsx";
import Scheme from "../Scheme.jsx";
import Icon from "../Icon.jsx";
import Markdown from "../Markdown.jsx";
import { creativeGlyph, developerGlyph } from "../../data/glyphs.js";

const glyphs = { creative: creativeGlyph, developer: developerGlyph };

/** Home: the big text-art "J", then the hello article (portrait, copy, jump arrow). */
const HomeHero = ({ block }) => (
  <>
    <HeroHome>
      <div className="subhero">
        <article data-tina-field={tinaField(block)}>
          {block.portrait && (
            <img
              alt={block.portraitAlt ?? ""}
              className="self-right translucent"
              height="290"
              loading="lazy"
              src={block.portrait}
              style={{ maxWidth: "240px", marginBottom: "-80px", marginTop: "20px" }}
              width="240"
            />
          )}
          {block.heading && (
            <h2 className="tilt" style={{ paddingTop: "0" }} data-tina-field={tinaField(block, "heading")}>
              {block.heading}
            </h2>
          )}
          <div data-tina-field={tinaField(block, "body")}>
            <Markdown content={block.body} />
          </div>
          {block.jumpTo && (
            <a
              href={`#${block.jumpTo}`}
              title="Jump down"
              style={{ display: "block", margin: "auto", width: "72px" }}
            >
              <Icon name="ArrowDown" label={false} style={{ fontSize: "72px" }} />
            </a>
          )}
        </article>
      </div>
    </HeroHome>
    <Scheme style={{ transform: "translate(-10vw, -60px)" }} />
  </>
);

/** Creative / Developer door: printed glyph, illustration, WebGPU field. */
const DoorHero = ({ block }) => (
  <GlyphHero
    door={block.door || "developer"}
    title={block.title}
    rows={glyphs[block.glyph]}
    img={block.image}
    alt={block.imageAlt ?? ""}
  />
);

/** Solutions hero: headline copy beside the storefront art. */
const FreelanceHero = ({ block }) => (
  <GlyphHero door="freelance">
    <div className="hire-hero" data-tina-field={tinaField(block)}>
      <div className="hire-hero__words">
        <h1 className="hire-hero__h1" style={{ "--row": 0 }}>{block.h1}</h1>
        <p className="hire-hero__hook" style={{ "--row": 1 }}>{block.hook}</p>
        <h2 className="hire-hero__h2" style={{ "--row": 2 }}>{block.h2}</h2>
        {block.promises?.length > 0 && (
          <ul className="hire-hero__promises" style={{ "--row": 3 }}>
            {block.promises.map((p) => <li key={p}>{p}</li>)}
          </ul>
        )}
        <p className="hire-hero__actions" style={{ "--row": 4 }}>
          {block.button && <a className="button" href={block.buttonLink || "#contact"}>{block.button}</a>}
          {block.link && <a className="hire-hero__more" href={block.linkTarget || "#work"}>{block.link}</a>}
        </p>
      </div>
      {block.image && (
        <div className="hire-hero__stage">
          <img className="hire-hero__art" src={block.image} alt={block.imageAlt ?? ""} />
        </div>
      )}
    </div>
  </GlyphHero>
);

/** Plain tilted band with the page title. */
const SimpleHero = ({ block }) => (
  <Hero title={block.title} img={block.image} alt={block.imageAlt ?? ""} />
);

export const heroes = {
  PageBlocksHomeHero: HomeHero,
  PageBlocksDoorHero: DoorHero,
  PageBlocksFreelanceHero: FreelanceHero,
  PageBlocksSimpleHero: SimpleHero,
};
