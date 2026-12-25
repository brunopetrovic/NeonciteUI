"use client";
import { cn } from "../lib/utils";
import { useEffect, useRef, type ReactNode } from "react";
export function RevealOnScroll({
  children,
  variant = "rise",
  duration = 520,
  className,
}: {
  children: ReactNode;
  variant?: "rise" | "zoom" | "fade";
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el?.animate || typeof IntersectionObserver === "undefined") return;
    let animation: Animation | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (
        window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ||
        el.matches(":focus-within")
      )
        return;
      const transform = { rise: "translateY(18px)", zoom: "scale(.92)", fade: "none" }[variant];
      animation = el.animate(
        [
          { opacity: 0, transform },
          { opacity: 1, transform: "none" },
        ],
        { duration: Math.min(1500, Math.max(0, duration)), easing: "cubic-bezier(.2,.8,.2,1)" },
      );
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      animation?.cancel();
    };
  }, [variant, duration]);
  return (
    <div ref={ref} className={cn("relative", className)}>
      {children}
    </div>
  );
}
