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
    frames: [{ transform: "scale(1)" }, { transform: "scale(1.24)", opacity: 0.75 }],
    period: 5200,
  },
  { frames: [{ transform: "rotate(0deg)" }, { transform: "rotate(13deg)" }], period: 9200 },
  { frames: [{ transform: "rotate(0deg)" }, { transform: "rotate(-8deg)" }], period: 6300 },
];

export function LightRays({
  origin = "center",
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
  origin?: "center" | "left" | "right";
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
  const x = { left: "24.67%", center: "50%", right: "75.33%" }[origin];
  const source = x + " 10.67%";
  // Repeating wedges share a focal point just above the frame. The elliptical mask
  // fades the beam ends independently of the size and aspect ratio of the parent.
  const rayStyle = {
    transformOrigin: source,
    maskImage: "radial-gradient(ellipse 56% 65% at " + source + ",black 12%,transparent 99%)",
  };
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
          transformOrigin: source,
          background:
            "radial-gradient(ellipse 50% 65% at " +
            source +
            ",var(--foreground) 2%, " +
            c +
            " 10%, " +
            a +
            " 23%,transparent 65%)",
        }}
      />
      <div
        className="absolute -inset-1/4 mix-blend-screen"
        style={{
          ...rayStyle,
          background:
            "repeating-conic-gradient(from 6deg at " +
            source +
            ",transparent 0deg, " +
            b +
            " 11deg,transparent 13deg 18deg," +
            a +
            " 24deg,transparent 33deg 45deg)",
        }}
      />
      <div
        className="absolute -inset-1/4 mix-blend-screen"
        style={{
          ...rayStyle,
          background:
            "repeating-conic-gradient(from 1deg at " +
            source +
            ",transparent 0deg 6deg," +
            c +
            " 10deg,transparent 11deg 17deg," +
            a +
            " 18deg,transparent 20deg 24deg)",
        }}
      />
    </div>
  );
}
