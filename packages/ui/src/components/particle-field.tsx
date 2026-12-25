"use client";
import { useEffect, useRef } from "react";
import { cn } from "../lib/utils";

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

    const draw = () => {
      if (!width || !height) return;
      const t = phase.current;
      ctx.clearRect(0, 0, width, height);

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
        const size = star.size * (compact ? 0.92 : 1.2);
        const alpha = 0.69 + 0.28 * Math.sin(t * 1.7 + i * 14.23);
        if (star.size > 1.45) {
          ctx.fillStyle = star.color;
          ctx.globalAlpha = alpha * 0.14;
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
          ") 32%, transparent), transparent 49%),radial-gradient(ellipse at 64% 38%,color-mix(in oklab,var(--neon-" +
          colors[1] +
          ") 26%,transparent),transparent 54%)",
      }}
    />
  );
}
