"use client";
import { cn } from "../lib/utils";
import { useEffect, useRef } from "react";
export function RetroGrid({
  spacing = 32,
  angle = 62,
  sun = true,
  animated = false,
  className,
}: {
  spacing?: number;
  angle?: number;
  sun?: boolean;
  animated?: boolean;
  className?: string;
}) {
  const size = Math.max(12, Math.min(96, spacing));
  const plane = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!animated || !plane.current?.animate) return;
    const node = plane.current;
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    let animation: Animation | undefined;
    function sync() {
      animation?.cancel();
      animation = query?.matches
        ? undefined
        : node.animate(
            [{ transform: "translateY(0)" }, { transform: "translateY(" + size + "px)" }],
            { duration: 1600, iterations: Infinity },
          );
    }
    sync();
    query?.addEventListener("change", sync);
    return () => {
      query?.removeEventListener("change", sync);
      animation?.cancel();
    };
  }, [size, animated]);
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_at_50%_55%,var(--neon-purple)_-110%,transparent_69%)] text-neon-pink",
        className,
      )}
    >
      {sun && (
        <div className="absolute start-1/2 top-[16%] aspect-square h-[54%] -translate-x-1/2 rounded-full bg-linear-to-b from-neon-yellow via-neon-orange to-neon-pink [mask-image:repeating-linear-gradient(black_0_6px,transparent_6px_8px)] rtl:translate-x-1/2" />
      )}
      <div className="absolute inset-x-0 bottom-0 h-[44%] overflow-hidden border-t border-current/80 bg-surface-0 [perspective:240px]">
        <div
          className="absolute -inset-x-full -inset-y-[200%] [mask-image:linear-gradient(transparent_25%,black_55%)]"
          style={{ transform: "rotateX(" + Math.max(15, Math.min(78, angle)) + "deg)" }}
        >
          <div
            ref={plane}
            className="absolute -inset-y-24 inset-x-0 opacity-60"
            style={{
              backgroundSize: size + "px " + size + "px",
              backgroundImage:
                "linear-gradient(currentColor 1.5px,transparent 1.5px),linear-gradient(90deg,currentColor 1px,transparent 1px)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
