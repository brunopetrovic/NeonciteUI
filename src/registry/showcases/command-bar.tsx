import { CommandBar } from "@/registry/ui/command-bar";
export function Preview() {
  return <CommandBar className="w-80">Search deployments, logs, and commands…</CommandBar>;
}
export const usage = `import { CommandBar } from "@/components/neoncite/command-bar";

export function Demo() {
  return (
    <CommandBar className="w-80">Search deployments, logs, and commands…</CommandBar>
  );
}
`;
