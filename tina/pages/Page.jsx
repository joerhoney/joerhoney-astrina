import React from "react";
import { useTina } from "tinacms/dist/react";
import PageShell from "../../src/components/PageShell.jsx";
import { heroes } from "../../src/components/blocks/heroes.jsx";
import { sections } from "../../src/components/blocks/sections.jsx";

const render = (map) => (block, i) => {
  const Block = map[block.__typename];
  if (!Block) return null;
  return (
    <React.Fragment key={i}>
      <Block block={block} />
    </React.Fragment>
  );
};

/** A page from the Pages collection: leading hero blocks, then sections. */
const TinaPage = (props) => {
  const { data } = useTina(props);
  const page = data.page;
  const blocks = (page.blocks ?? []).filter(Boolean);
  const firstSection = blocks.findIndex((b) => !heroes[b.__typename]);
  const heroBlocks = firstSection === -1 ? blocks : blocks.slice(0, firstSection);
  const rest = firstSection === -1 ? [] : blocks.slice(firstSection);
  return (
    <PageShell
      hero={heroBlocks.length ? heroBlocks.map(render(heroes)) : null}
      nav={!page.hideNav}
      scheme={!page.hideScheme}
      profiles={!page.hideProfiles}
    >
      {rest.map(render({ ...sections, ...heroes }))}
    </PageShell>
  );
};

export default TinaPage;
