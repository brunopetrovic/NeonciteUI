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
    const motion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (motion?.matches) return;
    let animation: Animation | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (motion?.matches || el.matches(":focus-within")) return;
      const transform = { rise: "translateY(18px)", zoom: "scale(.92)", fade: "none" }[variant];
      animation = el.animate(
        [
          { opacity: 0, transform },
          { opacity: 1, transform: "none" },
        ],
        { duration: Math.min(1500, Math.max(0, duration)), easing: "cubic-bezier(.2,.8,.2,1)" },
      );
    });
    const stop = () => {
      observer.disconnect();
      animation?.cancel();
      motion?.removeEventListener("change", stop);
      el.removeEventListener("focusin", stop);
    };
    motion?.addEventListener("change", stop);
    el.addEventListener("focusin", stop);
    observer.observe(el);
    return stop;
  }, [variant, duration]);
  return (
    <div ref={ref} className={cn("relative", className)}>
      {children}
    </div>
  );
}
