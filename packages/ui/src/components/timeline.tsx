"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TimelineItem {
  id?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  time?: React.ReactNode;
  icon?: React.ReactNode;
}
export interface TimelineProps extends React.HTMLAttributes<HTMLDivElement> {
  items: TimelineItem[];
  /** Trace the rail as the reader scrolls. All entries stay visible. */
  progressive?: boolean;
}

function scrollParent(root: HTMLElement) {
  for (let node = root.parentElement; node && node !== document.body; node = node.parentElement) {
    if (
      /(auto|scroll)/.test(getComputedStyle(node).overflowY) &&
      node.scrollHeight > node.clientHeight
    ) {
      return node;
    }
  }
  return null;
}

export function Timeline({ items, progressive = false, className, ...props }: TimelineProps) {
  const list = React.useRef<HTMLDivElement>(null);
  const fill = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const root = list.current;
    const line = fill.current;
    if (!progressive || !root || !line) return;
    const motion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const track = line.parentElement!;
    let host: HTMLElement | null = null;
    let frame = 0;

    function update() {
      frame = 0;
      let distance: number;
      if (host) {
        // scrollHeight and clientHeight are rounded, while scrollTop and the
        // painted bounds can be fractional at mobile pixel ratios or CSS zoom.
        const end = host.scrollHeight - host.clientHeight;
        if (host.scrollTop > 0 && end - host.scrollTop <= 1) {
          distance = 1;
        } else {
          const viewport = host.getBoundingClientRect();
          const scale = host.offsetHeight ? viewport.height / host.offsetHeight : 1;
          const bounds = root!.getBoundingClientRect();
          const offset = viewport.top + host.clientTop * scale - bounds.top;
          distance = offset / Math.max(1, bounds.height - host.clientHeight * scale);
        }
      } else {
        const bounds = track.getBoundingClientRect();
        distance = (window.innerHeight * 0.55 - bounds.top) / Math.max(1, bounds.height);
      }
      line!.style.transform = "scaleY(" + Math.max(0, Math.min(1, distance)) + ")";
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const measure = () => {
      const first = root.querySelector<HTMLElement>("[data-milestone]")!;
      const last = root.lastElementChild as HTMLElement;
      const next = scrollParent(root);
      (host ?? window).removeEventListener("scroll", schedule);
      host = next;
      // The final description can be long. Stop at its marker, not the end of its text.
      track.style.height = last.offsetTop - first.offsetTop + "px";
      cancelAnimationFrame(frame);
      frame = 0;
      if (motion?.matches) {
        line.style.transform = "scaleY(0)";
        return;
      }
      (host ?? window).addEventListener("scroll", schedule, { passive: true });
      update();
    };
    measure();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    observer?.observe(root);
    if (host) observer?.observe(host);
    window.addEventListener("resize", measure);
    motion?.addEventListener("change", measure);
    return () => {
      observer?.disconnect();
      (host ?? window).removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      motion?.removeEventListener("change", measure);
      cancelAnimationFrame(frame);
      track.style.removeProperty("height");
    };
  }, [items, progressive]);

  return (
    <div ref={list} role="list" className={cn("relative grid gap-6", className)} {...props}>
      {items.length > 1 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute start-4 top-4 bottom-4 w-px bg-hairline"
        >
          {progressive && (
            <div
              ref={fill}
              data-timeline-progress=""
              className="h-full w-full origin-top bg-linear-to-b from-neon-blue to-neon-cyan shadow-[0_0_8px_var(--neon-cyan)] motion-reduce:hidden"
              style={{ transform: "scaleY(0)" }}
            />
          )}
        </div>
      )}
      {items.map((item, index) => (
        <div
          role="listitem"
          key={item.id ?? index}
          data-milestone=""
          className="relative grid grid-cols-[32px_minmax(0,1fr)] gap-3"
        >
          <div className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-surface-2 text-neon-cyan shadow-[var(--rim-light-shadow)]">
            {item.icon ?? (
              <span className="h-2 w-2 rounded-full bg-current shadow-[0_0_8px_currentColor]" />
            )}
          </div>
          <div className="pt-1">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="min-w-0 text-sm font-medium text-foreground">{item.title}</div>
              {item.time && (
                <div className="font-mono text-[10px] text-muted-foreground">{item.time}</div>
              )}
            </div>
            {item.description && (
              <div className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
