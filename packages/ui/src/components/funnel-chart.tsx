import { cn } from "../lib/utils";
export function FunnelChart({
  label,
  data,
  relativeTo = "first",
  className,
}: {
  label: string;
  data: { label: string; value: number }[];
  relativeTo?: "first" | "previous";
  className?: string;
}) {
  const max = data.reduce((peak, d) => Math.max(peak, d.value), 1);
  return (
    <figure className={cn("grid gap-1 text-xs", className)}>
      <figcaption className="mb-2 flex justify-between">
        {label}
        <span className="text-muted-foreground">% of {relativeTo}</span>
      </figcaption>
      {!data.length && <p>No stages</p>}
      {data.map(({ label, value }, i) => {
        const base = data[relativeTo === "first" ? 0 : Math.max(i - 1, 0)].value;
        return (
          <div key={i} className="grid grid-cols-[1fr_2fr_3.5rem] items-center gap-2">
            <span className="truncate" title={label}>
              {label}
            </span>
            <div className="relative isolate grid h-8 place-items-center font-mono">
              <div
                aria-hidden
                className="absolute -z-10 h-full rounded-md border border-current bg-current/20"
                style={{
                  width: (Math.max(0, value) / max) * 100 + "%",
                  color: "var(--chart-" + (1 + (i % 5)) + ")",
                  opacity: value ? 1 : 0,
                }}
              />
              {value}
            </div>
            <span className="text-end font-mono">
              {base ? ((value / base) * 100).toFixed(1) + "%" : "—"}
            </span>
          </div>
        );
      })}
    </figure>
  );
}
