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
    frames: [{ transform: "scale(1)" }, { transform: "scale(1.16)", opacity: 0.75 }],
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
  const container = useMotionLayers(movements, animated, speed);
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
      className={cn(
        "pointer-events-none absolute inset-0 isolate overflow-hidden [contain:paint]",
        className,
      )}
      style={{ opacity: Number.isFinite(intensity) ? Math.max(0, Math.min(1, intensity)) : 1 }}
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
            " 9%, " +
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
            " 9deg,transparent 16deg 18deg," +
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
            " 9.5deg,transparent 11deg 17deg," +
            a +
            " 18deg,transparent 21deg 24deg)",
        }}
      />
    </div>
  );
}
