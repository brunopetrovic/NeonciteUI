import type * as React from "react";
import { cn } from "../lib/utils";

export function TextReveal({
  text,
  stagger = 55,
  className,
  ...props
}: Omit<React.ComponentPropsWithoutRef<"span">, "children"> & { text: string; stagger?: number }) {
  // Preserve a single readable phrase and bound the stagger on longer text.
  const parts = text.split(/(\s+)/u);
  return (
    <span {...props} className={cn("inline", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="select-text">
        {parts.map((word, i) =>
          i % 2 === 1 ? (
            word
          ) : (
            <span
              key={i}
              className="inline-block max-w-full [overflow-wrap:anywhere] motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:fill-mode-backwards motion-safe:duration-500"
              style={{ animationDelay: `${Math.min(900, (Math.max(0, stagger) * i) / 2)}ms` }}
            >
              {word}
            </span>
          ),
        )}
      </span>
    </span>
  );
}
