import { Textarea } from "@/registry/ui/textarea";

export const usage = `import { Textarea } from "@/components/neoncite/textarea"

export function Demo() {
  return <Textarea aria-label="Description" placeholder="// systemd unit description" />
}`;

export function Preview() {
  return (
    <div className="w-[300px]">
      <Textarea aria-label="Description" placeholder="// systemd unit description" />
    </div>
  );
}
