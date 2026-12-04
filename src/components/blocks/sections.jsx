import React from "react";
import { tinaField } from "tinacms/dist/react";
import Markdown from "../Markdown.jsx";
import Button from "../Button.jsx";
import ContactSection from "../ContactSection.jsx";
import Tags from "../Tags.jsx";
import Collection from "../Collection.jsx";
import Showcase from "../Showcase.jsx";
import { Half, Split } from "../Split.jsx";
import ArtParallax from "../ArtParallax.jsx";

/*
  Page sections. Each takes { block } (a Tina block) and keeps the class
  names the Gatsby site used, so the existing styles apply. Most blocks have
  a "className" field for the section's layout classes (layer-skew,
  pb-md, …); the content files hold the values each page used.
*/

const Portrait = ({ block, className = "portrait translucent" }) =>
  block.image ? (
    <img
      alt={block.imageAlt ?? ""}
      className={block.imageClass || className}
      data-tina-field={tinaField(block, "image")}
      height="290"
      loading="lazy"
      src={block.image}
      width="240"
    />
  ) : null;

const Buttons = ({ items }) =>
  items?.length ? (
    <p>
      {items.map((b) => (
        // Plain links: <Button> holds a <div>, which can't sit in a <p>.
        <a className="button" href={b.link} key={b.link + b.label}>
          {b.label}
        </a>
      ))}
    </p>
  ) : null;

/** Heading + rich text (+ buttons, optional portrait). */
const Prose = ({ block }) => (
  <section className={block.className || "alignable pb-md"} id={block.sectionId || undefined}>
    <article className={block.articleClass || undefined} data-tina-field={tinaField(block)}>
      {block.heading && <h2 className={block.tilt ? "tilt" : undefined}>{block.heading}</h2>}
      {/* Unwrapped unless it has classes: the heading tilts when a <p> follows it. */}
      {block.textClass ? (
        <div className={block.textClass}>
          <Markdown content={block.body} />
        </div>
      ) : (
        <Markdown content={block.body} />
      )}
      <Buttons items={block.buttons} />
    </article>
    <Portrait block={block} />
  </section>
);

/** Heading + a row of tilted columns (roles, services, links…). */
const Columns = ({ block }) => (
  <section
    className={block.className || "alignable pt-md"}
    id={block.sectionId || undefined}
    style={block.image ? { position: "relative" } : undefined}
  >
    {block.heading && (
      <div className="article">
        <h2 className="tilt" data-tina-field={tinaField(block, "heading")}>{block.heading}</h2>
      </div>
    )}
    <div className={block.columnsClass || "columns-few columns-few--tilt pb-md"}>
      {block.items?.map((item, i) => (
        <div
          className={item.anchor ? "column jump-target" : "column"}
          id={item.anchor || undefined}
          key={i}
          data-tina-field={tinaField(item)}
        >
          <h3 className={block.tiltItems ? "tilt" : undefined}>{item.title}</h3>
          <Markdown content={item.body} />
          {item.buttonLabel && <Button href={item.buttonLink}>{item.buttonLabel}</Button>}
        </div>
      ))}
    </div>
    <Portrait block={block} />
  </section>
);

/** Home: the dragon split between two doors. */
const SplitBlock = ({ block }) => (
  <Split className={block.className || "mt-tilt-half"} id={block.sectionId || "question"}>
    {block.halves?.map((h, i) => (
      <Half
        key={i}
        alt={h.imageAlt}
        button={h.button}
        className={`half${i + 1}`}
        heading={h.heading}
        id={h.anchor || undefined}
        lift={i === 1}
        position={h.position || (i ? "top left" : "top right")}
        src={h.image}
        to={h.link}
      >
        <div style={{ maxWidth: "16.5em" }} data-tina-field={tinaField(h)}>
          <Markdown content={h.text} />
          {h.arrow && (
            <span
              className="font-handwritten with-arrow"
              style={{
                fontSize: "1.4em",
                fontWeight: "bold",
                lineHeight: "1.1",
                bottom: "-300px",
                left: "20%",
                rotate: "342deg",
                width: "85%",
              }}
            />
          )}
        </div>
      </Half>
    ))}
  </Split>
);

/** The "contact me" band that ends most pages. */
const Contact = ({ block }) => (
  <ContactSection
    heading={block.heading || "Contact Me"}
    className={block.className || "layer-skew layer-cta pb-sm"}
    subject={block.subject || "General Inquiry"}
    button={block.button || "Email Me"}
    id={block.sectionId || "contact"}
    field={tinaField(block, "body")}
    aside={
      block.image ? (
        <div className="wrapper-joe">
          <Portrait block={block} className="self-right translucent" />
        </div>
      ) : undefined
    }
  >
    {/* No wrapper: the heading tilts when a <p> directly follows it. */}
    <Markdown content={block.body} signoff={block.signoff} />
    {block.pulls?.length > 0 && (
      <div className="columns-2 pb-xs">
        {block.pulls.map((p, i) => (
          <div className="pull bg-tint1" key={i} data-tina-field={tinaField(p)}>
            <h4>{p.title}</h4>
            <p>{p.text}</p>
          </div>
        ))}
      </div>
    )}
  </ContactSection>
);

/** Skills: a few featured skills with a note each, then everything else inline. */
const Skills = ({ block }) => (
  <section className={block.className || "alignable pb-md pt-sm"} id={block.sectionId || "skills"}>
    <article className="self-center" data-tina-field={tinaField(block)}>
      {block.heading && <h2>{block.heading}</h2>}
      <Markdown content={block.intro} />
      {block.featured?.length > 0 && (
        <dl className="skill-list">
          {block.featured.map((s, i) => (
            <div key={i} data-tina-field={tinaField(s)}>
              <dt>{s.name}</dt>
              <dd>{s.note}</dd>
            </div>
          ))}
        </dl>
      )}
      {block.others?.length > 0 && (
        <p className="skill-others">
          <b>{block.othersLabel || "Also:"}</b>{" "}
          {block.others.map((s, i) => (
            <React.Fragment key={i}>
              <span className="skill-others__item">
                {s}
                {i < block.others.length - 1 && <span aria-hidden="true">{" ·"}</span>}
              </span>{" "}
            </React.Fragment>
          ))}
        </p>
      )}
    </article>
  </section>
);

/** A Work entry as a portfolio card. */
const workCard = (w, extra = {}) => {
  if (!w) return null;
  const hasPage = w.type && w.type !== "card";
  return (
    <Showcase
      key={w._sys?.filename ?? w.title}
      title={w.title}
      desc={w.summary}
      src={w.screenshot}
      alt={`Screenshot of ${w.title}.`}
      skills={w.skills}
      href={hasPage ? undefined : w.link}
      to={hasPage ? `/work/${w._sys.filename}/` : undefined}
      body={<Markdown content={w.cardBody} />}
      {...extra}
    />
  );
};

/** Portfolio: cards and card groups, each pointing at a Work entry. */
const Work = ({ block }) => (
  <section className={block.className || "alignable layer-skew layer-tint1"} id={block.sectionId || "work"}>
    <article className="self-center" data-tina-field={tinaField(block)}>
      {block.heading && <h2>{block.heading}</h2>}
      <Markdown content={block.intro} />
    </article>
    {block.items?.map((item, i) => {
      if (item.__typename?.endsWith("Group")) {
        return (
          <div key={i} data-tina-field={tinaField(item)}>
            <Collection
              title={item.title}
              desc={item.desc}
              skills={item.skills}
              body={<Markdown content={item.body} />}
            >
              {item.works?.map(({ work: w }, j) =>
                w ? (
                  <div className="card" key={j}>
                    <img alt={`Screenshot of ${w.title}.`} src={w.screenshot} />
                    <a className="button" href={`/work/${w._sys.filename}/`}>
                      See project story<span className="blinking">:</span>
                    </a>
                  </div>
                ) : null,
              )}
            </Collection>
          </div>
        );
      }
      return (
        <div key={i} data-tina-field={tinaField(item)}>
          {workCard(item.work, i === 0 && block.spaceFirst ? { styles: { marginTop: "calc(var(--unit) * 4)" } } : {})}
        </div>
      );
    })}
  </section>
);

/** Creative: looping sprite animation and its frames. */
const Reel = ({ block }) => (
  <section className={block.className || "alignable layer-skew layer-tint3"} id={block.sectionId || "animation"}>
    <article className="pb-md" data-tina-field={tinaField(block)}>
      {block.heading && <h2>{block.heading}</h2>}
      <Markdown content={block.body} />
      {block.sprite && (
        <div className="expand reel f26" style={{ height: "205px" }}>
          <img alt={block.spriteAlt ?? ""} src={block.sprite} style={{ height: "100%", width: "100%" }} />
        </div>
      )}
      {block.frames && <img alt={block.framesAlt ?? ""} className="blend-overlay pt-xs" src={block.frames} />}
    </article>
  </section>
);

/** Creative: heading + the side-scrolling art scene. */
const ArtScene = ({ block }) => (
  <section className={block.className || "mb-tilt"}>
    <div className="article pb-sm" data-tina-field={tinaField(block)}>
      {block.heading && <h2 className="tilt">{block.heading}</h2>}
      <Markdown content={block.body} />
    </div>
    <ArtParallax id={block.sectionId || "illustration"} pieces={block.pieces ?? []} endAt={block.endAt} />
  </section>
);

/** Solutions: the skewed benefits band. */
const Benefits = ({ block }) => (
  <section className={block.className || "half2 layer-skew text-color1 freelance-benefits"} data-tina-field={tinaField(block)}>
    <div className="tilted-row freelance-wide">
      <div className="freelance-flush-bottom">
        <h2 className="tilt text-left">{block.heading}</h2>
      </div>
      {block.stars && (
        <div className="freelance-flush-bottom">
          <h2 className="tilt text-color2">{block.stars}</h2>
        </div>
      )}
    </div>
    <div className="tilted-row freelance-wide">
      {block.items?.map((item, i) => (
        <div className="column freelance-flush-top" key={i}>
          <h3 className="text-color1 tilt">{item.title}</h3>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  </section>
);

/** Solutions: numbered process steps. */
const Steps = ({ block }) => (
  <section className={block.className || "alignable layer-skew layer-tint1 pt-sm pb-md jump-target"} id={block.sectionId || "process"}>
    <article data-tina-field={tinaField(block)}>
      {block.heading && <h2 className="tilt">{block.heading}</h2>}
      <ol className="freelance-steps">
        {block.items?.map((item, i) => (
          <li key={i}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ol>
    </article>
  </section>
);

/** Solutions: compact recent-work list (thumbnail, title, one line). */
const WorkList = ({ block }) => (
  <section className={block.className || "alignable pt-sm pb-md jump-target"} id={block.sectionId || "work"}>
    <div className="article">
      {block.heading && <h2 className="tilt">{block.heading}</h2>}
    </div>
    <ul className="freelance-work">
      {block.items?.map(({ work: w, text }, i) =>
        w ? (
          <li key={i}>
            <a className="freelance-work__link" href={w.type === "card" ? w.link : `/work/${w._sys.filename}/`}>
              {w.screenshot && <img alt={`Screenshot of ${w.title}.`} loading="lazy" src={w.screenshot} />}
              <h3>{w.title}</h3>
            </a>
            <p>{text || w.summary}</p>
          </li>
        ) : null,
      )}
    </ul>
  </section>
);

/** An empty band (used for the tilted ending of some pages). */
const Spacer = ({ block }) => <section className={block.className || "alignable mt-tilt layer-tint3"} />;

export const sections = {
  PageBlocksProse: Prose,
  PageBlocksColumns: Columns,
  PageBlocksSplit: SplitBlock,
  PageBlocksContact: Contact,
  PageBlocksSkills: Skills,
  PageBlocksWork: Work,
  PageBlocksReel: Reel,
  PageBlocksArtScene: ArtScene,
  PageBlocksBenefits: Benefits,
  PageBlocksSteps: Steps,
  PageBlocksWorkList: WorkList,
  PageBlocksSpacer: Spacer,
};
