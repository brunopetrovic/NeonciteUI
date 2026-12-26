"use client";
import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cn } from "../lib/utils";

export const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>
>(({ className, value, max = 100, ...props }, ref) => {
  const upper = Number.isFinite(max) && max > 0 ? max : 100;
  const current =
    value != null && Number.isFinite(value) ? Math.max(0, Math.min(upper, value)) : null;

  return (
    <ProgressPrimitive.Root
      ref={ref}
      aria-label="progress"
      value={current}
      max={upper}
      className={cn(
        "relative h-2 w-full overflow-hidden rounded-full bg-[color:var(--recessed-bg)] border border-[color:var(--hairline)] shadow-[var(--shadow-recessed-compact)]",
        className,
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className={cn(
          "h-full rounded-full bg-linear-to-r from-neon-pink via-neon-purple to-neon-cyan shadow-[var(--glow-pink-strong)] motion-safe:transition-[width]",
          current === null && "w-full opacity-50 motion-safe:animate-pulse",
        )}
        style={current === null ? undefined : { width: (current / upper) * 100 + "%" }}
      />
    </ProgressPrimitive.Root>
  );
});
Progress.displayName = "Progress";
