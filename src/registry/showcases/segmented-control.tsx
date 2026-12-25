import { SegmentedControl } from "@/registry/ui/segmented-control";

export function Preview() {
  return (
    <SegmentedControl
      label="Time range"
      name="range"
      defaultValue="week"
      options={[
        { label: "Day", value: "day" },
        { label: "Week", value: "week" },
        { label: "Month", value: "month" },
      ]}
    />
  );
}

export const usage = `import { SegmentedControl } from "@/components/neoncite/segmented-control";

export function Demo() {
  return (
    <SegmentedControl
      label="Time range"
      name="range"
      defaultValue="week"
      options={[
        { label: "Day", value: "day" },
        { label: "Week", value: "week" },
        { label: "Month", value: "month" },
      ]}
    />
  );
}
`;
