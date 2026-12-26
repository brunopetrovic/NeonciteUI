"use client";
import { cn } from "../lib/utils";
import type { ReactNode } from "react";
export function DotMatrix({
  children,
  spacing = 15,
  radius = 130,
  className,
}: {
  children?: ReactNode;
  spacing?: number;
  radius?: number;
  className?: string;
}) {
  const size = Math.min(48, Math.max(6, spacing)) + "px";
  const dots = {
    backgroundSize: size + " " + size,
    backgroundImage: "radial-gradient(circle,currentColor 1.2px,transparent 1.5px)",
  };
  return (
    <div
      className={cn("relative isolate overflow-hidden text-neon-cyan", className)}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty(
          "--dot-position",
          e.clientX - rect.x + "px " + (e.clientY - rect.y) + "px",
        );
      }}
      onPointerLeave={(e) => e.currentTarget.style.removeProperty("--dot-position")}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-20"
        style={dots}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 motion-reduce:[--dot-position:50%_50%]!"
        style={{
          ...dots,
          maskImage:
            "radial-gradient(circle " +
            Math.max(12, radius) +
            "px at var(--dot-position,50% 50%),black,transparent)",
        }}
      />
      {children}
    </div>
  );
}
