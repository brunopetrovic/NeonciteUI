import { cn } from "../lib/utils";

export function OrbitMap({
  label,
  nodes,
  className,
}: {
  label: string;
  nodes: readonly string[];
  className?: string;
}) {
  const positions = nodes.map((name, index) => {
    const angle = (2 * Math.PI * index) / nodes.length - Math.PI / 2;
    return { name, x: 160 + 109 * Math.cos(angle), y: 105 + 74 * Math.sin(angle) };
  });
  return (
    <svg
      viewBox="0 0 320 210"
      role="img"
      aria-label={[label, ...nodes].join(", ")}
      className={cn("w-full font-mono text-[11px] text-neon-cyan", className)}
    >
      {[1, 0.74, 0.5].map((scale) => (
        <ellipse
          key={scale}
          cx="160"
          cy="105"
          rx={109 * scale}
          ry={74 * scale}
          fill="none"
          stroke="currentColor"
          strokeDasharray={scale === 1 ? undefined : "2 5"}
          opacity=".28"
        />
      ))}
      {positions.map(({ x, y, name }, i) => (
        <g key={i}>
          <line
            x1="160"
            y1="105"
            x2={x}
            y2={y}
            stroke="currentColor"
            strokeOpacity=".44"
            strokeDasharray="3 5"
          />
          <circle cx={x} cy={y} r={8} fill="var(--surface-1)" stroke="currentColor" />
          <circle cx={x} cy={y} r={3} fill="currentColor" />
          <text x={x} y={y < 105 ? y - 14 : y + 21} textAnchor="middle" fill="var(--foreground)">
            {name}
          </text>
        </g>
      ))}
      <circle cx="160" cy="105" r="32" fill="var(--primary)" opacity=".18" />
      <rect
        x="119"
        y="89"
        width="82"
        height="32"
        rx="8"
        fill="var(--surface-1)"
        stroke="var(--primary)"
      />
      <text x="160" y="109" fontWeight="bold" textAnchor="middle" fill="var(--foreground)">
        {label}
      </text>
    </svg>
  );
}
