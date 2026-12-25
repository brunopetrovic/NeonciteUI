"use client";
import { useEffect, useRef } from "react";
import { observeMotionCanvas } from "@/registry/ui/motion-control";
import { cn } from "@/lib/utils";

const palettes = {
  polar: ["blue", "purple", "cyan"],
  sunset: ["pink", "orange", "yellow"],
  mint: ["blue", "green", "cyan"],
};

export function DistortionGrid({
  animated = false,
  interactive = true,
  speed = 1,
  variant = "polar",
  className,
  spacing = 28,
  strength = 0.8,
}: {
  animated?: boolean;
  interactive?: boolean;
  speed?: number;
  variant?: keyof typeof palettes;
  className?: string;
  spacing?: number;
  strength?: number;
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
    const gap = Number.isFinite(spacing) ? Math.min(96, Math.max(12, spacing)) : 28;
    const warp = Number.isFinite(strength) ? Math.max(0, Math.min(1.5, strength)) : 0.8;

    return observeMotionCanvas(
      canvas,
      ctx,
      { animated, interactive, speed },
      ({ width, height, compact, px, py, hover, delta }) => {
        phase.current += delta;
        const t = phase.current;

        const cell = Math.max(gap, width / (compact ? 28 : 60), height / (compact ? 22 : 44));
        const baseX = width * (0.52 + 0.17 * Math.sin(t * 0.62));
        const baseY = height * (0.46 + 0.12 * Math.cos(t * 0.79 + 2));
        const focusX = baseX + (px - baseX) * hover;
        const focusY = baseY + (py - baseY) * hover;
        const radius = Math.min(width * 0.55, height * 0.64);
        const radiusSquared = radius * radius;
        const gradient = ctx.createRadialGradient(focusX, focusY, 0, focusX, focusY, radius * 1.3);
        gradient.addColorStop(0, ink[2]);
        gradient.addColorStop(0.31, ink[1]);
        gradient.addColorStop(0.7, ink[0]);
        gradient.addColorStop(1, ink[0]);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = compact ? 1 : 1.2;
        // Subdivide each straight grid edge before applying a local twist and pull.
        // The distortion smoothly approaches zero outside the focus radius.
        const subdivisions = Math.min(compact ? 4 : 6, Math.max(2, Math.ceil(cell / 6)));
        const cols = Math.ceil(width / cell) + 2,
          rows = Math.ceil(height / cell) + 2;
        for (let axis = 0; axis < 2; axis++) {
          ctx.beginPath();
          const lines = axis ? rows : cols;
          const steps = (axis ? cols : rows) * subdivisions;
          for (let i = -2; i <= lines; i++) {
            for (let j = -2 * subdivisions; j <= steps; j++) {
              const x = (axis ? j / subdivisions : i) * cell;
              const y = (axis ? i : j / subdivisions) * cell;
              const dx = x - focusX,
                dy = y - focusY;
              const q = (dx * dx + dy * dy) / radiusSquared;
              // Keep long straight segments outside the lens as a single edge.
              if (q > 3 && j > -2 * subdivisions && j < steps && j % subdivisions !== 0) continue;
              const k = q > 3 ? 0 : warp * Math.exp(-q * 2.7);
              const u = x - k * (dx * 0.72 - dy * 0.76),
                v = y - k * (dy * 0.72 + dx * 0.76);
              if (j === -2 * subdivisions) ctx.moveTo(u, v);
              else ctx.lineTo(u, v);
            }
          }
          ctx.globalAlpha = axis ? 0.76 : 0.53;
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      },
    );
  }, [colors, animated, interactive, speed, spacing, strength]);
  return (
    <canvas
      aria-hidden
      ref={ref}
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
      style={{
        maskImage: "radial-gradient(ellipse 75% 85%,black 40%,transparent 100%)",
        backgroundImage:
          "radial-gradient(ellipse at 50% 40%,color-mix(in oklab,var(--neon-" +
          colors[1] +
          ") 14%,transparent),transparent 66%)",
      }}
    />
  );
}
