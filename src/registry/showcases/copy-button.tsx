import { CopyButton } from "@/registry/ui/copy-button";
export function Preview() {
  return <CopyButton value="npx neoncite add button" />;
}
export const usage = `import { CopyButton } from "@/components/neoncite/copy-button";

export function Demo() {
  return <CopyButton value="npx neoncite add button" />;
}
`;
