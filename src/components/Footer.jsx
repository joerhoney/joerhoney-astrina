import React from "react";

const Footer = () => (
  <footer>
    <div className="footer__inner">
      <p className="copyright">
        &copy;{new Date().getFullYear()} Joe Rhoney.
        <br />
        Proudly built with Astro + TinaCMS.
      </p>
    </div>
  </footer>
);

export default Footer;
