import { cn } from "../lib/utils";
export function BulletChart({
  label,
  value,
  target,
  max = 100,
  unit = "",
  lowerIsBetter = false,
  className,
}: {
  label: string;
  value: number;
  target: number;
  max?: number;
  unit?: string;
  lowerIsBetter?: boolean;
  className?: string;
}) {
  const percent = (n: number) => Math.min(100, Math.max(0, (n / (max > 0 ? max : 1)) * 100)) + "%";
  const meets = lowerIsBetter ? value <= target : value >= target;
  return (
    <figure className={cn("grid gap-2 text-sm", className)}>
      <figcaption className="flex items-center justify-between gap-2">
        {label}
        <span className="font-mono">
          {value}
          {unit}
        </span>
      </figcaption>
      <div
        aria-hidden
        className="relative flex h-7 items-center rounded-md bg-[linear-gradient(to_right,var(--surface-3)_50%,var(--hairline)_50%_80%,var(--hairline-strong)_80%)] rtl:bg-[linear-gradient(to_left,var(--surface-3)_50%,var(--hairline)_50%_80%,var(--hairline-strong)_80%)]"
      >
        <div
          className={cn(
            "h-2.5 rounded-e-sm motion-safe:transition-[width]",
            meets ? "bg-neon-green" : "bg-neon-yellow",
          )}
          style={{ width: percent(value) }}
        />
        <div
          className="absolute h-full w-0.5 bg-foreground ring-1 ring-surface-0"
          style={{ insetInlineStart: percent(target) }}
        />
      </div>
      <div className="flex justify-between font-mono text-xs text-muted-foreground">
        <span>{meets ? "On target" : "Off target"}</span>
        <span>
          Goal {target}
          {unit}
        </span>
      </div>
    </figure>
  );
}
