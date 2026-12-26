import { Input } from "@/registry/ui/input";

export const usage = `import { Input } from "@/components/neoncite/input"

export function Demo() {
  return <Input aria-label="Hostname" placeholder="hostname.local" />
}`;

export function Preview() {
  return (
    <div className="w-[280px]">
      <Input aria-label="Hostname" placeholder="hostname.local" />
    </div>
  );
}
