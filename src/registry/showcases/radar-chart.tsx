import { RadarChart } from "@/registry/ui/radar-chart";

export function Preview() {
  return (
    <RadarChart
      className="max-w-80"
      label="Build scores"
      data={[
        { label: "Speed", value: 96 },
        { label: "Size", value: 71 },
        { label: "Quality", value: 84 },
        { label: "Tests", value: 64 },
        { label: "SEO", value: 91 },
      ]}
    />
  );
}

export const usage = `import { RadarChart } from "@/components/neoncite/radar-chart";

export function Demo() {
  return (
    <RadarChart
      className="max-w-80"
      label="Build scores"
      data={[
        { label: "Speed", value: 96 },
        { label: "Size", value: 71 },
        { label: "Quality", value: 84 },
        { label: "Tests", value: 64 },
        { label: "SEO", value: 91 },
      ]}
    />
  );
}
`;
