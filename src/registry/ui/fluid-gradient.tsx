"use client";
import { useMotionLayers } from "@/registry/ui/motion-control";
import { cn } from "@/lib/utils";

const palettes = {
  polar: ["var(--neon-blue)", "var(--neon-purple)", "var(--neon-cyan)"],
  sunset: ["var(--neon-pink)", "var(--neon-orange)", "var(--neon-yellow)"],
  mint: ["var(--neon-cyan)", "var(--neon-green)", "var(--neon-lime)"],
};

const movements = [
  {
    frames: [{ transform: "none" }, { transform: "translate(9%, 8%) rotate(-19deg) scale(1.09)" }],
    period: 8200,
  },
  {
    frames: [{ transform: "none" }, { transform: "translate(-13%, 4%) rotate(19deg) scale(.95)" }],
    period: 10600,
  },
  {
    frames: [
      { transform: "none" },
      { transform: "translate(12%, -13%) rotate(24deg) scale(1.07)" },
    ],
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
  const container = useMotionLayers(movements, animated, speed);
  const [a, b, c] = palettes[variant];
  return (
    <div
      aria-hidden
      ref={container}
      className={cn(
        "pointer-events-none absolute inset-0 isolate overflow-hidden [contain:paint]",
        className,
      )}
      style={{ opacity: Number.isFinite(intensity) ? Math.max(0, Math.min(1, intensity)) : 1 }}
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
            " 97%, var(--foreground) 98%, transparent 100%)",
        }}
      />
      <div
        className="absolute -inset-1/4 rotate-[24deg] mix-blend-screen [mask-image:radial-gradient(ellipse_52%_50%,black_82%,transparent)]"
        style={{
          background:
            "radial-gradient(ellipse 58% 47% at 55% 83%,transparent 36%, " +
            a +
            " 78%, " +
            c +
            " 95%, transparent 100%)",
        }}
      />
    </div>
  );
}
