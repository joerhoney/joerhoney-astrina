import React from "react";
// Components

const defaultItems = {
  Creative: "/creative",
  Developer: "/developer",
  Freelance: "/solutions",
  Contact: "#contact",
};

/**
 * items: { Label: "/path" } to override the links, or "none" for logo only.
 */
const Nav = ({ items = defaultItems }) => {
  const links = items === "none" ? {} : items;
  return (
    <nav className="nav">
      <div className="group">
        <a href="/" className="logo">
          :j
        </a>
        <ul>
          {Object.entries(links).map(([label, to]) => (
            <li key={label}>
              <a className="nav-link" href={to}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Nav;
