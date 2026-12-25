import { cn } from "../lib/utils";
export function Aurora({
  variant = "polar",
  animated = false,
  className,
}: {
  variant?: "polar" | "sunset" | "mint";
  animated?: boolean;
  className?: string;
}) {
  const colors = {
    polar: ["purple", "blue", "cyan"],
    sunset: ["purple", "pink", "orange"],
    mint: ["cyan", "green", "lime"],
  }[variant];
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {colors.map((color, i) => (
        <div
          key={color}
          className={cn(
            "absolute -inset-x-1/4 -inset-y-1/2 mix-blend-screen",
            animated && "motion-safe:animate-pulse",
          )}
          style={{
            animationDuration: 5 + i + "s",
            animationDelay: -i * 2 + "s",
            transform: "rotate(" + (-20 + 12 * i) + "deg)",
            background:
              "radial-gradient(ellipse 42% 28% at " +
              (30 + i * 20) +
              "% " +
              (55 - i * 6) +
              "%, var(--neon-" +
              color +
              "),transparent 70%)",
            maskImage: "linear-gradient(180deg,transparent 25%,black 49%,transparent 68%)",
          }}
        />
      ))}
    </div>
  );
}
