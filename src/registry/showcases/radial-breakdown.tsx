import { RadialBreakdown } from "@/registry/ui/radial-breakdown";

export function Preview() {
  return (
    <RadialBreakdown
      className="w-84 max-w-full"
      label="Demo GB"
      data={[
        { label: "Assets", value: 260 },
        { label: "Backups", value: 175 },
        { label: "Logs", value: 65 },
      ]}
    />
  );
}

export const usage = `import { RadialBreakdown } from "@/components/neoncite/radial-breakdown";

export function Demo() {
  return (
    <RadialBreakdown
      className="w-84 max-w-full"
      label="Demo GB"
      data={[
        { label: "Assets", value: 260 },
        { label: "Backups", value: 175 },
        { label: "Logs", value: 65 },
      ]}
    />
  );
}
`;
