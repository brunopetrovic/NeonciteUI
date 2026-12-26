import { cn } from "../lib/utils";
export function WaterfallChart({
  label,
  data,
  unit = "",
  className,
}: {
  label: string;
  data: { label: string; value: number }[];
  unit?: string;
  className?: string;
}) {
  let balance = 0,
    min = 0,
    max = 0;
  const steps = data.map(({ label, value }) => {
    const start = balance;
    balance += value;
    min = Math.min(min, balance);
    max = Math.max(max, balance);
    return { label, value, start, end: balance };
  });
  const scale = (value: number) => ((value - min) / (max - min || 1)) * 100 + "%";
  return (
    <figure className={cn("min-w-0 text-xs", className)}>
      <figcaption className="mb-4 flex justify-between">
        {label}
        <span className="font-mono">
          Net {balance}
          {unit}
        </span>
      </figcaption>
      {!steps.length ? (
        <p>No changes</p>
      ) : (
        <div
          role="group"
          aria-label={label + " values"}
          tabIndex={0}
          className="flex overflow-x-auto focus-visible:outline-2 focus-visible:outline-ring"
        >
          {steps.map(({ label, value, start, end }, i) => (
            <div key={i} className="min-w-14 flex-1 text-center">
              <div aria-hidden className="relative h-24 border-y border-hairline">
                <div
                  className="absolute inset-x-0 border-t border-muted-foreground/60"
                  style={{ bottom: scale(0) }}
                />
                {i < steps.length - 1 && (
                  <div
                    className="absolute start-1/2 w-full border-t border-dashed border-muted-foreground"
                    style={{ bottom: scale(end) }}
                  />
                )}
                <div
                  className={cn(
                    "absolute inset-x-[18%] min-h-px rounded-sm",
                    value < 0 ? "bg-neon-pink" : "bg-neon-green",
                  )}
                  style={{
                    bottom: scale(Math.min(start, end)),
                    height: (Math.abs(value) / (max - min || 1)) * 100 + "%",
                  }}
                />
              </div>
              <p className="mt-2 truncate text-muted-foreground" title={label}>
                {label}
              </p>
              <p className="font-mono">
                {value > 0 ? "+" : ""}
                {value}
                {unit}
              </p>
            </div>
          ))}
        </div>
      )}
    </figure>
  );
}
