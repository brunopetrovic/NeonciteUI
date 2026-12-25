"use client";
import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/utils";

export type KineticTextProps = Omit<ComponentPropsWithoutRef<"span">, "children"> & {
  text: string;
  /** Opt into looping motion. Pair with a visible play/pause button. */
  animated?: boolean;
  effect?: "wave" | "pulse" | "tilt";
  /** Duration of one cycle in milliseconds. */
  duration?: number;
  /** Peak travel in pixels for wave, degrees for tilt, percent for pulse. */
  amplitude?: number;
};

export function KineticText({
  text,
  animated = false,
  effect = "wave",
  duration = 1800,
  amplitude = 10,
  className,
  ...props
}: KineticTextProps) {
  const line = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = line.current;
    if (
      !node?.animate ||
      !animated ||
      !text.trim() ||
      text.length > 300 ||
      !Number.isFinite(duration) ||
      duration <= 0 ||
      !Number.isFinite(amplitude) ||
      amplitude <= 0 ||
      typeof Intl.Segmenter !== "function"
    )
      return;

    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
    const groups: (string | HTMLSpanElement)[] = [];
    const letters: HTMLSpanElement[] = [];
    // Group clusters by word so narrow displays wrap at natural breaks.
    for (const word of text.split(/(\s+)/u)) {
      if (!word.trim()) {
        groups.push(word);
        continue;
      }
      const group = document.createElement("span");
      group.className = "inline-block max-w-full";
      for (const { segment } of segmenter.segment(word)) {
        if (letters.length >= 64) return;
        const glyph = document.createElement("span");
        glyph.className = "inline-block origin-bottom";
        glyph.textContent = segment;
        letters.push(glyph);
        group.append(glyph);
      }
      groups.push(group);
    }
    const cycle = Math.max(500, Math.min(8000, duration));
    const amount = Math.min(24, amplitude);
    const peak = {
      wave: "translateY(-" + amount + "px)",
      pulse: "scale(" + (1 + amount / 100) + ")",
      tilt: "rotate(" + amount + "deg)",
    }[effect];
    let disposed = false;
    let visible = typeof IntersectionObserver === "undefined";
    let observer: IntersectionObserver | undefined;
    const animations: Animation[] = [];
    function reset() {
      animations.forEach((a) => a.cancel());
      animations.length = 0;
      if (node) node.textContent = text;
    }
    function sync() {
      if (!node || disposed) return;
      if (media?.matches) {
        reset();
        return;
      }
      if (!visible || document.hidden) {
        animations.forEach((a) => a.pause());
        return;
      }
      if (animations.length) {
        animations.forEach((a) => a.play());
        return;
      }
      // A negative phase delay puts the crest in view on the first frame.
      node.replaceChildren(...groups);
      letters.forEach((letter, i) => {
        const offset = (i % 12) / 12;
        animations.push(
          letter.animate(
            [
              { transform: "none", offset: 0 },
              { transform: peak, offset: 0.24 },
              { transform: "none", offset: 0.48 },
              { transform: "none", offset: 1 },
            ],
            {
              duration: cycle,
              delay: cycle * (offset - 1),
              iterations: Infinity,
              easing: "ease-in-out",
            },
          ),
        );
      });
    }
    media?.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      });
      observer.observe(node);
    } else sync();
    return () => {
      disposed = true;
      observer?.disconnect();
      media?.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      reset();
    };
  }, [text, animated, effect, duration, amplitude]);

  return (
    <span {...props} className={cn("whitespace-pre-wrap [overflow-wrap:anywhere]", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden key={text} ref={line}>
        {text}
      </span>
    </span>
  );
}
