import { NumberField } from "@/registry/ui/number-field";
export function Preview() {
  return <NumberField aria-label="Instances" defaultValue={3} min={1} max={10} />;
}
export const usage = `import { NumberField } from "@/components/neoncite/number-field";

export function Demo() {
  return <NumberField aria-label="Instances" defaultValue={3} min={1} max={10} />;
}
`;
