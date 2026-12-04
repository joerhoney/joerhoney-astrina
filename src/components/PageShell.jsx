import React from "react";
import Footer from "./Footer.jsx";
import Nav from "./Nav.jsx";
import Profiles from "./Profiles.jsx";
import Scheme from "./Scheme.jsx";

/**
 * Site chrome around a page's sections (mirrors the Gatsby <Page> layout).
 *
 * hero      Rendered before <main>.
 * nav       false hides the nav; navItems overrides its links ("none" = logo only).
 * scheme    false hides the light/dark picker.
 * profiles  false hides the closing "Find me on:" block.
 */
const PageShell = ({
  children,
  className,
  hero,
  id,
  nav,
  navItems,
  profiles = true,
  scheme,
}) => (
  <>
    {hero}
    <main id={id} className={className}>
      {scheme !== false && <Scheme />}
      {nav !== false && <Nav items={navItems} />}
      {children}
      {profiles && (
        <section className="alignable">
          <Profiles className="article reveal-child-b self-center" />
        </section>
      )}
    </main>
    <Footer />
  </>
);

export default PageShell;
