import { cn } from "../lib/utils";
export function Constellation({
  seed = 17,
  count = 46,
  animated = false,
  className,
}: {
  seed?: number;
  count?: number;
  animated?: boolean;
  className?: string;
}) {
  // A local integer generator keeps server and client coordinates identical.
  let state = seed | 0;
  function sample() {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  }
  const points = Array.from({ length: Math.min(80, Math.max(4, count)) }, () => ({
    x: Math.round(sample() * 500),
    y: Math.round(sample() * 280),
    r: 1 + Math.round(sample() * 2),
  }));
  const paths = points
    .map(({ x, y }, i) =>
      points
        .slice(0, i)
        .filter((p) => (p.x - x) ** 2 + (p.y - y) ** 2 < 72 ** 2)
        .slice(-3)
        .map((p) => "M" + x + " " + y + "L" + p.x + " " + p.y)
        .join(""),
    )
    .join("");
  return (
    <svg
      aria-hidden
      viewBox="0 0 500 280"
      preserveAspectRatio="xMidYMid slice"
      className={cn("pointer-events-none absolute inset-0 size-full text-neon-cyan", className)}
    >
      <path d={paths} fill="none" stroke="currentColor" opacity=".27" />
      {points.map(({ x, y, r }, i) => (
        <g
          key={i}
          className={cn(animated && "motion-safe:animate-pulse")}
          style={{ animationDuration: 3 + r + "s", animationDelay: -i * 0.2 + "s" }}
        >
          {r === 3 && <circle cx={x} cy={y} r={10} fill="currentColor" opacity=".12" />}
          <circle cx={x} cy={y} r={r} fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}
