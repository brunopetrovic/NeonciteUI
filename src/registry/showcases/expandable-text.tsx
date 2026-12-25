import { ExpandableText } from "@/registry/ui/expandable-text";

export function Preview() {
  return (
    <ExpandableText
      className="max-w-64"
      words={11}
      text="At dusk the observatory opens its doors and the mirrors begin to turn. Each tracks a separate point in the sky until the first stars appear."
    />
  );
}

export const usage = `import { ExpandableText } from "@/components/neoncite/expandable-text";

export function Demo() {
  return (
    <ExpandableText
      className="max-w-64"
      words={11}
      text="At dusk the observatory opens its doors and the mirrors begin to turn. Each tracks a separate point in the sky until the first stars appear."
    />
  );
}
`;
