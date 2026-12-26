import { TimePicker } from "@/registry/ui/time-picker";
export function Preview() {
  return <TimePicker aria-label="Start time" defaultValue="14:30" />;
}
export const usage = `import { TimePicker } from "@/components/neoncite/time-picker";

export function Demo() {
  return <TimePicker aria-label="Start time" defaultValue="14:30" />;
}
`;
