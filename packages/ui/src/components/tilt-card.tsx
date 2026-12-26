"use client";
import { cn } from "../lib/utils";
import type { ReactNode } from "react";
export function TiltCard({
  children,
  className,
  strength = 9,
  foil = true,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
  foil?: boolean;
}) {
  return (
    <div
      className="group/tilt max-w-full [perspective:850px]"
      onPointerMove={(e) => {
        if (e.pointerType === "touch") return;
        const { x, y, width, height } = e.currentTarget.getBoundingClientRect();
        const max = Math.min(18, Math.max(0, strength));
        const u = (e.clientX - x) / width,
          v = (e.clientY - y) / height;
        const style = e.currentTarget.style;
        style.setProperty(
          "--tilt",
          "rotateX(" + (0.5 - v) * max * 2 + "deg) rotateY(" + (u - 0.5) * max * 2 + "deg)",
        );
        style.setProperty("--shine", u * 100 + "% " + v * 100 + "%");
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty("--tilt");
        e.currentTarget.style.removeProperty("--shine");
      }}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-hairline bg-surface-1 p-6 motion-safe:duration-(--motion-base) motion-safe:transition-transform motion-safe:transform-(--tilt) group-focus-within/tilt:transform-none",
          className,
        )}
      >
        {children}
        {foil && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 mix-blend-screen motion-safe:transition-opacity motion-safe:group-hover/tilt:opacity-25"
            style={{
              background:
                "radial-gradient(at var(--shine,50% 50%),var(--neon-cyan),var(--neon-pink) 35%,transparent 70%)",
            }}
          />
        )}
      </div>
    </div>
  );
}
