import { cn } from "../lib/utils";

export function BorderBeam({
  className,
  duration = 3,
  reverse = false,
  repeat = false,
}: {
  className?: string;
  duration?: number;
  reverse?: boolean;
  repeat?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      style={{ maskComposite: "exclude" }}
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] p-px text-neon-pink [mask:linear-gradient(black_0_0)_content-box,linear-gradient(black_0_0)]",
        className,
      )}
    >
      <span
        className="absolute start-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_30deg,transparent_0deg,transparent_285deg,currentColor_349deg,var(--foreground)_360deg)] motion-safe:animate-spin rtl:translate-x-1/2"
        style={{
          animationDuration: `${Math.max(0.5, duration)}s`,
          animationIterationCount: repeat ? "infinite" : 1,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      />
    </span>
  );
}
