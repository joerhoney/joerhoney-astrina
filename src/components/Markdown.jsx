import React from "react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import Prism from "prismjs";
import "prismjs/components/prism-markup-templating.js";
import "prismjs/components/prism-bash.js";
import "prismjs/components/prism-jsx.js";
import "prismjs/components/prism-json.js";
import "prismjs/components/prism-php.js";
import "prismjs/components/prism-scss.js";
import "prismjs/components/prism-graphql.js";

// Code blocks are highlighted while rendering (the old site did this at
// build time with gatsby-remark-prismjs), so production needs no JS for it.
const CodeBlock = ({ lang, value }) => {
  const language = lang && Prism.languages[lang] ? lang : null;
  const cls = `language-${lang || "text"}`;
  return (
    <pre className={cls}>
      {language ? (
        <code
          className={cls}
          dangerouslySetInnerHTML={{
            __html: Prism.highlight(value ?? "", Prism.languages[language], language),
          }}
        />
      ) : (
        <code className={cls}>{value}</code>
      )}
    </pre>
  );
};

const components = { code_block: CodeBlock };

// Text tokens editors can type in rich text: {{years}} = years since 2006.
const tokens = {
  years: () =>
    String(Math.round((Date.now() - Date.UTC(2006, 0, 1)) / 31557600000)),
};
const fillTokens = (node) => {
  if (!node || typeof node !== "object") return node;
  if (Array.isArray(node)) return node.map(fillTokens);
  const out = { ...node };
  if (typeof out.text === "string")
    out.text = out.text.replace(/\{\{(\w+)\}\}/g, (m, k) => (tokens[k] ? tokens[k]() : m));
  if (out.children) out.children = fillTokens(out.children);
  return out;
};

/** Renders a Tina rich-text field. */
const Markdown = ({ content }) =>
  content ? <TinaMarkdown content={fillTokens(content)} components={components} /> : null;

export default Markdown;
