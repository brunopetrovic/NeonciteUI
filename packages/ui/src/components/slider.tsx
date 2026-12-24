"use client";
import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "../lib/utils";

export const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, "aria-label": label, "aria-labelledby": labelledBy, ...props }, ref) => {
  const count = props.value?.length ?? props.defaultValue?.length ?? 1;
  return (
    <SliderPrimitive.Root
      ref={ref}
      className={cn(
        "relative flex w-full touch-none select-none items-center data-[orientation=vertical]:h-48 data-[orientation=vertical]:w-5 data-[orientation=vertical]:flex-col",
        className,
      )}
      {...props}
    >
      <SliderPrimitive.Track className="relative h-2 w-full grow data-[orientation=vertical]:h-full data-[orientation=vertical]:w-2 overflow-hidden rounded-full bg-[color:var(--recessed-bg)] border border-[color:var(--hairline)] shadow-[var(--shadow-recessed-compact)]">
        <SliderPrimitive.Range className="absolute h-full data-[orientation=vertical]:h-auto data-[orientation=vertical]:w-full bg-gradient-to-r from-[color:var(--neon-pink)] to-[var(--neon-yellow)] shadow-[var(--glow-pink-strong)]" />
      </SliderPrimitive.Track>
      {Array.from({ length: count }, (_, index) => (
        <SliderPrimitive.Thumb
          key={index}
          aria-label={count === 1 || !label ? label : `${label} ${index + 1} of ${count}`}
          aria-labelledby={labelledBy}
          className="block h-5 w-5 rounded-full border border-[var(--hairline-strong)] bg-gradient-to-b from-[var(--foreground)] to-[var(--muted-foreground)] shadow-[var(--shadow-control-thumb)] motion-safe:transition-transform motion-safe:hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--surface-1)] disabled:pointer-events-none disabled:opacity-50"
        />
      ))}
    </SliderPrimitive.Root>
  );
});
Slider.displayName = "Slider";
