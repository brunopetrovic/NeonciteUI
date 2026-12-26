import { WaterfallChart } from "@/registry/ui/waterfall-chart";

export function Preview() {
  return (
    <WaterfallChart
      className="w-80 max-w-full"
      label="Team changes"
      data={[
        { label: "Jan", value: 12 },
        { label: "Feb", value: -5 },
        { label: "Mar", value: 3 },
        { label: "Apr", value: 6 },
        { label: "May", value: -2 },
      ]}
    />
  );
}

export const usage = `import { WaterfallChart } from "@/components/neoncite/waterfall-chart";

export function Demo() {
  return (
    <WaterfallChart
      className="w-80 max-w-full"
      label="Team changes"
      data={[
        { label: "Jan", value: 12 },
        { label: "Feb", value: -5 },
        { label: "Mar", value: 3 },
        { label: "Apr", value: 6 },
        { label: "May", value: -2 },
      ]}
    />
  );
}
`;
