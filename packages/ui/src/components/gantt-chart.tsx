import { cn } from "../lib/utils";
export function GanttChart({
  label,
  tasks,
  format = String,
  className,
}: {
  label: string;
  tasks: { label: string; start: number; end: number; progress?: number }[];
  format?: (n: number) => string;
  className?: string;
}) {
  const low = tasks.reduce((min, t) => Math.min(min, t.start), Infinity);
  const high = tasks.reduce((max, t) => Math.max(max, t.end), -Infinity);
  const span = Math.max(high - low, Number.EPSILON);
  return (
    <figure className={cn("grid gap-2 text-xs", className)}>
      <figcaption className="font-semibold">{label}</figcaption>
      {!tasks.length ? (
        <p>No tasks</p>
      ) : (
        <div className="ms-[30%] flex justify-between font-mono text-muted-foreground">
          <span>{format(low)}</span>
          <span>{format(high)}</span>
        </div>
      )}
      {tasks.map(({ label, start, end, progress = 0 }, i) => {
        const pct = Math.min(100, Math.max(progress, 0));
        const caption = format(start) + " – " + format(end) + ", " + pct + "%";
        return (
          <div key={i} title={caption} className="grid grid-cols-[30%_1fr] items-center">
            <span className="truncate pe-2">
              {label}
              <span className="sr-only"> {caption}</span>
            </span>
            <div
              aria-hidden
              className="relative h-6 border-e border-hairline bg-[linear-gradient(to_right,var(--hairline)_1px,transparent_1px)] bg-size-[20%_100%]"
            >
              <div
                className="absolute h-full overflow-hidden rounded-md border border-current bg-current/10"
                style={{
                  color: "var(--chart-" + (1 + (i % 5)) + ")",
                  insetInlineStart: ((start - low) / span) * 100 + "%",
                  width: (Math.max(0, end - start) / span) * 100 + "%",
                }}
              >
                <div className="h-full bg-current/60" style={{ width: pct + "%" }} />
              </div>
            </div>
          </div>
        );
      })}
    </figure>
  );
}
