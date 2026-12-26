import { cn } from "../lib/utils";
export function ContributionRing({
  label,
  value,
  max = 100,
  previous,
  thickness = 9,
  className,
}: {
  label: string;
  value: number;
  max?: number;
  previous?: number;
  thickness?: number;
  className?: string;
}) {
  const width = Math.min(14, Math.max(3, thickness));
  const pct = (n: number) => (max > 0 ? Math.max(0, Math.min(n / max, 1)) * 100 : 0);
  return (
    <figure className={cn("relative grid size-44 place-items-center", className)}>
      <svg
        aria-hidden
        viewBox="0 0 128 128"
        className="absolute inset-0 size-full -rotate-90 fill-none"
      >
        {Array.from({ length: 40 }, (_, i) => (
          <path
            key={i}
            d={i % 10 ? "M124 64h2" : "M122 64h5"}
            transform={"rotate(" + i * 9 + " 64 64)"}
            stroke={i % 10 ? "var(--hairline)" : "var(--foreground)"}
          />
        ))}
        {[value, previous].map((n, i) =>
          n === undefined ? null : (
            <g key={i} strokeWidth={i ? 3 : width}>
              <circle cx="64" cy="64" r={i ? 38 : 49} stroke="var(--surface-3)" />
              {n > 0 && max > 0 && (
                <circle
                  cx="64"
                  cy="64"
                  r={i ? 38 : 49}
                  pathLength="100"
                  strokeDasharray="100"
                  strokeDashoffset={100 - pct(n)}
                  strokeLinecap="round"
                  stroke={i ? "var(--neon-cyan)" : "var(--neon-pink)"}
                  className="motion-safe:transition-[stroke-dashoffset]"
                />
              )}
            </g>
          ),
        )}
      </svg>
      <figcaption className="relative grid justify-items-center text-xs">
        <span>{label}</span>
        <span className="font-mono text-xl font-bold">
          {value}
          <span className="text-xs font-normal text-muted-foreground">/{max}</span>
        </span>
        {previous !== undefined && <span className="text-neon-cyan">Prev {previous}</span>}
      </figcaption>
    </figure>
  );
}
