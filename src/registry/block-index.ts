import blocks from "./blocks.json";

export const BLOCKS = blocks;
export type BlockMetadata = (typeof BLOCKS)[number];

export function getBlock(slug: string) {
  return BLOCKS.find((block) => block.slug === slug);
}
