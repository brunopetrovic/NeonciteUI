import { cn } from "../lib/utils";
export function DistributionPlot({
  label,
  samples,
  bins = 16,
  unit = "",
  className,
}: {
  label: string;
  samples: number[];
  bins?: number;
  unit?: string;
  className?: string;
}) {
  const sorted = samples.filter(Number.isFinite).sort((a, b) => a - b);
  if (!sorted.length) return <p className={className}>No samples</p>;
  const low = sorted[0],
    high = sorted[sorted.length - 1];
  const mid = Math.floor(sorted.length / 2);
  const median = sorted.length % 2 ? sorted[mid] : (sorted[mid] + sorted[mid - 1]) / 2;
  const count = low === high ? 1 : Math.max(2, Math.min(48, Math.floor(bins)));
  const totals = Array<number>(count).fill(0);
  const ratio = (n: number) => (low === high ? 0.5 : (n - low) / (high - low));
  for (const n of sorted) totals[Math.min(count - 1, Math.floor(ratio(n) * count))]++;
  const peak = Math.max(...totals);
  return (
    <figure className={cn("grid gap-2 text-xs", className)}>
      <figcaption className="flex justify-between">
        {label}
        <span className="font-mono text-neon-yellow">
          Median {median}
          {unit}
        </span>
      </figcaption>
      <div
        dir="ltr"
        role="img"
        aria-label={label + ", counts from low to high: " + totals.join(", ")}
        className="relative flex h-28 items-end justify-center gap-0.5 border-b border-hairline"
      >
        {totals.map((n, i) => (
          <div
            key={i}
            title={n + " samples"}
            className="max-w-8 flex-1 rounded-t-sm bg-linear-to-t from-neon-blue/30 to-neon-cyan"
            style={{ height: (n / peak) * 100 + "%" }}
          />
        ))}
        <div
          className="absolute inset-y-0 border-s border-dashed border-neon-yellow"
          style={{ left: ratio(median) * 100 + "%" }}
        />
      </div>
      <div dir="ltr" className="flex justify-between font-mono text-muted-foreground">
        <span>
          {low}
          {unit}
        </span>
        <span>{sorted.length} samples</span>
        <span>
          {high}
          {unit}
        </span>
      </div>
    </figure>
  );
}
