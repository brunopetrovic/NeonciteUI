import { cn } from "../lib/utils";
export function RadarChart({
  label,
  data,
  max = 100,
  levels = 4,
  className,
}: {
  label: string;
  data: { label: string; value: number }[];
  max?: number;
  levels?: number;
  className?: string;
}) {
  const count = Math.floor(Math.min(8, Math.max(2, levels)));
  if (data.length < 3 || max <= 0)
    return <p className={className}>Requires three axes and a positive scale</p>;
  function point(i: number, r: number) {
    const theta = (i / data.length) * 2 * Math.PI;
    return [+(160 + Math.sin(theta) * r).toFixed(2), +(105 - Math.cos(theta) * r).toFixed(2)];
  }
  const polygon = (r: number) => data.map((_, i) => point(i, r).join(",")).join(" ");
  const profile = data.map(({ value }, i) => point(i, 76 * Math.min(1, Math.max(0, value / max))));
  return (
    <svg
      role="img"
      aria-label={label + ", " + data.map((d) => d.label + " " + d.value).join(", ")}
      viewBox="0 0 320 210"
      className={cn("w-full text-neon-cyan", className)}
    >
      {Array.from({ length: count }, (_, i) => (
        <polygon
          key={i}
          points={polygon(((i + 1) * 76) / count)}
          fill="none"
          stroke="var(--hairline)"
        />
      ))}
      {data.map(({ label, value }, i) => {
        const [x, y] = point(i, 96),
          [x2, y2] = point(i, 76);
        return (
          <g key={i}>
            <line x1="160" y1="105" x2={x2} y2={y2} stroke="var(--hairline)" />
            <text
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="central"
              className="fill-foreground text-[11px]"
            >
              {label} {value}
            </text>
          </g>
        );
      })}
      <polygon
        points={profile.map((p) => p.join(",")).join(" ")}
        fill="currentColor"
        fillOpacity=".15"
        stroke="currentColor"
        strokeWidth="2"
      />
      {profile.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3} fill="currentColor" />
      ))}
    </svg>
  );
}
