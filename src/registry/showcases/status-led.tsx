import { StatusLed } from "@/registry/ui/status-led";
export function Preview() {
  return (
    <div className="flex gap-5">
      <StatusLed status="online" pulse label="online" />
      <StatusLed status="warning" label="warning" />
      <StatusLed status="error" label="error" />
    </div>
  );
}
export const usage = `import { StatusLed } from "@/components/neoncite/status-led";

export function Demo() {
  return (
    <div className="flex gap-5">
      <StatusLed status="online" pulse label="online" />
      <StatusLed status="warning" label="warning" />
      <StatusLed status="error" label="error" />
    </div>
  );
}
`;
