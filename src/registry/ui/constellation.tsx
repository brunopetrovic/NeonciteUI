"use client";
import { useMotionLayers } from "@/registry/ui/motion-control";
import { cn } from "@/lib/utils";
// Animate three groups rather than promoting every star to its own layer.
const pulses = [2100, 3200, 2700].map((period, index) => ({
  period,
  frames: index === 1 ? [{ opacity: 0.42 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0.45 }],
}));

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
  const ref = useMotionLayers<SVGGElement>(pulses, animated);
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
      <g ref={ref}>
        {pulses.map(({ period }, phase) => (
          <g key={period}>
            {points.map(
              ({ x, y, r }, i) =>
                i % pulses.length === phase && (
                  <g key={i}>
                    {r === 3 && <circle cx={x} cy={y} r={10} fill="currentColor" opacity=".12" />}
                    <circle cx={x} cy={y} r={r} fill="currentColor" />
                  </g>
                ),
            )}
          </g>
        ))}
      </g>
    </svg>
  );
}
