"use client";
import { useEffect, useRef } from "react";
import { cn } from "../lib/utils";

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
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !parent || !ctx) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const rate = Number.isFinite(speed) ? Math.min(3, Math.max(0.25, speed)) : 1;
    let visible = typeof IntersectionObserver === "undefined";
    let width = 0,
      height = 0,
      compact = false;
    let frame = 0,
      last = 0;
    let px = 0,
      py = 0,
      hover = 0;
    let active = false;

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      compact = width < 600;
      if (!width || !height) return;
      // Bound both backing-store resolution and total pixels on large displays.
      const ratio = Math.min(
        window.devicePixelRatio || 1,
        compact ? 1.25 : 1.75,
        Math.sqrt(2000000 / (width * height)),
      );
      canvas.width = Math.max(1, Math.floor(width * ratio));
      canvas.height = Math.max(1, Math.floor(height * ratio));
      ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    };

    const styles = getComputedStyle(canvas);
    const ink = colors.map(
      (token) => styles.getPropertyValue("--neon-" + token).trim() || "currentColor",
    );
    const gap = Number.isFinite(spacing) ? Math.min(96, Math.max(12, spacing)) : 28;
    const warp = Number.isFinite(strength) ? Math.max(0, Math.min(1.5, strength)) : 0.8;

    const draw = () => {
      if (!width || !height) return;
      const t = phase.current;
      ctx.clearRect(0, 0, width, height);

      const cell = Math.max(gap, width / (compact ? 28 : 60), height / (compact ? 22 : 44));
      const baseX = width * (0.52 + 0.17 * Math.sin(t * 0.62));
      const baseY = height * (0.46 + 0.12 * Math.cos(t * 0.79 + 2));
      const focusX = baseX + (px - baseX) * hover;
      const focusY = baseY + (py - baseY) * hover;
      const radius = Math.min(width * 0.55, height * 0.64);
      const gradient = ctx.createRadialGradient(focusX, focusY, 0, focusX, focusY, radius * 1.3);
      gradient.addColorStop(0, ink[2]);
      gradient.addColorStop(0.31, ink[1]);
      gradient.addColorStop(0.7, ink[0]);
      gradient.addColorStop(1, ink[2]);
      ctx.strokeStyle = gradient;
      ctx.lineWidth = compact ? 1 : 1.2;
      // Subdivide each straight grid edge before applying a local twist and pull.
      // The distortion smoothly approaches zero outside the focus radius.
      const subdivisions = compact ? 4 : 6;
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
            const q = (dx * dx + dy * dy) / (radius * radius);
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
    };
    const move = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      px = ((event.clientX - bounds.left) * width) / bounds.width;
      py = ((event.clientY - bounds.top) * height) / bounds.height;
      active = true;
    };
    const leave = () => {
      active = false;
    };
    const tick = (now: number) => {
      // Keep high-refresh displays from increasing CPU usage.
      const elapsed = now - last;
      if (!last || elapsed >= (compact ? 1000 / 30 : 1000 / 60) - 1) {
        const delta = last ? Math.min(elapsed, 64) : 0;
        last = now;
        phase.current += delta * 0.001 * rate;
        hover += ((active ? 1 : 0) - hover) * (1 - Math.exp(-delta * 0.012));
        draw();
      }
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      last = 0;
      active = false;
      hover = 0;
      parent.removeEventListener("pointermove", move);
      parent.removeEventListener("pointerleave", leave);
      parent.removeEventListener("pointercancel", leave);
      parent.removeEventListener("pointerup", endTouch);
    };
    function endTouch(event: PointerEvent) {
      if (event.pointerType !== "mouse") leave();
    }
    const sync = () => {
      stop();
      if (!visible || document.hidden) return;
      resize();
      draw();
      if (!animated || reduce?.matches || !width || !height) return;
      if (interactive) {
        parent.addEventListener("pointermove", move, { passive: true });
        parent.addEventListener("pointerleave", leave);
        parent.addEventListener("pointercancel", leave);
        parent.addEventListener("pointerup", endTouch);
      }
      frame = requestAnimationFrame(tick);
    };
    const viewport =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            sync();
          });
    const size = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(sync);
    viewport?.observe(canvas);
    size?.observe(canvas);
    if (!size) window.addEventListener("resize", sync);
    document.addEventListener("visibilitychange", sync);
    reduce?.addEventListener("change", sync);
    sync();
    return () => {
      stop();
      viewport?.disconnect();
      size?.disconnect();
      window.removeEventListener("resize", sync);
      document.removeEventListener("visibilitychange", sync);
      reduce?.removeEventListener("change", sync);
    };
  }, [colors, animated, interactive, speed, spacing, strength]);
  return (
    <canvas
      aria-hidden
      ref={ref}
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 50% 40%,color-mix(in oklab,var(--neon-" +
          colors[1] +
          ") 14%,transparent),transparent 66%)",
      }}
    />
  );
}
