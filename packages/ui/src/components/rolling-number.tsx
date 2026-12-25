"use client";
import { useEffect, useMemo, useRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/utils";

export type RollingNumberProps = Omit<ComponentPropsWithoutRef<"span">, "children"> & {
  value: number;
  /** Initial number before the first transition. Later updates start at the displayed value. */
  from?: number;
  duration?: number;
  locale?: string;
  options?: Intl.NumberFormatOptions;
};

export function RollingNumber({
  value,
  from = 0,
  duration = 1100,
  locale = "en-US",
  options,
  className,
  ...props
}: RollingNumberProps) {
  const visual = useRef<HTMLSpanElement>(null);
  const current = useRef(from);
  const formatter = useMemo(() => new Intl.NumberFormat(locale, options), [locale, options]);
  const formatted = formatter.format(value);
  // Reformat on a locale change without restarting a running interpolation
  // when a consumer supplies a fresh options object on each render.
  const format = useRef(formatter);
  useEffect(() => {
    format.current = formatter;
    if (visual.current) visual.current.textContent = formatter.format(current.current);
  }, [formatter]);

  useEffect(() => {
    const node = visual.current;
    if (!node) return;
    const start = current.current;
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const length = Math.min(duration, 5000);
    let frame: number | undefined;
    let elapsed = 0;
    let last: number | undefined;
    let visible = typeof IntersectionObserver === "undefined";
    let observer: IntersectionObserver | undefined;
    let finished = false;
    function write(n: number) {
      current.current = n;
      const next = format.current.format(n);
      if (node && node.textContent !== next) node.textContent = next;
    }
    function pause() {
      if (frame !== undefined) cancelAnimationFrame(frame);
      frame = undefined;
      last = undefined;
    }
    function cleanup() {
      finished = true;
      pause();
      observer?.disconnect();
      media?.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    }
    function finish() {
      cleanup();
      write(value);
    }
    function tick(time: number) {
      if (finished) return;
      elapsed += time - (last ?? time);
      last = time;
      if (elapsed >= length) {
        finish();
        return;
      }
      const remaining = (1 - elapsed / length) ** 3;
      write(start * remaining + value * (1 - remaining));
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      if (finished) return;
      if (media?.matches) {
        finish();
        return;
      }
      if (!visible || document.hidden) {
        pause();
        return;
      }
      if (frame === undefined) frame = requestAnimationFrame(tick);
    }
    if (
      !Number.isFinite(start) ||
      !Number.isFinite(value) ||
      Object.is(start, value) ||
      !Number.isFinite(duration) ||
      duration <= 0 ||
      media?.matches ||
      typeof requestAnimationFrame === "undefined"
    ) {
      write(value);
      return;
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
  }, [value, duration]);

  return (
    <span {...props} className={cn("inline-block tabular-nums", className)}>
      <span className="sr-only">{formatted}</span>
      <span aria-hidden ref={visual} dir="auto">
        {formatted}
      </span>
    </span>
  );
}
