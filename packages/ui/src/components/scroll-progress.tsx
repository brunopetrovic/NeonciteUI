"use client";
import { cn } from "../lib/utils";
import { useEffect, useRef, type ReactNode } from "react";
export function ScrollProgress({
  label,
  children,
  position = "top",
  className,
}: {
  label: string;
  children: ReactNode;
  position?: "top" | "bottom";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const meter = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current!;
    const track = meter.current!;
    const fill = track.firstElementChild as HTMLElement;
    const read = () => {
      const available = node.scrollHeight - node.clientHeight;
      const ratio = available > 0 ? Math.max(0, Math.min(1, node.scrollTop / available)) : 1;
      fill.style.transform = "scaleX(" + ratio + ")";
      track.setAttribute("aria-valuenow", String(Math.round(ratio * 100)));
    };
    read();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(read);
    observer?.observe(node);
    observer?.observe(node.firstElementChild!);
    node.addEventListener("scroll", read, { passive: true });
    return () => {
      observer?.disconnect();
      node.removeEventListener("scroll", read);
    };
  }, []);
  return (
    <div
      className={cn(
        "relative h-64 overflow-hidden rounded-xl border border-hairline bg-surface-1",
        className,
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 z-10 h-1 bg-surface-3",
          position === "top" ? "top-0" : "bottom-0",
        )}
        ref={meter}
        role="progressbar"
        aria-label={label + " progress"}
        aria-valuenow={0}
      >
        <div
          className="h-full origin-left bg-linear-to-r from-neon-blue to-neon-cyan rtl:origin-right"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
      <div
        role="region"
        aria-label={label}
        tabIndex={0}
        ref={ref}
        className="h-full overflow-y-auto focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <div className="flow-root">{children}</div>
      </div>
    </div>
  );
}
