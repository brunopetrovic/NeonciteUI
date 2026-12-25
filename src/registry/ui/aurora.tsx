"use client";
import { useMotionLayers } from "@/registry/ui/motion-control";
import { cn } from "@/lib/utils";
const curtains = [7200, 9600, 6200].map((period, i) => ({
  period,
  frames: [
    { transform: "rotate(" + (-20 + 12 * i) + "deg)", opacity: 0.8 },
    {
      transform: "translate(" + (i % 2 ? "-6%" : "6%") + ",3%) rotate(" + (-28 + 12 * i) + "deg)",
      opacity: 1,
    },
  ],
}));

export function Aurora({
  variant = "polar",
  animated = false,
  className,
}: {
  variant?: "polar" | "sunset" | "mint";
  animated?: boolean;
  className?: string;
}) {
  const ref = useMotionLayers(curtains, animated);
  const colors = {
    polar: ["purple", "blue", "cyan"],
    sunset: ["purple", "pink", "orange"],
    mint: ["cyan", "green", "lime"],
  }[variant];
  return (
    <div
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 isolate overflow-hidden", className)}
    >
      {colors.map((color, i) => (
        <div
          key={i}
          className="absolute -inset-x-1/4 -inset-y-1/3 mix-blend-screen"
          style={{
            transform: "rotate(" + (-20 + 12 * i) + "deg)",
            background:
              "radial-gradient(ellipse 45% 32% at " +
              (30 + i * 20) +
              "% " +
              (55 - i * 6) +
              "%, var(--neon-" +
              color +
              ") 9%,transparent 73%)",
            maskImage: "linear-gradient(180deg,transparent 24%,black 51%,transparent 70%)",
          }}
        />
      ))}
    </div>
  );
}
