import { LatencyIndicator } from "@/registry/ui/latency-indicator";
export function Preview() {
  return <LatencyIndicator value={84} />;
}
export const usage = `import { LatencyIndicator } from "@/components/neoncite/latency-indicator";

export function Demo() {
  return <LatencyIndicator value={84} />;
}
`;
