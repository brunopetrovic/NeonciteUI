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
    if (!node) return;
    node.textContent = text;
    const motion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!text || !alphabet || duration <= 0 || motion?.matches) return;
    function finish() {
      clearInterval(id);
      motion?.removeEventListener("change", finish);
      node!.textContent = text;
    }
    const letters = Array.from(text),
      glyphs = Array.from(alphabet);
    const start = performance.now();
    function tick() {
      const progress = (performance.now() - start) / Math.min(duration, 4000);
      if (progress >= 1) {
        finish();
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
    motion?.addEventListener("change", finish);
    tick();
    return finish;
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
