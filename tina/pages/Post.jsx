import React from "react";
import { tinaField, useTina } from "tinacms/dist/react";
import PageShell from "../../src/components/PageShell.jsx";
import Hero from "../../src/components/Hero.jsx";
import ContactSection from "../../src/components/ContactSection.jsx";
import Markdown from "../../src/components/Markdown.jsx";
import dateFormat from "../../src/utils/dateFormat.js";

export const blogNav = {
  Blog: "/blog",
  Dev: "/developer",
  Art: "/creative",
  Contact: "#contact",
};

const Post = (props) => {
  const { data } = useTina(props);
  const post = data.blog;
  return (
    <PageShell
      hero={<Hero title={post.title} img={post.image} alt={post.imageAlt} variant="post" />}
      navItems={blogNav}
    >
      <section className="alignable pb-sm">
        <article>
          <p className="date" data-tina-field={tinaField(post, "published")}>
            Published: {dateFormat(post.published)}
          </p>
          <div data-tina-field={tinaField(post, "body")}>
            <Markdown content={post.body} />
          </div>
        </article>
      </section>
      <ContactSection className="layer-skew layer-cta pb-sm mt-tilt-half">
        <p>
          Whether you need help building something or you just want to
          connect... well I want to connect, so drop me an email!
        </p>
      </ContactSection>
    </PageShell>
  );
};

export default Post;
