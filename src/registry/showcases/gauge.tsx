import { Gauge } from "@/registry/ui/gauge";
export function Preview() {
  return <Gauge value={72} label="CPU" unit="%" />;
}
export const usage = `import { Gauge } from "@/components/neoncite/gauge";

export function Demo() {
  return <Gauge value={72} label="CPU" unit="%" />;
}
`;
