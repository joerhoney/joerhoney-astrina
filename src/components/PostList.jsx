import React from "react";
import Footer from "./Footer.jsx";
import Nav from "./Nav.jsx";
import Scheme from "./Scheme.jsx";
import dateFormat from "../utils/dateFormat.js";

/**
 * Blog / Projects index: a heading and a list of linked entries.
 * items: [{ href, title, published, description, image, imageAlt }]
 */
const PostList = ({ heading, items, navItems }) => (
  <>
    <Scheme />
    <Nav items={navItems} />
    <main className="blog">
      <h1 className="h1 square">{heading}</h1>
      {items.map((item) => (
        <article key={item.href}>
          <a className="post-link" href={item.href}>
            <h2 className="post-title tilt">{item.title}</h2>
            <p className="post-date">{dateFormat(item.published)}</p>
            <p className="post-desc">{item.description}</p>
            {item.image && <img alt={item.imageAlt ?? ""} loading="lazy" src={item.image} />}
          </a>
        </article>
      ))}
    </main>
    <Footer />
  </>
);

export default PostList;
