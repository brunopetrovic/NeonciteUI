import { lazy, type ComponentType } from "react";
import blocks from "./blocks.json";

export const BLOCKS = blocks;
export type BlockMetadata = (typeof BLOCKS)[number];

const modules = import.meta.glob<Record<string, ComponentType>>([
  "../components/blocks/*.tsx",
  "!../components/blocks/Block{Frame,Preview}.tsx",
]);

export function getBlock(slug: string) {
  return BLOCKS.find((block) => block.slug === slug);
}

// Keep the component identity stable across filter and viewport changes.
const previews = new Map(
  BLOCKS.map(({ slug, source }) => [
    slug,
    lazy(async () => {
      const module = await modules[`../components/blocks/${source}`]();
      const component = module[source.replace(/\.tsx$/, "")];
      if (!component) throw new Error(`Missing preview for ${slug}`);
      return { default: component };
    }),
  ]),
);

export function getBlockPreview(slug: string) {
  return previews.get(slug);
}
