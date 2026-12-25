import { ActivityHeatmap } from "@/registry/ui/activity-heatmap";

export function Preview() {
  const data = Array.from({ length: 105 }, (_, i) => ({
    label: "Day " + (i + 1),
    value: Math.round((1 + Math.sin(i * 0.22)) * Math.abs(Math.cos(i * 13)) * 8),
  }));
  return <ActivityHeatmap className="w-80 max-w-full" label="Demo builds" data={data} />;
}

export const usage = `import { ActivityHeatmap } from "@/components/neoncite/activity-heatmap";

export function Demo() {
  const data = Array.from({ length: 105 }, (_, i) => ({
    label: "Day " + (i + 1),
    value: Math.round((1 + Math.sin(i * 0.22)) * Math.abs(Math.cos(i * 13)) * 8),
  }));
  return <ActivityHeatmap className="w-80 max-w-full" label="Demo builds" data={data} />;
}
`;
