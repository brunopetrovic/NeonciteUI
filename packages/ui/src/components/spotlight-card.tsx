"use client";
import type * as React from "react";
import { cn } from "../lib/utils";

export function SpotlightCard({
  className,
  children,
  onPointerMove,
  onPointerLeave,
  radius = 240,
  ...props
}: React.ComponentPropsWithoutRef<"div"> & { radius?: number }) {
  return (
    <div
      {...props}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        if (event.defaultPrevented || event.pointerType === "touch") return;
        const node = event.currentTarget;
        const rect = node.getBoundingClientRect();
        node.style.setProperty("--spot-x", `${(100 * (event.clientX - rect.left)) / rect.width}%`);
        node.style.setProperty("--spot-y", `${(100 * (event.clientY - rect.top)) / rect.height}%`);
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.removeProperty("--spot-x");
        event.currentTarget.style.removeProperty("--spot-y");
        onPointerLeave?.(event);
      }}
      className={cn(
        "group/spot relative isolate overflow-hidden rounded-2xl border border-hairline bg-surface-1 p-6 text-foreground focus-within:border-primary/60 hover:border-primary/60 motion-safe:transition-colors",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-45 motion-reduce:[--spot-x:30%] motion-reduce:[--spot-y:0%] group-hover/spot:opacity-100 group-focus-within/spot:opacity-100 motion-safe:transition-opacity"
        style={{
          background: `radial-gradient(${Math.max(1, radius)}px circle at var(--spot-x,30%) var(--spot-y,0%), color-mix(in srgb,var(--primary) 25%, transparent), transparent)`,
        }}
      />
      {children}
    </div>
  );
}
