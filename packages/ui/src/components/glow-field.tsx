import { useId } from "react";
import { cn } from "../lib/utils";

export function GlowField({
  className,
  density = 22,
  variant = "spectrum",
}: {
  className?: string;
  density?: number;
  variant?: "spectrum" | "ice" | "ember";
}) {
  const id = useId().replace(/:/g, "");
  const count = Number.isFinite(density) ? Math.max(4, Math.min(64, Math.round(density))) : 22;
  const palette = {
    spectrum: ["var(--neon-pink)", "var(--neon-purple)", "var(--neon-cyan)"],
    ice: ["var(--neon-blue)", "var(--neon-cyan)", "var(--neon-green)"],
    ember: ["var(--neon-pink)", "var(--neon-orange)", "var(--neon-yellow)"],
  }[variant];
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 640 300"
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute inset-0 size-full select-none", className)}
    >
      <defs>
        <linearGradient id={id + "wave"}>
          {palette.map((color, i) => (
            <stop key={color} offset={i / 2} stopColor={color} />
          ))}
        </linearGradient>
        {palette.map((color, i) => (
          <radialGradient id={id + "haze" + i} key={color}>
            <stop stopColor={color} stopOpacity=".33" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </radialGradient>
        ))}
      </defs>
      {[0, 1, 2].map((i) => (
        <ellipse
          key={i}
          cx={100 + i * 240}
          cy={[185, 85, 205][i]}
          rx="235"
          ry="172"
          fill={`url(#${id}haze${i})`}
        />
      ))}
      <g fill="none" stroke={`url(#${id}wave)`}>
        {Array.from({ length: count }, (_, i) => {
          const f = i / (count - 1);
          return (
            <path
              key={i}
              strokeOpacity={0.13 + 0.68 * f * f}
              strokeWidth={i === count - 1 ? 2 : 1}
              d={`M-8 ${55 + 182 * f} C 156 ${470 - 340 * f}, 238 ${-178 + 278 * f}, 375 ${135 - 44 * f} S 513 ${350 - 48 * f}, 648 ${36 + 154 * f}`}
            />
          );
        })}
      </g>
    </svg>
  );
}
