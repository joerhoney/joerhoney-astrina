import React from "react";
import { tinaField, useTina } from "tinacms/dist/react";
import PageShell from "../../src/components/PageShell.jsx";
import Hero from "../../src/components/Hero.jsx";
import ContactSection from "../../src/components/ContactSection.jsx";
import Markdown from "../../src/components/Markdown.jsx";
import Tags from "../../src/components/Tags.jsx";
import Button from "../../src/components/Button.jsx";
import Icon from "../../src/components/Icon.jsx";
import dateFormat from "../../src/utils/dateFormat.js";

const Shot = ({ img, alt, caption, className, field }) => (
  <figure className={`showcase-shot ${className ?? ""}`} data-tina-field={field}>
    <img alt={alt ?? ""} loading="lazy" src={img} />
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
);

const Showcase = ({ work }) => {
  const shots = [
    ...(work.feat2img ? [{ img: work.feat2img, alt: work.feat2alt, field: tinaField(work, "feat2img") }] : []),
    ...(work.gallery ?? []).map((g) => ({ ...g, field: tinaField(g) })),
  ];
  return (
    <PageShell hero={<Hero title={work.title} className="showcase-hero" />}>
      {work.feat1img && (
        <section className="alignable showcase-lead">
          <Shot img={work.feat1img} alt={work.feat1alt} className="showcase-shot--lead" field={tinaField(work, "feat1img")} />
        </section>
      )}
      <section className="alignable pb-md">
        <article>
          {work.description && (
            <p className="showcase-desc" data-tina-field={tinaField(work, "description")}>{work.description}</p>
          )}
          {(work.client || work.role || work.published) && (
            <dl className="showcase-facts">
              {work.client && <div><dt>Client</dt><dd>{work.client}</dd></div>}
              {work.role && <div><dt>Role</dt><dd>{work.role}</dd></div>}
              {work.published && <div><dt>Launched</dt><dd>{dateFormat(work.published)}</dd></div>}
            </dl>
          )}
          <div className="text" data-tina-field={tinaField(work, "body")}>
            <Markdown content={work.body} />
          </div>
          <Tags items={work.skills} />
          {work.link && (
            <Button className="self-left" href={work.link}>{work.linkText || "See Project"}</Button>
          )}
        </article>
      </section>
      {shots.length > 0 && (
        <section className="alignable layer-skew layer-tint1 pb-md showcase-gallery">
          {shots.map((shot, i) => (
            <Shot key={shot.img} {...shot} className={i % 2 ? "showcase-shot--flip" : ""} />
          ))}
        </section>
      )}
      <ContactSection
        heading="Like What You See?"
        className="layer-skew layer-cta pb-sm mt-tilt-half"
        subject={`Project like ${work.title}`}
      >
        <p className="text">
          I can build something like this for you too. Tell me about your
          project, or see more of my work on the&nbsp;
          <a href="/developer/">developer</a> and&nbsp;
          <a href="/creative/">creative</a> pages.
        </p>
      </ContactSection>
    </PageShell>
  );
};

const fixed = { display: "block", color: "unset", position: "fixed", top: "20px", left: "20px", zIndex: 10 };
const controls = { width: "max-content", margin: "auto", position: "fixed", bottom: "132px", left: "16px", right: "16px", zIndex: 4 };

const Compare = ({ work }) => (
  <>
    <div className="details">
      <div className="details__inner">
        <h1 data-tina-field={tinaField(work, "title")}>{work.title}</h1>
        <div className="details__content">
          <div className="content" data-tina-field={tinaField(work, "body")}>
            <Markdown content={work.body} />
          </div>
          <Tags items={work.skills} />
          {work.link && <Button href={work.link}>{work.linkText || "See Project"}</Button>}
        </div>
      </div>
    </div>
    <a href="/developer/" data-back title="Return to previous page" className="faint" style={fixed}>
      <Icon name="ArrowBack" label={false} style={{ fontSize: "72px" }} />
    </a>
    <section className="compare-view">
      <div className="compare-view__controls multibutton" style={controls}>
        <div className="compare-view__before-button multibutton__button" title={work.feat1tip} tabIndex={1}>
          {work.feat1btn || "Before"}
        </div>
        <div className="compare-view__before-both multibutton__button" title={work.bothdesc} tabIndex={2}>
          {work.bothtext || "Compare"}
        </div>
        <div className="compare-view__after-button multibutton__button" title={work.feat2tip} tabIndex={3}>
          {work.feat2btn || "After"}
        </div>
      </div>
      <div className="compare-view__before" id="before" data-tina-field={tinaField(work, "feat1img")}>
        <img alt={work.feat1alt} loading="lazy" src={work.feat1img} />
      </div>
      <div className="compare-view__after" id="after" data-tina-field={tinaField(work, "feat2img")}>
        <img alt={work.feat2alt} loading="lazy" src={work.feat2img} />
      </div>
    </section>
  </>
);

/** /work/<slug>: Showcase or Compare layout, chosen by the entry's type. */
const Work = (props) => {
  const { data } = useTina(props);
  const work = data.work;
  return work.type === "compare" ? <Compare work={work} /> : <Showcase work={work} />;
};

export default Work;
