"use client";
import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/utils";

export type SplitTextProps = Omit<ComponentPropsWithoutRef<"span">, "children"> & {
  text: string;
  by?: "character" | "word";
  effect?: "rise" | "drop" | "hinge" | "mask";
  /** Delay between units in milliseconds. */
  stagger?: number;
  /** Time for one unit to enter, in milliseconds. */
  duration?: number;
};

const entrances = {
  mask: "translateY(112%)",
  rise: "translateY(.85em) skewX(-8deg)",
  drop: "translateY(-.8em) rotate(-8deg)",
  hinge: "perspective(5em) rotateX(-90deg) translateY(.25em)",
};

export function SplitText({
  text,
  by = "character",
  effect = "rise",
  stagger = 42,
  duration = 620,
  className,
  ...props
}: SplitTextProps) {
  const line = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = line.current;
    if (
      !node?.animate ||
      !Number.isFinite(duration) ||
      duration <= 0 ||
      !text.trim() ||
      text.length > 500
    )
      return;
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (media?.matches) return;
    // Build the temporary layer only on the client. The literal text underneath
    // remains intact for screen readers, text selection and server rendering.
    const segmenter =
      by === "character" && typeof Intl.Segmenter === "function"
        ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
        : null;
    const fragment = document.createDocumentFragment();
    const units: HTMLSpanElement[] = [];
    for (const word of text.split(/(\s+)/u)) {
      if (!word.trim()) {
        fragment.append(word);
        continue;
      }
      const group = document.createElement("span");
      group.className = "inline-block max-w-full [overflow-wrap:anywhere]";
      if (effect === "mask") {
        group.classList.add("overflow-clip", "align-bottom");
      }
      const pieces = segmenter ? Array.from(segmenter.segment(word), (p) => p.segment) : [word];
      if (units.length + pieces.length > 120) return;
      for (const piece of pieces) {
        const glyph = document.createElement("span");
        glyph.className = "inline-block max-w-full origin-bottom [overflow-wrap:anywhere]";
        glyph.textContent = piece;
        units.push(glyph);
        group.append(glyph);
      }
      fragment.append(group);
    }
    const animations: Animation[] = [];
    let observer: IntersectionObserver | undefined;
    let visible = typeof IntersectionObserver === "undefined";
    let stopped = false;
    function cleanup() {
      if (stopped) return;
      stopped = true;
      observer?.disconnect();
      media?.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      animations.forEach((a) => a.cancel());
      if (node) node.textContent = text;
    }
    function sync() {
      if (stopped || !node) return;
      if (media?.matches) {
        cleanup();
        return;
      }
      if (!visible || document.hidden) {
        animations.forEach((a) => {
          if (a.playState === "running") a.pause();
        });
        return;
      }
      if (animations.length) {
        animations.forEach((a) => {
          if (a.playState === "paused") a.play();
        });
        return;
      }
      node.replaceChildren(fragment);
      const delay = Number.isFinite(stagger)
        ? Math.min(Math.max(0, stagger), 1800 / Math.max(1, units.length - 1))
        : 0;
      units.forEach((unit, i) => {
        const animation = unit.animate(
          [
            { transform: entrances[effect], opacity: effect === "mask" ? 1 : 0 },
            { transform: "none", opacity: 1 },
          ],
          {
            delay: delay * i,
            duration: Math.min(duration, 2200),
            easing: "cubic-bezier(.16,1,.3,1)",
            fill: "backwards",
          },
        );
        animations.push(animation);
      });
      animations.at(-1)?.addEventListener("finish", cleanup, { once: true });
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
    return cleanup;
  }, [text, by, effect, stagger, duration]);

  return (
    <span {...props} className={cn("whitespace-pre-wrap [overflow-wrap:anywhere]", className)}>
      <span className="sr-only select-none">{text}</span>
      <span aria-hidden key={text} ref={line}>
        {text}
      </span>
    </span>
  );
}
