"use client";
import { cn } from "../lib/utils";
import { forwardRef, useEffect, useRef, type ComponentPropsWithoutRef } from "react";
export const RippleButton = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<"button"> & { variant?: "solid" | "outline" }
>(function RippleButton(
  { variant = "solid", children, className, onClick, type = "button", ...props },
  ref,
) {
  const pulse = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const motion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const node = pulse.current;
    const stop = () => node?.getAnimations?.().forEach((animation) => animation.cancel());
    motion?.addEventListener("change", stop);
    return () => {
      motion?.removeEventListener("change", stop);
      stop();
    };
  }, []);
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        "relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl border px-5 py-3 text-sm font-semibold focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50",
        "motion-safe:transition-[scale,filter,border-color] motion-safe:duration-150 motion-safe:active:scale-[.975] motion-safe:active:duration-75",
        variant === "solid"
          ? "border-transparent bg-neon-pink text-surface-0 hover:brightness-110"
          : "border-neon-cyan/40 bg-surface-1 text-neon-cyan hover:border-neon-cyan",
        className,
      )}
      onClick={(e) => {
        const node = pulse.current;
        if (node?.animate && !window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
          const { x, y, width, height } = e.currentTarget.getBoundingClientRect();
          const radius = Math.hypot(width, height);
          node.style.left = (e.detail ? e.clientX - x : width / 2) - radius + "px";
          node.style.top = (e.detail ? e.clientY - y : height / 2) - radius + "px";
          node.style.width = 2 * radius + "px";
          node.getAnimations?.().forEach((a) => a.cancel());
          node.animate(
            [
              { transform: "scale(0)", opacity: 0.4 },
              { transform: "scale(1)", opacity: 0 },
            ],
            { duration: 390, easing: "cubic-bezier(.2,.8,.2,1)" },
          );
        }
        onClick?.(e);
      }}
      {...props}
    >
      <span
        aria-hidden
        ref={pulse}
        className="pointer-events-none absolute -z-10 aspect-square rounded-full bg-current opacity-0"
      />
      {children}
    </button>
  );
});
