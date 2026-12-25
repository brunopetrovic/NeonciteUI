import { MetricGrid } from "@/registry/ui/metric-grid";
import { SparklineMetric } from "@/registry/ui/sparkline-metric";
export function Preview() {
  return (
    <MetricGrid className="w-[520px] max-w-full grid-cols-1 lg:grid-cols-2">
      <SparklineMetric label="RPS" value="14k" data={[4, 6, 5, 8, 10]} />
      <SparklineMetric
        label="Errors"
        value="0.4%"
        data={[2, 1, 3, 1, 1]}
        accent="var(--neon-red)"
      />
    </MetricGrid>
  );
}
export const usage = `import { MetricGrid } from "@/components/neoncite/metric-grid";
import { SparklineMetric } from "@/components/neoncite/sparkline-metric";

export function Demo() {
  return (
    <MetricGrid className="w-[520px] max-w-full grid-cols-1 lg:grid-cols-2">
      <SparklineMetric label="RPS" value="14k" data={[4, 6, 5, 8, 10]} />
      <SparklineMetric
        label="Errors"
        value="0.4%"
        data={[2, 1, 3, 1, 1]}
        accent="var(--neon-red)"
      />
    </MetricGrid>
  );
}
`;
