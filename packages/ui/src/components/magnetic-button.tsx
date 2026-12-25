"use client";
import { forwardRef, useRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/utils";

export type MagneticButtonProps = ComponentPropsWithoutRef<"button"> & {
  /** Maximum horizontal travel in pixels, clamped to 24 and to the hit area. */
  strength?: number;
  variant?: "pink" | "cyan" | "lime";
};

const tones = {
  pink: "bg-neon-pink [--magnet:var(--neon-pink)]",
  cyan: "bg-neon-cyan [--magnet:var(--neon-cyan)]",
  lime: "bg-neon-lime [--magnet:var(--neon-lime)]",
};

function reset(button: HTMLButtonElement) {
  button.style.removeProperty("--magnetic-x");
  button.style.removeProperty("--magnetic-y");
}

export const MagneticButton = forwardRef<HTMLButtonElement, MagneticButtonProps>(
  function MagneticButton(
    {
      variant = "pink",
      strength = 12,
      type = "button",
      children,
      className,
      onPointerMove,
      onPointerLeave,
      onPointerCancel,
      onBlur,
      ...props
    },
    ref,
  ) {
    const preference = useRef<MediaQueryList | undefined>(undefined);
    return (
      <button
        {...props}
        ref={ref}
        type={type}
        className={cn(
          "group/magnet relative inline-grid max-w-full rounded-full align-middle outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        onPointerMove={(event) => {
          onPointerMove?.(event);
          const button = event.currentTarget;
          preference.current ??= window.matchMedia?.("(prefers-reduced-motion: reduce)");
          if (
            event.defaultPrevented ||
            button.disabled ||
            event.pointerType === "touch" ||
            preference.current?.matches
          ) {
            reset(button);
            return;
          }
          // Only the face moves. The button keeping its bounds prevents edge jitter.
          const { left, top, width, height } = button.getBoundingClientRect();
          if (!width || !height) return;
          const distance = Number.isFinite(strength) ? Math.max(0, Math.min(strength, 24)) : 0;
          const offset = (point: number, size: number) =>
            Math.max(-1, Math.min(1, (2 * point) / size - 1)) * Math.min(distance, size * 0.18) +
            "px";
          button.style.setProperty("--magnetic-x", offset(event.clientX - left, width));
          button.style.setProperty("--magnetic-y", offset(event.clientY - top, height));
        }}
        onPointerLeave={(event) => {
          reset(event.currentTarget);
          onPointerLeave?.(event);
        }}
        onPointerCancel={(event) => {
          reset(event.currentTarget);
          onPointerCancel?.(event);
        }}
        onBlur={(event) => {
          reset(event.currentTarget);
          onBlur?.(event);
        }}
      >
        <span
          className={cn(
            "pointer-events-none relative isolate overflow-hidden inline-flex min-h-12 items-center justify-center gap-2 rounded-[inherit] border border-surface-0/10 px-6 py-3 text-sm font-semibold text-surface-0 [overflow-wrap:anywhere] [&_svg]:size-4 [&_svg]:shrink-0",
            "shadow-[inset_0_1px_0_var(--foreground),0_4px_0_color-mix(in_srgb,var(--magnet)_50%,var(--surface-0)),0_6px_26px_color-mix(in_srgb,var(--magnet)_24%,transparent)] group-enabled/magnet:group-active/magnet:shadow-none",
            "motion-safe:transition-[translate,scale,box-shadow] motion-safe:duration-360 motion-safe:ease-[cubic-bezier(.22,1.4,.36,1)] motion-safe:group-hover/magnet:duration-100 motion-safe:group-hover/magnet:ease-out motion-safe:group-active/magnet:duration-75",
            "motion-safe:group-enabled/magnet:group-hover/magnet:translate-x-[var(--magnetic-x,0px)] motion-safe:group-enabled/magnet:group-hover/magnet:translate-y-[var(--magnetic-y,0px)] motion-safe:group-enabled/magnet:group-active/magnet:scale-95 motion-safe:group-enabled/magnet:group-active/magnet:translate-y-1",
            "motion-safe:before:absolute motion-safe:before:inset-0 motion-safe:before:-z-10 motion-safe:before:bg-[radial-gradient(ellipse_at_50%_0%,color-mix(in_srgb,var(--foreground)_58%,transparent),transparent_62%)] motion-safe:before:opacity-0 motion-safe:before:transition-[translate,opacity] motion-safe:before:duration-150 motion-safe:group-hover/magnet:before:translate-x-[calc(var(--magnetic-x,0px)*2)] motion-safe:group-enabled/magnet:group-hover/magnet:before:opacity-100 motion-safe:group-focus-visible/magnet:before:opacity-100",
            tones[variant],
          )}
        >
          {children}
        </span>
      </button>
    );
  },
);
