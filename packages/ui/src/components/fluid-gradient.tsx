"use client";
import { useEffect, useRef } from "react";
import { cn } from "../lib/utils";

const palettes = {
  polar: ["var(--neon-blue)", "var(--neon-purple)", "var(--neon-cyan)"],
  sunset: ["var(--neon-pink)", "var(--neon-orange)", "var(--neon-yellow)"],
  mint: ["var(--neon-cyan)", "var(--neon-green)", "var(--neon-lime)"],
};

const movements = [
  {
    frames: [{ transform: "none" }, { transform: "translate(9%, 8%) rotate(-24deg) scale(1.15)" }],
    period: 8200,
  },
  {
    frames: [{ transform: "none" }, { transform: "translate(-16%, 3%) rotate(18deg) scale(.93)" }],
    period: 10600,
  },
  {
    frames: [{ transform: "none" }, { transform: "translate(12%, -13%) rotate(29deg) scale(1.1)" }],
    period: 6800,
  },
];

export function FluidGradient({
  animated = false,
  speed = 1,
  variant = "polar",
  intensity = 1,
  className,
}: {
  animated?: boolean;
  speed?: number;
  variant?: keyof typeof palettes;
  intensity?: number;
  className?: string;
}) {
  const container = useRef<HTMLDivElement>(null);
  const tracks = useRef<Animation[]>([]);

  // Start lazily and preserve the current phase when the user pauses.
  useEffect(
    () => () => {
      tracks.current.forEach((track) => track.cancel());
      tracks.current = [];
    },
    [],
  );
  useEffect(() => {
    const node = container.current;
    if (!animated || !node || typeof node.animate !== "function") return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    let visible = typeof IntersectionObserver === "undefined";
    const sync = () => {
      if (!visible || document.hidden || reduce?.matches) {
        tracks.current.forEach((track) => track.pause());
        return;
      }
      if (!tracks.current.length) {
        tracks.current = Array.from(node.children, (layer, index) => {
          const { frames, period } = movements[index];
          return layer.animate(frames, {
            duration: period,
            iterations: Infinity,
            easing: "ease-in-out",
            direction: "alternate",
          });
        });
      }
      for (const track of tracks.current) {
        track.playbackRate = Number.isFinite(speed) ? Math.min(3, Math.max(0.25, speed)) : 1;
        track.play();
      }
    };
    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            sync();
          });
    observer?.observe(node);
    reduce?.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      observer?.disconnect();
      reduce?.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      tracks.current.forEach((track) => track.pause());
    };
  }, [animated, speed]);

  const [a, b, c] = palettes[variant];
  return (
    <div
      aria-hidden
      ref={container}
      className={cn("pointer-events-none absolute inset-0 isolate overflow-hidden", className)}
      style={{ opacity: Number.isFinite(intensity) ? Math.max(0.1, Math.min(1, intensity)) : 1 }}
    >
      <div
        className="absolute -inset-1/4"
        style={{
          background:
            "radial-gradient(ellipse 52% 55% at 33% 33%, " +
            a +
            ", transparent 76%), radial-gradient(ellipse 53% 63% at 69% 68%, " +
            b +
            ", transparent 75%)",
        }}
      />
      <div
        className="absolute -inset-1/4 rotate-[-26deg] mix-blend-screen [mask-image:radial-gradient(ellipse_52%_50%,black_82%,transparent)]"
        style={{
          background:
            "radial-gradient(ellipse 56% 40% at 50% 25%, transparent 58%, " +
            b +
            " 90%, " +
            c +
            " 98%, transparent 100%)",
        }}
      />
      <div
        className="absolute -inset-1/4 rotate-[24deg] mix-blend-screen [mask-image:radial-gradient(ellipse_52%_50%,black_82%,transparent)]"
        style={{
          background:
            "radial-gradient(ellipse 58% 47% at 55% 83%,transparent 36%, " +
            a +
            " 83%, " +
            c +
            " 98%, transparent 100%)",
        }}
      />
    </div>
  );
}
