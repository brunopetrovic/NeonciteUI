"use client";
import { cn } from "../lib/utils";
import { useEffect, useRef } from "react";
export function ScrambleText({
  text,
  duration = 1100,
  alphabet = "0123456789ABCDEF",
  className,
}: {
  text: string;
  duration?: number;
  alphabet?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (
      !node ||
      !alphabet ||
      duration <= 0 ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
    )
      return;
    const letters = Array.from(text),
      glyphs = Array.from(alphabet);
    const start = performance.now();
    function tick() {
      const progress = (performance.now() - start) / Math.min(duration, 4000);
      if (progress >= 1) {
        clearInterval(id);
        node!.textContent = text;
        return;
      }
      node!.textContent = letters
        .map((c, i) =>
          !c.trim() || i < progress * letters.length
            ? c
            : glyphs[Math.floor(Math.random() * glyphs.length)],
        )
        .join("");
    }
    const id = setInterval(tick, 55);
    tick();
    return () => {
      clearInterval(id);
      node.textContent = text;
    };
  }, [text, duration, alphabet]);
  return (
    <span className={cn("font-mono", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden ref={ref}>
        {text}
      </span>
    </span>
  );
}
