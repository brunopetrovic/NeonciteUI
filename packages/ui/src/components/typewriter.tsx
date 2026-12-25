"use client";
import { cn } from "../lib/utils";
import { useRef, useEffect } from "react";
export function Typewriter({
  text,
  speed = 65,
  cursor = true,
  className,
}: {
  text: string;
  speed?: number;
  cursor?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.textContent = text;
    const motion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!text || speed <= 0 || motion?.matches) return;
    function finish() {
      clearInterval(id);
      motion?.removeEventListener("change", finish);
      el!.textContent = text;
    }
    const parts =
      typeof Intl.Segmenter === "function"
        ? Array.from(new Intl.Segmenter().segment(text), (part) => part.segment)
        : Array.from(text);
    const start = performance.now();
    const duration = Math.min(4000, speed * parts.length);
    const id = setInterval(
      () => {
        const progress = (performance.now() - start) / duration;
        if (progress >= 1) {
          finish();
        } else
          el.textContent =
            parts.slice(0, Math.floor(progress * parts.length)).join("") + (cursor ? "▍" : "");
      },
      Math.min(60, Math.max(20, speed)),
    );
    motion?.addEventListener("change", finish);
    return finish;
  }, [text, speed, cursor]);
  return (
    <span className={cn("relative inline-block whitespace-pre-wrap font-mono", className)}>
      <span className="opacity-0">{text}</span>
      <span ref={ref} aria-hidden className="absolute inset-0">
        {text}
      </span>
    </span>
  );
}
