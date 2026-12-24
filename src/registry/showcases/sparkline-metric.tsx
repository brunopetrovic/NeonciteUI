import { SparklineMetric } from "@/registry/ui/sparkline-metric";
export function Preview() {
  return (
    <SparklineMetric
      className="w-72"
      label="Requests/s"
      value="14.2k"
      delta="+8.4%"
      data={[8, 12, 9, 15, 18, 16, 24, 21]}
    />
  );
}
export const usage = `import { SparklineMetric } from "@/components/neoncite/sparkline-metric";

export function Demo() {
  return (
    <SparklineMetric
      className="w-72"
      label="Requests/s"
      value="14.2k"
      delta="+8.4%"
      data={[8, 12, 9, 15, 18, 16, 24, 21]}
    />
  );
}
`;
