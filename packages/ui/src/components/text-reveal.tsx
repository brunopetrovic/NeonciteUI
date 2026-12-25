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
  const delay = Number.isFinite(stagger)
    ? Math.min(Math.max(0, stagger), 900 / Math.max(1, (parts.length - 1) / 2))
    : 0;
  if (parts.length > 159)
    return (
      <span {...props} className={className}>
        {text}
      </span>
    );
  return (
    <span {...props} className={cn("inline", className)}>
      <span className="sr-only select-none">{text}</span>
      <span aria-hidden className="select-text">
        {parts.map((word, i) =>
          i % 2 === 1 ? (
            word
          ) : (
            <span
              key={i}
              className="inline-block max-w-full [overflow-wrap:anywhere] motion-safe:animate-in motion-safe:fade-in-50 motion-safe:slide-in-from-bottom-[.32em] motion-safe:fill-mode-backwards motion-safe:duration-[420ms] motion-safe:ease-(--motion-ease)"
              style={{ animationDelay: `${(delay * i) / 2}ms` }}
            >
              {word}
            </span>
          ),
        )}
      </span>
    </span>
  );
}
