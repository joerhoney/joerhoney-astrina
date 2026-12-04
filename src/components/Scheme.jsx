import React from "react";

// Light / auto / dark picker. The CSS reads the checked radio with :has()
// (see src/styles/base/_colors.scss); src/scripts/site.js remembers it.
const schemes = [
  { value: "light", title: "Light color scheme", label: "Light color scheme" },
  {
    value: "auto",
    title: "Your default color scheme",
    label: "Auto color scheme",
  },
  { value: "dark", title: "Dark color scheme", label: "Dark color scheme" },
];

const Scheme = ({ style }) => {
  return (
    <fieldset id="color-scheme" className="color-scheme" style={style}>
      {schemes.map(({ value, title, label }) => (
        <label
          key={value}
          className={`${value}-scheme-icon`}
          htmlFor={`${value}-scheme`}
          title={title}
        >
          <input
            aria-label={label}
            name="color-scheme"
            id={`${value}-scheme`}
            type="radio"
            value={value}
          />
        </label>
      ))}
    </fieldset>
  );
};

export default Scheme;
