import { Kbd } from "@/registry/ui/kbd";
export function Preview() {
  return (
    <div className="flex items-center gap-1">
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </div>
  );
}
export const usage = `import { Kbd } from "@/components/neoncite/kbd";

export function Demo() {
  return (
    <div className="flex items-center gap-1">
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </div>
  );
}
`;
