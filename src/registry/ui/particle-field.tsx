"use client";
import { useEffect, useRef } from "react";
import { observeMotionCanvas } from "@/registry/ui/motion-control";
import { cn } from "@/lib/utils";

const palettes = {
  polar: ["blue", "purple", "cyan"],
  sunset: ["pink", "orange", "yellow"],
  mint: ["blue", "green", "cyan"],
};

export function ParticleField({
  animated = false,
  interactive = true,
  speed = 1,
  variant = "polar",
  className,
  count = 140,
}: {
  animated?: boolean;
  interactive?: boolean;
  speed?: number;
  variant?: keyof typeof palettes;
  className?: string;
  count?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const phase = useRef(0);
  const colors = palettes[variant];
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const styles = getComputedStyle(canvas);
    const ink = colors.map(
      (token) => styles.getPropertyValue("--neon-" + token).trim() || "currentColor",
    );
    const highlight = styles.getPropertyValue("--foreground").trim() || "currentColor";
    const limit = Number.isFinite(count) ? Math.min(360, Math.max(1, Math.floor(count))) : 140;
    // Deterministic phase offsets produce the same star field after hydration.
    const stars = Array.from({ length: limit }, (_, i) => {
      const f = (i * 0.61803398875 + 0.19) % 1;
      return {
        r: 0.055 + 0.63 * f,
        theta: ((i % 3) * Math.PI * 2) / 3 + f * 5.7 + Math.sin(i * 734.3) * (0.12 + f * 0.42),
        offset: Math.cos(i * 19.173) * 0.065,
        size: 0.6 + 1.6 * ((i * 0.7883) % 1) ** 4,
        color: ink[i % 3],
      };
    });

    return observeMotionCanvas(
      canvas,
      ctx,
      { animated, interactive, speed },
      ({ width, height, compact, px, py, hover, delta }) => {
        phase.current += delta;
        const t = phase.current;

        const n =
          compact && stars.length > 100 ? 100 + Math.ceil((stars.length - 100) / 4) : stars.length;
        const extent = Math.min(width, height);
        const radius = Math.min(145, extent * 0.42);
        ctx.globalCompositeOperation = "lighter";
        for (let i = 0; i < n; i++) {
          const star = stars[i];
          const angle = star.theta + t * (0.16 + 0.1 / (0.4 + star.r));
          const u = Math.cos(angle) * star.r;
          const v = Math.sin(angle) * star.r * 0.55 + star.offset;
          let x = width * (0.5 + u + 0.14 * v),
            y = height * (0.45 + v - 0.36 * u);
          if (hover > 0.001) {
            const dx = x - px,
              dy = y - py;
            const push = hover * 1.65 * Math.exp(-(dx * dx + dy * dy) / (radius * radius * 0.55));
            x += (dx - dy * 0.28) * push;
            y += (dy + dx * 0.28) * push;
          }
          if (x < -10 || x > width + 10 || y < -10 || y > height + 10) continue;
          const size = star.size * (compact ? 0.92 : 1.2);
          const alpha = 0.74 + 0.25 * Math.sin(t * 1.7 + i * 14.23);
          if (star.size > 1.34) {
            ctx.fillStyle = star.color;
            ctx.globalAlpha = alpha * 0.16;
            ctx.beginPath();
            ctx.arc(x, y, size * 3, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = star.size > 1.85 ? highlight : star.color;
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      },
    );
  }, [colors, animated, interactive, speed, count]);
  return (
    <canvas
      aria-hidden
      ref={ref}
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 42% 45%,color-mix(in oklab,var(--neon-" +
          colors[0] +
          ") 34%, transparent), transparent 51%),radial-gradient(ellipse at 64% 38%,color-mix(in oklab,var(--neon-" +
          colors[1] +
          ") 26%,transparent),transparent 54%)",
      }}
    />
  );
}
